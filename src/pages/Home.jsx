import { useState } from "react";

const navItems = ["Home", "Membership", "Contact us"];

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2" aria-label="Efitness home">
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 12v8M8 9v14M24 9v14M28 12v8M8 16h16" />
      </svg>
      <span className="text-2xl font-extrabold tracking-tight text-blue-900">
        Efitness
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <div className="flex min-h-screen flex-col bg-white text-blue-950">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-2 md:flex" aria-label="Main">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={
                  "rounded-full px-5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 " +
                  (active === item
                    ? "bg-blue-600 text-white"
                    : "text-blue-900 hover:bg-blue-50")
                }
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="rounded-md p-2 text-blue-900 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav
            className="flex flex-col gap-1 border-t border-blue-100 px-6 pb-4 pt-2 md:hidden"
            aria-label="Mobile"
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setMenuOpen(false);
                }}
                className={
                  "rounded-lg px-4 py-3 text-left text-sm font-semibold " +
                  (active === item
                    ? "bg-blue-600 text-white"
                    : "text-blue-900 hover:bg-blue-50")
                }
              >
                {item}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <main className="flex flex-1 items-center justify-center bg-blue-700 px-6 py-20">
        <section className="mx-auto max-w-3xl text-center text-white">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            A gym is where you show up for yourself.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
            Good gyms give you the space, the equipment, and the people to make
            training a habit. Lift heavy, join a class, or just walk the
            treadmill. Every visit adds up, and a coach is always nearby when
            you want a hand.
          </p>

          <a
            href="#membership"
            className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-blue-700 shadow-lg transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
          >
            Get a membership now!
          </a>

          <ul className="mt-16 grid gap-6 border-t border-blue-500 pt-8 text-left sm:grid-cols-3">
            <li>
              <p className="font-bold">Strength floor</p>
              <p className="mt-1 text-sm text-blue-100">
                Racks, free weights, and machines for every level.
              </p>
            </li>
            <li>
              <p className="font-bold">Group classes</p>
              <p className="mt-1 text-sm text-blue-100">
                Train with others and stay motivated week after week.
              </p>
            </li>
            <li>
              <p className="font-bold">Personal coaching</p>
              <p className="mt-1 text-sm text-blue-100">
                Get a plan built around your goals and schedule.
              </p>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
