import { h, ref, computed, type Ref } from 'vue';
import { useTable, type ColumnDef, type Row } from '@tanstack/vue-table';
import {
    formatBlockRewardCell,
    type WbAdvancementItem,
} from '../domain/wb/models';
import type { WbEditionFilter } from '../domain/wb/types';
import {
    createAdvancementTableFeatures,
    createBaseAdvancementColumns,
} from './advancementTableShared';

function compareNumericBlocks(
    rowA: Row<any, WbAdvancementItem>,
    rowB: Row<any, WbAdvancementItem>,
    columnId: string
): number {
    const a = (rowA.getValue(columnId) as number | undefined) ?? 0;
    const b = (rowB.getValue(columnId) as number | undefined) ?? 0;
    return a - b;
}

function renderBlocksCell(
    value: number | null | undefined,
    item: WbAdvancementItem
) {
    const commandType = item.rewards?.command_type ?? 'add';
    const isEmpty = value === null || value === undefined;
    const isSet = !isEmpty && commandType === 'set';
    return h(
        'span',
        {
            class: [
                'wb-blocks-cell',
                {
                    'is-empty': isEmpty,
                    'is-set': isSet,
                },
            ],
        },
        formatBlockRewardCell(value, commandType)
    );
}

const columns: ColumnDef<any, WbAdvancementItem>[] = [
    ...createBaseAdvancementColumns<WbAdvancementItem>(),
    {
        id: 'blocks_bacap',
        header: 'BACAP Blocks',
        accessorFn: (row) => row.rewards?.blocks_bacap ?? undefined,
        enableColumnFilter: false,
        sortUndefined: 'last',
        sortFn: compareNumericBlocks,
        cell: ({ row }) =>
            renderBlocksCell(row.original.rewards?.blocks_bacap, row.original),
    },
    {
        id: 'blocks_bacaped',
        header: 'BACAPED Blocks',
        accessorFn: (row) => row.rewards?.blocks_bacaped ?? undefined,
        enableColumnFilter: false,
        sortUndefined: 'last',
        sortFn: compareNumericBlocks,
        cell: ({ row }) =>
            renderBlocksCell(row.original.rewards?.blocks_bacaped, row.original),
    },
];

/**
 * Initializes the TanStack Table instance for WorldBorder Addon advancements
 * with edition filtering and numeric block sorting.
 *
 * @param {Ref<WbAdvancementItem[]>} dataRef - Reactive WB advancement list to display.
 * @returns Table instance, reactive rows, edition filter state, and edition-filtered count.
 */
export function useWbAdvancementTable(dataRef: Ref<WbAdvancementItem[]>) {
    const editionFilter = ref<WbEditionFilter>('all');

    const editionFilteredData = computed(() => {
        if (editionFilter.value === 'bacap') {
            return dataRef.value.filter((item) => item.inBacap);
        }
        if (editionFilter.value === 'bacaped') {
            return dataRef.value.filter((item) => item.inBacaped);
        }
        return dataRef.value;
    });

    const features = createAdvancementTableFeatures();

    const table = useTable({
        features,
        get data() {
            return editionFilteredData.value;
        },
        columns,
    });

    const rows = computed(() => table.getRowModel().rows);
    const editionTotalCount = computed(() => editionFilteredData.value.length);

    return {
        table,
        rows,
        editionFilter,
        editionTotalCount,
    };
}