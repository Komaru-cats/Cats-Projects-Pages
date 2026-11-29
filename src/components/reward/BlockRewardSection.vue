<script setup lang="ts">
import { computed } from 'vue';
import {
  formatBlockRewardCell,
  type BlockReward,
} from '../../domain/wb/models';
import BaseBadge from '../ui/BaseBadge.vue';

const props = defineProps<{
  rewards?: BlockReward;
}>();

const commandLabel = computed(() => {
  if (!props.rewards) return '';
  return props.rewards.isSetCommand ? 'Set Border' : 'Add Blocks';
});

const commandDescription = computed(() => {
  if (!props.rewards) return '';
  return props.rewards.isSetCommand
      ? 'Sets the world border to an exact size.'
      : 'Expands the world border by the specified block count.';
});

/**
 * Formats an edition's block amount using the active command type prefix.
 *
 * @param {number | null} value - Raw block count for a specific edition.
 * @returns {string} Formatted block string (e.g. "+10,000", "=59,999,968", or "—").
 */
function formatValue(value: number | null): string {
  return formatBlockRewardCell(value, props.rewards?.command_type ?? 'add');
}
</script>

<template>
  <div v-if="rewards && rewards.hasAnyReward" class="reward-box glass-element">
    <div class="command-header">
      <span class="reward-label">Command Mode</span>
      <span
          class="command-badge"
          :class="rewards.isSetCommand ? 'is-set' : 'is-add'"
      >
        {{ commandLabel }}
      </span>
    </div>
    <p class="command-hint">{{ commandDescription }}</p>

    <div class="reward-section-block">
      <span class="reward-label">Individual Mode</span>
      <div class="editions-grid">
        <div
            class="edition-card"
            :class="{ 'is-unavailable': !rewards.inBacap }"
        >
          <span class="edition-name">BACAP</span>
          <span
              class="edition-value"
              :class="{
              'is-set': rewards.inBacap && rewards.isSetCommand,
              'is-empty': !rewards.inBacap,
            }"
          >
            {{ formatValue(rewards.blocks_bacap) }}
          </span>
          <span class="edition-sub">
            {{ rewards.inBacap ? 'blocks' : 'Not available' }}
          </span>
        </div>

        <div
            class="edition-card"
            :class="{ 'is-unavailable': !rewards.inBacaped }"
        >
          <span class="edition-name">BACAPED</span>
          <span
              class="edition-value"
              :class="{
              'is-set': rewards.inBacaped && rewards.isSetCommand,
              'is-empty': !rewards.inBacaped,
            }"
          >
            {{ formatValue(rewards.blocks_bacaped) }}
          </span>
          <span class="edition-sub">
            {{ rewards.inBacaped ? 'blocks' : 'Not available' }}
          </span>
        </div>
      </div>
    </div>

    <template v-if="rewards.hasAnyCustomRules">
      <hr class="section-divider" />

      <div v-if="rewards.hasCustomTierRewards" class="reward-section-block">
        <div class="section-heading">
          <span class="reward-label">Custom Tier Reward</span>
          <span class="section-sub-note">
            Ignores standard tier value in Tier Mode
          </span>
        </div>

        <div class="custom-rows">
          <div
              v-if="rewards.bacap_custom_tier_reward !== null"
              class="custom-row"
          >
            <span class="custom-edition">BACAP</span>
            <span
                class="custom-value"
                :class="{ 'is-set': rewards.isSetCommand }"
            >
              {{ formatValue(rewards.bacap_custom_tier_reward) }} blocks
            </span>
          </div>

          <div
              v-if="rewards.bacaped_custom_tier_reward !== null"
              class="custom-row"
          >
            <span class="custom-edition">BACAPED</span>
            <span
                class="custom-value"
                :class="{ 'is-set': rewards.isSetCommand }"
            >
              {{ formatValue(rewards.bacaped_custom_tier_reward) }} blocks
            </span>
          </div>
        </div>
      </div>

      <div v-if="rewards.hasTierOverrides" class="reward-section-block">
        <div class="section-heading">
          <span class="reward-label">Tier Mode Override</span>
          <span class="section-sub-note">
            Uses another tier's reward in Tier Mode
          </span>
        </div>

        <div class="custom-rows">
          <div v-if="rewards.bacap_tier_override" class="custom-row">
            <span class="custom-edition">BACAP</span>
            <BaseBadge
                :label="rewards.bacap_tier_override.display_name"
                :color="rewards.bacap_tier_override.color"
                size="sm"
            />
          </div>

          <div v-if="rewards.bacaped_tier_override" class="custom-row">
            <span class="custom-edition">BACAPED</span>
            <BaseBadge
                :label="rewards.bacaped_tier_override.display_name"
                :color="rewards.bacaped_tier_override.color"
                size="sm"
            />
          </div>
        </div>
      </div>
    </template>
  </div>

  <p v-else class="text-muted italic">No block rewards specified.</p>
</template>

<style scoped>
.reward-box {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.command-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.command-hint {
  margin: -0.6rem 0 0 0;
  font-size: 0.82rem;
  color: var(--text-tertiary);
  line-height: 1.4;
}

.command-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.command-badge.is-add {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.12);
  border: 1px solid rgba(74, 222, 128, 0.3);
}

.command-badge.is-set {
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.35);
}

.reward-section-block {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.section-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.reward-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.section-sub-note {
  font-size: 0.78rem;
  color: var(--text-tertiary);
}

.editions-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.edition-card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  transition: background-color 0.2s ease;
}

.edition-card:not(.is-unavailable):hover {
  background: rgba(255, 255, 255, 0.06);
}

.edition-card.is-unavailable {
  opacity: 0.55;
}

.edition-name {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.edition-value {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  word-break: break-word;
}

.edition-value.is-set {
  color: #fbbf24;
}

.edition-value.is-empty {
  color: var(--text-tertiary);
}

.edition-sub {
  font-size: 0.76rem;
  color: var(--text-tertiary);
}

.section-divider {
  border: none;
  border-top: 1px solid var(--glass-border);
  margin: 0.15rem 0;
  width: 100%;
}

.custom-rows {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.custom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.65rem 0.9rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
}

.custom-edition {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.custom-value {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 0.92rem;
  font-weight: 600;
  color: #38bdf8;
}

.custom-value.is-set {
  color: #fbbf24;
}

@media (max-width: 640px) {
  .editions-grid {
    grid-template-columns: 1fr;
  }
}
</style>