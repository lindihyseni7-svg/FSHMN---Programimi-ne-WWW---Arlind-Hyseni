import React from "react";

export default function FilterBar({ search, onSearchChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Kërko aktivitetin..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}