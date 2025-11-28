import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark text-text-light">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <Link to="/" className="mt-4 inline-block text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image, product.image, product.image, product.image];

  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--color-text-light': string
    '--color-border-dark': string
    '--color-accent-blue': string
    '--font-display': string
    '--font-serif-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-background-light': '#102217',
    '--color-background-dark': '#102217',
    '--color-text-light': '#EAEAEA',
    '--color-border-dark': '#28392f',
    '--color-accent-blue': '#4A90E2',
    '--font-display': 'Manrope, sans-serif',
    '--font-serif-display': 'Playfair Display, serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light" style={themeVars}>
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">

          <main className="flex flex-1 justify-center py-5 px-4 sm:px-8">
            <div className="layout-content-container flex flex-col w-full">
              <div className="flex flex-wrap gap-2 p-4">
                <Link className="text-gray-400 text-sm font-medium leading-normal hover:text-primary transition-colors" to="/">Home</Link>
                <span className="text-gray-500 text-sm font-medium leading-normal">/</span>
                <a className="text-gray-400 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">{product.category || 'Collection'}</a>
                <span className="text-gray-500 text-sm font-medium leading-normal">/</span>
                <span className="text-text-light text-sm font-medium leading-normal">{product.name}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
                <div className="flex flex-col gap-4">
                  <div
                    className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-lg aspect-square"
                    data-alt={`Main view of ${product.name}`}
                    style={{
                      backgroundImage: `url("${product.image}")`,
                    }}
                  ></div>
                  <div className="grid grid-cols-4 gap-4">
                    {galleryImages.slice(0, 4).map((img, index) => (
                      <div
                        key={index}
                        className={`w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg cursor-pointer ${index === 0 ? 'border-2 border-primary' : 'opacity-70 hover:opacity-100 transition-opacity'}`}
                        data-alt={`View ${index + 1} of ${product.name}`}
                        style={{
                          backgroundImage: `url("${img}")`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col pt-4">
                  <h1 className="text-text-light font-serif-display text-4xl lg:text-5xl font-bold leading-tight">{product.name}</h1>
                  <p className="text-gray-400 mt-4 text-base max-w-prose">{product.description}</p>
                  <p className="text-primary text-3xl font-bold mt-6 tracking-wide">{product.price}</p>

                  <div className="mt-8 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="metal-type">Metal Type</label>
                        <select className="w-full bg-background-dark/40 border border-border-dark text-text-light rounded-lg h-12 px-4 focus:ring-primary focus:border-primary transition" id="metal-type">
                          <option>18k Yellow Gold</option>
                          <option>18k White Gold</option>
                          <option>Platinum</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="ring-size">Ring Size</label>
                        <select className="w-full bg-background-dark/40 border border-border-dark text-text-light rounded-lg h-12 px-4 focus:ring-primary focus:border-primary transition" id="ring-size">
                          <option>5</option>
                          <option>6</option>
                          <option>7</option>
                          <option>8</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 flex items-center justify-center rounded-lg h-12 bg-primary text-black text-base font-bold tracking-wide hover:bg-opacity-90 transition-all">Add to Cart</button>
                    <button className="flex items-center justify-center rounded-lg h-12 w-12 border-2 border-primary text-primary hover:bg-primary hover:text-background-dark transition-colors">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>favorite</span>
                    </button>
                  </div>

                  <div className="mt-12 border-t border-border-dark">
                    <details className="group py-4 border-b border-border-dark" open>
                      <summary className="flex justify-between items-center cursor-pointer list-none">
                        <span className="text-lg font-bold text-text-light">Product Details</span>
                        <span className="text-text-light transform transition-transform duration-300 group-open:rotate-180">
                          <span className="material-symbols-outlined" style={iconStyle}>expand_more</span>
                        </span>
                      </summary>
                      <div className="text-gray-400 mt-3 text-sm leading-relaxed">
                        Crafted with precision and passion, this piece is a testament to our commitment to quality. The central emerald is ethically sourced and hand-selected for its exceptional color and clarity.
                      </div>
                    </details>

                    <details className="group py-4 border-b border-border-dark">
                      <summary className="flex justify-between items-center cursor-pointer list-none">
                        <span className="text-lg font-bold text-text-light">Specifications</span>
                        <span className="text-text-light transform transition-transform duration-300 group-open:rotate-180">
                          <span className="material-symbols-outlined" style={iconStyle}>expand_more</span>
                        </span>
                      </summary>
                      <ul className="text-gray-400 mt-3 text-sm leading-relaxed list-disc pl-5 space-y-1">
                        <li>Gemstone: Natural Emerald</li>
                        <li>Carat Weight: 1.50 ct</li>
                        <li>Metal Purity: 18k Solid Gold</li>
                        <li>Dimensions: 8mm x 6mm stone</li>
                      </ul>
                    </details>

                    <details className="group py-4 border-b border-border-dark">
                      <summary className="flex justify-between items-center cursor-pointer list-none">
                        <span className="text-lg font-bold text-text-light">Shipping &amp; Returns</span>
                        <span className="text-text-light transform transition-transform duration-300 group-open:rotate-180">
                          <span className="material-symbols-outlined" style={iconStyle}>expand_more</span>
                        </span>
                      </summary>
                      <p className="text-gray-400 mt-3 text-sm leading-relaxed">Enjoy complimentary insured shipping on all orders. We offer a 30-day return policy for a full refund or exchange. Custom pieces are final sale.</p>
                    </details>
                  </div>
                </div>
              </div>

              <div className="mt-24">
                <h2 className="text-text-light text-3xl font-bold font-serif-display text-center">You Might Also Like</h2>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Link to="/product-detail/sapphire-droplet-earrings" className="flex flex-col group">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden"
                      data-alt="The Sapphire Droplet Earrings"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDsJE9OrBi6IyzuRKTv8uyL43dpR583SB-5tcuzhUDBtvW18GjqcBb3mR6OYKEz87uJQvJ257QbcaC2r8vZMzd9hBp6yFcfvr8WEFgouxYAu__VfIZ8rX2AS2R0fPEGnj09pBnlGSJjO8uGhCGcD-eHGfwxoghdwvg4FfztUxBtxzk4JcvKITBuAbj1mU-qznrkdXMkv8U7mQCUdUqmh74YMOt4mY4dRCptsU3yPo-qQa-XcBciF8BGP5Qqc0oCFyr3ss7a8zoBGqQ")',
                      }}
                    ></div>
                    <div className="pt-4">
                      <h3 className="text-text-light font-bold text-lg group-hover:text-primary transition-colors">Sapphire Droplet Earrings</h3>
                      <p className="text-gray-400 text-sm mt-1">18k White Gold</p>
                      <p className="text-text-light font-bold mt-2">$2,800.00</p>
                    </div>
                  </Link>
                  <Link to="/product-detail/diamond-eternity-band" className="flex flex-col group">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden"
                      data-alt="The Diamond Eternity Band"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAo64FApn6Azsz9qCaMItz0g4C0ZT_1e0uON9_ysgiJByQC1Kz64bMSDsCA_LpZYgrpN-KkY6vRtBtyhrl58STn_3rx7fHv5ndK9T-kKLnCjVRvSR0vEV-PjKgQEzeaQ_IFSding1Ih0y41_AZzKOptz54pyt6Q3jELpdmkpe6riPDN308dRGPna-7JdNwtxFsCrnKuWxfgc1tw6ds4sA-1fFvjgIF_XcDKLIuIlan9pnu3GvYDmD0x0tqo8Psgr76BVAYvsqScivg")',
                      }}
                    ></div>
                    <div className="pt-4">
                      <h3 className="text-text-light font-bold text-lg group-hover:text-primary transition-colors">Diamond Eternity Band</h3>
                      <p className="text-gray-400 text-sm mt-1">Platinum</p>
                      <p className="text-text-light font-bold mt-2">$4,500.00</p>
                    </div>
                  </Link>
                  <Link to="/product-detail/ruby-solitaire-pendant" className="flex flex-col group">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden"
                      data-alt="The Ruby Solitaire Pendant"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBRKWkl1nuRn6LZAHwGQ46tsz_syydQYFsq3tIUYvlZLrYZfd9Z5ZepQI1WSW0qN0PIsxZp5ViSmSHkID6h7iDhPwIX4Pv8WXgOojFqVJTiUsghgYQLF_SoU7vZ2hUZKmHe0aFHkYt7Eo5K7AKM4PmoqetVrq-Sj6ZkLIGx9mI7YtRqSWSeXwQIaHVqlVJ5H9mdNWe7DLmpTVcfkYYNvd5POz5Ao45-1SmKhyiBVGSjt8KhbALV-ergl-bu9juS5ijRkkt0DQzQUDA")',
                      }}
                    ></div>
                    <div className="pt-4">
                      <h3 className="text-text-light font-bold text-lg group-hover:text-primary transition-colors">Ruby Solitaire Pendant</h3>
                      <p className="text-gray-400 text-sm mt-1">18k Yellow Gold</p>
                      <p className="text-text-light font-bold mt-2">$2,100.00</p>
                    </div>
                  </Link>
                  <Link to="/product-detail/aquamarine-halo-bracelet" className="flex flex-col group">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden"
                      data-alt="The Aquamarine Halo Bracelet"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiLFSaB4CSvaSM-OfUzEjvojSY5iregytSUxKHNaCvzjSoy7pNtBFoGLwiw-JZolNF6lYu-DOEpM3V4uT_FyX9X-OW21Ji4g_c-E94KbJFuEEQQm8NRD7MICZZt3VXMjlIDetrWXZpSCwRG0qSB8WoMv68q9E3NlQCZxMKnM0Pt4MYvhnhF1lMfJ9vkoQdTKCJmn18itWgCGApzWTlQLyBY4hGIiCzurLqlLA0Frq9ivXPFrVKPovZWLaAxzmTBndjLhPXZqhGY_U")',
                      }}
                    ></div>
                    <div className="pt-4">
                      <h3 className="text-text-light font-bold text-lg group-hover:text-primary transition-colors">Aquamarine Halo Bracelet</h3>
                      <p className="text-gray-400 text-sm mt-1">Sterling Silver</p>
                      <p className="text-text-light font-bold mt-2">$1,950.00</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
