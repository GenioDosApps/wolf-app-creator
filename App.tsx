
import React, { useState } from 'react';
import { AppBuilderProvider } from './contexts/AppContext';
import CreatorDashboard from './components/CreatorDashboard';
import ClientAppShell from './components/client/ClientAppShell';
import { LocaleProvider } from './contexts/LocaleContext';

function App() {
  const [isPreview, setIsPreview] = useState(false);

  return (
    <LocaleProvider>
      {/* FIX: Explicitly pass children as a prop to work around a potential TypeScript inference issue. */}
      <AppBuilderProvider 
        isPreview={isPreview} 
        setIsPreview={setIsPreview}
        children={isPreview ? <ClientAppShell /> : <CreatorDashboard />}
      />
    </LocaleProvider>
  );
}

export default App;