import type { TemplatePageRef } from "@/sysbase/common/components/page/TemplatePage";
import { CreateBO, UpdateBO, VO } from "../options/PostOption";
import { Card } from "antd";

interface PostCardProps {
  vo: VO;
  index: number;
  pageNum: number;
  pageSize: number;
  templatePageRef?: TemplatePageRef<VO, CreateBO, UpdateBO> | null;
}

export function PostCard(props: PostCardProps) {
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
