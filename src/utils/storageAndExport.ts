import type { BotanicalDictionary, UiDictionary } from '../i18n/types';
import {
  CLIMATE_PROFILES,
  evaluatePlantMonth,
  getAnnualCalendar,
  SPECIES_MAP,
  type ClimateRegionId,
  type PlacementType,
  type SpeciesId,
  type TrackedPlantEntry,
} from './plantCareEngine';
import type { LangCode } from './seoConfig';

export interface PlannerState {
  climate: ClimateRegionId;
  month: number;
  plants: TrackedPlantEntry[];
  checks: Record<string, boolean>;
}

export interface SavedSnapshot {
  id: string;
  name: string;
  savedAt: string;
  climate: ClimateRegionId;
  month: number;
  plants: TrackedPlantEntry[];
  checks: Record<string, boolean>;
}

const STORAGE_STATE_KEY = 'plantcarecue_state_v1';
const STORAGE_SNAPSHOTS_KEY = 'plantcarecue_snapshots_v1';
const STORAGE_LANG_KEY = 'plantcarecue_lang_v1';

const VALID_CLIMATES: readonly ClimateRegionId[] = [
  'mediterranean',
  'continental',
  'atlantic',
  'subtropical',
];
const VALID_PLACEMENTS: readonly PlacementType[] = ['indoor', 'terrace', 'outdoor'];

export function isValidClimate(val: unknown): val is ClimateRegionId {
  return typeof val === 'string' && (VALID_CLIMATES as readonly string[]).includes(val);
}

export function isValidPlacement(val: unknown): val is PlacementType {
  return typeof val === 'string' && (VALID_PLACEMENTS as readonly string[]).includes(val);
}

export function isValidSpecies(val: unknown): val is SpeciesId {
  return typeof val === 'string' && Object.prototype.hasOwnProperty.call(SPECIES_MAP, val);
}

export function sanitizePlants(raw: unknown): TrackedPlantEntry[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: TrackedPlantEntry[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (
      item &&
      typeof item === 'object' &&
      isValidSpecies((item as TrackedPlantEntry).speciesId) &&
      isValidPlacement((item as TrackedPlantEntry).placement)
    ) {
      const entry = item as TrackedPlantEntry;
      cleaned.push({
        uid: typeof entry.uid === 'string' && entry.uid ? entry.uid : `plant-${i}-${Date.now()}`,
        speciesId: entry.speciesId,
        placement: entry.placement,
        note: typeof entry.note === 'string' ? entry.note.slice(0, 120) : '',
      });
    }
  }
  return cleaned;
}

export function loadSavedLang(): LangCode | null {
  try {
    const val = localStorage.getItem(STORAGE_LANG_KEY);
    return val as LangCode | null;
  } catch {
    return null;
  }
}

export function saveLang(lang: LangCode): void {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage quota errors
  }
}

export function loadPlannerState(): PlannerState | null {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlannerState>;
    if (!isValidClimate(parsed.climate)) return null;
    const month =
      typeof parsed.month === 'number' && parsed.month >= 1 && parsed.month <= 12
        ? Math.round(parsed.month)
        : new Date().getMonth() + 1;
    const plants = sanitizePlants(parsed.plants);
    const checks: Record<string, boolean> = {};
    if (parsed.checks && typeof parsed.checks === 'object') {
      for (const [k, v] of Object.entries(parsed.checks)) {
        if (typeof v === 'boolean') checks[k] = v;
      }
    }
    return { climate: parsed.climate, month, plants, checks };
  } catch {
    return null;
  }
}

