import React from 'react';
import { Link } from 'react-router-dom';

const HotSellers: React.FC = () => {
  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--font-display': string
    '--font-serif': string
  } = {
    '--color-primary': '#25f47b',
    '--font-display': 'Manrope, sans-serif',
    '--font-serif': '"Playfair Display", serif',
  };

  return (
    <div className="font-display" style={themeVars}>
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">


          <main className="flex flex-col items-center">
            <div className="w-full px-4 py-8 sm:px-8 sm:py-12 md:px-10 md:py-16">
              <div className="@container mb-16">
                <div className="@[480px]:p-4">
                  <div
                    className="flex min-h-[60vh] md:min-h-[70vh] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
                    data-alt="Close-up of a delicate diamond necklace on a dark, textured background."
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(18, 18, 18, 0.5) 0%, rgba(18, 18, 18, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuB4_1EsUNe5BlSMvTV1RZwMUBem6BnBbrixhpuzmJtegEdVkt4nEyCxLEcwtjugOhk0iHBRVx7fZEekgwcJr48VVHWsZ3EsorTJC-DGorjLZXNbq_sVZjGTaSafzmDwmdEshmCdodmWSsQJRaYRBySoZWAA7a0XpzOvTB3AFfNNZ_6SLbOhFmvEq4mcF6gOIwkDMu0EJ_LDXB9dxB3HPjsA62KOKtgC4aV_EifFgZv3ohYQ9oZ72RvURs1MMwiUML_ovcKuHNpnoPs")',
                    }}
                  >
                    <div className="flex flex-col gap-4 max-w-3xl">
                      <h1 className="text-white text-4xl font-serif font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        Adored by You: Our Most Celebrated Designs
                      </h1>
                      <h2 className="text-white/90 text-base font-normal leading-normal sm:text-lg">
                        Discover the exquisite pieces cherished by our customers for their unparalleled craftsmanship and timeless beauty.
                      </h2>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                      <span className="truncate">Explore Collections</span>
                    </button>
                  </div>
                </div>
              </div>

              <h2 className="text-white text-3xl font-serif font-bold leading-tight px-4 pb-4 pt-5 mb-4 text-center">Featured Jewelry</h2>

              <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-4">
                <div className="flex items-stretch p-4 gap-6">
                  <Link to="/product-detail/lumina-solitaire-ring" className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 border border-border-dark shadow-lg min-w-72 transition-transform hover:-translate-y-1">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl flex flex-col"
                      data-alt="A solitaire diamond engagement ring with a platinum band, shown against a soft grey background."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_dtm_Za4TY5S3pXs_L_4lJW4Wm7jM9YklvL91IM4jVxhvf4dWFJjWlu-KOV-kMOBD7rsRhehcx8e083PxCNL6pei_B3PC-IH6kAIc069zwcbBvBGJiIyEOQak9FJEXcL6JWch78ab2SjJDdRdCeorG--F-Pyj_VAk-dD2bB8k5in5y25ECm3B4JXmIV8Lioncr6ZFh4CRC0ElwJeljpt003nwKhnRketlLBsP3klxXRwPISYubPKK0GCRarkCqx_QBbFlbr62oLk")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-5 pt-0 gap-4">
                      <div>
                        <p className="text-white text-lg font-serif leading-normal mb-1">The Lumina Solitaire Ring</p>
                        <p className="text-white/70 text-base font-normal leading-normal">$4,500</p>
                        <div className="flex items-center gap-1 text-primary mt-2">
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </Link>

                  <Link to="/product-detail/eternal-tennis-bracelet" className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 border border-border-dark shadow-lg min-w-72 transition-transform hover:-translate-y-1">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl flex flex-col"
                      data-alt="An elegant tennis bracelet with a continuous line of diamonds, displayed on a black velvet cushion."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCiyDTmtFrdxhLXTC0r12wO7uX45j4_vUvnDPGwf7w9AFIZuolj9TsXtA3g9A8fWGIz2f_niNzUFEqL_qkyVRvYAtsoUT_hbaiivDLVbJrc7VWfWpNCqhwRluUvTssqfT-SoDCIswtaAiUjOEufFR8X8KDJrqIurwxV8jIOlBIE-cA7ttt07v75Dg2BR2prbAXL8Gnl2n3yQjm5Yeg7Eb72zNWzrzl0fPrfqzy9LOxp3dagSXpVJDxILTvr0gVcwfC-56B8SzK1FOY")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-5 pt-0 gap-4">
                      <div>
                        <p className="text-white text-lg font-serif leading-normal mb-1">The Eternal Tennis Bracelet</p>
                        <p className="text-white/70 text-base font-normal leading-normal">$3,200</p>
                        <div className="flex items-center gap-1 text-primary mt-2">
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </Link>

                  <Link to="/product-detail/celestial-sapphire-earrings" className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 border border-border-dark shadow-lg min-w-72 transition-transform hover:-translate-y-1">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl flex flex-col"
                      data-alt="A pair of drop earrings featuring deep blue sapphires surrounded by a halo of small diamonds."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDSMYRMRKD5joJXwNZy1sokajyF-_qL7t9aI--BAqXD7-4r5ssuqbuFadUn-Ipe-YSoMdfjEgRcOFL2-Lzw2peiT63Obt2VPj19xYdC0QA9OkY1SmLV-j9mLv14FaY1_Ni7b85Qpkh8fG8yPCNDZbExC5dzLQ7D6VvQP52kwIbPT5qXjYUsSRYjMXo5H5FZJuYv8LLKwgl5J2V1-tBTIbaNu35Gt2I1pAwgjaRtY7mj8mZ2hnTqkjrIJlpS4jWadz_ibI9sctDEeM")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-5 pt-0 gap-4">
                      <div>
                        <p className="text-white text-lg font-serif leading-normal mb-1">Celestial Sapphire Earrings</p>
                        <p className="text-white/70 text-base font-normal leading-normal">$5,800</p>
                        <div className="flex items-center gap-1 text-primary mt-2">
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="w-full bg-background-dark/60 py-16 sm:py-20 md:py-24">
                <div className="w-full mx-auto px-4 sm:px-8 md:px-10">
                  <h2 className="text-white text-3xl font-serif font-bold leading-tight text-center mb-12">Words from Our Wearers</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center text-center p-8 rounded-xl border border-border-dark bg-background-dark/50">
                      <div className="flex items-center gap-1 text-primary mb-4">
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                      <p className="text-white/90 text-xl font-serif italic leading-relaxed mb-6">
                        "The craftsmanship is absolutely breathtaking. My ring feels like a piece of art that I get to wear every single day. I couldn't be happier."
                      </p>
                      <p className="text-white/70 text-sm font-semibold">- Olivia M., New York</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-8 rounded-xl border border-border-dark bg-background-dark/50">
                      <div className="flex items-center gap-1 text-primary mb-4">
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                      <p className="text-white/90 text-xl font-serif italic leading-relaxed mb-6">
                        "I purchased the Eternal Tennis Bracelet as an anniversary gift. The quality is exceptional and the customer service was second to none."
                      </p>
                      <p className="text-white/70 text-sm font-semibold">- James L., London</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-8 rounded-xl border border-border-dark bg-background-dark/50">
                      <div className="flex items-center gap-1 text-primary mb-4">
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                      <p className="text-white/90 text-xl font-serif italic leading-relaxed mb-6">
                        "From the ethically sourced diamonds to the beautiful packaging, every detail is perfect. Aura Jewels has a customer for life."
                      </p>
                      <p className="text-white/70 text-sm font-semibold">- Sofia R., Paris</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full px-4 py-16 sm:px-8 sm:py-20 md:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                  <div className="flex flex-1 gap-4 rounded-lg border border-border-dark bg-background-dark/60 p-5 items-start">
                    <span className="material-symbols-outlined text-primary text-2xl">eco</span>
                    <div className="flex flex-col">
                      <h2 className="text-white text-base font-bold leading-tight">Ethically Sourced</h2>
                      <p className="text-white/70 text-sm leading-normal mt-1">We partner with audited suppliers to ensure responsible sourcing of metals and gemstones.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-lg border border-border-dark bg-background-dark/60 p-5 items-start">
                    <span className="material-symbols-outlined text-primary text-2xl">workspace_premium</span>
                    <div className="flex flex-col">
                      <h2 className="text-white text-base font-bold leading-tight">GIA Certified Diamonds</h2>
                      <p className="text-white/70 text-sm leading-normal mt-1">Every diamond is independently graded by GIA with transparent certification for quality and authenticity.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-lg border border-border-dark bg-background-dark/60 p-5 items-start">
                    <span className="material-symbols-outlined text-primary text-2xl">local_shipping</span>
                    <div className="flex flex-col">
                      <h2 className="text-white text-base font-bold leading-tight">Free Insured Shipping</h2>
                      <p className="text-white/70 text-sm leading-normal mt-1">Complimentary delivery with end-to-end insurance, tracking, and discreet packaging on every order.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>


        </div>
      </div>
    </div>
  );
};

export default HotSellers;
