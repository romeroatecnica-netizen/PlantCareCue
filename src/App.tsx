import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileSpreadsheet,
  Info,
  Plus,
  Printer,
  Search,
  Share2,
  ShieldAlert,
  Sprout,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PlantBotanicalIcon } from './components/PlantBotanicalIcon';
import { PlantCareCueSvg } from './components/PlantCareCueSvg';
import { SeasonalityChartSvg } from './components/SeasonalityChartSvg';
import { BOTANICAL_I18N } from './i18n/botanical';
import { UI_I18N } from './i18n/ui';
import {
  CLIMATE_PROFILES,
  evaluatePlantMonth,
  getAnnualCalendar,
  normalizeSearchText,
  PLANT_CATALOG,
  PRESET_PLANS,
  SPECIES_MAP,
  SYMPTOMS_CATALOG,
  type ClimateRegionId,
  type PlacementType,
  type PlantCategoryId,
  type PresetPlan,
  type SpeciesId,
  type TrackedPlantEntry,
} from './utils/plantCareEngine';
import {
  getCanonicalUrl,
  isSupportedLang,
  LANG_LABELS,
  SUPPORTED_LANGS,
  syncDocumentSeo,
  type LangCode,
} from './utils/seoConfig';
import {
  buildWhatsAppShareUrl,
  decodePlanHash,
  downloadStaticHtmlReport,
  encodePlanHash,
  exportPlanCsv,
  exportPlanJson,
  loadPlannerState,
  loadSavedLang,
  loadSnapshots,
  parseImportedPlanJson,
  saveLang,
  savePlannerState,
  saveSnapshots,
  type PlannerState,
  type SavedSnapshot,
} from './utils/storageAndExport';

const CATEGORIES_ORDER: readonly PlantCategoryId[] = [
  'indoor_foliage',
  'terrace_mediterranean',
  'herbs_edibles',
  'climbers_ornamentals',
];

const PLACEMENTS_ORDER: readonly PlacementType[] = ['indoor', 'terrace', 'outdoor'];
const CLIMATES_ORDER: readonly ClimateRegionId[] = [
  'mediterranean',
  'continental',
  'atlantic',
  'subtropical',
];

function detectInitialLang(): LangCode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (isSupportedLang(urlLang)) return urlLang;

    const saved = loadSavedLang();
    if (isSupportedLang(saved)) return saved;

    const navLang = navigator.language?.slice(0, 2).toLowerCase();
    if (isSupportedLang(navLang)) return navLang;
  }
  return 'en';
}

