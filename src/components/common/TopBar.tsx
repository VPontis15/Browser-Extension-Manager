import { Logo } from './Logo';
import logo from '../../../src/assets/images/logo.svg';
import moon from '../../../src/assets/images/icon-moon.svg';
import sun from '../../../src/assets/images/icon-sun.svg';

export default function TopBar() {
  return (
    <div className="bg-body flex   justify-between items-center px-4 py-3 rounded-2xl">
      <Logo size="xl" className="object-cover" src={logo} />
      <button className="bg-neutral-100 inline-flex flex-col items-center justify-center rounded-lg p-3.5">
        <Logo className="" src={moon} />
      </button>
    </div>
  );
}
