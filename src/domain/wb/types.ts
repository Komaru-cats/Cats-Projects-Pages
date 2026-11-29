import type {
    ParentAdvancementDto,
    PlayerHeadData,
} from '../advancement/types';

export type WbCommandType = 'add' | 'set' | (string & {});

export type WbEditionFilter = 'all' | 'bacap' | 'bacaped';

export interface BlockRewardDto {
    command_type: WbCommandType;
    blocks_bacap?: number | null;
    blocks_bacaped?: number | null;
    bacap_custom_tier_reward?: number | null;
    bacaped_custom_tier_reward?: number | null;
    bacap_tier_override?: string | null;
    bacaped_tier_override?: string | null;
}

export interface WbAdvancementDto {
    title: string;
    description: string;
    icon_id: string;
    tier: string;
    tab: string;
    frame: string;
    mc_path: string;
    parent?: ParentAdvancementDto | null;
    rewards?: BlockRewardDto | null;
    player_head_data?: PlayerHeadData | null;
}