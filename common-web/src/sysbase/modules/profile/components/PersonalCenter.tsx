import React, { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Alert, App, Avatar, Badge, Button, Card, Col, ConfigProvider, Descriptions, Divider, Form, Input, Modal, Progress, Radio, Row, Select, Space, Switch, Table, Tabs, Tag, Tooltip, Typography, Upload } from 'antd';
import type { TableColumnsType, ThemeConfig } from 'antd';
import zhCN from 'antd/locale/zh_CN';

/**
 * 单文件个人中心。依赖：react、react-dom、antd 5.29+（已用 5.29.3 验证）。
 * 使用 <PersonalCenter />，父元素需提供明确高度。布局占父容器 100%，窄屏内部滚动。
 * 自定义样式仅使用 style / antd styles / theme，无独立 CSS 文件。
 * 首次测量后挂载 antd，主题按缩放档位缓存；保留悬停动效，不播放载入位移动画。
 * 默认数据保存在当前会话；可通过 onSave / onPasswordChange 对接实际服务。
 */
export interface PersonalProfile {
  nickname: string;
  username: string;
  phone: string;
  email: string;
  department: string;
  position: string;
  gender: 'male' | 'female' | 'secret';
  bio: string;
  avatar?: string;
}
export interface PersonalCenterProps {
  initialProfile?: Partial<PersonalProfile>;
  onSave?: (profile: PersonalProfile) => Promise<void> | void;
  onPasswordChange?: (values: { currentPassword: string; newPassword: string }) => Promise<void> | void;
}
type LoginRecord = { id: string; time: string; ip: string; device: string; success: boolean };
type Preferences = { system: boolean; collaboration: boolean; security: boolean; email: boolean; quiet: boolean };
const BLUE = '#1677ff', INK = '#192944', MUTED = '#7c8ba4', GREEN = '#12b779';
const defaultProfile: PersonalProfile = { nickname: '张明', username: 'zhangming', phone: '13800138000', email: 'zhangming@example.com', department: '产品研发部', position: '系统管理员', gender: 'male', bio: '专注于系统管理与团队协作。' };
const departments = ['产品研发部', '设计部', '市场运营部', '客户服务部', '人力资源部'];
const positions = ['系统管理员', '产品经理', '研发工程师', '设计师', '运营专员'];
const logins: LoginRecord[] = [
  { id: '1', time: '2024-11-06 09:32', ip: '192.0.2.18', device: 'Windows 11 / Chrome 118.0.5993.70', success: true },
  { id: '2', time: '2024-11-05 21:17', ip: '192.0.2.77', device: 'macOS 14.6 / Safari 17.6', success: true },
  { id: '3', time: '2024-11-04 08:54', ip: '192.0.2.105', device: 'Windows 11 / Chrome 118.0.5993.70', success: true },
  { id: '4', time: '2024-11-03 18:26', ip: '192.0.2.18', device: 'iOS 17 / Safari 17.0', success: true },
  { id: '5', time: '2024-11-02 09:10', ip: '192.0.2.45', device: 'Windows 11 / Edge 118.0', success: false },
  { id: '6', time: '2024-11-01 08:48', ip: '192.0.2.18', device: 'Windows 11 / Chrome 118.0.5993.70', success: true },
];
const defaults: Preferences = { system: true, collaboration: true, security: true, email: false, quiet: false };
const Motion = createContext({ scale: 1, reduced: false });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const recentLogins = logins.slice(0, 3);

