import { Search, X } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

interface SearchBarProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  keyword: string;
  setKeyword: Dispatch<SetStateAction<string>>;
  setPage?: Dispatch<SetStateAction<number>>;
  onSubmit: (e: React.FormEvent) => void;
  placeholder?: string;
}

const SearchBar = ({ search, setSearch, keyword, setKeyword, setPage, onSubmit, placeholder }: SearchBarProps) => {
  return (
    <form onSubmit={onSubmit} className="mb-4 flex items-center gap-2">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={placeholder}
          className="h-11 w-full rounded-full border border-transparent bg-muted pl-11 pr-10 text-sm outline-none transition-colors focus:border-ring focus:bg-background focus:ring-3 focus:ring-ring/20"
        />

        {keyword && (
          <button
            type="button"
            onClick={() => {
              setKeyword("");
              setSearch("");
              setPage?.(1);
            }}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <button type="submit" className="h-11 shrink-0 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
