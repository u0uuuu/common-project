import React, { useEffect, useId, useRef, useState } from 'react';

/** 单文件数据大屏。父容器需提供明确高度；组件占其宽高 100%，溢出内容仅在组件内部滚动。 */
type Point = { x: number; y: number };
type Region = { name: string; value: number; income: number; growth: string; x: number; y: number };
const regions: Region[] = [
  { name: '华东', value: 36420, income: 2480, growth: '18.6%', x: 510, y: 222 },
  { name: '华南', value: 24680, income: 1820, growth: '12.3%', x: 433, y: 351 },
  { name: '华北', value: 18560, income: 1360, growth: '9.6%', x: 431, y: 146 },
  { name: '华中', value: 16850, income: 1250, growth: '11.8%', x: 386, y: 249 },
  { name: '西南', value: 12360, income: 980, growth: '8.4%', x: 266, y: 285 },
  { name: '西北', value: 8620, income: 640, growth: '6.1%', x: 202, y: 145 },
  { name: '东北', value: 6280, income: 480, growth: '5.3%', x: 548, y: 68 },
];
const channels = [
  { name: '线上渠道', value: 42.6, color: '#16c9f5' },
  { name: '线下渠道', value: 28.4, color: '#33d6a1' },
  { name: '合作伙伴', value: 16.8, color: '#e2c64c' },
  { name: '直销客户', value: 9.6, color: '#ffb543' },
  { name: '其他渠道', value: 2.6, color: '#c2cfdf' },
];
const number = (n: number) => n.toLocaleString('en-US');
const chinaOutline = 'M105 119 L119 102 139 103 148 82 165 86 174 65 193 54 204 36 217 45 226 66 245 69 251 89 276 92 289 107 311 98 329 109 349 95 367 99 387 83 410 85 426 73 448 75 468 62 488 67 494 49 514 43 512 22 527 18 537 5 551 10 557 30 574 35 581 56 596 61 609 79 590 94 595 111 578 117 568 136 552 140 550 159 533 161 525 180 530 193 514 201 527 214 515 227 523 240 507 254 511 270 497 281 492 300 479 310 478 331 462 339 451 356 432 355 423 372 405 364 391 377 378 364 357 368 351 352 331 355 320 335 301 340 285 326 268 332 254 315 234 319 224 298 204 297 200 278 179 277 170 263 145 263 130 246 111 247 99 229 80 227 74 207 53 201 45 183 29 179 35 160 54 155 59 136 80 141 88 121 Z';

function Icon({ type }: { type: number }) {
  return <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    {type === 0 && <><ellipse cx="20" cy="10" rx="11" ry="5" fill="currentColor" stroke="none" /><path d="M9 10v7c0 7 22 7 22 0v-7M9 18v7c0 7 22 7 22 0M9 26v5c0 7 22 7 22 0" /></>}
    {type === 1 && <><rect x="10" y="7" width="21" height="29" rx="3" /><path d="M16 5h9v5h-9zM16 17h9M16 23h9M16 29h9" /></>}
    {type === 2 && <><circle cx="19" cy="12" r="7" fill="currentColor" stroke="none" /><path d="M5 34v-5a14 14 0 0 1 28 0v5z" fill="currentColor" stroke="none" /><path d="M29 7a7 7 0 0 1 0 13M35 32v-5a10 10 0 0 0-4-8" /></>}
    {type === 3 && <><circle cx="20" cy="21" r="15" /><circle cx="20" cy="21" r="9" /><path d="m20 21 13-14M29 6h5v6" /></>}
    {type === 4 && <><path d="M14 18 21 7c2-3 6-1 5 3l-2 8h8c3 0 4 2 3 5l-3 10H14z" fill="currentColor" stroke="none" /><rect x="5" y="18" width="6" height="17" rx="2" fill="currentColor" stroke="none" /></>}
    {type === 5 && <><rect x="5" y="7" width="30" height="23" rx="3" /><path d="M20 30v6M13 36h14" /><circle cx="20" cy="18" r="5" fill="currentColor" stroke="none" /></>}
  </svg>;
}

function Panel({ title, children, className = '', extra }: { title: string; children: React.ReactNode; className?: string; extra?: React.ReactNode }) {
  return <section className={`dd-panel ${className}`}><div className="dd-panel-heading"><h2>{title}</h2>{extra}</div>{children}</section>;
}

/** 有限时长的数字动画；每个指标独立更新，避免重绘整个大屏。 */
function AnimatedValue({ value, delay = 0 }: { value: string; delay?: number }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const target = Number(value.replace(/[^0-9.]/g, ''));
    const decimals = value.includes('.') ? value.split('.')[1].replace(/\D/g, '').length : 0;
    const unit = value.endsWith('%') ? '%' : '';
    let frame = 0;
    let timer = 0;
    let start: number | null = null;
    const finish = () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      setDisplay(value);
    };
    const tick = (time: number) => {
      if (start === null) start = time;
      const progress = Math.min((time - start) / 1200, 1);
      const current = target * (1 - Math.pow(1 - progress, 3));
      setDisplay(current.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + unit);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
      else setDisplay(value);
    };
    const visibility = () => { if (document.hidden) finish(); };
    if (!motion.matches && !document.hidden) {
      setDisplay(decimals ? '0.0' + unit : '0' + unit);
      timer = window.setTimeout(() => { frame = window.requestAnimationFrame(tick); }, delay);
    }
    motion.addEventListener('change', finish);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      motion.removeEventListener('change', finish);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [value, delay]);
  return <span aria-hidden="true">{display}</span>;
}

