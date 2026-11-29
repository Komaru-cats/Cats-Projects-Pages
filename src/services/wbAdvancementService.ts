import { WbAdvancementItem } from '../domain/wb/models';
import type { WbAdvancementDto } from '../domain/wb/types';
import { createVersionedHierarchyLoader } from './versionedDataService';

export const WB_DATASET_KEY = 'wb_addon_versions';

/**
 * Loads, maps, links hierarchy, and caches WorldBorder Addon advancements for a version.
 *
 * @param {string} version - Dataset version identifier (e.g. "1.4.0").
 * @param {boolean} [forceReload=false] - If true, bypasses local and HTTP caches.
 * @returns {Promise<WbAdvancementItem[]>} Array of hydrated WB advancement models with linked hierarchy.
 * @throws {Error} When the version JSON cannot be fetched.
 */
export const getWbAdvancementsByVersion = createVersionedHierarchyLoader<
    WbAdvancementDto,
    WbAdvancementItem
>(WB_DATASET_KEY, (dto) => new WbAdvancementItem(dto));