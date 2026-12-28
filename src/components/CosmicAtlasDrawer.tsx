import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bell, ChevronLeft, ChevronRight, Compass, Flame, Sparkles, X } from 'lucide-react';
import { sharedAudio } from '../audio/sacredAudio';
import { LotusScrollDivider } from './BookOrnaments';
import { SHIVA_WORLD_SCENES } from '../data/shivaWorldArt';
import { ALL_36_TATTVA_FOLIOS } from '../data/tattvaFolios';
import {
  DWADASHA_JYOTIRLINGA_VERSE,
  TWELVE_JYOTIRLINGAS,
} from '../data/universeData';
import { type ShaivaRealmId } from '../types/shiva';

type TattvaDivisionKey =
  | 'Śuddha (Pure)'
  | 'Śuddha-Aśuddha (Mixed)'
  | 'Aśuddha (Manifest)';

type JyotirlingaRegion = 'all' | 'north' | 'west' | 'central' | 'south';

export type CosmicAtlasTab = 'tattvas' | 'jyotirlingas' | 'panchakritya';

interface CosmicAtlasDrawerProps {
  initialTab: CosmicAtlasTab;
  defaultLanguage: 'hindi' | 'english';
  onClose: () => void;
  onExploreRealm: (realmId: ShaivaRealmId) => void;
}

const TATTVA_TIERS: {
  key: TattvaDivisionKey;
  sanskrit: string;
  label: string;
  range: string;
  descHi: string;
  descEn: string;
  realmId: ShaivaRealmId;
  accent: string;
}[] = [
  {
    key: 'Śuddha (Pure)',
    sanskrit: 'शुद्ध तत्त्व',
    label: 'Pure Consciousness',
    range: '1–5',
    descHi: 'अद्वैत शिव-शक्ति की विशुद्ध प्रकाश-विमर्श अवस्था—जहाँ द्वैत का जन्म अभी नहीं हुआ।',
    descEn: 'Pure non-dual luminous awareness (Śiva–Śakti) prior to any sense of separation.',
    realmId: 'kashmir-shaivism',
    accent: '#E5C784',
  },
  {
    key: 'Śuddha-Aśuddha (Mixed)',
    sanskrit: 'शुद्धाशुद्ध (माया एवं कञ्चुक)',
    label: 'Veils of Limitation',
    range: '6–12',
    descHi: 'माया और पाँच कञ्चुक असीम चेतना को समय, स्थान, राग और कर्तृत्व की मर्यादा में बाँधते हैं।',
    descEn: 'Māyā and the five Kañcukas shape infinite freedom into finite time, space, and knowing.',
    realmId: 'shaiva-siddhanta',
    accent: '#C27352',
  },
  {
    key: 'Aśuddha (Manifest)',
    sanskrit: 'अशुद्ध (प्रकृति एवं पञ्चमहाभूत)',
    label: 'Manifest Universe',
    range: '13–36',
    descHi: 'प्रकृति, बुद्धि, मन, इन्द्रियाँ और आकाश-वायु-अग्नि-जल-पृथ्वी से रचित दृश्य ब्रह्माण्ड।',
    descEn: 'Prakṛti, mind, senses, and the five great elements unfolding as the living cosmos.',
    realmId: 'agama-tantra',
    accent: '#73A189',
  },
];

const JYOTIRLINGA_REGION_BY_ID: Record<number, Exclude<JyotirlingaRegion, 'all'>> = {
  1: 'west',
  2: 'south',
  3: 'central',
  4: 'central',
  5: 'north',
  6: 'west',
  7: 'north',
  8: 'west',
  9: 'north',
  10: 'west',
  11: 'south',
  12: 'west',
};

