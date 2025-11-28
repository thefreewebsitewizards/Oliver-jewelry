import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignIn: React.FC = () => {
  const navigate = useNavigate();

  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--color-accent-green': string
    '--color-accent-blue': string
    '--font-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-background-light': '#102217',
    '--color-background-dark': '#102217',
    '--color-accent-green': '#A7C4BC',
    '--color-accent-blue': '#87CEEB',
    '--font-display': 'Manrope, sans-serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="font-display" style={themeVars}>
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="h-full w-full object-cover opacity-10"
            data-alt="A softly focused, high-resolution image of an elegant diamond necklace on a dark, luxurious background."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDakKlRcIoQD9p1nX-eErEEzXC8jjMNFe8QuWgUnIXFMaRCkFwUXEajUoH4mOYuqkYHUjR33CD5lJV4364LRLq9DZwuOzXJzyi0upmj_3A9ltUNzqhP_CgNMLSHL_wJIrk5zVJ5EdB4IcwTuEydiv2c7fk3NMHERIVazEDvjHiI7wIErOHg77hVZAASvTyavaIFH9yuqQ91X0MAuBBRh72u2jKV8WYFCyCLaDCQ0GonKrELU0qIaW-O_5HRTbuUVrH_LJSNN4bHhiY"
            alt=""
          />
        </div>
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 text-white"
        >
          <span className="material-symbols-outlined" style={{ ...iconStyle, fontSize: 24 }}>arrow_back</span>
        </button>
        <div className="relative z-10 layout-container flex h-full grow flex-col">
          <div className="flex flex-1 items-center justify-center py-5">
            <div className="layout-content-container flex w-full flex-col max-w-[480px] flex-1 px-4 sm:px-0">

              <div className="flex flex-col items-center">
                <div className="flex flex-wrap justify-center gap-3 p-4 text-center">
                  <p className="text-[#F5F5F5] text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Welcome Back</p>
                </div>
                <form className="w-full mt-6 space-y-6">
                  <div className="flex max-w-[480px] flex-wrap items-end gap-4">
                    <label className="flex flex-col min-w-40 flex-1">
                      <p className="text-[#F5F5F5] text-base font-medium leading-normal pb-2">Email Address</p>
                      <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#F5F5F5] focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-background-dark/50 focus:border-primary h-14 placeholder:text-white/40 p-[15px] text-base font-normal leading-normal" placeholder="Enter your email" defaultValue="" />
                    </label>
                  </div>
                  <div className="flex max-w-[480px] flex-wrap items-end gap-4">
                    <label className="flex flex-col min-w-40 flex-1">
                      <p className="text-[#F5F5F5] text-base font-medium leading-normal pb-2">Password</p>
                      <div className="flex w-full flex-1 items-stretch rounded-lg">
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#F5F5F5] focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-background-dark/50 focus:border-primary h-14 placeholder:text-white/40 p-[15px] rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal" placeholder="Enter your password" type="password" defaultValue="" />
                        <div className="text-white/40 flex border border-border-dark bg-background-dark/50 items-center justify-center pr-[15px] rounded-r-lg border-l-0">
                          <span className="material-symbols-outlined" style={{ ...iconStyle, fontSize: 24 }}>visibility</span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <p className="text-primary text-sm font-normal leading-normal pb-3 pt-1 px-1 text-right underline cursor-pointer hover:text-primary/80">Forgot Password?</p>
                  <button className="flex min-w-40 h-14 flex-1 items-center justify-center gap-2 rounded-lg text-base font-bold leading-normal tracking-[-0.015em] shrink-0 text-background-dark bg-primary hover:bg-primary/90 w-full" type="submit">Sign In</button>
                </form>
                <p className="text-white/60 text-sm font-normal leading-normal mt-10">
                  New to LUXE JEWELRY? <Link className="font-medium text-primary hover:text-primary/80 underline" to="/sign-up" replace>Create an account</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
