// import logo from "./asserts/Tel_Aviv_university_logo.svg";
// import info from "./asserts/info.svg";
import { useToogle } from "../../utils";
import info from "./asserts/info.svg";
import styles from "./title.module.scss";
import { ModalInfo } from "./components";

export const Title = () => {
  const [isInfoWindowVisible, toggleInfoWindow] = useToogle(false);
  return (
    <>
      <div className={styles.title}>
        {/* <img src={logo}></img> */}
        {/* <div className={styles.divider}></div> */}
        <span>Close</span>
        <img src={info} onClick={toggleInfoWindow} className={styles.button} />
      </div>
      {isInfoWindowVisible && <ModalInfo onClose={toggleInfoWindow} />}
    </>
  );
};
