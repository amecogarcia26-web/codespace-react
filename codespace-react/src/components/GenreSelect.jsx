import { useState, useEffect, useRef } from "react"

function GenreSelect({ options = [] }){
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(options);
  const [selected, setSelected] = useState("");
  const [showList, setShowList] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    setFiltered(q ? options.filter(o => o.toLowerCase().includes(q)) : options);
    setHighlight(0);
  }, [query, options]);

  function handleKeyDown(e){
    if(e.key === 'ArrowDown'){
      e.preventDefault();
      setHighlight(h => Math.min(h + 1, Math.max(0, filtered.length - 1)));
      setShowList(true);
    } else if(e.key === 'ArrowUp'){
      e.preventDefault();
      setHighlight(h => Math.max(h - 1, 0));
    } else if(e.key === 'Enter'){
      e.preventDefault();
      const choice = filtered[highlight] ?? filtered[0] ?? query;
      if(choice){
        setSelected(choice);
        setQuery(choice);
      }
      setShowList(false);
      inputRef.current?.blur();
    } else if(e.key === 'Escape'){
      setShowList(false);
    }
  }

  function handleChoose(option){
    setSelected(option);
    setQuery(option);
    setShowList(false);
    inputRef.current?.focus();
  }

  return (
    <div style={{maxWidth: 360}}>
      <label style={{display: 'block', marginBottom: 6}}>Buscar género</label>
      <input
        ref={inputRef}
        value={query}
        onChange={e => { setQuery(e.target.value); setShowList(true); }}
        onKeyDown={handleKeyDown}
        onFocus={() => setShowList(true)}
        placeholder="Escribe para filtrar..."
        style={{width: '100%', padding: '8px 10px', boxSizing: 'border-box'}}
        aria-autocomplete="list"
      />

      {showList && filtered.length > 0 && (
        <ul style={{listStyle: 'none', padding: 0, margin: '6px 0', border: '1px solid #ddd', borderRadius: 4, maxHeight: 160, overflow: 'auto'}}>
          {filtered.map((opt, i) => (
            <li
              key={opt}
              onMouseDown={(e) => { e.preventDefault(); handleChoose(opt); }}
              style={{padding: '8px 10px', background: i === highlight ? '#f0f0f0' : 'white', cursor: 'pointer'}}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div style={{marginTop: 12}}>
          <strong>Género seleccionado:</strong> {selected}
        </div>
      )}
    </div>
  )
}

export default GenreSelect
