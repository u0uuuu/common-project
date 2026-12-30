import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/**
 * 销售管理工作台，单文件、仅依赖 React。所有样式均使用 style 属性。
 * 使用 <SalesWorkspace />；父容器需要明确高度，组件占其宽高 100%。
 * 桌面按容器宽高分配区域，窄屏重排并在内部滚动。数据为本地演示，刷新后重置。
 */
const BLUE = '#227cff', GREEN = '#10bf82', INK = '#17223b', MUTED = '#8793aa';
const button: CSSProperties = { border: 0, background: 'transparent', padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' };
const truncate: CSSProperties = { minWidth: 0, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' };
const Motion = createContext({ scale: 1, reduced: false });
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

function useSize<T extends HTMLElement>(width = 1100, height = 850) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width, height });
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width), height = Math.round(entry.contentRect.height);
      if (width > 0 && height > 0) setSize(old => old.width === width && old.height === height ? old : { width, height });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, ...size };
}

type IconKind = 'bag' | 'cart' | 'user' | 'eye' | 'order' | 'addUser' | 'speaker' | 'box' | 'chart' | 'settings' | 'team' | 'chevron' | 'arrow' | 'plus';
function Icon({ kind, size = 22 }: { kind: IconKind; size?: number }) {
  const paths: Record<IconKind, ReactNode> = {
    bag: <><path d="M5 8h14l1 13H4z" /><path d="M8 9V6a4 4 0 0 1 8 0v3m-7 4 3 3 4-5" /></>,
    cart: <><path d="M2 3h3l3 13h11l3-10H6M9 10h10" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></>,
    user: <><circle cx="12" cy="7" r="4" fill="currentColor" stroke="none" /><path d="M3 22v-3a9 9 0 0 1 18 0v3" fill="currentColor" stroke="none" /></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="4" /></>,
    order: <><path d="M4 21V3h13v7M7 7h7M7 11h5M7 15h4M15 17h8M19 13v8" /></>,
    addUser: <><circle cx="9" cy="7" r="4" fill="currentColor" stroke="none" /><path d="M1 22v-3a8 8 0 0 1 13-6v9z" fill="currentColor" stroke="none" /><path d="M18 13v9m-4-4h9" /></>,
    speaker: <><path d="m3 9 17-6v18L3 15zM6 16l2 6h4l-2-5M23 9v6" /><path d="M3 10v4" /></>,
    box: <><path d="m12 2 10 5-10 5L2 7zM2 7v11l10 5 10-5V7M12 12v11" /></>,
    chart: <path d="M3 20V12m6 8V6m6 14V2m6 18V9" strokeWidth="3" />,
    settings: <><path d="m9 2 6 0 1 4 4 1 2 5-3 3 1 4-5 3-3-3-4 2-4-4 2-4-3-3 3-5 4 1z" /><circle cx="12" cy="12" r="3" /></>,
    team: <><circle cx="9" cy="7" r="3" /><circle cx="18" cy="8" r="2" /><path d="M2 21v-4a7 7 0 0 1 14 0v4zM18 13q5 0 5 7" /><path d="M9 14v5m-2-2h4" /></>,
    chevron: <path d="m9 5 7 7-7 7" />, arrow: <path d="M3 12h17m-6-6 6 6-6 6" />, plus: <path d="M12 4v16M4 12h16" />,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>{paths[kind]}</svg>;
}

function Card({ children, style, title, extra }: { children: ReactNode; style?: CSSProperties; title?: string; extra?: ReactNode }) {
  const { scale, reduced } = useContext(Motion);
  const [hover, setHover] = useState(false), [focus, setFocus] = useState(false), [press, setPress] = useState(false);
  return <section data-card data-enter
    onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true); }}
    onPointerLeave={() => { setHover(false); setPress(false); }}
    onPointerDown={e => { if (e.button === 0 && (e.target as Element).closest('button,input,select,label')) setPress(true); }}
    onPointerUp={() => setPress(false)} onPointerCancel={() => setPress(false)}
    onFocusCapture={() => setFocus(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { setFocus(false); setPress(false); } }}
    style={{ boxSizing: 'border-box', minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', padding: `${15 * scale}px ${17 * scale}px`, background: '#ffffffed', border: '1px solid #edf2f9', borderRadius: 12 * scale, ...style, position: 'relative', isolation: 'isolate', transform: reduced ? 'none' : press ? 'translateY(-1px) scale(.998)' : hover || focus ? 'translateY(-3px)' : 'translateY(0)', transition: reduced ? 'none' : 'transform 180ms ease-out' }}>
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, borderRadius: 'inherit', boxShadow: '0 9px 24px #193b6a10, 0 0 0 1px #227cff1b', opacity: hover || focus ? 1 : 0, transition: reduced ? 'none' : 'opacity 180ms ease-out', pointerEvents: 'none' }} />
    {title && <header style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 * scale, marginBottom: 12 * scale }}><h2 style={{ margin: 0, fontSize: '1.16em', fontWeight: 750, whiteSpace: 'nowrap' }}>{title}</h2>{extra}</header>}
    {children}
  </section>;
}

function Count({ value, currency }: { value: number; currency?: boolean }) {
  const { reduced } = useContext(Motion);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (reduced) { setDisplay(value); return; }
    let frame = 0, start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      const p = Math.min((time - start) / 1000, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);
  return <span aria-label={`${currency ? '人民币' : ''}${value}`}><span aria-hidden="true">{currency ? '¥ ' : ''}{display.toLocaleString('en-US')}</span></span>;
}

