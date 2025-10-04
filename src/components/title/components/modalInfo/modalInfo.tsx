import Modal from "antd/es/modal/Modal";

interface IModalInfoProps {
  onClose: () => void;
}

export const ModalInfo = ({ onClose }: IModalInfoProps) => {
  return (
    <Modal
      open={true}
      title="About the project"
      footer={null}
      onCancel={onClose}
      width={520}
    >
      <p>
        This is an Android application developed during the class{" "}
        <strong>
          <a
            href="https://tu-dresden.de/en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mobile Cartography
          </a>
        </strong>
        , TU Dresden, winter semester '24-25 by <strong>Bella Mironova</strong>.
      </p>

      <p>
        It is a prototype of an app that will be improved in the near future. As
        of <strong>26/01/2025</strong>, the app displays three categories of
        objects in Dresden: kindergartens, schools, and libraries, along with
        the accessibility zones (5, 10, and 15 minutes by foot). The data used
        comes from{" "}
        <a
          href="https://www.openstreetmap.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>OpenStreetMap (OSM)</strong>
        </a>
        , though please note that it may not be fully comprehensive.
      </p>

      <p>
        Based on the user’s location or a selected point on the map, a popup
        window will appear, indicating whether the point is within the
        accessibility zone for the selected category or not.
      </p>

      <p>
        The base map is based on the{" "}
        <a
          href="https://maptiler.com/maps/toner/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>Toner map style from MapTiler</strong>
        </a>
        . You can get more information at the public repository on{" "}
        <a
          href="https://github.com/bella-mir/closeDresden"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>GitHub</strong>
        </a>
        .
      </p>
    </Modal>
  );
};
