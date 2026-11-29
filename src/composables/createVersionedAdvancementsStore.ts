import { ref, shallowRef, type Ref, type ShallowRef } from 'vue';
import {fetchDatasetVersions} from "../services/versionedDataService.ts";

export interface VersionedAdvancementsStoreOptions<
    TItem extends { readonly mc_path: string },
> {
    readonly datasetKey: string;
    readonly loadByVersion: (
        version: string,
        forceReload?: boolean
    ) => Promise<TItem[]>;
    readonly defaultErrorMessage: string;
}

export interface VersionedAdvancementsStore<
    TItem extends { readonly mc_path: string },
> {
    readonly advancements: ShallowRef<TItem[]>;
    readonly availableVersions: Ref<string[]>;
    readonly currentVersion: Ref<string>;
    readonly selectedAdvancement: ShallowRef<TItem | null>;
    readonly isLoading: Ref<boolean>;
    readonly errorMessage: Ref<string | null>;
    readonly fetchAdvancements: (
        force?: boolean,
        preferredVersion?: string
    ) => Promise<void>;
    readonly changeVersion: (version: string) => Promise<void>;
    readonly selectAdvancement: (target: TItem | string | null) => void;
}

/**
 * Creates a module-level singleton composable managing versioned advancement data,
 * version switching, loading/error states, and detail drawer selection.
 *
 * @template TItem - Advancement domain model identified by `mc_path`.
 * @param {VersionedAdvancementsStoreOptions<TItem>} options - Dataset key, version loader, and fallback error text.
 * @returns {() => VersionedAdvancementsStore<TItem>} Composable hook returning reactive state and actions.
 * @example
 * export const useAdvancements = createVersionedAdvancementsStore({
 *   datasetKey: BACAPED_DATASET_KEY,
 *   loadByVersion: getAdvancementsByVersion,
 *   defaultErrorMessage: 'Failed to load advancements',
 * });
 */
export function createVersionedAdvancementsStore<
    TItem extends { readonly mc_path: string },
>(
    options: VersionedAdvancementsStoreOptions<TItem>
): () => VersionedAdvancementsStore<TItem> {
    const { datasetKey, loadByVersion, defaultErrorMessage } = options;

    const advancements = shallowRef<TItem[]>([]);
    const availableVersions = ref<string[]>([]);
    const currentVersion = ref<string>('');
    const selectedAdvancement = shallowRef<TItem | null>(
        null
    ) as ShallowRef<TItem | null>;
    const isLoading = ref<boolean>(false);
    const errorMessage = ref<string | null>(null);

    /**
     * Loads available versions (if not loaded yet) and fetches dataset items
     * for the active or requested version.
     *
     * @param {boolean} [force=false] - If true, bypasses caches and re-fetches manifest and data.
     * @param {string} [preferredVersion] - Optional version string from URL query (?v=...).
     * @returns {Promise<void>}
     */
    async function fetchAdvancements(
        force: boolean = false,
        preferredVersion?: string
    ): Promise<void> {
        try {
            isLoading.value = true;
            errorMessage.value = null;

            if (availableVersions.value.length === 0 || force) {
                availableVersions.value = await fetchDatasetVersions(datasetKey, force);
            }

            const targetVersion =
                preferredVersion && availableVersions.value.includes(preferredVersion)
                    ? preferredVersion
                    : currentVersion.value &&
                    availableVersions.value.includes(currentVersion.value)
                        ? currentVersion.value
                        : availableVersions.value[0];

            if (!targetVersion) {
                throw new Error('No available versions found');
            }

            currentVersion.value = targetVersion;
            advancements.value = await loadByVersion(targetVersion, force);

            if (selectedAdvancement.value) {
                const currentPath = selectedAdvancement.value.mc_path;
                selectedAdvancement.value =
                    advancements.value.find((item) => item.mc_path === currentPath) ??
                    null;
            }
        } catch (err) {
            errorMessage.value =
                err instanceof Error ? err.message : defaultErrorMessage;
        } finally {
            isLoading.value = false;
        }
    }

    /**
     * Switches the active dataset version unless it is already loaded.
     *
     * @param {string} version - Target version string to load.
     * @returns {Promise<void>}
     */
    async function changeVersion(version: string): Promise<void> {
        if (version === currentVersion.value && advancements.value.length > 0) {
            return;
        }
        await fetchAdvancements(false, version);
    }

    /**
     * Updates the currently selected advancement for the detail drawer.
     *
     * @param {TItem | string | null} target - Advancement instance, its `mc_path`, or null to clear selection.
     * @returns {void}
     */
    function selectAdvancement(target: TItem | string | null): void {
        if (!target) {
            selectedAdvancement.value = null;
            return;
        }
        if (typeof target === 'string') {
            selectedAdvancement.value =
                advancements.value.find((item) => item.mc_path === target) ?? null;
            return;
        }
        selectedAdvancement.value = target;
    }

    return function useVersionedAdvancementsStore(): VersionedAdvancementsStore<TItem> {
        return {
            advancements,
            availableVersions,
            currentVersion,
            selectedAdvancement,
            isLoading,
            errorMessage,
            fetchAdvancements,
            changeVersion,
            selectAdvancement,
        };
    };
}