import React from 'react';

const ContactUs: React.FC = () => {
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
    <div className="font-display bg-background-light dark:bg-background-dark" style={themeVars}>
      <div className="relative flex min-h-screen w-full flex-col">

        <main className="flex flex-1 flex-col items-center px-4 py-16 sm:px-8 sm:py-24">
          <div className="w-full">
            <div className="mb-16 text-center">
              <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-white sm:text-5xl md:text-6xl">Get in Touch</h1>
              <p className="mx-auto mt-4 max-w-2xl text-base font-normal leading-normal text-white/60 sm:text-lg">We're here to assist you with any inquiries or support you may need. Reach out through your preferred method below.</p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-3">
                <div className="rounded-xl border border-white/10 bg-background-dark/50 p-6 sm:p-8">
                  <h3 className="mb-6 text-2xl font-bold text-white">Send a Message</h3>
                  <form className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <label className="flex flex-col sm:col-span-1">
                      <p className="pb-2 text-sm font-medium leading-normal text-white/80">Full Name</p>
                      <input className="form-input flex h-12 w-full resize-none rounded-lg border border-white/10 bg-white/5 p-3 text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-1 focus:ring-primary" placeholder="Enter your name" type="text" />
                    </label>
                    <label className="flex flex-col sm:col-span-1">
                      <p className="pb-2 text-sm font-medium leading-normal text-white/80">Email Address</p>
                      <input className="form-input flex h-12 w-full resize-none rounded-lg border border-white/10 bg-white/5 p-3 text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-1 focus:ring-primary" placeholder="Enter your email" type="email" />
                    </label>
                    <label className="flex flex-col sm:col-span-2">
                      <p className="pb-2 text-sm font-medium leading-normal text-white/80">Subject</p>
                      <input className="form-input flex h-12 w-full resize-none rounded-lg border border-white/10 bg-white/5 p-3 text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-1 focus:ring-primary" placeholder="e.g., Inquiry about a custom piece" type="text" />
                    </label>
                    <label className="flex flex-col sm:col-span-2">
                      <p className="pb-2 text-sm font-medium leading-normal text-white/80">Message</p>
                      <textarea className="form-input flex min-h-36 w-full resize-y rounded-lg border border-white/10 bg-white/5 p-3 text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-1 focus:ring-primary" placeholder="Write your message here..."></textarea>
                    </label>
                    <div className="sm:col-span-2">
                      <button className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-6 text-base font-bold leading-normal tracking-wide text-background-dark transition-transform hover:scale-[1.02]">
                        <span>Send Message</span>
                        <span className="material-symbols-outlined text-xl" style={iconStyle}>arrow_forward</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              <div className="flex flex-col gap-8 lg:col-span-2">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
                      <span className="material-symbols-outlined" style={iconStyle}>call</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">By Phone</h4>
                      <p className="text-white/60">Mon-Fri, 9am-5pm EST</p>
                      <a className="mt-1 block text-primary/80 transition-colors hover:text-primary" href="tel:+1234567890">+1 (234) 567-890</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
                      <span className="material-symbols-outlined" style={iconStyle}>email</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">By Email</h4>
                      <p className="text-white/60">We reply within 24 hours</p>
                      <a className="mt-1 block text-primary/80 transition-colors hover:text-primary" href="mailto:support@ateliereclat.com">support@ateliereclat.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
                      <span className="material-symbols-outlined" style={iconStyle}>calendar_month</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Book a Consultation</h4>
                      <p className="text-white/60">Schedule a private viewing</p>
                      <a className="mt-1 block text-primary/80 transition-colors hover:text-primary" href="#">Book an Appointment</a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <h4 className="mb-4 text-lg font-bold text-white">Visit Our Showroom</h4>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10">
                    <img
                      alt="Abstract map showing a location pinpointed in a city grid."
                      className="h-full w-full object-cover"
                      data-location="New York City"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUQ4kzpegMAuS9TcwcH7_gZ1q4fshP0JLBWxoItTXYXbPZZ-OjHXGJ7CibskbjbEz8fMpgbP9lkfMl7PCyTusJzOCjnxIPMNkX71gfOqy-QUsKp9xcpLVrkignDEV_UlxHndOru06vhwM6u4ri9PHT2tX4AeM8nU-teReoMPjBIyuE17G4l_j7AdzmHllVNUsm4Syry1BJYq46UsrSwuRsRZmtPNk8u4F9lw6tg32xzKxlLrZxsq6Z0PAfCSYRauU1pOtWc4qZIzE"
                    />
                  </div>
                  <p className="mt-3 text-white/60">123 Luxury Avenue, New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="mx-auto mt-24 max-w-4xl">
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Frequently Asked Questions</h2>
                <p className="mt-4 text-white/60">Find quick answers to common questions about our products and services.</p>
              </div>
              <div className="space-y-4">
                <details className="group rounded-lg bg-white/5 p-6 transition-all duration-300 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-white">
                    <span>What is your shipping policy?</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180" style={iconStyle}>expand_more</span>
                  </summary>
                  <div className="mt-4 text-white/60">
                    We offer complimentary, insured shipping on all orders within the United States. International shipping is available for a fee, calculated at checkout. All pieces are securely packaged to ensure they arrive in perfect condition.
                  </div>
                </details>
                <details className="group rounded-lg bg-white/5 p-6 transition-all duration-300 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-white">
                    <span>Can I return or exchange an item?</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180" style={iconStyle}>expand_more</span>
                  </summary>
                  <div className="mt-4 text-white/60">
                    Yes, we accept returns within 14 days of delivery for a full refund, provided the item is in its original, unworn condition. Custom pieces are final sale. Please visit our Returns page for detailed instructions.
                  </div>
                </details>
                <details className="group rounded-lg bg-white/5 p-6 transition-all duration-300 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-white">
                    <span>Do you offer custom jewelry design?</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180" style={iconStyle}>expand_more</span>
                  </summary>
                  <div className="mt-4 text-white/60">
                    Absolutely. Our bespoke service allows you to create a one-of-a-kind piece. Please book a consultation with our design team to discuss your vision, materials, and timeline.
                  </div>
                </details>
                <details className="group rounded-lg bg-white/5 p-6 transition-all duration-300 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-white">
                    <span>How should I care for my jewelry?</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180" style={iconStyle}>expand_more</span>
                  </summary>
                  <div className="mt-4 text-white/60">
                    To maintain the beauty of your jewelry, we recommend gentle cleaning with a soft cloth and mild soap. Avoid exposure to harsh chemicals and store each piece separately in a soft pouch to prevent scratching.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default ContactUs;

