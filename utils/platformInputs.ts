/**
 * Component inputs whose name starts with "_" are filled in by the platform
 * (for example the federated server address), so the builder never shows
 * them, validates them or sends a value for them.
 */
export const isPlatformInput = (name: string): boolean => name.startsWith('_');

export const userInputs = <T extends { name: string }>(
  inputDefs: T[] | null | undefined,
): T[] => (inputDefs ?? []).filter((def) => !isPlatformInput(def.name));
