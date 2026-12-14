// Tipos de la mini tienda (taller «Componentes y data binding»).
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  featured: boolean;
}

// Lo que viaja en el output (buy): el producto y la cantidad elegida.
export interface Purchase {
  product: Product;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
