import { shapeData } from "../../system/tbzkii/railmap/RailMapShapeData";
import { RailMap } from "../components/RailMap";

export function RailMapReview() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <RailMap shapeData={shapeData} allowDrag={true} allowZoom={true} />
    </div>
  );
}
