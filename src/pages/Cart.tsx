import React from 'react';
import { Link } from 'react-router-dom';


const Cart: React.FC = () => {
  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-secondary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--font-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-secondary': '#89CFF0',
    '--color-background-light': '#f5f8f7',
    '--color-background-dark': '#102217',
    '--font-display': 'Manrope, sans-serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="bg-background-dark font-display text-[#F5F5F5]" style={themeVars}>
      <div className="relative flex min-h-screen w-full flex-col">

        <main className="w-full flex-grow px-4 py-10 sm:px-8 md:px-16">
          <div className="mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl">Your Shopping Bag</h1>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
              <div className="space-y-4 lg:col-span-2">
                <div className="flex items-center gap-4 rounded-lg border border-border-dark bg-background-dark/50 p-4">
                  <div className="flex-shrink-0">
                    <Link to="/product-detail/elysian-diamond-ring">
                      <div
                        className="size-24 rounded-lg bg-cover bg-center bg-no-repeat"
                        data-alt="Close up of an elegant diamond ring on a dark background."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8Bt49f0brzM3KZzRQhxd6cvMBRtZ05VDZtinE0z2o5lHSXwHM5krYKM6iWhyy_n1tPj6ZwdHWk70-65XHjZyGYyr1N3XAdF6Tl5nvGshVQ0yu45csAIHAZIYlQZEwiO_SGsXJxx-chjF3hSsS8pncUMRg1aus9kT0aZcKYVtkUi1HeQeVLnwZgB4JkrZd6Xvytlw-QZsmCbLu49wobCniMDZ8K1xIMz89qp3SSo-okjIpxLl0j7ih02H3b8Vgkqj-Pe22nVFA3cM")',
                        }}
                      ></div>
                    </Link>
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <Link to="/product-detail/elysian-diamond-ring">
                      <p className="text-base font-medium text-white hover:text-primary transition-colors">Elysian Diamond Ring</p>
                    </Link>
                    <p className="text-sm text-white/70">18K Gold, 0.5ct Diamond</p>
                    <p className="text-sm font-semibold text-secondary">$2,450.00</p>
                  </div>
                  <div className="flex flex-col items-end justify-between self-stretch">
                    <div className="flex items-center gap-2 text-white">
                      <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">-</button>
                      <span className="w-6 text-center text-base font-medium">1</span>
                      <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">+</button>
                    </div>
                    <button className="text-sm text-white/50 underline-offset-2 hover:text-white hover:underline">Remove</button>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-lg border border-border-dark bg-background-dark/50 p-4">
                  <div className="flex-shrink-0">
                    <Link to="/product-detail/azure-sapphire-necklace">
                      <div
                        className="size-24 rounded-lg bg-cover bg-center bg-no-repeat"
                        data-alt="A delicate sapphire necklace resting on a neutral textured surface."
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuRypXccJ7HYBlCiR6Pp5oghqQDIv-m42aN44F5OhtcdMwMo5mKcxHlt9u7MrLEa7Hh5ejjCyvIQhtiSEXsMJWd7dzkQUB2mecg6TIQmT75A5geKjwCisrJB9vdYv89-2_ak4yaQXZm-Q4A8BAWjBHOBkaEs7i8tfZQS9QHdVeywpPDdbwTcZj2tBcqhOztGsMKm9S3ebZ2y9AAw1UaifwONCHji7fEJ0weagevOTO0Ttx8Ujmzh9HR0FtdLX4F-T6EQKHy7Gejeg")',
                        }}
                      ></div>
                    </Link>
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <Link to="/product-detail/azure-sapphire-necklace">
                      <p className="text-base font-medium text-white hover:text-primary transition-colors">Azure Sapphire Necklace</p>
                    </Link>
                    <p className="text-sm text-white/70">14K White Gold, Sapphire</p>
                    <p className="text-sm font-semibold text-secondary">$1,800.00</p>
                  </div>
                  <div className="flex flex-col items-end justify-between self-stretch">
                    <div className="flex items-center gap-2 text-white">
                      <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">-</button>
                      <span className="w-6 text-center text-base font-medium">1</span>
                      <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">+</button>
                    </div>
                    <button className="text-sm text-white/50 underline-offset-2 hover:text-white hover:underline">Remove</button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-28 rounded-xl border border-border-dark bg-background-dark/50 p-6">
                  <h3 className="mb-4 text-xl font-bold text-white">Order Summary</h3>
                  <div className="space-y-2 border-b border-border-dark pb-4">
                    <div className="flex justify-between gap-x-6">
                      <p className="text-sm text-white/70">Subtotal</p>
                      <p className="text-sm font-medium text-white">$4,250.00</p>
                    </div>
                    <div className="flex justify-between gap-x-6">
                      <p className="text-sm text-white/70">Estimated Shipping</p>
                      <p className="text-sm text-white">Calculated at next step</p>
                    </div>
                  </div>
                  <div className="flex justify-between gap-x-6 py-4 font-bold">
                    <p className="text-base text-white">Total</p>
                    <p className="text-base text-white">$4,250.00</p>
                  </div>
                    <div className="mb-6 mt-2">
                      <label className="mb-2 block text-sm font-medium text-white/70" htmlFor="promo-code">Promo Code</label>
                      <div className="flex gap-2">
                      <input className="block w-full rounded-lg border-white/20 bg-background-dark text-sm text-white placeholder-white/40 focus:border-primary focus:ring-primary" id="promo-code" placeholder="Enter code" type="text" />
                      <button className="flex-shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-background-dark transition-opacity hover:opacity-90">Apply</button>
                      </div>
                    </div>
                  <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-base font-bold text-background-dark transition-opacity hover:opacity-90">
                    <span className="material-symbols-outlined text-lg" style={iconStyle}>lock</span>
                    <span>Proceed to Checkout</span>
                  </button>
                  <div className="mt-6">
                    <p className="mb-3 text-center text-xs text-white/50">OR CHECKOUT WITH</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center rounded-lg bg-[#5568f3] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">PayPal</button>
                      <button className="flex items-center justify-center rounded-lg bg-white py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90">Apple Pay</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default Cart;
