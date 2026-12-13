import { describe, expect, it } from 'vitest';
import { formatFollowers, houses, instagramFollowersOf } from './index';
import { instagramFollowers } from './instagram-followers';

describe('instagram followers', () => {
  it('formats counts like an Instagram profile', () => {
    expect(formatFollowers(1)).toBe('1 follower');
    expect(formatFollowers(4512)).toBe('4,512 followers');
    expect(formatFollowers(12_345)).toBe('12.3K followers');
    expect(formatFollowers(48_200_000)).toBe('48.2M followers');
  });

  it('looks up recorded counts only for houses with a handle', () => {
    for (const [id, entry] of Object.entries(instagramFollowers)) {
      expect(instagramFollowersOf(id), id).toBe(entry);
      expect(houses.find((h) => h.id === id)?.instagram, id).toBeTruthy();
    }
    expect(instagramFollowersOf('notAHouse')).toBeUndefined();
  });
});
