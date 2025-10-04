import { LayerProps } from "react-map-gl";
import { FeatureCollection } from "geojson";

import lib_iso from "./data/dresden_library_iso_dissolved.json";
import libraries from "./data/dresden_library_osm.json";

import sch_iso from "./data/dresden_schools_iso_dissolved.json";
import schools from "./data/dresden_schools_osm.json";

import kind_iso from "./data/dresden_kindergarden_iso_dissolved.json";
import kindergarden from "./data/dresden_kindergarden_osm.json";

export const isoFillLayer: LayerProps = {
  id: "isoFillLayer",
  type: "fill",
  paint: {
    "fill-color": [
      "match",
      ["get", "AA_MINS"],
      5,
      "#305973",
      10,
      "#326773",
      15,
      "#9CCED9",
      "#F2EAD0",
    ],
    "fill-opacity": 0.6,
    "fill-outline-color": "#5B6675",
  },
};

export const isoLibrariesLayer: LayerProps = {
  id: "isoLibLayer",
  type: "fill",
  paint: {
    "fill-color": [
      "match",
      ["get", "AA_MINS"],
      5,
      "#810f7c",
      10,
      "#8c96c6",
      15,
      "#a6bbd9",
      "#edf8fb",
    ],
    "fill-opacity": 0.6,
    "fill-outline-color": "#5B6675",
  },
};

export const isoSchoolsLayer: LayerProps = {
  id: "isoSchoolLayer",
  type: "fill",
  paint: {
    "fill-color": [
      "match",
      ["get", "AA_MINS"],
      5,
      "#91357d",
      10,
      "#ca699d",
      15,
      "#eaa9bd",
      "#fbe3a1",
    ],
    "fill-opacity": 0.6,
    "fill-outline-color": "#8c564b",
  },
};

export const isoKindergardenLayer: LayerProps = {
  id: "isoKindergardenLayer",
  type: "fill",
  paint: {
    "fill-color": [
      "match",
      ["get", "AA_MINS"],
      5,
      "#305973",
      10,
      "#326773",
      15,
      "#9CCED9",
      "#F2EAD0",
    ],
    "fill-opacity": 0.6,
    "fill-outline-color": "#5B6675",
  },
};

export const stylesForIsochrones = {
  libraries: isoLibrariesLayer,
  schools: isoSchoolsLayer,
  kindergardens: isoKindergardenLayer,
};

export const fillForPoints = {
  libraries: "#810f7c",
  schools: "#91357d",
  kindergardens: "#305973",
};

export const isochronesData = {
  libraries: lib_iso as FeatureCollection,
  schools: sch_iso as FeatureCollection,
  kindergardens: kind_iso as FeatureCollection,
};

export const pointsData = {
  libraries: libraries as FeatureCollection,
  schools: schools as FeatureCollection,
  kindergardens: kindergarden as FeatureCollection,
};

