import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import ts from "typescript";
import * as parser from "dxf-render/parser";
import { createCanvas, CanvasRenderingContext2D, Image } from "canvas";
Object.assign(globalThis, {
  CanvasRenderingContext2D,
  Image,
  PointerEvent: class {},
  DragEvent: class {},
  Path2D: class {},
  devicePixelRatio: 1,
  window: { devicePixelRatio: 1 },
  document: {
    createElement: () => Object.assign(createCanvas(1, 1), { style: {} }),
  },
});
const geometryContext = { exports: {} };
vm.runInNewContext(
  ts.transpileModule(
    fs.readFileSync(
      "src/sysextend/railway/common/dxfview/types/CadGeometry.ts",
      "utf8",
    ),
    { compilerOptions: { target: 99, module: 1 } },
  ).outputText,
  geometryContext,
);
const geometry = geometryContext.exports;
const l = await import("leafer-ui");
l.Platform.canvas = createCanvas(1, 1).getContext("2d");
const ctx = {
  exports: {},
  require: (n) =>
    n === "leafer-ui"
      ? l
      : n === "dxf-render/parser"
        ? parser
        : n === "./CadGeometry"
          ? geometry
          : {},
  console,
  document,
};
vm.runInNewContext(
  ts.transpileModule(
    fs.readFileSync(
      "src/sysextend/railway/common/dxfview/types/CadViewer.tsx",
      "utf8",
    ),
    { compilerOptions: { target: 99, module: 1 } },
  ).outputText,
  ctx,
);
const v = Object.create(ctx.exports.CadViewer.prototype);
v.fontFamilies = new Map();
v.options = {};
v.mapAllUI = new Map();
v.renderReport = { drawn: {}, unsupported: {}, errors: [] };
const data = fs.readFileSync(
  "src/sysextend/railway/common/dxfshape/cad.dxf",
  "utf8",
);
const d = parser.parseDxf(data);
v.dxfObject = d;
v.restoreRenderMetadata(d, data);
const raw = new Map();
let rec = [];
const save = () => {
  const h = rec.find(([k]) => k === 5)?.[1];
  if (h) raw.set(h, rec);
};
const lines = data.split(/\r?\n/);
for (let i = 0; i + 1 < lines.length; i += 2) {
  const k = +lines[i].trim(),
    s = lines[i + 1].trim();
  if (k === 0) {
    save();
    rec = [];
  }
  rec.push([k, s]);
}
save();
const val = (r, k) => +(r.find(([c]) => c === k)?.[1] ?? 0);
const close = (a, b, label) =>
  assert.ok(Math.abs(a - b) < 1e-6, `${label}: ${a} != ${b}`);
function draw(e, depth = 0) {
  const p = new l.Group();
  v.drawEntity(p, e, 1, depth);
  return p.children[0];
}
const all = [
  ...d.entities,
  ...Object.values(d.blocks ?? {}).flatMap((b) => b.entities ?? []),
].filter(Boolean);
const attrs = [
  ...all.filter((e) => e.type === "ATTDEF" || e.type === "ATTRIB"),
  ...all.filter((e) => e.type === "INSERT").flatMap((e) => e.attribs ?? []),
];
let count = 0;
for (const e of attrs) {
  const a = draw(e);
  if (!a) continue;
  const rawEntity = raw.get(e.handle),
    h = val(rawEntity, 72),
    second = h || val(rawEntity, 74);
  const t = a.children[0],
    row = t.textDrawData.rows[0];
  const q = t.getWorldPoint({
    x: row.x + (h === 1 ? row.width / 2 : h === 2 ? row.width : 0),
    y: row.y,
  });
  close(q.x, val(rawEntity, second ? 11 : 10), e.handle + " x");
  close(q.y, -val(rawEntity, second ? 21 : 20), e.handle + " y");
  count++;
}
v.dxfObject = {};
const m = createCanvas(1, 1).getContext("2d");
let cases = 0;
for (const type of ["ATTDEF", "ATTRIB"])
  for (let h = 0; h < 3; h++)
    for (let j = 0; j < 4; j++)
      for (const rotation of [0, 37, 90, 270])
        for (const scale of [0.65, 1, 1.8])
          for (const mirror of [0, 1, 2]) {
            const e = {
              type,
              text: "Hpg12-EL-1050",
              tag: "Hpg12-EL-1050",
              textHeight: 10,
              startPoint: { x: 10, y: 20 },
              endPoint: { x: 120, y: 230 },
              horizontalJustification: h,
              verticalJustification: j,
              rotation,
              scale,
              backwards: mirror === 1,
              mirrored: mirror === 2,
            };
            const a = draw(e),
              t = a.children[0],
              r = t.textDrawData.rows[0];
            m.font = t.textDrawData.font;
            const cap = m.measureText("H").actualBoundingBoxAscent,
              desc = m.measureText("p").actualBoundingBoxDescent;
            const y =
              j === 0
                ? r.y
                : j === 1
                  ? r.y + desc
                  : j === 2
                    ? r.y - cap / 2
                    : r.y - cap;
            const q = t.getWorldPoint({
              x: r.x + (h === 0 ? 0 : h === 1 ? r.width / 2 : r.width),
              y,
            });
            const pos = h || j ? e.endPoint : e.startPoint;
            close(q.x, pos.x, `${type} ${h},${j} x`);
            close(q.y, -pos.y, `${type} ${h},${j} y`);
            cases++;
          }
