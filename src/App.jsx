import Navbar from './components/navbar'
import ListProducts from './pages/listproducts'
import Carrito from './pages/carrito.jsx'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Producto from './pages/producto'
import CartProvider from './hoks/cartcontext'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div
          style={{
            backgroundColor: '#f5f5f5',
            flexDirection: 'column',
            minHeight: '100vh',
            paddingTop: '50px',
          }}
        >
          <Navbar />
          <Routes>
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/productos" element={<ListProducts />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="*" element={<p>Ruta no encontrada</p>} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App