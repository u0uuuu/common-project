import { CodeHighlighter, Mermaid } from "@ant-design/x";
import type { ComponentProps } from "@ant-design/x-markdown";

export function Code(props: ComponentProps) {
  const { className, children } = props;
  const lang = className?.match(/language-(\w+)/)?.[1] || "";
  if (lang != "") {
    // console.log("lang", lang);
  }

  if (typeof children !== "string") return null;
  if (lang.toLowerCase() == "mermaid") {
    return <Mermaid>{children}</Mermaid>;
  } else if (lang.toLowerCase() == "markdown") {
    return children;
  }
  return <CodeHighlighter lang={lang}>{children}</CodeHighlighter>;
}
