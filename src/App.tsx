import { ShopProvider } from '@/shop/ShopProvider';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from '@/routes/AppRoutes';
import { PoultryLoader } from '@/components/loader/PoultryLoader';

const Router = import.meta.env.VITE_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter;

export default function App() {
  return (
    <HelmetProvider>
      <ShopProvider>
        <Router>
          <PoultryLoader />
          <AppRoutes />
        </Router>
      </ShopProvider>
    </HelmetProvider>
  );
}
