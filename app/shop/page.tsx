import React, { Suspense } from 'react';
import ShopCatalogue from '@/components/shop/ShopCatalogue';

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="h-12 w-64 bg-[#EEEAE2]" />
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="aspect-[3/4] bg-[#EEEAE2]" />
            ))}
          </div>
        </div>
      }
    >
      <ShopCatalogue />
    </Suspense>
  );
}
