import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '@/routes';
import { LanguageProvider } from '@/context/LanguageContext';
import { CustomerSessionProvider } from '@/contexts/CustomerSessionContext';

/**
 * Root Application Component
 * Initializes client-side routing provider, multi-language context, customer session provider, and global application routes.
 */
export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <CustomerSessionProvider>
          <AppRoutes />
        </CustomerSessionProvider>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