for (const type of ["ATTDEF", "ATTRIB"]) {
  const a = draw({
      type,
      text: "Hpg",
      tag: "Hpg",
      textHeight: 10,
      startPoint: { x: 0, y: 0 },
      endPoint: { x: 120, y: 230 },
      horizontalJustification: 4,
      rotation: 37,
      scale: 0.7,
    }),
    t = a.children[0],
    r = t.textDrawData.rows[0];
  m.font = t.textDrawData.font;
  const b = m.measureText("Hpg"),
    q = t.getWorldPoint({
      x: r.x + r.width / 2,
      y: r.y + (b.actualBoundingBoxDescent - b.actualBoundingBoxAscent) / 2,
    });
  close(q.x, 120, "Middle x");
  close(q.y, -230, "Middle y");
}
console.log(
  `PASS: ${count} attribute anchors match raw DXF group codes; ${cases} alignment/rotation/scale/mirror cases pass; Middle includes descenders.`,
);
const outer = new l.Group({
  x: 10,
  y: 20,
  rotation: 30,
  scaleX: 2,
  scaleY: 0.5,
});
v.dxfObject = {
  blocks: {
    TEST: {
      position: { x: 10, y: 20 },
      entities: [
        {
          type: "ATTDEF",
          constant: true,
          text: "C",
          tag: "CONST",
          textHeight: 10,
          startPoint: { x: 11, y: 22 },
          endPoint: { x: 11, y: 22 },
          horizontalJustification: 1,
        },
      ],
    },
  },
};
v.drawInsert(
  outer,
  {
    type: "INSERT",
    name: "TEST",
    position: { x: 100, y: 200 },
    rotation: 90,
    xScale: 2,
    yScale: 3,
    attribs: [
      {
        type: "ATTRIB",
        text: "ACTUAL",
        tag: "VALUE",
        textHeight: 10,
        startPoint: { x: 95, y: 198 },
        endPoint: { x: 95, y: 198 },
        horizontalJustification: 2,
      },
    ],
  },
  1,
  0,
);
const anchors = [outer.children[0].children[0].children[0], outer.children[1]],
  expected = [
    [94, -202],
    [95, -198],
  ];
