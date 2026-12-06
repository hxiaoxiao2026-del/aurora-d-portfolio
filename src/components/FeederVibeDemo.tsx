import { useState } from 'react';

interface BundleSku {
  id: 'feeder' | 'fountain' | 'camera';
  title: string;
  role: string;
  price: number;
}

const BUNDLE_SKUS: BundleSku[] = [
  {
    id: 'feeder',
    title: '米家智能宠物喂食器 2 可视版',
    role: '核心主品 · 碗上黄金俯拍 0 盲区',
    price: 399,
  },
  {
    id: 'fountain',
    title: '米家智能宠物饮水机 2',
    role: '高频互补 · 水粮一体安心托管',
    price: 129,
  },
  {
    id: 'camera',
    title: '米家智能家居看护摄像机',
    role: '全景补位 · 客厅全局动态追踪',
    price: 149,
  },
];

const CONTEXT_COLUMNS = [
  {
    label: '01 · 项目背景',
    title: '从“听响投喂”到“真可视安心”',
    body: '经典版上市满两年，养宠人出差最核心的焦虑已变为“看清碗里到底有没有出粮、剩多少粮”。',
  },
  {
    label: '02 · 红海难点',
    title: '同质化内卷与 3 个月跨春节冲刺',
    body: '低画质可视喂食器遍地开花，且立项到上市仅 3 个月并横跨春节供应链停摆，极易沦为参数混战。',
  },
  {
    label: '03 · 突围方案',
    title: '碗上黄金俯拍 + 水粮矩阵打包',
    body: '直击竞品侧装镜头易遮挡的硬伤，提炼“0° 盲区俯拍碗底”记忆点，并联手饮水机 2 推出水粮套装。',
  },
];

const SPRINT_STAGES = [
  {
    phase: 'M1 · 首月',
    title: '碗上黄金 ID 成型',
    detail: '放弃同质化侧置镜头，敲定食盆正上方俯拍视觉主张与 3D 结构展示方案。',
  },
  {
    phase: 'M2 · 次月',
    title: '跨春节供应链守线',
    detail: '针对春节假期工厂停摆，前置锁定包材打样与渲染交付排期，消除节后断档。',
  },
  {
    phase: 'M3 · 末月',
    title: '水粮全家桶资材出样',
    detail: '同步交付“科学膳食水粮套装”首发主视觉、详情页对比图与测评样机寄送。',
  },
  {
    phase: 'LAUNCH',
    title: '真可视口碑引爆',
    detail: '聚焦“远程看清碗底余粮”单一钩子，联动萌宠垂类实拍对比击穿同质竞争。',
  },
];

