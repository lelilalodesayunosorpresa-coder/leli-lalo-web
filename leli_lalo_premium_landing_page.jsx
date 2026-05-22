export default function LeliLaloWebsite() {
  const products = [
    {
      title: "Desayuno Sorpresa",
      price: "S/ 30",
      description: "Jugo natural, pan con jamón y queso, chocotejas, ensalada de frutas y mini carlota.",
    },
    {
      title: "Detalle con Amor",
      price: "S/ 45",
      description: "Peti panes con pollo, yogurt, chocotejas, carlota y dedicatoria personalizada.",
    },
    {
      title: "Box Premium",
      price: "S/ 70",
      description: "Alitas con papa frita, mix de frutos secos, yogurt, chocotejas y más.",
    },
    {
      title: "Especial Papá",
      price: "S/ 105",
      description: "Pan con chicharrón, taza personalizada, foto especial y desayuno completo.",
    },
  ];

  const testimonials = [
    {
      name: "Camila R.",
      text: "La presentación fue hermosa y llegó puntual. Mi novio quedó feliz ❤️",
    },
    {
      name: "Daniela M.",
      text: "La mejor sorpresa de cumpleaños. Súper recomendado ✨",
    },
    {
      name: "Kevin A.",
      text: "Muy buena atención y los desayunos son demasiado bonitos.",
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-100 via-white to-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              ✨ Desayunos hechos con amor
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
              Leli & Lalo
              <span className="block text-pink-500">Desayunos Sorpresa</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              Sorprende a esa persona especial con desayunos personalizados,
              entregas a domicilio y detalles inolvidables llenos de amor,
              ternura y felicidad.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/51916239831"
                target="_blank"
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl shadow-xl font-bold transition-all"
              >
                💬 Pedir ahora
              </a>

              <a
                href="#catalogo"
                className="bg-white border border-pink-300 hover:bg-pink-100 px-8 py-4 rounded-2xl font-bold shadow-md transition-all"
              >
                📖 Ver catálogo
              </a>
            </div>

            <div className="mt-8 flex gap-6 text-sm text-gray-600 flex-wrap">
              <span>🚚 Delivery a domicilio</span>
              <span>💖 Dedicatorias personalizadas</span>
              <span>⭐ Atención rápida</span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-pink-300 blur-3xl opacity-30 rounded-full"></div>
            <img
              src="/mnt/data/image(6).png"
              alt="Leli & Lalo"
              className="relative w-[450px] rounded-full shadow-2xl border-8 border-white"
            />
          </div>
        </div>
      </section>

      {/* REDES */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-5">
          <a href="https://www.instagram.com/lelilalo.desayunosorpresa" target="_blank" className="px-5 py-3 bg-pink-100 rounded-2xl font-semibold hover:scale-105 transition-all">
            📸 Instagram
          </a>

          <a href="https://web.facebook.com/profile.php?id=61589048616027" target="_blank" className="px-5 py-3 bg-blue-100 rounded-2xl font-semibold hover:scale-105 transition-all">
            👍 Facebook
          </a>

          <a href="https://www.tiktok.com/@lelilalo.desayuno" target="_blank" className="px-5 py-3 bg-gray-100 rounded-2xl font-semibold hover:scale-105 transition-all">
            🎵 TikTok
          </a>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black text-pink-600">Nuestro Catálogo</h2>
            <p className="mt-4 text-gray-600 text-lg">
              Desayunos sorpresa diseñados para enamorar ❤️
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition-all border border-pink-100"
              >
                <div className="h-52 bg-gradient-to-br from-pink-200 to-blue-200 flex items-center justify-center text-6xl">
                  🎁
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-pink-600">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-2xl font-black text-gray-800">
                      {product.price}
                    </span>

                    <a
                      href="https://wa.me/51916239831"
                      target="_blank"
                      className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl font-semibold"
                    >
                      Pedir
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO COMPRAR */}
      <section className="py-20 bg-gradient-to-r from-pink-100 to-blue-100 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-black text-pink-600 mb-12">
            ¿Cómo realizar tu pedido?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "📸 Escoge tu desayuno favorito",
              "💬 Envíanos captura por WhatsApp",
              "💳 Separa con el 50% de adelanto",
              "🚚 Recibe tu sorpresa a domicilio",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg font-semibold text-lg hover:scale-105 transition-all"
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGOS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black text-pink-600 mb-10">
            Métodos de Pago
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-purple-100 rounded-3xl p-10 shadow-xl">
              <h3 className="text-3xl font-black mb-4">💜 Yape</h3>
              <p className="text-2xl font-bold">916 239 831</p>
            </div>

            <div className="bg-blue-100 rounded-3xl p-10 shadow-xl">
              <h3 className="text-3xl font-black mb-4">💙 Plin</h3>
              <p className="text-2xl font-bold">969 658 136</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOS */}
      <section className="py-20 bg-pink-500 text-white px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="bg-white text-pink-500 px-4 py-2 rounded-full font-bold">
            🔥 PROMOCIÓN ACTIVA
          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight">
            Descuentos especiales
            <span className="block">por fechas importantes 🎁</span>
          </h2>

          <p className="mt-6 text-xl text-pink-100">
            Edita fácilmente promociones para San Valentín, Día de la Madre,
            Día del Padre, cumpleaños y fechas especiales.
          </p>

          <a
            href="https://wa.me/51916239831"
            target="_blank"
            className="inline-block mt-8 bg-white text-pink-500 px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all"
          >
            Reservar ahora
          </a>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black text-pink-600">
              Lo que dicen nuestros clientes ❤️
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-pink-50 p-8 rounded-3xl shadow-lg border border-pink-100"
              >
                <div className="text-yellow-400 text-2xl">★★★★★</div>

                <p className="mt-4 text-gray-700 italic leading-relaxed">
                  “{item.text}”
                </p>

                <h4 className="mt-6 font-bold text-pink-600">
                  {item.name}
                </h4>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-gradient-to-r from-pink-100 to-blue-100 rounded-3xl p-10 text-center shadow-xl">
            <h3 className="text-3xl font-black text-pink-600">
              ✍️ Próximamente comentarios en tiempo real
            </h3>
            <p className="mt-4 text-gray-700">
              Tus clientes podrán dejar reseñas y compartir sus experiencias.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-pink-200 to-blue-200 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl font-black leading-tight text-gray-800">
            Haz sonreír a alguien hoy ❤️
          </h2>

          <p className="mt-6 text-xl text-gray-700 leading-relaxed">
            Convierte cualquier mañana en un momento inolvidable con
            Leli & Lalo Desayunos Sorpresa.
          </p>

          <a
            href="https://wa.me/51916239831"
            target="_blank"
            className="inline-block mt-10 bg-pink-500 hover:bg-pink-600 text-white text-xl font-black px-10 py-5 rounded-3xl shadow-2xl transition-all hover:scale-105"
          >
            💬 Hacer pedido ahora
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-3xl font-black text-pink-400">
              Leli & Lalo
            </h3>
            <p className="mt-4 text-gray-300 leading-relaxed">
              Desayunos sorpresa hechos con amor para alegrar momentos
              especiales.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📞 916 239 831</li>
              <li>💬 Pedidos por WhatsApp</li>
              <li>🚚 Delivery a domicilio</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-4">Redes Sociales</h4>
            <div className="flex flex-col gap-3 text-gray-300">
              <a href="https://www.instagram.com/lelilalo.desayunosorpresa" target="_blank">Instagram</a>
              <a href="https://web.facebook.com/profile.php?id=61589048616027" target="_blank">Facebook</a>
              <a href="https://www.tiktok.com/@lelilalo.desayuno" target="_blank">TikTok</a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400">
          © 2026 Leli & Lalo Desayunos Sorpresa — Hecho con amor ❤️
        </div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/51916239831"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50 animate-bounce"
      >
        💬
      </a>
    </div>
  );
}
