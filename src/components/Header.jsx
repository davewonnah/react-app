import React from "react";

export default function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="relative flex items-center justify-between px-4 md:px-8 py-3 bg-white shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-green-600 font-bold text-lg">Radar</span>
        <span className="text-gray-600 font-semibold text-lg">Fundraise</span>
      </div>

      {/* desktop nav */}
      <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
        <a href="#" className="inline-flex items-center gap-1" aria-haspopup="true" aria-expanded="false">
          Liberia Giving
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </a>

        <a href="#" className="inline-flex items-center gap-1" aria-haspopup="true" aria-expanded="false">
          Donate
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </a>

        <a href="#" className="inline-flex items-center gap-1" aria-haspopup="true" aria-expanded="false">
          About
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </a>
      </nav>

      {/* actions (desktop) */}
      <div className="hidden md:flex items-center space-x-3">
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm">
          Start Raising Money
        </button>

        <button className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg text-sm" aria-haspopup="true" aria-expanded="false">
          Login
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* mobile controls */}
      <div className="md:hidden flex items-center gap-2">
        <button
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="p-2 rounded-md border border-gray-200"
        >
          {/* simple hamburger / X */}
          {open ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* mobile menu panel */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-md transition-max-h duration-200 overflow-hidden ${open ? "max-h-96" : "max-h-0"}`}>
        <nav className="flex flex-col divide-y">
          <a href="#" className="px-4 py-3 text-sm inline-flex items-center justify-between" onClick={() => setOpen(false)}>
            <span className="flex items-center gap-2">
              Liberia Giving
            </span>
            <svg className="w-4 h-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </a>

          <a href="#" className="px-4 py-3 text-sm inline-flex items-center justify-between" onClick={() => setOpen(false)}>
            Donate
            <svg className="w-4 h-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </a>

          <a href="#" className="px-4 py-3 text-sm inline-flex items-center justify-between" onClick={() => setOpen(false)}>
            About
            <svg className="w-4 h-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </a>

          <div className="px-4 py-4 flex flex-col gap-2">
            <button className="w-full bg-red-600 text-white px-4 py-2 rounded-lg text-sm" onClick={() => setOpen(false)}>
              Start Raising Money
            </button>
            <button className="w-full inline-flex justify-center items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg text-sm" onClick={() => setOpen(false)}>
              Login
              <svg className="w-4 h-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}