import Select from "antd/es/select";
import {
  CIRCLE_COLORS,
  LEGEND_COLORS,
  LAYERS_OPTIONS,
} from "./legend-constants";
import styles from "./legend.module.scss";
import { useContext } from "react";
import { MapContext } from "../../map-context";
import { useToogle } from "../../../../utils";
import { ModalInfo } from "../../../title/components";
import info from "../../../title/asserts/info.svg";
import { TLayer } from "../../map-types";

export const Legend = () => {
  const { layer, setLayer } = useContext(MapContext);
  const [isInfoWindowVisible, toggleInfoWindow] = useToogle(false);

  const handleLayerChange = (value: TLayer) => {
    setLayer(value);
  };

  // useEffect(() => {
  //   if (!setLayer) {
  //     return;
  //   }

  //   setLayer(layer);
  // }, [layer, setLayer]);

  return (
    <>
      <div className={styles.panel}>
        <div className={styles.legend}>
          <div className={styles.title}>
            <span>Close</span>
            <img
              src={info}
              onClick={toggleInfoWindow}
              className={styles.button}
            />
          </div>
          {/* <span>Destination:</span> */}
          <div className={styles.row}>
            <div
              className={styles.circle}
              style={{
                backgroundColor: CIRCLE_COLORS[layer],
                borderColor: CIRCLE_COLORS[layer],
              }}
            ></div>
            <Select
              value={layer}
              onChange={handleLayerChange}
              className={styles.selector}
              options={LAYERS_OPTIONS}
            />
          </div>
          <span>Isochones, minutes:</span>
          <div className={styles.row}>
            {Object.keys(LEGEND_COLORS[layer]).map((key) => (
              <div key={key} className={styles.row}>
                <div
                  className={styles.cube}
                  style={{
                    backgroundColor: `${LEGEND_COLORS[layer][key]}99`,
                    borderColor: `${LEGEND_COLORS[layer][key]}99`,
                  }}
                ></div>
                {key}
                <span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {isInfoWindowVisible && <ModalInfo onClose={toggleInfoWindow} />}
    </>
  );
};
