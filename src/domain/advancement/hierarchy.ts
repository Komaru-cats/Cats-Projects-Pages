/**
 * Minimal structural contract for advancements participating in a parent-child hierarchy.
 */
export interface HierarchicalAdvancement<T> {
    readonly mc_path: string;
    readonly parent: { readonly mc_path: string } | null;
    children: T[];
    parentAdvancement: T | null;
}

/**
 * Links parent and child references in-place across a flat list of advancements
 * using each item's Minecraft path as a lookup key.
 *
 * @template T - Concrete advancement model implementing {@link HierarchicalAdvancement}.
 * @param {T[]} items - The list of advancement models to link.
 * @returns {void}
 * @example
 * const items = rawData.map((dto) => new WbAdvancementItem(dto));
 * linkAdvancementHierarchy(items);
 */
export function linkAdvancementHierarchy<T extends HierarchicalAdvancement<T>>(
    items: T[]
): void {
    const pathLookup = new Map<string, T>();

    for (const item of items) {
        pathLookup.set(item.mc_path, item);
    }

    for (const item of items) {
        const parentPath = item.parent?.mc_path;
        if (!parentPath) continue;

        const parentNode = pathLookup.get(parentPath);
        if (parentNode) {
            parentNode.children.push(item);
            item.parentAdvancement = parentNode;
        }
    }
}