function Mountains() {
  const uid = useId().replace(/:/g, '');
  return <svg viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 'inherit', opacity: .85, pointerEvents: 'none' }}>
    <defs><linearGradient id={`${uid}-sky`} x2="0" y2="1"><stop stopColor="#cae5ff" /><stop offset="1" stopColor="#f4faff" /></linearGradient><linearGradient id={`${uid}-haze`}><stop stopColor="#d9edff" stopOpacity="0" /><stop offset=".56" stopColor="#eff8ff" stopOpacity=".2" /><stop offset="1" stopColor="#e6f4ff" /></linearGradient></defs>
    <rect width="1200" height="180" fill={`url(#${uid}-sky)`} /><path d="m0 146 74-10 80 9 79-31 28 7 46-25 21 8 20-15 33 9 32-19 27 11 41-18 42 8 52-24 25 6 31-25 22 4 23-13 33 18 24 26 37 3 40 34 50-14 57 22 47-17 56 20 80-16 83 18v51H0z" fill="#b3d8f8" />
    <path d="m410 135 61-18 50-36 27 7 43-33 23 4 25-12 33 17 17 22 35 3 43 38 49-9 52 27z" fill="#99c4e9" /><path d="m520 81 29 8 42-34 23 4 25-12-8 21 16 26-28-22-6 30-21-33-22 27 2-15-25 17z" fill="#e9f5ff" /><path d="m639 47 33 17 17 22 35 3-20 8-30-19-5-12-12 8z" fill="#e1f1ff" />
    <path d="M0 152q110-24 230-1t220-8 170-8 210 14 370-15v46H0z" fill="#cee5f7" /><path d="m660 180 28-21 27 3 35-28 29 9 14-7 34 23 21-3 39 15 33-13 44 18 43-25 31 9 41-16 36 13 45-2 40 25z" fill="#94bbd5" />
    {Array.from({ length: 29 }, (_, i) => { const x = 680 + i * 14, h = 12 + (i * 7 % 18); return <path key={i} d={`m${x} ${174 - h} -${h / 3} ${h * .65}h${h / 5}l-${h / 3} ${h * .35}h${h * .8}l-${h / 3}-${h * .35}h${h / 5}z`} fill="#638eac" opacity={.25 + i % 3 * .12} />; })}
    <rect width="1200" height="180" fill={`url(#${uid}-haze)`} />
  </svg>;
}

const series = [3, 7, 8, 12, 11, 10, 12, 11, 20, 24, 20, 15, 16, 20, 25, 28, 26, 25, 21, 18, 20, 25, 24, 26, 30, 29, 31, 27, 29, 39, 40, 37, 40];
function smooth(points: [number, number][]) {
  return points.map((p, i) => {
    if (!i) return `M${p[0]} ${p[1]}`;
    const a = points[Math.max(0, i - 2)], b = points[i - 1], c = points[Math.min(points.length - 1, i + 1)];
    return `C${b[0] + (p[0] - a[0]) / 6} ${b[1] + (p[1] - a[1]) / 6},${p[0] - (c[0] - b[0]) / 6} ${p[1] - (c[1] - b[1]) / 6},${p[0]} ${p[1]}`;
  }).join(' ');
}

