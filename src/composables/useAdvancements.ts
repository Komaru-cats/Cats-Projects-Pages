import type { AdvancementItem } from '../domain/advancement/models';
import {
  BACAPED_DATASET_KEY,
  getAdvancementsByVersion,
} from '../services/advancementService';
import { createVersionedAdvancementsStore } from './createVersionedAdvancementsStore';

/**
 * Composable managing versioned Enhanced Discoveries advancements state,
 * version switching, and detail drawer selection.
 *
 * @returns Reactive state refs and actions for loading and selecting advancements.
 */
export const useAdvancements =
    createVersionedAdvancementsStore<AdvancementItem>({
      datasetKey: BACAPED_DATASET_KEY,
      loadByVersion: getAdvancementsByVersion,
      defaultErrorMessage: 'Failed to load advancements',
    });