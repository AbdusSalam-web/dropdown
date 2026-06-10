import { menu } from "../constants/menu";
import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  return (
    <>
      <div className="block h-full w-75 overflow-auto bg-[#ffffff] text-[#000000]">
        {menu.map((items, i) => {
          return <SidebarItem key={i} items={items} />;
        })}
      </div>
    </>
  );
};

export default Sidebar;
