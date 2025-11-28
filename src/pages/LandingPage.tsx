import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-body text-[#EAEAEA]">

      <main className="flex w-full grow flex-col items-center">
        <div className="flex w-full flex-col px-4 py-8 sm:py-12 md:py-16">
          {/* HeroSection */}
          <section className="w-full @container">
            <div className="@[480px]:p-4">
              <div className="group relative flex min-h-[60vh] flex-col items-center justify-center gap-6 overflow-hidden bg-cover bg-center bg-no-repeat p-4 @[480px]:gap-8 @[480px]:rounded-xl" data-alt="A close-up shot of a delicate diamond necklace on a dark, textured surface, catching the light." style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDluY2_gujj24OBAkwMq642BRYgLtDCuxQhYaJ0AEuC2A7FEe2PTUfd8wZn13lkaBAFvo2ygfHIxxHJaVxEws4zWkVxHBfhsXzIOrs0MQkCKhWAoHQE_oLzpuDj7Q_873qZ7MLbfs6Bmt3j0eA61GVaWP-qLoGPDmhUJnRbfUVWC6DBnX835t3Rk32xE1sUkeLFeOSIGqlZ0vGhN32vdQwMoBNuMk6Hg7JgqH23sRQsdqSlJJitXXPgYwTnGgJFZz4IcM1A1vUUuxI")' }}>
                <div className="absolute inset-0 z-0 bg-black/30 transition-colors group-hover:bg-black/10"></div>
                <div className="z-10 flex flex-col items-center gap-2 text-center">
                  <h2 className="font-display text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">Elegance Forged in Time</h2>
                  <p className="max-w-xl text-base font-normal leading-normal text-white/90 sm:text-lg">Experience unparalleled craftsmanship and timeless luxury in every piece we create.</p>
                </div>
                <button className="z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-5 py-3 text-base font-bold leading-normal tracking-[0.015em] text-background-dark transition-transform hover:scale-105">
                  <span className="truncate">Explore the Collection</span>
                </button>
              </div>
            </div>
          </section>
          {/* Featured Collections Grid */}
          <section className="mt-16 w-full px-4 sm:mt-24">
            <h3 className="font-display text-[28px] font-bold leading-tight tracking-tight text-white sm:text-3xl">Signature Selections</h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A sparkling diamond engagement ring in a velvet box." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU3glCa3uZcCeDuIAiff3ZSMnB2ejL3n8SQdg23d3sv_2ez0sPYTKkEMGn7uCqJDNEhZwOveJeFZWnCmbAF-EooKjj98hsonJNr76_aJI0gwpcO4ugsksxW4ed7fMhOPBL5LBb5b4NAGUEu3HyRQVi91MVoc51WEyewbK_jiaqMA1bXB0I8lQdnryUB9aWk6QiZ80YNWljsJrC2Xt1xfwNJN9uBTRoYyBbJ8yRCa4fQw3uvQo3O-FHIf65TAysLsEwovTjFwYk-qg" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                  <p className="text-lg font-bold leading-tight text-white">Engagement & Bridal</p>
                  <a className="mt-2 text-sm font-semibold text-secondary opacity-0 transition-opacity group-hover:opacity-100" href="#">View Collection →</a>
                </div>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A close-up of an elegant emerald cut gemstone necklace." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMFPMEdspkd-3zbO8bHuqb8QYycuxI4H5MivxHcmGsvTGuHAv8vrAisBumAWAUTv4-nsL60b5RPgYlPoWJ9OBWENm5p_9uMG4YG05MZPBwEXXSe4ODZ8olslqV-GxOcGEH0jFjSgMtXAt95unbLENdeTDo5D9b8vX9oxYro5X6a9ystoh0eeQDdNOi5p9j1U0CmsbxUTBK_XKK6x_KdqPSwHLsxdqpqKdxL5vZ8ul2Wgkk1mUlWQj8GXfN_Cp6lPaGBl9XmMg1oeo" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                  <p className="text-lg font-bold leading-tight text-white">The Emerald Cut</p>
                  <a className="mt-2 text-sm font-semibold text-secondary opacity-0 transition-opacity group-hover:opacity-100" href="#">View Collection →</a>
                </div>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A model wearing simple, elegant gold earrings and a thin chain necklace." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYUuxW14iFy70pYnX0JbyeYc6UJIVi66ZMiNMeGMiFU7gAsJS72e2IJanmuil5fhyNJ2MKJFtNey2jCtZ5saJ1kj9NOB5-kUGt9aLWvjTB2PnufHpFYMOdE7dqLpY_vEVtPsvF9rgZ6z6I421t8cQqft0073zpmOTmPFRs8tC3_MxUhmjhlSWt6VMI0W81RSJUo_RMQrhmt_vo_bL-WTMlx9znQ3-MDsS9-fL-aZhXInvx8V-OXMcBTuZl6Wx6aPgBmT2ioeWyAXA" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                  <p className="text-lg font-bold leading-tight text-white">Everyday Essentials</p>
                  <a className="mt-2 text-sm font-semibold text-secondary opacity-0 transition-opacity group-hover:opacity-100" href="#">View Collection →</a>
                </div>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A stylish man wearing a silver chain and a signet ring." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUUz9mhBHC--U9-YmAR5IozQxYZHgfXZ7Wb44GyPLNoX8x0Ck_xZYzmTN6mZ7B5pA2j-Q-FAst4gz98BAN4rK6RWOvJzx-0qzmDQxLuUmZS8P8RZFriWeNKeGVM04q0REx9zZjYIUnRpmR1istUyH9Ebh3nHPWfxbGBEZTrhjTuITue4jPRapU5P6OHNnsyyhlWAfjwssNDiyZBrOaLP8OcZ1ATFCaAhZoVmSQ9l-Cqt_YN9RtKVMf0tpPz2JqyjMY5A6lLkuUlCo" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                  <p className="text-lg font-bold leading-tight text-white">Men's Collection</p>
                  <a className="mt-2 text-sm font-semibold text-secondary opacity-0 transition-opacity group-hover:opacity-100" href="#">View Collection →</a>
                </div>
              </div>
            </div>
          </section>
          {/* Product Carousel */}
          <section className="mt-16 w-full sm:mt-24">
            <h3 className="px-4 font-display text-[28px] font-bold leading-tight tracking-tight text-white sm:text-3xl">Our Most Coveted</h3>
            <div className="mt-6 flex gap-4 overflow-x-auto pb-4 pl-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {/* Product Card 1 */}
              <div className="w-64 flex-shrink-0">
                <Link className="group block" to="/product-detail/sapphire-solitaire-pendant">
                  <div className="relative overflow-hidden rounded-lg bg-background-dark/50">
                    <img className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A radiant gold pendant necklace with a small sapphire." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8CvAqECjVybllp_DuttZHsn8oU896q-ONO-AqxKL4KKNuajZymeCNhALlQXFE_-HGm_oWBX4qrguGCfYaRt3utx06iRUM-anIxSKjgMVN1vuSa9aKvqCwiF4fOp2EgyEwnWbn512zhuniUe9F5KCNY9Q6Ds38K8HLQrqWbopp1kRPIvB4RIJQBVCiia6SG2PnNA3HMvIYindpI-XPRIfX0FzNkr3v8-K2TsnLT3oL-VdC8cceXhaVfM9T2hKOpl8j30omXaK1YVk" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-semibold text-white">Sapphire Solitaire Pendant</p>
                    <p className="mt-1 text-sm text-white/70">$1,250</p>
                  </div>
                </Link>
              </div>
              {/* Product Card 2 */}
              <div className="w-64 flex-shrink-0">
                <Link className="group block" to="/product-detail/astra-pearl-earrings">
                  <div className="relative overflow-hidden rounded-lg bg-background-dark/50">
                    <img className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A pair of delicate pearl drop earrings." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw5ptv-Zd0FyRIOPbvThse8cbr4qor6A-0McMfQhZuv-29c1z89OtzESwvl0E13o289rNbVOZ7xP1KdtXz1R2uFDAo-PAxHir2FTUBHX8c863fNQRdQL_U3lQDJY64nT7N0teIHQ_WyN14cXxUD3IUAtb_elIK-pAc86jon9bNmHEqNVKE6gkZc_2r3p83gLRXNSGuQGHzCj44haQOAzJBbSf4vr18ULen3dxKX8SWZosl5Wthh9m8dT-vOEq5zIOMhINoFFtaRIk" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-semibold text-white">Astra Pearl Earrings</p>
                    <p className="mt-1 text-sm text-white/70">$890</p>
                  </div>
                </Link>
              </div>
              {/* Product Card 3 */}
              <div className="w-64 flex-shrink-0">
                <Link className="group block" to="/product-detail/orion-platinum-band">
                  <div className="relative overflow-hidden rounded-lg bg-background-dark/50">
                    <img className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A minimalist platinum band ring on a dark background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHwKMYw7G6KmZeIjXkhInIn-5FsGNIDGsS2UHplBZirhWLMJMReFgvKBawG9CbCqHhc7io5ABGIUUQrBiLehkDpzMybRfeTregcx0VvvpGXnAZiv7uRtEgflHw_JWvVXberRwp63kn7b8AK0gyu2cT37Fegh1iKGKZABXauide7UcOr4b8vkSLX2-SkUvvzLnJxbUBtX1ijiEhgfzn7KhMnMx4M6bUxXbeR6_3P8d1s8FNIA4ymxP0HS3OhFokm7veHkIkDrioQ_8" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-semibold text-white">Orion Platinum Band</p>
                    <p className="mt-1 text-sm text-white/70">$1,500</p>
                  </div>
                </Link>
              </div>
              {/* Product Card 4 */}
              <div className="w-64 flex-shrink-0">
                <Link className="group block" to="/product-detail/helios-link-bracelet">
                  <div className="relative overflow-hidden rounded-lg bg-background-dark/50">
                    <img className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="An intricate silver bracelet with interlocking links." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUCYMquUcvR_YkM6GP2OE31vPZjJvpbhBHtgflJifj15CHdHXNJdsoANMNQRKk-mzdFv6GiNWw5PzHYRWotrS-Ye13k9IDwqNz5pb8f30wvHk0auDKHOxBnsfLotQR-9vehwyGy3QIsRxmSrZo-qBDmSRGWCi6TwFec9JpEbCuvUsd2-WuyBnwX6FC5sc2Ywo8JKF5bHlATbDmpAaGuoY8cDHTWwUWZ6F2sK54AMeAEydvYh7utew6vYRPjd8rsmybxQxQmouhSu0" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-semibold text-white">Helios Link Bracelet</p>
                    <p className="mt-1 text-sm text-white/70">$980</p>
                  </div>
                </Link>
              </div>
              {/* Product Card 5 */}
              <div className="w-64 flex-shrink-0 pr-4">
                <Link className="group block" to="/product-detail/ruby-cluster-ring">
                  <div className="relative overflow-hidden rounded-lg bg-white/5">
                    <img className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" data-alt="A ruby and diamond clustered ring." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3_ndAJ_sXmPJbJo1hu7W0qve3Q7myESV1EiVWdLQuSruw5zBLaKzbWhlWbluyuEQ-6xNT1wPYxiPRLhQU8sIL55E1qcV_kEKOEQnu49W-8oI7QMtD2TNa2IdLG339uBfzj5il2XWCEXzV5_GDH0vUeWScwIhPQr9VPd03_FsZRICpLT8ir_fNhlPm2GMcaZOsvzY1G15xc6PUn4NsWD3-Nrk8t2bDuUx8XgD3_9lxsYJfu6F_5EkjNHECzvTLkuQjLnfhzJ8s84o" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-semibold text-white">Ruby Cluster Ring</p>
                    <p className="mt-1 text-sm text-white/70">$2,400</p>
                  </div>
                </Link>
              </div>
            </div>
          </section>
          {/* Brand Story Snippet */}
          <section className="mt-16 w-full overflow-hidden rounded-xl bg-background-dark/50 sm:mt-24">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 sm:p-12 md:p-16">
                <h3 className="font-display text-3xl font-bold leading-tight text-white">Our Heritage of Craft</h3>
                <p className="mt-4 text-white/80">For generations, Aethelred has been synonymous with exquisite craftsmanship and unparalleled quality. Each piece is a testament to our legacy, meticulously handcrafted by master artisans who pour their passion and precision into every detail.</p>
                <a className="mt-6 inline-block text-sm font-bold text-primary transition-colors hover:text-secondary" href="#">Read Our Story</a>
              </div>
              <div className="min-h-[300px] md:min-h-full">
                <img className="h-full w-full object-cover" data-alt="A jeweler's hands carefully setting a gemstone into a ring with specialized tools." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv68SbaVavxVxx-fYoALY8FZEHKFCySZwT2Ad5yAAj6mUtztFy3gpUo9B2_nM0WqalQXHd1DUk2HlWE0QjaaKPiu0CRJeD3UWOr25cdxJKQHr5k0yBZiktbVaOrvExjRyH9KtQIq0U4YqhgrWQ28mB8XEGymz4yqKickhu5Z3diUZjZkaw4lixMcLa5rXmf9ZibRLyw0q6HSxuLVLkyNSa0AG0k5EFegWuY4HQ2oshe06fyvbLrlMjgcwTiBa9_hMlZWfxjk17Iw0" />
              </div>
            </div>
          </section>
        </div>
      </main>

    </div>
  );
};

export default LandingPage;
