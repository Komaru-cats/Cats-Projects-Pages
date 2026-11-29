import type { WbAdvancementItem } from '../domain/wb/models';
import {
    getWbAdvancementsByVersion,
    WB_DATASET_KEY,
} from '../services/wbAdvancementService';
import { createVersionedAdvancementsStore } from './createVersionedAdvancementsStore';

/**
 * Composable managing versioned WorldBorder Addon advancements state,
 * version switching, and detail drawer selection.
 *
 * @returns Reactive state refs and actions for loading and selecting WB advancements.
 */
export const useWbAdvancements =
    createVersionedAdvancementsStore<WbAdvancementItem>({
        datasetKey: WB_DATASET_KEY,
        loadByVersion: getWbAdvancementsByVersion,
        defaultErrorMessage: 'Failed to load WB advancements',
    });