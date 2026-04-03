import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import AppProviders from './providers';
import router from './routes';
import { useAuthStore } from '../shared/stores/authStore';

const App = () => {
  const initialize = useAuthStore((s) => s.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
};

export default App;