const PANCHAKRITYA_ACTS: {
  id: string;
  short: string;
  sanskrit: string;
  title: string;
  symbol: string;
  meaningHi: string;
  meaningEn: string;
  contemplationHi: string;
  contemplationEn: string;
  realmId: ShaivaRealmId;
  realmLabel: string;
}[] = [
  {
    id: 'srsti',
    short: 'Sṛṣṭi',
    sanskrit: 'सृष्टि · Ḍamaru',
    title: 'Cosmic Emanation',
    symbol: 'Upper Right Hand',
    meaningHi: 'डमरू के प्रथम नाद से ब्रह्माण्ड और अक्षर-शब्द (मातृका) का प्राकट्य होता है।',
    meaningEn: 'The primal beat of the Ḍamaru awakens cosmic vibration, space, and sacred sound.',
    contemplationHi: 'अपने भीतर हर विचार और श्वास की पहली ध्वनि का शांत साक्षी बनें।',
    contemplationEn: 'Witness the silent origin behind every rising breath and thought.',
    realmId: 'kashmir-shaivism',
    realmLabel: 'Kashmir Shaivism',
  },
  {
    id: 'sthiti',
    short: 'Sthiti',
    sanskrit: 'स्थिति · Abhaya Mudrā',
    title: 'Sustenance & Refuge',
    symbol: 'Lower Right Hand',
    meaningHi: 'अभय मुद्रा समस्त चराचर जगत को स्थिरता, धैर्य और अभय प्रदान करती है।',
    meaningEn: 'The raised palm of fearlessness sustains harmony across worlds and consciousness.',
    contemplationHi: 'भय को छोड़ इस क्षण में स्थिर रहने का सरल अभ्यास करें।',
    contemplationEn: 'Rest steadily in the present moment, releasing unnecessary fear.',
    realmId: 'shaiva-puranas',
    realmLabel: 'Shaiva Purāṇas',
  },
  {
    id: 'samhara',
    short: 'Saṃhāra',
    sanskrit: 'संहार · Agni',
    title: 'Dissolution & Renewal',
    symbol: 'Upper Left Hand',
    meaningHi: 'अग्नि रूप और सीमाओं को विशुद्ध प्रकाश में विलीन कर नव-सृजन का मार्ग खोलती है।',
    meaningEn: 'Sacred flame dissolves exhausted forms back into pure luminous stillness.',
    contemplationHi: 'जो पुराना और अनावश्यक है उसे कृतज्ञता के साथ शांत अग्नि में विसर्जित करें।',
    contemplationEn: 'Let outdated patterns dissolve gently into clear open awareness.',
    realmId: 'vedic-shaiva',
    realmLabel: 'Vedic Shaivism',
  },
  {
    id: 'tirodhana',
    short: 'Tirodhāna',
    sanskrit: 'तिरोधान · Apasmāra',
    title: 'Cosmic Veiling',
    symbol: 'Planted Right Foot',
    meaningHi: 'अज्ञान (अपस्मार) पर स्थित चरण जीव को माया के खेल और आत्म-अन्वेषण की लीला देता है।',
    meaningEn: 'Resting upon forgetfulness, Shiva plays the cosmic drama of concealment and seeking.',
    contemplationHi: 'प्रत्येक प्रश्न और असमंजस ही आत्म-बोध का गुप्त प्रवेश-द्वार है।',
    contemplationEn: 'Even moments of cloudiness invite deeper inquiry into the Self.',
    realmId: 'shaiva-siddhanta',
    realmLabel: 'Śaiva Siddhānta',
  },
  {
    id: 'anugraha',
    short: 'Anugraha',
    sanskrit: 'अनुग्रह · Kuñcita Pāda',
    title: 'Liberating Grace',
    symbol: 'Raised Left Foot',
    meaningHi: 'उठा हुआ चरण और संकेतित हस्त—साधक को बंधन से मुक्त कर परम आनंद में स्थित करते हैं।',
    meaningEn: 'The lifted foot and pointing hand reveal liberation shining right within being.',
    contemplationHi: 'आनंद और मुक्ति कहीं दूर नहीं, इसी जागरूक हृदय में उपस्थित है।',
    contemplationEn: 'Freedom is not elsewhere—it radiates quietly as your own awareness.',
    realmId: 'tamil-shaiva',
    realmLabel: 'Tamil Tirumurai',
  },
];

