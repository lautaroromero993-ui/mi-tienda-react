import "./Filtro.css";

const categorias = ["beauty", "fragrances", "furniture", "groceries"];

export default function Filtro({
  ordenarPor,
  setOrdenarPor,
  filtrocategoria,
  setFiltrocategoria,
  precioMin,
  setPrecioMin,
  precioMax,
  setPrecioMax,
}) {
  const handleOrdenarChange = (event) => {
    setOrdenarPor(event.target.value);
  };

  const handleFiltroCategoriaChange = (event) => {
    setFiltrocategoria(event.target.value);
  };

  const handleLimpiarFiltros = () => {
    setOrdenarPor("nombre");
    setFiltrocategoria("");
    setPrecioMin("");
    setPrecioMax("");
  };

  return (
    <div className="filtro">
      <div className="ordenar">
        <label htmlFor="ordenar">Ordenar por:</label>
        <select
          id="ordenar"
          value={ordenarPor ?? "nombre"}
          onChange={handleOrdenarChange}
        >
          <option value="nombre">Nombre</option>
          <option value="precio">Precio</option>
          <option value="stock">Stock</option>
        </select>
      </div>

      <div className="categorias">
        <label htmlFor="categoria-select">Categoría:</label>
        <select
          id="categoria-select"
          value={filtrocategoria ?? ""}
          onChange={handleFiltroCategoriaChange}
        >
          <option value="">Todas</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>

      <div className="precio">
        <label htmlFor="precio-minimo">Filtrar por precio</label>
        <input
          type="number"
          id="precio-minimo"
          placeholder="Precio minimo"
          min="0"
          value={precioMin ?? ""}
          onChange={(e) => setPrecioMin(e.target.value)}
        />
        <input
          type="number"
          id="precio-maximo"
          aria-label="Precio máximo"
          placeholder="Precio maximo"
          min="0"
          value={precioMax ?? ""}
          onChange={(e) => setPrecioMax(e.target.value)}
        />
      </div>

      <button type="button" onClick={handleLimpiarFiltros}>
        Limpiar filtros
      </button>
    </div>
  );
}