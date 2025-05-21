import React from "react";

import classNames from "classnames";
import Menu from "./menu";

interface SidebarProps {
  open: boolean;
}

const Sidebar1: React.FC<SidebarProps> = ({ open }) => {

  return (
    <div
      className={classNames(
        "w-full",
        "p-4",
        { block: open, hidden: !open },
        "md:block",
        "left-0",
        "bottom-0",
        "h-full",
        { static: !open, "md:h-auto": open }
      )}>
      <div className='w-full'>
        <Menu />
      </div>
    </div>
  );
};

export default Sidebar1;