import { useState } from "react";
import { WsIcon } from "@/ui";
import { ChevronDown } from "@/ui/wsIcons";

export default function SortSelect({ initItem, data }) {
  const [selValue, setSelValue] = useState("");
  const [openDrop, setOpenDrop] = useState(false);

  const toggleDropDownList = () => setOpenDrop(!openDrop);
  const closeDropDownList = () => setOpenDrop(false);
  const saveAndClose = item => {
    setSelValue(item);
    closeDropDownList();
  };

  return (
    <div className="sortCover">
      <div className="sortTitle">
        <div className="toggleSection" onClick={() => toggleDropDownList()}>
          <p>{selValue ? selValue : initItem}</p>
        </div>
        <span onClick={() => toggleDropDownList()}>
          <WsIcon icon={ChevronDown} />
        </span>
      </div>
      {openDrop && (
        <div className="sortLists">
          {data.length ? (
            <ul>
              {data.map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => saveAndClose(item)}
                  className={item === selValue ? "sortActiveItem" : ""}
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <div>Empty lists.</div>
          )}
        </div>
      )}
    </div>
  );
}
