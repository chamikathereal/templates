'use client';

import * as React from 'react';
import { ProductsClient } from '@/components/products/products-client';

export default function ProductsPage() {
  return (
    <div data-preview-page-key="products">
      <ProductsClient />
    </div>
  );
}
