import type { DxfVertex } from "dxf-render/parser";

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
export type Point = { x: number; y: number };
/** 将 DXF 的 Y 轴向上坐标转换为画布的 Y 轴向下坐标。 */
export const canvasPoint = (p: DxfVertex): Point => ({ x: p.x, y: -p.y });
/** 判断点是否存在且横纵坐标均为有限数值。 */
export const finitePoint = (p?: Point): p is Point =>
  !!p && Number.isFinite(p.x) && Number.isFinite(p.y);

/** 按指定方向计算圆弧扫掠角，起终角相等时按整圆处理。 */
export function sweep(start: number, end: number, ccw = true) {
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 0;
  const delta = end - start;
  if (Math.abs(delta) >= TAU - 1e-9 || Math.abs(delta) < 1e-12)
    return ccw ? TAU : -TAU;
  return ccw ? ((delta % TAU) + TAU) % TAU : -(((-delta % TAU) + TAU) % TAU);
}

/** 按任意轴算法，从法向量构建正交的 OCS 坐标轴。 */
export function ocsAxes(normal: DxfVertex = { x: 0, y: 0, z: 1 }) {
  const length = Math.hypot(normal.x, normal.y, normal.z ?? 1);
  if (!(length > 0)) throw new Error("无效的 OCS 法向量");
  const n = {
    x: normal.x / length,
    y: normal.y / length,
    z: (normal.z ?? 1) / length,
  };
  const nearPole = Math.abs(n.x) < 1 / 64 && Math.abs(n.y) < 1 / 64;
  const x = nearPole ? { x: n.z, y: 0, z: -n.x } : { x: -n.y, y: n.x, z: 0 };
  const size = Math.hypot(x.x, x.y, x.z);
  x.x /= size;
  x.y /= size;
  x.z /= size;
  const y = {
    x: n.y * x.z - n.z * x.y,
    y: n.z * x.x - n.x * x.z,
    z: n.x * x.y - n.y * x.x,
  };
  return { x, y, n };
}

/** 根据 OCS 法向量和高程，生成适用于画布坐标的二维仿射矩阵。 */
export function ocsMatrix(normal?: DxfVertex, elevation = 0) {
  const { x, y, n } = ocsAxes(normal);
  // 输入和输出都采用画布坐标 (x, -y)，即 F * OCS * F。
  return {
    a: x.x,
    b: -x.y,
    c: -y.x,
    d: y.y,
    e: n.x * elevation,
    f: -n.y * elevation,
  };
}

/** 按圆心、半径和弧度角采样圆弧，返回画布坐标点。 */
export function arcPoints(
  center: DxfVertex,
  radius: number,
  start: number,
  end: number,
  ccw = true,
): Point[] {
  const span = sweep(start, end, ccw);
  if (!finitePoint(center) || !Number.isFinite(radius) || radius <= 0 || !span)
    return [];
  const steps = Math.max(8, Math.ceil(Math.abs(span) / (Math.PI / 90)));
  return Array.from(
    { length: steps + 1 } /** 按采样序号计算圆弧上的坐标，翻转 Y 轴。 */,
    (_, i) => {
      const angle = start + (span * i) / steps;
      return {
        x: center.x + radius * Math.cos(angle),
        y: -center.y - radius * Math.sin(angle),
      };
    },
  );
}

