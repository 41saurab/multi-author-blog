import type { Dispatch, SetStateAction } from "react";

const Pagination = ({ page, totalPages, setPage }: { page: number; totalPages: number; setPage: Dispatch<SetStateAction<number>> }) => {
  return (
    <>
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="rounded-lg border px-3 py-1.5 text-xs disabled:opacity-40 hover:bg-muted cursor-pointer">
              Previous
            </button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="rounded-lg border px-3 py-1.5 text-xs disabled:opacity-40 hover:bg-muted cursor-pointer">
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Pagination;