export function FeederVibeDemo() {
  const [camMode, setCamMode] = useState<'mijia' | 'rival'>('mijia');
  const [selectedSkus, setSelectedSkus] = useState<Record<BundleSku['id'], boolean>>({
    feeder: true,
    fountain: true,
    camera: false,
  });

  const toggleSku = (id: BundleSku['id']) => {
    setSelectedSkus((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!Object.values(next).some(Boolean)) {
        return prev;
      }
      return next;
    });
  };

  const activeItems = BUNDLE_SKUS.filter((sku) => selectedSkus[sku.id]);
  const selectedCount = activeItems.length;
  const originalTotal = activeItems.reduce((sum, item) => sum + item.price, 0);
  const discountRate = selectedCount >= 3 ? 0.15 : selectedCount === 2 ? 0.1 : 0;
  const bundlePrice = Math.round(originalTotal * (1 - discountRate));
  const savings = originalTotal - bundlePrice;
  const aovMultiple = bundlePrice / 399;

  const bundleInsight =
    selectedCount === 1
      ? '单品选购态：聚焦「碗上俯拍 0 盲区」单一痛点建立信任，适合首次尝鲜用户。'
      : selectedCount === 2
        ? '水粮双品套餐态（模拟 10% 套装让利）：直击“出门既怕没粮又怕缺水”的完整刚需，将单品比价转化为一站式托管方案。'
        : '全屋安防托管态（模拟 15% 组合让利）：叠加全局看护镜头，用生态联动体验拉高客单值并缩短跨品决策周期。';

  return (
    <div className="space-y-8">
      {/* Header + 3-Column Project Context */}
      <div className="overflow-hidden rounded-2xl border border-[#232329] bg-[#111114]">
        <div className="border-b border-[#232329] p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF2E54]">
            VIBE CODING CASE · 米家智能宠物喂食器 2 可视版
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
            「碗上黄金俯拍」盲区可视化对比与多爆品套餐打包测算
          </h3>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#232329] md:grid-cols-3 md:divide-x md:divide-y-0">
          {CONTEXT_COLUMNS.map((col) => (
            <div key={col.label} className="p-5 sm:p-6">
              <p className="font-mono text-[11px] text-[#71717A]">{col.label}</p>
              <p className="mt-1.5 text-sm font-semibold text-white">{col.title}</p>
              <p className="mt-2 text-xs leading-[1.8] text-[#A1A1AA]">{col.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main 2-Column Interactive Sandboxes */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Overhead Camera Blind-Spot Comparator */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#232329] bg-[#111114] p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  差异化卖点可视化 · 镜头视角对比
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">
                  直观对照“镜头位置”如何决定养宠用户的核心安心感
                </p>
              </div>

              <div
                role="group"
                aria-label="镜头视角模式"
                className="inline-flex self-start rounded-lg border border-[#232329] bg-[#09090B] p-1 sm:self-auto"
              >
                <button
                  type="button"
                  aria-pressed={camMode === 'rival'}
                  onClick={() => setCamMode('rival')}
                  className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    camMode === 'rival'
                      ? 'bg-[#FF2E54] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  竞品侧置镜头
                </button>
                <button
                  type="button"
                  aria-pressed={camMode === 'mijia'}
                  onClick={() => setCamMode('mijia')}
                  className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    camMode === 'mijia'
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  米家碗上俯拍
                </button>
              </div>
            </div>

            {/* Front Elevation SVG Schematic */}
            <div className="mt-4 overflow-hidden rounded-xl border border-[#232329] bg-[#09090B] p-4">
              <svg
                viewBox="0 0 360 192"
                role="img"
                aria-label={
                  camMode === 'mijia'
                    ? '米家喂食器正视图：摄像头位于食盆正中央上方，对称覆盖 100% 食盆区域'
                    : '竞品喂食器正视图：摄像头偏置在侧面下方，导致食盆另一侧形成明显视野盲区'
                }
                className="h-44 w-full"
              >
                <text
                  x="12"
                  y="18"
                  fontSize="9"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fill="#71717A"
                >
                  正视图 · FRONT VIEW
                </text>
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="176"
                  stroke={camMode === 'mijia' ? '#3B82F6' : '#27272A'}
                  strokeOpacity={camMode === 'mijia' ? '0.6' : '1'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {/* Floor line */}
                <line x1="28" y1="164" x2="332" y2="164" stroke="#3F3F46" strokeWidth="1.25" />
                {/* Feeder Body */}
                <rect
                  x="118"
                  y="24"
                  width="124"
                  height="86"
                  rx="14"
                  fill="#18181D"
                  stroke="#A1A1AA"
                  strokeWidth="1.5"
                />
                {/* Stainless Bowl Base */}
                <path
                  d="M96 125 L264 125 L270 156 Q270 164 258 164 L102 164 Q90 164 90 156 Z"
                  fill="#141418"
                  stroke="#D4D4D8"
                  strokeWidth="1.5"
                />
                <rect
                  x="108"
                  y="123"
                  width="144"
                  height="26"
                  rx="12"
                  fill="#1C1C22"
                  stroke="#71717A"
                  strokeWidth="1.25"
                />
                <path
                  d="M124 143 Q152 132 180 137 Q208 132 236 143"
                  fill="none"
                  stroke="#52525B"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />

                {camMode === 'mijia' ? (
                  <>
                    <rect
                      x="166"
                      y="88"
                      width="28"
                      height="13"
                      rx="6.5"
                      fill="#27272A"
                      stroke="#60A5FA"
                      strokeWidth="1"
                    />
                    <circle cx="180" cy="94.5" r="4.2" fill="#3B82F6" />
                    <circle cx="180" cy="94.5" r="1.6" fill="#FFFFFF" />
                    <polygon
                      points="180,99 88,160 272,160"
                      fill="#3B82F6"
                      fillOpacity="0.18"
                      stroke="#60A5FA"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <line x1="196" y1="94" x2="256" y2="70" stroke="#60A5FA" strokeWidth="1" />
                    <text x="260" y="73" fontSize="10" fontWeight="600" fill="#60A5FA">
                      食盆正中央镜头
                    </text>
                    <text
                      x="180"
                      y="139"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="600"
                      fill="#93C5FD"
                    >
                      对称俯瞰 · 食盆 100% 全覆盖
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      x="166"
                      y="90"
                      width="28"
                      height="16"
                      rx="3"
                      fill="#27272A"
                      stroke="#52525B"
                      strokeWidth="1"
                    />
                    <rect
                      x="128"
                      y="89"
                      width="22"
                      height="12"
                      rx="6"
                      fill="#27272A"
                      stroke="#FF2E54"
                      strokeWidth="1"
                    />
                    <circle cx="136" cy="95" r="4" fill="#FF2E54" />
                    <circle cx="136" cy="95" r="1.4" fill="#FFFFFF" />
                    <polygon
                      points="136,99 44,158 198,154"
                      fill="#FF2E54"
                      fillOpacity="0.16"
                      stroke="#FF2E54"
                      strokeWidth="1.35"
                      strokeDasharray="4 3"
                    />
                    <rect
                      x="192"
                      y="124"
                      width="58"
                      height="24"
                      rx="8"
                      fill="#7F1D1D"
                      fillOpacity="0.45"
                      stroke="#FF2E54"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="221"
                      y="139"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill="#FDA4AF"
                    >
                      右侧盲区
                    </text>
                    <line x1="126" y1="95" x2="88" y2="70" stroke="#FF2E54" strokeWidth="1" />
                    <text x="16" y="73" fontSize="10" fontWeight="600" fill="#FDA4AF">
                      侧面偏置镜头
                    </text>
                  </>
                )}

                <text x="180" y="60" textAnchor="middle" fontSize="10" fill="#A1A1AA">
                  主机储粮舱
                </text>
                <text x="180" y="180" textAnchor="middle" fontSize="10" fill="#A1A1AA">
                  正视图 · 不锈钢食盆区
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 border-t border-[#232329] pt-4">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-white">
                {camMode === 'mijia'
                  ? '米家正中碗上主摄 · 食盆中央 0 盲区'
                  : '常见竞品侧置镜头 · 偏离中轴导致一侧盲区'}
              </span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  camMode === 'mijia' ? 'text-[#60A5FA]' : 'text-[#FF2E54]'
                }`}
              >
                {camMode === 'mijia' ? '100%' : '42%'}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#232329]">
              <div
                className={`h-full transition-all duration-200 ${
                  camMode === 'mijia' ? 'bg-[#3B82F6]' : 'bg-[#FF2E54]'
                }`}
                style={{ width: camMode === 'mijia' ? '100%' : '42%' }}
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
              {camMode === 'mijia'
                ? '摄像头位于正视图食盆正中央上方，对称广角均匀覆盖整个不锈钢食碗与宠物正脸，让“远程看清出粮与余粮”成为 3 秒看懂的单一购买理由。'
                : '摄像头偏置在机身下缘侧面，视野斜向偏移，宠物进食时易遮挡且食盆另一侧形成明显视野盲区，导致“看清余粮”的刚需体验打折。'}
            </p>
          </div>
        </div>

        {/* Right: Multi-SKU Bundle Calculator */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#232329] bg-[#111114] p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-white">
                多爆品矩阵套餐打包测算器
              </p>
              <span className="font-mono text-[11px] text-[#71717A]">
                脱敏模拟推演
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              2 件模拟 10% 套装折扣、3 件模拟 15% 组合折扣，动态推演客单与联购价值
            </p>

            <div className="mt-4 space-y-2.5">
              {BUNDLE_SKUS.map((sku) => {
                const checked = selectedSkus[sku.id];
                return (
                  <label
                    key={sku.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                      checked
                        ? 'border-[#52525B] bg-[#18181D]'
                        : 'border-[#232329] bg-[#0C0C0F] hover:border-[#3F3F46]'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSku(sku.id)}
                        className="mt-0.5 h-4 w-4 accent-[#FF2E54]"
                      />
                      <span>
                        <span className="block text-sm font-medium text-white">
                          {sku.title}
                        </span>
                        <span className="block text-[11px] text-[#A1A1AA]">{sku.role}</span>
                      </span>
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#E4E4E7] tabular-nums shrink-0">
                      ¥{sku.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#232329] bg-[#09090B] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-[#A1A1AA]">
                  已选 {selectedCount} 件 · 模拟套装到手价
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-semibold text-white tabular-nums">
                    ¥{bundlePrice}
                  </span>
                  {savings > 0 && (
                    <span className="font-mono text-sm text-[#71717A] line-through tabular-nums">
                      ¥{originalTotal}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-right">
                <div>
                  <p className="text-[11px] text-[#A1A1AA]">套装立省</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-emerald-400 tabular-nums">
                    {savings > 0 ? `¥${savings} (-${Math.round(discountRate * 100)}%)` : '¥0'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#A1A1AA]">客单价提升</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-[#60A5FA] tabular-nums">
                    {aovMultiple.toFixed(2)}×
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-[#232329] pt-3 text-xs leading-relaxed text-[#A1A1AA]">
              {bundleInsight}
            </p>
          </div>
        </div>
      </div>

      {/* 3-Month CNY Launch Sprint Rhythm */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-white">
            跨春节 3 个月极限上市排班
          </h4>
          <span className="font-mono text-xs text-[#71717A]">
            从 ID 视觉主张锁定到供应链守线与水粮套装引爆
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#232329] bg-[#232329] sm:grid-cols-2 lg:grid-cols-4">
          {SPRINT_STAGES.map((stage) => (
            <div key={stage.phase} className="bg-[#111114] p-5">
              <p className="font-mono text-[11px] text-[#FF2E54]">{stage.phase}</p>
              <p className="mt-1.5 text-sm font-semibold text-white">{stage.title}</p>
              <p className="mt-2 text-xs leading-[1.75] text-[#A1A1AA]">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
