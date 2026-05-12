// shared/ui/Modal.tsx
interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'lg';
}

export function Modal({ title, onClose, children, size = 'lg' }: ModalProps) {
  const maxW = size === 'sm' ? 'max-w-sm' : 'max-w-2xl max-h-[90vh] overflow-y-auto';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className={`bg-surface-container-lowest rounded-2xl cinematic-shadow w-full ${maxW}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
          <h2 className="font-serif text-headline-sm font-bold">{title}</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-xl leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}