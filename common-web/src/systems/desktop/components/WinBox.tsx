import "winbox/dist/css/winbox.min.css"; // required
import "winbox/dist/css/themes/modern.min.css"; // optional
import "winbox/dist/css/themes/white.min.css"; // optional
import WinBoxImport from "react-winbox";
import type { WinBoxPropType } from "react-winbox";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const WinBox2 = (WinBoxImport as any).default ?? (WinBoxImport as any);

export function WinBox(props: WinBoxPropType) {
  return <WinBox2 {...props}></WinBox2>;
}
