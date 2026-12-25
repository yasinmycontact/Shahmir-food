export type Locale = 'bn' | 'en';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  error: string;
  message: string | string[];
  timestamp: string;
  path: string;
}

export enum RoleSlug {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  PRODUCT_MANAGER = 'product_manager',
  ORDER_MANAGER = 'order_manager',
  INVENTORY_MANAGER = 'inventory_manager',
  MARKETING_MANAGER = 'marketing_manager',
  CUSTOMER_SUPPORT = 'customer_support',
  ACCOUNTANT = 'accountant',
  DELIVERY_MANAGER = 'delivery_manager',
  CONTENT_MANAGER = 'content_manager',
  CUSTOMER = 'customer',
}

export const ALLOWED_PACKAGE_WEIGHTS_G = [500, 1000, 2000, 5000] as const;
export type AllowedPackageWeightG = (typeof ALLOWED_PACKAGE_WEIGHTS_G)[number];
