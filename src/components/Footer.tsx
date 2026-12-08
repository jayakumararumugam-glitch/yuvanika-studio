import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-indigo-100 bg-gradient-to-b from-white to-indigo-50/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-500 shadow-sm">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="font-display text-lg font-bold text-slate-950">
                Yuvanika Studio
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              A vibrant commercial creative technology studio engineering 3D
              interactive websites, high-converting 2D web platforms, and
              performance-tuned Ad Video Generation across every industry domain.
            </p>
            <p className="mt-4 font-mono-code text-xs font-medium text-violet-700">
              Aesthetics wired directly to commercial conversion.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-indigo-600 font-semibold">
              Capabilities
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>
                <Link href="/offerings" className="hover:text-violet-700">
                  Starter Tiers &amp; Scope Boundaries
                </Link>
              </li>
              <li>
                <Link href="/work?service=WEB_3D" className="hover:text-violet-700">
                  3D Website Development
                </Link>
              </li>
              <li>
                <Link href="/work?service=AD_VIDEO" className="hover:text-violet-700">
                  AI &amp; Cinematic Ad Generation
                </Link>
              </li>
              <li>
                <Link href="/estimate" className="hover:text-violet-700">
                  Scope Builder &amp; Proposal Request
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-indigo-600 font-semibold">
              Business Operations
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>
                <Link href="/portal" className="hover:text-violet-700">
                  Client Project Portal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-violet-700">
                  Studio Owner Console
                </Link>
              </li>
              <li>
                <Link href="/estimate" className="hover:text-violet-700">
                  Book Discovery Call
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-indigo-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Yuvanika Studio. All rights reserved.</p>
          <p className="font-mono-code text-indigo-700">
            Demo Portal Code: PRJ-LUX-101 · Owner Console Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
