import type { Approval, InstitutionId, NewsItem, PlacementYear, Stat, Story, TransportRoute, Verification } from './types';

export const approvals: Approval[] = [];
export const placementYears: PlacementYear[] = [];
export const stats: Stat[] = [];
export const news: NewsItem[] = [];
export const stories: Story[] = [];
export const transportRoutes: TransportRoute[] = [];

export const downloads: { title: string; institution: InstitutionId | 'group'; description: string; href: string; status: Verification }[] = [];
