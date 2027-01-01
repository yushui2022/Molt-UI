import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { MoltProvider } from './registry/molt';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MoltProvider defaultSkin="naiwa">
      <App />
    </MoltProvider>
  </React.StrictMode>
);
