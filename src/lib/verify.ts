import type { Verification, Verified } from '../data/types';

/**
 * Preview mode shows PENDING content with a badge (dev server, or a
 * preview deploy with PUBLIC_SHOW_PENDING=true). Production only ever
 * renders VERIFIED content.
 */
export const showPending: boolean =
  import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_PENDING === 'true';

/** Notes about figures still to come also show on Vercel previews, so the layout can be judged. Never on the live site. */
const buildEnv = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
export const showSlots: boolean = showPending || buildEnv.VERCEL_ENV === 'preview';

export function isPublishable(status: Verification): boolean {
  if (status === 'VERIFIED') return true;
  if (status === 'PENDING') return showPending;
  return false; // EXPIRED, NOT_FOR_PUBLICATION
}

export function publishable<T extends { status: Verification }>(items: T[]): T[] {
  return items.filter((i) => isPublishable(i.status));
}

/** Returns the value if publishable, otherwise undefined. */
export function v<T>(field: Verified<T> | undefined): T | undefined {
  if (!field) return undefined;
  return isPublishable(field.status) ? field.value : undefined;
}

export function isPending(field: { status: Verification } | undefined): boolean {
  return field?.status === 'PENDING';
}