export function savePlannerState(state: PlannerState): void {
  try {
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSnapshots(): SavedSnapshot[] {
  try {
    const raw = localStorage.getItem(STORAGE_SNAPSHOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (s) =>
          s &&
          typeof s.id === 'string' &&
          typeof s.name === 'string' &&
          isValidClimate(s.climate) &&
          typeof s.month === 'number'
      )
      .map((s) => ({
        id: s.id,
        name: String(s.name).slice(0, 80),
        savedAt: typeof s.savedAt === 'string' ? s.savedAt : new Date().toISOString(),
        climate: s.climate,
        month: Math.max(1, Math.min(12, Math.round(s.month))),
        plants: sanitizePlants(s.plants),
        checks: s.checks && typeof s.checks === 'object' ? s.checks : {},
      }));
  } catch {
    return [];
  }
}

export function saveSnapshots(snapshots: SavedSnapshot[]): void {
  try {
    localStorage.setItem(STORAGE_SNAPSHOTS_KEY, JSON.stringify(snapshots));
  } catch {
    // Ignore storage quota errors
  }
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Utf8(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodePlanHash(state: PlannerState): string {
  const compact = {
    c: state.climate,
    m: state.month,
    p: state.plants.map((pl) => [pl.speciesId, pl.placement, pl.note || '']),
  };
  return `#p=${toBase64Utf8(JSON.stringify(compact))}`;
}

export function decodePlanHash(hash: string): Partial<PlannerState> | null {
  try {
    if (!hash.startsWith('#p=')) return null;
    const raw = fromBase64Utf8(hash.slice(3));
    const parsed = JSON.parse(raw) as {
      c?: unknown;
      m?: unknown;
      p?: unknown;
    };
    if (!isValidClimate(parsed.c)) return null;
    const month =
      typeof parsed.m === 'number' && parsed.m >= 1 && parsed.m <= 12
        ? Math.round(parsed.m)
        : new Date().getMonth() + 1;
    const plants: TrackedPlantEntry[] = [];
    if (Array.isArray(parsed.p)) {
      parsed.p.forEach((tuple, idx) => {
        if (
          Array.isArray(tuple) &&
          isValidSpecies(tuple[0]) &&
          isValidPlacement(tuple[1])
        ) {
          plants.push({
            uid: `shared-${idx}-${Date.now()}`,
            speciesId: tuple[0],
            placement: tuple[1],
            note: typeof tuple[2] === 'string' ? tuple[2].slice(0, 120) : '',
          });
        }
      });
    }
    return { climate: parsed.c, month, plants };
  } catch {
    return null;
  }
}

export function buildWhatsAppShareUrl(
  state: PlannerState,
  bot: BotanicalDictionary,
  shareUrl: string
): string {
  const climateName = bot.climates[state.climate].name;
  const monthName = bot.monthsLong[state.month - 1];
  const plantLines = state.plants
    .slice(0, 6)
    .map((p) => {
      const advice = evaluatePlantMonth(p, state.climate, state.month);
      return `- ${bot.speciesNames[p.speciesId]} (${bot.placements[p.placement]}): ${bot.transitions[advice.transitionCue]}`;
    })
    .join('\n');

  const text = `PlantCareCue · ${climateName} · ${monthName}\n${plantLines}\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function triggerDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportPlanJson(state: PlannerState): void {
  const payload = {
    app: 'PlantCareCue',
    exportedAt: new Date().toISOString(),
    ...state,
  };
  triggerDownload(
    `plantcarecue-${state.climate}-m${state.month}.json`,
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8'
  );
}

export function parseImportedPlanJson(text: string): PlannerState | null {
  try {
    const parsed = JSON.parse(text) as Partial<PlannerState>;
    if (!isValidClimate(parsed.climate)) return null;
    const month =
      typeof parsed.month === 'number' && parsed.month >= 1 && parsed.month <= 12
        ? Math.round(parsed.month)
        : new Date().getMonth() + 1;
    const plants = sanitizePlants(parsed.plants);
    const checks: Record<string, boolean> = {};
    if (parsed.checks && typeof parsed.checks === 'object') {
      for (const [k, v] of Object.entries(parsed.checks)) {
        if (typeof v === 'boolean') checks[k] = v;
      }
    }
    return { climate: parsed.climate, month, plants, checks };
  } catch {
    return null;
  }
}

function csvCell(value: string | number): string {
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
}

export function exportPlanCsv(
  state: PlannerState,
  bot: BotanicalDictionary,
  ui: UiDictionary
): void {
  const headers = [
    'Species',
    'Scientific Name',
    'Placement',
    'Note',
    'Status',
    'Min Safe C',
    'Expected Min C',
    'Expected Max C',
    'Watering Days',
    'Transition Action',
    'Protection',
    'Light',
    'Feeding',
    'Pest & Disease Watch',
  ];

  const rows = state.plants.map((entry) => {
    const adv = evaluatePlantMonth(entry, state.climate, state.month);
    return [
      bot.speciesNames[entry.speciesId],
      adv.species.scientificName,
      bot.placements[entry.placement],
      entry.note || '',
      bot.statusLabels[adv.statusLevel],
      adv.minSafeTempC,
      adv.effectiveMinC,
      adv.effectiveMaxC,
      `${adv.wateringIntervalDays[0]}-${adv.wateringIntervalDays[1]}`,
      bot.transitions[adv.transitionCue],
      bot.protections[adv.protectionCue],
      bot.lights[adv.lightCue],
      bot.feedings[adv.feedingCue],
      `${bot.pests[adv.pestRisk].label}: ${bot.pests[adv.pestRisk].action}`,
    ]
      .map(csvCell)
      .join(',');
  });

  // Also append 12-month summary for the first plant if present
  const annualLines: string[] = [];
  if (state.plants.length > 0) {
    const first = state.plants[0];
    const annual = getAnnualCalendar(first.speciesId, first.placement, state.climate);
    annualLines.push('');
    annualLines.push(
      [
        csvCell(`${ui.calendar.title}: ${bot.speciesNames[first.speciesId]} (${bot.placements[first.placement]})`),
      ].join(',')
    );
    annualLines.push(
      [
        ui.calendar.monthCol,
        ui.calendar.phaseCol,
        'Min C',
        'Max C',
        ui.calendar.waterCol,
        ui.calendar.feedingCol,
        ui.calendar.actionCol,
      ]
        .map(csvCell)
        .join(',')
    );
    for (const row of annual) {
      annualLines.push(
        [
          bot.monthsLong[row.month - 1],
          bot.phaseLabels[row.phaseKey],
          row.effectiveMinC,
          row.effectiveMaxC,
          `${row.wateringIntervalDays[0]}-${row.wateringIntervalDays[1]}d`,
          bot.feedings[row.feedingCue],
          bot.transitions[row.transitionCue],
        ]
          .map(csvCell)
          .join(',')
      );
    }
  }

  const csvContent =
    '\uFEFF' +
    [
      [csvCell(`PlantCareCue`), csvCell(bot.climates[state.climate].name), csvCell(bot.monthsLong[state.month - 1])].join(','),
      headers.map(csvCell).join(','),
      ...rows,
      ...annualLines,
    ].join('\n');

  triggerDownload(
    `plantcarecue-${state.climate}-m${state.month}.csv`,
    csvContent,
    'text/csv;charset=utf-8'
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadStaticHtmlReport(
  state: PlannerState,
  bot: BotanicalDictionary,
  ui: UiDictionary,
  lang: LangCode
): void {
  const climateInfo = bot.climates[state.climate];
  const monthName = bot.monthsLong[state.month - 1];
  const profile = CLIMATE_PROFILES[state.climate];
  const regionMin = profile.avgMinC[state.month - 1];
  const regionMax = profile.avgMaxC[state.month - 1];

  const cardsHtml = state.plants
    .map((entry) => {
      const adv = evaluatePlantMonth(entry, state.climate, state.month);
      const tasksHtml = adv.checklistKeys
        .map((k) => {
          const checkId = `${entry.uid}-${state.month}-${k}`;
          const done = Boolean(state.checks[checkId]);
          return `<li>${done ? '&#9745;' : '&#9744;'} ${escapeHtml(bot.checklistTasks[k])}</li>`;
        })
        .join('');

      return `
        <article class="card">
          <div class="card-head">
            <div>
              <h2>${escapeHtml(bot.speciesNames[entry.speciesId])} <span>(${escapeHtml(adv.species.scientificName)})</span></h2>
              <p class="meta">${escapeHtml(bot.placements[entry.placement])}${entry.note ? ' · ' + escapeHtml(entry.note) : ''} · ${escapeHtml(ui.cards.minSafeBadge)}: ${adv.minSafeTempC}°C · ${escapeHtml(ui.cards.expectedRange)}: ${adv.effectiveMinC}–${adv.effectiveMaxC}°C</p>
            </div>
            <span class="status status-${adv.statusLevel}">${escapeHtml(bot.statusLabels[adv.statusLevel])}</span>
          </div>
          <div class="grid">
            <div><strong>${escapeHtml(ui.cards.placementTransition)}</strong><p>${escapeHtml(bot.transitions[adv.transitionCue])}</p></div>
            <div><strong>${escapeHtml(ui.cards.protectionCover)}</strong><p>${escapeHtml(bot.protections[adv.protectionCue])}</p></div>
            <div><strong>${escapeHtml(ui.cards.wateringDrainage)}</strong><p><strong>${escapeHtml(ui.cards.everyDays.replace('{min}', String(adv.wateringIntervalDays[0])).replace('{max}', String(adv.wateringIntervalDays[1])))}</strong> — ${escapeHtml(bot.waterings[adv.wateringCue])}</p></div>
            <div><strong>${escapeHtml(ui.cards.lightExposure)}</strong><p>${escapeHtml(bot.lights[adv.lightCue])}</p></div>
            <div><strong>${escapeHtml(ui.cards.feedingSchedule)}</strong><p>${escapeHtml(bot.feedings[adv.feedingCue])}</p></div>
            <div><strong>${escapeHtml(ui.cards.pestDiseaseWatch)}</strong><p><strong>${escapeHtml(bot.pests[adv.pestRisk].label)}:</strong> ${escapeHtml(bot.pests[adv.pestRisk].action)}</p></div>
          </div>
          <div class="tasks"><strong>${escapeHtml(ui.cards.monthlyChecklist)}</strong><ul>${tasksHtml}</ul></div>
        </article>
      `;
    })
    .join('');

  const html = `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>PlantCareCue — ${escapeHtml(climateInfo.name)} · ${escapeHtml(monthName)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #F8FAFC; color: #0F172A; margin: 0; padding: 24px; line-height: 1.5; }
    .wrap { max-width: 960px; margin: 0 auto; }
    .head { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin-bottom: 20px; }
    h1 { margin: 0 0 6px; font-size: 22px; }
    .sub { color: #475569; margin: 0; font-size: 14px; }
    .card { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 18px; margin-bottom: 16px; }
    .card-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; border-bottom: 1px solid #E2E8F0; padding-bottom: 12px; margin-bottom: 12px; }
    .card-head h2 { margin: 0; font-size: 18px; }
    .card-head h2 span { font-weight: 400; color: #64748B; font-size: 14px; font-style: italic; }
    .meta { margin: 4px 0 0; font-size: 13px; color: #475569; }
    .status { font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 6px; border: 1px solid #CBD5E1; white-space: nowrap; }
    .status-safe { background: #ECFDF5; color: #065F46; border-color: #A7F3D0; }
    .status-caution { background: #FFFBEB; color: #92400E; border-color: #FDE68A; }
    .status-alert { background: #FEF2F2; color: #991B1B; border-color: #FECACA; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; font-size: 13px; }
    .grid p { margin: 4px 0 0; color: #334155; }
    .tasks { margin-top: 14px; padding-top: 12px; border-top: 1px solid #E2E8F0; font-size: 13px; }
    .tasks ul { margin: 6px 0 0; padding-left: 18px; }
    .foot { font-size: 12px; color: #64748B; text-align: center; margin-top: 24px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head">
      <h1>PlantCareCue · ${escapeHtml(monthName)}</h1>
      <p class="sub">${escapeHtml(climateInfo.name)} (${regionMin}–${regionMax}°C) · ${escapeHtml(new Date().toLocaleDateString())}</p>
    </div>
    ${cardsHtml}
    <p class="foot">PlantCareCue · https://plantcarecue.bastelar.com/ · Offline Static Care Report</p>
  </div>
</body>
</html>`;

  triggerDownload(
    `plantcarecue-report-${state.climate}-m${state.month}.html`,
    html,
    'text/html;charset=utf-8'
  );
}
