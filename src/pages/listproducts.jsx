import { useEffect, useMemo, useRef, useState } from "react";
import Filtro from "../components/Filtro.jsx";
import "./listproducts.css";
import Productos from "../components/productos.jsx";

const LIMIT = 12;

export default function ListProducts() {
  const [items, setItems] = useState([]);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(Infinity);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const [ordenarPor, setOrdenarPor] = useState("nombre");
  const [filtrocategoria, setFiltrocategoria] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  const sentinelRef = useRef(null);
  const hasMore = items.length < total;

  useEffect(() => {
    const controller = new AbortController();

    async function cargarDatos() {
      const esPrimeraPagina = skip === 0;

      try {
        if (esPrimeraPagina) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }
        setError(null);

        const res = await fetch(
          `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = await res.json();
        const nuevos = data.products ?? data;

        if (typeof data.total === "number") {
          setTotal(data.total);
        }

        setItems((prev) => {
          if (esPrimeraPagina) return nuevos;
          const idsExistentes = new Set(prev.map((p) => p.id));
          const sinDuplicados = nuevos.filter((p) => !idsExistentes.has(p.id));
          return [...prev, ...sinDuplicados];
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }

    cargarDatos();
    return () => controller.abort();
  }, [skip]);

  useEffect(() => {
    const nodo = sentinelRef.current;
    if (!nodo || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !loadingMore) {
          setSkip((prev) => prev + LIMIT);
        }
      },
      {
        root: null,
        rootMargin: "240px", // Empieza a pedir antes de tocar el fondo
        threshold: 0,
      }
    );

    observer.observe(nodo);
    return () => observer.disconnect();
  }, [loading, loadingMore, hasMore, items.length]);

  const itemsVisibles = useMemo(() => {
    const min = precioMin === "" ? -Infinity : Number(precioMin);
    const max = precioMax === "" ? Infinity : Number(precioMax);

    const filtrados = items.filter((item) => {
      const coincideCategoria =
        !filtrocategoria || item.category === filtrocategoria;
      const coincidePrecio = item.price >= min && item.price <= max;
      return coincideCategoria && coincidePrecio;
    });

    return [...filtrados].sort((a, b) => {
      if (ordenarPor === "nombre") return a.title.localeCompare(b.title);
      if (ordenarPor === "precio") return a.price - b.price;
      if (ordenarPor === "stock") return b.stock - a.stock;
      return 0;
    });
  }, [items, filtrocategoria, ordenarPor, precioMin, precioMax]);

  if (loading && items.length === 0) return <p>Cargando...</p>;
  if (error && items.length === 0) return <p>No se pudo cargar: {error}</p>;

  return (
    <div className="list">
      <Filtro
        ordenarPor={ordenarPor}
        setOrdenarPor={setOrdenarPor}
        filtrocategoria={filtrocategoria}
        setFiltrocategoria={setFiltrocategoria}
        precioMin={precioMin}
        setPrecioMin={setPrecioMin}
        precioMax={precioMax}
        setPrecioMax={setPrecioMax}
      />

      <div className="list-products">
        {itemsVisibles.map((item) => (
          <Productos
            key={item.id}
            id={item.id}
            nombre={item.title}
            precio={item.price}
            imagen={item.thumbnail}
            stock={item.stock}
            categoria={item.category}
          />
        ))}
      </div>

      <div ref={sentinelRef} className="observer-sentinel" aria-hidden="true" />

      {loadingMore && <p className="cargando-mas">Cargando más productos...</p>}
      {!hasMore && items.length > 0 && (
        <p className="fin-lista">Mostrando todos los productos ({total}).</p>
      )}
    </div>
  );
}