export type ClimateRegionId = 'mediterranean' | 'continental' | 'atlantic' | 'subtropical';
export type PlacementType = 'indoor' | 'terrace' | 'outdoor';
export type PlantCategoryId =
  | 'indoor_foliage'
  | 'terrace_mediterranean'
  | 'herbs_edibles'
  | 'climbers_ornamentals';

export type SpeciesId =
  | 'monstera'
  | 'ficus_elastica'
  | 'ficus_lyrata'
  | 'sansevieria'
  | 'pothos'
  | 'calathea'
  | 'spathiphyllum'
  | 'zamioculcas'
  | 'chlorophytum'
  | 'philodendron'
  | 'anthurium'
  | 'dracaena'
  | 'orchid_phalaenopsis'
  | 'kentia'
  | 'aloe_vera'
  | 'jade_crassula'
  | 'lavandula'
  | 'geranium'
  | 'citrus_lemon'
  | 'citrus_orange'
  | 'olea'
  | 'hydrangea'
  | 'azalea'
  | 'camellia'
  | 'hibiscus'
  | 'dipladenia'
  | 'petunia'
  | 'agapanthus'
  | 'cycas'
  | 'nerium_oleander'
  | 'rosmarinus'
  | 'tomato'
  | 'brassica'
  | 'basil'
  | 'mint'
  | 'strawberry'
  | 'pepper'
  | 'fig_ficus_carica'
  | 'bougainvillea'
  | 'punica'
  | 'jasminum'
  | 'rosa'
  | 'wisteria'
  | 'ivy';

export type CareStatusLevel = 'safe' | 'caution' | 'alert';

export type TransitionCueId =
  | 'move_indoors_now'
  | 'shelter_or_fleece'
  | 'acclimate_outdoors_shade'
  | 'move_to_terrace_safe'
  | 'add_afternoon_shade'
  | 'keep_bright_indoor'
  | 'keep_current_spot'
  | 'overwinter_cool_bright';

export type ProtectionCueId =
  | 'frost_fleece_elevate_pot'
  | 'mulch_root_zone'
  | 'windbreak_and_drainage'
  | 'shade_cloth_30_50'
  | 'keep_away_from_radiators'
  | 'rain_shelter_prevent_rot'
  | 'no_special_cover';

export type WateringCueId =
  | 'dormant_sparse_water'
  | 'moderate_top_dry'
  | 'regular_even_moisture'
  | 'frequent_morning_deep'
  | 'summer_heat_check_daily'
  | 'winter_rain_check_drainage';

export type LightCueId =
  | 'south_bright_winter'
  | 'bright_indirect_filtered'
  | 'full_sun_6h_plus'
  | 'morning_sun_afternoon_shade'
  | 'cool_bright_dormancy';

export type FeedingCueId =
  | 'skip_dormancy'
  | 'light_start_spring'
  | 'balanced_biweekly'
  | 'citrus_iron_biweekly'
  | 'bloom_potassium_biweekly'
  | 'low_nutrient_drought_plant';

export type PestRiskId =
  | 'spider_mite_dry'
  | 'mealybug_scale'
  | 'aphids_new_shoots'
  | 'powdery_mildew_humidity'
  | 'root_rot_cold_wet'
  | 'sun_scorch_uv'
  | 'iron_chlorosis'
  | 'low_pest_pressure';

export type ChecklistTaskKey =
  | 'check_min_temp_shelter'
  | 'apply_frost_fleece_mulch'
  | 'acclimate_outdoors_gradual'
  | 'install_terrace_shade'
  | 'inspect_undersides_pests'
  | 'treat_neem_potassium_soap'
  | 'adjust_watering_drainage'
  | 'wipe_leaves_humidity'
  | 'apply_seasonal_fertilizer'
  | 'prune_dead_or_air_flow'
  | 'check_pot_saucer_stagnant';

export type AnnualPhaseKey =
  | 'dormant'
  | 'frost_watch'
  | 'transition_out'
  | 'active_growth'
  | 'heat_watch'
  | 'shelter_in';

export interface ClimateProfile {
  id: ClimateRegionId;
  avgMinC: readonly number[];
  avgMaxC: readonly number[];
  humidityPct: readonly number[];
  sunIndex: readonly number[];
  rainIndex: readonly number[];
}

export interface PlantSpecies {
  id: SpeciesId;
  scientificName: string;
  searchKeywords: string;
  category: PlantCategoryId;
  minSafeTempC: number;
  frostCoverTempC: number;
  heatScorchTempC: number;
  prefersAcidicIron: boolean;
  droughtTolerant: boolean;
  fullSunLover: boolean;
  winterDormant: boolean;
  activeMonths: readonly number[];
  baseWaterDaysActive: number;
  baseWaterDaysDormant: number;
  idealPlacement: PlacementType;
}

export interface TrackedPlantEntry {
  uid: string;
  speciesId: SpeciesId;
  placement: PlacementType;
  note?: string;
}

export interface PlantMonthlyAdvice {
  entry: TrackedPlantEntry;
  species: PlantSpecies;
  month: number;
  climate: ClimateRegionId;
  statusLevel: CareStatusLevel;
  effectiveMinC: number;
  effectiveMaxC: number;
  minSafeTempC: number;
  wateringIntervalDays: [number, number];
  transitionCue: TransitionCueId;
  protectionCue: ProtectionCueId;
  wateringCue: WateringCueId;
  lightCue: LightCueId;
  feedingCue: FeedingCueId;
  pestRisk: PestRiskId;
  checklistKeys: ChecklistTaskKey[];
  isUrgent: boolean;
}

