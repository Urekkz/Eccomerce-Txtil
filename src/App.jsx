import { ShoppingCart, Search, User, Menu, Facebook, Instagram, Mail, Phone, MapPin, Truck, Shield, Award, Headphones } from 'lucide-react'
import { useState } from 'react'
import imagenHero from './imagen.jpg'

// Mock data de telas - después se conectará a DB
const telas = [
  {
    id: 1,
    nombre: 'Lino Natural',
    tipo: 'Lino',
    precio: 25.000,
    metros: 50,
    imagen: '/lino.jpg',
    descripcion: 'Lino 100% natural, perfecto para proyectos de decoración'
  },
  {
    id: 2,
    nombre: 'Algodón Premium',
    tipo: 'Algodón',
    precio: 18.000,
    metros: 120,
    imagen: '/algodon.jpg',
    descripcion: 'Algodón suave de alta calidad para todo tipo de proyectos'
  },
  {
    id: 3,
    nombre: 'Seda Elegante',
    tipo: 'Seda',
    precio: 45.000,
    metros: 30,
    imagen: '/Seda.jpg',
    descripcion: 'Seda premium con acabado brillante y textura suave'
  },
  {
    id: 4,
    nombre: 'Terciopelo Luxury',
    tipo: 'Terciopelo',
    precio: 38.000,
    metros: 45,
    imagen: '/lino.jpg',
    descripcion: 'Terciopelo de lujo ideal para tapicería y decoración'
  },
  {
    id: 5,
    nombre: 'Denim Vintage',
    tipo: 'Denim',
    precio: 22.000,
    metros: 80,
    imagen: '/algodon.jpg',
    descripcion: 'Denim resistente con acabado vintage'
  },
  {
    id: 6,
    nombre: 'Lana Merino',
    tipo: 'Lana',
    precio: 35.000,
    metros: 60,
    imagen: '/Seda.jpg',
    descripcion: 'Lana merino suave y cálida para prendas de invierno'
  }
]

