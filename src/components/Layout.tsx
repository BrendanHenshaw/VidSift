import { Outlet } from "react-router";
import "../index.css"

export default function Layout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-purple-500">
            VidSift
          </h1>

          <nav>
            <a href="/" className="text-zinc-300 hover:text-white">
              Home
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-800 py-4 text-center text-zinc-400">
        © 2026 VidSift
      </footer>
    </div>
  );
}
