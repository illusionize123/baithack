import React, { useState } from 'react';
import logo from './assets/logo.png';

export default function App() {
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);

  const products = [
    { id: 'p1', title: 'Bait Protector V1', price: 39.9, img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=60', tag: 'Mais vendido', desc: 'Capa protetora para cartas — toque macio, durabilidade premium.' },
    { id: 'p2', title: 'Bait Sleeve Matte',  price: 29.9, img: 'https://images.unsplash.com/photo-1526178615928-7f1f6e0b9a18?auto=format&fit=crop&w=800&q=60', tag: 'Novo', desc: 'Acabamento fosco, pouca reflexão e ótimo encaixe.' },
    { id: 'p3', title: 'Playmat Royale',     price: 59.9, img: 'https://images.unsplash.com/photo-1586201375753-8d2d6f1d3a8b?auto=format&fit=crop&w=800&q=60', tag: 'Promo', desc: 'Playmat antiderrapante 60x35cm, tecido premium.' },
    { id: 'p4', title: 'Carry Case Clash',    price: 129.0, img: 'https://images.unsplash.com/photo-1542293787938-c9e299b8801c?auto=format&fit=crop&w=800&q=60', tag: 'Oferta', desc: 'Mala de transporte reforçada para decks e acessórios.' },
  ];

  function addToCart(product) {
    setCart((c) => {
      const found = c.find((it) => it.id === product.id);
      if (found) return c.map((it) => it.id === product.id ? { ...it, qty: it.qty + 1 } : it);
      return [...c, { ...product, qty: 1 }];
    });
  }
  function removeFromCart(productId) { setCart((c) => c.filter((it) => it.id !== productId)); }
  function changeQty(productId, qty) { setCart((c) => c.map((it) => it.id === productId ? { ...it, qty } : it)); }
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0).toFixed(2);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4">
              <img src={logo} alt="BaitHack" className="h-10 w-auto" />
              <div className="text-xl font-bold text-blue-800">BaitHack</div>
              <nav className="hidden md:flex gap-4 text-sm text-gray-600">
                <a className="hover:underline" href="#products">Produtos</a>
                <a className="hover:underline" href="#sobre">Sobre</a>
                <a className="hover:underline" href="#contato">Contato</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button
                className="hidden sm:inline-block px-4 py-2 border rounded-md text-sm"
                onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
              >Loja</button>
              <div className="relative">
                <button
                  className="px-3 py-2 border rounded-md text-sm"
                  onClick={() => { const el = document.getElementById('cart-panel'); if (el) el.classList.toggle('hidden'); }}
                >Carrinho ({cart.reduce((s, it) => s + it.qty, 0)})</button>
                <div id="cart-panel" className="hidden absolute right-0 mt-2 w-80 bg-white border rounded-md shadow-lg p-4 z-50">
                  <h3 className="font-semibold">Seu carrinho</h3>
                  <div className="mt-2 space-y-3">
                    {cart.length === 0 && <div className="text-sm text-gray-500">Carrinho vazio</div>}
                    {cart.map((it) => (
                      <div key={it.id} className="flex items-center gap-3">
                        <img src={it.img} alt="" className="w-12 h-12 object-cover rounded" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{it.title}</div>
                          <div className="text-xs text-gray-500">R$ {it.price.toFixed(2)}</div>
                          <div className="mt-1 flex items-center gap-2">
                            <input type="number" min={1} value={it.qty} onChange={(e) => changeQty(it.id, Number(e.target.value))} className="w-16 border rounded px-2 py-1 text-sm" />
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(it.id)} className="text-sm text-red-500">Remover</button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm">Total</div>
                    <div className="font-semibold">R$ {total}</div>
                  </div>
                  <button className="mt-3 w-full py-2 bg-blue-600 text-white rounded-md">Finalizar compra</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">Domine as arenas com estilo</h1>
              <p className="mb-6 text-lg opacity-90">Os melhores acessórios inspirados no mundo de Clash Royale: proteja, transporte e jogue com qualidade BaitHack.</p>
              <div className="flex gap-3">
                <button onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })} className="px-6 py-3 bg-white text-blue-700 rounded-md font-semibold">Ver produtos</button>
                <a href="#contato" className="px-6 py-3 border rounded-md text-white">Fale conosco</a>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img src={logo} alt="BaitHack" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </section>

        <section id="products" className="max-w-7xl mx-auto p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4 -mt-12">
          {products.map((p) => (
            <article key={p.id} className="bg-white rounded-lg shadow p-4">
              <div className="relative">
                <img src={p.img} alt={p.title} className="w-full h-44 object-cover rounded-md" />
                <span className="absolute top-3 left-3 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded">{p.tag}</span>
              </div>
              <h3 className="mt-3 font-semibold text-lg">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-lg font-bold">R$ {p.price.toFixed(2)}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setSelected(p)} className="text-sm px-3 py-2 border rounded">Ver</button>
                  <button onClick={() => addToCart(p)} className="text-sm px-3 py-2 bg-blue-600 text-white rounded">Adicionar</button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section id="sobre" className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-3">Sobre a BaitHack</h2>
              <p className="text-gray-700">Inspirada no universo de Clash Royale, a BaitHack nasceu para oferecer acessórios de alto desempenho e visual épico para quem vive o game. Produtos testados, entrega rápida e suporte dedicado.</p>
            </div>
            <div>
              <img src={logo} alt="about" className="rounded shadow bg-white" />
            </div>
          </div>
        </section>

        <section id="contato" className="bg-white border-t py-12">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-xl font-semibold mb-2">Fale conosco</h3>
            <p className="text-gray-600 mb-4">Dúvidas sobre produtos, prazos ou parcerias? Envie um e-mail ou use nosso formulário.</p>
            <form className="grid md:grid-cols-3 gap-3" onSubmit={(e)=>e.preventDefault()}>
              <input placeholder="Nome" className="p-3 border rounded" />
              <input placeholder="E-mail" className="p-3 border rounded" />
              <input placeholder="Assunto" className="p-3 border rounded" />
              <textarea placeholder="Mensagem" className="md:col-span-3 p-3 border rounded" rows={4}></textarea>
              <button className="md:col-span-3 py-3 bg-blue-600 text-white rounded">Enviar</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="font-bold text-lg">BaitHack</div>
            <div className="text-sm text-gray-400 mt-2">Acessórios inspirados em Clash Royale — qualidade e estilo gamer.</div>
          </div>
          <div className="text-sm text-gray-400">
            © {new Date().getFullYear()} BaitHack. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex gap-6">
              <img src={selected.img} alt="" className="w-48 h-48 object-cover rounded" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold">{selected.title}</h3>
                <p className="text-gray-600 mt-2">{selected.desc}</p>
                <div className="mt-4 text-xl font-semibold">R$ {selected.price.toFixed(2)}</div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => { addToCart(selected); setSelected(null); }} className="px-4 py-2 bg-blue-600 text-white rounded">Adicionar ao carrinho</button>
                  <button onClick={() => setSelected(null)} className="px-4 py-2 border rounded">Fechar</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}