'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/employees', label: 'Employees' },
  { href: '/leave-types', label: 'Leave Types' },
  { href: '/leave-requests', label: 'Leave Requests' },
  { href: '/audit-log', label: 'Audit Log' },
];

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-slate-900/40"
        onClick={onClose}
      />
      <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
        <div className="border-b border-slate-200 px-6 py-5">
          <h1 className="text-xl font-semibold text-slate-900">FluxHR</h1>
          <p className="mt-1 text-sm text-slate-500">HR management platform</p>
        </div>

        <nav className="space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}