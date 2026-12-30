import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/**
 * 单文件工作台。使用：import WorkbenchDashboard from './WorkbenchDashboard';
 * 然后渲染 <WorkbenchDashboard />。父元素需提供明确高度（例如 height: '100%' 或 flex: 1）。
 * 宽屏根据父容器宽高分配四行，字体与间距有限缩放；图表独立测量容器并计算坐标。
 * 窄屏自动改为两列/单列，空间不足时仅在组件内部滚动。所有 CSS 均通过 style 属性设置。
 * 示例数据仅保存在当前组件状态中；刷新页面后恢复。支持窄屏和减少动态效果设置。
 */
const blue = '#287dff', ink = '#152039', muted = '#8791a6', green = '#10b884';
const baseButton: CSSProperties = { font: 'inherit', cursor: 'pointer', border: 0, background: 'transparent', color: 'inherit' };
const ellipsis: CSSProperties = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 };
const ScaleContext = createContext(1);
const ReducedMotionContext = createContext(false);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** 阴影预先绘制，仅改变透明度；上浮和按压只改变 transform，不影响网格布局。 */
function MotionCard({ as: Tag = 'section', children, style, accent = blue }: { as?: 'section' | 'article'; children: ReactNode; style?: CSSProperties; accent?: string }) {
  const reduced = useContext(ReducedMotionContext);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);
  const active = hovered || focused;
  return <Tag data-enter data-card
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => { setHovered(false); setPressed(false); }}
    onPointerDown={event => { if (event.button === 0 && (event.target as HTMLElement).closest('button, input, label')) setPressed(true); }}
    onPointerUp={() => setPressed(false)} onPointerCancel={() => setPressed(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) { setFocused(false); setPressed(false); } }}
    style={{ ...style, position: 'relative', isolation: 'isolate', overflow: 'visible', transform: reduced ? 'none' : pressed ? 'translateY(-1px) scale(.998)' : active ? 'translateY(-4px)' : 'translateY(0)', transition: reduced ? 'none' : 'transform 180ms ease-out' }}>
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none', zIndex: -1, boxShadow: `0 10px 24px #23334c12, 0 2px 7px #23334c08, 0 0 0 1px ${accent}24`, opacity: active ? 1 : 0, transition: reduced ? 'none' : 'opacity 180ms ease-out' }} />
    {children}
  </Tag>;
}

// 图表读取自身容器尺寸，坐标和文字分别计算，避免 SVG 等比缩放造成留白或字形拉伸。
function useElementSize<T extends HTMLElement>(initialWidth = 400, initialHeight = 240) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      const height = Math.round(entry.contentRect.height);
      if (width > 0 && height > 0) setSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, ...size };
}

const panelStyle: CSSProperties = { background: '#fff', borderRadius: 10, border: '1px solid #edf1f7', padding: '17px 18px', minWidth: 0 };
type IconName = 'plus' | 'list' | 'users' | 'chart' | 'folder' | 'shield' | 'project' | 'money' | 'home' | 'building' | 'crm' | 'phone' | 'arrow';
function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    plus: <path d="M12 5v14M5 12h14" />,
    list: <><path d="M8 6h12M8 12h12M8 18h12" /><path d="M4 6h.1M4 12h.1M4 18h.1" strokeWidth="3" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-3a6 6 0 0 1 12 0v3zM16 5a3 3 0 0 1 0 6M18 14c3 0 4 2 4 6" /></>,
    chart: <><path d="M5 12v8M12 7v13M19 3v17" strokeWidth="4" /></>,
    folder: <path d="M3 7V5h7l2 2h9v13H3zM3 10h18" />,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /><path d="m8 12 3 3 5-6" /></>,
    project: <><rect x="3" y="3" width="15" height="18" rx="2" /><path d="M21 6v15M7 8h2M12 8h2M7 12h2M12 12h2" /></>,
    money: <><rect x="4" y="2" width="16" height="20" rx="3" /><path d="M12 5v14M16 8c-5-4-10 3-4 4s3 7-4 4" /></>,
    home: <><path d="m3 10 9-7 9 7v11H3z" /><path d="M9 21v-8h6v8" /></>,
    building: <><path d="m5 21 0-14 7-4 7 4v14M3 21h18M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-5h4v5" /></>,
    crm: <><path d="M19 8a8 8 0 1 0 0 8M19 3v5h-5" /><path d="M9 9h5M9 12h5M11 7v10" /></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 5h4M11 19h2" /></>,
    arrow: <path d="m8 5 7 7-7 7" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>{paths[name]}</svg>;
}

