import { LayoutPanelTop, PanelsTopLeft } from "lucide-react";
import { useState } from "react";

const sideBarButton = [
  {
    icon: PanelsTopLeft,
  },
  {
    icon: LayoutPanelTop,
  },
];

const SideBar = () => {
  const [selectedMenu, setSelectedManu] = useState(0);

  return (
    <div className="bg-gray-100 w-full h-full border-r border-gray-300 flex">
      <div className="w-16 bg-bright flex flex-col items-center p-0 transition-all duration-200 ease-linear">
        {sideBarButton.map((item, idx) => (
          <div
            key={idx}
            className={`h-16 w-full flex justify-center items-center  ${
              selectedMenu == idx && "bg-gray-200"
            }`}
            onClick={() => setSelectedManu(idx)}
          >
            <item.icon size={28} strokeWidth={1.2} />
          </div>
        ))}
      </div>
      <div className="grow-3 bg-gray-200">a</div>
    </div>
  );
};

export default SideBar;