function SalesChart({ range }: { range: number }) {
  const { scale } = useContext(Motion), { ref, width: w, height: h } = useSize<HTMLDivElement>(430, 220);
  const uid = useId().replace(/:/g, ''), [active, setActive] = useState<number | null>(null);
  const values = range === 7 ? series.slice(-7) : range === 90 ? series.map((n, i) => n * .85 + i * .15) : series;
  const previous = values.map((n, i) => Math.max(2, n * .62 + Math.sin(i * .85) * 2.3));
  const left = 42 * scale, right = w - 18 * scale, top = 34 * scale, bottom = h - 26 * scale;
  const x = (i: number) => left + i / (values.length - 1) * Math.max(1, right - left), y = (n: number) => bottom - n / 45 * Math.max(1, bottom - top);
  const points = (v: number[]): [number, number][] => v.map((n, i) => [x(i), y(n)]);
  const index = clamp(active ?? Math.round((values.length - 1) * .55), 0, values.length - 1);
  const tw = 96 * scale, tx = clamp(x(index) - tw / 2, left, Math.max(left, right - tw));
  return <div ref={ref} style={{ minHeight: 0, flex: 1, width: '100%' }}><svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" role="img" aria-label={`近${range}天销售趋势，本期与上期对比`} style={{ display: 'block' }} onPointerLeave={() => setActive(null)}>
    <defs><linearGradient id={`${uid}-area`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={BLUE} stopOpacity=".16" /><stop offset="1" stopColor={BLUE} stopOpacity=".015" /></linearGradient></defs>
    <g fill={MUTED} fontSize={10 * scale}><rect x="5" y={5 * scale} width={12 * scale} height={4 * scale} rx="2" fill={BLUE} /><text x={24 * scale} y={11 * scale}>本期</text><rect x={66 * scale} y={5 * scale} width={12 * scale} height={4 * scale} rx="2" fill="#cadcf4" /><text x={86 * scale} y={11 * scale}>上期</text>
      {[0, 10, 20, 30, 40].map(n => <g key={n}><line x1={left} x2={right} y1={y(n)} y2={y(n)} stroke="#e9eff7" strokeDasharray="2 3" /><text x={left - 8 * scale} y={y(n) + 3 * scale} textAnchor="end">{(n * 1000).toLocaleString('en-US')}</text></g>)}
      {Array.from({ length: 6 }, (_, i) => <g key={i}><line x1={left + (right - left) * i / 5} x2={left + (right - left) * i / 5} y1={top} y2={bottom} stroke="#edf2f8" strokeDasharray="2 3" /><text x={left + (right - left) * i / 5} y={bottom + 19 * scale} textAnchor="middle">{range === 7 ? `4/${18 + i}` : range === 90 ? ['2/1', '2/16', '3/1', '3/16', '4/1', '4/24'][i] : ['4/1', '4/5', '4/10', '4/15', '4/20', '4/24'][i]}</text></g>)}
    </g>
    <g data-chart style={{ transformOrigin: `center ${bottom}px` }}><path d={`${smooth(points(values))}L${right} ${bottom}H${left}Z`} fill={`url(#${uid}-area)`} /><path d={smooth(points(previous))} fill="none" stroke="#c4d9f6" strokeWidth={2 * scale} /><path d={smooth(points(values))} fill="none" stroke={BLUE} strokeWidth={2 * scale} /></g>
    <line x1={x(index)} x2={x(index)} y1={top} y2={bottom} stroke="#b3c7e3" strokeDasharray="3 3" />{[values, previous].map((v, i) => <circle key={i} cx={x(index)} cy={y(v[index])} r={4.5 * scale} fill={i ? '#c9dcf4' : BLUE} stroke="#fff" strokeWidth="1.5" />)}
    <rect x={left} y={top} width={Math.max(1, right - left)} height={Math.max(1, bottom - top)} fill="transparent" onPointerMove={e => { const box = e.currentTarget.getBoundingClientRect(); setActive(clamp(Math.round((e.clientX - box.left) / box.width * (values.length - 1)), 0, values.length - 1)); }} />
    <g transform={`translate(${tx} ${top - 9 * scale}) scale(${scale})`} style={{ pointerEvents: 'none' }}><rect width="96" height="62" rx="7" fill="#fff" stroke="#eaf0f8" /><text x="10" y="17" fill="#65718a" fontSize="10">{range === 30 ? `4月${Math.round(index / (values.length - 1) * 23) + 1}日` : `第 ${index + 1} 期`}</text>{[values, previous].map((v, i) => <g key={i}><circle cx="11" cy={31 + i * 16} r="3" fill={i ? '#c9dcf4' : BLUE} /><text x="20" y={34 + i * 16} fill="#65718a" fontSize="9">{i ? '上期' : '本期'}：</text><text x="87" y={34 + i * 16} fill={INK} textAnchor="end" fontSize="9">{Math.round(v[index] * 1000).toLocaleString('en-US')}</text></g>)}</g>
  </svg></div>;
}

const channels = [{ name: '线上商城', value: 42.5, color: '#3287ff' }, { name: '线下门店', value: 24.1, color: '#15c886' }, { name: '代理渠道', value: 16.8, color: '#ffb840' }, { name: '老客户复购', value: 10.3, color: '#9666ff' }, { name: '其他', value: 6.3, color: '#c4d2e7' }];
function Sources({ orders, range }: { orders: number; range: number }) {
  const { scale } = useContext(Motion), [active, setActive] = useState<number | null>(null);
  let offset = 0;
  return <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: 9 * scale }}>
    <svg viewBox="0 0 220 220" role="img" aria-label="订单来源分布：线上商城42.5%，线下门店24.1%，代理渠道16.8%，老客户复购10.3%，其他6.3%" style={{ width: '54%', height: '100%', display: 'block', overflow: 'visible', flexShrink: 0 }}>
      <g data-chart style={{ transformOrigin: '110px 110px' }}>{channels.map((c, i) => { const start = offset; offset += c.value; return <circle key={c.name} cx="110" cy="110" r="82" fill="none" stroke={c.color} strokeWidth={active === i ? 31 : 27} strokeDasharray={`${Math.max(0, c.value - .7)} ${100 - Math.max(0, c.value - .7)}`} strokeDashoffset={-start} pathLength="100" transform="rotate(-90 110 110)" opacity={active === null || active === i ? 1 : .38} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)}><title>{c.name}：{c.value}%</title></circle>; })}</g>
      <text x="110" y="101" textAnchor="middle" fontSize="13" fill={MUTED}>{active === null ? '总订单' : channels[active].name}</text><text x="110" y="128" textAnchor="middle" fontSize="24" fill={INK} fontWeight="750">{active === null ? Math.round(orders * (range === 7 ? .25 : range === 90 ? 2.7 : 1)).toLocaleString('en-US') : `${channels[active].value}%`}</text>
    </svg>
    <div style={{ flex: 1, minWidth: 0, display: 'grid', gap: 12 * scale }}>{channels.map((c, i) => <button type="button" key={c.name} aria-pressed={active === i} onClick={() => setActive(active === i ? null : i)} style={{ ...button, display: 'flex', alignItems: 'center', gap: 7 * scale, fontSize: '.84em', textAlign: 'left', opacity: active === null || active === i ? 1 : .5 }}><span style={{ width: 8 * scale, height: 8 * scale, borderRadius: '50%', background: c.color, flexShrink: 0 }} /><span style={{ ...truncate, flex: 1, color: '#66728a' }}>{c.name}</span><span style={{ color: '#53617b', flexShrink: 0 }}>{c.value}%</span></button>)}</div>
  </div>;
}

const initialMembers = [{ name: '我', status: '在线', color: '#b8cbe0' }, { name: '张三', status: '在线', color: '#bfdef2' }, { name: '李四', status: '工作中', color: '#b8d4e9' }, { name: '王五', status: '离开', color: '#c5d5ee' }, { name: '赵六', status: '在线', color: '#ccdaeb' }];
function Avatar({ index, size = 36 }: { index: number; size?: number }) {
  const female = index % 5 === 2 || index % 5 === 4;
  return <svg viewBox="0 0 44 44" width={size} height={size} aria-hidden="true" style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}><circle cx="22" cy="22" r="22" fill={initialMembers[index % 5].color} /><path d="M7 44q1-15 15-15t15 15" fill={female ? '#334a62' : index % 2 ? '#eff6fb' : '#243749'} />{female && <path d="M10 32V17q0-14 12-14t12 14v16" fill="#28303a" />}<path d="M18 27v6q4 4 8 0v-6" fill="#e1ad92" /><ellipse cx="22" cy="19" rx="9" ry="12" fill="#f0c5a8" /><path d={female ? 'M12 20q-3-17 10-17 14 0 10 19l-5-13q-6 8-15 8z' : 'M12 20q-5-14 5-16 14-4 16 10l-3 8-2-10q-8 3-14-1z'} fill="#252d39" /><path d="M17 19h2m6 0h2" stroke="#5a473f" strokeLinecap="round" /><path d="M20 25q2 2 4 0" fill="none" stroke="#c18476" strokeLinecap="round" />{!female && <path d="m17 32 5 5 5-5 3 12H14z" fill="#fff" opacity=".6" />}</svg>;
}

