import { h } from 'vue';
import {
    tableFeatures,
    createFilteredRowModel,
    createSortedRowModel,
    columnFilteringFeature,
    rowSortingFeature,
    filterFn_includesString,
    type ColumnDef,
    type FilterFn,
} from '@tanstack/vue-table';
import type { BaseAdvancementItem } from '../domain/advancement/types';
import AdvancementFrameIcon from '../components/advancement/AdvancementFrameIcon.vue';

/**
 * Multi-select column filter checking whether a row's string value is included
 * in the selected filter options array.
 *
 * @param row - TanStack Table row instance.
 * @param columnId - Column identifier to read the cell value from.
 * @param filterValue - Selected string values array, or undefined when inactive.
 * @returns {boolean} True if the row matches the filter or no options are selected.
 */
export const selectedValuesFilter: FilterFn<any, any> = (
    row,
    columnId,
    filterValue
) => {
    const filters = filterValue as string[] | undefined;
    if (!filters || filters.length === 0) return true;
    return filters.includes(row.getValue(columnId) as string);
};

/**
 * Creates the four standard advancement table columns shared across all explorer views:
 * Title (with frame icon), Tab, Tier, and truncated Description.
 *
 * @template TItem - Advancement domain model conforming to BaseAdvancementItem.
 * @returns {ColumnDef<any, TItem>[]} Array of shared TanStack Table column definitions.
 * @example
 * const columns = [...createBaseAdvancementColumns<AdvancementItem>(), rewardsColumn];
 */
export function createBaseAdvancementColumns<
    TItem extends BaseAdvancementItem<TItem>,
>(): ColumnDef<any, TItem>[] {
    return [
        {
            accessorKey: 'title',
            header: 'Title',
            cell: ({ row }) =>
                h('div', { class: 'table-title-cell' }, [
                    h(AdvancementFrameIcon, {
                        iconId: row.original.icon_id,
                        playerHeadData: row.original.player_head_data,
                        frame: row.original.frame,
                        title: row.original.title,
                        size: 'sm',
                    }),
                    h('span', { class: 'table-title-text' }, row.original.title),
                ]),
            filterFn: 'includesString',
        },
        {
            id: 'tab',
            header: 'Tab',
            accessorFn: (row) => row.tab.display_name,
            filterFn: selectedValuesFilter,
        },
        {
            id: 'tier',
            header: 'Tier',
            accessorFn: (row) => row.tier.display_name,
            filterFn: selectedValuesFilter,
        },
        {
            accessorKey: 'description',
            header: 'Description',
            filterFn: 'includesString',
            cell: ({ row }) =>
                h(
                    'span',
                    {
                        style: {
                            display: 'block',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            width: '100%',
                        },
                        title: row.original.description,
                    },
                    row.original.description
                ),
        },
    ];
}

/**
 * Creates the standard TanStack Table feature configuration with column filtering,
 * row sorting, and case-insensitive substring matching.
 *
 * @returns Configured TanStack Table features object.
 */
export function createAdvancementTableFeatures() {
    return tableFeatures({
        columnFilteringFeature,
        rowSortingFeature,
        filteredRowModel: createFilteredRowModel(),
        sortedRowModel: createSortedRowModel(),
        filterFns: {
            includesString: filterFn_includesString,
        },
    });
}