export interface AnnualMonthSummary {
  month: number;
  phaseKey: AnnualPhaseKey;
  statusLevel: CareStatusLevel;
  effectiveMinC: number;
  effectiveMaxC: number;
  wateringIntervalDays: [number, number];
  transitionCue: TransitionCueId;
  feedingCue: FeedingCueId;
  pestRisk: PestRiskId;
  thermalRiskPct: number;
  wateringDemandPct: number;
  lightIntensityPct: number;
}

export interface PresetPlan {
  id: 'mediterranean_mix' | 'continental_frost' | 'atlantic_humid' | 'summer_pest_watch';
  climate: ClimateRegionId;
  month: number;
  plants: TrackedPlantEntry[];
}

export interface SymptomItem {
  id:
    | 'spider_mites'
    | 'mealybugs'
    | 'aphids'
    | 'powdery_mildew'
    | 'sun_scorch'
    | 'iron_chlorosis';
  severity: 'caution' | 'alert';
}

export const CLIMATE_PROFILES: Record<ClimateRegionId, ClimateProfile> = {
  mediterranean: {
    id: 'mediterranean',
    avgMinC: [5, 6, 8, 10, 14, 18, 21, 21, 18, 14, 9, 6],
    avgMaxC: [14, 15, 18, 21, 25, 30, 33, 33, 29, 24, 18, 15],
    humidityPct: [68, 65, 62, 58, 54, 46, 42, 44, 54, 64, 70, 71],
    sunIndex: [45, 55, 68, 78, 88, 96, 100, 96, 82, 65, 48, 42],
    rainIndex: [45, 40, 42, 45, 32, 12, 5, 8, 35, 65, 62, 50],
  },
  continental: {
    id: 'continental',
    avgMinC: [-2, -1, 2, 6, 10, 15, 18, 17, 13, 7, 2, -1],
    avgMaxC: [7, 10, 14, 18, 23, 29, 34, 33, 27, 20, 12, 8],
    humidityPct: [72, 66, 58, 54, 50, 40, 34, 36, 46, 60, 72, 75],
    sunIndex: [40, 52, 66, 76, 86, 95, 98, 94, 78, 60, 44, 36],
    rainIndex: [38, 34, 40, 52, 54, 28, 12, 14, 32, 50, 46, 42],
  },
  atlantic: {
    id: 'atlantic',
    avgMinC: [5, 5, 7, 8, 11, 14, 16, 16, 14, 11, 8, 6],
    avgMaxC: [11, 12, 14, 16, 19, 22, 24, 24, 22, 18, 14, 12],
    humidityPct: [84, 82, 78, 76, 74, 72, 72, 74, 78, 82, 85, 86],
    sunIndex: [28, 38, 52, 64, 74, 80, 82, 76, 62, 44, 30, 24],
    rainIndex: [85, 78, 74, 68, 58, 45, 38, 44, 62, 82, 90, 88],
  },
  subtropical: {
    id: 'subtropical',
    avgMinC: [12, 13, 14, 16, 19, 22, 24, 24, 22, 19, 15, 13],
    avgMaxC: [20, 21, 23, 25, 28, 31, 33, 33, 31, 27, 23, 21],
    humidityPct: [72, 70, 68, 68, 70, 72, 74, 76, 76, 74, 72, 72],
    sunIndex: [58, 66, 76, 84, 92, 96, 98, 95, 86, 74, 62, 55],
    rainIndex: [35, 32, 34, 40, 48, 55, 60, 65, 68, 58, 45, 38],
  },
};

