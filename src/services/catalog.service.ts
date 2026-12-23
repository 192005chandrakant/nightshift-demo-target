import { CatalogItem, CreateItemInput, UpdateItemInput, ItemFilter } from '../types';
import { v4 as uuidv4 } from 'uuid'; // Need to add uuid later or use mock

// Mocking uuid for simplicity since I can't install new deps
const generateId = () => Math.random().toString(36).substring(2, 9);

class CatalogService {
  private items: CatalogItem[] = [];

  findAll(filter?: ItemFilter): CatalogItem[] {
    let result = [...this.items];
    if (filter?.tag) {
      result = result.filter(item => item.tags.includes(filter.tag!));
    }
    if (filter?.isActive !== undefined) {
      result = result.filter(item => item.isActive === filter.isActive);
    }
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }

  findById(id: string): CatalogItem | undefined {
    return this.items.find(item => item.id === id);
  }

  create(input: CreateItemInput): CatalogItem {
    const newItem: CatalogItem = {
      id: generateId(),
      name: input.name,
      tags: input.tags || [],
      isActive: input.isActive ?? true,
    };
    this.items.push(newItem);
    return newItem;
  }

  update(id: string, input: UpdateItemInput): CatalogItem | undefined {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) return undefined;
    
    this.items[index] = { ...this.items[index], ...input };
    return this.items[index];
  }

  delete(id: string): boolean {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }
}

export const catalogService = new CatalogService();
