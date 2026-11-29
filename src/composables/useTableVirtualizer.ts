import { computed, type ComputedRef, type Ref } from 'vue';
import { useVirtualizer, type VirtualItem } from '@tanstack/vue-virtual';

export interface VirtualizedTableRow<TRow> {
    readonly virtualRow: VirtualItem;
    readonly row: TRow;
}

export interface TableVirtualizerOptions {
    /** Total pixel stride per row (row height + vertical gap). Defaults to 62. */
    rowStride?: number;
    /** Number of extra rows rendered above and below the viewport. Defaults to 10. */
    overscan?: number;
}

/**
 * Configures vertical row virtualization for a scrollable table container
 * backed by TanStack Table rows.
 *
 * @template TRow - Row type produced by TanStack Table's row model.
 * @param {Ref<HTMLElement | null>} scrollContainerRef - Ref to the scrollable wrapper element.
 * @param {ComputedRef<TRow[]>} rows - Reactive list of filtered and sorted table rows.
 * @param {TableVirtualizerOptions} [options] - Optional row stride and overscan settings.
 * @returns Virtualized row pairs, total virtual height in pixels, and a scroll-to-top helper.
 * @example
 * const { visibleRows, totalSize, scrollToTop } = useTableVirtualizer(tableContainerRef, rows);
 */
export function useTableVirtualizer<TRow>(
    scrollContainerRef: Ref<HTMLElement | null>,
    rows: ComputedRef<TRow[]>,
    options: TableVirtualizerOptions = {}
) {
    const rowStride = options.rowStride ?? 62;
    const overscan = options.overscan ?? 10;

    const virtualizerOptions = computed(() => ({
        count: rows.value.length,
        getScrollElement: () => scrollContainerRef.value,
        estimateSize: () => rowStride,
        overscan,
    }));

    const rowVirtualizer = useVirtualizer(virtualizerOptions);

    const totalSize = computed(() => rowVirtualizer.value.getTotalSize());

    const visibleRows = computed<VirtualizedTableRow<TRow>[]>(() => {
        const allRows = rows.value;
        return rowVirtualizer.value.getVirtualItems().flatMap((virtualRow) => {
            const row = allRows[virtualRow.index];
            return row !== undefined ? [{ virtualRow, row }] : [];
        });
    });

    /**
     * Resets the virtualized container scroll position back to the top.
     *
     * @returns {void}
     */
    function scrollToTop(): void {
        rowVirtualizer.value.scrollToOffset(0);
    }

    return {
        visibleRows,
        totalSize,
        scrollToTop,
    };
}