for (let i = 0; i < anchors.length; i++) {
  const a = anchors[i],
    t = a.children[0],
    r = t.textDrawData.rows[0],
    q = t.getWorldPoint({ x: r.x + r.width * (i === 0 ? 0.5 : 1), y: r.y }),
    [x, y] = expected[i],
    rad = Math.PI / 6;
  close(q.x, 10 + x * 2 * Math.cos(rad) - y * 0.5 * Math.sin(rad), "nested x");
  close(q.y, 20 + x * 2 * Math.sin(rad) + y * 0.5 * Math.cos(rad), "nested y");
}
v.dxfObject = {};
for (const h of [3, 5]) {
  const a = draw({
      type: "ATTDEF",
      tag: "11",
      text: "11",
      textHeight: 10,
      startPoint: { x: 10, y: 20 },
      endPoint: { x: 10, y: 120 },
      horizontalJustification: h,
      scale: 0.75,
    }),
    t = a.children[0];
  for (let i = 0; i < 2; i++) {
    t.forceUpdate("bounds");
    const r = t.textDrawData.rows[0],
      start = t.getWorldPoint({ x: r.x, y: r.y }),
      end = t.getWorldPoint({ x: r.x + r.width, y: r.y });
    close(start.x, 10, "fit start x");
    close(start.y, -20, "fit start y");
    close(end.x, 10, "fit end x");
    close(end.y, -120, "fit end y");
  }
}
console.log(
  "PASS: nested block constants, absolute ATTRIB positions, Aligned/Fit and repeated layout.",
);
// 几何计算的独立数值用例。
const bezier = geometry.splinePoints(
  [
    { x: 0, y: 0 },
    { x: 5, y: 10 },
    { x: 10, y: 0 },
  ],
  2,
  [0, 0, 0, 1, 1, 1],
);
close(bezier[16].x, 5, "Bezier midpoint x");
close(bezier[16].y, -5, "Bezier midpoint y");
const rational = geometry.splinePoints(
  [
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
  ],
  2,
  [0, 0, 0, 1, 1, 1],
  [1, Math.SQRT1_2, 1],
);
close(rational[16].x, Math.SQRT1_2, "rational x");
close(rational[16].y, -Math.SQRT1_2, "rational y");
const ellipse = geometry.ellipsePoints(
  { x: 100, y: 200 },
  { x: 10, y: 0 },
  0.5,
  0,
  Math.PI / 2,
  true,
  { x: 0, y: 0, z: -1 },
);
close(ellipse.at(-1).x, 100, "ellipse center unchanged");
close(ellipse.at(-1).y, -195, "ellipse negative normal");
assert.deepEqual(
  Array.from(geometry.dashPattern([0.5, -0.25, 0, -0.25], 2)),
  [1, 0.5, 0.00001, 0.5],
);
assert.equal(geometry.sweep(Infinity, 0), 0);
const square = [
    { x: 0, y: 0 },
    { x: 20, y: 0 },
    { x: 20, y: 20 },
    { x: 0, y: 20 },
  ],
  hole = [
    { x: 5, y: 5 },
    { x: 15, y: 5 },
    { x: 15, y: 15 },
    { x: 5, y: 15 },
  ];
const hatch = {
  type: "HATCH",
  solid: true,
  patternName: "SOLID",
  boundaryPaths: [
    {
      edges: [
        { type: "line", start: square[2], end: square[3] },
        { type: "line", start: square[1], end: square[0] },
        { type: "line", start: square[0], end: square[3] },
        { type: "line", start: square[2], end: square[1] },
      ],
    },
    { polylineVertices: hole },
  ],
};
let loops = v.getHatchLoops(hatch);
assert.equal(loops.length, 2);
close(Math.abs(geometry.signedArea(loops[0])), 400, "joined unordered loop");
const solid = draw(hatch);
assert.equal(solid.windingRule, "evenodd");
assert.equal(v.getHatchLoops({ ...hatch, style: 2 }).length, 1);
const arcHatch = {
  type: "HATCH",
  solid: true,
  patternName: "SOLID",
  boundaryPaths: [
    {
      edges: [
        {
          type: "arc",
          center: { x: 0, y: 0 },
          radius: 10,
          startAngle: 0,
          endAngle: 180,
          ccw: true,
        },
        { type: "line", start: { x: -10, y: 0 }, end: { x: 10, y: 0 } },
      ],
    },
  ],
};
loops = v.getHatchLoops(arcHatch);
assert.equal(loops.length, 1);
close(Math.min(...loops[0].map((p) => p.y)), -10, "hatch degrees to radians");
const patterned = new l.Group();
v.drawEntity(
  patterned,
  {
    ...hatch,
    solid: false,
    patternLines: [
      {
        angle: 0,
        basePoint: { x: 0, y: 0 },
        offset: { x: 0, y: 2 },
        dashes: [],
      },
    ],
  },
  1,
  0,
);
assert.ok(patterned.children.length > 4);
for (const p of patterned.children) {
  const path = p.getPathString();
  assert.ok(!path.includes("NaN"));
}
v.dxfObject = {
  header: { $LWDISPLAY: true, $LTSCALE: 2 },
  tables: {
    layer: {
      layers: {
        L: {
          name: "L",
          visible: true,
          color: 0x00ff00,
          colorIndex: 3,
          lineType: "DASHED",
          lineweight: 50,
        },
      },
    },
    lineType: {
      lineTypes: { DASHED: { name: "DASHED", pattern: [0.5, -0.25] } },
    },
  },
  blocks: {
    B: {
      position: { x: 0, y: 0 },
      entities: [
        {
          type: "LINE",
          handle: "byblock",
          layer: "0",
          colorIndex: 0,
          vertices: [
            { x: 0, y: 0 },
            { x: 10, y: 0 },
          ],
        },
        {
          type: "LINE",
          handle: "bylayer",
          layer: "0",
          colorIndex: 256,
          vertices: [
            { x: 0, y: 1 },
            { x: 10, y: 1 },
          ],
        },
      ],
    },
  },
};
const inserted = draw({
  type: "INSERT",
  handle: "inserted",
  name: "B",
  position: { x: 0, y: 0 },
  layer: "L",
  colorIndex: 1,
});
const children = inserted.children[0].children;
assert.equal(children[0].stroke, "#ff0000");
assert.equal(children[1].stroke, "#00ff00");
close(children[0].strokeWidth, (0.5 * 96) / 25.4, "lineweight mm to px");
assert.deepEqual(Array.from(children[0].dashPattern), [1, 0.5]);
assert.ok(v.getUiElement("inserted"));
const negative = draw({
    type: "CIRCLE",
    center: { x: 2, y: 3, z: 0 },
    radius: 1,
    extrusionDirection: { x: 0, y: 0, z: -1 },
  }),
  circle = negative.children[0];
