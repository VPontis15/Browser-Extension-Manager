import type { ActiveBarProps } from './ActiveBar.types';
export default function ActiveBar({ active, handleActive }: ActiveBarProps) {
  const statusClass =
    'bg-red-700 dark:bg-red-400 text-body dark:text-neutral-900';

  return (
    <div className="flex flex-col transition-colors duration-300  items-center space-y-6.5 md:flex-row md:space-x-0 justify-between">
      <h1 className="dark:text-body">Extension List</h1>
      <div className="flex gap-3 flex-wrap md:flex-nowrap justify-center">
        <button
          onClick={() => handleActive('all')}
          className={`${active === 'all' ? statusClass : ''} activity-btn`}
        >
          All
        </button>
        <button
          onClick={() => handleActive('active')}
          className={`${active === 'active' ? statusClass : ''} activity-btn`}
        >
          Active
        </button>
        <button
          onClick={() => handleActive('inactive')}
          className={`${active === 'inactive' ? statusClass : ''} activity-btn`}
        >
          Inactive
        </button>
      </div>
    </div>
  );
}
