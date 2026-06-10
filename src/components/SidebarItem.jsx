import  { useState } from "react";

const SidebarItem = ({ items }) => {
  const [open, setOpen] = useState(false);

  if (items.childrens) {
    return (
      <div className="w-full px-2 py-2 hover:bg-[#e3c187cc] hover:text-black">
        <div
          onClick={() => setOpen(!open)}
          className="flex items-center justify-between px-2"
        >
          <span>
            <span>{items.icon}</span> {items.title}
          </span>
          <span
            className={
              open
                ? "rotate-180 cursor-pointer transition-all"
                : "cursor-pointer transition-all"
            }
          >
            🔻
          </span>
        </div>
        <div
          className={
            open ? "h-auto overflow-hidden pl-2" : "h-0 overflow-hidden"
          }
        >
          {items.childrens.map((child, index) => (
            <SidebarItem key={index} items={child} />
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="w-full px-2 py-2 hover:bg-[#e3c187cc] hover:text-black">
        <div className="flex items-center justify-between px-2">
          <span>
            <span>{items.icon}</span> {items.title}
          </span>
        </div>
      </div>
    );
  }
};

export default SidebarItem;
