export interface CatalogItem {
  id: string;
  name: string;
  tags: string[];
  isActive: boolean;
}

export interface CreateItemInput {
  name: string;
  tags?: string[];
  isActive?: boolean;
}

export interface UpdateItemInput {
  name?: string;
  tags?: string[];
  isActive?: boolean;
}

export interface ItemFilter {
  tag?: string;
  isActive?: boolean;
}
