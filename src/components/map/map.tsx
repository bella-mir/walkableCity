import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import maplibregl from "maplibre-gl";
import {
  Map,
  MapRef,
  NavigationControl,
  GeolocateControl,
  Source,
  Layer,
  Popup,
} from "react-map-gl";
import * as turf from "turf";
import { Legend } from "./components";
import { MapContext } from "./map-context";
import { TLayer, TUserCoordinates } from "./map-types";
import {
  customStyle,
  fillForPoints,
  isochronesData,
  pointsData,
  stylesForIsochrones,
} from "./map-constants";

export const MapPage = () => {
  const mapRef = useRef<MapRef>(null);
  const API_KEY: string = "GU4MPQ5iNxp41sph03wQ";

  const [layer, setLayer] = useState<TLayer>("kindergardens");
  const [userLocation, setUserLocation] = useState<TUserCoordinates>(null);
  const [accessibilityMins, setAccessibilityMins] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (!userLocation || !mapRef.current) {
      return;
    }

    const features = isochronesData[layer].features;

    const userPoint = turf.point([
      userLocation.longitude,
      userLocation.latitude,
    ]);

    const selectedByPolygons = features?.reduce((memo, feature) => {
      try {
        if (feature.geometry && turf.intersect(feature, userPoint)) {
          memo.push(feature.properties);
        }
      } catch (err) {
        console.error("Intersection error:", err);
      }
      return memo;
    }, [] as unknown[]);

    const minAA_MINS = selectedByPolygons?.reduce((min, obj) => {
      //@ts-expect-error weird
      return obj.AA_MINS < min ? obj.AA_MINS : min;
    }, Infinity);

    setAccessibilityMins(minAA_MINS as number);
  }, [layer, userLocation]);

  // Handle map click event to get clicked coordinates
  const handleMapClick = (event: maplibregl.MapMouseEvent) => {
    const coordinates = event.lngLat;
    const userCoords = {
      latitude: coordinates.lat,
      longitude: coordinates.lng,
    };

    setUserLocation(userCoords);
  };

  const handleMouseMove = () => {
    if (mapRef.current) {
      mapRef.current.getCanvas().style.cursor = "pointer";
    }
  };

  const handleMouseLeave = () => {
    if (mapRef.current) {
      mapRef.current.getCanvas().style.cursor = "";
    }
  };

  return (
    <>
      <MapContext.Provider value={{ layer, setLayer }}>
        <Map
          //@ts-expect-error weird
          mapLib={maplibregl}
          mapStyle={`https://api.maptiler.com/maps/eaff1a83-87df-4613-b0df-861147bdf56e/style.json?key=${API_KEY}`}
          style={{ width: "100vw", height: "100vh" }}
          initialViewState={{
            latitude: 51.0504,
            longitude: 13.7373,
            zoom: 12,
          }}
          ref={mapRef}
          maxZoom={15}
          minZoom={9}
          //@ts-expect-error weird
          onClick={handleMapClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <NavigationControl showCompass={false} position={"bottom-right"} />
          <GeolocateControl
            position="bottom-right"
            onGeolocate={(event) => {
              const { latitude, longitude } = event.coords;
              const userCoords = { latitude, longitude };
              setUserLocation(userCoords as TUserCoordinates);
            }}
          />

          {layer === "libraries" && (
            <>
              <Source
                id={`${layer}_iso`}
                type="geojson"
                data={isochronesData[layer]}
              >
                <Layer {...stylesForIsochrones[layer]} />
              </Source>
              <Source id={layer} type="geojson" data={pointsData[layer]}>
                <Layer
                  id={`${layer}-points`}
                  type="circle"
                  source={layer}
                  paint={{
                    "circle-radius": 6,
                    "circle-color": fillForPoints[layer],
                    "circle-opacity": 1,
                    "circle-stroke-width": 1,
                    "circle-stroke-color": "grey",
                  }}
                />
              </Source>
            </>
          )}
          {layer === "schools" && (
            <>
              <Source
                id={`${layer}_iso`}
                type="geojson"
                data={isochronesData[layer]}
              >
                <Layer {...stylesForIsochrones[layer]} />
              </Source>
              <Source id={layer} type="geojson" data={pointsData[layer]}>
                <Layer
                  id={`${layer}-points`}
                  type="circle"
                  source={layer}
                  paint={{
                    "circle-radius": 6,
                    "circle-color": fillForPoints[layer],
                    "circle-opacity": 1,
                    "circle-stroke-width": 1,
                    "circle-stroke-color": "grey",
                  }}
                />
              </Source>
            </>
          )}
          {layer === "kindergardens" && (
            <>
              <Source
                id={`${layer}_iso`}
                type="geojson"
                data={isochronesData[layer]}
              >
                <Layer {...stylesForIsochrones[layer]} />
              </Source>
              <Source id={layer} type="geojson" data={pointsData[layer]}>
                <Layer
                  id={`${layer}-points`}
                  type="circle"
                  source={layer}
                  paint={{
                    "circle-radius": 6,
                    "circle-color": fillForPoints[layer],
                    "circle-opacity": 1,
                    "circle-stroke-width": 1,
                    "circle-stroke-color": "grey",
                  }}
                />
              </Source>
            </>
          )}

          {/* Custom Tiles Layer */}
          <Source type="vector" url={customStyle.sources.openmaptiles.url}>
            {customStyle.layers.map((layer) => (
              //@ts-expect-error weird
              <Layer {...layer} />
            ))}
          </Source>

          {userLocation && (
            <Source
              id="clicked-point"
              type="geojson"
              data={{
                type: "FeatureCollection",
                features: [
                  {
                    type: "Feature",
                    geometry: {
                      type: "Point",
                      coordinates: [
                        userLocation.longitude,
                        userLocation.latitude,
                      ],
                    },
                    properties: [],
                  },
                ],
              }}
            >
              <Layer
                id="clicked-point-layer"
                type="circle"
                source="clicked-point"
                paint={{
                  "circle-radius": 6,
                  "circle-color": "red",
                }}
              />
            </Source>
          )}

          {userLocation && (
            <Popup
              longitude={userLocation.longitude}
              latitude={userLocation.latitude}
              onClose={() => setUserLocation(null)}
              maxWidth="300px"
              style={{
                borderRadius: "50px",
              }}
            >
              <div>
                <p>
                  {accessibilityMins &&
                  [5, 10, 15].includes(accessibilityMins) ? (
                    <>
                      You are within a{" "}
                      <strong style={{ fontSize: "20px" }}>
                        {accessibilityMins}
                      </strong>
                      -minute accessibility to{" "}
                      <strong style={{ fontSize: "20px" }}>{layer}</strong>
                    </>
                  ) : (
                    <>
                      You are{" "}
                      <strong style={{ fontSize: "20px" }}>outside</strong> the
                      walkability zone to{" "}
                      <strong style={{ fontSize: "20px" }}>{layer}</strong>
                    </>
                  )}
                </p>

                <p style={{ width: "100%" }}>
                  Longitude: {userLocation.longitude.toFixed(2)}, Latitude:{" "}
                  {userLocation.latitude.toFixed(2)}
                </p>
              </div>
            </Popup>
          )}
        </Map>

        <Legend />
      </MapContext.Provider>
    </>
  );
};
