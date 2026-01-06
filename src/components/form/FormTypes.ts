import type { IconNode } from "lucide-react";
import type { CSSProperties, ElementType } from "react";

export type TInput = {
  name?: string | undefined;
  value?: string | number | undefined;
  onChange?: () => void | undefined;
  className?: string;
  style?: CSSProperties;
};

export type TText = {
  content?: string | number;
  size?: string | number;
};

export type TList = {
  content?: TListItem[];
  align?: "sentence" | "list";
  style?: "circle" | "square";
};

type TListItem = {
  text: string | number;
  icon?: ElementType;
};
