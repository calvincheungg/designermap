import type { HouseId } from './houses';

/**
 * Instagram follower counts: dated snapshots of a house's `instagram` account.
 * Kept apart from houses.ts because counts change constantly and are refreshed
 * in bulk; the handle itself stays on the house. Read through
 * `instagramFollowersOf` (data/index.ts). A house without an entry simply shows
 * no count. Validation requires the house to have an `instagram` handle, so
 * remove the entry when a handle is cleared, and refresh it when a handle changes.
 */
export interface InstagramFollowers {
  /** Followers as shown on the profile, as a whole number (1.2M → 1200000). */
  followers: number;
  /** Day the count was read, YYYY-MM-DD. */
  date: string;
  /** The profile only showed a rounded figure (e.g. "1.2M"). */
  approximate?: true;
}

// Keep keys sorted case-insensitively, like research-log.ts.
export const instagramFollowers: Partial<Record<HouseId, InstagramFollowers>> = {
};
