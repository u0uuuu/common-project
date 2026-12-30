import type { TemplatePageRef } from "@/sysbase/common/components/page/TemplatePage";
import { CreateBO, UpdateBO, VO } from "../options/SysPostOption";
import { Card } from "antd";

interface SysPostCardProps {
  vo: VO;
  index: number;
  pageNum: number;
  pageSize: number;
  templatePageRef?: TemplatePageRef<VO, CreateBO, UpdateBO> | null;
}

export function SysPostCard(props: SysPostCardProps) {
  const { vo, index, pageNum, pageSize } = props;

  return (
    <>
      <Card
        style={{
          width: "100%",
        }}
        title={(pageNum - 1) * pageSize + index + 1 + ". " + vo.name}
        hoverable
      >
        {vo.name}
      </Card>
    </>
  );
}
