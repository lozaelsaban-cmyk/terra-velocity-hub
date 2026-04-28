import * as Icons from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 w-full border-t border-indigo-900/20 bg-[#18192d]/60 backdrop-blur-[12px]">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-4">
        <p className="font-inter text-xs text-indigo-100/70">
          &copy; {currentYear}{' '}
          <span className="font-semibold text-indigo-100">StellarSpark</span>. All rights reserved.
        </p>
        <a
          href="/privacy"
          className="font-inter text-xs text-indigo-300/70 transition-colors duration-200 hover:text-indigo-200"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