export const customStyle = {
  version: 8,
  name: "Toner",
  metadata: {
    "maputnik:renderer": "mlgljs",
  },
  sources: {
    openmaptiles: {
      type: "vector",
      url: "https://api.maptiler.com/tiles/v3-openmaptiles/tiles.json?key=GU4MPQ5iNxp41sph03wQ",
    },
  },
  sprite: "https://openmaptiles.github.io/maptiler-toner-gl-style/sprite",
  glyphs:
    "https://api.maptiler.com/fonts/{fontstack}/{range}.pbf?key=GU4MPQ5iNxp41sph03wQ",
  layers: [
    {
      id: "water_name_ocean",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "water_name",
      minzoom: 2,
      filter: ["all", ["==", "$type", "Point"], ["==", "class", "ocean"]],
      layout: {
        "symbol-placement": "point",
        "symbol-spacing": 350,
        "text-field": "{name:latin} {name:nonlatin}",
        "text-font": ["Noto Sans Italic"],
        "text-letter-spacing": 0.2,
        "text-max-width": 5,
        "text-rotation-alignment": "map",
        "text-size": 14,
        "text-transform": "uppercase",
        visibility: "visible",
      },
      paint: { "text-color": "rgba(255, 255, 255, 1)" },
    },
    {
      id: "road_label_primary",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "transportation_name",
      minzoom: 15,
      filter: ["in", "class", "primary", "secondary", "tertiary", "trunk"],
      layout: {
        "symbol-placement": "line",
        "text-field": "{name:latin} {name:nonlatin}",
        "text-font": {
          stops: [
            [6, ["Noto Sans Regular"]],
            [16, ["Noto Sans Bold"]],
          ],
        },
        "text-keep-upright": true,
        "text-rotation-alignment": "map",
        "text-size": {
          base: 1,
          stops: [
            [13, 12],
            [14, 13],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-blur": 0,
        "text-halo-color": "rgba(255, 255, 255, 1)",
        "text-halo-width": 3,
      },
    },
    {
      id: "road_label_secondary",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "transportation_name",
      minzoom: 14.5,
      filter: [
        "all",
        ["==", "$type", "LineString"],
        ["in", "class", "minor", "service", "track"],
      ],
      layout: {
        "symbol-placement": "line",
        "text-field": "{name:latin} {name:nonlatin}",
        "text-font": {
          stops: [
            [6, ["Noto Sans Regular"]],
            [16, ["Noto Sans Bold"]],
          ],
        },
        "text-rotation-alignment": "map",
        "text-size": {
          base: 1,
          stops: [
            [13, 12],
            [14, 13],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-color": "rgba(255, 255, 255, 1)",
        "text-halo-width": 3,
      },
    },
    {
      id: "place_label_park",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "park",
      minzoom: 11,
      filter: ["all"],
      layout: {
        "symbol-placement": "point",
        "text-field": "{name:latin}",
        "text-font": ["Noto Sans Italic"],
        "text-line-height": 1,
        "text-pitch-alignment": "map",
        "text-size": 12,
        visibility: "visible",
      },
      paint: {
        "icon-halo-width": 1,
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-color": "rgba(255, 255, 255, 1)",
        "text-halo-width": 2,
      },
    },
    {
      id: "place_label_village",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 12,
      filter: [
        "all",
        ["==", "$type", "Point"],
        ["in", "class", "village", "hamlet"],
      ],
      layout: {
        "text-anchor": "center",
        "text-field": "{name:latin} {name:nonlatin}",
        "text-font": {
          stops: [
            [12, ["Nunito Regular"]],
            [16, ["Nunito Semi Bold"]],
          ],
        },
        "text-max-width": 10,
        "text-size": {
          stops: [
            [12, 12],
            [16, 18],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "text-color": "rgba(11, 11, 11, 1)",
        "text-halo-blur": 0,
        "text-halo-color": "hsl(0, 0%, 100%)",
        "text-halo-width": 2,
      },
    },
    {
      id: "place_label_city",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 4,
      maxzoom: 16,
      filter: ["all", ["==", "$type", "Point"], ["==", "class", "city"]],
      layout: {
        "icon-anchor": "center",
        "text-field": "{name:latin}",
        "text-font": {
          stops: [
            [4, ["Nunito Regular"]],
            [7, ["Nunito Bold"]],
          ],
        },
        "text-max-width": 10,
        "text-size": {
          stops: [
            [4, 14],
            [7, 15],
            [8, 19],
            [16, 22],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "icon-translate": [1, 11],
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-blur": 0,
        "text-halo-color": "rgba(255, 255, 255, 1)",
        "text-halo-width": 2,
      },
    },
    {
      id: "place_label_town",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 10,
      maxzoom: 16,
      filter: ["all", ["==", "$type", "Point"], ["==", "class", "town"]],
      layout: {
        "icon-anchor": "center",
        "text-field": "{name:latin}",
        "text-font": {
          stops: [
            [8, ["Nunito Regular"]],
            [14, ["Nunito Bold"]],
          ],
        },
        "text-max-width": 10,
        "text-size": {
          stops: [
            [8, 15],
            [16, 18],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "icon-translate": [1, 11],
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-blur": 0,
        "text-halo-color": "rgba(255, 255, 255, 1)",
        "text-halo-width": 2,
      },
    },
    {
      id: "place_state-label",
      type: "symbol",
      metadata: { "mapbox:group": "a14c9607bc7954ba1df7205bf660433f" },
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 4,
      filter: ["all", ["==", "class", "state"]],
      layout: {
        "text-field": "{name:latin} {name:nonlatin}",
        "text-font": ["Nunito Semi Bold"],
        "text-max-width": 10,
        "text-size": 13,
        "text-transform": "uppercase",
        visibility: "visible",
      },
      paint: { "text-color": "rgba(0, 0, 0, 1)" },
    },
    {
      id: "place_label_country",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 2,
      filter: ["==", "class", "country"],
      layout: {
        "text-allow-overlap": false,
        "text-field": "{name:latin}",
        "text-font": {
          stops: [
            [3, ["Nunito Regular"]],
            [4, ["Nunito Bold"]],
          ],
        },
        "text-ignore-placement": false,
        "text-max-width": 10,
        "text-padding": 2,
        "text-pitch-alignment": "map",
        "text-size": {
          stops: [
            [3, 14],
            [4, 16],
            [5, 21],
          ],
        },
        "text-transform": "none",
        visibility: "visible",
      },
      paint: {
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-color": "#fff",
        "text-halo-width": 2,
      },
    },
    {
      id: "place_label_continent",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 1,
      maxzoom: 2,
      filter: ["==", "class", "continent"],
      layout: {
        "text-field": "{name:latin}",
        "text-font": ["Nunito Extra Bold"],
        "text-line-height": 1.1,
        "text-max-width": 10,
        "text-size": {
          stops: [
            [3, 18],
            [4, 24],
          ],
        },
        visibility: "visible",
      },
      paint: {
        "text-color": "rgba(0, 0, 0, 1)",
        "text-halo-color": "#fff",
        "text-halo-width": 2,
      },
    },
  ],
  id: "c4268e48-fac9-4478-8120-201224fbd4d8",
};
