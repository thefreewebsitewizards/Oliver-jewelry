import React from 'react';
import { Link } from 'react-router-dom';

const SignUp: React.FC = () => {
  const themeVars: React.CSSProperties & {
    '--color-primary': string
    '--color-background-light': string
    '--color-background-dark': string
    '--color-accent-green': string
    '--color-accent-blue': string
    '--color-text-light': string
    '--color-border-muted': string
    '--font-display': string
  } = {
    '--color-primary': '#25f47b',
    '--color-background-light': '#102217',
    '--color-background-dark': '#102217',
    '--color-accent-green': '#A7C7B7',
    '--color-accent-blue': '#89CFF0',
    '--color-text-light': '#EAEAEA',
    '--color-border-muted': '#4A4A4A',
    '--font-display': 'Manrope, sans-serif',
  };

  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light antialiased" style={themeVars}>
      <div className="relative flex min-h-screen w-full">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-sm lg:w-96">


            <div>
              <h1 className="text-3xl font-bold tracking-tight text-text-light">Join Our Exclusive World</h1>
              <p className="mt-2 text-base text-gray-400">Unlock access to exclusive collections and personalized services.</p>
            </div>

            <div className="mt-8">
              <form action="#" className="space-y-6" method="POST">
                <div className="flex flex-col gap-6 sm:flex-row sm:gap-4">
                  <label className="flex flex-1 flex-col">
                    <p className="pb-2 text-sm font-medium leading-normal text-text-light">First Name</p>
                    <input className="form-input h-12 w-full resize-none overflow-hidden rounded-lg border border-border-muted bg-background-dark p-3 text-base font-normal leading-normal text-text-light placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30" placeholder="Enter your first name" type="text" defaultValue="" />
                  </label>
                  <label className="flex flex-1 flex-col">
                    <p className="pb-2 text-sm font-medium leading-normal text-text-light">Last Name</p>
                    <input className="form-input h-12 w-full resize-none overflow-hidden rounded-lg border border-border-muted bg-background-dark p-3 text-base font-normal leading-normal text-text-light placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30" placeholder="Enter your last name" type="text" defaultValue="" />
                  </label>
                </div>
                <div>
                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium leading-normal text-text-light">Email Address</p>
                    <input className="form-input h-12 w-full resize-none overflow-hidden rounded-lg border border-border-muted bg-background-dark p-3 text-base font-normal leading-normal text-text-light placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30" placeholder="Enter your email address" type="email" defaultValue="" />
                  </label>
                </div>
                <div>
                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium leading-normal text-text-light">Password</p>
                    <div className="relative">
                      <input className="form-input h-12 w-full resize-none overflow-hidden rounded-lg border border-border-muted bg-background-dark p-3 pr-10 text-base font-normal leading-normal text-text-light placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30" placeholder="Create a password" type="password" defaultValue="" />
                      <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-text-light" type="button">
                        <span className="material-symbols-outlined text-xl" style={iconStyle} data-icon="visibility_off">visibility_off</span>
                      </button>
                    </div>
                  </label>
                  <div className="mt-2 flex items-center gap-x-2">
                    <div className="h-1 flex-1 rounded-full bg-border-muted/50">
                      <div className="h-1 w-1/4 rounded-full bg-primary/50"></div>
                    </div>
                    <p className="text-xs text-gray-400">Weak</p>
                  </div>
                </div>
                <div>
                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium leading-normal text-text-light">Confirm Password</p>
                    <input className="form-input h-12 w-full resize-none overflow-hidden rounded-lg border border-border-muted bg-background-dark p-3 text-base font-normal leading-normal text-text-light placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30" placeholder="Confirm your password" type="password" defaultValue="" />
                  </label>
                </div>
                <div className="flex items-center">
                  <input className="h-4 w-4 rounded border-border-muted bg-transparent text-primary focus:ring-primary/50" id="terms" name="terms" type="checkbox" />
                  <label className="ml-3 block text-sm text-gray-400" htmlFor="terms">
                    I agree to the <a className="font-medium text-primary hover:text-primary/80" href="#">Terms of Service</a> and <a className="font-medium text-primary hover:text-primary/80" href="#">Privacy Policy</a>.
                  </label>
                </div>
                <div>
                  <button className="flex w-full justify-center rounded-lg bg-primary px-3 py-3 text-sm font-semibold leading-6 text-background-dark shadow-sm transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" type="submit">Create Account</button>
                </div>
              </form>
              <p className="mt-8 text-center text-sm text-gray-400">
                Already have an account? <Link className="font-semibold leading-6 text-primary hover:text-primary/80" to="/sign-in" replace>Sign In</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden w-0 flex-1 lg:block">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            data-alt="A close-up shot of an elegant gold ring with a sparkling diamond, resting on a dark, textured surface, creating a luxurious and moody atmosphere."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOLfj-CJCKdOlScC7J14dWdTufxSgNnviLjTM0-Xa4wg6S5OcMITaWaBLwBxVGj7SeyIK8LwUZzaDg-tBm8JihIg-8FqCX8o3ukm1IHDvv2FIXthkaDyMlTSS6ZMznxUhhoqNwVtWNluJE2hsC46Fs86UXjhALlKqdEQ1rB3hgilVTl1FXnnUH_oDyke-2zy9PzpNNCW4E9RnSmb6fHXAaWgfgXwDjcNoQ3ZjxrFcjaYux9qalTm00gsxT1bv5oBnhMhi2vYiKeKE"
            alt=""
          />
          <div className="absolute inset-0 bg-background-dark/30"></div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
