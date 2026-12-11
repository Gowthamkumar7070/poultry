import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from '@/routes/AppRoutes';
import { PoultryLoader } from '@/components/loader/PoultryLoader';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
            <PoultryLoader />
            <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  );
}
