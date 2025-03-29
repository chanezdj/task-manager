import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipasis,
} from "@/components/ui/pagination";

export default function PaginationComponent({
  currentPage,
  totalPages,
  prevPage,
  nextPage,
  setCurrentPage,
}) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={prevPage} disabled={currentPage === 1} />
        </PaginationItem>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          return (
            <PaginationItem key={pageNumber}>
              <button
                onClick={() => setCurrentPage(pageNumber)}
                className={`px-3 py-1 rounded-md ${
                  currentPage === pageNumber
                    ? "bg-primary text-white"
                    : "hover:bg-gray-200"
                }`}
              >
                {pageNumber}
              </button>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            onClick={nextPage}
            disabled={currentPage === totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
