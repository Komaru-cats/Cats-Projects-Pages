<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { WbEditionFilter } from '../domain/wb/types';
import { useWbAdvancements } from '../composables/useWbAdvancements';
import { useWbAdvancementTable } from '../composables/useWbAdvancementTable';
import { useVersionQuerySync } from '../composables/useVersionQuerySync';
import AdvancementTableLayout from '../components/advancement/AdvancementTableLayout.vue';
import WbAdvancementDetailDrawer from '../components/advancement/WbAdvancementDetailDrawer.vue';

const COLUMN_FLEX = [1.5, 0.65, 0.65, 2.5, 0.75, 0.75] as const;

const EDITION_OPTIONS: readonly { value: WbEditionFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'bacap', label: 'BACAP' },
  { value: 'bacaped', label: 'BACAPED' },
];

const tableLayoutRef = ref<{ scrollToTop: () => void } | null>(null);
const route = useRoute();
const router = useRouter();

const {
  advancements,
  availableVersions,
  currentVersion,
  selectedAdvancement,
  isLoading,
  errorMessage,
  fetchAdvancements,
  changeVersion,
  selectAdvancement,
} = useWbAdvancements();

const { table, rows, editionFilter, editionTotalCount } =
    useWbAdvancementTable(advancements);

const { getQueryVersion, handleVersionChange } =
    useVersionQuerySync(changeVersion);

watch(editionFilter, () => {
  tableLayoutRef.value?.scrollToTop();
});

function parseEditionQuery(rawValue: unknown): WbEditionFilter {
  if (typeof rawValue !== 'string') return 'all';
  const normalized = rawValue.toLowerCase();
  if (normalized === 'bacap' || normalized === 'bacaped') {
    return normalized;
  }
  return 'all';
}

onMounted(async () => {
  editionFilter.value = parseEditionQuery(route.query.edition);
  await fetchAdvancements(false, getQueryVersion());
});

function handleEditionChange(nextEdition: WbEditionFilter): void {
  if (editionFilter.value === nextEdition) return;
  editionFilter.value = nextEdition;
  const nextQuery = { ...route.query };
  if (nextEdition === 'all') {
    delete nextQuery.edition;
  } else {
    nextQuery.edition = nextEdition;
  }
  router.replace({ query: nextQuery });
}
</script>

<template>
  <AdvancementTableLayout
      ref="tableLayoutRef"
      title="WorldBorder Addon Rewards"
      :table="table"
      :rows="rows"
      :total-count="editionTotalCount"
      :current-version="currentVersion"
      :available-versions="availableVersions"
      :selected-path="selectedAdvancement?.mc_path"
      :is-loading="isLoading"
      :error-message="errorMessage"
      :column-flex="COLUMN_FLEX"
      :min-table-width="1450"
      loading-text="Loading WorldBorder rewards..."
      @version-change="handleVersionChange"
      @retry="fetchAdvancements(true, currentVersion)"
      @select-row="selectAdvancement($event)"
  >
    <template #navbar-actions>
      <div
          class="edition-switcher"
          role="group"
          aria-label="Filter by edition"
      >
        <button
            v-for="option in EDITION_OPTIONS"
            :key="option.value"
            type="button"
            class="edition-btn"
            :class="{ 'is-active': editionFilter === option.value }"
            @click="handleEditionChange(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </template>

    <template #drawer>
      <WbAdvancementDetailDrawer
          v-if="selectedAdvancement"
          :advancement="selectedAdvancement"
          @close="selectAdvancement(null)"
          @select="selectAdvancement($event)"
      />
    </template>
  </AdvancementTableLayout>
</template>

<style scoped>
:deep(.wb-blocks-cell) {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-variant-numeric: tabular-nums;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
}
:deep(.wb-blocks-cell.is-set) {
  color: #fbbf24;
}
:deep(.wb-blocks-cell.is-empty) {
  color: var(--text-tertiary);
  font-weight: 400;
}
.edition-switcher {
  display: inline-flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--glass-border);
  border-radius: 9999px;
  padding: 0.2rem;
  gap: 0.15rem;
}
.edition-btn {
  background: transparent;
  border: none;
  border-radius: 9999px;
  padding: 0.3rem 0.75rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--text-secondary);
  cursor: pointer;
  transition:
      background-color 0.2s ease,
      color 0.2s ease;
  font-family: inherit;
  white-space: nowrap;
}
.edition-btn:hover {
  color: var(--text-primary);
}
.edition-btn.is-active {
  background: var(--accent-active);
  color: var(--text-primary);
}
@media (max-width: 768px) {
  .edition-btn {
    padding: 0.25rem 0.6rem;
    font-size: 0.74rem;
  }
}
</style>