/** 根据 WCS 长轴、轴比和法向量采样椭圆弧，返回画布坐标点。 */
export function ellipsePoints(
  center: DxfVertex,
  major: DxfVertex,
  ratio: number,
  start: number,
  end: number,
  ccw = true,
  normal: DxfVertex = { x: 0, y: 0, z: 1 },
): Point[] {
  const span = sweep(start, end, ccw);
  if (!finitePoint(center) || !finitePoint(major) || !(ratio > 0) || !span)
    return [];
  const { n } = ocsAxes(normal);
  // ELLIPSE 的中心和长轴是 WCS，短轴由法向量叉乘长轴得到，不能整体镜像中心。
  const minor = {
    x: (n.y * (major.z ?? 0) - n.z * major.y) * ratio,
    y: (n.z * major.x - n.x * (major.z ?? 0)) * ratio,
  };
  const steps = Math.max(16, Math.ceil(Math.abs(span) / (Math.PI / 90)));
  return Array.from(
    { length: steps + 1 } /** 按椭圆参数角计算长短轴分量，转换为画布坐标。 */,
    (_, i) => {
      const t = start + (span * i) / steps;
      return {
        x: center.x + major.x * Math.cos(t) + minor.x * Math.sin(t),
        y: -center.y - major.y * Math.cos(t) - minor.y * Math.sin(t),
      };
    },
  );
}

/** 采样多段线的直线段和 bulge 圆弧段，支持首尾闭合。 */
export function polylinePoints(vertices: DxfVertex[], closed = false): Point[] {
  if (!vertices.length) return [];
  const result = [canvasPoint(vertices[0])];
  for (let i = 0; i < vertices.length - (closed ? 0 : 1); i++) {
    const a = vertices[i],
      b = vertices[(i + 1) % vertices.length];
    const bulge = a.bulge ?? 0;
    const chord = Math.hypot(b.x - a.x, b.y - a.y);
    if (Math.abs(bulge) < 1e-12 || chord < 1e-12) {
      result.push(canvasPoint(b));
      continue;
    }
    const offset = (chord * (1 - bulge * bulge)) / (4 * bulge);
    const center = {
      x: (a.x + b.x) / 2 - ((b.y - a.y) / chord) * offset,
      y: (a.y + b.y) / 2 + ((b.x - a.x) / chord) * offset,
    };
    const start = Math.atan2(a.y - center.y, a.x - center.x);
    const points = arcPoints(
      center,
      Math.hypot(a.x - center.x, a.y - center.y),
      start,
      start + 4 * Math.atan(bulge),
      bulge > 0,
    );
    result.push(...points.slice(1));
  }
  return result;
}

/** 按非零节点区间采样有理 B 样条，保留节点连接处的尖点。 */
export function splinePoints(
  control: DxfVertex[],
  degree: number,
  knots: number[],
  weights?: number[],
): Point[] {
  const count = control.length;
  if (
    degree < 1 ||
    degree >= count ||
    knots.length !== count + degree + 1 ||
    control.some(/** 检查控制点是否包含无效坐标。 */ (p) => !finitePoint(p))
  )
    return [];
  if (
    knots.some(
      /** 检查节点值是否有限且按非递减顺序排列。 */
      (k, i) => !Number.isFinite(k) || (i > 0 && k < knots[i - 1]),
    )
  )
    return [];
  /** 使用齐次坐标 De Boor 插值，求指定节点区间内的样条点。 */
  const evaluate = (u: number, span: number): Point => {
    const d = Array.from(
      { length: degree + 1 } /** 将当前区间的控制点转换为带权齐次坐标。 */,
      (_, j) => {
        const index = span - degree + j,
          w = weights?.[index] ?? 1;
        return [control[index].x * w, control[index].y * w, w];
      },
    );
    for (let r = 1; r <= degree; r++)
      for (let j = degree; j >= r; j--) {
        const i = span - degree + j;
        const den = knots[i + degree - r + 1] - knots[i];
        const t = den ? (u - knots[i]) / den : 0;
        d[j] = d[j].map(
          /** 按当前插值系数更新齐次坐标的各个分量。 */
          (value, axis) => (1 - t) * d[j - 1][axis] + t * value,
        );
      }
    return { x: d[degree][0] / d[degree][2], y: -d[degree][1] / d[degree][2] };
  };
  const result: Point[] = [];
  const steps = Math.max(4, Math.min(32, Math.floor(2048 / count)));
  for (let span = degree; span < count; span++) {
    if (knots[span + 1] <= knots[span]) continue;
    for (let i = result.length ? 1 : 0; i <= steps; i++) {
      const p = evaluate(
        knots[span] + ((knots[span + 1] - knots[span]) * i) / steps,
        span,
      );
      if (finitePoint(p)) result.push(p);
    }
  }
  return result;
}

