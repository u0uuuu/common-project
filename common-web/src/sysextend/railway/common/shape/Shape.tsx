import type { ShapePoint } from "./ShapePoint";

export class Shape {
  type: string | null = null;
  name: string | null = null;
  points: ShapePoint[] | null = null;
  curvature: number | null = null;
  lineColorA: number | null = null;
  lineColorR: number | null = null;
  lineColorG: number | null = null;
  lineColorB: number | null = null;
  fillColorA: number | null = null;
  fillColorR: number | null = null;
  fillColorG: number | null = null;
  fillColorB: number | null = null;
  lineStyle: number | null = null;
  lineWidth: number | null = null;
  visible: boolean | null = null;
  closed: boolean | null = null;

  point: ShapePoint | null = null;
  text: string | null = null;
  textAlignment: number | null = null;
  fontSize: number | null = null;
  fontColorA: number | null = null;
  fontColorR: number | null = null;
  fontColorG: number | null = null;
  fontColorB: number | null = null;
  fontStyle: number | null = null;
  fontFamily: string | null = null;

  width: number | null = null;
  height: number | null = null;
  roundRadius: number | null = null;

  startAngle: number | null = null;
  sweepAngle: number | null = null;
  rotation: number | null = null;

  children: Shape[] | null = null;
}
