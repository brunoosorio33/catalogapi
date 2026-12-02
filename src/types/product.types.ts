
export interface Product {
  _id?: string;
  id?: string | number;
  name: string;
  description?: string;
  price: number;
  category?: string;
  stock?: number;
  image?: string;
}

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  toggleSimulateError: () => void;
  simulateError: boolean;
}