/** 将有效采样点转换为 M/L 路径，按需添加闭合标记。 */
export function pointsPath(points: Point[], closed = false) {
  if (
    !points.length ||
    points.some(/** 检查路径点是否包含无效坐标。 */ (p) => !finitePoint(p))
  )
    return "";
  return (
    points
      .map(
        /** 将首点编码为移动指令，其余点编码为直线指令。 */
        (p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`,
      )
      .join(" ") + (closed ? " Z" : "")
  );
}

/** 按端点容差连接乱序边，只返回实际闭合的轮廓。 */
export function joinEdges(edges: Point[][]): Point[][] {
  const remaining = edges
    .filter(
      /** 保留至少含两个有效端点的边。 */
      (e) => e.length >= 2 && e.every(finitePoint),
    )
    .map(/** 复制边的点序列，避免连接和反转时修改输入数组。 */ (e) => [...e]);
  const result: Point[][] = [];
  /** 按坐标距离容差判断两个端点是否重合。 */
  const near = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y) < 1e-5;
  while (remaining.length) {
    const chain = remaining.shift()!;
    while (!near(chain[0], chain[chain.length - 1])) {
      const last = chain[chain.length - 1];
      const next = remaining.findIndex(
        /** 查找任一端点与当前链尾相接的下一条边。 */
        (e) => near(last, e[0]) || near(last, e[e.length - 1]),
      );
      if (next < 0) break;
      const edge = remaining.splice(next, 1)[0];
      if (!near(last, edge[0])) edge.reverse();
      chain.push(...edge.slice(1));
    }
    // 不得用 Z 强行封闭断开的边链，否则会制造 CAD 中不存在的填充三角形。
    if (chain.length >= 3 && near(chain[0], chain[chain.length - 1]))
      result.push(chain);
  }
  return result;
}

/** 使用鞋带公式计算轮廓有向面积，其符号表示点序方向。 */
export function signedArea(loop: Point[]) {
  return (
    loop.reduce(
      /** 累计当前边对轮廓有向面积的贡献。 */
      (area, p, i) => {
        const q = loop[(i + 1) % loop.length];
        return area + p.x * q.y - q.x * p.y;
      },
      0,
    ) / 2
  );
}

/** 使用射线交点奇偶规则判断点是否位于轮廓内部。 */
export function containsPoint(loop: Point[], p: Point) {
  let inside = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const a = loop[i],
      b = loop[j];
    if (
      a.y > p.y !== b.y > p.y &&
      p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x
    )
      inside = !inside;
  }
  return inside;
}

/** 将 DXF 划线、间隙和点转换为 Canvas 虚线长度数组。 */
export function dashPattern(
  pattern: number[],
  scale: number,
): number[] | undefined {
  if (
    !pattern.length ||
    pattern.some(
      /** 检查线型是否包含非有限长度。 */
      (n) => !Number.isFinite(n),
    ) ||
    !Number.isFinite(scale) ||
    !(scale > 0)
  )
    return undefined;
  const runs: { draw: boolean; length: number }[] = [];
  for (const n of pattern) {
    const draw = n >= 0,
      length = n === 0 ? 1e-5 : Math.abs(n) * scale;
    if (runs.length && runs[runs.length - 1].draw === draw)
      runs[runs.length - 1].length += length;
    else runs.push({ draw, length });
  }
  if (
    !runs.some(/** 判断是否存在间隙，无间隙时使用连续实线。 */ (r) => !r.draw)
  )
    return undefined;
  if (!runs[0].draw) runs.unshift({ draw: true, length: 0 });
  if (runs[runs.length - 1].draw) runs.push({ draw: false, length: 0 });
  return runs.map(/** 提取合并后各段的长度，生成虚线配置。 */ (r) => r.length);
}
