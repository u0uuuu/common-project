import {
  Drawer,
  Button,
  Form,
  Input,
  Switch,
  Select,
  Radio,
  Slider,
} from "antd";

const { Option } = Select;

const SettingModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [form] = Form.useForm();

  // 提交表单数据
  const onFinish = () => {
    console.log("Settings:");
  };

  return (
    <Drawer
      title="系统设置"
      size={"large"}
      onClose={onClose}
      open={open}
      mask={{ blur: false }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ theme: "light", menuWidth: 200, language: "en" }}
      >
        {/* 语言选择 */}
        <Form.Item label="语言" name="language">
          <Select>
            <Option value="en">English</Option>
            <Option value="cn">中文</Option>
          </Select>
        </Form.Item>

        {/* 主题颜色 */}
        <Form.Item label="主题颜色" name="themeColor">
          <Select>
            <Option value="light">亮色</Option>
            <Option value="dark">暗色</Option>
          </Select>
        </Form.Item>

        {/* 页面圆角 */}
        <Form.Item label="页面圆角" name="borderRadius">
          <Slider min={0} max={50} defaultValue={5} />
        </Form.Item>

        {/* 菜单宽度 */}
        <Form.Item label="菜单宽度 (px)" name="menuWidth">
          <Input type="number" defaultValue={200} />
        </Form.Item>

        {/* 菜单布局 */}
        <Form.Item label="菜单布局" name="menuLayout">
          <Radio.Group>
            <Radio value="top">顶部展开</Radio>
            <Radio value="side">侧边展开</Radio>
          </Radio.Group>
        </Form.Item>

        {/* 菜单主题 */}
        <Form.Item label="菜单主题" name="menuTheme">
          <Radio.Group>
            <Radio value="dark">暗色</Radio>
            <Radio value="light">亮色</Radio>
          </Radio.Group>
        </Form.Item>

        {/* 页面紧凑 */}
        <Form.Item label="页面紧凑" name="compactView" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 标签页位置 */}
        <Form.Item label="标签页位置" name="tabPosition">
          <Radio.Group>
            <Radio value="top">顶部</Radio>
            <Radio value="middle">中部</Radio>
          </Radio.Group>
        </Form.Item>

        {/* 标签页样式 */}
        <Form.Item label="标签页样式" name="tabStyle">
          <Radio.Group>
            <Radio value="default">默认</Radio>
            <Radio value="antChrome">AntChrome</Radio>
          </Radio.Group>
        </Form.Item>

        {/* 菜单展开 */}
        <Form.Item label="菜单展开" name="menuExpand" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 面包屑 */}
        <Form.Item label="面包屑" name="breadcrumbs" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 页脚 */}
        <Form.Item label="页脚" name="footer" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 水印 */}
        <Form.Item label="水印" name="watermark" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 帮助文档 */}
        <Form.Item label="帮助文档" name="helpDocs" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 帮助文档展开 */}
        <Form.Item
          label="帮助文档展开"
          name="helpDocsExpand"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>

        {/* 夜间模式 */}
        <Form.Item label="夜间模式" name="nightMode" valuePropName="checked">
          <Switch />
        </Form.Item>

        {/* 提交按钮 */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            保存设置
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default SettingModal;
