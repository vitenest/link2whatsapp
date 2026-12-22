import Link from 'next/link';
import type { ReactNode } from 'react';

export const PAGE_SIZE = 50;
export type AdminSearch = Promise<{ q?: string | string[]; page?: string | string[] }>;

export async function readSearch(searchParams: AdminSearch) {
  const { q, page } = await searchParams;
  const number = Math.floor(Number(page));
  return { q: typeof q === 'string' ? q.trim().slice(0, 100) : '', page: number > 1 && number < 100000 ? number : 1 };
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
      {children && <p className="mt-1 max-w-3xl text-gray-700">{children}</p>}
    </div>
  );
}

export function SearchBox({ q, label }: { q: string; label: string }) {
  return (
    <form className="mb-4 flex max-w-lg gap-2">
      <input name="q" type="search" defaultValue={q} aria-label={label} placeholder={label} className="field !py-2" />
      <button className="btn-secondary !px-4 !py-2">Search</button>
    </form>
  );
}

export function Table({ head, empty, children }: { head: string[]; empty: string | false; children: ReactNode }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-canvas text-gray-700">
          <tr>{head.map((name) => <th key={name} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{name}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-gray-800 [&_td]:px-4 [&_td]:py-3">
          {empty ? <tr><td colSpan={head.length} className="text-center text-gray-600">{empty}</td></tr> : children}
        </tbody>
      </table>
    </div>
  );
}

export function Pager({ page, total, q }: { page: number; total: number; q: string }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (n: number) => `?${new URLSearchParams({ ...(q && { q }), page: String(n) })}`;
  return (
    <div className="mt-4 flex items-center gap-4 text-sm text-gray-700">
      <span>{total.toLocaleString('en')} in total, page {page} of {pages}</span>
      {page > 1 && <Link href={href(page - 1)} className="font-semibold text-brand-deep underline">Previous</Link>}
      {page < pages && <Link href={href(page + 1)} className="font-semibold text-brand-deep underline">Next</Link>}
    </div>
  );
}

export function Status({ on, labels }: { on: boolean; labels: [string, string] }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${on ? 'bg-brand-soft text-brand-deep' : 'bg-red-50 text-red-700'}`}>
      {on ? labels[0] : labels[1]}
    </span>
  );
}

export const formatDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
