import { Logo } from './Logo';
import logo from '/images/logo.svg';
import moon from '/images/icon-moon.svg';
import sun from '/images/icon-sun.svg';
import useTheme from '../../hooks/useThemeContext';

export default function TopBar() {
  const { isDarkMode, handleToggleDarkMode } = useTheme();
  return (
    <div className="bg-body transition-colors duration-300 dark:bg-neutral-800 flex   justify-between items-center px-4 py-3 rounded-2xl">
      <Logo size="xl" className="object-cover fill " src={logo} />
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
