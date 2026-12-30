import { Card1 } from "./Card1";
import { Card2 } from "./Card2";
import { Card3 } from "./Card3";
import { AiModelVO } from "@/sysextend/ai/modules/model/types/AiModelVO";
import PopularColors from "./Card4";

const sampleModel = Object.assign(new AiModelVO(), {
  name: "GPT-4o",
  code: "gpt-4o",
  sort: 1,
  providerName: "OpenAI",
  maxToken: 128000,
  defaultFlag: 1,
  status: 1,
  remark: "多模态旗舰模型，支持文本与图像输入。",
  createTime: "2026-09-01 10:24:00",
});

export function CardExample() {
  return (
    <div
      style={{ height: "100vh", width: "100vw", padding: 16, overflow: "auto" }}
    >
      <div>
        <Card1 />
      </div>

      <div style={{ marginTop: 16 }}>
        <Card2 />
      </div>

      <div style={{ marginTop: 16 }}>
        <Card3 data={sampleModel} />
      </div>

      <div style={{ marginTop: 16 }}>
        <PopularColors />
      </div>

      <div style={{ marginTop: 16 }}></div>
    </div>
  );
}
