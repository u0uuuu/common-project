import { XmlShapeData } from "../xmlshape/XmlShapeData";
import { XmlRailMap } from "../components/XmlRailMap";

export function XmlRailMapReview() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <XmlRailMap
        xmlShapeData={XmlShapeData}
        allowDrag={true}
        allowZoom={true}
      />
    </div>
  );
}
