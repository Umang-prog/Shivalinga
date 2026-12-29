import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { SacredSanctumMandala } from './CosmicOrnaments';
import { LotusScrollDivider } from './BookOrnaments';
import { MANTRA_VIDYA_LIST } from '../data/matrixData';
import { SHAKTI_MANTRAS } from '../data/shaktiRealms';
import { SANGAM_MANTRAS } from '../data/sangamData';
import {
  SANGAM_WORLD_SCENES,
  SHAKTI_WORLD_SCENES,
  SHIVA_WORLD_SCENES,
} from '../data/shivaWorldArt';
import { sharedAudio } from '../audio/sacredAudio';
import { type SacredFrequency, type SadhanaStats, type UniverseId } from '../types/shiva';

interface MeditateViewProps {
  universe: UniverseId;
  stats: SadhanaStats;
  currentBead: number;
  onAdvanceBead: () => void;
  onResetBead: () => void;
  onRecordMeditationMinute: () => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  frequency: SacredFrequency;
  onFrequencyChange: (f: SacredFrequency) => void;
  onRingBell: () => void;
}

const BREATH_PHASES = [
  { name: 'Inhale (Pūraka)', sanskrit: 'पूरक', seconds: 4, scale: 1.2 },
  { name: 'Pause (Antara)', sanskrit: 'अन्तर कुम्भक', seconds: 4, scale: 1.2 },
  { name: 'Exhale (Recaka)', sanskrit: 'रेचक', seconds: 4, scale: 0.88 },
  { name: 'Rest (Bāhya)', sanskrit: 'बाह्य कुम्भक', seconds: 4, scale: 0.88 },
];

const FREQUENCIES: { hz: SacredFrequency; label: string }[] = [
  { hz: 136.1, label: 'Om Earth Tone' },
  { hz: 432, label: 'Quiet Resonance' },
  { hz: 528, label: 'Solitary Chime' },
  { hz: 963, label: 'High Overtones' },
];

const MALA_BEAD_POINTS = Array.from({ length: 108 }, (_, idx) => {
  const angle = ((idx / 108) * 360 - 90) * (Math.PI / 180);
  const radius = 112;
  return {
    idx,
    cx: 130 + Math.cos(angle) * radius,
    cy: 130 + Math.sin(angle) * radius,
    isMeru: idx === 0,
  };
});

const MalaRing = memo(function MalaRing({
  currentBead,
  borderColor,
  goldMuted,
  accentColor,
}: {
  currentBead: number;
  borderColor: string;
  goldMuted: string;
  accentColor: string;
}) {
  return (
    <svg
      viewBox="0 0 260 260"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <circle
        cx="130"
        cy="130"
        r="112"
        fill="none"
        stroke={borderColor}
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      {MALA_BEAD_POINTS.map((b) => {
        const lit = b.idx < currentBead;
        return (
          <circle
            key={b.idx}
            cx={b.cx}
            cy={b.cy}
            r={b.isMeru ? 4.6 : lit ? 3.2 : 1.8}
            fill={b.isMeru ? goldMuted : lit ? accentColor : borderColor}
            fillOpacity={b.isMeru || lit ? 1 : 0.42}
          />
        );
      })}
    </svg>
  );
});

