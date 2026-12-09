import { useState } from 'react'
import ProductCard from './ProductCard.jsx'

const brandOf = (name) => {
  const first = name.split(' ')[0]
  return { MacBook: 'Apple', PS5: 'Sony', Xbox: 'Microsoft', GPD: 'GPD' }[first] ?? first
}
const storageOf = (name) => name.match(/\b(\d+)\s?(GB|TB)\b/i)?.slice(1, 3).join('').toUpperCase()
const sorts = ['Popularity', 'Latest', 'Top Sales']

// The filter options are built from the products themselves, so every category
// only offers brands and storage sizes that actually exist in it.
function CheckGroup({ title, options, selected, onToggle }) {
  if (options.length === 0) return null
  return (
    <fieldset className="mb-4">
      <legend className="mb-1 font-bold">{title}</legend>
      {options.map((option) => (
        <label key={option} className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={selected.includes(option)} onChange={() => onToggle(option)} />
          {option}
        </label>
      ))}
    </fieldset>
  )
}

// With a `category`, this is that category's page. Without one, it is the search results page
// across every category, so the sidebar also offers a Categories filter.
export default function CategoryPage({ category, categories = [], products, quantities, onAdd, wishlist, onToggleLike }) {
  const [sort, setSort] = useState('Popularity')
  const [price, setPrice] = useState('')
  const [cats, setCats] = useState([])
  const [brands, setBrands] = useState([])
  const [storage, setStorage] = useState([])
  const [minInput, setMinInput] = useState('')
  const [maxInput, setMaxInput] = useState('')
  const [range, setRange] = useState({ min: 0, max: Infinity }) // only changes when Apply is clicked

  const all = products.map((p) => ({ ...p, brand: brandOf(p.name), storage: storageOf(p.name) }))
  const brandOptions = [...new Set(all.map((p) => p.brand))].sort()
  const storageOptions = [...new Set(all.map((p) => p.storage).filter(Boolean))]

  const toggle = (list, setList) => (value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  let shown = all.filter(
    (p) =>
      (cats.length === 0 || cats.includes(p.category)) &&
      (brands.length === 0 || brands.includes(p.brand)) &&
      (storage.length === 0 || storage.includes(p.storage)) &&
      p.price >= range.min && p.price <= range.max,
  )
  if (sort === 'Latest') shown = [...shown].reverse()
  if (price === 'low') shown = [...shown].sort((a, b) => a.price - b.price)
  if (price === 'high') shown = [...shown].sort((a, b) => b.price - a.price)

  const clearAll = () => {
    setCats([]); setBrands([]); setStorage([]); setMinInput(''); setMaxInput('')
    setRange({ min: 0, max: Infinity }); setPrice(''); setSort('Popularity')
  }
  const applyPrice = () => setRange({ min: Number(minInput) || 0, max: Number(maxInput) || Infinity })
  const priceInput = 'w-full min-w-0 border border-neutral-400 bg-white px-1 py-1 text-sm'

  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 md:grid-cols-[13rem_1fr]">
      <aside className="bg-panel p-4">
        <h1 className="mb-4 text-xl font-bold">{category ? category.label : 'Search Filters'}</h1>
        {!category && (
          <fieldset className="mb-4">
            <legend className="mb-1 font-bold">Categories</legend>
            {categories.map(({ id, label }) => (
              <label key={id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={cats.includes(id)} onChange={() => toggle(cats, setCats)(id)} />
                {label}
              </label>
            ))}
          </fieldset>
        )}
        <CheckGroup title="Brand" options={brandOptions} selected={brands} onToggle={toggle(brands, setBrands)} />
        <CheckGroup title="Storage" options={storageOptions} selected={storage} onToggle={toggle(storage, setStorage)} />
        <p className="mb-1 font-bold">Price Range</p>
        <div className="mb-2 flex items-center gap-1">
          <input type="number" min="0" placeholder="Min" aria-label="Minimum price" value={minInput} onChange={(e) => setMinInput(e.target.value)} className={priceInput} />-
          <input type="number" min="0" placeholder="Max" aria-label="Maximum price" value={maxInput} onChange={(e) => setMaxInput(e.target.value)} className={priceInput} />
        </div>
        <button type="button" onClick={applyPrice} className="mb-4 w-full cursor-pointer bg-brand py-1 text-sm font-bold text-white">Apply</button>
        <button type="button" onClick={clearAll} className="w-full cursor-pointer bg-brand py-1 text-sm font-bold text-white">Clear All</button>
      </aside>

      <section>
        <div className="mb-3 flex flex-wrap items-center gap-2 border border-neutral-300 p-2 text-sm">
          <span>Sort by:</span>
          {sorts.map((name) => (
            <button key={name} type="button" onClick={() => { setSort(name); setPrice('') }} className={`cursor-pointer border px-3 py-1 ${sort === name && !price ? 'border-brand bg-brand text-white' : 'border-neutral-400'}`}>{name}</button>
          ))}
          <select aria-label="Sort by price" value={price} onChange={(e) => setPrice(e.target.value)} className="ml-auto border border-neutral-400 px-2 py-1">
            <option value="">Price</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        {shown.length === 0 ? (
          <p className="my-12 text-center">No products match these filters. <button type="button" onClick={clearAll} className="cursor-pointer text-brand underline">Clear all</button></p>
        ) : (
          <div className="grid grid-cols-2 border-l border-t border-neutral-200 sm:grid-cols-3 lg:grid-cols-5">
            {shown.map((product) => (
              <div key={product.id} className="flex min-w-0 border-b border-r border-neutral-200 [&>article]:min-w-0 [&>article]:shrink [&>article]:basis-0">
                <ProductCard product={product} quantityInCart={quantities[product.id] ?? 0} onAdd={onAdd} liked={wishlist.includes(product.id)} onToggleLike={onToggleLike} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
