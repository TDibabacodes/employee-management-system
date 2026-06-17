import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import { Toaster } from 'react-hot-toast';

import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './utilis/queryClients.js';

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>

<Toaster position='top-center'/>

    <App />
  </QueryClientProvider>
);