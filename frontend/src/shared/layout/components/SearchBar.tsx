import { IconSearch } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface SearchBarProps {
  mobile?: boolean;
}

export function SearchBar({ mobile = false }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/screenings?q=${encodeURIComponent(q)}` : '/screenings');
  };

  return (
    <form onSubmit={handleSearch} className={mobile ? 'mb-2' : 'flex items-center w-52'}>
      <div className="relative w-full">
        <button type="submit" className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
          <IconSearch size={16} />
        </button>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search movies..."
          className={`w-full pl-9 py-1.5 bg-surface-container border border-outline-variant text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors ${
            mobile ? 'pr-4 py-2.5 rounded-lg text-body-md' : 'pr-8 rounded-full'
          }`}
        />
        {!mobile && searchQuery && (
          <button
            type="button"
            onClick={() => { setSearchQuery(''); navigate('/screenings'); }}
            className="absolute inset-y-0 right-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </form>
  );
}