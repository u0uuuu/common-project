import CadViewerPage from "../common/cadviewer/CadViewerPage";
import { DxfViewerPage } from "../common/dxfview/pages/DxfViewerPage";
import { RailMapReview } from "../common/pages/RailMapReview";
import { XmlRailMapReview } from "../common/pages/XmlRailMapReview";
import { TBZKIIMain } from "../system/tbzkii/component/page/TBZKIIMain";

export const railwayRoutes = [
  {
    path: "/railway",
    element: <TBZKIIMain />,
  },
  {
    path: "/RailMapReview",
    element: <RailMapReview />,
  },
  {
    path: "/XmlRailMapReview",
    element: <XmlRailMapReview />,
  },
  {
    path: "/DxfShapePage",
    element: <DxfViewerPage />,
  },
  {
    path: "/CadViewerPage",
    element: <CadViewerPage />,
  },
];
