import { AdvancementItem } from '../domain/advancement/models';
import type { AdvancementDto } from '../domain/advancement/types';
import { createVersionedHierarchyLoader } from './versionedDataService';

export const BACAPED_DATASET_KEY = 'bacaped_versions';

/**
 * Loads, maps, links hierarchy, and caches Enhanced Discoveries advancements for a version.
 *
 * @param {string} version - Dataset version identifier (e.g. "2.9.4").
 * @param {boolean} [forceReload=false] - If true, bypasses local and HTTP caches.
 * @returns {Promise<AdvancementItem[]>} Array of hydrated advancement models with linked hierarchy.
 * @throws {Error} When the version JSON cannot be fetched.
 */
export const getAdvancementsByVersion = createVersionedHierarchyLoader<
    AdvancementDto,
    AdvancementItem
>(BACAPED_DATASET_KEY, (dto) => new AdvancementItem(dto));