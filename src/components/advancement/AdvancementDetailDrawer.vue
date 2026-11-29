<script setup lang="ts">
import type { AdvancementItem } from '../../domain/advancement/models';
import RewardSection from '../reward/RewardSection.vue';
import BaseAdvancementDetailDrawer from './BaseAdvancementDetailDrawer.vue';

defineProps<{
  advancement: AdvancementItem;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'select', advancement: AdvancementItem): void;
}>();
</script>

<template>
  <BaseAdvancementDetailDrawer
      :advancement="advancement"
      @close="emit('close')"
      @select="emit('select', $event)"
  >
    <div
        v-if="
        advancement.alternative_descriptions &&
        Object.keys(advancement.alternative_descriptions).length > 0
      "
        class="field-group"
    >
      <label>Alternative Descriptions</label>
      <div class="requirements-container">
        <template
            v-for="(altDesc, mode, index) in advancement.alternative_descriptions"
            :key="mode"
        >
          <hr v-if="index > 0" class="micro-divider" />
          <div class="requirement-text">
            <span class="req-key">{{ mode }}:</span>
            <span>{{ altDesc }}</span>
          </div>
        </template>
      </div>
    </div>

    <div
        v-if="
        advancement.requirements &&
        Object.keys(advancement.requirements).length > 0
      "
        class="field-group"
    >
      <label>Requirements</label>
      <div class="requirements-container">
        <template
            v-for="(criterion, name, index) in advancement.requirements"
            :key="name"
        >
          <hr v-if="index > 0" class="micro-divider" />
          <div v-if="name === 'default'" class="requirement-text">
            {{ criterion }}
          </div>
          <div v-else class="requirement-text">
            <span class="req-key">{{ name }} specific:</span>
            <span>{{ criterion }}</span>
          </div>
        </template>
      </div>
    </div>

    <div class="field-group">
      <label>Rewards</label>
      <RewardSection :rewards="advancement.rewards" />
    </div>
  </BaseAdvancementDetailDrawer>
</template>

<style scoped>
.requirements-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--glass-border);
  padding: 0.85rem 1rem;
  border-radius: 8px;
}
.micro-divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin: 0.15rem 0;
  width: 100%;
}
.requirement-text {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-primary);
  white-space: pre-wrap;
}
.req-key {
  color: var(--text-secondary);
  font-weight: 600;
  margin-right: 0.25rem;
  text-transform: capitalize;
}
</style>