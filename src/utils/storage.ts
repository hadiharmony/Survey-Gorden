import { AppDataState } from '../types/gorden';
import { DEFAULT_SETTINGS, createSeedState } from '../data/seedData';

const STORAGE_KEY = 'ukurgorden_app_state_v1';

export function loadAppData(): AppDataState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw) as Partial<AppDataState>;
    if (!parsed || !Array.isArray(parsed.catalog) || !Array.isArray(parsed.projects)) {
      return createSeedState();
    }
    const prevVersion = parsed.version || 1;
    const prevSettings = parsed.settings || ({} as Partial<AppDataState['settings']>);
    const migratedClientDiscount =
      prevVersion < 2 &&
      (prevSettings.rollerClientDiscountPct === undefined ||
        prevSettings.rollerClientDiscountPct === 0)
        ? DEFAULT_SETTINGS.rollerClientDiscountPct
        : prevSettings.rollerClientDiscountPct ?? DEFAULT_SETTINGS.rollerClientDiscountPct;
    const migratedMotorClientDiscount =
      prevSettings.rollerMotorizedClientDiscountPct ??
      DEFAULT_SETTINGS.rollerMotorizedClientDiscountPct;
    return {
      version: Math.max(prevVersion, 2),
      catalog: parsed.catalog.length > 0 ? parsed.catalog : createSeedState().catalog,
      projects: parsed.projects,
      settings: {
        ...DEFAULT_SETTINGS,
        ...prevSettings,
        rollerClientDiscountPct: migratedClientDiscount,
        rollerMotorizedClientDiscountPct: migratedMotorClientDiscount,
        railPrices: {
          ...DEFAULT_SETTINGS.railPrices,
          ...(prevSettings.railPrices || {}),
        },
      },
    };
  } catch {
    return createSeedState();
  }
}

export function saveAppData(state: AppDataState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function exportAppDataToJson(state: AppDataState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateTag = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `ukurgorden-backup-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedBackup(rawText: string): AppDataState {
  const parsed = JSON.parse(rawText) as Partial<AppDataState>;
  if (!parsed || !Array.isArray(parsed.catalog) || !Array.isArray(parsed.projects)) {
    throw new Error('Struktur JSON tidak valid');
  }
  return {
    version: parsed.version || 1,
    catalog: parsed.catalog,
    projects: parsed.projects,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(parsed.settings || {}),
      railPrices: {
        ...DEFAULT_SETTINGS.railPrices,
        ...(parsed.settings?.railPrices || {}),
      },
    },
  };
}
