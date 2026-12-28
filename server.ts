import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function isValidHex(val: unknown): val is string {
  return typeof val === 'string' && /^#[0-9A-Fa-f]{6}$/.test(val.trim());
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // AI-powered Shiv UI Theme Designer
  app.post('/api/theme/generate', async (req: Request, res: Response) => {
    try {
      const rawPrompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      if (!rawPrompt) {
        res.status(400).json({ error: 'Please provide a theme inspiration prompt.' });
        return;
      }
      if (rawPrompt.length > 400) {
        res.status(400).json({ error: 'Theme prompt must be 400 characters or fewer.' });
        return;
      }

      const ai = getAiClient();
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are a sacred Indian aesthetic director designing dark cosmic Shiva-inspired UI themes rooted in the Shivalinga form, Rudraksha warmth, temple stone, vibhuti ash, and Himalayan nightscapes. Always return high-contrast dark palettes (WCAG AA readable: very dark canvas #05060B-#14100E, slightly lighter surfaces, light warm/cool primary ink >= #E8E2D6, muted ink >= #8B8478, dignified sacred accent avoiding garish neon cyan/magenta).',
        input: `Create a cohesive Shiva-inspired UI theme based on this seeker inspiration: "${rawPrompt}". Choose the best matching 3D Shivalinga stoneFinish from ["krishnashila", "sphatika", "panchadhatu", "narmadeshwar"].`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Short dignified 2-3 word English theme title' },
              sanskritName: { type: 'string', description: 'Authentic Devanagari Sanskrit name for the theme' },
              mantraMotto: { type: 'string', description: 'Short Sanskrit line in Devanagari reflecting the mood' },
              hindiMeaning: { type: 'string', description: 'Concise Hindi Devanagari meaning of the mantra/theme' },
              description: { type: 'string', description: 'One serene English sentence describing the atmosphere' },
              canvas: { type: 'string', description: 'Deep dark hex color (#RRGGBB)' },
              surface: { type: 'string', description: 'Slightly elevated dark surface hex color (#RRGGBB)' },
              surfaceElevated: { type: 'string', description: 'Elevated card surface hex color (#RRGGBB)' },
              inkPrimary: { type: 'string', description: 'High-contrast light text hex color (#RRGGBB)' },
              inkSecondary: { type: 'string', description: 'Soft readable secondary text hex color (#RRGGBB)' },
              inkMuted: { type: 'string', description: 'Muted metadata text hex color (#RRGGBB)' },
              accent: { type: 'string', description: 'Primary glowing sacred accent hex color (#RRGGBB)' },
              gold: { type: 'string', description: 'Secondary metallic brass/ash/moonlight accent hex color (#RRGGBB)' },
              auraGlow: { type: 'string', description: 'Ambient 3D sanctum light hex color (#RRGGBB)' },
              stoneFinish: {
                type: 'string',
                enum: ['krishnashila', 'sphatika', 'panchadhatu', 'narmadeshwar'],
              },
              keyLightHex: { type: 'string', description: '3D directional warm/cool key light hex (#RRGGBB)' },
              rimLightHex: { type: 'string', description: '3D rim backlight hex (#RRGGBB)' },
              fogHex: { type: 'string', description: '3D background & fog hex (#RRGGBB)' },
            },
            required: [
              'name',
              'sanskritName',
              'mantraMotto',
              'hindiMeaning',
              'description',
              'canvas',
              'surface',
              'surfaceElevated',
              'inkPrimary',
              'inkSecondary',
              'inkMuted',
              'accent',
              'gold',
              'auraGlow',
              'stoneFinish',
              'keyLightHex',
              'rimLightHex',
              'fogHex',
            ],
          },
        },
        generation_config: {
          thinking_level: 'minimal',
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'The theme studio returned an empty response. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      const hexFields = [
        'canvas',
        'surface',
        'surfaceElevated',
        'inkPrimary',
        'inkSecondary',
        'inkMuted',
        'accent',
        'gold',
        'auraGlow',
        'keyLightHex',
        'rimLightHex',
        'fogHex',
      ];
      for (const field of hexFields) {
        if (!isValidHex(parsed[field])) {
          res.status(502).json({ error: `Generated theme returned an invalid color for ${field}.` });
          return;
        }
      }

      res.json({
        id: `ai-${Date.now()}`,
        ...parsed,
        isCustom: true,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate theme right now.';
      console.error('Theme generation error:', message);
      res.status(500).json({ error: message });
    }
  });

  // AI-powered Deep Shaiva Acharya Commentary (Sanskrit / Hindi / English)
  app.post('/api/acharya/commentary', async (req: Request, res: Response) => {
    try {
      const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
      const contextVerse = typeof req.body?.contextVerse === 'string' ? req.body.contextVerse.trim() : '';
      const contextSource = typeof req.body?.contextSource === 'string' ? req.body.contextSource.trim() : '';

      if (!question && !contextVerse) {
        res.status(400).json({ error: 'Please ask a spiritual question or select a verse for commentary.' });
        return;
      }
      if (question.length > 600) {
        res.status(400).json({ error: 'Question must be 600 characters or fewer.' });
        return;
      }

      const ai = getAiClient();
      const promptParts: string[] = [];
      if (contextSource) promptParts.push(`Grantha Source: ${contextSource}`);
      if (contextVerse) promptParts.push(`Selected Sanskrit Verse: ${contextVerse}`);
      promptParts.push(
        question
          ? `Seeker's Inquiry: ${question}`
          : 'Provide deep contemplative Mool Gyan commentary on the inner esoteric meaning, practical meditation method (sadhana), and non-dual realization (Advaita Shaivism).'
      );

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are an authentic, serene scholar-acharya of Shaiva Darshana, Kashmir Shaivism (Trika, Spanda, Pratyabhijna), Shaiva Siddhanta, Agamas, and Tantra (Vijnana Bhairava, Shiva Sutras). Respond with genuine scriptural depth, stillness, and clarity in Sanskrit Devanagari, Hindi Devanagari, and English. Never invent fake verses; cite classic Shaiva sources authentically. Keep answers contemplative and well-proportioned.',
        input: promptParts.join('\n\n'),
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string', description: 'Short contemplative heading in English' },
              sanskritQuote: { type: 'string', description: 'An authentic related Sanskrit sutra or shloka in Devanagari' },
              sanskritSource: { type: 'string', description: 'Name of the grantha/agama source' },
              hindiCommentary: { type: 'string', description: 'Deep, luminous Hindi Devanagari commentary (120-200 words)' },
              englishCommentary: { type: 'string', description: 'Deep, luminous English commentary (120-200 words)' },
              sadhanaPractice: { type: 'string', description: 'A concrete, quiet meditative contemplation the seeker can practice immediately' },
            },
            required: [
              'title',
              'sanskritQuote',
              'sanskritSource',
              'hindiCommentary',
              'englishCommentary',
              'sadhanaPractice',
            ],
          },
        },
        generation_config: {
          thinking_level: 'low',
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty commentary received. Please ask again.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to fetch commentary right now.';
      console.error('Acharya commentary error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (!IS_PROD) {
    app.use('/src/assets', (_req, res, next) => {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      next();
    });
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    const srcAssetsPath = path.resolve(distPath, 'src/assets');
    if (fs.existsSync(srcAssetsPath)) {
      app.use('/src/assets', express.static(srcAssetsPath));
    }
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shivalinga server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
