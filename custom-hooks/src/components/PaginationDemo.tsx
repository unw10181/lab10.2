import { usePagination } from "../hooks/usePagination";
import "../styles/styles.css";


const PaginationDemo = () => {
    const totalItems = 123;
    const items = Array.from({ length: totalItems }, (_, i) => `Item ${i + 1}`);

    const {
      currentPage,
      totalPages,
      startIndex,
      endIndex,
      itemsOnCurrentPage,
      nextPage,
      prevPage,
      setPage,
      canNextPage,
      canPrevPage,
    } = usePagination({ totalItems, itemsPerPage: 10 });

    const currentItems = items.slice(startIndex, endIndex + 1);

    return (
        
    );


 }

export default PaginationDemo;