import React from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <AppShell variant="withSidebar">
      <Dashboard />
    </AppShell>
  );
}

export default App;