type IconName = 'user' | 'mail' | 'phone' | 'shield' | 'clock' | 'edit' | 'arrow' | 'lock' | 'bell';
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    user: <><circle cx="12" cy="7" r="4" fill="currentColor" stroke="none" /><path d="M3 22v-3a9 9 0 0 1 18 0v3z" fill="currentColor" stroke="none" /></>,
    mail: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="m3 7 9 7 9-7" /></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></>,
    shield: <><path d="m12 2 9 4v7c0 6-9 10-9 10S3 19 3 13V6z" fill="currentColor" stroke="none" /><path d="m8 12 3 3 6-7" stroke="#fff" strokeWidth="2" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
    edit: <><path d="m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4" /></>,
    arrow: <path d="m9 5 7 7-7 7" />,
    lock: <><rect x="4" y="10" width="16" height="12" rx="2" /><path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v3" /></>,
    bell: <><path d="M5 17V9a7 7 0 0 1 14 0v8l2 2H3zM10 22h4" /></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>{paths[name]}</svg>;
}

function Portrait() {
  const id = useId().replace(/:/g, '');
  return <svg viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
    <defs><linearGradient id={id} x1="0" x2="1" y2="1"><stop stopColor="#d9e9ff" /><stop offset="1" stopColor="#eef5ff" /></linearGradient></defs>
    <circle cx="64" cy="64" r="64" fill={`url(#${id})`} /><path d="M15 128q3-32 49-34t49 34" fill="#5b89df" /><path d="m47 91 17 12 17-12v17q-17 17-34 0" fill="#edaa92" /><path d="M51 82h26v18q-13 15-26 0" fill="#ffbea4" /><ellipse cx="64" cy="58" rx="27" ry="34" fill="#ffc5ae" /><ellipse cx="37" cy="61" rx="6" ry="9" fill="#ffbba3" /><ellipse cx="91" cy="61" rx="6" ry="9" fill="#ffbba3" /><path d="M38 59q-9-12-5-25-7-14 8-18 16-8 33-3 9 0 11-8 10 8 6 16 10 4 3 23l-5 17-3-24q-14-6-28 1-8 6-17 0z" fill="#2e3540" /><path d="M40 26q20-15 41-8" stroke="#414853" strokeWidth="3" fill="none" /><path d="M46 51q6-4 12-1M71 50q6-3 12 1" stroke="#41414b" strokeWidth="2.5" fill="none" /><ellipse cx="52" cy="59" rx="2.8" ry="3.4" fill="#313d47" /><ellipse cx="77" cy="59" rx="2.8" ry="3.4" fill="#313d47" /><path d="M62 61v9q3 2 6 0" fill="none" stroke="#e9a38f" strokeWidth="2" /><path d="M55 78q9 7 19-1" fill="none" stroke="#d97c72" strokeWidth="2.5" strokeLinecap="round" /><ellipse cx="46" cy="70" rx="5" ry="3" fill="#f8a393" opacity=".5" /><ellipse cx="83" cy="70" rx="5" ry="3" fill="#f8a393" opacity=".5" /><path d="M42 102q22 24 44 0" fill="none" stroke="#88adf1" strokeWidth="3" />
  </svg>;
}

