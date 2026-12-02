import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

export default function AdminPagination() {
  return (
    <div className="pagination">
      <ul>
        <li>
          <HiOutlineChevronLeft />
        </li>
        <li>1</li>
        <li>2</li>
        <li>3</li>
        <li>
          <HiOutlineChevronRight />
        </li>
      </ul>
    </div>
  );
}