export const PLANT_CATALOG: readonly PlantSpecies[] = [
  // 1. Indoor Foliage & Tropicals (16)
  {
    id: 'monstera',
    scientificName: 'Monstera deliciosa',
    searchKeywords: 'monstera costilla de adan swiss cheese deliciosa tropical',
    category: 'indoor_foliage',
    minSafeTempC: 10,
    frostCoverTempC: 12,
    heatScorchTempC: 31,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 13,
    idealPlacement: 'indoor',
  },
  {
    id: 'ficus_elastica',
    scientificName: 'Ficus elastica',
    searchKeywords: 'ficus elastica gomero arbol del caucho rubber plant',
    category: 'indoor_foliage',
    minSafeTempC: 9,
    frostCoverTempC: 11,
    heatScorchTempC: 33,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 8,
    baseWaterDaysDormant: 15,
    idealPlacement: 'indoor',
  },
  {
    id: 'ficus_lyrata',
    scientificName: 'Ficus lyrata',
    searchKeywords: 'ficus lyrata lira fiddle leaf fig violin',
    category: 'indoor_foliage',
    minSafeTempC: 12,
    frostCoverTempC: 14,
    heatScorchTempC: 31,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 14,
    idealPlacement: 'indoor',
  },
  {
    id: 'sansevieria',
    scientificName: 'Dracaena trifasciata',
    searchKeywords: 'sansevieria lengua de suegra espada san jorge snake plant',
    category: 'indoor_foliage',
    minSafeTempC: 7,
    frostCoverTempC: 10,
    heatScorchTempC: 36,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: false,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 14,
    baseWaterDaysDormant: 26,
    idealPlacement: 'indoor',
  },
  {
    id: 'pothos',
    scientificName: 'Epipremnum aureum',
    searchKeywords: 'pothos poto potos epipremnum colgante jiboia',
    category: 'indoor_foliage',
    minSafeTempC: 10,
    frostCoverTempC: 12,
    heatScorchTempC: 31,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 12,
    idealPlacement: 'indoor',
  },
  {
    id: 'calathea',
    scientificName: 'Goeppertia / Maranta',
    searchKeywords: 'calathea maranta calatea prayer plant',
    category: 'indoor_foliage',
    minSafeTempC: 13,
    frostCoverTempC: 15,
    heatScorchTempC: 29,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 9,
    idealPlacement: 'indoor',
  },
  {
    id: 'spathiphyllum',
    scientificName: 'Spathiphyllum wallisii',
    searchKeywords: 'spathiphyllum espatifilo cuna de moises peace lily lirio de la paz',
    category: 'indoor_foliage',
    minSafeTempC: 12,
    frostCoverTempC: 14,
    heatScorchTempC: 30,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 9,
    idealPlacement: 'indoor',
  },
  {
    id: 'zamioculcas',
    scientificName: 'Zamioculcas zamiifolia',
    searchKeywords: 'zamioculcas zamioculca zz plant gem',
    category: 'indoor_foliage',
    minSafeTempC: 10,
    frostCoverTempC: 13,
    heatScorchTempC: 34,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: false,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 14,
    baseWaterDaysDormant: 24,
    idealPlacement: 'indoor',
  },
  {
    id: 'chlorophytum',
    scientificName: 'Chlorophytum comosum',
    searchKeywords: 'chlorophytum cinta malamadre lazo de amor spider plant',
    category: 'indoor_foliage',
    minSafeTempC: 5,
    frostCoverTempC: 8,
    heatScorchTempC: 31,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 6,
    baseWaterDaysDormant: 12,
    idealPlacement: 'indoor',
  },
  {
    id: 'philodendron',
    scientificName: 'Philodendron hederaceum',
    searchKeywords: 'philodendron filodendro brasil heartleaf',
    category: 'indoor_foliage',
    minSafeTempC: 11,
    frostCoverTempC: 13,
    heatScorchTempC: 31,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 13,
    idealPlacement: 'indoor',
  },
  {
    id: 'anthurium',
    scientificName: 'Anthurium andraeanum',
    searchKeywords: 'anthurium anturio flamingo flower flor roja',
    category: 'indoor_foliage',
    minSafeTempC: 13,
    frostCoverTempC: 15,
    heatScorchTempC: 30,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 6,
    baseWaterDaysDormant: 10,
    idealPlacement: 'indoor',
  },
  {
    id: 'dracaena',
    scientificName: 'Dracaena fragrans / marginata',
    searchKeywords: 'dracaena dracena tronco de brasil palo de agua',
    category: 'indoor_foliage',
    minSafeTempC: 10,
    frostCoverTempC: 12,
    heatScorchTempC: 32,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 9,
    baseWaterDaysDormant: 16,
    idealPlacement: 'indoor',
  },
  {
    id: 'orchid_phalaenopsis',
    scientificName: 'Phalaenopsis spp.',
    searchKeywords: 'orchid orquidea phalaenopsis mariposa',
    category: 'indoor_foliage',
    minSafeTempC: 14,
    frostCoverTempC: 16,
    heatScorchTempC: 30,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 11,
    idealPlacement: 'indoor',
  },
  {
    id: 'kentia',
    scientificName: 'Howea forsteriana',
    searchKeywords: 'kentia palmera interior howea palm areca',
    category: 'indoor_foliage',
    minSafeTempC: 7,
    frostCoverTempC: 10,
    heatScorchTempC: 32,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 14,
    idealPlacement: 'indoor',
  },
  {
    id: 'aloe_vera',
    scientificName: 'Aloe barbadensis miller',
    searchKeywords: 'aloe vera sabila suculenta succulent',
    category: 'indoor_foliage',
    minSafeTempC: 4,
    frostCoverTempC: 7,
    heatScorchTempC: 38,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 12,
    baseWaterDaysDormant: 24,
    idealPlacement: 'terrace',
  },
  {
    id: 'jade_crassula',
    scientificName: 'Crassula ovata',
    searchKeywords: 'crassula ovata arbol de jade moneda suculenta jade plant',
    category: 'indoor_foliage',
    minSafeTempC: 3,
    frostCoverTempC: 6,
    heatScorchTempC: 37,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 12,
    baseWaterDaysDormant: 24,
    idealPlacement: 'terrace',
  },

  // 2. Terrace, Balcony & Mediterranean (14)
  {
    id: 'hydrangea',
    scientificName: 'Hydrangea macrophylla',
    searchKeywords: 'hydrangea hortensia hortensa hortensias sombra',
    category: 'terrace_mediterranean',
    minSafeTempC: -8,
    frostCoverTempC: -2,
    heatScorchTempC: 29,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 3,
    baseWaterDaysDormant: 12,
    idealPlacement: 'terrace',
  },
  {
    id: 'lavandula',
    scientificName: 'Lavandula angustifolia',
    searchKeywords: 'lavandula lavanda espliego cantueso lavender',
    category: 'terrace_mediterranean',
    minSafeTempC: -10,
    frostCoverTempC: -5,
    heatScorchTempC: 38,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 18,
    idealPlacement: 'outdoor',
  },
  {
    id: 'geranium',
    scientificName: 'Pelargonium zonale',
    searchKeywords: 'geranium geranio gitanilla pelargonium balcon',
    category: 'terrace_mediterranean',
    minSafeTempC: 2,
    frostCoverTempC: 5,
    heatScorchTempC: 35,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 14,
    idealPlacement: 'terrace',
  },
  {
    id: 'citrus_lemon',
    scientificName: 'Citrus × limon',
    searchKeywords: 'citrus lemon limonero limon citrico',
    category: 'terrace_mediterranean',
    minSafeTempC: 1,
    frostCoverTempC: 4,
    heatScorchTempC: 36,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 12,
    idealPlacement: 'terrace',
  },
  {
    id: 'citrus_orange',
    scientificName: 'Citrus × sinensis / calamondin',
    searchKeywords: 'citrus orange naranjo mandarino calamondin kumquat',
    category: 'terrace_mediterranean',
    minSafeTempC: 0,
    frostCoverTempC: 3,
    heatScorchTempC: 37,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 13,
    idealPlacement: 'terrace',
  },
  {
    id: 'olea',
    scientificName: 'Olea europaea',
    searchKeywords: 'olea europaea olivo aceituno olive tree',
    category: 'terrace_mediterranean',
    minSafeTempC: -7,
    frostCoverTempC: -2,
    heatScorchTempC: 40,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 20,
    idealPlacement: 'outdoor',
  },
  {
    id: 'azalea',
    scientificName: 'Rhododendron simsii',
    searchKeywords: 'azalea rododendro acidofila flor',
    category: 'terrace_mediterranean',
    minSafeTempC: -2,
    frostCoverTempC: 2,
    heatScorchTempC: 28,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 10,
    idealPlacement: 'terrace',
  },
  {
    id: 'camellia',
    scientificName: 'Camellia japonica',
    searchKeywords: 'camellia camelia japonica acidofila flor invierno',
    category: 'terrace_mediterranean',
    minSafeTempC: -6,
    frostCoverTempC: -1,
    heatScorchTempC: 29,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 10,
    idealPlacement: 'terrace',
  },
  {
    id: 'hibiscus',
    scientificName: 'Hibiscus rosa-sinensis',
    searchKeywords: 'hibiscus hibisco rosa de china cayena pacifico',
    category: 'terrace_mediterranean',
    minSafeTempC: 4,
    frostCoverTempC: 7,
    heatScorchTempC: 37,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 3,
    baseWaterDaysDormant: 12,
    idealPlacement: 'terrace',
  },
  {
    id: 'dipladenia',
    scientificName: 'Mandevilla sanderi',
    searchKeywords: 'dipladenia mandevilla jazmin chileno trepadora',
    category: 'terrace_mediterranean',
    minSafeTempC: 5,
    frostCoverTempC: 8,
    heatScorchTempC: 36,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 14,
    idealPlacement: 'terrace',
  },
  {
    id: 'petunia',
    scientificName: 'Petunia × hybrida',
    searchKeywords: 'petunia surfinia balconera flores verano',
    category: 'terrace_mediterranean',
    minSafeTempC: 4,
    frostCoverTempC: 7,
    heatScorchTempC: 35,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 2,
    baseWaterDaysDormant: 10,
    idealPlacement: 'terrace',
  },
  {
    id: 'agapanthus',
    scientificName: 'Agapanthus africanus',
    searchKeywords: 'agapanthus agapanto lirio africano flor azul',
    category: 'terrace_mediterranean',
    minSafeTempC: -4,
    frostCoverTempC: 0,
    heatScorchTempC: 37,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 16,
    idealPlacement: 'outdoor',
  },
  {
    id: 'cycas',
    scientificName: 'Cycas revoluta',
    searchKeywords: 'cycas cica palma sago sagú revoluta',
    category: 'terrace_mediterranean',
    minSafeTempC: -3,
    frostCoverTempC: 1,
    heatScorchTempC: 39,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 8,
    baseWaterDaysDormant: 20,
    idealPlacement: 'terrace',
  },
  {
    id: 'nerium_oleander',
    scientificName: 'Nerium oleander',
    searchKeywords: 'nerium oleander adelfa laurel de flor',
    category: 'terrace_mediterranean',
    minSafeTempC: -5,
    frostCoverTempC: -1,
    heatScorchTempC: 41,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 18,
    idealPlacement: 'outdoor',
  },

  // 3. Herbs, Orchard & Edibles (8)
  {
    id: 'rosmarinus',
    scientificName: 'Salvia rosmarinus',
    searchKeywords: 'rosmarinus romero rosemary aromatica',
    category: 'herbs_edibles',
    minSafeTempC: -6,
    frostCoverTempC: -2,
    heatScorchTempC: 38,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 7,
    baseWaterDaysDormant: 18,
    idealPlacement: 'outdoor',
  },
  {
    id: 'tomato',
    scientificName: 'Solanum lycopersicum',
    searchKeywords: 'tomato tomatera tomate cherry huerta',
    category: 'herbs_edibles',
    minSafeTempC: 7,
    frostCoverTempC: 10,
    heatScorchTempC: 35,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 2,
    baseWaterDaysDormant: 7,
    idealPlacement: 'outdoor',
  },
  {
    id: 'brassica',
    scientificName: 'Brassica oleracea',
    searchKeywords: 'brassica col coles de invierno kale repollo brocoli cabbage',
    category: 'herbs_edibles',
    minSafeTempC: -5,
    frostCoverTempC: -2,
    heatScorchTempC: 28,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: false,
    activeMonths: [1, 2, 3, 4, 9, 10, 11, 12],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 8,
    idealPlacement: 'outdoor',
  },
  {
    id: 'basil',
    scientificName: 'Ocimum basilicum',
    searchKeywords: 'basil albahaca aromatica cocina',
    category: 'herbs_edibles',
    minSafeTempC: 10,
    frostCoverTempC: 12,
    heatScorchTempC: 34,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 2,
    baseWaterDaysDormant: 7,
    idealPlacement: 'terrace',
  },
  {
    id: 'mint',
    scientificName: 'Mentha spicata',
    searchKeywords: 'mint menta hierbabuena aromatica',
    category: 'herbs_edibles',
    minSafeTempC: -10,
    frostCoverTempC: -4,
    heatScorchTempC: 32,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: false,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 3,
    baseWaterDaysDormant: 12,
    idealPlacement: 'terrace',
  },
  {
    id: 'strawberry',
    scientificName: 'Fragaria × ananassa',
    searchKeywords: 'strawberry fresa fresal freson frutal maceta',
    category: 'herbs_edibles',
    minSafeTempC: -6,
    frostCoverTempC: -1,
    heatScorchTempC: 32,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 3,
    baseWaterDaysDormant: 12,
    idealPlacement: 'terrace',
  },
  {
    id: 'pepper',
    scientificName: 'Capsicum annuum',
    searchKeywords: 'pepper pimiento guindilla chili padron huerta',
    category: 'herbs_edibles',
    minSafeTempC: 8,
    frostCoverTempC: 11,
    heatScorchTempC: 35,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9],
    baseWaterDaysActive: 3,
    baseWaterDaysDormant: 8,
    idealPlacement: 'outdoor',
  },
  {
    id: 'fig_ficus_carica',
    scientificName: 'Ficus carica',
    searchKeywords: 'fig higuera higo breva frutal mediterraneo',
    category: 'herbs_edibles',
    minSafeTempC: -8,
    frostCoverTempC: -3,
    heatScorchTempC: 40,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 6,
    baseWaterDaysDormant: 18,
    idealPlacement: 'outdoor',
  },

  // 4. Climbers, Roses & Ornamentals (6)
  {
    id: 'bougainvillea',
    scientificName: 'Bougainvillea glabra',
    searchKeywords: 'bougainvillea buganvilla buganvilia veranera trinitaria',
    category: 'climbers_ornamentals',
    minSafeTempC: 3,
    frostCoverTempC: 6,
    heatScorchTempC: 39,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 18,
    idealPlacement: 'terrace',
  },
  {
    id: 'punica',
    scientificName: 'Punica granatum',
    searchKeywords: 'punica granatum granado granada pomegranate',
    category: 'climbers_ornamentals',
    minSafeTempC: -8,
    frostCoverTempC: -3,
    heatScorchTempC: 39,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 16,
    idealPlacement: 'outdoor',
  },
  {
    id: 'jasminum',
    scientificName: 'Jasminum officinale',
    searchKeywords: 'jasminum jazmin jasmine trepadora olor',
    category: 'climbers_ornamentals',
    minSafeTempC: -3,
    frostCoverTempC: 1,
    heatScorchTempC: 35,
    prefersAcidicIron: true,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 14,
    idealPlacement: 'terrace',
  },
  {
    id: 'rosa',
    scientificName: 'Rosa spp.',
    searchKeywords: 'rosa rosal rosas rose bush trepador pitimini',
    category: 'climbers_ornamentals',
    minSafeTempC: -12,
    frostCoverTempC: -6,
    heatScorchTempC: 36,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 4,
    baseWaterDaysDormant: 16,
    idealPlacement: 'outdoor',
  },
  {
    id: 'wisteria',
    scientificName: 'Wisteria sinensis',
    searchKeywords: 'wisteria glicinia glicina pergola trepadora',
    category: 'climbers_ornamentals',
    minSafeTempC: -15,
    frostCoverTempC: -8,
    heatScorchTempC: 36,
    prefersAcidicIron: false,
    droughtTolerant: false,
    fullSunLover: true,
    winterDormant: true,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 5,
    baseWaterDaysDormant: 18,
    idealPlacement: 'outdoor',
  },
  {
    id: 'ivy',
    scientificName: 'Hedera helix',
    searchKeywords: 'ivy hedera helix hiedra enredadera sombra',
    category: 'climbers_ornamentals',
    minSafeTempC: -15,
    frostCoverTempC: -8,
    heatScorchTempC: 30,
    prefersAcidicIron: false,
    droughtTolerant: true,
    fullSunLover: false,
    winterDormant: false,
    activeMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    baseWaterDaysActive: 6,
    baseWaterDaysDormant: 14,
    idealPlacement: 'terrace',
  },
];

