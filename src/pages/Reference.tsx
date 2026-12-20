import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, Search } from 'lucide-react'
import { referenceCategories, referenceItems } from '../data/reference'

export default function Reference() {
  const [category, setCategory] = useState<(typeof referenceCategories)[number]>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => referenceItems.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category
    const haystack = `${item.name} ${item.signature} ${item.description} ${item.example}`.toLowerCase()
    return matchesCategory && haystack.includes(query.trim().toLowerCase())
  }), [category, query])

  return (
    <div className="page-container reference-page">
      <header className="page-heading">
        <p className="eyebrow">QUICK REFERENCE</p>
        <h1>Find the method you need.</h1>
        <p>Common built-in functions and collection methods, with short explanations and examples. Open any entry to see its syntax.</p>
      </header>

      <div className="reference-search">
        <Search size={20} aria-hidden="true" />
        <label className="sr-only" htmlFor="reference-search">Search the Python reference</label>
        <input id="reference-search" type="search" placeholder="Try “append”, “sort”, or “json”…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <span>{filtered.length} entries</span>
      </div>
      <div className="reference-categories" aria-label="Reference category">
        {referenceCategories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>

      {filtered.length ? (
        <div className="reference-list">
          {filtered.map((item) => (
            <details key={`${item.category}-${item.name}`}>
              <summary>
                <span><strong>{item.name}</strong><small>{item.category}</small></span>
                <code>{item.signature}</code>
                <ChevronDown size={19} aria-hidden="true" />
              </summary>
              <div className="reference-detail">
                <p>{item.description}</p>
                <pre><code>{item.example}</code></pre>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="empty-state"><h2>No matching entries</h2><p>Try a shorter search or choose another category.</p><button className="button button-primary" onClick={() => { setQuery(''); setCategory('All') }}>Show all entries</button></div>
      )}

      <aside className="reference-note">
        <div><strong>Need the full language documentation?</strong><p>The official Python documentation covers every standard-library detail and is maintained with the language.</p></div>
        <a href="https://docs.python.org/3/library/" target="_blank" rel="noreferrer">Open Python docs <ArrowUpRight size={17} /></a>
      </aside>
    </div>
  )
}
