import {
    BacapTab,
    BacapTier,
    ParentAdvancementItem,
} from '../advancement/models';
import type { PlayerHeadData } from '../advancement/types';
import type {
    BlockRewardDto,
    WbAdvancementDto,
    WbCommandType,
} from './types';

const BLOCK_NUMBER_FORMATTER = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

/**
 * Formats a numeric block amount with comma thousand separators and a dot decimal separator,
 * omitting trailing zeros for whole numbers.
 *
 * @param {number} value - The raw block count value.
 * @returns {string} The formatted numeric string (e.g. "10,000", "1.01", "0.8").
 * @example
 * formatBlockNumber(10000); // "10,000"
 * formatBlockNumber(1.01);  // "1.01"
 * formatBlockNumber(4.00);  // "4"
 */
export function formatBlockNumber(value: number): string {
    return BLOCK_NUMBER_FORMATTER.format(value);
}

/**
 * Formats a block reward cell value with its command prefix ("+" for add, "=" for set),
 * or returns an em dash when the advancement has no reward in that edition.
 *
 * @param {number | null | undefined} blocks - The block reward count for an edition.
 * @param {WbCommandType} [commandType='add'] - The WorldBorder command behavior ("add" or "set").
 * @returns {string} Formatted cell text (e.g. "+10,000", "+1.01", "=59,999,968", or "—").
 * @example
 * formatBlockRewardCell(10000, 'add');     // "+10,000"
 * formatBlockRewardCell(59999968, 'set');  // "=59,999,968"
 * formatBlockRewardCell(null, 'add');      // "—"
 */
export function formatBlockRewardCell(
    blocks: number | null | undefined,
    commandType: WbCommandType = 'add'
): string {
    if (blocks === null || blocks === undefined) {
        return '—';
    }

    const prefix = commandType === 'set' ? '=' : '+';
    return `${prefix}${formatBlockNumber(blocks)}`;
}

/**
 * Domain model representing WorldBorder block rewards, custom tier rewards,
 * and tier overrides across BACAP and BACAPED editions.
 */
export class BlockReward {
    public readonly command_type: WbCommandType;
    public readonly blocks_bacap: number | null;
    public readonly blocks_bacaped: number | null;
    public readonly bacap_custom_tier_reward: number | null;
    public readonly bacaped_custom_tier_reward: number | null;
    public readonly bacap_tier_override: BacapTier | null;
    public readonly bacaped_tier_override: BacapTier | null;

    constructor(dto: BlockRewardDto) {
        this.command_type = dto.command_type || 'add';
        this.blocks_bacap = dto.blocks_bacap ?? null;
        this.blocks_bacaped = dto.blocks_bacaped ?? null;
        this.bacap_custom_tier_reward = dto.bacap_custom_tier_reward ?? null;
        this.bacaped_custom_tier_reward = dto.bacaped_custom_tier_reward ?? null;
        this.bacap_tier_override = dto.bacap_tier_override
            ? BacapTier.parse(dto.bacap_tier_override)
            : null;
        this.bacaped_tier_override = dto.bacaped_tier_override
            ? BacapTier.parse(dto.bacaped_tier_override)
            : null;
    }

    public get isSetCommand(): boolean {
        return this.command_type === 'set';
    }

    public get inBacap(): boolean {
        return this.blocks_bacap !== null;
    }

    public get inBacaped(): boolean {
        return this.blocks_bacaped !== null;
    }

    public get hasCustomTierRewards(): boolean {
        return (
            this.bacap_custom_tier_reward !== null ||
            this.bacaped_custom_tier_reward !== null
        );
    }

    public get hasTierOverrides(): boolean {
        return (
            this.bacap_tier_override !== null ||
            this.bacaped_tier_override !== null
        );
    }

    public get hasAnyCustomRules(): boolean {
        return this.hasCustomTierRewards || this.hasTierOverrides;
    }

    public get hasAnyReward(): boolean {
        return this.inBacap || this.inBacaped || this.hasAnyCustomRules;
    }
}

/**
 * Domain model representing a single advancement in the WorldBorder Addon explorer.
 */
export class WbAdvancementItem {
    public readonly title: string;
    public readonly description: string;
    public readonly frame: string;
    public readonly mc_path: string;
    public readonly icon_id: string;
    public readonly parent: ParentAdvancementItem | null;
    public readonly rewards?: BlockReward;
    public readonly player_head_data?: PlayerHeadData | null;
    public readonly tier: BacapTier;
    public readonly tab: BacapTab;
    public children: WbAdvancementItem[] = [];
    public parentAdvancement: WbAdvancementItem | null = null;

    constructor(dto: WbAdvancementDto) {
        this.title = dto.title;
        this.description = dto.description;
        this.frame = dto.frame || 'task';
        this.mc_path = dto.mc_path;
        this.icon_id = dto.icon_id;
        this.player_head_data = dto.player_head_data;
        this.parent = dto.parent ? new ParentAdvancementItem(dto.parent) : null;
        this.rewards = dto.rewards ? new BlockReward(dto.rewards) : undefined;
        this.tier = BacapTier.parse(dto.tier);
        this.tab = BacapTab.parse(dto.tab);
    }

    public get inBacap(): boolean {
        return this.rewards?.inBacap ?? false;
    }

    public get inBacaped(): boolean {
        return this.rewards?.inBacaped ?? false;
    }
}