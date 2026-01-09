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
    <div className="demo-container">
      <h2>Pagination Demo</h2>

      <ul>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="pagination-controls">
        <button onClick={prevPage} disabled={!canPrevPage}>
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button onClick={nextPage} disabled={!canNextPage}>
          Next
        </button>
      </div>

      <p>
        Showing items {startIndex + 1} - {endIndex + 1} (Total on this page:{" "}
        {itemsOnCurrentPage})
      </p>

      <div className="page-numbers">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaginationDemo;
