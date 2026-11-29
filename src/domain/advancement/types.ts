import type { RewardDto } from '../reward/types';
import type { HierarchicalAdvancement } from './hierarchy';
import type {
  BacapTab,
  BacapTier,
  ParentAdvancementItem,
} from './models';

export interface PlayerHeadData {
  texture_hash?: string | null;
  uuid?: string | null;
}

export interface ParentAdvancementDto {
  mc_path: string;
  title?: string | null;
  description?: string | null;
  icon_id?: string | null;
  tier?: string | null;
  tab?: string | null;
  frame?: string | null;
  player_head_data?: PlayerHeadData | null;
}

export interface AdvancementDto {
  title: string;
  description: string;
  icon_id: string;
  tier: string;
  tab: string;
  frame: string;
  mc_path: string;
  parent?: ParentAdvancementDto | null;
  rewards?: RewardDto;
  requirements?: Record<string, string>;
  alternative_descriptions?: Record<string, string>;
  player_head_data?: PlayerHeadData | null;
}

/**
 * Minimal advancement shape required to render an advancement summary card.
 */
export interface AdvancementCardData {
  readonly mc_path: string;
  readonly title?: string | null;
  readonly description?: string | null;
  readonly frame?: string | null;
  readonly icon_id?: string | null;
  readonly player_head_data?: PlayerHeadData | null;
  readonly tier?: BacapTier;
}

/**
 * Shared structural contract for full advancement domain models
 * (e.g. AdvancementItem and WbAdvancementItem) used by generic tables and drawers.
 */
export interface BaseAdvancementItem<TSelf>
    extends HierarchicalAdvancement<TSelf> {
  readonly title: string;
  readonly description: string;
  readonly frame: string;
  readonly mc_path: string;
  readonly icon_id: string;
  readonly parent: ParentAdvancementItem | null;
  readonly player_head_data?: PlayerHeadData | null;
  readonly tier: BacapTier;
  readonly tab: BacapTab;
  children: TSelf[];
  parentAdvancement: TSelf | null;
}