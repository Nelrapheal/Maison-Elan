import { Product, ProductCategory } from '../types/product';

export type CatalogSortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc';

export interface CatalogFilters {
  category?: ProductCategory | 'All';
  search?: string;
  onlyInStock?: boolean;
  onlyNewArrivals?: boolean;
  sort?: CatalogSortOption;
}

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilters
): Product[] {
  const {
    category = 'All',
    search = '',
    onlyInStock = false,
    onlyNewArrivals = false,
    sort = 'featured',
  } = filters;

  const normalizedQuery = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (category !== 'All' && product.category !== category) {
      return false;
    }
    if (onlyInStock && !product.inStock) {
      return false;
    }
    if (onlyNewArrivals && !product.isNewArrival) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.category} ${product.description} ${product.materials}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (sort === 'newest') {
    sorted.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => {
      const scoreA = (a.isBestseller ? 2 : 0) + (a.isNewArrival ? 1 : 0);
      const scoreB = (b.isBestseller ? 2 : 0) + (b.isNewArrival ? 1 : 0);
      return scoreB - scoreA;
    });
  }

  return sorted;
}
