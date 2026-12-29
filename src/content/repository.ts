import { editorialItems as localEditorialItems, people } from './editorial';
import type { EditorialItem, PersonRecord } from './types';
import type { InstitutionId } from '../data/types';

const publishedModules = import.meta.glob('./published/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, EditorialItem>;

const editorialItems: EditorialItem[] = [
  ...localEditorialItems,
  ...Object.values(publishedModules),
];

const byNewest = (a: EditorialItem, b: EditorialItem) =>
  (b.eventDate ?? b.publishedAt).localeCompare(a.eventDate ?? a.publishedAt);

export function getPublishedEditorial(options: {
  institution?: InstitutionId | 'group';
  limit?: number;
  kinds?: EditorialItem['kind'][];
} = {}): EditorialItem[] {
  const { institution, limit, kinds } = options;

  let items = editorialItems
    .filter((item) => item.state === 'published' && item.verification === 'VERIFIED')
    .filter((item) => !institution || item.institution === institution)
    .filter((item) => !kinds?.length || kinds.includes(item.kind))
    .sort(byNewest);

  if (typeof limit === 'number') items = items.slice(0, limit);
  return items;
}

export function getEditorialBySlug(slug: string): EditorialItem | undefined {
  return editorialItems.find(
    (item) => item.slug === slug && item.state === 'published' && item.verification === 'VERIFIED',
  );
}

export function getCurrentPeople(options: {
  institution?: InstitutionId | 'group';
  roles?: PersonRecord['role'][];
} = {}): PersonRecord[] {
  const { institution, roles } = options;
  return people
    .filter((person) => person.state === 'published' && person.verification === 'VERIFIED')
    .filter((person) => !person.activeTo)
    .filter((person) => !institution || person.institution === institution)
    .filter((person) => !roles?.length || roles.includes(person.role));
}