const cp = circle.getWorldPoint({ x: 1, y: 1 });
close(cp.x, -2, "OCS circle x");
close(cp.y, -3, "OCS circle y");
v.dxfObject = {};
const wide = draw({
  type: "LWPOLYLINE",
  width: 3,
  vertices: [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 10, y: 10 },
  ],
});
close(wide.strokeWidth, 3, "polyline geometric width");
assert.equal(wide.strokeScaleFixed, false);
const face = draw({
  type: "3DFACE",
  edgeFlags: 1,
  vertices: [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 10, y: 10 },
    { x: 0, y: 10 },
  ],
});
assert.equal((face.getPathString().match(/M/g) ?? []).length, 3);
const beforeErrors = v.renderReport.errors.length;
const mixed = new l.Group();
v.drawEntitiesTo(
  mixed,
  [
    { type: "LINE", vertices: [] },
    { type: "CIRCLE", center: { x: 0, y: 0 }, radius: 2 },
  ],
  1,
);
assert.equal(v.renderReport.errors.length, beforeErrors + 1);
assert.equal(mixed.children.length, 1);
v.dxfObject = {
  blocks: {
    LOOP: {
      position: { x: 0, y: 0 },
      entities: [{ type: "INSERT", name: "LOOP", position: { x: 0, y: 0 } }],
    },
  },
};
draw({ type: "INSERT", name: "LOOP", position: { x: 0, y: 0 } });
assert.ok(v.renderReport.errors.some((e) => e.message.includes("16")));
console.log(
  "PASS: rational splines, OCS, negative ellipse normals, hatch contours/holes/patterns, layer and block styles, dashes, widths, hidden face edges, malformed entities and recursion.",
);
v.mapAllUI.clear();
v.renderReport = { drawn: {}, unsupported: {}, errors: [] };
v.dxfObject = d;
const scene = new l.Group();
const started = performance.now();
v.drawEntitiesTo(scene, d.entities, 2);
const bounds = scene.getBounds("box", "inner");
for (const n of Object.values(bounds)) assert.ok(Number.isFinite(n));
assert.equal(
  v.renderReport.errors.length,
  0,
  JSON.stringify(v.renderReport.errors),
);
assert.equal(
  Object.keys(v.renderReport.unsupported).length,
  0,
  JSON.stringify(v.renderReport.unsupported),
);
console.log(
  "PASS: complete sample",
  JSON.stringify(v.getRenderReport()),
  "bounds",
  bounds,
  "milliseconds",
  Math.round(performance.now() - started),
);

// 文字格式、转义字符及解析器遗漏字段。
v.dxfObject = d;
const enlarged =
  d.entities.find((e) => e.handle === "398D9") ??
  Object.values(d.blocks)
    .flatMap((b) => b.entities ?? [])
    .find((e) => e.handle === "398D9");
