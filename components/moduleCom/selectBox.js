import { useState } from "react";
import { HiX, HiOutlineRefresh, HiChevronDown } from "react-icons/hi";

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
            <HiOutlineRefresh />
          </span>
        )}
        {arrow ? (
          <span onClick={() => toggleDropDownList()}>
            <HiChevronDown />
          </span>
        ) : (
          <span onClick={() => closeDropDownList()}>
            <HiX />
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
