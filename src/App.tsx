/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchDialog } from './components/SearchDialog';
import { CartDrawer } from './components/CartDrawer';
import { SizeGuideDialog } from './components/SizeGuideDialog';
import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { WishlistView } from './views/WishlistView';
import { CheckoutView } from './views/CheckoutView';
import { SupportView } from './views/SupportView';

const AppShell: React.FC = () => {
  const { route } = useStore();

  if (route.page === 'checkout') {
    return (
      <>
        <CheckoutView />
        <SizeGuideDialog />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      {route.page === 'home' && <HomeView />}
      {route.page === 'shop' && <ShopView />}
      {route.page === 'product' && <ProductDetailView productId={route.id} />}
      {route.page === 'wishlist' && <WishlistView />}
      {route.page === 'support' && <SupportView />}
      <Footer />
      <SearchDialog />
      <CartDrawer />
      <SizeGuideDialog />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