const enlargedNode = draw(enlarged).children[0];
close(enlargedNode.fontSize, 7, "MTEXT relative height");
const title = draw(d.entities.find((e) => e.handle === "39872"));
close(title.scaleX, 0.7, "MTEXT style width");
assert.equal(
  title.children[0].textDrawData.rows.length,
  1,
  "title should fit its reference rectangle",
);
const colorNode = draw({
  type: "MTEXT",
  text: String.raw`{\C7;LABEL}`,
  height: 10,
  position: { x: 0, y: 0 },
  colorIndex: 2,
}).children[0];
assert.equal(colorNode.fill, "#ffffff");
assert.equal(v.cleanDxfText(String.raw`\U+007B中文\U+007D`), "{中文}");
assert.equal(v.cleanDxfText(String.raw`\\U+4E2D`), String.raw`\U+4E2D`);
assert.equal(v.cleanDxfText("%%123A%%125"), "{A}");
assert.equal(v.cleanDxfText("  label  ", false), "  label  ");
const metadata = {
  entities: [
    { type: "TEXT", handle: "T1", text: "trimmed" },
    {
      type: "MTEXT",
      handle: "T2",
      text: "trimmed",
      directionVector: { x: 1, y: 0 },
    },
  ],
  tables: { layer: { layers: { L: { name: "L" } } } },
};
v.restoreRenderMetadata(
  metadata,
  "0\nLAYER\n2\nL\n370\n50\n0\nTEXT\n5\nT1\n1\n  spaces  \n71\n6\n51\n15\n0\nMTEXT\n5\nT2\n3\n leading \n1\n trailing \n11\n1\n21\n0\n50\n1.5707963267948966\n0\nEOF\n",
);
assert.equal(metadata.entities[0].text, "  spaces  ");
assert.ok(metadata.entities[0].backwards && metadata.entities[0].mirrored);
close(metadata.entities[0].obliqueAngle, 15, "oblique metadata");
assert.equal(metadata.entities[1].text, " leading  trailing ");
close(metadata.entities[1].directionVector.y, 1, "last MTEXT rotation wins");
assert.equal(metadata.tables.layer.layers.L.lineweight, 50);
console.log(
  "PASS: MTEXT height/color/style width/tracking, literal escapes, preserved whitespace and missing parser metadata.",
);

// 显示/隐藏专用回归；不把锁定图层误当成隐藏图层。
let visibilityCases = 0;
const checkVisible = (entity, expected, label) => {
  assert.equal(!!draw(entity), expected, label);
  visibilityCases++;
};
const visibleLine = {
  type: "LINE",
  vertices: [
    { x: 100, y: 100 },
    { x: 110, y: 110 },
  ],
};
const layers = {
  On: { name: "On", visible: true },
  Off: { name: "Off", visible: false },
  Frozen: { name: "Frozen", visible: true, frozen: true },
  Locked: { name: "Locked", visible: true, locked: true },
  DefaultVisible: { name: "DefaultVisible" },
};
v.dxfObject = { tables: { layer: { layers } } };
checkVisible(visibleLine, true, "default entity visible");
checkVisible(
  { ...visibleLine, visible: false },
  false,
  "entity visibility flag",
);
checkVisible(
  { ...visibleLine, inPaperSpace: true },
  false,
  "paper-space entity",
);
for (const [layer, expected] of [
  ["On", true],
  ["OFF", false],
  ["fRoZeN", false],
  ["Locked", true],
  ["DefaultVisible", true],
])
  checkVisible({ ...visibleLine, layer }, expected, `layer ${layer}`);
const attribute = {
  type: "ATTRIB",
  text: "VALUE",
  tag: "TAG",
  textHeight: 10,
  startPoint: { x: 100, y: 100 },
  layer: "On",
};
for (const mode of [0, 1, 2])
  for (const invisible of [false, true]) {
    v.dxfObject.header = { $ATTMODE: mode };
    checkVisible(
      { ...attribute, invisible },
      mode === 2 || (mode === 1 && !invisible),
      `ATTMODE ${mode}, invisible ${invisible}`,
    );
  }
