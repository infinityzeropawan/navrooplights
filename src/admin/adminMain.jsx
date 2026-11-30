import React from 'react';
import { createRoot } from 'react-dom/client';
import AdminGate from './AdminGate.jsx';
import '../styles/base.css';
import '../styles/scene.css';
import '../styles/admin.css';

createRoot(document.getElementById('admin-root')).render(
  <React.StrictMode>
    <AdminGate />
  </React.StrictMode>
);

