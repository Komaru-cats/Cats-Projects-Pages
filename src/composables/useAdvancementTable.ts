import { computed, type Ref } from 'vue';
import { useTable, type ColumnDef } from '@tanstack/vue-table';
import type { AdvancementItem } from '../domain/advancement/models';
import { formatRewardSummary } from '../domain/reward/models';
import {
  createAdvancementTableFeatures,
  createBaseAdvancementColumns,
} from './advancementTableShared';

const columns: ColumnDef<any, AdvancementItem>[] = [
  ...createBaseAdvancementColumns<AdvancementItem>(),
  {
    id: 'rewards',
    header: 'Rewards',
    cell: ({ row }) => formatRewardSummary(row.original.rewards),
  },
];

/**
 * Initializes the TanStack Table instance for Enhanced Discoveries advancements.
 *
 * @param {Ref<AdvancementItem[]>} dataRef - Reactive advancement list to display.
 * @returns Table instance and reactive filtered/sorted rows.
 */
export function useAdvancementTable(dataRef: Ref<AdvancementItem[]>) {
  const features = createAdvancementTableFeatures();

  const table = useTable({
    features,
    get data() {
      return dataRef.value;
    },
    columns,
  });

  const rows = computed(() => table.getRowModel().rows);

  return { table, rows };
}