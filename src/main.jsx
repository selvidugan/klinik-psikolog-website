// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Yönlendirme ve SEO paketlerini import ediyoruz
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async'; 

// KÖK BİLEŞENİ DÜZELTİLDİ
ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode> genellikle hataları yakalar, bu yüzden onu şimdilik devre dışı bırakalım.
  <> 
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </>
);