function createInitialState(): PlannerState {
  const currentMonth = new Date().getMonth() + 1;
  if (typeof window !== 'undefined') {
    const hashState = decodePlanHash(window.location.hash);
    if (hashState && hashState.climate && hashState.plants) {
      return {
        climate: hashState.climate,
        month: hashState.month ?? currentMonth,
        plants: hashState.plants,
        checks: {},
      };
    }

    const stored = loadPlannerState();
    if (stored) {
      return stored;
    }
  }

  return {
    climate: 'mediterranean',
    month: currentMonth,
    plants: [
      { uid: 'init-1', speciesId: 'monstera', placement: 'indoor', note: '' },
      { uid: 'init-2', speciesId: 'citrus_lemon', placement: 'terrace', note: '' },
      { uid: 'init-3', speciesId: 'lavandula', placement: 'outdoor', note: '' },
    ],
    checks: {},
  };
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(detectInitialLang);
  const [state, setState] = useState<PlannerState>(createInitialState);
  const [snapshots, setSnapshots] = useState<SavedSnapshot[]>(() => loadSnapshots());
  const [snapshotName, setSnapshotName] = useState('');
  const [plantSearch, setPlantSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<PlantCategoryId | 'all'>('all');
  const [newSpeciesId, setNewSpeciesId] = useState<SpeciesId>('hydrangea');
  const [newPlacement, setNewPlacement] = useState<PlacementType>('terrace');
  const [inspectedPlantUid, setInspectedPlantUid] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ui = UI_I18N[lang];
  const bot = BOTANICAL_I18N[lang];

  const filteredCatalog = useMemo(() => {
    const q = normalizeSearchText(plantSearch);
    return PLANT_CATALOG.filter((sp) => {
      if (categoryFilter !== 'all' && sp.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = normalizeSearchText(
        `${bot.speciesNames[sp.id]} ${sp.scientificName} ${sp.searchKeywords}`
      );
      return haystack.includes(q);
    });
  }, [plantSearch, categoryFilter, bot.speciesNames]);

  useEffect(() => {
    if (
      filteredCatalog.length > 0 &&
      !filteredCatalog.some((sp) => sp.id === newSpeciesId)
    ) {
      const first = filteredCatalog[0];
      setNewSpeciesId(first.id);
      setNewPlacement(first.idealPlacement);
    }
  }, [filteredCatalog, newSpeciesId]);

  // Sync canonical SEO, hreflang, dir="rtl"/"ltr", and dynamic JSON-LD
  useEffect(() => {
    saveLang(lang);
    syncDocumentSeo({
      lang,
      title: ui.seo.title,
      description: ui.seo.description,
      howToName: ui.seo.howToName,
      howToSteps: ui.seo.howToSteps,
      faqs: ui.editorial.faqs,
    });
  }, [lang, ui]);

  // Auto-save state to localStorage
  useEffect(() => {
    savePlannerState(state);
  }, [state]);

  // Keep inspected plant valid for 12-month view
  useEffect(() => {
    if (state.plants.length === 0) {
      setInspectedPlantUid('');
      return;
    }
    if (!state.plants.some((p) => p.uid === inspectedPlantUid)) {
      setInspectedPlantUid(state.plants[0].uid);
    }
  }, [state.plants, inspectedPlantUid]);

  // Clear status toast automatically
  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  // Compute monthly advice for all tracked plants
  const monthlyAdvices = useMemo(
    () => state.plants.map((entry) => evaluatePlantMonth(entry, state.climate, state.month)),
    [state.plants, state.climate, state.month]
  );

  // KPI metrics
  const kpis = useMemo(() => {
    const totalPlants = state.plants.length;
    const indoorCount = state.plants.filter((p) => p.placement === 'indoor').length;
    const terraceCount = state.plants.filter((p) => p.placement === 'terrace').length;
    const outdoorCount = state.plants.filter((p) => p.placement === 'outdoor').length;
    const urgentCount = monthlyAdvices.filter((a) => a.isUrgent).length;

    let totalTasks = 0;
    let doneTasks = 0;
    for (const adv of monthlyAdvices) {
      for (const taskKey of adv.checklistKeys) {
        totalTasks += 1;
        const cid = `${adv.entry.uid}-${state.month}-${taskKey}`;
        if (state.checks[cid]) doneTasks += 1;
      }
    }
    const progressPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    const lowestSafeTemp =
      monthlyAdvices.length > 0
        ? Math.max(...monthlyAdvices.map((a) => a.minSafeTempC))
        : null;
    const regionMinC = CLIMATE_PROFILES[state.climate].avgMinC[state.month - 1];

    return {
      totalPlants,
      indoorCount,
      terraceCount,
      outdoorCount,
      urgentCount,
      totalTasks,
      doneTasks,
      progressPct,
      lowestSafeTemp,
      regionMinC,
    };
  }, [state.plants, state.month, state.climate, state.checks, monthlyAdvices]);

  const inspectedPlant = useMemo(() => {
    return state.plants.find((p) => p.uid === inspectedPlantUid) ?? state.plants[0] ?? null;
  }, [state.plants, inspectedPlantUid]);

  const annualCalendar = useMemo(() => {
    if (!inspectedPlant) return [];
    return getAnnualCalendar(inspectedPlant.speciesId, inspectedPlant.placement, state.climate);
  }, [inspectedPlant, state.climate]);

  const shareUrl = useMemo(() => {
    const hash = encodePlanHash(state);
    return `${getCanonicalUrl(lang)}${hash}`;
  }, [state, lang]);

  const whatsAppUrl = useMemo(
    () => buildWhatsAppShareUrl(state, bot, shareUrl),
    [state, bot, shareUrl]
  );

  // Handlers
  const handleSelectLanguage = (nextLang: LangCode) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${window.location.hash}`);
    }
  };

  const handleLoadPreset = (preset: PresetPlan) => {
    setState((prev) => ({
      ...prev,
      climate: preset.climate,
      month: preset.month,
      plants: preset.plants.map((p, idx) => ({
        ...p,
        uid: `${preset.id}-${idx}-${Date.now()}`,
      })),
    }));
  };

  const handleAddPlant = (overrideSpeciesId?: SpeciesId) => {
    const targetId = overrideSpeciesId ?? newSpeciesId;
    const targetPlacement = overrideSpeciesId
      ? SPECIES_MAP[overrideSpeciesId].idealPlacement
      : newPlacement;
    const uid = `pl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setState((prev) => ({
      ...prev,
      plants: [
        ...prev.plants,
        { uid, speciesId: targetId, placement: targetPlacement, note: '' },
      ],
    }));
    setInspectedPlantUid(uid);
  };

  const handleUpdatePlant = (uid: string, patch: Partial<TrackedPlantEntry>) => {
    setState((prev) => ({
      ...prev,
      plants: prev.plants.map((p) => (p.uid === uid ? { ...p, ...patch } : p)),
    }));
  };

  const handleRemovePlant = (uid: string) => {
    setState((prev) => ({
      ...prev,
      plants: prev.plants.filter((p) => p.uid !== uid),
    }));
  };

  const handleToggleCheck = (uid: string, taskKey: string) => {
    const cid = `${uid}-${state.month}-${taskKey}`;
    setState((prev) => ({
      ...prev,
      checks: {
        ...prev.checks,
        [cid]: !prev.checks[cid],
      },
    }));
  };

  const handleSaveSnapshot = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultLabel = `${bot.climates[state.climate].name.split('(')[0].trim()} · ${bot.monthsLong[state.month - 1]}`;
    const name = snapshotName.trim() || defaultLabel;
    const snap: SavedSnapshot = {
      id: `snap-${Date.now()}`,
      name,
      savedAt: new Date().toISOString(),
      climate: state.climate,
      month: state.month,
      plants: state.plants,
      checks: state.checks,
    };
    const next = [snap, ...snapshots].slice(0, 15);
    setSnapshots(next);
    saveSnapshots(next);
    setSnapshotName('');
    // Also update browser hash statically for bookmarkability
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${encodePlanHash(state)}`);
    }
    setStatusNotice({ type: 'ok', text: ui.toolbar.snapshotSaved });
  };

  const handleRestoreSnapshot = (snap: SavedSnapshot) => {
    setState({
      climate: snap.climate,
      month: snap.month,
      plants: snap.plants.map((p, idx) => ({ ...p, uid: p.uid || `rest-${idx}-${Date.now()}` })),
      checks: snap.checks || {},
    });
  };

  const handleDeleteSnapshot = (id: string) => {
    const next = snapshots.filter((s) => s.id !== id);
    setSnapshots(next);
    saveSnapshots(next);
  };

  const handleCopyShareLink = async () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${encodePlanHash(state)}`);
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setStatusNotice({ type: 'ok', text: shareUrl });
    }
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedPlanJson(String(reader.result || ''));
      if (!parsed) {
        setStatusNotice({ type: 'err', text: ui.toolbar.importError });
      } else {
        setState(parsed);
        setStatusNotice({ type: 'ok', text: ui.toolbar.importSuccess });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentClimateRegion = bot.climates[state.climate];
  const currentMonthTempRange = `${CLIMATE_PROFILES[state.climate].avgMinC[state.month - 1]}–${CLIMATE_PROFILES[state.climate].avgMaxC[state.month - 1]}°C`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#planner"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-800 transition-colors"
          >
            PlantCareCue
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a href="#planner" className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {ui.nav.planner}
            </a>
            <a href="#calendar" className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {ui.nav.calendar}
            </a>
            <a href="#symptoms" className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {ui.nav.symptoms}
            </a>
            <a href="#guide" className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {ui.nav.guide}
            </a>
            <a href="#faq" className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {ui.nav.faq}
            </a>
          </nav>

          <div className="shrink-0">
            <label htmlFor="lang-switcher" className="sr-only">
              Language
            </label>
            <select
              id="lang-switcher"
              value={lang}
              onChange={(e) => handleSelectLanguage(e.target.value as LangCode)}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-800 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 whitespace-nowrap shrink-0"
            >
              {SUPPORTED_LANGS.map((code) => (
                <option key={code} value={code}>
                  {LANG_LABELS[code]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Hero & Quick Presets */}
        <section id="planner" className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print-card">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="max-w-3xl space-y-2.5">
                <p className="text-xs font-semibold text-blue-800 tracking-wide">
                  {ui.hero.kicker}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  {ui.hero.h1}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  {ui.hero.subtitle}
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  {ui.hero.privacyNote} · <span className="tabular-nums">{bot.monthsLong[state.month - 1]}</span> · {currentClimateRegion.name}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {ui.toolbar.printPlan}
                </button>
              </div>
            </div>

            {/* 1-Click Presets */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-2 no-print">
              <span className="text-xs font-semibold text-slate-500 me-1">
                {ui.presets.label}
              </span>
              {PRESET_PLANS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadPreset(preset)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {ui.presets.items[preset.id]}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 print-card">
              <div className="text-xs font-medium text-slate-500">{ui.kpis.activePlants}</div>
              <div className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
                {kpis.totalPlants}
              </div>
              <div className="mt-1 text-xs text-slate-500 tabular-nums">
                {bot.placements.indoor} {kpis.indoorCount} · {bot.placements.terrace} {kpis.terraceCount} · {bot.placements.outdoor} {kpis.outdoorCount}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 print-card">
              <div className="text-xs font-medium text-slate-500">{ui.kpis.urgentActions}</div>
              <div className={`mt-1.5 text-2xl font-bold tabular-nums ${kpis.urgentCount > 0 ? 'text-[#D97706]' : 'text-[#059669]'}`}>
                {kpis.urgentCount} / {kpis.totalPlants}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {bot.monthsLong[state.month - 1]} · <span className="tabular-nums">{currentMonthTempRange}</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 print-card">
              <div className="text-xs font-medium text-slate-500">{ui.kpis.checklistProgress}</div>
              <div className="mt-1.5 text-2xl font-bold text-[#059669] tabular-nums">
                {kpis.progressPct}%
              </div>
              <div className="mt-1 text-xs text-slate-500 tabular-nums">
                {kpis.doneTasks} / {kpis.totalTasks} {ui.kpis.tasksUnit}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 print-card">
              <div className="text-xs font-medium text-slate-500">{ui.kpis.minSafeTemp}</div>
              <div className="mt-1.5 text-2xl font-bold text-[#1E40AF] tabular-nums">
                {kpis.lowestSafeTemp !== null ? `${kpis.lowestSafeTemp}°C` : '—'}
              </div>
              <div className="mt-1 text-xs text-slate-500 tabular-nums">
                {ui.kpis.regionMinPrefix}: {kpis.regionMinC}°C
              </div>
            </div>
          </div>

          {/* Planner Configurator (Climate, Month, Plant Dropdowns) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 no-print">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Climate selector */}
              <div className="lg:col-span-6 space-y-2">
                <label htmlFor="climate-select" className="block text-sm font-semibold text-slate-800">
                  {ui.controls.climateLabel}
                </label>
                <select
                  id="climate-select"
                  value={state.climate}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      climate: e.target.value as ClimateRegionId,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-800"
                >
                  {CLIMATES_ORDER.map((c) => (
                    <option key={c} value={c}>
                      {bot.climates[c].name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500">{currentClimateRegion.desc}</p>
              </div>

              {/* Month selector */}
              <div className="lg:col-span-6 space-y-2">
                <label htmlFor="month-select" className="block text-sm font-semibold text-slate-800">
                  {ui.controls.monthLabel}
                </label>
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <select
                    id="month-select"
                    value={state.month}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        month: Number(e.target.value),
                      }))
                    }
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-800"
                  >
                    {bot.monthsLong.map((mName, idx) => (
                      <option key={idx + 1} value={idx + 1}>
                        {String(idx + 1).padStart(2, '0')} · {mName}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        month: new Date().getMonth() + 1,
                      }))
                    }
                    className="px-4 py-2.5 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {ui.controls.useCurrentMonth}
                  </button>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  {ui.cards.expectedRange}: {currentMonthTempRange} · {CLIMATE_PROFILES[state.climate].humidityPct[state.month - 1]}% RH
                </p>
              </div>
            </div>

            {/* Plant Search + Category Filter + Expanded Dropdown */}
            <div className="pt-5 border-t border-slate-200 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    aria-label={ui.controls.searchPlantPlaceholder}
                    value={plantSearch}
                    onChange={(e) => setPlantSearch(e.target.value)}
                    placeholder={ui.controls.searchPlantPlaceholder}
                    className="w-full ps-10 pe-9 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                  {plantSearch && (
                    <button
                      type="button"
                      onClick={() => setPlantSearch('')}
                      aria-label={ui.controls.clearSearch}
                      className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === 'all'
                        ? 'bg-white text-[#1E40AF] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {ui.controls.allCategoriesLabel} ({PLANT_CATALOG.length})
                  </button>
                  {CATEGORIES_ORDER.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-white text-[#1E40AF] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {bot.categories[cat]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick clickable search results when filtering */}
              {(plantSearch.trim().length > 0 || categoryFilter !== 'all') && (
                <div className="space-y-2">
                  {filteredCatalog.length === 0 ? (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
                      <span>{ui.controls.noSearchMatches}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPlantSearch('');
                          setCategoryFilter('all');
                        }}
                        className="font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                      >
                        {ui.controls.clearSearch}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pe-1">
                      {filteredCatalog.map((sp) => (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => {
                            setNewSpeciesId(sp.id);
                            setNewPlacement(sp.idealPlacement);
                            handleAddPlant(sp.id);
                          }}
                          className={`flex items-center justify-between gap-2.5 p-2.5 text-start border rounded-lg transition-colors cursor-pointer ${
                            newSpeciesId === sp.id
                              ? 'bg-blue-50/70 border-blue-300'
                              : 'bg-white hover:bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PlantBotanicalIcon speciesId={sp.id} className="w-8 h-8 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 truncate">
                                {bot.speciesNames[sp.id]}
                              </div>
                              <div className="text-[11px] italic text-slate-500 truncate">
                                {sp.scientificName} · {bot.placements[sp.idealPlacement]}
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#1E40AF] bg-blue-50 rounded-md shrink-0">
                            <Plus className="w-3 h-3" />
                            {ui.controls.addPlantBtn}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Dropdown + Placement + Add Button */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="add-species-select" className="block text-sm font-semibold text-slate-800">
                      {ui.controls.addPlantLabel}
                    </label>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {ui.controls.matchingCountLabel.replace('{count}', String(filteredCatalog.length))}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <PlantBotanicalIcon speciesId={newSpeciesId} className="w-10 h-10 shrink-0" />
                    <select
                      id="add-species-select"
                      value={newSpeciesId}
                      onChange={(e) => {
                        const nextId = e.target.value as SpeciesId;
                        setNewSpeciesId(nextId);
                        setNewPlacement(SPECIES_MAP[nextId].idealPlacement);
                      }}
                      className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-800"
                    >
                      {filteredCatalog.length === 0 ? (
                        <option value={newSpeciesId}>{ui.controls.noSearchMatches}</option>
                      ) : (
                        CATEGORIES_ORDER.map((cat) => {
                          const catItems = filteredCatalog.filter((sp) => sp.category === cat);
                          if (catItems.length === 0) return null;
                          return (
                            <optgroup key={cat} label={bot.categories[cat]}>
                              {catItems.map((sp) => (
                                <option key={sp.id} value={sp.id}>
                                  {bot.speciesNames[sp.id]} ({sp.scientificName})
                                </option>
                              ))}
                            </optgroup>
                          );
                        })
                      )}
                    </select>
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-1.5">
                  <span className="block text-sm font-semibold text-slate-800">
                    {ui.controls.placementLabel}
                  </span>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                    {PLACEMENTS_ORDER.map((pl) => (
                      <button
                        key={pl}
                        type="button"
                        onClick={() => setNewPlacement(pl)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          newPlacement === pl
                            ? 'bg-white text-[#1E40AF] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {bot.placements[pl]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <button
                    type="button"
                    disabled={filteredCatalog.length === 0}
                    onClick={() => handleAddPlant()}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {ui.controls.addPlantBtn}
                  </button>
                </div>
              </div>
            </div>

            {/* Editable Active Plant List */}
            {state.plants.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                {state.plants.map((entry) => (
                  <div
                    key={entry.uid}
                    className="flex flex-col md:flex-row md:items-center gap-3 p-3 bg-slate-50/70 border border-slate-200 rounded-lg"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <PlantBotanicalIcon speciesId={entry.speciesId} className="w-9 h-9 shrink-0" />
                      <select
                        aria-label={ui.controls.addPlantLabel}
                        value={entry.speciesId}
                        onChange={(e) =>
                          handleUpdatePlant(entry.uid, {
                            speciesId: e.target.value as SpeciesId,
                          })
                        }
                        className="flex-1 min-w-0 px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded-lg text-slate-900"
                      >
                        {CATEGORIES_ORDER.map((cat) => (
                          <optgroup key={cat} label={bot.categories[cat]}>
                            {PLANT_CATALOG.filter((sp) => sp.category === cat).map((sp) => (
                              <option key={sp.id} value={sp.id}>
                                {bot.speciesNames[sp.id]}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
                      {PLACEMENTS_ORDER.map((pl) => (
                        <button
                          key={pl}
                          type="button"
                          onClick={() => handleUpdatePlant(entry.uid, { placement: pl })}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            entry.placement === pl
                              ? 'bg-white text-[#1E40AF] font-semibold'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {bot.placements[pl]}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      value={entry.note || ''}
                      onChange={(e) => handleUpdatePlant(entry.uid, { note: e.target.value })}
                      placeholder={ui.controls.plantNotePlaceholder}
                      className="md:w-52 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 placeholder:text-slate-400"
                    />

                    <button
                      type="button"
                      onClick={() => handleRemovePlant(entry.uid)}
                      aria-label={ui.controls.removePlant}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {ui.controls.removePlant}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Monthly Action Cards & Interactive Checklist */}
          {monthlyAdvices.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <Sprout className="w-8 h-8 text-emerald-700 mx-auto" />
              <h2 className="text-lg font-bold text-slate-900">{ui.controls.emptyTitle}</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">{ui.controls.emptyBody}</p>
              <button
                type="button"
                onClick={() => handleLoadPreset(PRESET_PLANS[0])}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
              >
                {ui.controls.emptyAction}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {monthlyAdvices.map((adv) => {
                const statusBadgeStyle =
                  adv.statusLevel === 'alert'
                    ? 'bg-red-50 text-red-800 border-red-200'
                    : adv.statusLevel === 'caution'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200';

                const StatusIcon =
                  adv.statusLevel === 'alert'
                    ? ShieldAlert
                    : adv.statusLevel === 'caution'
                      ? AlertTriangle
                      : CheckCircle2;

                return (
                  <article
                    key={adv.entry.uid}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between print-card"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <PlantBotanicalIcon
                            speciesId={adv.species.id}
                            className="w-12 h-12 shrink-0"
                          />
                          <div className="min-w-0">
                            <h2 className="text-lg font-bold text-slate-900 leading-snug">
                              {bot.speciesNames[adv.species.id]}
                            </h2>
                            <p className="text-xs italic text-slate-500">
                              {adv.species.scientificName}
                            </p>
                            <p className="mt-1 text-xs text-slate-600 tabular-nums">
                              {bot.placements[adv.entry.placement]}
                              {adv.entry.note ? ` · ${adv.entry.note}` : ''} ·{' '}
                              {ui.cards.minSafeBadge} {adv.minSafeTempC}°C ·{' '}
                              {ui.cards.expectedRange} {adv.effectiveMinC}–{adv.effectiveMaxC}°C
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border rounded-md whitespace-nowrap ${statusBadgeStyle}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            {bot.statusLabels[adv.statusLevel]}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setInspectedPlantUid(adv.entry.uid);
                              document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-xs font-medium text-blue-800 hover:underline underline-offset-2 no-print cursor-pointer"
                          >
                            {ui.cards.viewAnnualBtn}
                          </button>
                        </div>
                      </div>

                      {/* 6 Care Guidance Rows */}
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.placementTransition}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            {bot.transitions[adv.transitionCue]}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.protectionCover}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            {bot.protections[adv.protectionCue]}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.wateringDrainage}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            <span className="font-mono-tabular font-semibold text-[#1E40AF]">
                              {ui.cards.everyDays
                                .replace('{min}', String(adv.wateringIntervalDays[0]))
                                .replace('{max}', String(adv.wateringIntervalDays[1]))}
                            </span>{' '}
                            — {bot.waterings[adv.wateringCue]}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.lightExposure}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            {bot.lights[adv.lightCue]}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.feedingSchedule}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            {bot.feedings[adv.feedingCue]}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {ui.cards.pestDiseaseWatch}
                          </div>
                          <p className="mt-1 text-slate-800 leading-relaxed">
                            <span className="font-semibold text-amber-800">
                              {bot.pests[adv.pestRisk].label}:
                            </span>{' '}
                            {bot.pests[adv.pestRisk].action}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Monthly Checklist */}
                    <div className="mt-5 pt-4 border-t border-slate-200">
                      <div className="text-xs font-semibold text-slate-700 mb-2.5">
                        {ui.cards.monthlyChecklist}
                      </div>
                      <ul className="space-y-2">
                        {adv.checklistKeys.map((taskKey) => {
                          const cid = `${adv.entry.uid}-${state.month}-${taskKey}`;
                          const checked = Boolean(state.checks[cid]);
                          return (
                            <li key={taskKey}>
                              <label className="flex items-start gap-2.5 text-sm cursor-pointer select-none group">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => handleToggleCheck(adv.entry.uid, taskKey)}
                                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669] cursor-pointer"
                                />
                                <span
                                  className={
                                    checked
                                      ? 'line-through text-slate-400'
                                      : 'text-slate-700 group-hover:text-slate-900'
                                  }
                                >
                                  {bot.checklistTasks[taskKey]}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Static Snapshots, Bookmarking, Sharing & Export Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 no-print">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {ui.toolbar.saveSnapshotLabel}
                </h2>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedLink ? ui.toolbar.copiedLink : ui.toolbar.copyLink}
                </button>

                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {ui.toolbar.shareWhatsApp}
                </a>

                <button
                  type="button"
                  onClick={() => downloadStaticHtmlReport(state, bot, ui, lang)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  {ui.toolbar.downloadHtml}
                </button>

                <button
                  type="button"
                  onClick={() => exportPlanCsv(state, bot, ui)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  {ui.toolbar.exportCsv}
                </button>

                <button
                  type="button"
                  onClick={() => exportPlanJson(state)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {ui.toolbar.exportJson}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {ui.toolbar.importJson}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJsonFile}
                  className="hidden"
                />
              </div>
            </div>

            {/* Save named static snapshot form */}
            <form
              onSubmit={handleSaveSnapshot}
              className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={snapshotName}
                onChange={(e) => setSnapshotName(e.target.value)}
                placeholder={ui.toolbar.snapshotPlaceholder}
                className="flex-1 px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#059669] hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookmarkCheck className="w-4 h-4" />
                {ui.toolbar.saveSnapshotBtn}
              </button>
            </form>

            {statusNotice && (
              <p
                role="status"
                className={`text-xs font-medium px-3 py-2 rounded-lg border ${
                  statusNotice.type === 'err'
                    ? 'bg-red-50 text-red-800 border-red-200'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                {statusNotice.text}
              </p>
            )}

            {/* Saved Static Snapshots List */}
            {snapshots.length > 0 && (
              <div className="pt-2 space-y-2">
                <div className="text-xs font-semibold text-slate-500">
                  {ui.toolbar.savedSnapshotsTitle}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {snapshots.map((snap) => (
                    <div
                      key={snap.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {snap.name}
                        </div>
                        <div className="text-[11px] text-slate-500 tabular-nums">
                          {bot.monthsShort[snap.month - 1]} · {snap.plants.length} {ui.kpis.activePlants.toLowerCase()}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleRestoreSnapshot(snap)}
                          className="px-2.5 py-1 text-xs font-semibold text-blue-800 bg-white border border-slate-300 hover:bg-blue-50 rounded-md cursor-pointer"
                        >
                          {ui.toolbar.loadSnapshot}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSnapshot(snap.id)}
                          aria-label={ui.toolbar.deleteSnapshot}
                          className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 12-Month Calendar & SVG Seasonality + Schematic */}
        <section id="calendar" className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 print-card">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#1E40AF]" />
                  {ui.calendar.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{ui.calendar.subtitle}</p>
              </div>

              {state.plants.length > 0 && (
                <div className="flex items-center gap-2.5 shrink-0 no-print">
                  <label htmlFor="inspect-plant-select" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                    {ui.calendar.selectPlantLabel}
                  </label>
                  <select
                    id="inspect-plant-select"
                    value={inspectedPlant?.uid || ''}
                    onChange={(e) => setInspectedPlantUid(e.target.value)}
                    className="px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded-lg text-slate-900"
                  >
                    {state.plants.map((pl) => (
                      <option key={pl.uid} value={pl.uid}>
                        {bot.speciesNames[pl.speciesId]} ({bot.placements[pl.placement]})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {inspectedPlant && annualCalendar.length > 0 && (
              <>
                {/* SVG Seasonality Chart */}
                <div>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {ui.charts.seasonalityTitle} — {bot.speciesNames[inspectedPlant.speciesId]} ({bot.placements[inspectedPlant.placement]})
                      </h3>
                      <p className="text-xs text-slate-500">{ui.charts.seasonalitySubtitle}</p>
                    </div>
                  </div>
                  <SeasonalityChartSvg
                    data={annualCalendar}
                    monthsShort={bot.monthsShort}
                    selectedMonth={state.month}
                    onSelectMonth={(m) => setState((prev) => ({ ...prev, month: m }))}
                    legends={{
                      thermal: ui.charts.thermalRiskLegend,
                      water: ui.charts.wateringNeedLegend,
                      light: ui.charts.lightLegend,
                      selected: ui.charts.safeThresholdLegend,
                    }}
                  />
                </div>

                {/* 12-Month Table */}
                <div className="overflow-x-auto pt-2">
                  <table className="w-full text-left border-collapse text-sm print-table">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pe-4">{ui.calendar.monthCol}</th>
                        <th className="py-2.5 px-3">{ui.calendar.phaseCol}</th>
                        <th className="py-2.5 px-3">{ui.calendar.tempCol}</th>
                        <th className="py-2.5 px-3">{ui.calendar.waterCol}</th>
                        <th className="py-2.5 px-3">{ui.calendar.feedingCol}</th>
                        <th className="py-2.5 ps-3">{ui.calendar.actionCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {annualCalendar.map((row) => {
                        const isSelected = row.month === state.month;
                        return (
                          <tr
                            key={row.month}
                            onClick={() => setState((prev) => ({ ...prev, month: row.month }))}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-2.5 pe-4 font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                              {bot.monthsShort[row.month - 1]}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <span
                                className={`text-xs font-semibold ${
                                  row.statusLevel === 'alert'
                                    ? 'text-red-700'
                                    : row.statusLevel === 'caution'
                                      ? 'text-amber-700'
                                      : 'text-emerald-700'
                                }`}
                              >
                                {bot.phaseLabels[row.phaseKey]}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-mono-tabular text-xs text-slate-700 whitespace-nowrap">
                              {row.effectiveMinC}–{row.effectiveMaxC}°C
                            </td>
                            <td className="py-2.5 px-3 font-mono-tabular text-xs text-blue-800 whitespace-nowrap">
                              {row.wateringIntervalDays[0]}–{row.wateringIntervalDays[1]}d
                            </td>
                            <td className="py-2.5 px-3 text-xs text-slate-600 max-w-xs">
                              {bot.feedings[row.feedingCue]}
                            </td>
                            <td className="py-2.5 ps-3 text-xs text-slate-700">
                              {bot.transitions[row.transitionCue]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Static PlantCareCueSvg Schematic */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <div>
                <h3 className="text-base font-bold text-slate-900">{ui.charts.schematicTitle}</h3>
                <p className="text-xs text-slate-500">{ui.charts.schematicSubtitle}</p>
              </div>
              <PlantCareCueSvg
                indoorTitle={ui.charts.schematicIndoorTitle}
                indoorSub={ui.charts.schematicIndoorSub}
                terraceTitle={ui.charts.schematicTerraceTitle}
                terraceSub={ui.charts.schematicTerraceSub}
                outdoorTitle={ui.charts.schematicOutdoorTitle}
                outdoorSub={ui.charts.schematicOutdoorSub}
              />
            </div>
          </div>
        </section>

        {/* AdSense Reserved Slot 1 (No CLS, Hidden in Print) */}
        {/* Google AdSense Display Unit — Top Editorial Break */}
        <aside
          aria-label="Advertisement"
          className="adsense-slot no-print min-h-[110px] w-full bg-white border border-slate-200 rounded-xl flex items-center justify-center p-4"
        >
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%', minHeight: '90px' }}
            data-ad-client="ca-pub-4319665628083464"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </aside>

        {/* Quick Symptoms & Prevention Guide */}
        <section id="symptoms" className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{ui.symptoms.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{ui.symptoms.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYMPTOMS_CATALOG.map((item) => {
              const copy = ui.symptoms.items[item.id];
              return (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 print-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{copy.name}</h3>
                    <span
                      className={`text-xs font-semibold ${
                        item.severity === 'alert' ? 'text-red-700' : 'text-amber-700'
                      }`}
                    >
                      {item.severity === 'alert' ? bot.statusLabels.alert : bot.statusLabels.caution}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{copy.signs}</p>
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-700">{ui.symptoms.triggerLabel}</strong> {copy.trigger}
                  </p>
                  <p className="text-xs text-emerald-800 bg-emerald-50/70 border border-emerald-200/70 rounded-lg p-2.5">
                    <strong>{ui.symptoms.fixLabel}</strong> {copy.fix}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Contextual Affiliation Block (bastelar-21) */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 no-print">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">{ui.affiliate.title}</h2>
            <p className="text-xs text-slate-500">{ui.affiliate.disclosure}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ui.affiliate.items.map((gear) => (
              <a
                key={gear.query}
                href={`https://www.amazon.es/s?k=${encodeURIComponent(gear.query)}&tag=bastelar-21`}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="flex flex-col justify-between p-4 bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {gear.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{gear.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                  {ui.affiliate.cta}
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* SEO Editorial Guide */}
        <section id="guide" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8 print-card">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">{ui.editorial.section1Title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {ui.editorial.section1Sub1Title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {ui.editorial.section1Sub1Body}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {ui.editorial.section1Sub2Title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {ui.editorial.section1Sub2Body}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">{ui.editorial.section2Title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {ui.editorial.section2Sub1Title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {ui.editorial.section2Sub1Body}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {ui.editorial.section2Sub2Title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {ui.editorial.section2Sub2Body}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">{ui.editorial.section3Title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{ui.editorial.section3Body1}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{ui.editorial.section3Body2}</p>
          </div>

          {/* Expandable FAQ */}
          <div id="faq" className="pt-6 border-t border-slate-200 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">{ui.editorial.faqTitle}</h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {ui.editorial.faqs.map((faq, idx) => (
                <details key={idx} className="group p-4" open={idx === 0}>
                  <summary className="font-semibold text-sm text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-slate-400 group-open:rotate-45 transition-transform text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Transparent Disclaimer */}
          <div className="pt-6 border-t border-slate-200 flex items-start gap-3 text-xs text-slate-500 leading-relaxed">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-700">{ui.editorial.disclaimerTitle}: </strong>
              {ui.editorial.disclaimerBody}
            </div>
          </div>
        </section>

        {/* AdSense Reserved Slot 2 (Bottom, No CLS, Hidden in Print) */}
        {/* Google AdSense Display Unit — Footer Break */}
        <aside
          aria-label="Advertisement"
          className="adsense-slot no-print min-h-[110px] w-full bg-white border border-slate-200 rounded-xl flex items-center justify-center p-4"
        >
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%', minHeight: '90px' }}
            data-ad-client="ca-pub-4319665628083464"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </aside>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>{ui.footer.copyright}</span>
          <span>{ui.footer.localNotice}</span>
        </div>
      </footer>
    </div>
  );
}