function MotionCard({ children, style, bodyStyle }: { children: ReactNode; style?: CSSProperties; bodyStyle?: CSSProperties }) {
  const { reduced } = useContext(Motion);
  const [hover, setHover] = useState(false), [focus, setFocus] = useState(false);
  return <div data-profile-card onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true); }} onPointerLeave={() => setHover(false)} onFocusCapture={() => setFocus(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false); }} style={{ position: 'relative', isolation: 'isolate', minWidth: 0, minHeight: 0, height: '100%', transform: !reduced && (hover || focus) ? 'translateY(-3px)' : 'none', transition: reduced ? 'none' : 'transform 180ms ease-out', ...style }}>
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, borderRadius: 11, boxShadow: '0 9px 25px #234a7712, 0 0 0 1px #1677ff14', pointerEvents: 'none', opacity: hover || focus ? 1 : 0, transition: reduced ? 'none' : 'opacity 180ms ease-out' }} />
    <Card style={{ height: '100%', minHeight: 0, borderColor: '#e8eef6', boxShadow: '0 2px 9px #254b7305' }} styles={{ body: { height: '100%', minHeight: 0, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', ...bodyStyle } }}>{children}</Card>
  </div>;
}

export default function PersonalCenter(props: PersonalCenterProps) {
  // 原生外壳先完成测量，antd 首次挂载直接使用正确尺寸，避免先大后小的二次排版。
  const container = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useClientLayoutEffect(() => {
    const element = container.current;
    if (!element) return;
    let frame = 0;
    let latest = { width: Math.max(0, element.clientWidth - 20), height: Math.max(0, element.clientHeight - 20) };
    let measured = latest;
    const commit = () => {
      frame = 0;
      if (latest.width <= 0 || latest.height <= 0) return;
      const next = latest;
      measured = next;
      setSize(old => old?.width === next.width && old?.height === next.height ? old : next);
    };
    commit();
    const observer = new ResizeObserver(([entry]) => {
      latest = { width: Math.round(entry.contentRect.width), height: Math.round(entry.contentRect.height) };
      if (latest.width === measured.width && latest.height === measured.height) return;
      if (!frame) frame = requestAnimationFrame(commit);
    });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)'), sync = () => setReduced(media.matches);
    media.addEventListener('change', sync); return () => media.removeEventListener('change', sync);
  }, []);
  const narrow = (size?.width ?? 1400) < 980;
  // 缩放按 0.05 分档，避免轻微尺寸变化持续生成新的 antd CSS-in-JS 样式。
  const scale = narrow || !size ? 1 : Math.round(clamp(Math.min(size.width / 1400, size.height / 760), .9, 1.35) * 20) / 20;
  const theme = useMemo<ThemeConfig>(() => ({
    token: { colorPrimary: BLUE, colorSuccess: GREEN, colorText: INK, colorTextSecondary: MUTED, colorBorder: '#d9e2ef', colorBgContainer: '#ffffff', borderRadius: 5, borderRadiusLG: 10, fontSize: 14 * scale, controlHeight: 37 * scale, fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif', motion: !reduced },
    components: {
      Card: { bodyPadding: 24 * scale },
      Button: { primaryShadow: '0 3px 8px #1677ff15', defaultShadow: 'none' },
      Form: { itemMarginBottom: 16 * scale, labelColor: INK },
      Tabs: { horizontalItemGutter: 34 * scale, horizontalMargin: '0', inkBarColor: BLUE, itemSelectedColor: BLUE },
      Table: { headerBg: '#f0f4f9', headerColor: '#465772', headerSplitColor: 'transparent', cellPaddingBlockSM: 6 * scale, cellPaddingInlineSM: 16 * scale, rowHoverBg: '#f6faff', borderColor: '#eaf0f7', fontSize: 13 * scale },
      Descriptions: { itemPaddingBottom: 13 * scale, labelBg: 'transparent' },
    },
  }), [scale, reduced]);
  const motion = useMemo(() => ({ scale, reduced }), [scale, reduced]);
  return <div ref={container} data-personal-center style={{ boxSizing: 'border-box', width: '100%', height: '100%', minWidth: 0, minHeight: 0, overflow: 'auto', background: '#f2f6fa', padding: 10, color: INK }}>
    {size && <ConfigProvider theme={theme} locale={zhCN}><App style={{ width: '100%', height: '100%', minWidth: 0, minHeight: 0 }}><Motion.Provider value={motion}><PersonalCenterContent {...props} width={size.width} height={size.height} narrow={narrow} /></Motion.Provider></App></ConfigProvider>}
  </div>;
}

function PersonalCenterContent({ initialProfile, onSave, onPasswordChange, width, height, narrow }: PersonalCenterProps & { width: number; height: number; narrow: boolean }) {
  const { scale, reduced } = useContext(Motion), { message } = App.useApp();
  const [profile, setProfile] = useState<PersonalProfile>(() => ({ ...defaultProfile, ...initialProfile }));
  const [form] = Form.useForm<PersonalProfile>(), [passwordForm] = Form.useForm<{ currentPassword: string; newPassword: string; confirmation: string }>();
  const [activeTab, setActiveTab] = useState('basic'), [saving, setSaving] = useState(false);
  const [avatar, setAvatar] = useState<string | undefined>(profile.avatar), [avatarBusy, setAvatarBusy] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false), [passwordOpen, setPasswordOpen] = useState(false), [passwordBusy, setPasswordBusy] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false), [preferences, setPreferences] = useState(defaults), [draftPreferences, setDraftPreferences] = useState(defaults);
  const nicknameInput = useRef<React.ComponentRef<typeof Input>>(null);
  const mounted = useRef(true), fileReader = useRef<FileReader | null>(null);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; fileReader.current?.abort(); }; }, []);
  const gap = 16 * scale, sideWidth = clamp(width * .267, 280 * scale, 365 * scale), pageHeight = Math.max(height, 720 * scale);
  const rightWidth = narrow ? width : width - sideWidth - gap, twoColumns = rightWidth >= 630 * scale;
  const itemStyle: CSSProperties = { marginBottom: 16 * scale };
  const formGrid = { flex: `${92 * scale}px` };
  const columns = useMemo<TableColumnsType<LoginRecord>>(() => [
    { title: '登录时间', dataIndex: 'time', width: '23%' },
    { title: '登录 IP', dataIndex: 'ip', width: '21%' },
    { title: '设备 / 浏览器', dataIndex: 'device', width: '43%', ellipsis: true },
    { title: '状态', dataIndex: 'success', width: '13%', render: (success: boolean) => <Badge status={success ? 'success' : 'error'} text={<span style={{ color: success ? '#159953' : '#ed5a61', whiteSpace: 'nowrap' }}>{success ? '成功' : '失败'}</span>} /> },
  ], []);
  const save = async (values: PersonalProfile) => {
    const next = { ...profile, ...values, nickname: values.nickname.trim(), email: values.email.trim(), bio: values.bio?.trim() ?? '', avatar };
    setSaving(true);
    try {
      await onSave?.(next);
      if (!mounted.current) return;
      setProfile(next); form.setFieldsValue(next);
      message.success(onSave ? '个人资料已保存' : '个人资料已保存到当前会话');
    } catch { if (mounted.current) message.error('保存失败，请稍后重试'); }
    finally { if (mounted.current) setSaving(false); }
  };
  const edit = () => { setActiveTab('basic'); window.setTimeout(() => { nicknameInput.current?.focus({ cursor: 'end' }); nicknameInput.current?.input?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' }); }, 0); };
  const cancel = () => { form.resetFields(); form.setFieldsValue(profile); setAvatar(profile.avatar); };
  const maskedPhone = profile.phone.length >= 7 ? `${profile.phone.slice(0, 3)}****${profile.phone.slice(-4)}` : profile.phone;
  const basic = <div style={{ padding: `${20 * scale}px ${28 * scale}px ${18 * scale}px`, minWidth: 0 }}>
    <Typography.Title level={4} style={{ fontSize: 20 * scale, margin: '0 0 3px' }}>基本资料</Typography.Title>
    <Typography.Paragraph type="secondary" style={{ marginBottom: 20 * scale }}>完善个人信息，方便团队协作</Typography.Paragraph>
    <Form form={form} name="personal-profile" initialValues={profile} onFinish={save} autoComplete="off" requiredMark={false} colon={false} labelAlign="left" layout={rightWidth < 470 ? 'vertical' : 'horizontal'} labelCol={rightWidth < 470 ? undefined : formGrid} wrapperCol={rightWidth < 470 ? undefined : { flex: '1 1 0%' }} disabled={saving}>
      <Row gutter={[24 * scale, 0]}>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="用户昵称" name="nickname" style={itemStyle} rules={[{ required: true, whitespace: true, message: '请输入用户昵称' }, { max: 24, message: '昵称最多 24 个字符' }]}><Input ref={nicknameInput} maxLength={24} placeholder="请输入用户昵称" /></Form.Item></Col>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="用户名" name="username" style={itemStyle}><Input disabled aria-label="用户名不可修改" /></Form.Item></Col>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="手机号码" name="phone" style={itemStyle} rules={[{ required: true, message: '请输入手机号码' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的 11 位手机号码' }]}><Input inputMode="tel" maxLength={11} placeholder="请输入手机号码" /></Form.Item></Col>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="电子邮箱" name="email" style={itemStyle} rules={[{ required: true, message: '请输入电子邮箱' }, { type: 'email', message: '请输入有效的电子邮箱' }, { max: 100, message: '邮箱地址过长' }]}><Input type="email" placeholder="请输入电子邮箱" /></Form.Item></Col>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="所属部门" name="department" style={itemStyle} rules={[{ required: true, message: '请选择所属部门' }]}><Select options={Array.from(new Set([...departments, profile.department])).map(value => ({ label: value, value }))} placeholder="请选择所属部门" /></Form.Item></Col>
        <Col span={twoColumns ? 12 : 24}><Form.Item label="职位" name="position" style={itemStyle} rules={[{ required: true, message: '请选择职位' }]}><Select options={Array.from(new Set([...positions, profile.position])).map(value => ({ label: value, value }))} placeholder="请选择职位" /></Form.Item></Col>
      </Row>
      <Form.Item label="性别" name="gender" style={itemStyle}><Radio.Group options={[{ label: '男', value: 'male' }, { label: '女', value: 'female' }, { label: '保密', value: 'secret' }]} /></Form.Item>
      <Form.Item label="个人简介" name="bio" style={{ ...itemStyle, marginBottom: 22 * scale }}><Input.TextArea maxLength={500} showCount placeholder="介绍一下自己" style={{ height: 88 * scale, minHeight: 76, resize: 'vertical' }} /></Form.Item>
      <Space size={14 * scale}><Button type="primary" htmlType="submit" loading={saving} style={{ minWidth: 140 * scale }}>保存修改</Button><Button onClick={cancel} disabled={saving} style={{ minWidth: 140 * scale }}>取消</Button></Space>
    </Form>
  </div>;
  const security = <div style={{ padding: `${22 * scale}px ${28 * scale}px`, minWidth: 0 }}>
    <Typography.Title level={4} style={{ margin: '0 0 5px', fontSize: 20 * scale }}>账号安全</Typography.Title><Typography.Paragraph type="secondary" style={{ marginBottom: 18 * scale }}>管理验证方式，保护你的账号</Typography.Paragraph>
    {[
      { icon: 'lock' as IconName, name: '登录密码', detail: '建议定期更新密码，并避免重复使用。', action: <Button onClick={() => { passwordForm.resetFields(); setPasswordOpen(true); }}>修改密码</Button> },
      { icon: 'phone' as IconName, name: '绑定手机', detail: maskedPhone, action: <Button onClick={() => { edit(); window.setTimeout(() => form.scrollToField('phone', { block: 'nearest' }), 0); }}>修改手机</Button> },
      { icon: 'mail' as IconName, name: '绑定邮箱', detail: profile.email, action: <Button onClick={() => { edit(); window.setTimeout(() => form.scrollToField('email', { block: 'nearest' }), 0); }}>修改邮箱</Button> },
      { icon: 'shield' as IconName, name: '双重验证（演示）', detail: '预览开启状态，实际启用需接入验证服务。', action: <Switch aria-label="双重验证演示开关" checked={twoFactor} onChange={setTwoFactor} /> },
    ].map((row, i) => <div key={row.name} style={{ display: 'flex', alignItems: 'center', gap: 14 * scale, padding: `${14 * scale}px 0`, borderBottom: i === 3 ? 0 : '1px solid #edf1f7' }}><span style={{ color: BLUE, padding: 9 * scale, background: '#edf5ff', borderRadius: 9, flexShrink: 0 }}><Icon name={row.icon} size={21 * scale} /></span><div style={{ minWidth: 0, flex: 1 }}><Typography.Text strong>{row.name}</Typography.Text><Typography.Paragraph type="secondary" style={{ margin: 0, fontSize: 12 * scale, overflowWrap: 'anywhere' }}>{row.detail}</Typography.Paragraph></div>{row.action}</div>)}
  </div>;
  const notifications = <div style={{ padding: `${22 * scale}px ${28 * scale}px`, minWidth: 0 }}>
    <Typography.Title level={4} style={{ margin: '0 0 5px', fontSize: 20 * scale }}>消息通知</Typography.Title><Typography.Paragraph type="secondary" style={{ marginBottom: 12 * scale }}>选择希望接收的消息类型</Typography.Paragraph>
    {([
      ['system', '系统公告', '版本更新、维护通知和重要公告'], ['collaboration', '团队协作', '任务分配、项目更新和提及我的消息'], ['security', '安全提醒', '登录异常与账号安全事件'], ['email', '邮件通知', '将消息同时发送到绑定邮箱'], ['quiet', '夜间免打扰', '22:00—次日 08:00 暂停普通消息提醒'],
    ] as [keyof Preferences, string, string][]).map(([key, title, desc], i) => <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: `${12 * scale}px 0`, borderBottom: i === 4 ? 0 : '1px solid #edf1f7' }}><div><Typography.Text strong>{title}</Typography.Text><Typography.Paragraph type="secondary" style={{ fontSize: 12 * scale, margin: 0 }}>{desc}</Typography.Paragraph></div><Switch checked={draftPreferences[key]} aria-label={title} onChange={checked => setDraftPreferences(p => ({ ...p, [key]: checked }))} /></div>)}
    <Space style={{ marginTop: 15 * scale }}><Button type="primary" onClick={() => { setPreferences({ ...draftPreferences }); message.success('通知偏好已保存到当前会话'); }}>保存设置</Button><Button onClick={() => setDraftPreferences({ ...preferences })}>取消</Button></Space>
  </div>;
  return <div style={{ display: 'grid', gridTemplateColumns: narrow ? 'minmax(0,1fr)' : `${sideWidth}px minmax(0,1fr)`, height: narrow ? 'auto' : pageHeight, minWidth: 0, gap }}>
    <aside style={{ display: 'grid', gridTemplateRows: narrow ? 'auto auto' : `minmax(0,1fr) ${174 * scale}px`, gap, minWidth: 0, minHeight: 0 }}>
      <MotionCard bodyStyle={{ padding: `${23 * scale}px ${24 * scale}px`, overflow: 'auto' }}>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <Upload accept="image/png,image/jpeg,image/webp" showUploadList={false} disabled={saving || avatarBusy} beforeUpload={file => {
            if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { message.error('请选择 PNG、JPG 或 WebP 图片'); return Upload.LIST_IGNORE; }
            if (file.size > 2 * 1024 * 1024) { message.error('头像大小不能超过 2 MB'); return Upload.LIST_IGNORE; }
            fileReader.current?.abort(); const reader = new FileReader(); fileReader.current = reader; setAvatarBusy(true);
            reader.onload = () => { if (!mounted.current) return; setAvatar(String(reader.result)); setAvatarBusy(false); message.info('头像已预览，点击保存修改后生效'); };
            reader.onerror = () => { if (mounted.current) { setAvatarBusy(false); message.error('图片读取失败，请重新选择'); } }; reader.readAsDataURL(file);
            return Upload.LIST_IGNORE;
          }}><Tooltip title="更换头像（最大 2 MB）"><Button type="text" shape="circle" aria-label="更换头像" disabled={saving || avatarBusy} style={{ width: 124 * scale, height: 124 * scale, padding: 0, border: 0, borderRadius: '50%', display: 'inline-flex', marginBottom: 8 * scale }}><Avatar size={124 * scale} src={avatar} icon={!avatar ? <Portrait /> : undefined} style={{ background: '#e4efff', display: 'grid', placeItems: 'center' }} /></Button></Tooltip></Upload>
          <Typography.Title level={3} style={{ margin: '2px 0 5px', fontSize: 24 * scale, overflowWrap: 'anywhere' }}>{profile.nickname}</Typography.Title>
          <Tag color="blue" style={{ margin: '0 0 5px', border: 0, padding: '1px 12px', fontWeight: 600 }}>{profile.position}</Tag>
          <Typography.Paragraph type="secondary" style={{ margin: '0 0 10px' }}>{profile.department}</Typography.Paragraph>
          <Typography.Paragraph type="secondary" style={{ margin: '0 auto', maxWidth: 320 * scale, lineHeight: 1.65, overflowWrap: 'anywhere', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{profile.bio || '添加个人简介，让团队更了解你。'}</Typography.Paragraph>
        </div>
        <Divider style={{ margin: `${18 * scale}px 0 ${16 * scale}px`, borderColor: '#e8eef6' }} />
        <Descriptions column={1} colon={false} size="small" styles={{ label: { color: '#74849f', width: 122 * scale, whiteSpace: 'nowrap', verticalAlign: 'top' }, content: { color: '#253552', overflowWrap: 'anywhere' } }} items={[
          { key: 'username', label: <Space size={10 * scale}><Icon name="user" size={17 * scale} />用户名</Space>, children: profile.username },
          { key: 'email', label: <Space size={10 * scale}><Icon name="mail" size={17 * scale} />电子邮箱</Space>, children: <Tooltip title={profile.email}><span style={{ wordBreak: 'break-all' }}>{profile.email}</span></Tooltip> },
          { key: 'phone', label: <Space size={10 * scale}><Icon name="phone" size={17 * scale} />手机号码</Space>, children: maskedPhone },
          { key: 'status', label: <Space size={10 * scale}><Icon name="shield" size={17 * scale} />账号状态</Space>, children: <Badge status="success" text={<span style={{ color: '#159a54' }}>正常</span>} /> },
        ]} />
        <Button block icon={<Icon name="edit" size={16 * scale} />} onClick={edit} style={{ marginTop: 8 * scale, borderColor: BLUE, color: BLUE, background: '#edf5ff', flexShrink: 0 }}>编辑资料</Button>
      </MotionCard>
      <MotionCard bodyStyle={{ padding: `${21 * scale}px ${24 * scale}px`, justifyContent: 'center' }}>
        <Space size={16 * scale} align="center"><span style={{ display: 'grid', placeItems: 'center', width: 49 * scale, height: 49 * scale, borderRadius: '50%', background: '#e1f7ef', color: '#00a873' }}><Icon name="shield" size={28 * scale} /></span><div><Typography.Title level={4} style={{ margin: 0, fontSize: 20 * scale }}>账号安全</Typography.Title><Typography.Text style={{ color: '#079d68' }}>安全等级：高</Typography.Text></div></Space>
        <Progress percent={100} showInfo={false} strokeColor={GREEN} trailColor="#e5f4ee" style={{ margin: `${12 * scale}px 0 ${8 * scale}px` }} />
        <Space size={9 * scale} style={{ color: MUTED, fontSize: 13 * scale }}><Icon name="clock" size={16 * scale} />最近登录：11-06 09:32</Space>
      </MotionCard>
    </aside>

    <div style={{ display: 'grid', gridTemplateRows: narrow ? 'auto auto' : `minmax(0,1fr) ${212 * scale}px`, minWidth: 0, minHeight: 0, gap }}>
      <MotionCard bodyStyle={{ padding: 0, overflow: 'auto' }}>
        <Tabs activeKey={activeTab} onChange={setActiveTab} animated={reduced ? false : { inkBar: true, tabPane: false }} tabBarStyle={{ padding: `0 ${28 * scale}px`, margin: 0, minHeight: 49 * scale }} items={[{ key: 'basic', label: '基本资料', children: basic }, { key: 'security', label: '账号安全', children: security }, { key: 'notifications', label: '消息通知', children: notifications }]} />
      </MotionCard>
      <MotionCard bodyStyle={{ padding: `${16 * scale}px ${24 * scale}px`, overflow: 'hidden', minHeight: narrow ? 215 * scale : 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 9 * scale, flexShrink: 0 }}><Typography.Title level={4} style={{ fontSize: 20 * scale, margin: 0 }}>最近登录</Typography.Title><Button type="link" onClick={() => setHistoryOpen(true)} icon={<Icon name="arrow" size={12 * scale} />} style={{ padding: 0, height: 'auto', display: 'flex', flexDirection: 'row-reverse', gap: 5 * scale }}>查看全部</Button></div>
        <div style={{ minHeight: 0, flex: 1, overflow: 'auto' }}><Table<LoginRecord> rowKey="id" columns={columns} dataSource={recentLogins} pagination={false} size="small" scroll={{ x: 650 * scale }} style={{ border: '1px solid #e6edf6', borderRadius: 4, overflow: 'hidden' }} /></div>
      </MotionCard>
    </div>

    <Modal title="全部登录记录" open={historyOpen} onCancel={() => setHistoryOpen(false)} footer={<Button onClick={() => setHistoryOpen(false)}>关闭</Button>} width={900}>
      <Typography.Paragraph type="secondary" style={{ marginTop: 4 }}>以下为个人中心演示记录。</Typography.Paragraph><Table<LoginRecord> rowKey="id" columns={columns} dataSource={logins} size="small" scroll={{ x: 650 }} pagination={{ pageSize: 6, showSizeChanger: false, hideOnSinglePage: true }} />
    </Modal>
    <Modal title="修改密码" open={passwordOpen} confirmLoading={passwordBusy} okText="确认修改" cancelText="取消" onCancel={() => { if (!passwordBusy) { setPasswordOpen(false); passwordForm.resetFields(); } }} onOk={() => passwordForm.submit()} closable={!passwordBusy} maskClosable={!passwordBusy}>
      {!onPasswordChange && <Alert type="info" showIcon message="当前为界面演示，验证通过后不会修改真实密码。" style={{ margin: '14px 0' }} />}
      <Form form={passwordForm} layout="vertical" requiredMark={false} disabled={passwordBusy} onFinish={async values => {
        if (!onPasswordChange) { message.info('验证通过，真实密码修改需接入 onPasswordChange'); setPasswordOpen(false); passwordForm.resetFields(); return; }
        setPasswordBusy(true);
        try { await onPasswordChange({ currentPassword: values.currentPassword, newPassword: values.newPassword }); if (mounted.current) { message.success('密码已修改'); setPasswordOpen(false); passwordForm.resetFields(); } }
        catch { if (mounted.current) message.error('密码修改失败，请检查当前密码后重试'); }
        finally { if (mounted.current) setPasswordBusy(false); }
      }}>
        <Form.Item name="currentPassword" label="当前密码" rules={[{ required: true, message: '请输入当前密码' }]}><Input.Password autoComplete="current-password" /></Form.Item>
        <Form.Item name="newPassword" label="新密码" rules={[{ required: true, message: '请输入新密码' }, { min: 8, message: '新密码至少 8 位' }, { pattern: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: '新密码需包含字母和数字' }, ({ getFieldValue }) => ({ validator: (_, value) => !value || value !== getFieldValue('currentPassword') ? Promise.resolve() : Promise.reject(new Error('新密码不能与当前密码相同')) })]}><Input.Password autoComplete="new-password" /></Form.Item>
        <Form.Item name="confirmation" label="确认新密码" dependencies={['newPassword']} rules={[{ required: true, message: '请再次输入新密码' }, ({ getFieldValue }) => ({ validator: (_, value) => !value || value === getFieldValue('newPassword') ? Promise.resolve() : Promise.reject(new Error('两次输入的密码不一致')) })]}><Input.Password autoComplete="new-password" /></Form.Item>
      </Form>
    </Modal>
  </div>;
}
