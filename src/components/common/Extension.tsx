import type { ExtensionProps } from './Extension.types';
import { Logo } from './Logo';

export default function Extension({
  extension,
  onToggle,
  onRemove,
}: {
  extension: ExtensionProps;
  onToggle: (name: string) => void;
  onRemove: (name: string) => void;
}) {
  // Remove local state - use extension.isActive directly
  const handleToggleActive = () => {
    onToggle(extension.name);
  };

  return (
    <article className="border-neutral-200 transition-colors duration-300 w-full max-w-full bg-body p-5 rounded-2xl dark:bg-neutral-800 dark:border-neutral-00 border shadow-sm flex flex-col justify-between h-full">
      <div className="flex gap-4">
        <Logo src={`${extension.logo}`} />
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg dark:text-body">{extension.name}</h3>
          <p className="max-w-[30ch] w-full text-neutral-600 dark:text-neutral-300">
            {extension.description}
          </p>
        </div>
      </div>
      <div className="mt-11 flex justify-between items-center">
        <button
          onClick={() => onRemove(extension.name)}
          className="border rounded-2xl border-neutral-300 bg-body px-4 py-2 dark:bg-transparent dark:text-body"
        >
          Remove
        </button>

        <label className="inline-flex items-center cursor-pointer">
          <input
            onChange={handleToggleActive}
            type="checkbox"
            className="sr-only peer"
            checked={extension.isActive} // Use prop instead of local state
          />
          <div
            className={`relative w-9 h-5 ${
              extension.isActive
                ? 'bg-red-700 peer-focus:ring-red-700 dark:bg-red-400 dark:peer-focus:ring-red-400'
                : 'bg-neutral-300 dark:bg-neutral-600 peer-focus:ring-neutral-300 dark:peer-focus:ring-neutral-600'
            } peer-focus:outline-none peer-focus:ring-2  dark:peer-focus:ring-brand-soft rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all `}
          ></div>
          <span className="select-none ms-3 text-sm font-medium text-heading"></span>
        </label>
      </div>
    </article>
  );
}