function Metric({ title, value, suffix, growth, index }: { title: string; value: string; suffix?: string; growth: string; index: number }) {
  return <article className="dd-metric" style={{ animationDelay: `${index * 70}ms` }}>
    <div className="dd-metric-main"><span className="dd-icon"><Icon type={index} /></span><div><h2>{title}</h2><div className="dd-metric-value" aria-label={`${title} ${value}${suffix ?? ''}`}><AnimatedValue value={value} delay={index * 70} /><small aria-hidden="true">{suffix}</small></div></div></div>
    <div className="dd-metric-foot"><div><strong>▲ +{growth}</strong><span>较上月</span></div><div className="dd-spark" aria-hidden="true">{[12, 17, 15, 22, 27, 25, 33, 39, 44, 57, 71, 90].map((h, i) => <i key={i} style={{ height: `${h}%`, opacity: .27 + i * .06, animationDelay: `${index * 70 + i * 25}ms` }} />)}</div></div>
  </article>;
}

function RevenueChart() {
  const id = useId().replace(/:/g, '');
  const [active, setActive] = useState<number | null>(null);
  const values = [2000, 3150, 3800, 3500, 4700, 5100, 5000, 6700, 6200, 6750, 7310, 8652];
  const points = values.map((v, i) => ({ x: 49 + i * 32.3, y: 174 - v / 10000 * 142 }));
  return <svg className="dd-revenue" viewBox="0 0 440 205" role="img" aria-label="月度营业收入趋势，十二月营业收入8652万元">
    <defs><linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#11bafa" stopOpacity=".52" /><stop offset="1" stopColor="#0a91f2" stopOpacity=".03" /></linearGradient></defs>
    <text x="14" y="15" className="dd-axis">金额（万）</text>
    {[0, 2000, 4000, 6000, 8000, 10000].map(v => <g key={v}><line x1="49" x2="405" y1={174 - v / 10000 * 142} y2={174 - v / 10000 * 142} className="dd-gridline" /><text x="39" y={178 - v / 10000 * 142} textAnchor="end" className="dd-axis">{number(v)}</text></g>)}
    {points.map((p, i) => <g key={i}><line x1={p.x} x2={p.x} y1="32" y2="174" className="dd-gridline" /><text x={p.x} y="196" textAnchor="middle" className="dd-axis">{i + 1}月</text></g>)}
    <path className="dd-area-enter" d={`M49 174 L${points.map(p => `${p.x} ${p.y}`).join(' L')} L405 174Z`} fill={`url(#${id}-area)`} />
    <polyline className="dd-line-enter" pathLength="1" points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#30d9ff" strokeWidth="2.5" />
    {points.map((p, i) => <g key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}><circle cx={p.x} cy={p.y} r="12" fill="transparent" /><circle cx={p.x} cy={p.y} r={active === i ? 5 : 3.4} fill="#52e4ff" stroke="#d5faff" strokeWidth="1.3" /></g>)}
    {(() => { const i = active ?? 11; const p = points[i]; return <g pointerEvents="none"><rect x={p.x - 23} y={p.y - 31} width="46" height="23" rx="3" fill="#07375b" stroke="#1580b9" /><text x={p.x} y={p.y - 15} textAnchor="middle" fill="white" fontSize="13">{number(values[i])}</text></g>; })()}
  </svg>;
}

function ProductChart() {
  const products = [{ name: '智能硬件', value: 32680 }, { name: '云服务', value: 28500 }, { name: '行业解决方案', value: 19620 }, { name: '专业服务', value: 12480 }, { name: '其他产品', value: 8320 }];
  return <div className="dd-products"><div className="dd-unit">销量（件）</div>{products.map((p, i) => <div className="dd-product" key={p.name} title={`${p.name}：${number(p.value)} 件`}><span>{p.name}</span><div className="dd-bar-track"><i style={{ animationDelay: `${260 + i * 90}ms`, width: `${p.value / 32680 * 100}%`, background: i === 0 ? 'linear-gradient(90deg,#188cf4,#22d3ec)' : 'linear-gradient(90deg,#087ce5,#2caaf4)' }} /></div><strong>{number(p.value)}</strong></div>)}</div>;
}

function ChannelChart() {
  const [active, setActive] = useState<number | null>(null);
  let offset = 0;
  return <div className="dd-channels"><svg viewBox="0 0 200 200" role="img" aria-label="销售渠道占比环形图">
    <circle cx="100" cy="100" r="77" fill="none" stroke="#0c2a43" strokeWidth="28" />
    {channels.map((c, i) => { const start = offset; offset += c.value; return <circle key={c.name} cx="100" cy="100" r="77" fill="none" stroke={c.color} strokeWidth={active === i ? 34 : 28} pathLength="100" strokeDasharray={`${c.value - .5} ${100 - c.value + .5}`} strokeDashoffset={-start} transform="rotate(-90 100 100)" onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} style={{ transition: 'stroke-width .18s', cursor: 'default' }} />; })}
    <text x="100" y="97" textAnchor="middle" fill="#f0f8ff" fontSize="23" fontWeight="700">{active === null ? '128,560' : `${channels[active].value}%`}</text><text x="100" y="120" textAnchor="middle" className="dd-axis" fontSize="13">{active === null ? '订单总量' : channels[active].name}</text>
  </svg><div className="dd-channel-legend">{channels.map((c, i) => <button key={c.name} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} aria-label={`${c.name}占比${c.value}%`}><i style={{ background: c.color }} /><span>{c.name}</span><strong>{c.value}%</strong></button>)}</div></div>;
}