function App() {
  const [vistaActual, setVistaActual] = useState('home')

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement Bar */}
      <div className="bg-gray-50 py-2 text-center text-sm text-gray-600">
        <div className="flex items-center justify-center gap-2">
          <Truck size={16} />
          <span>Envío gratis disponible en todos los pedidos!</span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => setVistaActual('home')}
              className="text-2xl font-bold tracking-wider"
            >
              TEXTIL
            </button>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setVistaActual('telas')}
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Telas
              </button>
              <button 
                onClick={() => setVistaActual('colecciones')}
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Colecciones
              </button>
              <button 
                onClick={() => setVistaActual('inspiracion')}
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Inspiración
              </button>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-gray-700 hover:text-gray-900 transition-colors">
                <Search size={20} />
              </button>
              <button className="text-gray-700 hover:text-gray-900 transition-colors">
                <User size={20} />
              </button>
              <button className="text-gray-700 hover:text-gray-900 transition-colors">
                <ShoppingCart size={20} />
              </button>
              <button className="md:hidden text-gray-700 hover:text-gray-900 transition-colors">
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        {vistaActual === 'home' && (
          <>
            <section className="relative h-[600px] md:h-[700px] overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${imagenHero})`,
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Content */}
          <div className="relative h-full container mx-auto px-6 flex items-center justify-center">
            <div className="text-center text-white max-w-3xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight">
                Textiles de calidad encuentran diseño moderno.
              </h1>
              <p className="text-lg md:text-xl mb-8 font-light text-gray-100">
                Telas excepcionales para proyectos extraordinarios
              </p>
              <button className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300 text-sm tracking-wider font-medium">
                COMPRAR AHORA
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">Atención obsesiva.</h3>
                <p className="text-gray-600 font-light">
                  Cada tela es seleccionada cuidadosamente por su calidad y durabilidad excepcional.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">Esfuerzo inteligente.</h3>
                <p className="text-gray-600 font-light">
                  Textiles funcionales diseñados con materiales de primera calidad para cada necesidad.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">Diseño sostenible.</h3>
                <p className="text-gray-600 font-light">
                  Comprometidos con procesos responsables y materiales eco-conscientes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Badges de confianza */}
        <section className="py-12 bg-white border-t border-b border-gray-200">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                  <Truck size={24} className="text-gray-900" />
                </div>
                <h4 className="font-medium mb-1">Envío Seguro</h4>
                <p className="text-sm text-gray-600">Entrega garantizada en todo el país</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                  <Shield size={24} className="text-gray-900" />
                </div>
                <h4 className="font-medium mb-1">Garantía de Calidad</h4>
                <p className="text-sm text-gray-600">Textiles certificados y probados</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                  <Headphones size={24} className="text-gray-900" />
                </div>
                <h4 className="font-medium mb-1">Atención Personalizada</h4>
                <p className="text-sm text-gray-600">Asesoría experta para tus proyectos</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light mb-4">Lo que dicen nuestros clientes</h2>
              <p className="text-gray-600">Experiencias reales de proyectos realizados</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Testimonio 1 */}
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "La calidad de las telas es excepcional. Compré lino para cortinas y el resultado superó mis expectativas. Sin duda volveré a comprar."
                </p>
                <div>
                  <p className="font-semibold">María Rodríguez</p>
                  <p className="text-sm text-gray-500">Diseñadora de Interiores</p>
                </div>
              </div>

              {/* Testimonio 2 */}
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "Excelente atención y asesoría. Me ayudaron a elegir la tela perfecta para mi proyecto de tapicería. Muy profesionales."
                </p>
                <div>
                  <p className="font-semibold">Carlos Mendoza</p>
                  <p className="text-sm text-gray-500">Tapicero Profesional</p>
                </div>
              </div>

              {/* Testimonio 3 */}
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "Variedad increíble y precios justos. La seda que compré es de altísima calidad. Recomiendo 100% esta tienda."
                </p>
                <div>
                  <p className="font-semibold">Ana Gutiérrez</p>
                  <p className="text-sm text-gray-500">Modista</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categorías Destacadas */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light mb-4">Explora por categoría</h2>
              <p className="text-gray-600">Encuentra el textil perfecto para tu proyecto</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {/* Categoría Lino */}
              <button 
                onClick={() => setVistaActual('telas')}
                className="group relative overflow-hidden aspect-3/4 rounded-lg"
              >
                <img 
                  src="/lino.jpg"
                  alt="Lino"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-light mb-2">Lino</h3>
                  <p className="text-sm text-gray-200">Natural y versátil</p>
                </div>
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-300" />
              </button>

              {/* Categoría Algodón */}
              <button 
                onClick={() => setVistaActual('telas')}
                className="group relative overflow-hidden aspect-3/4 rounded-lg"
              >
                <img 
                  src="/algodon.jpg"
                  alt="Algodón"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-light mb-2">Algodón</h3>
                  <p className="text-sm text-gray-200">Suave y duradero</p>
                </div>
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-300" />
              </button>

              {/* Categoría Seda */}
              <button 
                onClick={() => setVistaActual('telas')}
                className="group relative overflow-hidden aspect-3/4 rounded-lg"
              >
                <img 
                  src="/Seda.jpg"
                  alt="Seda"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-light mb-2">Seda</h3>
                  <p className="text-sm text-gray-200">Elegante y lujosa</p>
                </div>
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-300" />
              </button>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              ¿Listo para comenzar tu proyecto?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Explora nuestra colección completa de textiles premium y encuentra la tela perfecta para dar vida a tus ideas.
            </p>
            <button 
              onClick={() => setVistaActual('telas')}
              className="px-8 py-3 bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 text-sm tracking-wider font-medium"
            >
              VER CATÁLOGO COMPLETO
            </button>
          </div>
        </section>
          </>
        )}

        {/* Vista de Telas */}
        {vistaActual === 'telas' && (
          <section className="py-16 md:py-24 bg-white min-h-screen">
            <div className="container mx-auto px-6">
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-light mb-4">Nuestras Telas</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Explora nuestra selección de textiles premium, cada uno elegido por su calidad excepcional
                </p>
              </div>

              {/* Grid de productos */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {telas.map((tela) => (
                  <div 
                    key={tela.id}
                    className="group cursor-pointer"
                  >
                    {/* Imagen/Color swatch */}
                    <div className="relative aspect-square mb-4 overflow-hidden bg-gray-100">
                      <img 
                        src={tela.imagen}
                        alt={tela.nombre}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Badge de stock */}
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 text-xs font-medium">
                        {tela.metros}m disponibles
                      </div>
                    </div>

                    {/* Información del producto */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
                            {tela.nombre}
                          </h3>
                          <p className="text-sm text-gray-500">{tela.tipo}</p>
                        </div>
                          <p className="font-medium">{tela.precio.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })}/m</p>
                      </div>
                      <p className="text-sm text-gray-600 font-light">
                        {tela.descripcion}
                      </p>
                      <button className="mt-3 w-full py-2 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 text-sm font-medium">
                        Agregar al carrito
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Placeholder para otras vistas */}
        {vistaActual === 'colecciones' && (
          <section className="py-16 md:py-24 bg-white min-h-screen">
            <div className="container mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-light mb-4">Colecciones</h2>
              <p className="text-gray-600">Próximamente...</p>
            </div>
          </section>
        )}

        {vistaActual === 'inspiracion' && (
          <section className="py-16 md:py-24 bg-white min-h-screen">
            <div className="container mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-light mb-4">Inspiración</h2>
              <p className="text-gray-600">Próximamente...</p>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Columna 1 - Sobre nosotros */}
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">TEXTIL</h3>
              <p className="text-sm font-light mb-4">
                Textiles de calidad premium para tus proyectos. Comprometidos con la excelencia y la sostenibilidad.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Columna 2 - Enlaces rápidos */}
            <div>
              <h4 className="text-white font-medium mb-4">Explorar</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => setVistaActual('telas')} className="hover:text-white transition-colors">
                    Nuestras Telas
                  </button>
                </li>
                <li>
                  <button onClick={() => setVistaActual('colecciones')} className="hover:text-white transition-colors">
                    Colecciones
                  </button>
                </li>
                <li>
                  <button onClick={() => setVistaActual('inspiracion')} className="hover:text-white transition-colors">
                    Inspiración
                  </button>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Sobre Nosotros
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 3 - Ayuda */}
            <div>
              <h4 className="text-white font-medium mb-4">Ayuda</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Envíos y Devoluciones
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Preguntas Frecuentes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Guía de Tallas
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Políticas de Privacidad
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 4 - Contacto */}
            <div>
              <h4 className="text-white font-medium mb-4">Contacto</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start space-x-2">
                  <MapPin size={16} className="mt-1 shrink-0" />
                  <span>Calle Principal 123, Bogotá, Colombia</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone size={16} className="shrink-0" />
                  <span>+57 300 123 4567</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail size={16} className="shrink-0" />
                  <span>info@textil.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Línea divisoria */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm">
              <p className="mb-4 md:mb-0">
                © 2025 TEXTIL. Todos los derechos reservados.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-white transition-colors">
                  Términos de Servicio
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Política de Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
