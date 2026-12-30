/* tslint:disable */
/* eslint-disable */

/**
 * React owns the canvas and input; this owns only the read-only GPU view.
 */
export class CadCanvas {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    backend(): string;
    batch_count(): number;
    clear(): void;
    static create(canvas: HTMLCanvasElement, webgl_only?: boolean | null): Promise<CadCanvas>;
    entity_count(): number;
    fit(): void;
    load(bytes: Uint8Array, name: string): number;
    pan(dx: number, dy: number): void;
    render(): void;
    resize(width: number, height: number, dpr: number): void;
    zoom(factor: number, x: number, y: number): void;
}

export function register_font(name: string, bytes: Uint8Array): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_cadcanvas_free: (a: number, b: number) => void;
    readonly cadcanvas_backend: (a: number, b: number) => void;
    readonly cadcanvas_batch_count: (a: number) => number;
    readonly cadcanvas_clear: (a: number, b: number) => void;
    readonly cadcanvas_create: (a: number, b: number) => number;
    readonly cadcanvas_entity_count: (a: number) => number;
    readonly cadcanvas_fit: (a: number, b: number) => void;
    readonly cadcanvas_load: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly cadcanvas_pan: (a: number, b: number, c: number, d: number) => void;
    readonly cadcanvas_render: (a: number, b: number) => void;
    readonly cadcanvas_resize: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly cadcanvas_zoom: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly register_font: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly __wasm_bindgen_func_elem_12084: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_12086: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_2655: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_2655_17: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_2655_18: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_2656: (a: number, b: number, c: number) => void;
    readonly __wasm_bindgen_func_elem_2656_16: (a: number, b: number, c: number) => void;
    readonly __wbindgen_export: (a: number, b: number) => number;
    readonly __wbindgen_export2: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_export3: (a: number) => void;
    readonly __wbindgen_export4: (a: number, b: number) => void;
    readonly __wbindgen_add_to_stack_pointer: (a: number) => number;
    readonly __wbindgen_export5: (a: number, b: number, c: number) => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
