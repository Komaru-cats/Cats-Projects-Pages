import {
    linkAdvancementHierarchy,
    type HierarchicalAdvancement,
} from '../domain/advancement/hierarchy';

const BASE_URL = import.meta.env.BASE_URL;
const versionsCache: Record<string, string[]> = {};
const datasetCache = new Map<string, unknown>();

export function compareSemver(v1: string, v2: string): number {
    const parse = (v: string) =>
        v
            .replace(/^v/i, '')
            .split('.')
            .map((n) => parseInt(n, 10) || 0);
    const [maj1 = 0, min1 = 0, pat1 = 0] = parse(v1);
    const [maj2 = 0, min2 = 0, pat2 = 0] = parse(v2);
    if (maj1 !== maj2) return maj1 - maj2;
    if (min1 !== min2) return min1 - min2;
    return pat1 - pat2;
}

export async function fetchDatasetVersions(
    folderKey: string,
    force = false
): Promise<string[]> {
    if (!force && versionsCache[folderKey]) {
        return versionsCache[folderKey];
    }
    const response = await fetch(`${BASE_URL}data/versions.json`);
    if (!response.ok) {
        throw new Error(`Failed to fetch versions manifest (${response.status})`);
    }
    const manifest = (await response.json()) as Record<string, string[]>;
    const list = manifest[folderKey];
    if (!Array.isArray(list) || list.length === 0) {
        throw new Error(`No versions found for dataset "${folderKey}"`);
    }
    const sorted = [...list].sort((a, b) => compareSemver(b, a));
    versionsCache[folderKey] = sorted;
    return sorted;
}

export async function fetchVersionedJson<T>(
    folderKey: string,
    version: string,
    force = false
): Promise<T> {
    const cacheKey = `${folderKey}:${version}`;
    if (!force && datasetCache.has(cacheKey)) {
        return datasetCache.get(cacheKey) as T;
    }
    const response = await fetch(`${BASE_URL}data/${folderKey}/${version}.json`);
    if (!response.ok) {
        throw new Error(
            `Failed to load ${folderKey}/${version}.json (${response.status})`
        );
    }
    const data = (await response.json()) as T;
    datasetCache.set(cacheKey, data);
    return data;
}

/**
 * Creates a cached loader for versioned hierarchical advancement datasets.
 * Fetches the version JSON, maps each DTO into a domain model, links parent/child
 * references, and caches the hydrated array per version.
 *
 * @template TDto - Raw JSON DTO type stored in the version file.
 * @template TItem - Hydrated domain model satisfying HierarchicalAdvancement.
 * @param {string} datasetKey - Folder key under `data/` (e.g. "bacaped_versions").
 * @param {(dto: TDto) => TItem} mapDto - Function converting a single DTO into a domain model.
 * @returns {(version: string, forceReload?: boolean) => Promise<TItem[]>} Async version loader with per-version caching.
 * @example
 * const getItems = createVersionedHierarchyLoader('bacaped_versions', (dto) => new AdvancementItem(dto));
 * const items = await getItems('2.9.4');
 */
export function createVersionedHierarchyLoader<
    TDto,
    TItem extends HierarchicalAdvancement<TItem>,
>(
    datasetKey: string,
    mapDto: (dto: TDto) => TItem
): (version: string, forceReload?: boolean) => Promise<TItem[]> {
    const cache = new Map<string, TItem[]>();

    /**
     * Loads, hydrates, links hierarchy, and caches dataset items for a version.
     *
     * @param {string} version - Dataset version identifier (e.g. "2.9.4").
     * @param {boolean} [forceReload=false] - If true, bypasses local and HTTP caches.
     * @returns {Promise<TItem[]>} Array of hydrated models with linked parent/child references.
     * @throws {Error} When the version JSON fails to fetch or returns a non-OK HTTP status.
     */
    return async function loadByVersion(
        version: string,
        forceReload: boolean = false
    ): Promise<TItem[]> {
        if (!forceReload && cache.has(version)) {
            return cache.get(version)!;
        }

        const rawData = await fetchVersionedJson<TDto[]>(
            datasetKey,
            version,
            forceReload
        );
        const items = rawData.map(mapDto);
        linkAdvancementHierarchy(items);
        cache.set(version, items);
        return items;
    };
}