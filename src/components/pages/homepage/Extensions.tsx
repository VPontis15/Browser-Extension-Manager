import Extension from '../../common/Extension';
import type { ExtensionProps } from '../../common/Extension.types';

export default function Extensions({
  active,
  extensions,
  onToggle,
  onRemove,
}: {
  active: string;
  extensions: ExtensionProps[];
  onToggle: (name: string) => void;
  onRemove: (name: string) => void;
}) {
  const extensionData =
    active === 'all'
      ? extensions
      : extensions.filter((extension) =>
          active === 'active' ? extension.isActive : !extension.isActive
        );

  return (
    <section className="grid sm:grid-cols-2 md:grid-cols-3  justify-center gap-3 max-w-full">
      {extensionData.map((extension) => (
        <Extension
          key={extension.name}
          extension={extension}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
}