export function MeditateView({
  universe,
  stats,
  currentBead,
  onAdvanceBead,
  onResetBead,
  onRecordMeditationMinute,
  audioPlaying,
  onToggleAudio,
  frequency,
  onFrequencyChange,
  onRingBell,
}: MeditateViewProps) {
  const activeMantras = useMemo(
    () =>
      universe === 'shakti'
        ? SHAKTI_MANTRAS
        : universe === 'sangam'
          ? SANGAM_MANTRAS
          : MANTRA_VIDYA_LIST,
    [universe]
  );

  const [chamberTab, setChamberTab] = useState<'japa' | 'breath'>('japa');
  const [activeMantraId, setActiveMantraId] = useState<string>(
    activeMantras[0]?.id ?? 'panchakshari'
  );
  const [pulseKey, setPulseKey] = useState(0);
  const [mantrasOpen, setMantrasOpen] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(BREATH_PHASES[0].seconds);
  const [bellCue, setBellCue] = useState(true);
  const [tanpuraVol, setTanpuraVol] = useState(65);
  const [rainVol, setRainVol] = useState(0);
  const [windVol, setWindVol] = useState(0);
  const [autoBellMin, setAutoBellMin] = useState<0 | 1 | 3 | 5>(0);

  // Reset active mantra whenever user switches universe so zero mantras cross leaks
  useEffect(() => {
    setActiveMantraId(activeMantras[0]?.id ?? '');
    setMantrasOpen(false);
  }, [universe, activeMantras]);

  const visualPalette = useMemo(
    () =>
      universe === 'shakti'
        ? {
            bannerImg: SHAKTI_WORLD_SCENES.sriYantra,
            altarImg: SHAKTI_WORLD_SCENES.kaliShrine,
            lakeImg: SHAKTI_WORLD_SCENES.shaktiHero,
            heroSub: 'श्रीविद्या साधना कक्ष · Devī Upāsanā Pīṭha',
            heroTitle: 'Śākta Sādhana',
            malaTitle: '108 Japamālā · Śakti Mantra',
            breathSubtitle: 'Śrī Cakra Prāṇāyāma · देवी ध्यान पीठी',
            cardBg: '#140912',
            cardBgInner: '#1E0E1B',
            border: '#E6C27A',
            accent: '#E0533C',
            accentInk: '#FFF7F2',
            goldText: '#F6DC9D',
            goldMuted: '#E6C27A',
          }
        : universe === 'sangam'
          ? {
              bannerImg: SANGAM_WORLD_SCENES.confluenceHero,
              altarImg: SANGAM_WORLD_SCENES.tattvasDescent,
              lakeImg: SANGAM_WORLD_SCENES.sriYantra,
              heroSub: 'शिव-शक्ति सामरस्य कक्ष · Ajapā Confluence',
              heroTitle: 'Sangam Sādhana',
              malaTitle: '108 Samarasya Mala · Shiv–Shakti Union',
              breathSubtitle: 'Haṁsa–So’ham Prāṇāyāma · शिव-शक्ति संगम',
              cardBg: '#0F0B14',
              cardBgInner: '#171220',
              border: '#D9B066',
              accent: '#DF6C47',
              accentInk: '#FFF8F2',
              goldText: '#F3D49B',
              goldMuted: '#D9B066',
            }
          : {
              bannerImg: SHIVA_WORLD_SCENES.rudraksha,
              altarImg: SHIVA_WORLD_SCENES.garbhagriha,
              lakeImg: SHIVA_WORLD_SCENES.kashmirLake,
              heroSub: 'साधना कक्ष · Garbhagṛha Altar',
              heroTitle: 'Sadhana',
              malaTitle: '108 Rudraksha Mala',
              breathSubtitle: 'Sama-Vritti Prāṇāyāma · कश्मीर ध्यान सरोवर',
              cardBg: '#0B0D14',
              cardBgInner: '#121520',
              border: '#C9A255',
              accent: '#D9822B',
              accentInk: '#0B0D14',
              goldText: '#F7E8C6',
              goldMuted: '#E5C784',
            },
    [universe]
  );

  const applyMixerPreset = useCallback(
    (preset: 'monsoon' | 'kailasa' | 'quiet') => {
      if (preset === 'quiet') {
        setRainVol(0);
        setWindVol(0);
        setAutoBellMin(0);
        sharedAudio.setRainLevel(0);
        sharedAudio.setWindLevel(0);
        sharedAudio.setAutoBellInterval(0);
        if (audioPlaying) onToggleAudio();
      } else if (preset === 'monsoon') {
        setTanpuraVol(55);
        setRainVol(70);
        setWindVol(25);
        sharedAudio.setTanpuraLevel(0.55);
        sharedAudio.setRainLevel(0.7);
        sharedAudio.setWindLevel(0.25);
        if (!audioPlaying) onToggleAudio();
      } else {
        setTanpuraVol(75);
        setRainVol(15);
        setWindVol(60);
        sharedAudio.setTanpuraLevel(0.75);
        sharedAudio.setRainLevel(0.15);
        sharedAudio.setWindLevel(0.6);
        if (!audioPlaying) onToggleAudio();
      }
    },
    [audioPlaying, onToggleAudio]
  );

  useEffect(() => {
    sharedAudio.setAutoBellInterval(autoBellMin * 60);
    return () => {
      sharedAudio.setAutoBellInterval(0);
    };
  }, [autoBellMin]);

  const selectedMantra =
    activeMantras.find((m) => m.id === activeMantraId) ?? activeMantras[0];

  const handleAdvance = useCallback(() => {
    setPulseKey((k) => k + 1);
    onAdvanceBead();
  }, [onAdvanceBead]);

  const elapsedRef = useRef(elapsedSeconds);
  const phaseIdxRef = useRef(phaseIdx);
  const phaseSecRef = useRef(phaseSecondsLeft);
  const bellCueRef = useRef(bellCue);
  const onRecordMinuteRef = useRef(onRecordMeditationMinute);

  elapsedRef.current = elapsedSeconds;
  phaseIdxRef.current = phaseIdx;
  phaseSecRef.current = phaseSecondsLeft;
  bellCueRef.current = bellCue;
  onRecordMinuteRef.current = onRecordMeditationMinute;

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      const nextElapsed = elapsedRef.current + 1;
      elapsedRef.current = nextElapsed;
      setElapsedSeconds(nextElapsed);
      if (nextElapsed > 0 && nextElapsed % 60 === 0) {
        onRecordMinuteRef.current();
      }
      if (phaseSecRef.current <= 1) {
        const nextIdx = (phaseIdxRef.current + 1) % BREATH_PHASES.length;
        const nextSec = BREATH_PHASES[nextIdx].seconds;
        phaseIdxRef.current = nextIdx;
        phaseSecRef.current = nextSec;
        setPhaseIdx(nextIdx);
        setPhaseSecondsLeft(nextSec);
        if (bellCueRef.current && nextIdx === 0) {
          sharedAudio.playBeadClick(false);
        }
      } else {
        const nextSec = phaseSecRef.current - 1;
        phaseSecRef.current = nextSec;
        setPhaseSecondsLeft(nextSec);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  const formatTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const activeBreathScale = timerActive ? BREATH_PHASES[phaseIdx].scale : 1;

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-6">
      {/* Compact Header Banner + Clean Segmented Mode Switcher */}
      <header className="space-y-4">
        <div
          className="relative rounded-[24px] overflow-hidden border shadow-[0_14px_36px_rgba(4,6,14,0.36)] text-[#F4EDE0]"
          style={{
            backgroundColor: visualPalette.cardBg,
            borderColor: `${visualPalette.border}72`,
          }}
        >
          <img
            src={visualPalette.bannerImg}
            alt="Sacred altar mandala and devotional mala atmosphere"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${visualPalette.cardBg}66 0%, ${visualPalette.cardBg}E0 80%, ${visualPalette.cardBg}F5 100%)`,
            }}
          />

          <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-devanagari" style={{ color: visualPalette.goldMuted }}>
                {visualPalette.heroSub}
              </p>
              <h1
                className="text-2xl sm:text-3xl font-display font-semibold leading-tight"
                style={{ color: visualPalette.goldText }}
              >
                {visualPalette.heroTitle}
              </h1>
            </div>

            <div
              className="inline-flex items-center p-1 rounded-xl border self-start sm:self-end"
              style={{
                borderColor: `${visualPalette.border}72`,
                backgroundColor: `${visualPalette.cardBgInner}E6`,
              }}
              role="tablist"
              aria-label="Sadhana practice modes"
            >
              <button
                type="button"
                role="tab"
                aria-selected={chamberTab === 'japa'}
                onClick={() => setChamberTab('japa')}
                style={
                  chamberTab === 'japa'
                    ? { backgroundColor: visualPalette.accent, color: visualPalette.accentInk }
                    : undefined
                }
                className={`min-h-[40px] px-4 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  chamberTab === 'japa'
                    ? 'font-semibold'
                    : 'text-[#CEC5B4] hover:text-[#F4EDE0]'
                }`}
              >
                Japa Counter
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chamberTab === 'breath'}
                onClick={() => setChamberTab('breath')}
                style={
                  chamberTab === 'breath'
                    ? { backgroundColor: visualPalette.accent, color: visualPalette.accentInk }
                    : undefined
                }
                className={`min-h-[40px] px-4 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  chamberTab === 'breath'
                    ? 'font-semibold'
                    : 'text-[#CEC5B4] hover:text-[#F4EDE0]'
                }`}
              >
                Breath &amp; Sound
              </button>
            </div>
          </div>
        </div>

        {/* Clean Scoped 4-Stat Hairline Strip */}
        <div className="grid grid-cols-4 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-2.5 text-center">
          {(
            [
              ['Today', stats.todayBeads],
              ['Malas', stats.totalMalas],
              ['Minutes', `${stats.totalMeditationMinutes}m`],
              ['Streak', `${stats.streakDays}d`],
            ] as const
          ).map(([label, val]) => (
            <div key={label} className="px-2">
              <p className="text-[10.5px] font-sans-ui text-[var(--ink-muted)]">{label}</p>
              <p className="text-lg sm:text-xl font-display font-semibold text-[var(--ink-primary)] tabular-nums mt-0.5">
                {val}
              </p>
            </div>
          ))}
        </div>
      </header>

      {chamberTab === 'japa' ? (
        <div className="space-y-6">
          {/* Illuminated Altar Chamber framing the 108 Mala Ring */}
          <section
            className="relative rounded-[28px] overflow-hidden border text-[#F4EDE0] shadow-[0_20px_54px_rgba(4,6,14,0.48)]"
            style={{
              backgroundColor: visualPalette.cardBg,
              borderColor: `${visualPalette.border}7A`,
            }}
          >
            <img
              src={visualPalette.altarImg}
              alt="Quiet sacred sanctum illuminated by warm oil lamps"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-32"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 48%, ${visualPalette.cardBg}6B 0%, ${visualPalette.cardBg}E0 72%, ${visualPalette.cardBg}F7 100%)`,
              }}
            />

            <div className="relative z-10 p-5 sm:p-8 flex flex-col items-center space-y-5">
              {/* Compact Mantra Focus Selector (Wrapped cleanly—zero right-edge clipping) */}
              <div className="w-full flex flex-wrap gap-2 justify-center">
                {activeMantras.map((m) => {
                  const active = m.id === selectedMantra?.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMantraId(m.id)}
                      style={
                        active
                          ? {
                              borderColor: visualPalette.accent,
                              backgroundColor: `${visualPalette.accent}38`,
                              color: visualPalette.goldText,
                            }
                          : {
                              borderColor: `${visualPalette.border}3D`,
                              backgroundColor: `${visualPalette.cardBgInner}CC`,
                            }
                      }
                      className={`min-h-[36px] px-3 rounded-lg text-[11px] font-sans-ui border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active ? 'font-semibold' : 'text-[#B8AF9E] hover:text-white'
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>

              <div className="text-center space-y-1.5 max-w-md">
                <p
                  className="text-[11px] font-sans-ui font-semibold tracking-[0.14em]"
                  style={{ color: visualPalette.goldMuted }}
                >
                  {visualPalette.malaTitle} · {selectedMantra?.source}
                </p>
                <p
                  className="font-devanagari text-xl sm:text-2xl leading-relaxed"
                  style={{ color: visualPalette.goldText }}
                >
                  {selectedMantra?.sanskrit ?? 'ॐ नमः शिवाय'}
                </p>
                {selectedMantra?.transliteration && (
                  <p
                    className="font-serif-editorial italic text-xs sm:text-sm"
                    style={{ color: visualPalette.goldMuted }}
                  >
                    {selectedMantra.transliteration}
                  </p>
                )}
              </div>

              <div className="relative w-[272px] h-[272px] sm:w-[300px] sm:h-[300px] flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-4 opacity-28 cosmos-orbit-slow">
                  <SacredSanctumMandala />
                </div>

                {pulseKey > 0 && (
                  <span
                    key={pulseKey}
                    className="pointer-events-none absolute inset-6 rounded-full border cosmic-ring-pulse"
                    style={{ borderColor: visualPalette.accent }}
                    aria-hidden="true"
                  />
                )}

                <MalaRing
                  currentBead={currentBead}
                  borderColor={visualPalette.border}
                  goldMuted={visualPalette.goldMuted}
                  accentColor={visualPalette.accent}
                />

                <button
                  type="button"
                  onClick={handleAdvance}
                  style={{
                    borderColor: `${visualPalette.border}CC`,
                    backgroundColor: `${visualPalette.cardBg}F0`,
                  }}
                  className="relative z-10 w-[172px] h-[172px] sm:w-[190px] sm:h-[190px] rounded-full border-2 active:scale-[0.97] transition-all flex flex-col items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.62)] cursor-pointer"
                  aria-label="Count next bead"
                >
                  <span
                    className="text-5xl sm:text-6xl font-display font-semibold tabular-nums leading-none"
                    style={{ color: visualPalette.goldText }}
                  >
                    {currentBead}
                  </span>
                  <span className="text-xs font-sans-ui text-[#CEC5B4] mt-2 tabular-nums">
                    of 108 beads
                  </span>
                  <span
                    className="text-[11px] font-sans-ui font-semibold tracking-[0.12em] mt-2"
                    style={{ color: visualPalette.accent }}
                  >
                    Tap Bead
                  </span>
                </button>
              </div>

              {selectedMantra && (
                <div className="max-w-md text-center space-y-1">
                  <div
                    className="opacity-55"
                    style={{ '--pb-ornament': visualPalette.border } as React.CSSProperties}
                  >
                    <LotusScrollDivider />
                  </div>
                  <p className="font-devanagari text-xs sm:text-sm text-[#CEC5B4] pt-1">
                    {selectedMantra.meaningHi}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onResetBead}
                  style={{
                    borderColor: `${visualPalette.border}47`,
                    backgroundColor: `${visualPalette.cardBgInner}E0`,
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs font-sans-ui font-medium text-[#CEC5B4] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Count
                </button>
                <button
                  type="button"
                  onClick={onRingBell}
                  style={{
                    borderColor: `${visualPalette.border}8C`,
                    backgroundColor: `${visualPalette.border}24`,
                    color: visualPalette.goldMuted,
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs font-sans-ui font-medium hover:text-white cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5" /> Sanctuary Bell
                </button>
              </div>
            </div>
          </section>

          {/* Collapsible Sacred Mantras Reference Scoped to Active Universe */}
          <section className="matrix-panel rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMantrasOpen((v) => !v)}
              className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--gold-soft)] transition-colors cursor-pointer"
            >
              <div>
                <h2 className="text-sm font-display font-semibold text-[var(--ink-primary)]">
                  Sacred Mantras Reference ({activeMantras.length})
                </h2>
                <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                  Tap any mantra to load it onto the 108-bead Mala
                </p>
              </div>
              {mantrasOpen ? (
                <ChevronUp className="w-4 h-4 text-[var(--gold)] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--gold)] shrink-0" />
              )}
            </button>

            {mantrasOpen && (
              <div className="border-t border-[var(--border-subtle)] px-5 py-2 divide-y divide-[var(--border-subtle)]">
                {activeMantras.map((m) => {
                  const isCurrent = m.id === selectedMantra?.id;
                  return (
                    <article key={m.id} className="py-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-display font-semibold text-[var(--ink-primary)]">
                            {m.name}
                          </h3>
                          <span className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                            {m.source}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMantraId(m.id);
                            setMantrasOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`min-h-[38px] px-3.5 rounded-xl text-xs font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            isCurrent
                              ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                              : 'border border-[var(--border-hairline)] text-[var(--gold)] hover:bg-[var(--gold-soft)]'
                          }`}
                        >
                          {isCurrent ? 'Active on Mala' : 'Chant on Mala'}
                        </button>
                      </div>
                      <p className="font-devanagari text-lg text-[var(--gold)] leading-relaxed">
                        {m.sanskrit}
                      </p>
                      <p className="font-serif-editorial italic text-xs text-[var(--ink-secondary)]">
                        {m.transliteration}
                      </p>
                      <p className="font-devanagari text-xs text-[var(--ink-secondary)]">
                        {m.meaningHi}
                      </p>
                      <p className="text-xs font-sans-ui text-[var(--ink-muted)]">{m.meaningEn}</p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      ) : (
        /* Breath & Sound Chamber */
        <section
          className="relative rounded-[28px] overflow-hidden border text-[#F4EDE0] shadow-[0_20px_54px_rgba(4,6,14,0.48)]"
          style={{
            backgroundColor: visualPalette.cardBg,
            borderColor: `${visualPalette.border}7A`,
          }}
        >
          <img
            src={visualPalette.lakeImg}
            alt="Serene sanctuary atmosphere for meditation and pranayama"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-38"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${visualPalette.cardBg}75 0%, ${visualPalette.cardBg}D1 56%, ${visualPalette.cardBg}F5 100%)`,
            }}
          />

          <div className="relative z-10 p-6 sm:p-8 space-y-7">
            <div className="text-center space-y-1">
              <p
                className="text-[11px] font-sans-ui font-semibold tracking-[0.14em]"
                style={{ color: visualPalette.goldMuted }}
              >
                {visualPalette.breathSubtitle}
              </p>
              <h2
                className="text-lg sm:text-xl font-display font-semibold"
                style={{ color: visualPalette.goldText }}
              >
                Equal-Count 4–4–4–4 Cadence
              </h2>
            </div>

            <div className="flex flex-col items-center space-y-5 py-2">
              <div className="relative w-56 h-56 sm:w-60 sm:h-60 flex items-center justify-center">
                <div
                  className="pointer-events-none absolute inset-4 rounded-full border transition-transform duration-[3800ms] ease-in-out flex items-center justify-center"
                  style={{
                    borderColor: `${visualPalette.border}A6`,
                    transform: `scale(${activeBreathScale})`,
                    background: `radial-gradient(circle, ${visualPalette.accent}29 0%, transparent 70%)`,
                    boxShadow: timerActive
                      ? `0 0 56px ${visualPalette.accent}47`
                      : `0 0 24px ${visualPalette.border}24`,
                  }}
                  aria-hidden="true"
                >
                  <div
                    className="w-[82%] h-[82%] rounded-full border border-dashed"
                    style={{ borderColor: `${visualPalette.accent}99` }}
                  />
                </div>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <p
                    className="text-4xl sm:text-5xl font-display font-semibold tabular-nums tracking-wide"
                    style={{ color: visualPalette.goldText }}
                  >
                    {formatTime(elapsedSeconds)}
                  </p>
                  <p
                    className="text-xs sm:text-sm font-sans-ui font-medium tabular-nums mt-1.5"
                    style={{ color: visualPalette.accent }}
                  >
                    {timerActive
                      ? `${BREATH_PHASES[phaseIdx].name} · ${phaseSecondsLeft}s`
                      : 'Ready to Begin'}
                  </p>
                  {timerActive && (
                    <p
                      className="font-devanagari text-xs mt-0.5"
                      style={{ color: visualPalette.goldMuted }}
                    >
                      {BREATH_PHASES[phaseIdx].sanskrit}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 w-full max-w-md pt-2">
                {BREATH_PHASES.map((phase, idx) => {
                  const isActive = timerActive && phaseIdx === idx;
                  return (
                    <div
                      key={phase.name}
                      style={
                        isActive
                          ? {
                              borderColor: visualPalette.accent,
                              backgroundColor: `${visualPalette.accent}33`,
                              color: visualPalette.goldText,
                            }
                          : {
                              borderColor: `${visualPalette.border}38`,
                              backgroundColor: `${visualPalette.cardBgInner}BF`,
                            }
                      }
                      className={`rounded-xl py-2 px-1.5 text-center border transition-colors ${
                        isActive ? '' : 'text-[#B8AF9E]'
                      }`}
                    >
                      <p className="text-[10.5px] font-sans-ui font-medium truncate">
                        {phase.name.split(' ')[0]}
                      </p>
                      <p className="text-[10px] font-sans-ui tabular-nums opacity-80">4s</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!timerActive && !audioPlaying) sharedAudio.playBell();
                  setTimerActive((v) => !v);
                }}
                style={{ backgroundColor: visualPalette.accent, color: visualPalette.accentInk }}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full text-xs font-sans-ui font-semibold cursor-pointer hover:opacity-92 transition"
              >
                {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerActive ? 'Pause' : 'Begin Session'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTimerActive(false);
                  setElapsedSeconds(0);
                  setPhaseIdx(0);
                  setPhaseSecondsLeft(BREATH_PHASES[0].seconds);
                }}
                style={{
                  borderColor: `${visualPalette.border}47`,
                  backgroundColor: `${visualPalette.cardBgInner}D9`,
                }}
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 rounded-full border text-xs font-sans-ui font-medium text-[#CEC5B4] hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>

              <button
                type="button"
                onClick={onToggleAudio}
                style={
                  audioPlaying
                    ? {
                        borderColor: visualPalette.border,
                        backgroundColor: visualPalette.border,
                        color: '#140912',
                      }
                    : {
                        borderColor: `${visualPalette.border}73`,
                        backgroundColor: `${visualPalette.border}24`,
                        color: visualPalette.goldMuted,
                      }
                }
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 rounded-full border text-xs font-sans-ui font-medium cursor-pointer transition-colors"
              >
                {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                {audioPlaying ? 'Mute Drone' : 'Play Drone'}
              </button>

              <button
                type="button"
                onClick={() => setBellCue((v) => !v)}
                style={
                  bellCue
                    ? {
                        borderColor: `${visualPalette.accent}A6`,
                        backgroundColor: `${visualPalette.accent}24`,
                        color: visualPalette.goldMuted,
                      }
                    : {
                        borderColor: `${visualPalette.border}38`,
                        backgroundColor: `${visualPalette.cardBgInner}B3`,
                      }
                }
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 rounded-full border text-xs font-sans-ui font-medium text-[#A09788] cursor-pointer transition-colors"
              >
                <Bell className="w-3.5 h-3.5" />
                {bellCue ? 'Cycle Chime On' : 'Cycle Chime Off'}
              </button>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <p className="text-xs font-sans-ui text-[#CEC5B4] text-center">
                Harmonic Tanpura Pitch
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {FREQUENCIES.map(({ hz, label }) => {
                  const active = frequency === hz;
                  return (
                    <button
                      key={hz}
                      type="button"
                      onClick={() => onFrequencyChange(hz)}
                      style={
                        active
                          ? {
                              borderColor: visualPalette.accent,
                              backgroundColor: `${visualPalette.accent}33`,
                              color: visualPalette.goldText,
                            }
                          : {
                              borderColor: `${visualPalette.border}38`,
                              backgroundColor: `${visualPalette.cardBgInner}C7`,
                            }
                      }
                      className="min-h-[54px] px-3 py-2.5 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 text-[#CEC5B4] cursor-pointer transition-colors"
                    >
                      <span className="text-sm font-display font-semibold tabular-nums">
                        {hz} Hz
                      </span>
                      <span className="text-[10.5px] font-sans-ui text-[#B8AF9E]">{label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] font-sans-ui text-[#A09788] text-center">
                Audio pitches are provided strictly as ambient listening preferences.
              </p>
            </div>

            {/* Ambient Soundscape Mixer */}
            <div className="pt-5 border-t border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p
                    className="text-xs font-sans-ui font-semibold tracking-wide"
                    style={{ color: visualPalette.goldMuted }}
                  >
                    Ambient Soundscape Mixer
                  </p>
                  <p className="text-[11px] font-sans-ui text-[#B8AF9E]">
                    Blend live tanpura, monsoon rain, Himalayan breeze, and bronze ghanta
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyMixerPreset('monsoon')}
                    className="min-h-[32px] px-2.5 rounded-lg border border-white/20 bg-white/5 text-[11px] font-sans-ui text-[#CEC5B4] hover:text-white cursor-pointer"
                  >
                    Monsoon Sanctum
                  </button>
                  <button
                    type="button"
                    onClick={() => applyMixerPreset('kailasa')}
                    className="min-h-[32px] px-2.5 rounded-lg border border-white/20 bg-white/5 text-[11px] font-sans-ui text-[#CEC5B4] hover:text-white cursor-pointer"
                  >
                    Mountain Breeze
                  </button>
                  <button
                    type="button"
                    onClick={() => applyMixerPreset('quiet')}
                    className="min-h-[32px] px-2.5 rounded-lg border border-white/15 bg-white/5 text-[11px] font-sans-ui text-[#A09788] hover:text-white cursor-pointer"
                  >
                    Silence
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="grid grid-cols-[120px_1fr_38px] items-center gap-3 text-xs font-sans-ui">
                  <span className="inline-flex items-center gap-1.5 text-[#F4EDE0]">
                    <Music2 className="w-3.5 h-3.5" style={{ color: visualPalette.goldMuted }} /> Tanpura
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={tanpuraVol}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setTanpuraVol(val);
                      sharedAudio.setTanpuraLevel(val / 100);
                      if (val > 0 && !audioPlaying) onToggleAudio();
                      if (val === 0 && audioPlaying) onToggleAudio();
                    }}
                    className="w-full accent-[var(--saffron)] cursor-pointer"
                    aria-label="Tanpura drone volume"
                  />
                  <span className="text-right text-[11px] text-[#B8AF9E] tabular-nums">
                    {tanpuraVol}%
                  </span>
                </label>

                <label className="grid grid-cols-[120px_1fr_38px] items-center gap-3 text-xs font-sans-ui">
                  <span className="inline-flex items-center gap-1.5 text-[#F4EDE0]">
                    <CloudRain className="w-3.5 h-3.5 text-[#73A189]" /> Rain
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={rainVol}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setRainVol(val);
                      sharedAudio.setRainLevel(val / 100);
                    }}
                    className="w-full accent-[#73A189] cursor-pointer"
                    aria-label="Monsoon rain volume"
                  />
                  <span className="text-right text-[11px] text-[#B8AF9E] tabular-nums">
                    {rainVol}%
                  </span>
                </label>

                <label className="grid grid-cols-[120px_1fr_38px] items-center gap-3 text-xs font-sans-ui">
                  <span className="inline-flex items-center gap-1.5 text-[#F4EDE0]">
                    <Wind className="w-3.5 h-3.5 text-[#A6B0BE]" /> Wind
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={windVol}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setWindVol(val);
                      sharedAudio.setWindLevel(val / 100);
                    }}
                    className="w-full accent-[var(--gold)] cursor-pointer"
                    aria-label="Himalayan wind volume"
                  />
                  <span className="text-right text-[11px] text-[#B8AF9E] tabular-nums">
                    {windVol}%
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-sans-ui">
                  <span className="text-[#CEC5B4]">Periodic Ghanta:</span>
                  {([0, 1, 3, 5] as const).map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => setAutoBellMin(min)}
                      style={
                        autoBellMin === min
                          ? {
                              borderColor: visualPalette.accent,
                              backgroundColor: `${visualPalette.accent}33`,
                              color: visualPalette.goldText,
                            }
                          : undefined
                      }
                      className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-sans-ui tabular-nums cursor-pointer transition-colors ${
                        autoBellMin === min
                          ? 'font-semibold'
                          : 'border-white/15 bg-white/5 text-[#B8AF9E] hover:text-white'
                      }`}
                    >
                      {min === 0 ? 'Off' : `${min}m`}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onRingBell}
                  style={{
                    borderColor: `${visualPalette.border}80`,
                    backgroundColor: `${visualPalette.border}24`,
                    color: visualPalette.goldMuted,
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full border text-xs font-sans-ui font-medium hover:text-white cursor-pointer transition-colors"
                >
                  <Bell className="w-3.5 h-3.5" /> Ring Ghanta
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
