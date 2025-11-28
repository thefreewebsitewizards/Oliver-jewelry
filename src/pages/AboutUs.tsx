import React from 'react';

const AboutUs: React.FC = () => {
  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--color-accent': string
    '--font-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-background-light': '#102217',
    '--color-background-dark': '#102217',
    '--color-accent': '#4D96FF',
    '--font-display': 'Manrope, sans-serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="font-display" style={themeVars}>
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 sm:px-8 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full flex-1">


              {/* HeroSection */}
              <div className="py-10 md:py-20">
                <div className="@container">
                  <div className="@[480px]:p-4">
                    <div
                      className="flex min-h-[60vh] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
                      data-alt="Close-up shot of a woman wearing an elegant diamond necklace, with soft, ambient lighting."
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(18, 18, 18, 0.4) 0%, rgba(18, 18, 18, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDfrcbtTTKx-nQvxKMEbhVv1kScWjIZ8NnIh7bApBmov9nBGD6K2nVtFoUe806Rdgr-G_pcW8lhUsUbQwaxxmjvyyUNNNyUJNkAPLsuYWxECOWTbbcZx9LvTWhRy26wcjToNmMOO501qXbdLoJvQHOGm_EAozySIONhqeX1bNN9su-aRegz0y7anj54tK-tJCBh92gse8xdC3o708Lg-HXOBKs03kNj7bZY6jve_C-xC5E08eLMha9kSzJNmm2qHXbszngZmB9undA")',
                      }}
                    >
                      <div className="flex flex-col gap-4 max-w-2xl">
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                          Mark the Moment with Timeless Brilliance
                        </h1>
                        <h2 className="text-gray-200 text-base font-normal leading-normal @[480px]:text-lg @[480px]:font-normal @[480px]:leading-normal">
                          Discover an unmatched online shopping experience for high-quality fine jewelry, perfect for every special gift.
                        </h2>
                      </div>
                      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-80 transition-colors">
                        <span className="truncate">Explore Collections</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* SectionHeader */}
              <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 md:text-3xl text-center md:text-left">Featured Gifts</h2>

              {/* Carousel */}
              <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex items-stretch p-4 gap-4 w-full">
                  <div className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 min-w-64">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl"
                      data-alt="A delicate gold ring with a single luminous diamond on a dark, textured surface."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDOyVZkXRPA0whkoGvzGQymFrkifDxGdGNE72be2jjgOKBpDj1fhZjCCRy_jowPz_rB4R2PVP3CIGgpYql4uWIH6TeNaJtPluB8X6I4D5wtMHMK25ad7NOh_6ZGDW0KMNBbPMSuj2AxNKvccmiCNTDREM8-yaVQ8a_vn6vRFU8QKoTAkMqTZnaaddkKIYfHjdRRr_9Jx23I2VXiMU5puGuuihRm4ar2gRHZAWAjP8511TwPzGQnL97inOLvC_4Ab6_sARxkVr_h8oo")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                      <div>
                        <p className="text-white text-base font-medium leading-normal">The Lumina Ring</p>
                        <p className="text-gray-400 text-sm font-normal leading-normal">$2,450</p>
                      </div>
                      <button className="flex min-w-[84px] w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 min-w-64">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl"
                      data-alt="An elegant pearl necklace with a silver clasp, draped over a piece of silk."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCiavpzFFXAU3Ko3HCAMCcJ2piWH5S3jbiA_aRp3tRbWYJ76SAtH9IzREP0LAvGqIjdCn5H1lhYJQ05Da0l7nsSSE_Qji_YPk0_ZvZ56QLAc5rYwtsqEIEhe_0AyW-pGyLmpvprxyRsHn_5zuGEEMYylx98H7HRRaBAxAqtc1ffvXO_EcSTI8XPapbqAlJHTo3haveLKs2_71ABTDu_QYdd1d4thcjQBgImGncuFwiT0z0hO0K9L8LeTY2Bf7koBf9aelAcuApl2d4")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                      <div>
                        <p className="text-white text-base font-medium leading-normal">Aria Pearl Necklace</p>
                        <p className="text-gray-400 text-sm font-normal leading-normal">$1,800</p>
                      </div>
                      <button className="flex min-w-[84px] w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 min-w-64">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl"
                      data-alt="A pair of sparkling diamond starlight earrings on a reflective black surface."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCWEDIc2OMCgL7iWnR6nFUDUQjeCI9AizR9_tbbLaEjsoSzX61R44Ig57r-Z9G5nlmmWB-DiDRWLI7186GlVeKd-pS5JkYOs1DIjp7bPKFFOCkzPe5rPlAIhgw9uLdxeAKLg-yC503DOgOcDsJbQISAT65uYU33PBbRYa3PWiA6zkxLFP2mAMvKIi9XOtKXXJZ76oydVfywhqtC8W-OeXueKdkRDnDlF41UqMtYsfENzsBX4VzvH4X883J90jQLLAcZZ7MybNyomeA")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                      <div>
                        <p className="text-white text-base font-medium leading-normal">Starlight Earrings</p>
                        <p className="text-gray-400 text-sm font-normal leading-normal">$3,100</p>
                      </div>
                      <button className="flex min-w-[84px] w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-background-dark/60 min-w-64">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-t-xl"
                      data-alt="A classic silver bracelet with intricate chain links, resting on dark velvet."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDILGfgGhFcZwbEGq-4yaoIta4fzPV28JeC4vrDiQJNW6BDhA_wAREOSDKIT1KIFMIqSm4STJepCikGXIPjoLPlnw7Y3JaDGdam1U1iPZABIpLY5s6WqnufXODJbBuvwd5bvHWQN9IIZe4sYDAVcab-guGYfmPWY0Od3eFS6UgW3LIdGKxsEnL_AUOai-ng3sOZ7wV2yyVEcqi6yjLO5KK7d7OQdP-0H_0wzxJsT-ZpORzDtO6lmlT_WxYEapx3C7uZbA_FyKzevHI")',
                      }}
                    ></div>
                    <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                      <div>
                        <p className="text-white text-base font-medium leading-normal">Orion Bracelet</p>
                        <p className="text-gray-400 text-sm font-normal leading-normal">$1,950</p>
                      </div>
                      <button className="flex min-w-[84px] w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* FeatureSection */}
              <div className="flex flex-col gap-10 px-4 py-10 @container md:py-20">
                <div className="flex flex-col gap-4 items-center text-center">
                  <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                    Our Unwavering Commitment
                  </h1>
                  <p className="text-gray-300 text-base font-normal leading-normal max-w-[720px]">
                    We believe luxury is found in the details. From our ethically sourced materials to our master craftsmanship, every piece is a testament to quality.
                  </p>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-0">
                  <div className="flex flex-1 gap-4 rounded-xl border border-border-dark bg-background-dark/60 p-6 flex-col text-center items-center">
                    <span className="material-symbols-outlined text-primary text-4xl" style={iconStyle}>eco</span>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-white text-lg font-bold leading-tight">Ethical Sourcing</h2>
                      <p className="text-gray-400 text-sm font-normal leading-normal">Every gem and metal is responsibly sourced, ensuring beauty you can feel good about.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-xl border border-border-dark bg-background-dark/60 p-6 flex-col text-center items-center">
                    <span className="material-symbols-outlined text-primary text-4xl" style={iconStyle}>diamond</span>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-white text-lg font-bold leading-tight">Master Craftsmanship</h2>
                      <p className="text-gray-400 text-sm font-normal leading-normal">Our artisans blend timeless techniques with modern precision to create jewelry that lasts.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-xl border border-border-dark bg-background-dark/60 p-6 flex-col text-center items-center">
                    <span className="material-symbols-outlined text-primary text-4xl" style={iconStyle}>verified_user</span>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-white text-lg font-bold leading-tight">Lifetime Warranty</h2>
                      <p className="text-gray-400 text-sm font-normal leading-normal">We stand behind our creations with a comprehensive warranty for your peace of mind.</p>
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