v.dxfObject.header = { $ATTMODE: 2 };
checkVisible(
  { ...attribute, invisible: true, layer: "off" },
  false,
  "ATTMODE on cannot unhide a layer",
);
checkVisible(
  { ...attribute, invisible: true, visible: false },
  false,
  "ATTMODE on cannot override entity visibility",
);
checkVisible(
  { ...attribute, invisible: true, inPaperSpace: true },
  false,
  "ATTMODE on cannot display paper-space attributes",
);
const constant = {
  ...attribute,
  type: "ATTDEF",
  constant: true,
  invisible: true,
};
v.dxfObject.blocks = {
  CONST: { position: { x: 0, y: 0 }, entities: [constant] },
};
const insert = {
  type: "INSERT",
  name: "CONST",
  position: { x: 0, y: 0 },
  layer: "On",
};
checkVisible(insert, true, "ATTMODE on shows hidden constant attributes");
v.dxfObject.header = { $ATTMODE: 1 };
checkVisible(insert, false, "hidden constant leaves no empty block");
v.dxfObject.blocks.CONST.entities = [{ ...constant, invisible: false }];
v.dxfObject.header = { $ATTMODE: 0 };
checkVisible(insert, false, "ATTMODE off hides constants");
v.dxfObject.header = { $ATTMODE: 1 };
checkVisible(insert, true, "normal constant visible");
const template = { ...constant, invisible: false, constant: false };
v.dxfObject.blocks.CONST.entities = [template];
checkVisible(
  insert,
  false,
  "nonconstant ATTDEF template is not an instance value",
);
v.dxfObject.blocks.CONST.entities = [];
checkVisible(
  { ...insert, attribs: [attribute] },
  true,
  "value-only block retains actual attributes",
);
checkVisible(
  { ...insert, attribs: [{ ...attribute, invisible: true }] },
  false,
  "hidden value-only block creates no fit bounds",
);
v.dxfObject.blocks.CONST.entities = [
  { ...visibleLine, layer: "0" },
  { ...visibleLine, layer: "off" },
];
const inherited = draw(insert);
assert.equal(inherited.children[0].children.length, 1);
visibilityCases++;
checkVisible(
  { ...insert, layer: "Off" },
  false,
  "hidden block hides descendants",
);
checkVisible(
  { ...insert, layer: "Frozen" },
  false,
  "frozen block hides descendants",
);
checkVisible(
  { ...attribute, invisible: true, extrusionDirection: { x: 0, y: 0, z: -1 } },
  false,
  "invisible OCS attribute creates no empty plane",
);
checkVisible(
  {
    type: "ARC",
    center: { x: 100, y: 100 },
    radius: 0,
    startAngle: 0,
    endAngle: 1,
    extrusionDirection: { x: 0, y: 0, z: -1 },
  },
  false,
  "empty geometry creates no OCS plane",
);
v.dxfObject = { header: { $PDMODE: 1 } };
checkVisible(
  { type: "POINT", position: { x: 100, y: 100 } },
  false,
  "PDMODE hidden",
);
v.dxfObject.header.$PDMODE = 33;
checkVisible(
  { type: "POINT", position: { x: 100, y: 100 } },
  true,
  "PDMODE circle without center",
);
v.dxfObject = {};
const invisibleLeader = {
  type: "MULTILEADER",
  leaderLineType: 0,
  leaders: [
    {
      lines: [
        {
          vertices: [
            { x: 1, y: 1 },
            { x: 2, y: 2 },
          ],
        },
      ],
      lastLeaderPoint: { x: 2, y: 2 },
      doglegVector: { x: 1, y: 0 },
      doglegLength: 10,
    },
  ],
};
checkVisible(
  invisibleLeader,
  false,
  "invisible leader suppresses dogleg and arrow",
);
checkVisible(
  {
    ...invisibleLeader,
    text: "VISIBLE TEXT",
    textPosition: { x: 5, y: 5 },
    textHeight: 10,
  },
  true,
  "invisible leader line retains annotation text",
);
const reportCopy = v.getRenderReport();
reportCopy.skipped.layerOff = -999;
assert.notEqual(v.getRenderReport().skipped.layerOff, -999);
console.log(
  `PASS: ${visibilityCases} visibility cases: entities, layers, nested blocks, attribute modes, empty fit bounds, points and invisible leader parts.`,
);

