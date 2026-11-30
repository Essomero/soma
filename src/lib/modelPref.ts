/**
 * Global model preference persisted in localStorage.
 *
 * Every model menu resolves its default through here, so a model
 * picked once sticks across the whole app (admin panels, comments,
 * inline AI, test evaluation) — no re-selecting per panel.
 *
 * Model ids are not unique across providers (OpenRouter and Straitly
 * can both list `deepseek/deepseek-v4-pro`), so the provider is stored
 * alongside the id and matched exactly when available. Old pref values
 * that only have an id still resolve by id.
 */

const KEY_MODEL = "soma.model.v1";
const KEY_PROVIDER = "soma.model.provider.v1";

/** App-wide fallback before any model list has loaded. */
export const DEFAULT_MODEL_ID = "deepseek-flash";

export function readModelPref(): string | null {
  try {
    return localStorage.getItem(KEY_MODEL);
  } catch {
    return null;
  }
}

export function readModelProviderPref(): string | null {
  try {
    return localStorage.getItem(KEY_PROVIDER);
  } catch {
    return null;
  }
}

export function writeModelPref(id: string, provider?: string): void {
  try {
    localStorage.setItem(KEY_MODEL, id);
    if (provider) localStorage.setItem(KEY_PROVIDER, provider);
    else localStorage.removeItem(KEY_PROVIDER);
  } catch {
    /* localStorage unavailable (private mode etc.) — no persistence,
       the picker still works for the session. */
  }
}

/**
 * Resolve the model a picker should use once its model list has loaded.
 *
 * Priority: saved global pref → current `value` → first available
 * model → null. A saved provider is matched exactly, so a colliding
 * id from another provider never wins.
 */
export function resolveDefaultModel<T extends { id: string; provider: string }>(
  models: T[],
  value: string,
  valueProvider?: string,
): T | null {
  const savedId = readModelPref();
  const savedProvider = readModelProviderPref();

  const fromPref = savedId
    ? (savedProvider
        ? models.find((m) => m.id === savedId && m.provider === savedProvider)
        : undefined) ?? models.find((m) => m.id === savedId)
    : undefined;
  if (fromPref) return fromPref;

  const current =
    models.find((m) => m.id === value && (!valueProvider || m.provider === valueProvider)) ??
    models.find((m) => m.id === value);
  return current ?? models[0] ?? null;
}
