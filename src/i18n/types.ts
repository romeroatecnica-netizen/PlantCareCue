import type {
  AnnualPhaseKey,
  CareStatusLevel,
  ChecklistTaskKey,
  ClimateRegionId,
  FeedingCueId,
  LightCueId,
  PestRiskId,
  PlacementType,
  PlantCategoryId,
  PresetPlan,
  ProtectionCueId,
  SpeciesId,
  SymptomItem,
  TransitionCueId,
  WateringCueId,
} from '../utils/plantCareEngine';

export interface UiDictionary {
  seo: {
    title: string;
    description: string;
    howToName: string;
    howToSteps: { name: string; text: string }[];
  };
  nav: {
    planner: string;
    calendar: string;
    symptoms: string;
    guide: string;
    faq: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    privacyNote: string;
  };
  presets: {
    label: string;
    items: Record<PresetPlan['id'], string>;
  };
  controls: {
    climateLabel: string;
    monthLabel: string;
    useCurrentMonth: string;
    addPlantLabel: string;
    searchPlantPlaceholder: string;
    allCategoriesLabel: string;
    matchingCountLabel: string;
    noSearchMatches: string;
    clearSearch: string;
    placementLabel: string;
    addPlantBtn: string;
    plantNotePlaceholder: string;
    removePlant: string;
    emptyTitle: string;
    emptyBody: string;
    emptyAction: string;
  };
  toolbar: {
    saveSnapshotLabel: string;
    snapshotPlaceholder: string;
    saveSnapshotBtn: string;
    savedSnapshotsTitle: string;
    loadSnapshot: string;
    deleteSnapshot: string;
    copyLink: string;
    copiedLink: string;
    shareWhatsApp: string;
    exportJson: string;
    importJson: string;
    exportCsv: string;
    downloadHtml: string;
    printPlan: string;
    importError: string;
    importSuccess: string;
    snapshotSaved: string;
  };
  kpis: {
    activePlants: string;
    urgentActions: string;
    checklistProgress: string;
    minSafeTemp: string;
    tasksUnit: string;
    regionMinPrefix: string;
  };
  cards: {
    placementTransition: string;
    protectionCover: string;
    wateringDrainage: string;
    lightExposure: string;
    feedingSchedule: string;
    pestDiseaseWatch: string;
    monthlyChecklist: string;
    everyDays: string;
    minSafeBadge: string;
    expectedRange: string;
    viewAnnualBtn: string;
  };
  calendar: {
    title: string;
    subtitle: string;
    selectPlantLabel: string;
    monthCol: string;
    phaseCol: string;
    tempCol: string;
    waterCol: string;
    feedingCol: string;
    actionCol: string;
    clickHint: string;
  };
  charts: {
    seasonalityTitle: string;
    seasonalitySubtitle: string;
    thermalRiskLegend: string;
    wateringNeedLegend: string;
    lightLegend: string;
    safeThresholdLegend: string;
    schematicTitle: string;
    schematicSubtitle: string;
    schematicIndoorTitle: string;
    schematicIndoorSub: string;
    schematicTerraceTitle: string;
    schematicTerraceSub: string;
    schematicOutdoorTitle: string;
    schematicOutdoorSub: string;
  };
  symptoms: {
    title: string;
    subtitle: string;
    triggerLabel: string;
    fixLabel: string;
    items: Record<
      SymptomItem['id'],
      { name: string; signs: string; trigger: string; fix: string }
    >;
  };
  affiliate: {
    title: string;
    disclosure: string;
    cta: string;
    items: {
      title: string;
      desc: string;
      query: string;
    }[];
  };
  editorial: {
    section1Title: string;
    section1Sub1Title: string;
    section1Sub1Body: string;
    section1Sub2Title: string;
    section1Sub2Body: string;
    section2Title: string;
    section2Sub1Title: string;
    section2Sub1Body: string;
    section2Sub2Title: string;
    section2Sub2Body: string;
    section3Title: string;
    section3Body1: string;
    section3Body2: string;
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  footer: {
    copyright: string;
    localNotice: string;
  };
}

export interface BotanicalDictionary {
  monthsShort: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];
  monthsLong: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];
  climates: Record<ClimateRegionId, { name: string; desc: string }>;
  placements: Record<PlacementType, string>;
  categories: Record<PlantCategoryId, string>;
  speciesNames: Record<SpeciesId, string>;
  statusLabels: Record<CareStatusLevel, string>;
  phaseLabels: Record<AnnualPhaseKey, string>;
  transitions: Record<TransitionCueId, string>;
  protections: Record<ProtectionCueId, string>;
  waterings: Record<WateringCueId, string>;
  lights: Record<LightCueId, string>;
  feedings: Record<FeedingCueId, string>;
  pests: Record<PestRiskId, { label: string; action: string }>;
  checklistTasks: Record<ChecklistTaskKey, string>;
}