function RegionMap({ selected, onSelect }: { selected: string | null; onSelect: (name: string | null) => void }) {
  const id = useId().replace(/:/g, '');
  const curve = (p: Point, q: Point) => `M${p.x} ${p.y} Q${(p.x + q.x) / 2} ${Math.min(p.y, q.y) - 45} ${q.x} ${q.y}`;
  return <div className="dd-map-wrap"><div className="dd-map-stats"><div><span>全国业务总量</span><strong>128,560</strong><small>▲ +8.3% <em>较上月</em></small></div><div><span>覆盖城市</span><strong>289</strong><small>▲ +6 <em>较上月</em></small></div></div>
    <svg className="dd-map" viewBox="0 0 680 455" role="img" aria-label="全国区域业务分布示意图，点击区域查看业务数据">
      <defs>
        <linearGradient id={`${id}-land`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#083859" /><stop offset=".6" stopColor="#064573" /><stop offset="1" stopColor="#072b48" /></linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="#1cc7ff" stopOpacity=".6" /><stop offset="1" stopColor="#0b88ef" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" /></filter>
        <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".6" fill="#22b4e7" opacity=".22" /></pattern>
        <clipPath id={`${id}-clip`}><path d={chinaOutline} /></clipPath>
      </defs>
      <ellipse cx="370" cy="245" rx="280" ry="199" fill={`url(#${id}-halo)`} opacity=".5" />
      <g transform="translate(16 22)">
        <path d={chinaOutline} fill={`url(#${id}-land)`} stroke="#1e9cdc" strokeWidth="1.1" />
        <g clipPath={`url(#${id}-clip)`}><rect width="660" height="430" fill={`url(#${id}-dots)`} />
          {['M170 65 181 106 163 142 184 168 177 207 145 263', 'M251 89 237 129 254 165 232 196 248 221 234 260 254 315', 'M329 109 302 142 319 180 291 206 314 243 301 280 320 335', 'M410 85 388 123 402 157 376 183 397 211 376 246 390 283 357 319 378 364', 'M488 67 466 111 481 145 454 173 470 202 450 235 464 265 445 301 451 356', 'M105 119 162 142 214 137 254 165 302 142 350 157 402 157 454 173 525 180', 'M53 201 122 194 177 207 232 196 291 206 345 197 397 211 450 235 515 227', 'M111 247 168 235 204 254 248 221 279 259 314 243 352 262 390 283 445 301 492 300', 'M204 297 244 283 285 300 301 280 340 309 357 319 405 321 432 355', 'M514 43 532 83 509 115 531 141 550 159'].map((d, i) => <path key={i} d={d} fill="none" stroke="#1786b9" strokeWidth=".8" opacity=".65" />)}
        </g>
        <path d="M513 323q12 17 2 35-8 20-13 7-4-13 11-42M390 390q15-8 22 0l-10 13-14-2z" fill="#075181" stroke="#1d9bd5" />
        {regions.filter(r => r.name !== '华东').map(r => <path key={r.name} d={curve(r, regions[0])} fill="none" stroke={r.name === '华南' ? '#efbf5f' : '#40c5fa'} strokeWidth="1.2" opacity=".6" />)}
        {[{x:318,y:195},{x:360,y:188},{x:342,y:225},{x:417,y:302},{x:228,y:85}].map((p, i) => <g key={i}><circle {...{cx:p.x,cy:p.y}} r="9" fill="#3acfff" filter={`url(#${id}-glow)`} /><circle cx={p.x} cy={p.y} r="3" fill="#b6f7ff" /></g>)}
        {regions.map((r, i) => { const hot = r.name === '华东' || r.name === '华南'; const color = hot ? '#ffca63' : '#48d9ff'; const isSelected = selected === r.name; return <g key={r.name} role="button" tabIndex={0} aria-label={`${r.name}，订单${number(r.value)}，点击筛选`} onClick={() => onSelect(isSelected ? null : r.name)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(isSelected ? null : r.name); } }} style={{ cursor:'pointer', outline:'none' }} className="dd-map-node">
          <circle className="dd-node-ripple" cx={r.x} cy={r.y} r="17" fill="none" stroke={color} strokeWidth="1.5" style={{ animationDelay: `${-i * .47}s` }} aria-hidden="true" />
          <circle cx={r.x} cy={r.y} r={isSelected ? 32 : 25} fill={color} opacity=".3" filter={`url(#${id}-glow)`} />
          <circle cx={r.x} cy={r.y} r={isSelected ? 20 : 16} fill={color} fillOpacity=".12" stroke={color} strokeOpacity=".65" /><circle cx={r.x} cy={r.y} r="10" fill={color} fillOpacity=".3" stroke={color} /><circle cx={r.x} cy={r.y} r="6" fill={hot ? '#fff0c2' : '#c7faff'} />
          <text x={r.x + 24} y={r.y - 5} fill="#e9f6ff" fontWeight="600" fontSize="14">{r.name}</text><text x={r.x + 24} y={r.y + 15} fill={hot ? '#ffdb86' : '#e9f6ff'} fontWeight="700" fontSize="15">{number(r.value)}</text>
        </g>; })}
      </g>
      <g transform="translate(562 346)" opacity=".8"><path d="M0 0h78v88H0z" fill="#041d33" stroke="#1e8bb9" /><path d="m13 12 7 9m22-13-3 13m26-5-4 9M19 40l-3 11m29-17-3 14m22-6-4 8M23 67l-5 7m29-16-2 10m18-2-6 8" stroke="#29b6ed" strokeWidth="2" /><text x="39" y="83" textAnchor="middle" fill="#b7ccdf" fontSize="10">南海诸岛</text></g>
    </svg>
    <div className="dd-map-key"><span>区域订单量（单）</span>{[{c:'#ffc65b',t:'≥ 30,000'},{c:'#39dbf6',t:'10,000 – 30,000'},{c:'#138ff3',t:'< 10,000'}].map(item => <div key={item.t}><i style={{background:item.c}} />{item.t}</div>)}</div>
    <span className="dd-map-caption">区域分布示意 · 点击节点查看</span>
  </div>;
}

