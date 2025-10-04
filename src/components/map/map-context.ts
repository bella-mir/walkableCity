import { createContext } from "react";
import { TLayer } from "./map-types";

interface ContextState {
  layer: TLayer;
  setLayer: React.Dispatch<React.SetStateAction<TLayer>>;
}

export const MapContext = createContext({} as ContextState);