function Panel({ title, extra, children, style }: { title: string; extra?: ReactNode; children: ReactNode; style?: CSSProperties }) {
  const scale = useContext(ScaleContext);
  return <MotionCard style={{ ...panelStyle, boxSizing: 'border-box', minHeight: 0, padding: `${16 * scale}px ${18 * scale}px`, display: 'flex', flexDirection: 'column', ...style }}>
    <div style={{ display: 'flex', flexShrink: 0, alignItems: 'center', justifyContent: 'space-between', gap: 10 * scale, borderBottom: '1px solid #eff2f7', paddingBottom: 11 * scale, marginBottom: 9 * scale }}>
      <h2 style={{ fontSize: '1.15em', lineHeight: 1.5, margin: 0, fontWeight: 700, whiteSpace: 'nowrap' }}>{title}</h2>{extra}
    </div>
    <div style={{ flex: '1 1 0%', minHeight: 0, minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>{children}</div>
  </MotionCard>;
}

function useCount(target: number) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) { setValue(target); return; }
    let frame = 0, start: number | undefined;
    const finish = () => { cancelAnimationFrame(frame); setValue(target); };
    const tick = (time: number) => {
      start ??= time;
      const progress = Math.min((time - start) / 1100, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    media.addEventListener('change', finish);
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', finish); };
  }, [target]);
  return value.toLocaleString('en-US');
}

