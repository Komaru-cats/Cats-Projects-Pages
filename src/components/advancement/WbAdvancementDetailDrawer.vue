<script setup lang="ts">
import type { WbAdvancementItem } from '../../domain/wb/models';
import BlockRewardSection from '../reward/BlockRewardSection.vue';
import BaseAdvancementDetailDrawer from './BaseAdvancementDetailDrawer.vue';

defineProps<{
  advancement: WbAdvancementItem;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'select', advancement: WbAdvancementItem): void;
}>();
</script>

<template>
  <BaseAdvancementDetailDrawer
      :advancement="advancement"
      @close="emit('close')"
      @select="emit('select', $event)"
  >
    <div class="field-group">
      <label>WorldBorder Rewards</label>
      <BlockRewardSection :rewards="advancement.rewards" />
    </div>
  </BaseAdvancementDetailDrawer>
</template>