export function CosmicAtlasDrawer({
  initialTab,
  defaultLanguage,
  onClose,
  onExploreRealm,
}: CosmicAtlasDrawerProps) {
  const [tab, setTab] = useState<CosmicAtlasTab>(initialTab);
  const [lang, setLang] = useState<'hindi' | 'english'>(defaultLanguage);
  const [region, setRegion] = useState<JyotirlingaRegion>('all');
  const [activeActId, setActiveActId] = useState<string>('srsti');
  const [selectedTattvaNum, setSelectedTattvaNum] = useState<number | null>(null);
  const [chimedId, setChimedId] = useState<number | null>(null);

  const activeTattva = useMemo(
    () =>
      selectedTattvaNum !== null
        ? ALL_36_TATTVA_FOLIOS.find((t) => t.number === selectedTattvaNum) ?? null
        : null,
    [selectedTattvaNum]
  );

  const activeAct =
    PANCHAKRITYA_ACTS.find((a) => a.id === activeActId) ?? PANCHAKRITYA_ACTS[0];

  const visibleJyotirlingas = useMemo(() => {
    if (region === 'all') return TWELVE_JYOTIRLINGAS;
    return TWELVE_JYOTIRLINGAS.filter((j) => JYOTIRLINGA_REGION_BY_ID[j.id] === region);
  }, [region]);

  const handleBellChime = (id: number) => {
    sharedAudio.playBell();
    setChimedId(id);
    window.setTimeout(() => {
      setChimedId((cur) => (cur === id ? null : cur));
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/82 backdrop-blur-md p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Shiv Universe Cosmic Atlas"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[93vh] sm:max-h-[89vh] flex flex-col rounded-t-[28px] sm:rounded-[28px] border border-[#C9A255]/50 bg-[#0B0D14] text-[#F4EDE0] shadow-[0_28px_90px_rgba(0,0,0,0.82)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Atmospheric Header */}
        <div className="shrink-0 px-5 sm:px-7 pt-5 pb-4 border-b border-[#C9A255]/22 bg-[#10131D] flex flex-col gap-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-sans-ui text-[#E5C784] font-semibold tracking-[0.14em]">
                शिव ब्रह्माण्ड मानचित्र · Shiva World
              </p>
              <h2 className="text-xl sm:text-2xl font-display font-semibold text-[#F7E8C6]">
                Architecture of Śiva’s Universe
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-[#C9A255]/35 bg-[#0B0D14]"
                role="group"
                aria-label="Atlas language"
              >
                <button
                  type="button"
                  onClick={() => setLang('hindi')}
                  className={`min-h-[34px] px-2.5 rounded-md text-xs font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    lang === 'hindi'
                      ? 'bg-[#D9822B] text-[#0B0D14] font-semibold'
                      : 'text-[#CEC5B4] hover:text-white'
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => setLang('english')}
                  className={`min-h-[34px] px-2.5 rounded-md text-xs font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    lang === 'english'
                      ? 'bg-[#D9822B] text-[#0B0D14] font-semibold'
                      : 'text-[#CEC5B4] hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A255]/35 text-[#CEC5B4] hover:text-white hover:border-[#C9A255] cursor-pointer"
                aria-label="Close Shiva World"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5"
            role="tablist"
            aria-label="Shiva World sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'tattvas'}
              onClick={() => {
                setTab('tattvas');
                setSelectedTattvaNum(null);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-sans-ui font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === 'tattvas'
                  ? 'border-[#D9822B] bg-[#D9822B] text-[#0B0D14] font-semibold'
                  : 'border-[#C9A255]/25 bg-[#0B0D14] text-[#CEC5B4] hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              36 Tattvas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'jyotirlingas'}
              onClick={() => setTab('jyotirlingas')}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-sans-ui font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === 'jyotirlingas'
                  ? 'border-[#D9822B] bg-[#D9822B] text-[#0B0D14] font-semibold'
                  : 'border-[#C9A255]/25 bg-[#0B0D14] text-[#CEC5B4] hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              12 Jyotirlingas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'panchakritya'}
              onClick={() => setTab('panchakritya')}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-sans-ui font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === 'panchakritya'
                  ? 'border-[#D9822B] bg-[#D9822B] text-[#0B0D14] font-semibold'
                  : 'border-[#C9A255]/25 bg-[#0B0D14] text-[#CEC5B4] hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Nataraja Pañcakṛtya
            </button>
          </div>
        </div>

        {/* Scrollable Interior Shiva World Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-6">
          {tab === 'tattvas' && (
            activeTattva ? (
              /* Deep Illustrated Tattva Folio */
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTattvaNum(null)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-sans-ui font-medium text-[#E5C784] hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to all 36 Tattvas
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeTattva.number <= 1}
                      onClick={() => setSelectedTattvaNum(Math.max(1, activeTattva.number - 1))}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg border border-[#C9A255]/30 bg-[#121520] text-xs font-sans-ui text-[#CEC5B4] hover:text-white disabled:opacity-35 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> Prev
                    </button>
                    <span className="text-xs font-sans-ui text-[#E5C784] tabular-nums min-w-[46px] text-center">
                      {String(activeTattva.number).padStart(2, '0')} / 36
                    </span>
                    <button
                      type="button"
                      disabled={activeTattva.number >= 36}
                      onClick={() => setSelectedTattvaNum(Math.min(36, activeTattva.number + 1))}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg border border-[#C9A255]/30 bg-[#121520] text-xs font-sans-ui text-[#CEC5B4] hover:text-white disabled:opacity-35 cursor-pointer"
                    >
                      Next <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <article className="relative rounded-[24px] overflow-hidden border border-[#C9A255]/45 bg-[#0B0D14]">
                  <div className="relative min-h-[210px] sm:min-h-[240px] flex items-end overflow-hidden">
                    <img
                      src={activeTattva.scene}
                      alt={`${activeTattva.name} cosmic illustration`}
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover ${
                        activeTattva.number === 5 ? 'object-[84%_center]' : 'object-center'
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,13,20,0.22) 0%, rgba(11,13,20,0.82) 72%, #0B0D14 100%)',
                      }}
                    />
                    <div className="relative z-10 w-full p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p
                          className="text-[11px] font-sans-ui font-semibold tracking-[0.14em]"
                          style={{ color: activeTattva.accent }}
                        >
                          {activeTattva.division} · {activeTattva.subGroup}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-display font-semibold text-[#F7E8C6]">
                          {activeTattva.name}
                        </h3>
                        <p className="font-devanagari text-lg text-[#D9822B]">
                          {activeTattva.sanskrit}
                        </p>
                      </div>
                      <span
                        className="font-display text-4xl sm:text-5xl font-semibold tabular-nums opacity-90"
                        style={{ color: activeTattva.accent }}
                      >
                        {String(activeTattva.number).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] font-sans-ui text-[#E5C784] font-semibold">
                        Essence
                      </p>
                      <p
                        className={`text-sm sm:text-base text-[#F4EDE0] leading-relaxed ${
                          lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial'
                        }`}
                      >
                        {lang === 'hindi' ? activeTattva.meaningHi : activeTattva.meaningEn}
                      </p>
                    </div>

                    <div
                      className="opacity-45"
                      style={{ '--pb-ornament': '#C9A255' } as React.CSSProperties}
                    >
                      <LotusScrollDivider />
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] font-sans-ui text-[#E5C784] font-semibold">
                        {lang === 'hindi' ? 'दार्शनिक मर्म' : 'Philosophical Insight'}
                      </p>
                      <p
                        className={`text-xs sm:text-sm text-[#CEC5B4] leading-relaxed ${
                          lang === 'hindi' ? 'font-devanagari' : 'font-sans-ui'
                        }`}
                      >
                        {lang === 'hindi' ? activeTattva.insightHi : activeTattva.insightEn}
                      </p>
                    </div>

                    <div className="rounded-2xl p-4 border border-[#C9A255]/25 bg-[#121520]/85 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.14em] font-sans-ui text-[#D9822B] font-semibold">
                        {lang === 'hindi' ? 'ध्यान-संकेत' : 'Contemplation Cue'}
                      </p>
                      <p
                        className={`text-xs sm:text-sm text-[#F4EDE0] italic leading-relaxed ${
                          lang === 'hindi' ? 'font-devanagari not-italic' : 'font-serif-editorial'
                        }`}
                      >
                        {lang === 'hindi' ? activeTattva.practiceHi : activeTattva.practiceEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#C9A255]/18 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[11px] font-sans-ui text-[#B8AF9E]">
                        Source Tradition: <span className="text-[#E5C784]">{activeTattva.sourceText}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onExploreRealm(activeTattva.realmId);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[#D9822B] text-[#0B0D14] text-xs font-sans-ui font-semibold cursor-pointer hover:opacity-92 transition"
                      >
                        Explore Related Granths <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Painted Cosmic Descent Hero (cropped cleanly to right borderless painting panel) */}
                <div className="relative rounded-2xl overflow-hidden border border-[#C9A255]/40 min-h-[164px] flex items-end">
                  <img
                    src={SHIVA_WORLD_SCENES.tattvasDescent}
                    alt="Painterly luminous strata depicting the descent from pure consciousness into the five elements"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-[84%_center]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(11,13,20,0.92) 0%, rgba(11,13,20,0.68) 60%, rgba(11,13,20,0.34) 100%)',
                    }}
                  />
                  <div className="relative z-10 p-5 sm:p-6 space-y-1.5 max-w-xl">
                    <p className="font-devanagari text-xs text-[#E5C784]">
                      षट्त्रिंशत् तत्त्वक्रमः · 36 Individual Illustrated Folios
                    </p>
                    <h3 className="text-lg sm:text-2xl font-display font-semibold text-[#F7E8C6]">
                      From Infinite Śiva to Living Earth
                    </h3>
                    <p className="text-xs font-sans-ui text-[#CEC5B4] leading-relaxed">
                      {lang === 'hindi'
                        ? 'किसी भी तत्त्व पर टैप करके उसका विस्तृत सचित्र परिचय, दर्शन और साधना-संकेत खोलें।'
                        : 'Tap any of the 36 cosmic principles below to open its full illustrated folio, insight, and practice cue.'}
                    </p>
                  </div>
                </div>

                {/* 3 Architectural Descent Tiers — Every Tattva 1..36 Clickable */}
                <div className="space-y-7">
                  {TATTVA_TIERS.map((tier) => {
                    const items = ALL_36_TATTVA_FOLIOS.filter((t) => t.division === tier.key);
                    return (
                      <section key={tier.key} className="space-y-3">
                        <div className="flex flex-wrap items-end justify-between gap-2 pb-2.5 border-b border-[#C9A255]/28">
                          <div className="space-y-0.5">
                            <p
                              className="text-[11px] font-sans-ui font-semibold tracking-wide"
                              style={{ color: tier.accent }}
                            >
                              {tier.sanskrit} · Tattvas {tier.range} ({items.length})
                            </p>
                            <h4 className="text-lg font-display font-semibold text-[#F7E8C6]">
                              {tier.label}
                            </h4>
                            <p
                              className={`text-xs text-[#B8AF9E] max-w-xl ${
                                lang === 'hindi' ? 'font-devanagari' : 'font-sans-ui'
                              }`}
                            >
                              {lang === 'hindi' ? tier.descHi : tier.descEn}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onExploreRealm(tier.realmId);
                            }}
                            className="text-xs font-sans-ui font-medium text-[#E5C784] hover:text-white whitespace-nowrap shrink-0 min-h-[38px] inline-flex items-center gap-1 cursor-pointer"
                          >
                            Read Texts <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="divide-y divide-[#C9A255]/14">
                          {items.map((t) => (
                            <button
                              key={t.number}
                              type="button"
                              onClick={() => setSelectedTattvaNum(t.number)}
                              className="w-full text-left py-3 px-2 -mx-2 rounded-xl flex items-center gap-3.5 sm:gap-5 hover:bg-[#171B28]/85 transition-colors cursor-pointer group"
                            >
                              <span
                                className="w-7 text-sm font-display font-semibold tabular-nums shrink-0"
                                style={{ color: tier.accent }}
                              >
                                {String(t.number).padStart(2, '0')}
                              </span>
                              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-[195px_1fr] gap-0.5 sm:gap-4 items-baseline">
                                <div>
                                  <p className="text-sm font-display font-semibold text-[#F7E8C6] group-hover:text-white">
                                    {t.name}
                                  </p>
                                  <p className="font-devanagari text-xs text-[#D9822B]">
                                    {t.sanskrit}
                                  </p>
                                </div>
                                <p
                                  className={`text-xs sm:text-sm leading-relaxed text-[#CEC5B4] ${
                                    lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial'
                                  }`}
                                >
                                  {lang === 'hindi' ? t.meaningHi : t.meaningEn}
                                </p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-[#A6B0BE] group-hover:text-[#E5C784] shrink-0" />
                            </button>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>
            )
          )}

          {tab === 'jyotirlingas' && (
            <div className="space-y-5">
              {/* Illuminated Pillar of Infinite Light Banner */}
              <div className="relative rounded-2xl overflow-hidden border border-[#C9A255]/45 bg-[#0B0D14]">
                <img
                  src={SHIVA_WORLD_SCENES.jyotirlinga}
                  alt="Radiant Anala-Stambha Jyotirlinga pillar of cosmic light beneath starry Himalayas"
                  referrerPolicy="no-referrer"
                  className="w-full h-48 sm:h-56 object-cover object-center opacity-82"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,13,20,0.22) 0%, rgba(11,13,20,0.92) 100%)',
                  }}
                />
                <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 p-4 sm:p-6 space-y-1.5">
                  <p className="text-[11px] font-sans-ui text-[#E5C784] font-semibold tracking-wide">
                    द्वादश ज्योतिर्लिङ्ग स्तोत्रम् · Tap the bell beside any shrine
                  </p>
                  <p className="font-devanagari text-xs sm:text-sm text-[#F4EDE0]/92 leading-relaxed whitespace-pre-line line-clamp-3">
                    {DWADASHA_JYOTIRLINGA_VERSE}
                  </p>
                </div>
              </div>

              {/* Clean Regional Segmented Filter */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {([
                  ['all', 'All 12'],
                  ['north', 'Himalaya & Ganga'],
                  ['west', 'West · Gujarat & MH'],
                  ['central', 'Central · MP'],
                  ['south', 'South India'],
                ] as const).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRegion(key)}
                    className={`min-h-[38px] px-3.5 rounded-lg text-xs font-sans-ui font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      region === key
                        ? 'border-[#D9822B] bg-[#D9822B]/20 text-[#F7E8C6] font-semibold'
                        : 'border-[#C9A255]/22 text-[#B8AF9E] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {visibleJyotirlingas.map((j) => {
                  const isChiming = chimedId === j.id;
                  return (
                    <article
                      key={j.id}
                      className={`rounded-2xl p-4 sm:p-5 border transition-colors flex flex-col justify-between gap-3 ${
                        isChiming
                          ? 'border-[#D9822B] bg-[#1D1612]'
                          : 'border-[#C9A255]/28 bg-[#121622]/90'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-sans-ui text-[#B8AF9E] tabular-nums">
                              {String(j.id).padStart(2, '0')} · {j.location} · {j.state}
                            </p>
                            <h3 className="text-base sm:text-lg font-display font-semibold text-[#F7E8C6] leading-snug">
                              {j.name}
                            </h3>
                            <p className="font-devanagari text-sm text-[#D9822B]">
                              {j.sanskrit}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleBellChime(j.id)}
                            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border shrink-0 transition-colors cursor-pointer ${
                              isChiming
                                ? 'border-[#D9822B] bg-[#D9822B] text-[#0B0D14]'
                                : 'border-[#C9A255]/40 text-[#E5C784] hover:border-[#D9822B] hover:text-white'
                            }`}
                            aria-label={`Ring temple bell for ${j.name}`}
                            title="Ring temple bell"
                          >
                            <Bell className="w-4 h-4" />
                          </button>
                        </div>

                        <p
                          className={`text-xs sm:text-[13px] leading-relaxed text-[#CEC5B4] ${
                            lang === 'hindi' ? 'font-devanagari' : 'font-sans-ui'
                          }`}
                        >
                          {lang === 'hindi' ? j.essenceHi : j.essenceEn}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#C9A255]/18 flex items-center justify-between gap-2">
                        <p className="font-devanagari text-xs text-[#E5C784] truncate">
                          {j.mantra}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'panchakritya' && (
            <div className="space-y-6">
              {/* Interactive Nataraja 5-Act Sanctuary Showcase */}
              <div className="relative rounded-2xl overflow-hidden border border-[#C9A255]/45 bg-[#080A10] p-5 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                <div className="relative w-52 h-52 sm:w-64 sm:h-64 shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 260"
                    className="pointer-events-none absolute inset-0 w-full h-full cosmos-orbit-slow"
                    aria-hidden="true"
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r="122"
                      fill="none"
                      stroke="#C9A255"
                      strokeOpacity="0.34"
                      strokeWidth="0.9"
                      strokeDasharray="3 5"
                    />
                  </svg>
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border border-[#C9A255]/65 shadow-[0_0_48px_rgba(217,130,43,0.22)] bg-[#0B0D14]">
                    <img
                      src={SHIVA_WORLD_SCENES.nataraja}
                      alt="Sculptural bronze Shiva Nataraja ring of fire suspended amid planetary orbits"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Active Act Focus Chamber */}
                <div className="flex-1 min-w-0 space-y-4 text-center md:text-left">
                  <div className="space-y-1">
                    <p className="text-xs font-devanagari text-[#D9822B] font-semibold">
                      {activeAct.sanskrit} · {activeAct.symbol}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-[#F7E8C6]">
                      {activeAct.title}
                    </h3>
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed text-[#E8DFCE] ${
                      lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial'
                    }`}
                  >
                    {lang === 'hindi' ? activeAct.meaningHi : activeAct.meaningEn}
                  </p>

                  <div
                    className="opacity-60 md:mx-0"
                    style={{ '--pb-ornament': '#C9A255' } as React.CSSProperties}
                  >
                    <LotusScrollDivider />
                  </div>

                  <p
                    className={`text-xs sm:text-sm italic text-[#E5C784] leading-relaxed ${
                      lang === 'hindi' ? 'font-devanagari not-italic' : 'font-serif-editorial'
                    }`}
                  >
                    {lang === 'hindi'
                      ? `चिंतन: ${activeAct.contemplationHi}`
                      : `Contemplation: ${activeAct.contemplationEn}`}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onExploreRealm(activeAct.realmId);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-full bg-[#D9822B] text-[#0B0D14] text-xs font-sans-ui font-semibold whitespace-nowrap cursor-pointer"
                    >
                      Open {activeAct.realmLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => sharedAudio.playBell()}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full border border-[#C9A255]/45 text-xs font-sans-ui text-[#E5C784] hover:border-[#C9A255] cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5" /> Chime
                    </button>
                  </div>
                </div>
              </div>

              {/* 5-Act Selector Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {PANCHAKRITYA_ACTS.map((act, idx) => {
                  const selected = act.id === activeAct.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setActiveActId(act.id)}
                      className={`min-h-[68px] p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#D9822B] bg-[#D9822B]/18 text-[#F7E8C6]'
                          : 'border-[#C9A255]/24 bg-[#121622] text-[#CEC5B4] hover:border-[#C9A255]/55'
                      }`}
                    >
                      <p className="text-[10.5px] font-sans-ui text-[#E5C784] tabular-nums">
                        0{idx + 1} · {act.short}
                      </p>
                      <p className="text-xs font-display font-semibold mt-0.5 leading-snug">
                        {act.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
