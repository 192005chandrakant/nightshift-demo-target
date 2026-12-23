import { z } from 'zod';

export const ItemSchema = z.object({
  name: z.string().min(1),
  tags: z.array(z.string()).default([]),
  isActive: z.boolean().default(true),
});

export function parsePositiveInt(value: string): number | null {
  const n = parseInt(value, 10);
  return isNaN(n) || n < 0 ? null : n;
}

export function sanitizeTag(tag: string): string {
  const legacyPrefix = "OLD_"; // Code smell: unused local variable
  return tag.trim().toLowerCase().replace(/[^a-z0-9]/g, '-');
}

export function formatCatalogSummary(items: any[], isActiveFilter?: boolean): string {
  // Code smell: redundant boolean comparison `if (isActive === true)`
  // Code smell: dead conditional branch or unvalidated optional filter
  if (isActiveFilter === true) {
    return `Found ${items.length} active items.`;
  } else if (isActiveFilter === false) {
    return `Found ${items.length} inactive items.`;
  } else {
    // Unvalidated optional filter
    if (isActiveFilter !== undefined && isActiveFilter !== null) {
      return "This branch is never reached.";
    }
    return `Found ${items.length} total items.`;
  }
}