function WeeklyChart() {
  const [hover, setHover] = useState<number | null>(null);
  const id = useId().replace(/:/g, '');
  const orders = [6200, 6550, 7200, 8100, 8000, 7700, 10400];
  const revenue = [420, 480, 510, 590, 575, 540, 710];
  const dates = ['10.12（一）','10.13（二）','10.14（三）','10.15（四）','10.16（五）','10.17（六）','10.18（日）'];
  const points = revenue.map((v, i) => ({x: 127 + i * 146, y: 146 - v / 800 * 105}));
  return <svg className="dd-weekly" viewBox="0 0 1160 184" role="img" aria-label="周度业务趋势，展示每日订单量和营业收入">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1fb9fa" /><stop offset="1" stopColor="#0868ed" /></linearGradient></defs>
    <text x="14" y="17" className="dd-axis">订单量（单）</text><text x="1140" y="17" textAnchor="end" className="dd-axis">营业收入（万）</text>
    {[0, 3000, 6000, 9000, 12000].map((v,i) => <g key={v}><line x1="60" x2="1090" y1={146 - i * 26.25} y2={146 - i * 26.25} className="dd-gridline" /><text x="49" y={150 - i * 26.25} textAnchor="end" className="dd-axis">{number(v)}</text><text x="1104" y={150 - i * 26.25} className="dd-axis">{i * 200}</text></g>)}
    {orders.map((v, i) => <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}><rect className="dd-week-bar" style={{ animationDelay: `${300 + i * 70}ms` }} x={points[i].x - 36} y={146 - v / 12000 * 105} width="72" height={v / 12000 * 105} fill={`url(#${id})`} rx="2" opacity={hover === null || hover === i ? 1 : .55} /><text x={points[i].x} y="173" textAnchor="middle" className="dd-axis">{dates[i]}</text></g>)}
    <polyline className="dd-line-enter" pathLength="1" points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#ffc251" strokeWidth="2.5" pointerEvents="none" />
    {points.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="3.7" fill="#fff3cb" stroke="#ffbf4a" strokeWidth="2" pointerEvents="none" />)}
    {hover !== null && <g pointerEvents="none"><rect x={Math.min(points[hover].x - 55, 990)} y="20" width="124" height="43" rx="4" fill="#07324e" stroke="#1b82b1" /><text x={Math.min(points[hover].x - 45, 1000)} y="37" fill="#e9f5ff" fontSize="12">订单 {number(orders[hover])}</text><text x={Math.min(points[hover].x - 45, 1000)} y="54" fill="#ffd378" fontSize="12">收入 {revenue[hover]} 万</text></g>}
  </svg>;
}