export const SPECIES_MAP: Record<SpeciesId, PlantSpecies> = PLANT_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SpeciesId, PlantSpecies>
);

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const PRESET_PLANS: readonly PresetPlan[] = [
  {
    id: 'mediterranean_mix',
    climate: 'mediterranean',
    month: 12,
    plants: [
      { uid: 'preset-1', speciesId: 'monstera', placement: 'indoor' },
      { uid: 'preset-2', speciesId: 'citrus_lemon', placement: 'terrace' },
      { uid: 'preset-3', speciesId: 'lavandula', placement: 'outdoor' },
    ],
  },
  {
    id: 'continental_frost',
    climate: 'continental',
    month: 1,
    plants: [
      { uid: 'preset-4', speciesId: 'olea', placement: 'terrace' },
      { uid: 'preset-5', speciesId: 'geranium', placement: 'terrace' },
      { uid: 'preset-6', speciesId: 'rosmarinus', placement: 'outdoor' },
    ],
  },
  {
    id: 'atlantic_humid',
    climate: 'atlantic',
    month: 4,
    plants: [
      { uid: 'preset-7', speciesId: 'calathea', placement: 'indoor' },
      { uid: 'preset-8', speciesId: 'pothos', placement: 'indoor' },
      { uid: 'preset-9', speciesId: 'hydrangea', placement: 'terrace' },
    ],
  },
  {
    id: 'summer_pest_watch',
    climate: 'mediterranean',
    month: 7,
    plants: [
      { uid: 'preset-10', speciesId: 'bougainvillea', placement: 'terrace' },
      { uid: 'preset-11', speciesId: 'tomato', placement: 'outdoor' },
      { uid: 'preset-12', speciesId: 'sansevieria', placement: 'indoor' },
    ],
  },
];

