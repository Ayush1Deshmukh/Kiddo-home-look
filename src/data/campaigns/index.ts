import { CampaignConfig, CampaignId } from '../../types';
import { backToSchoolCampaign } from './backToSchool';
import { summerPlayhouseCampaign } from './summerPlayhouse';
import { mysteryCarnivalCampaign } from './mysteryCarnival';

export const ALL_CAMPAIGNS: Record<NonNullable<CampaignId>, CampaignConfig> = {
  BACK_TO_SCHOOL: backToSchoolCampaign,
  SUMMER_PLAYHOUSE: summerPlayhouseCampaign,
  MYSTERY_GIFT_CARNIVAL: mysteryCarnivalCampaign,
};
