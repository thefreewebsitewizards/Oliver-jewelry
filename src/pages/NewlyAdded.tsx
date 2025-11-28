import React from 'react';
import { Link } from 'react-router-dom';

const NewlyAdded: React.FC = () => {
  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--font-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-background-light': '#102217',
    '--color-background-dark': '#102217',
    '--font-display': 'Manrope, sans-serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
    fontSize: 20,
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display" style={themeVars}>
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full flex-1 px-4 sm:px-6 lg:px-8">


              <main className="flex flex-col gap-8 mt-8">
                {/* HeaderImage */}
                <div className="w-full">
                  <div
                    className="bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-xl min-h-[450px]"
                    data-alt="A model wearing a stunning emerald necklace, with a soft, elegant lighting."
                    style={{
                      backgroundImage:
                        'linear-gradient(0deg, rgba(16, 34, 23, 0.8) 0%, rgba(16, 34, 23, 0) 50%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuB338yPDl0Lzp7pGsXo6kz2N-Kp-yf4tKAwLDZo0UVesp_a6aVPr3WWFO_mKugiqmd_0smwu6fhXjLV8f57PYfQKt-N5YnQ-TUi2IEkx3HHzKzjGke-UeYnXgs1yK23O4IK7LCSZDVYzsD5Zp_pYvPlkVx0C4-3S_bG7raaF5adrwNM99B4IygvfGilIBmkCqfkfcNebZOqYHm7iOpy7pcwXKdglwD4J72rl-9ddWg-ijiI4EhLymsZiCtV0wLRVx0SYiXGBwBbC2M")',
                    }}
                  >
                    <div className="flex flex-col p-8 gap-4">
                      <h1 className="text-white tracking-tight text-4xl md:text-5xl font-bold max-w-lg">Elegance, Redefined: Discover Our Latest Arrivals.</h1>
                      <button className="flex w-fit min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-background-dark text-base font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity">
                        <span className="truncate">Shop the Collection</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Chips / Filters */}
                <div className="flex flex-wrap gap-3 p-1 overflow-x-auto">
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white/10 hover:bg-white/20 pl-4 pr-3 transition-colors">
                    <p className="text-white text-sm font-medium leading-normal">Category</p>
                    <span className="material-symbols-outlined text-white/70" style={iconStyle}>expand_more</span>
                  </button>
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white/10 hover:bg-white/20 pl-4 pr-3 transition-colors">
                    <p className="text-white text-sm font-medium leading-normal">Price</p>
                    <span className="material-symbols-outlined text-white/70" style={iconStyle}>expand_more</span>
                  </button>
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white/10 hover:bg-white/20 pl-4 pr-3 transition-colors">
                    <p className="text-white text-sm font-medium leading-normal">Gemstone</p>
                    <span className="material-symbols-outlined text-white/70" style={iconStyle}>expand_more</span>
                  </button>
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white/10 hover:bg-white/20 pl-4 pr-3 transition-colors">
                    <p className="text-white text-sm font-medium leading-normal">Sort by: Newest</p>
                    <span className="material-symbols-outlined text-white/70" style={iconStyle}>expand_more</span>
                  </button>
                </div>

                {/* ImageGrid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {/* Card 1 */}
                  <Link to="/product-detail/emerald-solitaire-ring" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A radiant emerald solitaire ring on a dark surface."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCUHROhVxMG_X9IgjBJvX3e7xrkn_YE_0yZw3kVNRPBxue0osm9dIA1fwOU0zFln1P_T8tlg04o3C6eJti9fDIwbiLzik0lSSYZnP0pu-qNeYD8BabYJVgKpRMpQjVZD9oIKSyf_G07y-vxE2lOz6WlFYiW3YJ8kFd3mBwXTKC5DeIRgBowfAXofJtbSZi7c4rbZP44iDyEDG0xN6UZVTtrDIrjDTqNdOl27H8pXkBTTTV7ltE7nPEhr-rsYH2xPMBAIUMXwzaQltg")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Emerald Solitaire Ring</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">18K Gold, Zambian Emerald</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$4,200</p>
                    </div>
                  </Link>
                  {/* Card 2 */}
                  <Link to="/product-detail/sapphire-pendant-necklace" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A delicate sapphire pendant necklace."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAb113t9qPInEJqYB6NweJUju7rCH33CDNfyWf97siVgk7kTBskSFX2iAP6yyI1lD3_KO0L1_RDIOwoL5rN0oPqVr-WDr4hi2DmFrnj2ByTZ__ONrUH8Lmf2jLKWYAOw2YaUSlyRGmCNz3TBWyRlj753yF1ymjUvcEDF0-JrPJ0i2eN3QYoonV_s_ASBAeYgA83pXrPJzl_MRdFlwy3zcmMbGLnsvULSGcv0MQHnbLqYClB4CPgMkSCYTjA_1WbboS_LPBYd155O6E")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Sapphire Pendant Necklace</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">14K White Gold, Ceylon Sapphire</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$3,500</p>
                    </div>
                  </Link>
                  {/* Card 3 */}
                  <Link to="/product-detail/diamond-stud-earrings" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A pair of sparkling diamond stud earrings."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCn2XlqvYGy_wGAz9Nid1Ldrr5UiKkS5b-40T7EIMfpx3oSH7-OPWuOFi1mFrVgAAwA51eNKT27viWGyUTSLQMZN4_DxOhucBRyidi0WQ8mtEWmtLTmeqzv_voshqlcRsPWtNgY7LVwvqIwAtdFS_f2bDKhpeWzwlnPfML7DTekQ6zO9rGqHkU9fks8aVSdOMRwIOC3iMk5YuzC5hyaJK2ivyypuaYjj4_oaCUmN6pnK24F_vaV9pf5qnqMmGMDMNvJDDkef4IiV2E")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Diamond Stud Earrings</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">Platinum, 2.0ct Diamonds</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$7,800</p>
                    </div>
                  </Link>
                  {/* Card 4 */}
                  <Link to="/product-detail/gold-bangle-bracelet" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A luxurious gold bangle bracelet."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCir7nVMOqyEZEWns1yjVJl-E85_ve4aC9RxlqJIVWQdXcJblVW2mzSV5GjvTX4bGgq9_TzJCh8oxKBbMZFvySBcQ_ucxZabtdy4lp56yb5D4FOVni_MJ95U7dvORRmQgUCaeB6qYruLmzetcv385cwORASVI_fBpJeudsbNEjerFfdbaPFgMMGYrs0LTkCHlFiNmQQ5_0O56HRM84vICK4bzWipyaP0AbrSwBBezyLQ2p86ua9F3z3qPOpbv4sIrSligXpXxaZXjI")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Gold Bangle Bracelet</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">24K Gold</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$2,900</p>
                    </div>
                  </Link>
                  {/* Card 5 */}
                  <Link to="/product-detail/aquamarine-drop-earrings" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="Elegant aquamarine drop earrings."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBQCTKGwiPkVZyJdCLOLIjsR4MsB9JMmitF1k9Tej0fyBY4s5glS-8Yl3Y0o3tGsALOWzJETEL56QQIv2Z7qxHPp-uBgz2ND5womm2WrEw6K9u_AyZUauDgeaqsoiy6LTjYNamEQGbrvOmmCHw4JeMmruPl4Zd_tCFuqgFS1dGoglYw3XQRUdLVaj6JEoMx6wLYnSYxZuvlQz6W5F0YtuMxlAtU1zT9HSq5p36xd2FfjWtcor51DjPglSiCN4k1jk0Bihsm-IF66ls")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Aquamarine Drop Earrings</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">Sterling Silver, Brazilian Aquamarine</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$1,850</p>
                    </div>
                  </Link>
                  {/* Card 6 */}
                  <Link to="/product-detail/rose-gold-locket" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A vintage-style rose gold locket."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDy3WLCBNd7s0RsWw1yJUVk5uFwOp5kyZGaoRz2-A0NFQ7PPOB7mWfDHyxtt69pYxP4b2_QjgLxv7exYetC0T2ebQ7rtbOSU7wSRkL2IU1nWiPAfR9-UH54WmrRxc_dTSIgGF1cFlgnVU9hFBCBGa7BccWxk_VBVbh3aRjfcMkfqHjRAmJU86mnVOhUohIKWj-R-VzmCgezaRgLPhumkCBmvzb06den74eYkFXB5j1Yw73FcFYpr1tGp38RYOL6g-29Np4gPDDv5lg")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Rose Gold Locket</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">18K Rose Gold</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$2,100</p>
                    </div>
                  </Link>
                  {/* Card 7 */}
                  <Link to="/product-detail/pearl-strand-necklace" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="A classic pearl strand necklace."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDG8RojCp0gxWfT8UqCp4XtemofoTxcju4p1LX1Bpd6HXRZyUGARyZIJTfd65cIaS2MmVQ7ltr7-l5dyiEsy5CcAdUE8_ysOwxjSOfHZBU01YjNAKFAN-7gu1xBMWB7R3-KOm1b_Sdnq2_EC9i8_NY1VHIGz8qsYc6f4kx-B2L6AbKD6IJGai1CoOvxhQ3TZA-LVkRXFZNMzSU1giOBzwBGn-lO_pVuSvI7fQ5qy32SraiL8tHIRQljEV-ynvO5DdvYucyWPPh4Geo")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Pearl Strand Necklace</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">Akoya Pearls</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$5,500</p>
                    </div>
                  </Link>
                  {/* Card 8 */}
                  <Link to="/product-detail/opal-cocktail-ring" className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        data-alt="An iridescent opal cocktail ring."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBh_LeWaxYfgzFPAQ99D0mHIp1aDJblyFBjjqx-yIcjUZ4pejptAe3A6glljWAnyQ-3NRRTrP4us6-PlYuXQWB2e-gHCPsNHi4CT-AbEc4C-csLhH0bRxlGP3Hupmy6AOb2VzEb-zVSp-_PnQnFycWiLo1BSRIyJnzt3sOXyVC5-KuNj9wgW6Gqg4-GfBNRJTlR9P5DolTElhLqXN4XF4twY4tuh3JugoRoht2jq3ieoet3A3FWIp8cwu9I_2JDfs2lS23bSawJbI0")',
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium leading-normal">Opal Cocktail Ring</p>
                      <p className="text-white/60 text-sm font-normal leading-normal">14K Gold, Australian Opal</p>
                      <p className="text-white/80 text-sm font-medium leading-normal mt-1">$3,750</p>
                    </div>
                  </Link>
                </div>

                {/* Load More Button */}
                <div className="flex px-4 py-8 justify-center">
                  <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent border border-white/20 text-white/80 hover:bg-white/10 hover:text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
                    <span className="truncate">Load More</span>
                  </button>
                </div>
              </main>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewlyAdded;
