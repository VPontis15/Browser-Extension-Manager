import { useState } from 'react';
import ActiveBar from './components/common/ActiveBar';
import TopBar from './components/common/TopBar';
import HomeLayout from './components/layout/HomeLayout';
import Extensions from './components/pages/homepage/Extensions';
import ExtensionsData from './data/data.json';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [active, setActive] = useState('all');
  const [extensionsState, setExtensionsState] = useState(ExtensionsData);

  const handleActive = (status: string) => {
    setActive(status);
  };

  const handleToggleExtension = (name: string) => {
    setExtensionsState(
      extensionsState.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext
      )
    );
  };

  const handleRemoveExtension = (name: string) => {
    setExtensionsState(extensionsState.filter((ext) => ext.name !== name));
  };

  return (
    <ThemeProvider>
      <HomeLayout>
        <TopBar />
        <ActiveBar active={active} handleActive={handleActive} />
        <Extensions
          active={active}
          extensions={extensionsState}
          onToggle={handleToggleExtension}
          onRemove={handleRemoveExtension}
        />
      </HomeLayout>
    </ThemeProvider>
  );
}

export default App;
