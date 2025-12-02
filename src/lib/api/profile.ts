import type { APIResponse } from '$lib/types/api';
import { isErrorResponse } from '$lib/types/api';

export type SoulerNameAndAvatarUrl = {
  name: string;
  avatarUrl: string;
};

export async function getSoulerNameAndAvatarUrl(
  userId: string
): Promise<SoulerNameAndAvatarUrl | null> {
  try {
    const response = await fetch(`/api/profile/${userId}`);
    if (!response.ok) {
      return null;
    }
    const result: APIResponse<SoulerNameAndAvatarUrl> = await response.json();
    if (isErrorResponse(result)) {
      return null;
    }
    return result.data || null;
  } catch (error) {
    console.error('Failed to get souler name and avatar:', error);
    return null;
  }
}
