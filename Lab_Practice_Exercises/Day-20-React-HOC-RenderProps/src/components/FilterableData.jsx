import { useState } from 'react';

function FilterableData({ items, filterKey, render }) {
  const [query, setQuery] = useState('');
  const filtered = items.filter((item) =>
    String(item[filterKey]).toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <input
        type="search"
        placeholder={`Filter by ${filterKey}...`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {render(filtered, query)}
    </div>
  );
}
export default FilterableData;
