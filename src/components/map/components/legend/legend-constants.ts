import { DefaultOptionType } from "antd/es/select";

export const KINDERGARDEN_COLORS: { [key: string]: string } = {
  5: "#305973",
  10: "#326773",
  15: "#9CCED9",
};

export const SCHOOL_COLORS: { [key: string]: string } = {
  5: "#91357d",
  10: "#ca699d",
  15: "#eaa9bd",
};

export const LIB_COLORS: { [key: string]: string } = {
  5: "#810f7c",
  10: "#8c96c6",
  15: "#a6bbd9",
};

export const LEGEND_COLORS = {
  libraries: LIB_COLORS,
  schools: SCHOOL_COLORS,
  kindergardens: KINDERGARDEN_COLORS,
};

export const CIRCLE_COLORS = {
  libraries: "#810f7c",
  schools: "#91357d",
  kindergardens: "#305973",
};

export const LAYERS_OPTIONS: DefaultOptionType[] = [
  { value: "libraries", label: "Libraries" },
  { value: "schools", label: "Schools" },
  { value: "kindergardens", label: "Kindergardens" },
];
