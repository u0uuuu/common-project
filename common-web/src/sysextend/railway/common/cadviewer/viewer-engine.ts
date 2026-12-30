export type CadSource = File | Blob | ArrayBuffer | Uint8Array | string;
export const MAX_BYTES = 256 * 1024 * 1024;

export interface CanvasEngine {
  backend(): string;
  resize(width: number, height: number, dpr: number): void;
  load(bytes: Uint8Array, name: string): number;
  clear(): void;
  fit(): void;
  pan(dx: number, dy: number): void;
  zoom(factor: number, x: number, y: number): void;
  render(): void;
  entity_count(): number;
  batch_count(): number;
  free(): void;
}

export interface ViewerModule {
  default(): Promise<unknown>;
  CadCanvas: { create(canvas: HTMLCanvasElement, webglOnly?: boolean): Promise<CanvasEngine> };
  register_font(name: string, bytes: Uint8Array): void;
}

const modules = new Map<string, Promise<ViewerModule>>();
const fonts = new WeakMap<ViewerModule, Map<string, Promise<void>>>();

export function loadEngine(url: string): Promise<ViewerModule> {
  const absolute = new URL(url, window.location.href).href;
  let pending = modules.get(absolute);
  if (!pending) {
    pending = (async () => {
      const module = await import(/* @vite-ignore */ absolute) as ViewerModule;
      await module.default();
      return module;
    })().catch(error => { modules.delete(absolute); throw error; });
    modules.set(absolute, pending);
  }
  return pending;
}

export async function loadChineseFont(module: ViewerModule, url: string): Promise<void> {
  const absolute = new URL(url, window.location.href).href;
  let cache = fonts.get(module);
  if (!cache) { cache = new Map(); fonts.set(module, cache); }
  let pending = cache.get(absolute);
  if (!pending) {
    pending = (async () => {
      const response = await fetch(absolute);
      if (!response.ok) throw new Error(`宋体加载失败：HTTP ${response.status}，请检查 fontUrl`);
      if (Number(response.headers.get('Content-Length')) > 32 * 1024 * 1024) throw new Error('字体不能超过 32 MB');
      const blob = await response.blob();
      if (!blob.size || blob.size > 32 * 1024 * 1024) throw new Error('无效字体或字体超过 32 MB');
      module.register_font('simsun', new Uint8Array(await blob.arrayBuffer()));
    })().catch(error => { cache.delete(absolute); throw error; });
    cache.set(absolute, pending);
  }
  return pending;
}

/** Legacy/UTF-8 text and DXF Unicode escapes need more than ASCII stroke glyphs. */
export function needsChineseFont(bytes: Uint8Array): boolean {
  for (let index = 0; index < bytes.length; index++) {
    const byte = bytes[index];
    if (byte >= 128 || (byte === 92 && bytes[index + 1] === 85 && bytes[index + 2] === 43)) return true;
  }
  return false;
}

export function sourceName(file: CadSource, supplied?: string): string {
  if (supplied) return supplied;
  if (file instanceof File) return file.name;
  if (typeof file === 'string') return decodeURIComponent(new URL(file, window.location.href).pathname.split('/').pop() || 'Drawing.dxf');
  return 'Drawing.dxf';
}

export async function readSource(file: CadSource, signal: AbortSignal): Promise<Uint8Array> {
  signal.throwIfAborted();
  let bytes: Uint8Array;
  if (typeof file === 'string') {
    const response = await fetch(file, { signal });
    if (!response.ok) throw new Error(`图纸下载失败：HTTP ${response.status}`);
    if (Number(response.headers.get('Content-Length')) > MAX_BYTES) throw new Error('图纸不能超过 256 MB');
    const blob = await response.blob();
    if (blob.size > MAX_BYTES) throw new Error('图纸不能超过 256 MB');
    bytes = new Uint8Array(await blob.arrayBuffer());
  } else if (file instanceof Blob) {
    if (file.size > MAX_BYTES) throw new Error('图纸不能超过 256 MB');
    bytes = new Uint8Array(await file.arrayBuffer());
  } else {
    if (file.byteLength > MAX_BYTES) throw new Error('图纸不能超过 256 MB');
    bytes = file instanceof Uint8Array ? file.slice() : new Uint8Array(file.slice(0));
  }
  signal.throwIfAborted();
  if (!bytes.byteLength) throw new Error('图纸文件为空');
  return bytes;
}
