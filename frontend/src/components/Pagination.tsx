import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
type PaginationComponentProps = {
  currentPage: number;
  totalPages: number;
  prevPage?: () => void;
  nextPage?: () => void;
  setCurrentPage: (page: number) => void;
};
export default function PaginationComponent({
  currentPage,
  totalPages,
  prevPage,
  nextPage,
  setCurrentPage,
}: PaginationComponentProps) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={prevPage}
            className={
              currentPage === 1 ? "opacity-50 cursor-default" : "cursor-pointer"
            }
          />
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
            className={
              currentPage === totalPages
                ? "opacity-50 cursor-default"
                : "cursor-pointer"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
