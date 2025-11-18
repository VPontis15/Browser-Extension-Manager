import { Logo } from './Logo';
import logo from '../../../src/assets/images/logo.svg';
import moon from '../../../src/assets/images/icon-moon.svg';
import sun from '../../../src/assets/images/icon-sun.svg';
import { useState } from 'react';

export default function TopBar() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <div className="bg-body flex   justify-between items-center px-4 py-3 rounded-2xl">
      <Logo size="xl" className="object-cover" src={logo} />
      <button
        onClick={handleToggleDarkMode}
        className={`${
          !isDarkMode ? 'bg-neutral-100' : 'bg-neutral-700'
        } inline-flex flex-col items-center justify-center rounded-lg p-3.5`}
      >
        <Logo className="" src={!isDarkMode ? moon : sun} />
      </button>
    </div>
  );
}
