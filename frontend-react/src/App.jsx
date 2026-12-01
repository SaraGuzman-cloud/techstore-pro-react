import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ProductCard from './ProductCard.jsx';

const productos = [
  {
    nombre: "Mouse Inalámbrico",
    descripcion: "Mouse ergónomico, conexion Bluetooth",
    precio: "$89.900",
    imagen: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop"
  },
  {
    nombre: "Teclado Mecánico",
    descripcion: "Switchs azules, retroiluminado RGB",
    precio: "$149.900",
    imagen: "https://images.unsplash.com/photo-1794278383410-6bb5d15f6976?w=400&h=300&fit=crop"
  },
  {
    nombre: "Monitor 24\"",
    descripcion: "Full HD, 75Hz, panel IPS",
    precio: "$899.900",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuCReut114mwjBdwpU8E-0gAgP-BC-1zPkSWN2-W2uSw&s=10?w=400&h=300&fit=crop"
  },
  {
    nombre: "Audifonos Bluetooth",
    descripcion: "Cancelacion de ruido, 20h de bateria",
    precio: "$199.900",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
  }
];

function App() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">

      <Navbar />

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((p) => (
          <ProductCard
            key={p.nombre}
            nombre={p.nombre}
            descripcion={p.descripcion}
            precio={p.precio}
            imagen={p.imagen}
          />
        ))}

      </section>
      <Footer />
    </main>

  )
}

export default App