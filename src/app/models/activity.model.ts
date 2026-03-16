import { ActivityType } from './enums';

export interface ActivityFeedResponse {
  id: number;
  userId: number;
  username: string;
  userProfilePicture?: string;
  activityType: ActivityType;
  targetId?: number;
  targetTitle?: string;
  targetImageUrl?: string;
  secondaryTargetId?: number;
  secondaryTargetTitle?: string;
  description: string;
  createdAt: string;
}
