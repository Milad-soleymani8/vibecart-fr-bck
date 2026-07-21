"use client";

interface ShopPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ShopPagination({
  page,
  totalPages,
  onPageChange,
}: ShopPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:border-black transition-colors"
      >
        Prev
      </button>

      {pages.map((p, i) => {
        const prev = pages[i - 1];
        const showEllipsis = prev !== undefined && p - prev > 1;

        return (
          <span key={p} className="flex items-center gap-2">
            {showEllipsis && <span className="text-neutral-400">...</span>}
            <button
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 text-sm rounded transition-colors ${
                p === page ? "bg-black text-white" : "hover:bg-neutral-100"
              }`}
            >
              {p}
            </button>
          </span>
        );
      })}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:border-black transition-colors"
      >
        Next
      </button>
    </div>
  );
}