// 可选导出：复用实际 Leafer 节点的路径、排版和变换，供人工检查。
if (process.argv.includes("--render")) {
  const output = process.argv[process.argv.indexOf("--render") + 1];
  assert.ok(output, "--render requires an output directory");
  fs.mkdirSync(output, { recursive: true });
  const xml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&apos;",
        })[c],
    );
  const svgNode = (node) => {
    const matrix = node.__local ?? node.__layout;
    const transform = `matrix(${matrix.a} ${matrix.b} ${matrix.c} ${matrix.d} ${matrix.e} ${matrix.f})`;
    let content = "";
    if (node.children) content = node.children.map(svgNode).join("");
    else if (node.__tag === "Text") {
      const style = `font-family="${xml(node.fontFamily)}" font-size="${node.fontSize}" font-weight="${node.fontWeight}" font-style="${node.italic ? "italic" : "normal"}" fill="${xml(node.fill)}"`;
      content = node.__.__textDrawData.rows
        .map((row) =>
          row.data
            ? row.data
                .map(
                  (char) =>
                    `<text x="${char.x}" y="${row.y}" ${style} xml:space="preserve">${xml(char.char)}</text>`,
                )
                .join("")
            : `<text x="${row.x}" y="${row.y}" ${style} xml:space="preserve">${xml(row.text)}</text>`,
        )
        .join("");
    } else {
      const fixed = node.strokeScaleFixed
        ? 'vector-effect="non-scaling-stroke"'
        : "";
      content = `<path d="${xml(node.__tag === "Ellipse" ? `M 0 ${node.height / 2} A ${node.width / 2} ${node.height / 2} 0 1 0 ${node.width} ${node.height / 2} A ${node.width / 2} ${node.height / 2} 0 1 0 0 ${node.height / 2} Z` : l.PathConvert.stringify(l.PathConvert.toCanvasData(node.__.path, true)))}" fill="${xml(node.fill ?? "none")}" fill-rule="${node.windingRule === "evenodd" ? "evenodd" : "nonzero"}" stroke="${xml(node.stroke ?? "none")}" stroke-width="${node.strokeWidth ?? 1}" stroke-linecap="${node.strokeCap ?? "butt"}" stroke-linejoin="${node.strokeJoin ?? "miter"}" ${node.dashPattern ? `stroke-dasharray="${node.dashPattern.join(" ")}"` : ""} ${fixed}/>`;
    }
    return `<g transform="${transform}">${content}</g>`;
  };
  const render = async (name, root, view) => {
    root.updateLayout();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1000" viewBox="${view.x - 20} ${view.y - 20} ${view.width + 40} ${view.height + 40}"><rect x="${view.x - 20}" y="${view.y - 20}" width="${view.width + 40}" height="${view.height + 40}" fill="#10151e"/>${svgNode(root)}</svg>`;
    fs.writeFileSync(`${output}/${name}.svg`, svg);
    const { loadImage } = await import("canvas");
    const bitmap = createCanvas(1800, 1000);
    bitmap.getContext("2d").drawImage(await loadImage(Buffer.from(svg)), 0, 0);
    fs.writeFileSync(`${output}/${name}.png`, bitmap.toBuffer("image/png"));
  };
  await render("cad-sample", scene, bounds);
  v.dxfObject = {
    tables: {
      lineType: {
        lineTypes: {
          DASHED: { name: "DASHED", pattern: [10, -5] },
          DOT: { name: "DOT", pattern: [0, -5] },
        },
      },
    },
  };
  const board = new l.Group();
  const fixtures = [
    [
      "LINE / DASH",
      [
        {
          type: "LINE",
          lineType: "DASHED",
          vertices: [
            { x: 10, y: -30 },
            { x: 170, y: -90 },
          ],
        },
      ],
    ],
    [
      "CIRCLE / ARC",
      [
        { type: "CIRCLE", center: { x: 55, y: -65 }, radius: 35 },
        {
          type: "ARC",
          center: { x: 135, y: -65 },
          radius: 35,
          startAngle: 0,
          endAngle: Math.PI * 1.5,
        },
      ],
    ],
    [
      "ELLIPSE / NORMAL -Z",
      [
        {
          type: "ELLIPSE",
          center: { x: 90, y: -65 },
          majorAxisEndPoint: { x: 65, y: 0 },
          axisRatio: 0.45,
          startAngle: 0,
          endAngle: Math.PI * 1.5,
          extrusionDirection: { x: 0, y: 0, z: -1 },
        },
      ],
    ],
    [
      "POLYLINE / BULGE",
      [
        {
          type: "LWPOLYLINE",
          vertices: [
            { x: 10, y: -80, bulge: 1 },
            { x: 110, y: -80 },
            { x: 170, y: -40 },
          ],
        },
      ],
    ],
    [
      "POLYLINE / WIDTH",
      [
        {
          type: "LWPOLYLINE",
          width: 10,
          vertices: [
            { x: 15, y: -80 },
            { x: 85, y: -25 },
            { x: 160, y: -80 },
          ],
        },
      ],
    ],
    [
      "SOLID / TRIANGLE",
      [
        {
          type: "SOLID",
          points: [
            { x: 15, y: -90 },
            { x: 90, y: -20 },
            { x: 165, y: -90 },
          ],
        },
      ],
    ],
    [
      "HATCH / HOLE",
      [
        {
          ...hatch,
          boundaryPaths: [
            {
              polylineVertices: [
                { x: 10, y: -20 },
                { x: 170, y: -20 },
                { x: 170, y: -100 },
                { x: 10, y: -100 },
              ],
            },
            {
              polylineVertices: [
                { x: 55, y: -40 },
                { x: 125, y: -40 },
                { x: 125, y: -80 },
                { x: 55, y: -80 },
              ],
            },
          ],
        },
      ],
    ],
    [
      "HATCH / PATTERN",
      [
        {
          type: "HATCH",
          solid: false,
          patternName: "ANSI31",
          boundaryPaths: [
            {
              polylineVertices: [
                { x: 10, y: -20 },
                { x: 170, y: -20 },
                { x: 170, y: -100 },
                { x: 10, y: -100 },
              ],
            },
          ],
          patternLines: [
            {
              angle: 45,
              basePoint: { x: 0, y: 0 },
              offset: { x: -6, y: 6 },
              dashes: [],
            },
          ],
        },
      ],
    ],
    [
      "SPLINE / NURBS",
      [
        {
          type: "SPLINE",
          degree: 2,
          controlPoints: [
            { x: 10, y: -90 },
            { x: 90, y: 30 },
            { x: 170, y: -90 },
          ],
          knotValues: [0, 0, 0, 1, 1, 1],
        },
      ],
    ],
    [
      "LEADER / ARROW",
      [
        {
          type: "LEADER",
          vertices: [
            { x: 15, y: -95 },
            { x: 90, y: -30 },
            { x: 170, y: -30 },
          ],
          arrowHeadFlag: 1,
          arrowSize: 20,
        },
      ],
    ],
    [
      "MTEXT / FORMAT",
      [
        {
          type: "MTEXT",
          position: { x: 90, y: -30 },
          height: 16,
          attachmentPoint: 2,
          width: 160,
          text: String.raw`{\H1.4x;\C3;CAD text\P12-EL-1050}`,
        },
      ],
    ],
    [
      "3DFACE / HIDDEN EDGE",
      [
        {
          type: "3DFACE",
          edgeFlags: 2,
          vertices: [
            { x: 15, y: -25 },
            { x: 165, y: -25 },
            { x: 165, y: -95 },
            { x: 15, y: -95 },
          ],
        },
      ],
    ],
  ];
  fixtures.forEach(([label, entities], index) => {
    const cell = new l.Group({
      x: (index % 4) * 220,
      y: Math.floor(index / 4) * 160,
    });
    cell.add(
      new l.Text({
        text: label,
        fontSize: 12,
        fontFamily: "Arial",
        fill: "#9eb2ca",
        autoSizeAlign: false,
      }),
    );
    v.drawEntitiesTo(cell, entities, 2);
    board.add(cell);
  });
  await render("cad-elements", board, { x: 0, y: 0, width: 870, height: 470 });
  console.log("Rendered sample and element comparison board:", output);
}
const repeatedFlags = {
  entities: [
    { type: "ATTDEF", handle: "FLAGS", invisible: false, constant: false },
  ],
};
v.restoreRenderMetadata(
  repeatedFlags,
  "0\nATTDEF\n5\nFLAGS\n70\n3\n100\nAcDbXrecord\n70\n0\n0\nEOF\n",
);
assert.equal(repeatedFlags.entities[0].invisible, true);
assert.equal(repeatedFlags.entities[0].constant, true);
console.log(
  "PASS: repeated attribute group 70 does not overwrite the original visibility flags.",
);
// 回归：右下角框外的假三角形来自四个未闭合的 HATCH。
v.dxfObject = d;
for (const handle of ["21E01", "21E4B", "21E54", "21E55"]) {
  const source = d.entities.find((e) => e.handle === handle);
  assert.ok(source);
  assert.equal(
    v.getHatchLoops(source).length,
    0,
    `${handle} must not invent a closed contour`,
  );
  const parent = new l.Group();
  v.drawEntity(parent, source, 1, 0);
  assert.equal(
    parent.children.length,
    0,
    `${handle} must not affect fit bounds`,
  );
}
assert.equal(
  geometry.joinEdges([
    [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
    ],
    [
      { x: 10, y: 0 },
      { x: 10, y: 10 },
    ],
  ]).length,
  0,
);
assert.equal(
  geometry.joinEdges([
    [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
    ],
    [
      { x: 10, y: 0 },
      { x: 10, y: 10 },
    ],
    [
      { x: 10, y: 10 },
      { x: 0, y: 0 },
    ],
  ]).length,
  1,
);
assert.ok(
  bounds.y + bounds.height < -1700,
  "fit bounds exclude the malformed hatches below the frame",
);
console.log(
  "PASS: four malformed sample hatches no longer create outside-frame triangles or inflate fit bounds.",
);