const initialTasks = [
  { text: '审核 4 条新客户资料', time: '今天 10:00', done: false, urgent: true },
  { text: '处理订单售后问题', time: '今天 11:30', done: true, urgent: false },
  { text: '准备下周运营活动方案', time: '今天 15:00', done: false, urgent: false },
  { text: '查看月度财务报表', time: '今天 17:00', done: false, urgent: false },
  { text: '与合作方确认合同细节', time: '4月25日', done: false, urgent: false },
];
const initialNotices = [
  { tag: '重要', color: '#f45d65', title: '关于五一劳动节放假安排的通知', date: '04-24' },
  { tag: '活动', color: BLUE, title: '2024年春季新品发布会即将开启', date: '04-22' },
  { tag: '系统', color: GREEN, title: '系统将于4月26日 02:00-04:00 进行升级维护', date: '04-20' },
  { tag: '政策', color: '#f6a12a', title: '关于优化客户分级管理规则的说明', date: '04-18' },
];
const initialActivity = [
  { name: '张三', text: '提交了新的客户资料', date: '10 分钟前', icon: 'bag' as IconKind, color: GREEN, member: 1 },
  { name: '李四', text: '更新了产品「云擎 Pro」的价格信息', date: '26 分钟前', icon: 'bag' as IconKind, color: '#f5b132', member: 2 },
  { name: '王五', text: '完成了订单 #20240424001 的发货', date: '1 小时前', icon: 'order' as IconKind, color: '#9566ed', member: 3 },
  { name: '赵六', text: '发表了新的评论：“这个方案很棒！”', date: '2 小时前', icon: 'eye' as IconKind, color: '#6298c3', member: 4 },
];
const actions: { label: string; icon: IconKind; color: string }[] = [
  { label: '新建订单', icon: 'order', color: '#3f91ff' }, { label: '添加客户', icon: 'addUser', color: '#13c687' }, { label: '发布公告', icon: 'speaker', color: '#ff9c36' },
  { label: '上传产品', icon: 'box', color: '#9c72ff' }, { label: '数据报表', icon: 'chart', color: '#4a9cff' }, { label: '系统设置', icon: 'settings', color: '#9aaac2' },
];

function Calendar({ selected, onSelect, onOpen, dense = false }: { selected: Date; onSelect: (d: Date) => void; onOpen: (title: string, body: string) => void; dense?: boolean }) {
  const { scale } = useContext(Motion);
  const [month, setMonth] = useState(new Date(2024, 3, 1));
  const year = month.getFullYear(), m = month.getMonth(), leading = (new Date(year, m, 1).getDay() + 6) % 7;
  const days = new Date(year, m + 1, 0).getDate(), cellCount = Math.ceil((days + leading) / 7) * 7;
  const appointments = [['10:00', '产品需求评审会', '会议室 A301'], ['14:00', '运营周例会', '线上会议'], ['16:30', '与渠道商沟通合作', '腾讯会议']];
  return <Card title="日程安排" style={{ height: '100%', ...(dense ? { padding: `${12 * scale}px ${14 * scale}px` } : {}) }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 * scale, marginBottom: 10 * scale }}><strong style={{ fontSize: '1.12em' }}>{year}年{m + 1}月</strong><div style={{ display: 'flex', gap: 6 * scale }}><button type="button" onClick={() => { setMonth(new Date(2024, 3, 1)); onSelect(new Date(2024, 3, 24)); }} style={{ ...button, padding: '3px 8px', fontSize: '.8em', border: '1px solid #e5edf8', borderRadius: 5 }}>今天</button>{[-1, 1].map(n => <button type="button" key={n} aria-label={n < 0 ? '上个月' : '下个月'} onClick={() => setMonth(new Date(year, m + n, 1))} style={{ ...button, padding: '3px 5px', border: '1px solid #e5edf8', borderRadius: 5, transform: n < 0 ? 'rotate(180deg)' : undefined }}><Icon kind="chevron" size={13 * scale} /></button>)}</div></div>
    <div style={{ flex: 1, minHeight: (dense ? 100 : 150) * scale, display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gridTemplateRows: `${(dense ? 18 : 22) * scale}px repeat(${cellCount / 7}, minmax(0,1fr))`, textAlign: 'center', gap: 2 }}>{['一', '二', '三', '四', '五', '六', '日'].map(d => <span key={d} style={{ color: MUTED, fontSize: '.8em' }}>{d}</span>)}{Array.from({ length: cellCount }, (_, i) => {
      const date = new Date(year, m, i - leading + 1), current = date.getMonth() === m, active = date.toDateString() === selected.toDateString();
      return <button type="button" key={i} aria-label={`${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`} aria-pressed={active} onClick={() => { onSelect(date); if (!current) setMonth(new Date(date.getFullYear(), date.getMonth(), 1)); }} style={{ ...button, justifySelf: 'center', alignSelf: 'center', width: (dense ? 22 : 28) * scale, height: (dense ? 18 : 28) * scale, borderRadius: '50%', fontSize: '.84em', background: active ? BLUE : 'transparent', color: active ? '#fff' : current ? INK : '#b9c1cc', position: 'relative' }}>{date.getDate()}{current && [8, 10].includes(date.getDate()) && <span style={{ position: 'absolute', width: 4, height: 4, borderRadius: '50%', background: BLUE, bottom: 0, left: 'calc(50% - 2px)' }} />}</button>;
    })}</div>
    <div style={{ display: 'grid', gap: (dense ? 4 : 6) * scale, marginTop: (dense ? 8 : 12) * scale, flexShrink: 0 }}>{appointments.map(([time, title, room], i) => <button type="button" key={time} onClick={() => onOpen(title, `${selected.getFullYear()}年${selected.getMonth() + 1}月${selected.getDate()}日 ${time}\n地点：${room}\n负责人：管理员\n\n此日程为界面演示。`)} style={{ ...button, display: 'flex', alignItems: 'center', gap: 9 * scale, textAlign: 'left', padding: `${(dense ? 6 : 9) * scale}px ${8 * scale}px`, borderRadius: 7, background: '#f2f7ff', fontSize: '.81em', minWidth: 0 }}><span style={{ alignSelf: 'stretch', width: 2, background: i ? '#9bafcc' : BLUE, borderRadius: 2, flexShrink: 0 }} /><time style={{ color: '#60728e', flexShrink: 0 }}>{time}</time><strong style={{ ...truncate, flex: 1, fontWeight: 600 }}>{title}</strong><span style={{ ...truncate, color: MUTED, maxWidth: '30%' }}>{room}</span></button>)}</div>
  </Card>;
}