export const SYMPTOMS_CATALOG: readonly SymptomItem[] = [
  { id: 'spider_mites', severity: 'alert' },
  { id: 'mealybugs', severity: 'caution' },
  { id: 'aphids', severity: 'caution' },
  { id: 'powdery_mildew', severity: 'alert' },
  { id: 'sun_scorch', severity: 'alert' },
  { id: 'iron_chlorosis', severity: 'caution' },
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getEffectiveTemps(
  climate: ClimateRegionId,
  month: number,
  placement: PlacementType
): { minC: number; maxC: number; humidity: number; sun: number; rain: number } {
  const idx = clamp(month, 1, 12) - 1;
  const profile = CLIMATE_PROFILES[climate];
  const rawMin = profile.avgMinC[idx];
  const rawMax = profile.avgMaxC[idx];
  const rawHumidity = profile.humidityPct[idx];
  const rawSun = profile.sunIndex[idx];
  const rawRain = profile.rainIndex[idx];

  if (placement === 'indoor') {
    const indoorMin = Math.max(17, Math.min(22, rawMin + 14));
    const indoorMax = Math.max(21, Math.min(27, rawMax + 3));
    const indoorHumidity = rawMin < 10 ? Math.max(35, rawHumidity - 22) : Math.max(40, rawHumidity - 8);
    return {
      minC: indoorMin,
      maxC: indoorMax,
      humidity: indoorHumidity,
      sun: Math.round(rawSun * 0.45),
      rain: 0,
    };
  }

  if (placement === 'terrace') {
    return {
      minC: rawMin + 1,
      maxC: rawMax + 2,
      humidity: Math.max(30, rawHumidity - 5),
      sun: rawSun,
      rain: Math.round(rawRain * 0.7),
    };
  }

  return {
    minC: rawMin,
    maxC: rawMax,
    humidity: rawHumidity,
    sun: rawSun,
    rain: rawRain,
  };
}

export function evaluatePlantMonth(
  entry: TrackedPlantEntry,
  climate: ClimateRegionId,
  month: number
): PlantMonthlyAdvice {
  const species = SPECIES_MAP[entry.speciesId];
  const { minC, maxC, humidity, sun, rain } = getEffectiveTemps(climate, month, entry.placement);
  const isActive = species.activeMonths.includes(month);
  const isSpringTransition = month === 4 || month === 5;
  const isAutumnTransition = month === 10 || month === 11;

  let statusLevel: CareStatusLevel = 'safe';
  let transitionCue: TransitionCueId = 'keep_current_spot';
  let protectionCue: ProtectionCueId = 'no_special_cover';

  const belowSafe = minC <= species.minSafeTempC;
  const nearFrost = minC <= species.frostCoverTempC;
  const heatRisk = maxC >= species.heatScorchTempC && entry.placement !== 'indoor';
  const tooSunnyForShadePlant =
    !species.fullSunLover && entry.placement !== 'indoor' && sun >= 72;

  if (entry.placement === 'indoor') {
    if (
      (species.id === 'citrus_lemon' ||
        species.id === 'citrus_orange' ||
        species.id === 'olea' ||
        species.id === 'lavandula' ||
        species.id === 'geranium' ||
        species.id === 'bougainvillea' ||
        species.id === 'hibiscus' ||
        species.id === 'dipladenia' ||
        species.id === 'rosmarinus') &&
      minC >= 16 &&
      CLIMATE_PROFILES[climate].avgMinC[month - 1] >= species.frostCoverTempC
    ) {
      if (isSpringTransition) {
        statusLevel = 'caution';
        transitionCue = 'acclimate_outdoors_shade';
      } else if (month >= 5 && month <= 9) {
        statusLevel = 'caution';
        transitionCue = 'move_to_terrace_safe';
      } else {
        transitionCue = 'keep_bright_indoor';
      }
    } else if (species.winterDormant && (month === 12 || month === 1 || month === 2)) {
      transitionCue = 'overwinter_cool_bright';
      if (humidity < 42) {
        protectionCue = 'keep_away_from_radiators';
        statusLevel = 'caution';
      }
    } else if (humidity < 44) {
      protectionCue = 'keep_away_from_radiators';
      transitionCue = 'keep_bright_indoor';
    } else {
      transitionCue = 'keep_bright_indoor';
    }
  } else {
    if (belowSafe) {
      statusLevel = 'alert';
      if (species.category === 'indoor_foliage' || species.minSafeTempC >= 5) {
        transitionCue = 'move_indoors_now';
        protectionCue = 'frost_fleece_elevate_pot';
      } else {
        transitionCue = 'shelter_or_fleece';
        protectionCue =
          entry.placement === 'terrace' ? 'frost_fleece_elevate_pot' : 'mulch_root_zone';
      }
    } else if (nearFrost) {
      statusLevel = 'caution';
      transitionCue =
        species.minSafeTempC >= 7 && isAutumnTransition
          ? 'move_indoors_now'
          : 'shelter_or_fleece';
      protectionCue =
        entry.placement === 'terrace' ? 'frost_fleece_elevate_pot' : 'mulch_root_zone';
    } else if (heatRisk || tooSunnyForShadePlant) {
      statusLevel = 'alert';
      transitionCue = 'add_afternoon_shade';
      protectionCue = 'shade_cloth_30_50';
    } else if (
      isSpringTransition &&
      (species.category === 'indoor_foliage' || species.minSafeTempC >= 4)
    ) {
      statusLevel = 'caution';
      transitionCue = 'acclimate_outdoors_shade';
      protectionCue = 'windbreak_and_drainage';
    } else if (rain >= 72 && species.droughtTolerant) {
      statusLevel = 'caution';
      transitionCue = 'keep_current_spot';
      protectionCue = 'rain_shelter_prevent_rot';
    }
  }

  let baseDays = isActive ? species.baseWaterDaysActive : species.baseWaterDaysDormant;
  if (entry.placement === 'terrace') {
    baseDays = Math.max(1, Math.round(baseDays * 0.8));
  } else if (entry.placement === 'indoor') {
    baseDays = Math.round(baseDays * 1.15);
  }
  if (maxC >= 30 && entry.placement !== 'indoor') {
    baseDays = Math.max(1, Math.round(baseDays * 0.65));
  } else if (minC <= 8 && entry.placement !== 'indoor') {
    baseDays = Math.round(baseDays * 1.45);
  }
  if (rain >= 65 && entry.placement === 'outdoor') {
    baseDays = Math.round(baseDays * 1.5);
  }

  const minDays = Math.max(1, Math.floor(baseDays * 0.85));
  const maxDays = Math.max(minDays + 1, Math.ceil(baseDays * 1.2));

  let wateringCue: WateringCueId = 'moderate_top_dry';
  if (rain >= 65 && entry.placement !== 'indoor' && !isActive) {
    wateringCue = 'winter_rain_check_drainage';
  } else if (!isActive || (species.winterDormant && minDays >= 12)) {
    wateringCue = 'dormant_sparse_water';
  } else if (maxC >= 30 && entry.placement !== 'indoor') {
    wateringCue = 'summer_heat_check_daily';
  } else if (!species.droughtTolerant && isActive && baseDays <= 5) {
    wateringCue = 'frequent_morning_deep';
  } else if (!species.droughtTolerant) {
    wateringCue = 'regular_even_moisture';
  }

  let lightCue: LightCueId = 'bright_indirect_filtered';
  if (entry.placement === 'indoor') {
    lightCue =
      species.winterDormant && (month === 12 || month === 1 || month === 2)
        ? 'cool_bright_dormancy'
        : sun <= 50 || species.fullSunLover
          ? 'south_bright_winter'
          : 'bright_indirect_filtered';
  } else if (heatRisk || tooSunnyForShadePlant) {
    lightCue = 'morning_sun_afternoon_shade';
  } else if (species.fullSunLover) {
    lightCue = 'full_sun_6h_plus';
  } else {
    lightCue = 'morning_sun_afternoon_shade';
  }

  let feedingCue: FeedingCueId = 'skip_dormancy';
  if (!isActive || minC <= 9) {
    feedingCue = 'skip_dormancy';
  } else if (month === 3 || month === 4) {
    feedingCue = species.prefersAcidicIron ? 'citrus_iron_biweekly' : 'light_start_spring';
  } else if (species.prefersAcidicIron) {
    feedingCue = 'citrus_iron_biweekly';
  } else if (species.droughtTolerant && species.category !== 'climbers_ornamentals') {
    feedingCue = 'low_nutrient_drought_plant';
  } else if (
    species.id === 'tomato' ||
    species.id === 'pepper' ||
    species.id === 'strawberry' ||
    species.id === 'geranium' ||
    species.id === 'petunia' ||
    species.id === 'hibiscus' ||
    species.id === 'dipladenia' ||
    species.id === 'bougainvillea' ||
    species.id === 'jasminum' ||
    species.id === 'rosa' ||
    species.id === 'punica'
  ) {
    feedingCue = 'bloom_potassium_biweekly';
  } else {
    feedingCue = 'balanced_biweekly';
  }

  let pestRisk: PestRiskId = 'low_pest_pressure';
  if (heatRisk || tooSunnyForShadePlant) {
    pestRisk = 'sun_scorch_uv';
  } else if (rain >= 65 && minC <= 13 && species.droughtTolerant) {
    pestRisk = 'root_rot_cold_wet';
  } else if (humidity >= 72 && maxC >= 16 && maxC <= 28) {
    pestRisk = 'powdery_mildew_humidity';
  } else if (humidity <= 48 && (maxC >= 24 || entry.placement === 'indoor')) {
    pestRisk = 'spider_mite_dry';
  } else if (species.prefersAcidicIron && isActive && (month === 4 || month === 5 || month === 6)) {
    pestRisk = 'iron_chlorosis';
  } else if (
    isActive &&
    (month === 4 || month === 5 || month === 6) &&
    (species.id === 'tomato' ||
      species.id === 'pepper' ||
      species.id === 'rosa' ||
      species.id === 'hibiscus' ||
      species.id === 'geranium' ||
      species.id === 'citrus_lemon' ||
      species.id === 'citrus_orange' ||
      species.id === 'hydrangea' ||
      species.id === 'basil' ||
      species.id === 'jasminum')
  ) {
    pestRisk = 'aphids_new_shoots';
  } else if (
    species.id === 'monstera' ||
    species.id === 'ficus_elastica' ||
    species.id === 'ficus_lyrata' ||
    species.id === 'orchid_phalaenopsis' ||
    species.id === 'citrus_lemon' ||
    species.id === 'citrus_orange' ||
    species.id === 'olea' ||
    species.id === 'cycas' ||
    species.id === 'bougainvillea'
  ) {
    pestRisk = 'mealybug_scale';
  }

  if (
    statusLevel === 'safe' &&
    (pestRisk === 'powdery_mildew_humidity' ||
      pestRisk === 'spider_mite_dry' ||
      pestRisk === 'root_rot_cold_wet')
  ) {
    statusLevel = 'caution';
  }

  const checklistKeys: ChecklistTaskKey[] = [];
  if (belowSafe || nearFrost) {
    checklistKeys.push('check_min_temp_shelter');
    checklistKeys.push('apply_frost_fleece_mulch');
  } else if (
    transitionCue === 'acclimate_outdoors_shade' ||
    transitionCue === 'move_to_terrace_safe'
  ) {
    checklistKeys.push('acclimate_outdoors_gradual');
  } else if (heatRisk || tooSunnyForShadePlant) {
    checklistKeys.push('install_terrace_shade');
  }

  checklistKeys.push('adjust_watering_drainage');
  if (entry.placement !== 'outdoor') {
    checklistKeys.push('check_pot_saucer_stagnant');
  }
  if (pestRisk !== 'low_pest_pressure') {
    checklistKeys.push('inspect_undersides_pests');
    if (
      pestRisk === 'spider_mite_dry' ||
      pestRisk === 'mealybug_scale' ||
      pestRisk === 'aphids_new_shoots'
    ) {
      checklistKeys.push('treat_neem_potassium_soap');
    }
  }
  if (feedingCue !== 'skip_dormancy') {
    checklistKeys.push('apply_seasonal_fertilizer');
  } else if (entry.placement === 'indoor' && humidity < 45) {
    checklistKeys.push('wipe_leaves_humidity');
  } else {
    checklistKeys.push('prune_dead_or_air_flow');
  }

  const dedupedChecklist = Array.from(new Set(checklistKeys)).slice(0, 4);

  return {
    entry,
    species,
    month,
    climate,
    statusLevel,
    effectiveMinC: minC,
    effectiveMaxC: maxC,
    minSafeTempC: species.minSafeTempC,
    wateringIntervalDays: [minDays, maxDays],
    transitionCue,
    protectionCue,
    wateringCue,
    lightCue,
    feedingCue,
    pestRisk,
    checklistKeys: dedupedChecklist,
    isUrgent: statusLevel !== 'safe',
  };
}

export function getAnnualCalendar(
  speciesId: SpeciesId,
  placement: PlacementType,
  climate: ClimateRegionId
): AnnualMonthSummary[] {
  const results: AnnualMonthSummary[] = [];
  for (let m = 1; m <= 12; m++) {
    const advice = evaluatePlantMonth({ uid: 'annual', speciesId, placement }, climate, m);
    const sun = getEffectiveTemps(climate, m, placement).sun;

    let phaseKey: AnnualPhaseKey = 'active_growth';
    if (
      advice.transitionCue === 'move_indoors_now' ||
      advice.transitionCue === 'shelter_or_fleece'
    ) {
      phaseKey = m >= 9 ? 'shelter_in' : 'frost_watch';
    } else if (
      advice.transitionCue === 'acclimate_outdoors_shade' ||
      advice.transitionCue === 'move_to_terrace_safe'
    ) {
      phaseKey = 'transition_out';
    } else if (advice.transitionCue === 'add_afternoon_shade') {
      phaseKey = 'heat_watch';
    } else if (!advice.species.activeMonths.includes(m)) {
      phaseKey = 'dormant';
    }

    const avgWaterDays = (advice.wateringIntervalDays[0] + advice.wateringIntervalDays[1]) / 2;
    const wateringDemandPct = clamp(Math.round(115 - avgWaterDays * 5.2), 12, 98);
    const marginToFrost = advice.effectiveMinC - advice.minSafeTempC;
    const thermalRiskPct =
      advice.transitionCue === 'add_afternoon_shade'
        ? clamp(Math.round(70 + (advice.effectiveMaxC - advice.species.heatScorchTempC) * 6), 55, 98)
        : clamp(Math.round(92 - marginToFrost * 5.5), 8, 98);

    const lightIntensityPct = clamp(Math.round(sun), 15, 100);

    results.push({
      month: m,
      phaseKey,
      statusLevel: advice.statusLevel,
      effectiveMinC: advice.effectiveMinC,
      effectiveMaxC: advice.effectiveMaxC,
      wateringIntervalDays: advice.wateringIntervalDays,
      transitionCue: advice.transitionCue,
      feedingCue: advice.feedingCue,
      pestRisk: advice.pestRisk,
      thermalRiskPct,
      wateringDemandPct,
      lightIntensityPct,
    });
  }
  return results;
}
