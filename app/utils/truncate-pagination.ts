/**
 * @param {number} currentPage - The currently active page number
 * @param {number} totalPages - The total count of pages (not items)
 * @param {Object} options
 * @param {string} employee.offset - The amount of pages to the sides before truncating
 *
 * @return  {number[]} A truncated list of pages. Truncated content is represented by a 0
 */
export default function truncatePagination(
  currentPage: number,
  totalPages: number,
  options?: { offset?: number },
) {
  const offset = options?.offset || 2;
  const left = currentPage - offset;
  const right = currentPage + offset + 1;
  const completeRange = [];
  const truncatedRange: number[] = [];

  for (let index = 1; index <= totalPages; index++) {
    if (index == 1 || index == totalPages || (index >= left && index < right)) {
      completeRange.push(index);
    }
  }

  let truncateIndex;
  for (const index of completeRange) {
    if (truncateIndex) {
      if (index - truncateIndex === 2) {
        truncatedRange.push(truncateIndex + 1);
      } else if (index - truncateIndex !== 1) {
        truncatedRange.push(0);
      }
    }
    truncatedRange.push(index);
    truncateIndex = index;
  }

  return truncatedRange;
}
