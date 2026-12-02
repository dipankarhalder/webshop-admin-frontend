import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

interface CurrencySelectProps {
  data?: string[];
  initItem?: string;
  getItemData?: (item: string) => void;
}

export default function CurrencySelect({
  data = [],
  initItem = "",
  getItemData,
}: CurrencySelectProps) {
  const [selValue, setSelValue] = useState("");
  const [openDrop, setOpenDrop] = useState(false);

  const toggleDropDownList = () => setOpenDrop(!openDrop);
  const closeDropDownList = () => setOpenDrop(false);
  const saveAndClose = (item: string) => {
    setSelValue(item);
    closeDropDownList();
    getItemData?.(item);
  };

  return (
    <div className="currCover">
      <div className="currTitle">
        <div className="currToggleSection" onClick={() => toggleDropDownList()}>
          <p>{selValue ? selValue : initItem}</p>
        </div>
        <span onClick={() => toggleDropDownList()}>
          <HiChevronDown />
        </span>
      </div>
      {openDrop && (
        <div className="currLists">
          {data.length ? (
            <ul>
              {data.map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => saveAndClose(item)}
                  className={item === selValue ? "currActiveItem" : ""}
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
