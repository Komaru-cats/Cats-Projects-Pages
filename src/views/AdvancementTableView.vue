<script setup lang="ts">
import { onMounted } from 'vue';
import { useAdvancements } from '../composables/useAdvancements';
import { useAdvancementTable } from '../composables/useAdvancementTable';
import { useVersionQuerySync } from '../composables/useVersionQuerySync';
import AdvancementTableLayout from '../components/advancement/AdvancementTableLayout.vue';
import AdvancementDetailDrawer from '../components/advancement/AdvancementDetailDrawer.vue';

const COLUMN_FLEX = [1.5, 0.6, 0.6, 3, 1] as const;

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
} = useAdvancements();

const { table, rows } = useAdvancementTable(advancements);
const { getQueryVersion, handleVersionChange } =
    useVersionQuerySync(changeVersion);

onMounted(async () => {
  await fetchAdvancements(false, getQueryVersion());
});
</script>

<template>
  <AdvancementTableLayout
      title="Enhanced Discoveries Advancements"
      :table="table"
      :rows="rows"
      :total-count="advancements.length"
      :current-version="currentVersion"
      :available-versions="availableVersions"
      :selected-path="selectedAdvancement?.mc_path"
      :is-loading="isLoading"
      :error-message="errorMessage"
      :column-flex="COLUMN_FLEX"
      :min-table-width="1400"
      loading-text="Loading advancements..."
      @version-change="handleVersionChange"
      @retry="fetchAdvancements(true, currentVersion)"
      @select-row="selectAdvancement($event)"
  >
    <template #drawer>
      <AdvancementDetailDrawer
          v-if="selectedAdvancement"
          :advancement="selectedAdvancement"
          @close="selectAdvancement(null)"
          @select="selectAdvancement($event)"
      />
    </template>
  </AdvancementTableLayout>
</template>