function Metric({ title, value, growth, color, icon, currency }: { title: string; value: number; growth: number; color: string; icon: IconName; currency?: boolean }) {
  const display = useCount(value);
  const scale = useContext(ScaleContext);
  return <MotionCard as="article" accent={color} style={{ ...panelStyle, display: 'flex', alignItems: 'center', gap: 18 * scale, padding: `${16 * scale}px ${22 * scale}px`, minHeight: 0, boxSizing: 'border-box' }}>
    <div style={{ width: 60 * scale, height: 60 * scale, borderRadius: '45%', display: 'grid', placeItems: 'center', color, background: `${color}0d`, boxShadow: `inset 5px 0 0 ${color}06`, flexShrink: 0 }}><Icon name={icon} size={29 * scale} /></div>
    <div style={{ minWidth: 0 }}><div style={{ color: '#6d7890', fontSize: '1em', marginBottom: 4 }}>{title}</div><div aria-label={`${title} ${currency ? '人民币' : ''}${value}`} style={{ fontSize: '2em', fontWeight: 750, lineHeight: 1.35, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}><span aria-hidden="true">{currency ? '¥ ' : ''}{display}</span></div><div style={{ marginTop: 4, fontSize: '.92em', color: muted, whiteSpace: 'nowrap' }}>较上周 <span style={{ color: '#ff5056', marginLeft: 8 }}>+{growth}% ↗</span></div></div>
  </MotionCard>;
}

function WelcomeArt() {
  return <svg viewBox="0 0 350 180" aria-hidden="true" style={{ width: '56%', height: '100%', position: 'absolute', right: 0, bottom: 0 }}>
    <path d="M15 180 125 90h45L260 0h90v180" fill="#bfdcff" opacity=".65" />
    <rect x="275" y="30" width="49" height="47" rx="3" fill="#eef6ff" opacity=".7" /><path d="M284 44h31M284 53h31M284 62h23" stroke="#c5dfff" strokeWidth="3" />
    <rect x="5" y="42" width="70" height="50" rx="4" fill="#b9d7fb" opacity=".35" /><path d="M20 79V69m11 10V60m11 19V54m11 25V58" stroke="#a8cffb" strokeWidth="7" />
    <path d="M223 160V99q0-9 12-9h61q13 0 10 15l-9 55" fill="#203b65" />
    <g data-float><path d="M196 88q-11 6-17 25l-12 27 27 10 13-31" fill="#348cf2" /><path d="M210 82q14-7 27 5l24 19 15 51h-80l1-48z" fill="#2c87f2" /><path d="m233 91 9 42 17-3-8-33" fill="#4a9bff" /><path d="m233 137-25 8-3 12h43q15-4 10-16z" fill="#ffb29d" /><path d="m195 88-11 17-10-6 7-20z" fill="#ffc0a8" /><path d="m179 76 17 3-4 19-16-3z" fill="white" /><path d="m218 65-1 20 13 8 6-15-6-15" fill="#ffb49f" /><ellipse cx="219" cy="57" rx="17" ry="21" fill="#ffbea6" /><path d="M204 54q-16-20 0-22 7-17 22-5 22 0 14 25l-8 13-5-17q-17 3-23-5z" fill="#172e55" /><path d="m215 84 13 9-8 12-8-16" fill="#7bb8ff" /></g>
    <path d="M116 170q-12-30-8-58 13 10 12 39-2-48 13-63 12 29-8 66 11-30 33-28-5 23-30 36" fill="#449bfa" /><path d="M118 153q-22-38-40-32 2 27 35 40M124 132q12-35 30-30-2 25-30 41" fill="#74b6ff" /><path d="M104 157h33l-4 20h-25z" fill="#f0f7ff" /><path d="M97 178h49" stroke="#88bafb" strokeWidth="4" />
    <path d="m142 120 64 0 14 51h-66z" fill="#f9fcff" stroke="#c5dfff" strokeWidth="1.5" /><ellipse cx="181" cy="145" rx="4" ry="5" fill="#d7eaff" /><path d="M151 173h91" stroke="#ecf5ff" strokeWidth="5" /><path d="M82 180h260" stroke="#9ecbff" strokeWidth="5" />
  </svg>;
}

const projectSeries = [27, 39, 51, 61, 52, 69, 61, 53, 66, 79, 83, 86, 69, 73, 76, 104, 91, 98, 80, 88, 79, 94, 87];
const taskSeries = [12, 12, 26, 24, 29, 40, 32, 23, 34, 44, 48, 45, 35, 42, 53, 58, 49, 55, 44, 49, 53, 57, 52];
const dateLabels = ['03-25', '03-28', '03-31', '04-03', '04-06', '04-09', '04-12', '04-15', '04-18', '04-21', '04-24'];
function TrendChart({ range }: { range: number }) {
  const id = useId().replace(/:/g, '');
  const scale = useContext(ScaleContext);
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const values = range === 7 ? projectSeries.slice(-7) : range === 365 ? projectSeries.map((v, i) => Math.round(v * .9 + i * .6)) : projectSeries;
  const tasks = range === 7 ? taskSeries.slice(-7) : range === 365 ? taskSeries.map((v, i) => Math.round(v * .85 + i * .5)) : taskSeries;
  const left = 32 * scale, right = w - 12 * scale, top = 38 * scale, bottom = h - 27 * scale;
  const plotHeight = Math.max(1, bottom - top), plotWidth = Math.max(1, right - left);
  const x = (i: number) => left + i / (values.length - 1) * plotWidth;
  const y = (v: number) => bottom - v / 120 * plotHeight;
  const line = (series: number[]) => series.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const index = clamp(active ?? Math.round((values.length - 1) * .73), 0, values.length - 1);
  const dateAt = (i: number) => range === 7 ? `04-${18 + i}` : range === 365 ? `${Math.min(12, Math.round(i / (values.length - 1) * 11) + 1)}月` : dateLabels[Math.round(i / (values.length - 1) * 10)];
  const count = w < 390 * scale ? 6 : 11;
  const tooltipWidth = 106 * scale, tooltipHeight = 64 * scale;
  const tooltipX = clamp(x(index) - tooltipWidth / 2, left, Math.max(left, right - tooltipWidth));
  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight: 0, flex: 1 }}>
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" role="img" aria-label={`近${range}天业务趋势，蓝线为新建项目，绿线为完成任务`} style={{ display: 'block', overflow: 'hidden' }} onMouseLeave={() => setActive(null)}>
      <defs>{[blue, green].map((c, i) => <linearGradient key={c} id={`${id}-${i}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c} stopOpacity=".17" /><stop offset="1" stopColor={c} stopOpacity=".02" /></linearGradient>)}</defs>
      <g fontSize={11 * scale} fill={muted}>
        <circle cx={w / 2 - 72 * scale} cy={12 * scale} r={3 * scale} fill={blue} /><text x={w / 2 - 62 * scale} y={16 * scale}>新建项目</text>
        <circle cx={w / 2 + 18 * scale} cy={12 * scale} r={3 * scale} fill={green} /><text x={w / 2 + 28 * scale} y={16 * scale}>完成任务</text>
        {[0, 30, 60, 90, 120].map(v => <g key={v}><line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#edf1f7" /><text x={left - 10 * scale} y={y(v) + 4 * scale} textAnchor="end">{v}</text></g>)}
        {Array.from({ length: range === 7 ? 7 : count }, (_, i) => {
          const fraction = i / ((range === 7 ? 7 : count) - 1), px = left + fraction * plotWidth;
          return <g key={i}><line x1={px} x2={px} y1={top} y2={bottom} stroke="#f1f4f8" /><text x={px} y={bottom + 20 * scale} textAnchor="middle" fontSize={10 * scale}>{dateAt(Math.round(fraction * (values.length - 1)))}</text></g>;
        })}
      </g>
      {[values, tasks].map((series, si) => <g key={si} data-chart style={{ transformOrigin: `center ${bottom}px` }}><polygon points={`${left},${bottom} ${line(series)} ${right},${bottom}`} fill={`url(#${id}-${si})`} /><polyline points={line(series)} fill="none" stroke={si ? green : blue} strokeWidth={1.8 * scale} strokeLinejoin="round" />{series.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={2 * scale} fill={si ? green : blue} />)}</g>)}
      <line x1={x(index)} x2={x(index)} y1={top} y2={bottom} stroke="#b9c7dc" strokeDasharray="3 3" />
      <rect x={left} y={top} width={plotWidth} height={plotHeight} fill="transparent" onPointerMove={e => { const box = e.currentTarget.getBoundingClientRect(); setActive(clamp(Math.round((e.clientX - box.left) / box.width * (values.length - 1)), 0, values.length - 1)); }} />
      <g style={{ pointerEvents: 'none' }}><circle cx={x(index)} cy={y(tasks[index])} r={4 * scale} fill={green} stroke="#fff" strokeWidth="2" />
        <g transform={`translate(${tooltipX},${top + 2 * scale}) scale(${scale})`}><rect width={tooltipWidth / scale} height={tooltipHeight / scale} rx="6" fill="#23334c" opacity=".96" /><text x="10" y="16" fill="#c0cede" fontSize="10">{dateAt(index)}</text>{[['新建项目', values[index], blue], ['完成任务', tasks[index], green]].map((row, i) => <g key={i}><circle cx="12" cy={31 + i * 17} r="3" fill={String(row[2])} /><text x="21" y={35 + i * 17} fill="#fff" fontSize="10">{row[0]}</text><text x="94" y={35 + i * 17} fill="#fff" textAnchor="end" fontSize="10" fontWeight="700">{row[1]}</text></g>)}</g>
      </g>
    </svg>
  </div>;
}

function BarChart() {
  const scale = useContext(ScaleContext);
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const data = [[175, 123], [150, 87], [99, 74], [125, 65], [100, 64], [116, 75]];
  const labels = ['项目', '任务', '客户', '合同', '回款', '工单'];
  const left = 32 * scale, right = w - 8 * scale, top = 38 * scale, bottom = h - 27 * scale;
  const band = Math.max(1, right - left) / data.length, barWidth = Math.min(20 * scale, band * .27);
  const y = (v: number) => bottom - v / 200 * Math.max(1, bottom - top);
  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight: 0, flex: 1 }}><svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" role="img" aria-label="各模块本月和上月对比：项目、任务、客户、合同、回款、工单" style={{ display: 'block' }} onMouseLeave={() => setActive(null)}>
    <g fill={muted} fontSize={11 * scale}><rect x={w - 120 * scale} y={8 * scale} width={8 * scale} height={8 * scale} rx="2" fill={blue} /><text x={w - 106 * scale} y={16 * scale}>本月</text><rect x={w - 58 * scale} y={8 * scale} width={8 * scale} height={8 * scale} rx="2" fill="#bbd8ff" /><text x={w - 44 * scale} y={16 * scale}>上月</text>
      {[0, 50, 100, 150, 200].map(v => <g key={v}><line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#eff2f7" /><text x={left - 9 * scale} y={y(v) + 4 * scale} textAnchor="end">{v}</text></g>)}
    </g>
    {data.map((pair, i) => { const cx = left + band * (i + .5); return <g key={i} onPointerEnter={() => setActive(i)} onTouchStart={() => setActive(i)}><rect x={left + band * i} y={top - 5} width={band} height={bottom - top + 5} rx="4" fill={active === i ? '#f0f6ff' : 'transparent'} />{pair.map((v, j) => <rect data-chart key={j} x={cx + (j ? 2 * scale : -barWidth - 2 * scale)} y={y(v)} width={barWidth} height={bottom - y(v)} rx="2" fill={j ? '#c6dfff' : blue} style={{ transformOrigin: `center ${bottom}px` }}><title>{labels[i]} · {j ? '上月' : '本月'}：{v}</title></rect>)}<text x={cx} y={bottom + 20 * scale} textAnchor="middle" fill="#77839b" fontSize={11 * scale}>{labels[i]}</text>{active === i && <text x={cx} y={top - 8 * scale} textAnchor="middle" fill={blue} fontSize={10 * scale}>{pair[0]} / {pair[1]}</text>}</g>; })}
  </svg></div>;
}

const initialTodos = [
  { title: '产品需求评审会议', priority: '高', date: '今天 10:00', done: false },
  { title: '整理4月运营活动方案', priority: '中', date: '今天 14:00', done: false },
  { title: '与客户沟通合同细节', priority: '高', date: '明天 10:00', done: false },
  { title: '提交项目周报', priority: '中', date: '04-25', done: false },
  { title: '设计稿评审', priority: '低', date: '04-25', done: false },
];
const initialProjects: { name: string; progress: number; status: string; icon: IconName; color: string }[] = [
  { name: '企业官网升级', progress: 80, status: '进行中', icon: 'home', color: blue },
  { name: '移动端 App 开发', progress: 60, status: '进行中', icon: 'building', color: green },
  { name: 'CRM 客户管理系统', progress: 40, status: '延期', icon: 'crm', color: '#ff861c' },
  { name: '数据中台建设', progress: 90, status: '进行中', icon: 'building', color: '#9b65ff' },
  { name: '运营活动项目', progress: 20, status: '未开始', icon: 'phone', color: '#02bdcb' },
];
const notices = [
  ['关于五一劳动节放假安排的通知', '04-24'], ['系统将于4月26日 22:00 进行维护升级', '04-23'],
  ['新版本客户管理功能已上线', '04-21'], ['2024Q1业绩总结会议资料', '04-20'], ['关于规范项目文档管理的通知', '04-18'],
];
const activities = [
  ['张三', '创建了项目「企业官网升级」', '04-24 10:23'], ['李四', '完成了任务「首页设计稿」', '04-24 09:41'],
  ['王五', '更新了客户「广汇科技」信息', '04-23 18:20'], ['张三', '上传了文件「需求文档 v1.2」', '04-23 16:05'], ['赵六', '提交了审批「市场活动预算」', '04-23 14:36'],
];
const shortcuts: { name: string; icon: IconName; color: string }[] = [
  { name: '新建项目', icon: 'plus', color: blue }, { name: '新建任务', icon: 'list', color: '#08b580' },
  { name: '新建客户', icon: 'users', color: '#9362ff' }, { name: '数据报表', icon: 'chart', color: '#ff913e' },
  { name: '文件中心', icon: 'folder', color: blue }, { name: '审批中心', icon: 'shield', color: '#ff6575' },
];

export default function WorkbenchDashboard() {
  const { ref: root, width, height } = useElementSize<HTMLDivElement>(1200, 820);
  const dialog = useRef<HTMLDialogElement>(null);
  const [range, setRange] = useState(30);
  const [todos, setTodos] = useState(initialTodos);
  const [projects, setProjects] = useState(initialProjects);
  const [customers, setCustomers] = useState(120);
  const [records, setRecords] = useState(activities);
  const [detail, setDetail] = useState<{ title: string; body?: string; create?: boolean }>({ title: '' });
  const [input, setInput] = useState('');
  const [toast, setToast] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || !root.current) return;
    const animations: Animation[] = [];
    root.current.querySelectorAll('[data-enter]').forEach((el, i) => animations.push(el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 420, delay: Math.min(i * 45, 360), easing: 'ease-out', fill: 'backwards' })));
    root.current.querySelectorAll('[data-float]').forEach(el => animations.push(el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(0)' }], { duration: 2500, iterations: 2, easing: 'ease-in-out' })));
    const finish = () => animations.forEach(a => a.finish());
    media.addEventListener('change', finish);
    return () => { animations.forEach(a => a.cancel()); media.removeEventListener('change', finish); };
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations = Array.from(root.current?.querySelectorAll('[data-chart]') ?? []).map((el, i) => el.animate([{ transform: 'scaleY(.02)', opacity: .2 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: 650, delay: i * 25, easing: 'ease-out' }));
    return () => animations.forEach(a => a.cancel());
  }, [range]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3200); return () => clearTimeout(timer); }, [toast]);
  const narrow = width < 720, compact = width < 1020;
  const scale = compact ? 1 : clamp(Math.min(width / 1240, height / 820), .92, 1.45);
  const gap = 14 * scale;
  const canvasHeight = Math.max(height, 724 * scale);
  const available = canvasHeight - gap * 3;
  const heroHeight = clamp(available * .2, 132 * scale, 192 * scale);
  const metricHeight = clamp(available * .14, 96 * scale, 132 * scale);
  const rest = available - heroHeight - metricHeight;
  const rows = compact ? 'auto auto auto auto' : `${heroHeight}px ${metricHeight}px ${rest * .51}px ${rest * .49}px`;
  const listStyle: CSSProperties = { display: 'grid', flex: 1, minHeight: 0, gridTemplateRows: 'repeat(5, minmax(0, 1fr))', gap: 3 * scale };
  const chartRowHeight = compact ? (narrow ? '290px 290px 250px' : `${310 * scale}px ${250 * scale}px`) : undefined;

  const open = (title: string, body?: string, create = false) => {
    setDetail({ title, body, create }); setInput(''); dialog.current?.showModal();
  };
  const more = (title: string, body: string) => <button type="button" onClick={() => open(title, body)} style={{ ...baseButton, display: 'flex', alignItems: 'center', color: muted, fontSize: '.92em', whiteSpace: 'nowrap', padding: '3px 0' }}>更多<Icon name="arrow" size={12} /></button>;
  const create = (event: React.FormEvent) => {
    event.preventDefault();
    const name = input.trim(); if (!name) return;
    if (detail.title === '新建项目') setProjects(p => [{ name, progress: 0, status: '未开始', icon: 'project', color: blue }, ...p]);
    if (detail.title === '新建任务') setTodos(t => [{ title: name, priority: '中', date: '待安排', done: false }, ...t]);
    if (detail.title === '新建客户') setCustomers(c => c + 1);
    const now = new Date();
    setRecords(r => [['张三', `${detail.title.replace('新建', '创建了') }「${name}」`, now.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })], ...r]);
    dialog.current?.close(); setToast(`${name} 已创建（保存在本次会话）`);
  };
  return <ScaleContext.Provider value={scale}><ReducedMotionContext.Provider value={reducedMotion}><div ref={root} style={{ boxSizing: 'border-box', width: '100%', height: '100%', minWidth: 0, minHeight: 0, overflow: 'auto', background: '#f2f5fa', padding: narrow ? 12 : 16 * scale, color: ink, fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif', fontSize: 13 * scale, lineHeight: 1.5, fontVariantNumeric: 'tabular-nums', colorScheme: 'light' }}>
    <main style={{ boxSizing: 'border-box', width: '100%', height: compact ? 'auto' : canvasHeight, minHeight: compact ? '100%' : 0, minWidth: 0, display: 'grid', alignContent: 'start', gridTemplateRows: rows, gap }}>
      <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : '1.3fr 1fr', gridAutoRows: narrow ? '164px' : undefined, minHeight: 0, gap }}>
        <MotionCard style={{ position: 'relative', minHeight: 0, display: 'flex', alignItems: 'center', borderRadius: 10, overflow: 'hidden', background: 'linear-gradient(115deg,#dfedff 0%,#e5f1ff 56%,#cce3ff 100%)', padding: `${20 * scale}px ${30 * scale}px`, boxSizing: 'border-box' }}>
          <WelcomeArt /><div style={{ position: 'relative', zIndex: 1, maxWidth: '62%' }}><h1 style={{ fontSize: narrow ? 23 : 27 * scale, margin: '0 0 5px', fontWeight: 750 }}>你好，张三！</h1><p style={{ fontSize: '1.3em', margin: '0 0 11px', whiteSpace: 'nowrap' }}>新的一天，继续加油 💪</p><p style={{ color: '#79899e', margin: 0, fontSize: narrow ? 12 : 14 * scale }}>专注目标，高效协作，让工作更简单。</p></div>
        </MotionCard>
        <MotionCard style={{ ...panelStyle, minHeight: 0, boxSizing: 'border-box', padding: `${16 * scale}px ${17 * scale}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 10 * scale }}><h2 style={{ fontSize: '1.23em', margin: 0 }}>快捷入口</h2><span style={{ fontSize: '.85em', color: '#65718a', whiteSpace: 'nowrap' }}>2024年4月24日　星期三　 <span style={{ fontSize: 19 }}>🌤️</span>　多云　22°C</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0,1fr))', border: '1px solid #f0f3f8', borderRadius: 10, padding: `${12 * scale}px 0`, flex: 1, alignItems: 'center', background: 'linear-gradient(#fcfdff,#fafbfe)' }}>
            {shortcuts.map((item, i) => <button type="button" key={item.name} onClick={() => open(item.name, i === 3 ? '本月模块数据\n项目：175　任务：150　客户：99\n合同：125　回款：100　工单：116' : i === 4 ? '需求文档 v1.2　·　张三　·　04-23\n项目周报.xlsx　·　李四　·　04-22\n2024Q1业绩总结.pdf　·　王五　·　04-20' : '市场活动预算　·　赵六　·　待审批\n设计资源采购　·　李四　·　已通过', i < 3)} onPointerEnter={e => { e.currentTarget.style.transform = reducedMotion ? 'none' : 'translateY(-3px)'; }} onPointerLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }} style={{ ...baseButton, padding: 0, display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 8, transition: reducedMotion ? 'none' : 'transform 160ms ease-out' }}><span style={{ width: (narrow ? 33 : 41) * scale, height: (narrow ? 33 : 41) * scale, borderRadius: 9, background: `linear-gradient(145deg,${item.color},${item.color}da)`, color: '#fff', display: 'grid', placeItems: 'center', boxShadow: `0 4px 10px ${item.color}19` }}><Icon name={item.icon} size={23 * scale} /></span><span style={{ fontSize: narrow ? 10 : 12 * scale, whiteSpace: 'nowrap' }}>{item.name}</span></button>)}
          </div>
        </MotionCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${width < 420 ? 1 : compact ? 2 : 4},minmax(0,1fr))`, gridAutoRows: compact ? '112px' : undefined, minHeight: 0, gap }}>
        <Metric title="项目总数" value={48 + projects.length - initialProjects.length} growth={14} color={blue} icon="project" />
        <Metric title="任务总数" value={362 + todos.length - initialTodos.length} growth={8} color={green} icon="list" />
        <Metric title="客户总数" value={customers} growth={6} color="#ff851a" icon="users" />
        <Metric title="本月收入" value={86420} growth={12} color="#9c68ff" icon="money" currency />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : compact ? '1fr 1fr' : '1.2fr 1fr .94fr', gridTemplateRows: chartRowHeight, gridAutoRows: narrow ? '290px' : undefined, gap, minHeight: 0 }}>
        <Panel title="业务趋势" extra={<div aria-label="业务趋势时间范围" style={{ display: 'flex', border: '1px solid #eaf0f8', borderRadius: 5, padding: 2 }}>{[7, 30, 365].map(v => <button key={v} type="button" aria-pressed={range === v} onClick={() => setRange(v)} style={{ ...baseButton, fontSize: '.85em', padding: '3px 9px', borderRadius: 3, color: range === v ? blue : muted, background: range === v ? '#eaf3ff' : 'transparent', boxShadow: range === v ? '0 0 0 1px #90bcff' : 'none', whiteSpace: 'nowrap' }}>{v === 365 ? '近一年' : `近${v}天`}</button>)}</div>}><TrendChart range={range} /></Panel>
        <Panel title="各模块数据统计"><BarChart /></Panel>
        <Panel title="待办事项" style={compact && !narrow ? { gridColumn: '1 / -1' } : undefined} extra={more('全部待办事项', todos.map(t => `${t.done ? '✓' : '○'} ${t.title}　${t.date}`).join('\n'))}>
          <div style={listStyle}>{todos.slice(0, 5).map((t, i) => <label key={`${t.title}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 10 * scale, minHeight: 0, cursor: 'pointer' }}><input type="checkbox" checked={t.done} onChange={() => setTodos(list => list.map((todo, index) => index === i ? { ...todo, done: !todo.done } : todo))} style={{ width: 17 * scale, height: 17 * scale, margin: 0, accentColor: blue, cursor: 'pointer', flexShrink: 0 }} /><span style={{ ...ellipsis, flex: 1, color: t.done ? muted : '#495570', textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span><span style={{ padding: '1px 8px', fontSize: '.85em', borderRadius: 5, background: t.priority === '高' ? '#ffebed' : t.priority === '中' ? '#fff0df' : '#e8f2ff', color: t.priority === '高' ? '#ff555e' : t.priority === '中' ? '#ff8b22' : blue }}>{t.priority}</span><time style={{ color: muted, fontSize: '.85em', minWidth: 72 * scale, textAlign: 'right' }}>{t.date}</time></label>)}</div>
        </Panel>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : compact ? '1fr 1fr' : '1.05fr .94fr 1.2fr', gridAutoRows: compact ? '270px' : undefined, gap, minHeight: 0 }}>
        <Panel title="项目进度" extra={more('全部项目', projects.map(p => `${p.name}　${p.progress}%　${p.status}`).join('\n'))}>
          <div style={listStyle}>{projects.slice(0, 5).map((p, i) => <button key={`${p.name}-${i}`} type="button" onClick={() => open(p.name, `项目状态：${p.status}\n当前进度：${p.progress}%\n负责人：张三\n下一步：${p.progress === 0 ? '完善项目计划并分配任务' : '跟进当前里程碑与交付任务'}`)} style={{ ...baseButton, display: 'flex', alignItems: 'center', gap: 9 * scale, padding: '3px 0', textAlign: 'left', minWidth: 0, minHeight: 0 }}><span style={{ background: p.color, borderRadius: 6, width: 28 * scale, height: 28 * scale, color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={p.icon} size={17 * scale} /></span><span style={{ ...ellipsis, flex: 1, fontSize: '.92em', color: '#46536d' }}>{p.name}</span><span role="progressbar" aria-label={p.name} aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} style={{ width: '23%', height: 5, borderRadius: 4, background: '#e5eaf1', overflow: 'hidden' }}><span data-chart style={{ display: 'block', height: '100%', width: `${p.progress}%`, borderRadius: 4, background: blue }} /></span><span style={{ color: muted, width: 31 * scale, fontSize: '.85em', textAlign: 'right' }}>{p.progress}%</span><span style={{ fontSize: '.85em', borderRadius: 5, padding: '2px 7px', whiteSpace: 'nowrap', color: p.status === '延期' ? '#ff565e' : p.status === '未开始' ? '#8390a4' : blue, background: p.status === '延期' ? '#ffedef' : p.status === '未开始' ? '#f1f4f8' : '#eaf3ff' }}>{p.status}</span></button>)}</div>
        </Panel>
        <Panel title="最新通知公告" extra={more('全部通知公告', notices.map(n => `${n[1]}　${n[0]}`).join('\n'))}>
          <div style={{ ...listStyle, position: 'relative' }}><span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 18, bottom: 18, width: 1, background: '#e5efff' }} />{notices.map(([title, date]) => <button type="button" key={title} onClick={() => open(title, `${date} · 行政与运营中心\n\n${title.includes('维护') ? '计划于4月26日22:00进行系统维护升级。请提前保存工作内容，具体恢复时间以系统通知为准。' : title.includes('放假') ? '五一劳动节假期安排已发布，请各团队提前做好工作交接，并合理安排项目进度。' : '相关资料已更新，请团队成员及时查看，并与项目负责人确认后续安排。'}\n\n（此内容为界面演示）`)} style={{ ...baseButton, display: 'flex', alignItems: 'center', gap: 13 * scale, padding: '3px 0', minHeight: 0, minWidth: 0, textAlign: 'left' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: blue, flexShrink: 0, position: 'relative', boxShadow: '0 0 0 3px #fff' }} /><span style={{ ...ellipsis, flex: 1, color: '#505c74', fontSize: '.92em' }}>{title}</span><time style={{ fontSize: '.85em', color: muted, flexShrink: 0 }}>{date}</time></button>)}</div>
        </Panel>
        <Panel title="近期操作记录" style={compact && !narrow ? { gridColumn: '1 / -1' } : undefined} extra={more('全部操作记录', records.map(r => r.join('　')).join('\n'))}>
          <div style={{ overflow: 'auto', flex: 1, minHeight: 0 }}><table style={{ width: '100%', height: '100%', tableLayout: 'fixed', borderCollapse: 'collapse', fontSize: '.85em', textAlign: 'left', whiteSpace: 'nowrap' }}><colgroup><col style={{ width: '23%' }} /><col style={{ width: '49%' }} /><col style={{ width: '28%' }} /></colgroup><thead><tr style={{ background: '#f3f6fa', color: '#8791a3' }}>{['操作人', '操作内容', '操作时间'].map(label => <th key={label} scope="col" style={{ padding: `${6 * scale}px ${5 * scale}px`, fontWeight: 400 }}>{label}</th>)}</tr></thead><tbody>{records.slice(0, 5).map(([name, content, date], i) => <tr key={`${name}-${content}-${i}`} style={{ borderBottom: i === 4 ? 0 : '1px solid #f1f4f8' }}><td style={{ padding: `${2 * scale}px ${5 * scale}px`, color: '#536078' }}><span style={{ display: 'inline-grid', placeItems: 'center', verticalAlign: 'middle', marginRight: 7 * scale, width: 19 * scale, height: 19 * scale, boxSizing: 'border-box', borderRadius: '50%', fontSize: '.85em', background: ['#e3edf6', '#dfeee8', '#e8e5f4'][i % 3], color: '#52677d', border: '2px solid #f6f8fc' }}>{name.slice(0, 1)}</span>{name}</td><td style={{ padding: `${2 * scale}px ${5 * scale}px`, color: '#627089', overflow: 'hidden', textOverflow: 'ellipsis' }} title={content}>{content}</td><td style={{ padding: `${2 * scale}px ${5 * scale}px`, color: muted }}>{date}</td></tr>)}</tbody></table></div>
        </Panel>
      </div>
    </main>

    <dialog ref={dialog} aria-labelledby="workbench-dialog-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} style={{ border: '1px solid #e3eaf4', borderRadius: 14, padding: 0, width: 440, maxWidth: 'calc(100vw - 40px)', color: ink, background: '#fff', boxShadow: '0 20px 80px #15203930', font: 'inherit' }}><div style={{ padding: 24 }}><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}><h2 id="workbench-dialog-title" style={{ fontSize: 18, margin: 0 }}>{detail.title}</h2><button type="button" aria-label="关闭弹窗" onClick={() => dialog.current?.close()} style={{ ...baseButton, color: muted, fontSize: 24, lineHeight: 1, padding: 5 }}>×</button></div>{detail.create ? <form onSubmit={create}><label style={{ display: 'grid', gap: 9, color: '#68748a', fontSize: 13 }}>名称<input autoFocus required maxLength={40} value={input} onChange={e => setInput(e.target.value)} placeholder="请输入名称" style={{ boxSizing: 'border-box', width: '100%', border: '1px solid #dce5f1', borderRadius: 7, padding: '11px 12px', font: 'inherit', color: ink, background: '#fff' }} /></label><p style={{ color: muted, fontSize: '.92em', margin: '12px 0 20px' }}>演示数据保存在当前会话中。</p><button type="submit" style={{ ...baseButton, background: blue, color: '#fff', padding: '10px 22px', borderRadius: 7 }}>确认创建</button></form> : <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '1em', color: '#637088', lineHeight: 2, margin: 0 }}>{detail.body}</p>}</div></dialog>
    <div role="status" aria-live="polite" style={{ position: 'fixed', bottom: 'max(24px, env(safe-area-inset-bottom))', left: '50%', transform: `translate(-50%, ${toast ? '0' : '14px'})`, opacity: toast ? 1 : 0, transition: reducedMotion ? 'none' : 'opacity 180ms ease-out, transform 180ms ease-out', pointerEvents: 'none', zIndex: 20, maxWidth: '85vw', borderRadius: 9, background: '#23334c', color: '#fff', padding: '11px 20px', boxShadow: '0 5px 20px #15203920', fontSize: 13 }}>{toast}</div>
  </div></ReducedMotionContext.Provider></ScaleContext.Provider>;
}
