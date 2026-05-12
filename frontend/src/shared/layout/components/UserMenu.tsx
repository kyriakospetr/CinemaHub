import { useState, useRef } from 'react';
import { IconLogout } from '@tabler/icons-react';
import { useClickOutside } from '../hooks/useClickOutside';

interface UserMenuProps {
  username: string;
  initials: string;
  onSignOut: () => void;
}

export function UserMenu({ username, initials, onSignOut }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-label-bold font-bold uppercase select-none hover:opacity-90 transition-opacity cursor-pointer"
        aria-label="User menu"
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 bg-surface-container-lowest border border-outline-variant rounded-xl cinematic-shadow z-20 overflow-hidden">
          <div className="px-4 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary text-label-bold font-bold uppercase shrink-0">
              {initials}
            </div>
            <p className="text-body-sm font-bold text-on-surface truncate">@{username}</p>
          </div>
          <div className="border-t border-outline-variant" />
          <button
            onClick={() => { setOpen(false); onSignOut(); }}
            className="w-full flex items-center gap-2.5 px-4 py-3 text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <IconLogout size={15} />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}