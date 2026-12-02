import { useState } from "react";
import { WsIcon } from "@/ui";
import { XIcon, Refresh, ChevronDown } from "@/ui/wsIcons";

export default function SelectBox({
  icon,
  initItem,
  selItemArr,
  reset,
  arrow,
}) {
  const [selValue, setSelValue] = useState("");
  const [openDrop, setOpenDrop] = useState(false);

  const toggleDropDownList = () => setOpenDrop(!openDrop);
  const closeDropDownList = () => setOpenDrop(false);
  const resetDropDownList = () => {
    setSelValue("");
    setOpenDrop(false);
  };
  const saveAndClose = item => {
    setSelValue(item);
    closeDropDownList();
  };

  return (
    <div className="selCover">
      <div className="selTitle">
        <div className="toggleSection" onClick={() => toggleDropDownList()}>
          <b>{icon}</b>
          <p>{selValue ? selValue : initItem}</p>
        </div>
        {reset && (
          <span onClick={() => resetDropDownList()}>
            <WsIcon icon={Refresh} />
          </span>
        )}
        {arrow ? (
          <span onClick={() => toggleDropDownList()}>
            <WsIcon icon={ChevronDown} />
          </span>
        ) : (
          <span onClick={() => closeDropDownList()}>
            <WsIcon icon={XIcon} />
          </span>
        )}
      </div>
      {openDrop && (
        <div className="selLists">
          {selItemArr.length ? (
            <ul>
              {selItemArr.map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => saveAndClose(item)}
                  className={item === selValue ? "selActiveItem" : ""}
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <div>There are no items in the lists.</div>
          )}
        </div>
      )}
    </div>
  );
}
