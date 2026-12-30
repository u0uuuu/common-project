import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// 当前安装环境中 Leafer 的传递类型导出无法由默认解析器完整解析。
// 仅为专项检查显式定位已安装的声明文件，不改动应用依赖或生产配置。
const aliases = new Map();
for (const entry of fs.readdirSync("node_modules/.pnpm")) {
  const match = /^(@leafer(?:-ui|-in)?\+[^@]+)@2\.3\.1(?:_|$)/.exec(entry);
  if (!match) continue;
  const name = match[1].replace("+", "/");
  const file = path.resolve(
    "node_modules/.pnpm",
    entry,
    "node_modules",
    name,
    "types/index.d.ts",
  );
  if (fs.existsSync(file)) aliases.set(name, file);
}
aliases.set(
  "leafer-ui",
  path.resolve("node_modules/leafer-ui/types/index.d.ts"),
);
const options = {
  noEmit: true,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
};
const host = ts.createCompilerHost(options);
host.resolveModuleNames = (names, file) =>
  names.map((name) =>
    aliases.has(name)
      ? {
          resolvedFileName: aliases.get(name),
          extension: ts.Extension.Dts,
          isExternalLibraryImport: true,
        }
      : ts.resolveModuleName(name, file, options, host).resolvedModule,
  );
const program = ts.createProgram(
  [
    "src/sysextend/railway/common/dxfview/types/CadViewer.tsx",
    "src/sysextend/railway/common/dxfview/types/CadGeometry.ts",
  ],
  options,
  host,
);
const diagnostics = ts.getPreEmitDiagnostics(program);
if (diagnostics.length) {
  console.error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCanonicalFileName: (file) => file,
      getCurrentDirectory: () => process.cwd(),
      getNewLine: () => "\n",
    }),
  );
  process.exitCode = 1;
} else console.log("PASS: CAD viewer strict TypeScript check.");
