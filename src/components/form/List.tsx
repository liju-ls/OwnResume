import { Circle, Square } from "lucide-react";
import type { TList } from "./FormTypes";

const defaultIcons = {
  circle: <Circle size={12} />,
  square: <Square size={12} />,
};

const List = ({ content = [], align = "list", style = "circle" }: TList) => {
  const defIcon = defaultIcons[style];

  return (
    <div
      style={{
        display: align === "sentence" ? "flex" : "list",
        gap: "5px",
      }}
    >
      {content.map((item, idx) => (
        <div key={idx} style={{ display: "flex", gap: "8px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {item.icon ? <item.icon /> : defIcon}
          </div>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
};

export default List;
