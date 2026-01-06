import type { TText } from "./FormTypes";

const Text = ({ content, size = 12 }: TText) => {
  return <div style={{ fontSize: size + "px" }}>{content}</div>;
};

export default Text;
