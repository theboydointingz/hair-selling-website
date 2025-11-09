export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  variants?: ProductVariant[];
  images: string[];
  categories: string[];
  stock?: number;
  hairType?: 'real' | 'synthetic' | 'care';
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: ProductVariant;
}

export interface Order {
  _id?: string;
  items: CartItem[];
  total: number;
  customer: CustomerInfo;
  status: 'pending' | 'paid' | 'failed' | 'cancelled';
  paymentId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PayFastPaymentRequest {
  merchant_id: string;
  merchant_key: string;
  return_url: string;
  cancel_url: string;
  notify_url: string;
  name_first: string;
  name_last: string;
  email_address: string;
  cell_number: string;
  m_payment_id: string;
  amount: string;
  item_name: string;
  custom_str1?: string;
  custom_str2?: string;
  passphrase?: string;
}

