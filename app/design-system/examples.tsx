"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/navigation";

export function PaginationExample() {
  const [page, setPage] = useState(1);
  return <div className="flex flex-wrap items-center justify-between gap-3">
    <p role="status" className="text-small text-neutral-600">Showing page {page} of 8</p>
    <Pagination page={page} totalPages={8} onPageChange={setPage}/>
  </div>;
}
