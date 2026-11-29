<script setup lang="ts" generic="T extends BaseAdvancementItem<T>">
import { ref, watch } from 'vue';
import type { BaseAdvancementItem } from '../../domain/advancement/types';
import { useClickOutside } from '../../composables/useClickOutside';
import BaseBadge from '../ui/BaseBadge.vue';
import AdvancementFrameIcon from './AdvancementFrameIcon.vue';
import AdvancementCard from './AdvancementCard.vue';

const props = defineProps<{
  advancement: T;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'select', advancement: T): void;
}>();

const drawerContentRef = ref<HTMLElement | null>(null);

watch(
    () => props.advancement,
    () => {
      if (drawerContentRef.value) {
        drawerContentRef.value.scrollTop = 0;
      }
    }
);

useClickOutside(null, () => emit('close'));
</script>

<template>
  <aside class="detail-drawer glass-panel">
    <div class="drawer-header">
      <div class="drawer-title-group">
        <AdvancementFrameIcon
            :icon-id="advancement.icon_id"
            :player-head-data="advancement.player_head_data"
            :frame="advancement.frame"
            :title="advancement.title"
            size="md"
        />
        <h3>{{ advancement.title }}</h3>
      </div>
      <button class="close-btn" aria-label="Close" @click="emit('close')">
        &times;
      </button>
    </div>

    <div ref="drawerContentRef" class="drawer-content custom-scrollbar">
      <div class="field-group">
        <label>Description</label>
        <p class="description-text">{{ advancement.description }}</p>
      </div>

      <slot />

      <div class="field-group">
        <label>Tier</label>
        <div>
          <BaseBadge
              :label="advancement.tier.display_name"
              :color="advancement.tier.color"
          />
        </div>
      </div>

      <div class="field-group">
        <label>Tab</label>
        <div>
          <BaseBadge
              :label="advancement.tab.display_name"
              :color="advancement.tab.color"
          />
        </div>
      </div>

      <div class="field-group">
        <label>Path</label>
        <code>{{ advancement.mc_path }}</code>
      </div>

      <div class="field-group">
        <label>Parent</label>
        <code v-if="!advancement.parent">None</code>
        <AdvancementCard
            v-else-if="advancement.parent.hasDetails"
            :item="advancement.parentAdvancement ?? advancement.parent"
            :clickable="Boolean(advancement.parentAdvancement)"
            @select="
            advancement.parentAdvancement &&
              emit('select', advancement.parentAdvancement)
          "
        />
        <code v-else>{{ advancement.parent.mc_path || 'None' }}</code>
      </div>

      <div v-if="advancement.children.length > 0" class="field-group">
        <label>Children ({{ advancement.children.length }})</label>
        <div class="children-box glass-element">
          <div class="children-list custom-scrollbar">
            <AdvancementCard
                v-for="child in advancement.children"
                :key="child.mc_path"
                :item="child"
                clickable
                @select="emit('select', child)"
            />
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.detail-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: 760px;
  max-width: 100%;
  height: 100%;
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  z-index: 20;
  border-left: 1px solid var(--glass-border);
}
.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid var(--glass-border);
}
.drawer-title-group {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  min-width: 0;
}
.drawer-header h3 {
  font-family: 'Minecraft', monospace;
  font-size: 1.55rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  margin: 0;
  color: var(--text-primary);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
  overflow-wrap: break-word;
}
.close-btn {
  background: var(--accent-bg);
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.close-btn:hover {
  background: var(--accent-active);
  color: var(--text-primary);
  transform: rotate(90deg);
}
.drawer-content {
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}
.drawer-content :deep(.field-group label) {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  font-weight: 600;
}
.description-text {
  color: var(--text-primary);
  line-height: 1.6;
  font-size: 0.95rem;
  margin: 0;
  white-space: pre-wrap;
}
.children-box {
  padding: 0.75rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--glass-border);
}
.children-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 380px;
  overflow-y: auto;
  padding-right: 0.25rem;
}
@media (max-width: 640px) {
  .drawer-header {
    padding: 1rem 1.25rem;
  }
  .drawer-title-group {
    gap: 0.75rem;
  }
  .drawer-header h3 {
    font-size: 1.2rem;
  }
  .drawer-content {
    padding: 1.25rem;
    gap: 1.25rem;
  }
}
</style>