import { WsIcon } from "@/ui";
import { ChevronLeft, ChevronRight } from "@/ui/wsIcons";

export default function AdminPagination() {
  return (
    <div className="pagination">
      <ul>
        <li>
          <WsIcon icon={ChevronLeft} />
        </li>
        <li>1</li>
        <li>2</li>
        <li>3</li>
        <li>
          <WsIcon icon={ChevronRight} />
        </li>
      </ul>
    </div>
  );
}