export default function DataDashboard() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    // 页面隐藏、面板滚出视口时暂停持续动画。
    const visibility = () => { element.dataset.motionPaused = String(document.hidden); };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      entries.forEach(entry => { (entry.target as HTMLElement).dataset.offscreen = String(!entry.isIntersecting); });
    }, { root: element, threshold: 0 });
    element.querySelectorAll('.dd-panel, .dd-metric').forEach(panel => observer?.observe(panel));
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  const [now, setNow] = useState(new Date());
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const date = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')}`;
  const activities = [
    { time:'14:28', type:'新订单', region:'华东', text:'华东地区·企业客户下单', amount:'120.5', color:'#fc6c5e' },
    { time:'14:17', type:'设备上线', region:'华南', text:'华南地区新设备接入', amount:'—', color:'#28d6ee' },
    { time:'14:03', type:'订单支付', region:'华北', text:'华北地区订单完成支付', amount:'86.0', color:'#f6c653' },
    { time:'13:46', type:'新用户', region:'华南', text:'广东·深圳 新用户注册', amount:'—', color:'#9ddc9a' },
    { time:'13:32', type:'售后服务', region:'华东', text:'客户提交服务工单', amount:'—', color:'#f6c653' },
    { time:'13:18', type:'订单支付', region:'华中', text:'华中地区订单完成支付', amount:'62.8', color:'#9ddc9a' },
  ];
  const visibleActivities = selected ? activities.filter(a => a.region === selected) : activities;
  return <div ref={root} className="dd-root"><style>{styles}</style><main className="dd-screen" aria-label="企业运营数据中心">
    <header className="dd-header"><div className="dd-header-line dd-header-left"><i/><i/><i/></div><h1>企业运营数据中心</h1><div className="dd-header-line dd-header-right"><i/><i/><i/></div><time dateTime={now.toISOString()}>{date}<span>{['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][now.getDay()]}</span><span>{now.toLocaleTimeString('zh-CN',{hour12:false})}</span></time></header>
    <div className="dd-metrics">{[
      {title:'营业收入',value:'8,652',suffix:'万',growth:'12.6%'}, {title:'订单总量',value:'128,560',growth:'8.3%'}, {title:'活跃用户',value:'56,892',growth:'11.4%'}, {title:'业务完成率',value:'96.8%',growth:'2.1%'}, {title:'客户满意度',value:'98.2%',growth:'0.6%'}, {title:'在线设备',value:'2,486',growth:'9.7%'}
    ].map((m,i) => <Metric key={m.title} {...m} index={i} />)}</div>
    <div className="dd-middle"><div className="dd-left-column"><Panel title="月度营业收入趋势"><RevenueChart /></Panel><Panel title="产品销售 TOP5"><ProductChart /></Panel></div>
      <Panel title="全国区域业务分布" className="dd-map-panel" extra={selected && <button className="dd-reset" onClick={() => setSelected(null)}>{selected} × 清除</button>}><RegionMap selected={selected} onSelect={setSelected} /></Panel>
      <div className="dd-right-column"><Panel title="销售渠道占比"><ChannelChart /></Panel><Panel title="区域业绩排名"><table className="dd-ranking"><thead><tr><th>排名</th><th>区域</th><th>订单量</th><th>营业收入（万）</th><th>同比</th></tr></thead><tbody>{regions.map((r,i) => <tr key={r.name} className={selected === r.name ? 'dd-selected' : ''} onClick={() => setSelected(selected === r.name ? null : r.name)}><td><span className={`dd-rank dd-rank-${i}`}>{i + 1}</span></td><td><button aria-pressed={selected === r.name} onClick={e => {e.stopPropagation();setSelected(selected === r.name ? null : r.name);}}>{r.name}</button></td><td>{number(r.value)}</td><td>{number(r.income)}</td><td className="dd-positive">▲ +{r.growth}</td></tr>)}</tbody></table></Panel></div>
    </div>
    <div className="dd-bottom"><Panel title="周度业务趋势" extra={<div className="dd-chart-legend"><span><i />订单量（单）</span><span><i />营业收入（万）</span></div>}><WeeklyChart /></Panel><Panel title="实时业务动态" extra={selected ? <span className="dd-filter-label">{selected}</span> : <span className="dd-live"><i />实时</span>}><table className="dd-activity"><thead><tr><th>时间</th><th>类型</th><th>内容</th><th>金额（万）</th></tr></thead><tbody key={selected ?? 'all'}>{visibleActivities.map((a,i) => <tr key={`${a.time}-${a.type}`} style={{ animationDelay: `${i * 55}ms` }}><td><i style={{background:a.color}} />{a.time}</td><td>{a.type}</td><td title={a.text}>{a.text}</td><td>{a.amount}</td></tr>)}</tbody></table>{visibleActivities.length === 0 && <div className="dd-empty">该区域暂无最新业务动态</div>}</Panel></div>
    <footer className="dd-footer">数据为演示数据 · 区域地图为分布示意</footer>
  </main></div>;
}

const styles = `
.dd-root{position:relative;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;box-sizing:border-box;overflow:hidden;isolation:isolate;container:dd-dashboard / size;background:#020e1e;color:#e6f1ff;font-family:Inter,"Microsoft YaHei","PingFang SC",sans-serif;color-scheme:dark}
.dd-root,.dd-root *{box-sizing:border-box}.dd-root button{font:inherit}.dd-root button:focus-visible{outline:2px solid #54ddff;outline-offset:3px}.dd-screen{position:relative;width:100%;height:100%;min-width:0;min-height:0;display:grid;grid-template-rows:clamp(42px,6.4cqh,60px) clamp(88px,14cqh,130px) minmax(0,1fr) minmax(0,.43fr) 14px;gap:clamp(4px,1.25cqh,12px);padding:0 clamp(6px,.9cqw,15px) 5px;background:radial-gradient(ellipse at 50% 45%,#05223d88,transparent 65%),linear-gradient(180deg,#03182c,#020f20);overflow:auto;font-variant-numeric:tabular-nums}.dd-screen h1,.dd-screen h2,.dd-screen p{margin:0}.dd-header{height:67px;position:relative;display:flex;align-items:flex-start;justify-content:center}.dd-header h1{font-size:36px;letter-spacing:8px;line-height:58px;font-weight:750;color:#f1f7ff;text-shadow:0 0 25px #137ec04d;padding-left:8px}.dd-header:after{content:"";position:absolute;top:58px;width:454px;height:1px;background:linear-gradient(90deg,transparent,#137db4,transparent)}.dd-header-line{position:absolute;top:26px;height:10px;width:580px;border-top:1px solid #096796}.dd-header-line:before{content:"";position:absolute;top:6px;width:90%;height:1px;background:linear-gradient(90deg,transparent,#087fbe)}.dd-header-left{left:-15px;transform:skewX(38deg)}.dd-header-right{right:-15px;transform:scaleX(-1) skewX(38deg)}.dd-header-line i{position:absolute;right:0;top:3px;width:7px;height:13px;background:#12a8ec}.dd-header-line i:nth-child(2){right:12px;opacity:.75}.dd-header-line i:nth-child(3){right:24px;opacity:.5}.dd-header time{position:absolute;right:5px;top:40px;font-size:11px;color:#93aac0;display:flex;gap:10px}.dd-metrics{display:grid;grid-template-columns:repeat(6,1fr);gap:15px;min-height:0;height:auto;margin-bottom:0}.dd-metric,.dd-panel{border:1px solid #07567e;border-radius:4px;background:linear-gradient(120deg,#06223c55,#03182b44);box-shadow:inset 0 0 25px #0064ad05;overflow:hidden}.dd-metric{padding:14px 15px 10px}.dd-metric-main{display:flex;gap:15px;align-items:center}.dd-icon{width:51px;height:51px;flex:none;display:grid;place-items:center;border-radius:15px;background:linear-gradient(145deg,#07548750,#03325d55);color:#119dff}.dd-icon svg{width:37px;height:37px}.dd-metric h2{font-size:16px;letter-spacing:1px;font-weight:500;margin-bottom:5px}.dd-metric-value{font-size:34px;line-height:38px;font-weight:750;letter-spacing:1px;color:#f2f7ff;white-space:nowrap}.dd-metric-value small{font-size:23px;margin-left:2px}.dd-metric-foot{display:flex;align-items:flex-end;justify-content:space-between;margin-top:5px;height:37px}.dd-metric-foot strong{font-size:13px;font-weight:500;color:#3ce9f4;display:block}.dd-metric-foot span{display:block;font-size:12px;color:#8da6bd;margin-top:4px}.dd-spark{display:flex;gap:3px;align-items:flex-end;width:125px;height:38px}.dd-spark i{display:block;flex:1;background:#1498ee}.dd-middle{min-height:0;height:auto;display:grid;grid-template-columns:minmax(0,448fr) minmax(0,758fr) minmax(0,416fr);gap:14px;margin-bottom:0}.dd-left-column,.dd-right-column{display:grid;gap:11px;min-height:0;grid-template-rows:minmax(0,1.08fr) minmax(0,1fr)}.dd-right-column{grid-template-rows:minmax(0,.92fr) minmax(0,1fr)}.dd-panel{position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:auto}.dd-panel-heading{height:39px;flex-shrink:0;padding:9px 13px 0;display:flex;align-items:flex-start;justify-content:space-between}.dd-panel-heading h2{font-size:18px;line-height:25px;color:#eff5ff;font-weight:700;letter-spacing:.5px}.dd-revenue{display:block;width:100%;height:0;flex:1;min-height:0}.dd-axis{fill:#b7c9dc;font-size:12px}.dd-gridline{stroke:#8faac1;stroke-opacity:.13;stroke-width:1}.dd-products{padding:17px 17px 0 12px;position:relative}.dd-unit{position:absolute;right:16px;top:-20px;font-size:12px;color:#8ea9c0}.dd-product{display:grid;grid-template-columns:92px 1fr 64px;align-items:center;gap:10px;height:32px;font-size:13px}.dd-product>span{text-align:right;color:#ccdeee}.dd-product strong{text-align:right;font-weight:400}.dd-bar-track{height:17px;background:#102b43}.dd-bar-track i{display:block;height:100%}.dd-channels{display:flex;align-items:center;padding:0 13px 0 14px;gap:12px;height:183px}.dd-channels svg{width:195px;height:195px;flex:none}.dd-channel-legend{flex:1;min-width:0}.dd-channel-legend button{display:flex;align-items:center;width:100%;background:none;border:0;padding:8px 0;color:#c6d9eb;font-size:12px;cursor:default;white-space:nowrap}.dd-channel-legend button:hover{color:#fff}.dd-channel-legend i{width:11px;height:11px;border-radius:50%;flex:none;margin-right:10px}.dd-channel-legend strong{margin-left:auto;color:#edf5ff;font-size:13px}.dd-map-wrap{position:relative;height:auto;flex:1;min-height:0}.dd-map{position:absolute;width:100%;height:100%;inset:0}.dd-map-stats{position:absolute;left:19px;top:12px;z-index:1;pointer-events:none}.dd-map-stats>div{padding:9px 12px;border:1px solid #0d5376;border-radius:3px;margin-bottom:18px;background:linear-gradient(90deg,#06253ee6,#04213b22);min-width:115px}.dd-map-stats span{font-size:13px;color:#bfd2e4;display:block}.dd-map-stats strong{display:block;font-size:27px;letter-spacing:1px;color:#38daf7;margin:2px 0}.dd-map-stats>div+div strong{color:#1f9bf4}.dd-map-stats small{font-size:11px;color:#d8e8f6}.dd-map-stats em{font-style:normal;color:#8aa7bd;margin-left:7px}.dd-map-key{position:absolute;bottom:15px;left:20px;font-size:12px;color:#c8d9e8;pointer-events:none}.dd-map-key>span{font-size:13px;color:#aac1d6;display:block;margin-bottom:9px}.dd-map-key>div{display:flex;gap:12px;align-items:center;margin-top:10px}.dd-map-key i{width:12px;height:12px;border-radius:50%;box-shadow:0 0 8px #12aff32b}.dd-map-caption{position:absolute;bottom:5px;left:287px;font-size:10px;color:#6689a4}.dd-map-node:focus-visible>circle:nth-of-type(3){stroke:white;stroke-width:3}.dd-reset{border:1px solid #12648b;border-radius:3px;background:#07314a;color:#6de4f5;font-size:11px!important;padding:4px 8px;cursor:pointer}.dd-ranking{border-collapse:collapse;width:calc(100% - 26px);margin:0 13px;font-size:12px;text-align:right}.dd-ranking th{font-weight:400;color:#91abc3;height:24px;white-space:nowrap;font-size:11px}.dd-ranking td{height:24px;border-top:1px solid #153c544d}.dd-ranking th:first-child,.dd-ranking td:first-child{text-align:left;width:45px}.dd-ranking th:nth-child(2),.dd-ranking td:nth-child(2){text-align:left}.dd-ranking tr{cursor:pointer}.dd-ranking tbody tr:hover,.dd-ranking .dd-selected{background:#0b4b6855}.dd-ranking button{border:0;color:inherit;background:none;padding:0;cursor:pointer;font-size:12px}.dd-rank{display:inline-flex;align-items:center;justify-content:center;width:29px;height:22px;border-radius:4px;color:#d1eaff;background:#07304d}.dd-rank-0{background:linear-gradient(90deg,#6c5b2c,#53472a88);color:#ffe9ab}.dd-rank-1{background:#0a3b60}.dd-rank-2{background:#073251}.dd-positive{color:#47dfef;white-space:nowrap}.dd-bottom{min-height:0;height:auto;display:grid;grid-template-columns:minmax(0,2.37fr) minmax(0,1fr);gap:14px}.dd-bottom .dd-panel-heading{height:36px}.dd-chart-legend{display:flex;gap:31px;font-size:12px;color:#bcd3e8;padding-top:7px}.dd-chart-legend span{display:flex;align-items:center;gap:9px}.dd-chart-legend i{width:19px;height:9px;display:inline-block;border-radius:2px;background:#159bfa}.dd-chart-legend span+span i{height:3px;background:#ffc250;position:relative}.dd-chart-legend span+span i:after{content:"";position:absolute;width:7px;height:7px;background:#ffd06c;border-radius:50%;left:6px;top:-2px}.dd-weekly{display:block;width:100%;height:0;flex:1;min-height:0}.dd-activity{border-collapse:collapse;width:calc(100% - 26px);margin:0 13px;font-size:11px;text-align:left;table-layout:fixed}.dd-activity th{height:24px;font-weight:400;color:#90adc4}.dd-activity td{height:24px;border-top:1px solid #123a535c;color:#c9dceb;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dd-activity th:first-child{width:70px}.dd-activity th:nth-child(2){width:75px}.dd-activity th:last-child{width:73px;text-align:right}.dd-activity td:last-child{text-align:right}.dd-activity td:first-child i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:8px;vertical-align:1px}.dd-live{display:flex;gap:6px;align-items:center;font-size:10px;color:#83a6bc;margin-top:7px}.dd-live i{width:5px;height:5px;border-radius:50%;background:#42dcb7;box-shadow:0 0 6px #42dcb766}.dd-filter-label{font-size:11px;color:#4ed5ed;margin-top:6px}.dd-empty{padding:35px 12px;text-align:center;color:#7195ad;font-size:12px}.dd-footer{font-size:9px;color:#446680;text-align:center;letter-spacing:1px;height:17px;padding-top:5px}.dd-screen svg{font-family:inherit}.dd-screen button{touch-action:manipulation}@media(prefers-reduced-motion:reduce){.dd-root *{transition:none!important}}
/* 流式布局：卡片随宽度伸缩，内容区域分配剩余高度。 */
.dd-header{height:100%}.dd-header-line{width:calc(50% - 260px)}
.dd-metric{min-width:0;padding:12px clamp(8px, .9cqw, 15px) 10px}
.dd-metric-main{gap:clamp(6px,.9cqw,15px)}
.dd-icon{width:clamp(30px,3cqw,51px);height:clamp(36px,3cqw,51px)}
.dd-icon svg{width:75%;height:75%}
.dd-metric h2{font-size:clamp(12px,.95cqw,16px)}
.dd-metric-value{font-size:clamp(20px,2cqw,34px);letter-spacing:0}
.dd-metric-value small{font-size:.68em}
.dd-metric-foot{gap:6px}.dd-metric-foot>div:first-child{flex-shrink:0}
.dd-spark{width:46%;max-width:125px;gap:2px}
.dd-products{flex:1;display:flex;flex-direction:column;padding-top:12px;padding-bottom:10px}
.dd-product{flex:1;min-height:24px;grid-template-columns:minmax(62px,92px) minmax(0,1fr) 56px;gap:8px;font-size:12px}
.dd-channels{height:auto;flex:1;min-height:0;gap:8px;padding:0 12px 8px}
.dd-channels svg{width:49%;height:100%;min-width:0;flex-shrink:1}
.dd-channel-legend button{gap:5px;font-size:11px}.dd-channel-legend i{margin-right:3px;width:8px;height:8px}
.dd-channel-legend strong{font-size:12px}
.dd-ranking,.dd-activity{height:calc(100% - 49px)}
.dd-map-caption{left:50%;transform:translateX(-50%);white-space:nowrap}
.dd-footer{height:auto;padding:0}
@container dd-dashboard (min-width:2000px){.dd-screen{gap:18px;padding:0 22px 8px;grid-template-rows:clamp(42px,6.4cqh,74px) clamp(88px,14cqh,155px) minmax(0,1fr) minmax(0,.43fr) 17px}.dd-header h1{line-height:68px;font-size:42px}.dd-panel-heading{height:48px}.dd-panel-heading h2{font-size:21px}.dd-metric-main{margin-top:8px}.dd-metric-foot{margin-top:16px}.dd-ranking,.dd-activity{font-size:14px}.dd-ranking th,.dd-activity th{font-size:13px}}
@container dd-dashboard (max-width:1200px){.dd-screen{height:100%;min-height:0;grid-template-rows:60px 130px auto auto 14px;align-content:start}.dd-middle{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)}.dd-left-column,.dd-map-panel{height:480px}.dd-right-column{grid-column:1/-1;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:260px}.dd-bottom{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);min-height:235px}.dd-header time{font-size:10px;gap:5px}.dd-header time span:last-child{display:none}.dd-ranking,.dd-activity{height:auto;flex:1}.dd-metric-value{font-size:23px}.dd-icon{display:none}.dd-metric-main{justify-content:center}.dd-metric-foot{margin-top:10px}}
@container dd-dashboard (max-width:900px){.dd-screen{grid-template-rows:70px auto auto auto 14px;padding:0 12px 8px}.dd-header{height:70px}.dd-header h1{font-size:28px;letter-spacing:4px}.dd-header time{top:51px;right:50%;transform:translateX(50%);white-space:nowrap}.dd-header-line{width:calc(50% - 195px)}.dd-header:after{width:340px;top:47px}.dd-metrics{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dd-metric{min-height:120px}.dd-icon{display:grid;width:40px;height:40px}.dd-metric-main{justify-content:flex-start;gap:10px}.dd-metric-value{font-size:27px}.dd-metric h2{font-size:13px}.dd-middle{grid-template-columns:minmax(0,1fr)}.dd-map-panel{order:-1;height:490px}.dd-left-column{height:auto;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:260px}.dd-right-column{grid-column:auto}.dd-bottom{grid-template-columns:minmax(0,1fr)}.dd-bottom>.dd-panel{height:250px}.dd-chart-legend{gap:15px}.dd-ranking th{font-size:10px}}
@container dd-dashboard (max-width:600px){.dd-screen{padding:0 8px 8px;gap:10px}.dd-header h1{font-size:23px;letter-spacing:3px}.dd-header-line{width:calc(50% - 160px)}.dd-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.dd-metric-value{font-size:25px}.dd-metric{padding:12px 10px}.dd-left-column,.dd-right-column{grid-template-columns:minmax(0,1fr);grid-template-rows:260px 260px;gap:10px}.dd-map-panel{height:410px}.dd-map-stats{left:12px;top:6px}.dd-map-stats>div{min-width:88px;padding:6px 8px;margin-bottom:8px}.dd-map-stats strong{font-size:20px}.dd-map-stats span{font-size:11px}.dd-map-stats small{font-size:9px}.dd-map-key{left:12px;bottom:21px;font-size:10px}.dd-map-key>span{font-size:11px}.dd-map-key>div{margin-top:6px;gap:6px}.dd-map-caption{font-size:9px}.dd-panel-heading h2{font-size:16px}.dd-chart-legend{font-size:9px;gap:9px}.dd-chart-legend span{gap:5px}.dd-chart-legend i{width:13px}.dd-activity{font-size:10px}.dd-activity th:first-child{width:59px}.dd-activity th:nth-child(2){width:61px}.dd-activity th:last-child{width:61px}.dd-activity td:first-child i{margin-right:4px}}
@container dd-dashboard (min-width:1201px) and (max-height:760px){
.dd-header h1{font-size:clamp(22px,4.6cqh,34px);line-height:clamp(36px,6cqh,50px)}
.dd-header:after{top:auto;bottom:0}.dd-header time{top:auto;bottom:2px}
.dd-metric{padding-top:6px;padding-bottom:6px}.dd-metric-main{margin-top:0}
.dd-metric-value{font-size:clamp(20px,4.2cqh,30px);line-height:1.15}
.dd-metric h2{margin-bottom:3px}.dd-metric-foot{margin-top:3px;height:26px}
.dd-spark{height:25px}.dd-icon{width:34px;height:34px}
.dd-panel-heading{height:31px;padding-top:4px}.dd-panel-heading h2{font-size:15px}
.dd-bottom .dd-panel-heading{height:31px}.dd-chart-legend{padding-top:3px}
}
/* 动效仅在局部使用 transform / opacity；折线描绘只在初次入场执行。 */
@keyframes dd-enter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes dd-grow-x{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes dd-grow-y{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes dd-line-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes dd-area-fade{from{opacity:0}to{opacity:1}}
@keyframes dd-ripple{0%{transform:scale(.65);opacity:.75}80%,100%{transform:scale(2.2);opacity:0}}
@keyframes dd-status-breathe{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.75)}}
.dd-header h1{animation:dd-enter .65s ease-out both}
.dd-metric{animation:dd-enter .55s ease-out backwards;transition:transform .2s ease-out,border-color .2s ease-out}
.dd-metric:hover{transform:translateY(-3px);border-color:#1696c3}
.dd-panel{animation:dd-enter .65s .18s ease-out both}
.dd-map-panel{animation-delay:.26s}.dd-right-column .dd-panel{animation-delay:.34s}.dd-bottom .dd-panel{animation-delay:.42s}
.dd-spark i{transform-origin:center bottom;animation:dd-grow-y .8s ease-out backwards}
.dd-bar-track i{transform-origin:left center;animation:dd-grow-x 1.1s cubic-bezier(.22,1,.36,1) backwards}
.dd-week-bar{transform-box:fill-box;transform-origin:center bottom;animation:dd-grow-y 1.15s cubic-bezier(.22,1,.36,1) backwards}
.dd-line-enter{stroke-dasharray:1;animation:dd-line-draw 1.65s .35s ease-out backwards}
.dd-area-enter{animation:dd-area-fade 1.3s .45s ease-out backwards}
.dd-node-ripple{transform-box:fill-box;transform-origin:center;animation:dd-ripple 3.6s ease-out infinite;pointer-events:none}
.dd-live i{animation:dd-status-breathe 2.6s ease-in-out infinite}
.dd-activity tbody tr{animation:dd-enter .4s ease-out backwards}
.dd-root[data-motion-paused="true"] *,.dd-root [data-offscreen="true"] *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.dd-root *,.dd-root *::before,.dd-root *::after{animation:none!important;transition:none!important}.dd-node-ripple{display:none}.dd-metric:hover{transform:none}}
`;