export default function SalesWorkspace() {
  const { ref: root, width, height } = useSize<HTMLDivElement>();
  const [reduced, setReduced] = useState(false), [range, setRange] = useState(30), [sourceRange, setSourceRange] = useState(30);
  const [tasks, setTasks] = useState(initialTasks), [notices, setNotices] = useState(initialNotices), [activity, setActivity] = useState(initialActivity);
  const [orders, setOrders] = useState(1482), [customers, setCustomers] = useState(892);
  const [members, setMembers] = useState(initialMembers);
  const [selected, setSelected] = useState(new Date(2024, 3, 24));
  const [modal, setModal] = useState<{ title: string; body: string; mode?: string }>({ title: '', body: '' });
  const [input, setInput] = useState(''), [toast, setToast] = useState('');
  const [enabledActions, setEnabledActions] = useState(actions.map(a => a.label));
  const dialog = useRef<HTMLDialogElement>(null), dialogTitle = useId();
  const mobile = width < 690, tablet = width < 960;
  const scale = tablet ? 1 : clamp(Math.min(width / 1120, height / 850), .88, 1.4), gap = 12 * scale;
  const fullHeight = Math.max(height, 780 * scale), available = fullHeight - gap * 3;
  const bannerHeight = clamp(available * .15, 112 * scale, 164 * scale), metricHeight = clamp(available * .125, 94 * scale, 126 * scale);
  const chartHeight = available * .275, bottomHeight = available - bannerHeight - metricHeight - chartHeight;
  const dense = !tablet && bottomHeight < 350 * scale;
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches); sync();
    media.addEventListener('change', sync); return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current) return;
    const animations = Array.from(root.current.querySelectorAll('[data-enter]')).map((el, i) => el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 400, delay: i * 35, easing: 'ease-out', fill: 'backwards' }));
    const finish = () => animations.forEach(a => a.finish()), media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', finish); return () => { animations.forEach(a => a.cancel()); media.removeEventListener('change', finish); };
  }, []);
  useEffect(() => {
    if (reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations = Array.from(root.current?.querySelectorAll('[data-chart]') ?? []).map(el => el.animate([{ opacity: 0, transform: 'scaleY(.12)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 650, easing: 'ease-out' }));
    return () => animations.forEach(a => a.cancel());
  }, [range, sourceRange, reduced]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3000); return () => clearTimeout(timer); }, [toast]);
  const open = (title: string, body = '', mode?: string) => { setModal({ title, body, mode }); setInput(''); dialog.current?.showModal(); };
  const link = (text: string, title: string, body: string, muted = false) => <button type="button" onClick={() => open(title, body)} style={{ ...button, display: 'flex', alignItems: 'center', gap: 5, color: muted ? MUTED : BLUE, fontSize: '.8em', whiteSpace: 'nowrap' }}>{text}<Icon kind="arrow" size={12 * scale} /></button>;
  const selectRange = (value: number, update: (v: number) => void, label: string) => <select aria-label={label} value={value} onChange={e => update(Number(e.target.value))} style={{ font: 'inherit', fontSize: '.8em', color: '#77849b', border: '1px solid #e4ecf7', borderRadius: 6, background: '#fbfdff', padding: '3px 5px', maxWidth: 96 * scale, cursor: 'pointer' }}>{[7, 30, 90].map(n => <option key={n} value={n}>近{n}天</option>)}</select>;
  const rowList: CSSProperties = { minHeight: 0, flex: 1, display: 'grid', gridTemplateRows: 'repeat(4,minmax(0,1fr))', gap: 3 * scale };
  const submit = (event: React.FormEvent) => {
    event.preventDefault(); const name = input.trim(); if (!name) return;
    if (modal.mode === '新建订单') setOrders(n => n + 1);
    if (modal.mode === '添加客户') setCustomers(n => n + 1);
    if (modal.mode === '添加成员') setMembers(list => [list[0], { name, status: '在线', color: '#bfdef2' }, ...list.slice(1)]);
    if (modal.mode === '待办') setTasks(t => [{ text: name, done: false, urgent: false, time: '待安排' }, ...t]);
    if (modal.mode === '发布公告') setNotices(n => [{ tag: '重要', color: '#f45d65', title: name, date: '04-24' }, ...n]);
    setActivity(a => [{ name: '我', text: `${modal.title}：${name}`, date: '刚刚', icon: 'order', color: BLUE, member: 0 }, ...a]);
    dialog.current?.close(); setToast(`${modal.title}成功，已保存到当前会话`);
  };
  return <Motion.Provider value={{ scale, reduced }}><div ref={root} style={{ boxSizing: 'border-box', width: '100%', height: '100%', minWidth: 0, minHeight: 0, overflow: 'auto', background: '#f0f5fa', padding: 10 * scale, color: INK, font: `${13 * scale}px/1.5 Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`, fontVariantNumeric: 'tabular-nums', colorScheme: 'light' }}>
    <main style={{ width: '100%', minWidth: 0, display: 'grid', height: tablet ? 'auto' : fullHeight, gridTemplateRows: tablet ? 'auto auto auto auto' : `${bannerHeight}px ${metricHeight}px ${chartHeight}px ${bottomHeight}px`, gap }}>
      <Card style={{ background: 'linear-gradient(110deg,#d2e8ff,#ecf8ff)', padding: `${17 * scale}px ${23 * scale}px`, overflow: 'hidden', minHeight: tablet ? 132 : 0, justifyContent: 'center' }}>
        <Mountains /><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, position: 'relative' }}><div style={{ minWidth: 0 }}><h1 style={{ fontSize: mobile ? '1.7em' : '2em', lineHeight: 1.3, margin: '0 0 9px', fontWeight: 780 }}>☀️ 早上好，管理员</h1><p style={{ color: '#657791', margin: 0, fontSize: '.95em' }}>新的一天，继续加油！<br />今天是 2024年4月24日 星期三，一切顺利！</p></div>{!mobile && <blockquote style={{ margin: 0, maxWidth: '40%', color: '#4d6481', paddingRight: 5 * scale, fontSize: '1.02em', lineHeight: 1.7 }}>“ 持续的努力，<br />　会让平凡的日子闪闪发光。”<footer style={{ textAlign: 'right', fontSize: '.8em', color: '#9aaec0', marginTop: 10 * scale }}>— 云擎团队</footer></blockquote>}</div>
      </Card>

      <div style={{ minHeight: 0, display: 'grid', gridTemplateColumns: `repeat(${tablet ? 2 : 4},minmax(0,1fr))`, gridAutoRows: tablet ? '104px' : undefined, gap }}>{[
        { title: '销售额', value: 128560, currency: true, growth: '12.5%', color: '#0876ff', icon: 'bag' as IconKind },
        { title: '订单数', value: orders, growth: '8.3%', color: '#06b974', icon: 'cart' as IconKind },
        { title: '客户数', value: customers, growth: '6.7%', color: '#7743ed', icon: 'user' as IconKind },
        { title: '访问量', value: 12840, growth: '3.2%', color: '#009f9d', icon: 'eye' as IconKind },
      ].map((item, i) => <Card key={item.title} style={{ justifyContent: 'center', padding: `${13 * scale}px ${16 * scale}px` }}><button type="button" aria-label={`查看${item.title}详情`} onClick={() => open(`${item.title}详情`, `当前${item.title}：${item.currency ? '¥ ' : ''}${item.value.toLocaleString('en-US')}\n较昨日${i === 3 ? '下降' : '增长'}：${item.growth}\n\n数据为销售工作台演示数据。`)} style={{ ...button, textAlign: 'left', width: '100%', display: 'flex', alignItems: 'center', gap: (mobile ? 10 : 17) * scale, minWidth: 0 }}><span style={{ width: (mobile ? 36 : 49) * scale, height: (mobile ? 36 : 49) * scale, borderRadius: 10 * scale, display: 'grid', placeItems: 'center', background: `${item.color}19`, color: item.color, flexShrink: 0 }}><Icon kind={item.icon} size={(mobile ? 22 : 27) * scale} /></span><span style={{ minWidth: 0, flex: 1 }}><span style={{ color: '#78859b', fontSize: '.83em' }}>{item.title}</span><strong style={{ display: 'block', whiteSpace: 'nowrap', fontSize: mobile ? '1.23em' : '1.65em', lineHeight: 1.5, fontWeight: 750 }}><Count value={item.value} currency={item.currency} /></strong><span style={{ color: MUTED, fontSize: mobile ? '.7em' : '.8em', whiteSpace: 'nowrap' }}>较昨日　<span style={{ color: i === 3 ? '#f3535d' : '#04b67d' }}>{i === 3 ? '▼' : '▲'} {item.growth}</span></span></span>{!mobile && <span style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', color: '#96a4b9' }}><Icon kind="chevron" size={14 * scale} /><svg width={38 * scale} height={25 * scale} viewBox="0 0 38 25" aria-hidden="true">{[12, 20, 9, 15, 23, 16, 11].map((h, n) => <rect key={n} x={n * 5} y={25 - h} width="2" height={h} rx="1" fill={i === 3 ? '#03a8a4' : '#2998ff'} />)}</svg></span>}</button></Card>)}</div>

      <div style={{ minHeight: 0, display: 'grid', gridTemplateColumns: mobile ? '1fr' : tablet ? '1fr 1fr' : '1.48fr 1fr .84fr', gridTemplateRows: mobile ? '290px 280px 260px' : tablet ? '300px 260px' : undefined, gap }}>
        <Card title="销售趋势" extra={selectRange(range, setRange, '销售趋势时间范围')}><SalesChart range={range} /></Card>
        <Card title="订单来源分布" extra={selectRange(sourceRange, setSourceRange, '订单来源时间范围')}><Sources orders={orders} range={sourceRange} /></Card>
        <Card title="待办事项" style={tablet && !mobile ? { gridColumn: '1 / -1' } : undefined} extra={<div style={{ display: 'flex', gap: 9 * scale, alignItems: 'center' }}><button type="button" onClick={() => open('全部待办', tasks.map(t => `${t.done ? '✓' : '○'} ${t.text}　${t.time}`).join('\n'))} style={{ ...button, fontSize: '.8em', color: MUTED }}>全部 <span style={{ background: '#edf5ff', borderRadius: 4, color: BLUE, padding: '1px 4px' }}>{tasks.length}</span></button><button type="button" aria-label="新增待办" onClick={() => open('新增待办', '', '待办')} style={{ ...button, border: '1px solid #e2eaf6', borderRadius: 5, color: '#6d819d', padding: 3 }}><Icon kind="plus" size={12 * scale} /></button></div>}>
          <div style={{ ...rowList, gridTemplateRows: 'repeat(5,minmax(0,1fr))' }}>{tasks.slice(0, 5).map((t, i) => <label key={`${t.text}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 9 * scale, cursor: 'pointer', minWidth: 0 }}><input type="checkbox" checked={t.done} onChange={() => setTasks(list => list.map((v, j) => j === i ? { ...v, done: !v.done } : v))} style={{ width: 16 * scale, height: 16 * scale, flexShrink: 0, accentColor: BLUE, margin: 0, cursor: 'pointer' }} /><span style={{ ...truncate, flex: 1, fontSize: '.85em', color: t.done ? '#a5afbf' : '#58677f', textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span><time style={{ fontSize: '.76em', flexShrink: 0, color: t.urgent ? '#f65b63' : MUTED, background: t.urgent ? '#fff0f1' : 'transparent', borderRadius: 5, padding: '2px 5px' }}>{t.time}</time></label>)}</div>
        </Card>
      </div>

      <div style={{ minHeight: 0, display: 'grid', gridTemplateColumns: mobile ? '1fr' : tablet ? '1fr 1.25fr' : '.85fr 1.13fr 1.21fr', gridTemplateRows: mobile ? '410px 430px 420px' : tablet ? '440px 420px' : undefined, gap }}>
        <Calendar dense={dense} selected={selected} onSelect={setSelected} onOpen={open} />
        <div style={{ minWidth: 0, minHeight: 0, display: 'grid', gridTemplateRows: '1.15fr 1fr', gap }}>
          <Card title="快捷操作" extra={<button type="button" onClick={() => open('编辑快捷操作', '', '编辑')} style={{ ...button, color: BLUE, fontSize: '.8em' }}>编辑</button>}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gridTemplateRows: 'repeat(2,minmax(0,1fr))', gap: 9 * scale, flex: 1, minHeight: 0 }}>{enabledActions.length === 0 && <button type="button" onClick={() => open('编辑快捷操作', '', '编辑')} style={{ ...button, gridColumn: '1 / -1', gridRow: '1 / -1', color: BLUE }}>＋ 添加快捷操作</button>}{actions.filter(a => enabledActions.includes(a.label)).map(a => <button type="button" key={a.label} onClick={() => a.label === '数据报表' ? open('数据报表', `销售额：¥128,560\n订单数：${orders}\n客户数：${customers}\n访问量：12,840\n\n线上商城贡献 42.5% 的订单。`) : a.label === '系统设置' ? open('系统设置', '当前工作空间：云擎团队\n显示模式：跟随父容器\n数据模式：本地演示\n动画：跟随系统动态效果偏好') : open(a.label, '', a.label)} style={{ ...button, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 5 * scale, minWidth: 0 }}><span style={{ display: 'grid', placeItems: 'center', width: (dense ? 32 : 45) * scale, height: (dense ? 32 : 45) * scale, flexShrink: 0, borderRadius: 12 * scale, color: '#fff', background: `linear-gradient(135deg,${a.color},${a.color}de)`, boxShadow: `inset 0 1px 5px #ffffff44, 0 3px 7px ${a.color}14` }}><Icon kind={a.icon} size={(dense ? 20 : 25) * scale} /></span><span style={{ fontSize: '.84em' }}>{a.label}</span></button>)}</div>
          </Card>
          <Card title="最新公告" extra={link('更多', '全部公告', notices.map(n => `${n.tag} · ${n.title}　${n.date}`).join('\n'))}>
            <div style={rowList}>{notices.slice(0, 4).map((n, i) => <button type="button" key={`${n.title}-${i}`} onClick={() => open(n.title, `${n.date} · 云擎团队\n\n${n.title}\n请各团队成员及时查看并做好工作安排。\n\n此内容为界面演示。`)} style={{ ...button, minWidth: 0, display: 'flex', alignItems: 'center', textAlign: 'left', gap: 10 * scale }}><span style={{ borderRadius: 5, padding: '1px 8px', background: `${n.color}17`, color: n.color, flexShrink: 0, fontSize: '.8em' }}>{n.tag}</span><span style={{ ...truncate, flex: 1, fontSize: '.84em', color: '#5f6c84' }}>{n.title}</span><time style={{ fontSize: '.78em', color: MUTED, flexShrink: 0 }}>{n.date}</time></button>)}</div>
          </Card>
        </div>
        <div style={{ minWidth: 0, minHeight: 0, display: 'grid', gridTemplateRows: '1.15fr 1fr', gap, gridColumn: tablet && !mobile ? '1 / -1' : undefined }}>
          <Card title="团队协作" extra={link(`全部成员 (${12 + members.length - initialMembers.length})`, '团队成员', members.map(m => `${m.name}　${m.status}`).join('\n'), true)}>
            <div style={{ display: 'flex', flex: 1, minHeight: 0, justifyContent: 'space-between', alignItems: 'center', gap: 6 * scale }}>{members.slice(0, 5).map((m, i) => <button type="button" key={m.name} onClick={() => open(m.name === '我' ? '我的资料' : m.name, `所属团队：产品研发小组\n当前状态：${m.status}\n协作角色：${i === 0 ? '管理员' : '团队成员'}`)} style={{ ...button, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 * scale, minWidth: 0 }}><span style={{ position: 'relative', marginBottom: 3 * scale }}><Avatar index={i} size={(dense ? 30 : 38) * scale} /><span style={{ position: 'absolute', right: 0, bottom: 0, width: 7 * scale, height: 7 * scale, background: m.status === '在线' ? GREEN : m.status === '工作中' ? '#ffb843' : '#9bacc5', border: '2px solid white', borderRadius: '50%' }} /></span><span style={{ fontSize: '.83em' }}>{m.name}</span><span style={{ display: dense ? 'none' : undefined, fontSize: '.7em', color: m.status === '在线' ? GREEN : MUTED }}>{m.status === '在线' ? '● ' : ''}{m.status}</span></button>)}<button type="button" aria-label="添加成员" onClick={() => open('添加成员', '', '添加成员')} style={{ ...button, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 * scale, color: MUTED, fontSize: '.77em' }}><span style={{ width: (dense ? 30 : 38) * scale, height: (dense ? 30 : 38) * scale, borderRadius: '50%', background: '#edf3fb', display: 'grid', placeItems: 'center', color: '#6985aa', fontSize: 20 }}>＋</span><span>{dense ? '添加成员' : <>添加<br />成员</>}</span></button></div>
            <button type="button" onClick={() => open('产品研发小组', `当前里程碑：产品需求评审\n本周目标：完成新版本需求评审文档\n负责人：张三\n团队成员：${12 + members.length - initialMembers.length} 人\n\n项目进度：78%`)} style={{ ...button, display: 'flex', alignItems: 'center', gap: 10 * scale, textAlign: 'left', background: '#f0f6ff', padding: `${9 * scale}px ${10 * scale}px`, borderRadius: 9, marginTop: 9 * scale, flexShrink: 0 }}><span style={{ display: 'grid', placeItems: 'center', width: 34 * scale, height: 34 * scale, background: '#dfedff', color: BLUE, borderRadius: 8, flexShrink: 0 }}><Icon kind="team" size={21 * scale} /></span><span style={{ ...truncate, flex: 1 }}><strong style={{ display: 'block', fontSize: '.88em' }}>产品研发小组</strong><span style={{ fontSize: '.75em', color: MUTED }}>周五前完成新版本需求评审文档</span></span><span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '.78em', color: BLUE, whiteSpace: 'nowrap' }}>查看详情<Icon kind="arrow" size={12 * scale} /></span></button>
          </Card>
          <Card title="最近动态" extra={link('全部动态', '全部动态', activity.map(a => `${a.name}　${a.text}　${a.date}`).join('\n'))}>
            <div style={{ ...rowList, position: 'relative' }}><span aria-hidden="true" style={{ position: 'absolute', left: 8 * scale, top: 10, bottom: 10, width: 1, background: '#e5edf8' }} />{activity.slice(0, 4).map((a, i) => <button type="button" key={`${a.text}-${i}`} onClick={() => open('动态详情', `${a.name}　${a.text}\n${a.date}`)} style={{ ...button, minWidth: 0, display: 'flex', alignItems: 'center', gap: 8 * scale, textAlign: 'left', position: 'relative' }}><span style={{ display: 'grid', placeItems: 'center', background: a.color, color: '#fff', width: 16 * scale, height: 16 * scale, borderRadius: '50%', flexShrink: 0 }}><Icon kind={a.icon} size={9 * scale} /></span><Avatar index={a.member} size={21 * scale} /><span style={{ ...truncate, flex: 1, fontSize: '.81em', color: '#65718a' }}><strong style={{ color: '#4b5b75', marginRight: 7 }}>{a.name}</strong>{a.text}</span><time style={{ flexShrink: 0, color: MUTED, fontSize: '.75em' }}>{a.date}</time></button>)}</div>
          </Card>
        </div>
      </div>
    </main>

    <dialog ref={dialog} aria-labelledby={dialogTitle} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} style={{ border: '1px solid #e1eaf7', borderRadius: 14, width: 420, maxWidth: 'calc(100vw - 40px)', padding: 24, boxSizing: 'border-box', boxShadow: '0 20px 80px #18325030', color: INK, background: '#fff', font: 'inherit' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 18 }}><h2 id={dialogTitle} style={{ fontSize: 18, margin: 0 }}>{modal.title}</h2><button type="button" aria-label="关闭弹窗" onClick={() => dialog.current?.close()} style={{ ...button, fontSize: 25, color: MUTED, padding: 4, lineHeight: 1 }}>×</button></div>
      {modal.mode === '编辑' ? <div><p style={{ color: MUTED, fontSize: 13 }}>选择要显示的快捷操作。</p>{actions.map(a => <label key={a.label} style={{ display: 'flex', gap: 10, padding: '9px 0', alignItems: 'center', fontSize: 13 }}><input type="checkbox" checked={enabledActions.includes(a.label)} onChange={() => setEnabledActions(list => list.includes(a.label) ? list.filter(label => label !== a.label) : [...list, a.label])} style={{ accentColor: BLUE }} />{a.label}</label>)}<button type="button" onClick={() => dialog.current?.close()} style={{ ...button, color: '#fff', background: BLUE, borderRadius: 7, padding: '9px 22px', marginTop: 12 }}>完成</button></div> : modal.mode ? <form onSubmit={submit}><label style={{ display: 'grid', gap: 8, fontSize: 13, color: '#6c7c95' }}>{modal.mode === '添加成员' ? '成员姓名' : modal.mode === '待办' ? '待办内容' : '名称或标题'}<input autoFocus required maxLength={60} value={input} onChange={e => setInput(e.target.value)} placeholder="请输入内容" style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', border: '1px solid #dce6f4', borderRadius: 7, color: INK, background: '#fff', font: 'inherit' }} /></label><p style={{ color: MUTED, fontSize: 12 }}>演示数据仅保存在本次会话中。</p><button type="submit" style={{ ...button, color: '#fff', background: BLUE, borderRadius: 7, padding: '9px 22px' }}>确认</button></form> : <p style={{ fontSize: 13, color: '#687992', whiteSpace: 'pre-wrap', lineHeight: 2, overflowWrap: 'anywhere', margin: 0 }}>{modal.body}</p>}
    </dialog>
    <div role="status" aria-live="polite" style={{ position: 'fixed', bottom: 'max(24px, env(safe-area-inset-bottom))', left: '50%', zIndex: 20, padding: '10px 20px', borderRadius: 9, background: '#243a58', color: '#fff', fontSize: 13, pointerEvents: 'none', maxWidth: '80vw', opacity: toast ? 1 : 0, transform: `translate(-50%,${toast ? 0 : 10}px)`, transition: reduced ? 'none' : 'opacity 180ms ease-out, transform 180ms ease-out' }}>{toast}</div>
  </div></Motion.Provider>;
}
