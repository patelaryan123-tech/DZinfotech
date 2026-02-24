import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import FormPage from './pages/FormPage';
import TablePage from './pages/TablePage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<FormPage />} />
          <Route path="/table" element={<TablePage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
