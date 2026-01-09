import { useState, useMemo } from "react";

interface UsePaginationProps {
  totalItems: number;
  itemsPerPage?: number;
  initialPage?: number;
}

export const usePagination = ({
  totalItems,
  itemsPerPage = 10,
  initialPage = 1,
}: UsePaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const [currentPage, setCurrentPage] = useState<number>(
    Math.min(Math.max(initialPage, 1), totalPages)
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage - 1, totalItems - 1);

  const itemsOnCurrentPage = totalItems === 0 ? 0 : endIndex - startIndex + 1;

  const canPrevPage = currentPage > 1;
  const canNextPage = currentPage < totalPages;

  const setPage = (pageNumber: number) => {
    const page = Math.min(Math.max(pageNumber, 1), totalPages);
    setCurrentPage(page);
  };

  const nextPage = () => {
    if (canNextPage) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (canPrevPage) setCurrentPage((prev) => prev - 1);
  };

  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  };
};
