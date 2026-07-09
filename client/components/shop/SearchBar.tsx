"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "What are you looking for?",
}: SearchBarProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-6 py-4 shadow-sm transition-shadow focus-within:shadow-md">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 focus:outline-none"
        />
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
