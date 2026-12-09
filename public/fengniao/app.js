const STORAGE_KEY = 'fengniao_pwa_demo_v6';

const DEFAULT_DATA = {
  rider: {
    name: '李佳琦',
    station: '单元格-吴忠利通站',
    rank: 'No.34',
    level: '14',
    tier: '九星王者',
    weather: '阴·-4°',
    todayOrders: 0,
    balance: '10.60',
    dispatchScore: 1414,
    signedIn: false
  },
  year: 2026,
  bills: [
    {
      month: 12,
      range: '12.01-12.31',
      gross: '3.23',
      advance: null,
      net: '3.23',
      status: '进行中',
      statusType: 'ongoing',
      orders: 1,
      basePay: '3.23',
      subsidy: '0.00',
      reward: '0.00',
      deduct: '0.00'
    },
    {
      month: 11,
      range: '11.01-11.30',
      gross: '2280.50',
      advance: null,
      net: '2280.50',
      status: '待出账',
      statusType: 'pending',
      orders: 382,
      basePay: '1960.50',
      subsidy: '220.00',
      reward: '100.00',
      deduct: '0.00'
    },
    {
      month: 10,
      range: '10.01-10.31',
      gross: '11112.09',
      advance: null,
      net: '11112.09',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1645,
      basePay: '9420.09',
      subsidy: '1192.00',
      reward: '500.00',
      deduct: '0.00'
    },
    {
      month: 9,
      range: '09.01-09.30',
      gross: '11788.31',
      advance: '-1300.00',
      net: '10488.31',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1732,
      basePay: '9988.31',
      subsidy: '1250.00',
      reward: '550.00',
      deduct: '0.00'
    },
    {
      month: 8,
      range: '08.01-08.31',
      gross: '10305.95',
      advance: null,
      net: '10305.95',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1518,
      basePay: '8855.95',
      subsidy: '1050.00',
      reward: '400.00',
      deduct: '0.00'
    },
    {
      month: 7,
      range: '07.01-07.31',
      gross: '11246.80',
      advance: null,
      net: '11246.80',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1624,
      basePay: '9486.80',
      subsidy: '1260.00',
      reward: '500.00',
      deduct: '0.00'
    },
    {
      month: 6,
      range: '06.01-06.30',
      gross: '10682.40',
      advance: '-1000.00',
      net: '9682.40',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1560,
      basePay: '9122.40',
      subsidy: '1110.00',
      reward: '450.00',
      deduct: '0.00'
    },
    {
      month: 5,
      range: '05.01-05.31',
      gross: '11420.65',
      advance: null,
      net: '11420.65',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1685,
      basePay: '9710.65',
      subsidy: '1210.00',
      reward: '500.00',
      deduct: '0.00'
    },
    {
      month: 4,
      range: '04.01-04.30',
      gross: '9864.20',
      advance: null,
      net: '9864.20',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1452,
      basePay: '8514.20',
      subsidy: '950.00',
      reward: '400.00',
      deduct: '0.00'
    },
    {
      month: 3,
      range: '03.01-03.31',
      gross: '10195.50',
      advance: null,
      net: '10195.50',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1496,
      basePay: '8795.50',
      subsidy: '1000.00',
      reward: '400.00',
      deduct: '0.00'
    },
    {
      month: 2,
      range: '02.01-02.28',
      gross: '9128.40',
      advance: null,
      net: '9128.40',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1290,
      basePay: '7628.40',
      subsidy: '900.00',
      reward: '600.00',
      deduct: '0.00'
    },
    {
      month: 1,
      range: '01.01-01.31',
      gross: '10842.15',
      advance: null,
      net: '10842.15',
      status: '已出账，已打款',
      statusType: 'paid',
      orders: 1584,
      basePay: '9192.15',
      subsidy: '1150.00',
      reward: '500.00',
      deduct: '0.00'
    }
  ],
  hallSettings: {
    showNew: false,
    showPick: false,
    showDeliver: false
  },
  scheduleSettings: {
    todayDay: 9,
    todayStatus: 'none',
    okUntilMmdd: 1207,
    missDays: ''
  },
  hallOrders: {
    new: [
      {
        id: 'G01',
        isNew: true,
        recommended: true,
        offsetMin: 35,
        etaMin: '35分钟内',
        etaClock: '(即将) 送达',
        fee: '5.9',
        pickDist: '798',
        pickUnit: 'm',
        pick: '星马快送超市 (利通店)',
        pickSub: '胜利路街道新生南街东侧 215 号营业房',
        dropDist: '5.3',
        dropUnit: 'km',
        drop: '上桥镇吴忠支队高铁政府专职消防救援站',
        tag: '零售'
      },
      {
        id: 'G02',
        isNew: true,
        recommended: false,
        offsetMin: 41,
        etaMin: '41分钟内',
        etaClock: '(即将) 送达',
        fee: '5',
        pickDist: '2.3',
        pickUnit: 'km',
        pick: '淘宝便利店 (吴忠店)',
        pickSub: '新区花新区花园南街东侧18号商业房2层（实际定位就是这里）',
        dropDist: '4.4',
        dropUnit: 'km',
        drop: '板桥乡书香名邸 12 号楼三单元 4 层***',
        tag: '零售'
      },
      {
        id: 'G03',
        isNew: false,
        recommended: false,
        offsetMin: 29,
        etaMin: '29分钟内',
        etaClock: '(即将) 送达',
        fee: '4.9',
        pickDist: '309',
        pickUnit: 'm',
        pick: '惠邻百佳超市 (吴忠店)',
        pickSub: '西湖莱市场二楼东北侧2号营业房',
        dropDist: '4.4',
        dropUnit: 'km',
        drop: '东塔寺乡恒昌玺悦湾4号楼4栋1单元6层***',
        tag: '零售'
      }
    ],
    pick: [],
    deliver: []
  },
  completedOrders: [
    { no: '#34', shop: '霸王茶姬（吴忠万达店）', time: '18:05 送达', fee: '6.50', dist: '1.9km' },
    { no: '#33', shop: '肯德基（开源广场餐厅）', time: '17:42 送达', fee: '7.20', dist: '2.3km' },
    { no: '#32', shop: '张亮麻辣烫（利通店）', time: '17:15 送达', fee: '5.80', dist: '1.4km' },
    { no: '#31', shop: '麦当劳（吴忠万达店）', time: '16:50 送达', fee: '6.10', dist: '1.7km' },
    { no: '#30', shop: '正新鸡排（朝阳街店）', time: '16:22 送达', fee: '5.40', dist: '1.2km' }
  ]
};

let state = loadState();
let navStack = ['hall'];
let currentHallTab = 'new';
let isWorking = true;
let hallTaskSheetOpen = false;
let hallStatusPopoverOpen = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.hallSettings) {
        parsed.hallSettings = { showNew: false, showPick: false, showDeliver: false };
      }
      if (!parsed.scheduleSettings) {
        parsed.scheduleSettings = { todayDay: 9, todayStatus: 'none', okUntilMmdd: 1207, missDays: '' };
      }
      return parsed;
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

// Theme color per view for seamless iOS status bar
const VIEW_THEME = {
  onboarding: '#343434',
  work: '#180700',
  income: '#ffffff',
  'bill-detail': '#ffffff',
  hall: '#242424',
  orders: '#ffffff',
  wallet: '#ff6200',
  settings: '#ffffff',
  page: '#ffffff'
};

const ROOT_TABS = [];

function cleanupFloatingOverlays() {
  closeStatusPopover();
  if (typeof toggleScheduleMenu === 'function') toggleScheduleMenu(false);
  if (typeof toggleMsDropdown === 'function') toggleMsDropdown(false);
  if (typeof ordCalOpen !== 'undefined' && ordCalOpen) {
    ordCalOpen = false;
  }
}

function applyViewState() {
  const top = navStack[navStack.length - 1];
  const prev = navStack.length > 1 ? navStack[navStack.length - 2] : null;
  document.querySelectorAll('.view').forEach((el) => {
    const id = el.id.replace('view-', '');
    el.classList.remove('active', 'under');
    if (id === top) el.classList.add('active');
    else if (id === prev) el.classList.add('under');
  });
  let theme = VIEW_THEME[top] || '#ffffff';
  if (top === 'hall') {
    theme = isWorking ? '#fdeee7' : '#242424';
  } else if (top === 'page' && typeof currentSubPage !== 'undefined' && currentSubPage === 'station-rank') {
    theme = '#fbead0';
  }
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', theme);
  const cap = document.getElementById('ios-status-cap');
  if (cap) cap.style.backgroundColor = theme;
  const wmTrace = document.getElementById('app-wm-trace');
  if (wmTrace) wmTrace.style.display = top === 'hall' || top === 'orders' ? 'block' : 'none';
  if (window.innerWidth < 640) {
    document.documentElement.style.backgroundColor = '#f5f6f8';
    document.body.style.backgroundColor = '#f5f6f8';
  }

  const tabbar = document.getElementById('app-tabbar');
  if (tabbar) {
    const showTabbar = ROOT_TABS.includes(top);
    tabbar.classList.toggle('hidden', !showTabbar);
    tabbar.querySelectorAll('.tb-item').forEach((item) => {
      item.classList.toggle('on', item.dataset.tab === top);
    });
  }
}

function switchRootTab(tabName) {
  navStack = [tabName];
  if (tabName === 'hall') renderHall();
  if (tabName === 'orders') renderOrders();
  applyViewState();
}

function go(viewName) {
  cleanupFloatingOverlays();
  if (navStack[navStack.length - 1] === viewName) return;
  if (viewName === 'hall') {
    navStack = ['hall'];
  } else {
    navStack.push(viewName);
  }
  if (viewName === 'settings') populateSettings();
  if (viewName === 'hall') renderHall();
  if (viewName === 'orders') renderOrders();
  const targetScroll = document.querySelector(`#view-${viewName} .scroll-body`);
  if (targetScroll) targetScroll.scrollTop = 0;
  applyViewState();
}

function back() {
  cleanupFloatingOverlays();
  const top = navStack[navStack.length - 1];
  if (top === 'page' && typeof popSubPage === 'function' && popSubPage()) {
    return;
  }
  if (navStack.length > 1) {
    navStack.pop();
  } else {
    navStack = ['hall'];
  }
  const newTop = navStack[navStack.length - 1];
  if (newTop === 'hall') renderHall();
  if (newTop === 'orders') renderOrders();
  applyViewState();
}

function openScanBindSheet() {
  openSheet(`
    <div class="sheet-title">扫码绑定站点</div>
    <div style="margin:6px 0 14px;padding:24px 16px;background:#1a1c20;border-radius:12px;text-align:center;color:#fff;">
      <div style="width:140px;height:140px;margin:0 auto 12px;border:2px solid #fa5f05;border-radius:12px;display:flex;align-items:center;justify-content:center;position:relative;">
        <div style="width:116px;height:2px;background:linear-gradient(90deg,transparent,#fa5f05,transparent);"></div>
      </div>
      <div style="font-size:13px;color:rgba(255,255,255,0.85);">请对准站长提供的站点二维码扫描</div>
    </div>
    <button class="order-btn" style="background:#fa5f05;" onclick="closeSheet();showToast('已绑定站点：' + state.rider.station);go('work')">确认扫码进入工作台</button>
    <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#333;" onclick="closeSheet()">取消</button>
  `);
}

function updateWatermark() {
  const wm = document.getElementById('app-watermark');
  const trace = document.getElementById('app-wm-trace');
  const riderName = (state.rider && state.rider.name) || '李佳琦';
  const riderId = '1035540162';
  const label = `${riderName} ID${riderId}`;
  if (wm) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="140"><g transform="rotate(-24 120 70)" fill="rgba(0,0,0,0.036)" font-family="-apple-system,PingFang SC,sans-serif" font-size="12.5" font-weight="400"><text x="14" y="42">${label}</text><text x="134" y="112">${label}</text></g></svg>`;
    wm.style.backgroundImage = `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  }
  if (trace) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    trace.textContent = `${riderId}${ts}${ts}2108`;
  }
}

function renderAll() {
  updateWatermark();
  const r = state.rider;
  document.getElementById('w-name').textContent = r.name;
  document.getElementById('w-rank').textContent = r.rank;
  document.getElementById('w-level').textContent = r.level;
  const tierEl = document.getElementById('w-tier');
  const tierImg = document.getElementById('w-tier-img');
  if (tierEl) tierEl.textContent = r.tier;
  if (tierImg && tierEl) {
    const useArt = r.tier === '九星王者';
    tierImg.style.display = useArt ? 'block' : 'none';
    tierEl.style.display = useArt ? 'none' : 'block';
  }
  document.getElementById('w-weather').textContent = r.weather;
  document.getElementById('w-today-orders').textContent = r.todayOrders;
  document.getElementById('w-balance').textContent = r.balance;
  document.getElementById('w-dispatch-score').textContent = r.dispatchScore;
  const signinSub = document.getElementById('w-signin-sub');
  if (signinSub) signinSub.textContent = '立即抢购 ›';

  const walBal = document.getElementById('wal-balance');
  if (walBal) walBal.textContent = r.balance;
  const walSta = document.getElementById('wal-station');
  if (walSta) walSta.textContent = r.station;
  document.getElementById('inc-year').textContent = state.year;

  renderBills();
  renderHall();
  renderOrders();
}

function renderBills() {
  const container = document.getElementById('bill-list');
  const station = state.rider.station;
  container.innerHTML = state.bills
    .map((b, idx) => {
      const statusCls =
        b.statusType === 'ongoing'
          ? 'status-ongoing'
          : b.statusType === 'pending'
          ? 'status-pending'
          : 'status-paid';
      const advanceRow = b.advance
        ? `<div class="bill-row"><span class="bill-k">预支薪资</span><span class="bill-v">${b.advance.replace('-', '−')}</span></div>`
        : '';
      return `
        <div class="bill-card" onclick="openBillDetail(${idx})">
          <div class="bill-head">
            <div class="bill-title-wrap">
              <span class="bill-month">${b.month}月应发薪资</span>
              <span class="bill-range">(${b.range.replace('-', '–')})</span>
            </div>
            <div class="bill-amount-wrap">
              <span class="bill-amount"><span class="bill-num">${b.gross}</span><span class="bill-unit">元</span></span>
              <span class="bill-chevron"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8L6 12.5"/></svg></span>
            </div>
          </div>
          ${advanceRow}
          <div class="bill-row">
            <span class="bill-k">预计实发薪资</span>
            <span class="bill-v">${b.net}</span>
          </div>
          <div class="bill-row">
            <span class="bill-k">发薪站点</span>
            <span class="bill-v">${station}</span>
          </div>
          <div class="bill-row">
            <span class="bill-k">账单状态</span>
            <span class="bill-status ${statusCls}"><i class="dot"></i>${b.status}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function openBillDetail(idx) {
  const b = state.bills[idx];
  if (!b) return;
  document.getElementById('bd-title').textContent = `${b.month}月账单明细`;
  const advanceHtml = b.advance
    ? `<div class="kv-row"><span class="k">预支薪资扣除</span><span class="v neg">${b.advance}</span></div>`
    : '';
  document.getElementById('bd-body').innerHTML = `
    <div class="detail-hero">
      <div class="detail-hero-label">${state.year}年${b.month}月预计实发薪资（元）</div>
      <div class="detail-hero-num">${b.net}</div>
      <div class="detail-hero-sub">计薪周期：${b.range} · ${b.status}</div>
    </div>
    <div class="sec-card">
      <div class="sec-title">收入构成</div>
      <div class="kv-row"><span class="k">应发薪资合计</span><span class="v">${b.gross} 元</span></div>
      <div class="kv-row"><span class="k">基础配送费（共 ${b.orders} 单）</span><span class="v">${b.basePay} 元</span></div>
      <div class="kv-row"><span class="k">距离 / 时段 / 天气补贴</span><span class="v">${b.subsidy} 元</span></div>
      <div class="kv-row"><span class="k">冲单与活动激励</span><span class="v">${b.reward} 元</span></div>
      ${advanceHtml}
      <div class="kv-row"><span class="k">违规扣款</span><span class="v">${b.deduct} 元</span></div>
    </div>
    <div class="sec-card">
      <div class="sec-title">发薪信息</div>
      <div class="kv-row"><span class="k">发薪站点</span><span class="v">${state.rider.station}</span></div>
      <div class="kv-row"><span class="k">骑士姓名</span><span class="v">${state.rider.name}</span></div>
      <div class="kv-row"><span class="k">结算方式</span><span class="v">月结 · 自动打款至绑定银行卡</span></div>
    </div>
  `;
  go('bill-detail');
}

function getDynamicEta(o) {
  const mins = Number(o.offsetMin) || parseInt(o.etaMin, 10) || 32;
  const target = new Date(Date.now() + mins * 60000);
  const hh = String(target.getHours()).padStart(2, '0');
  const mm = String(target.getMinutes()).padStart(2, '0');
  return {
    etaMin: `${mins}分钟内`,
    etaClock: `(${hh}:${mm}前) 送达`
  };
}

function renderHall() {
  const hallView = document.getElementById('view-hall');
  if (hallView) hallView.classList.toggle('online', isWorking);

  document.querySelectorAll('.hv2-tab').forEach((t) => {
    t.classList.toggle('on', t.dataset.tab === currentHallTab);
  });

  const el = document.getElementById('hall-list');
  const taskBar = document.getElementById('hv2-task-bar');
  const actionBar = document.getElementById('hv2-action-bar');
  const mainBtn = document.getElementById('hv2-main-btn');
  const toolBadge = document.getElementById('hv2-tool-badge');
  const toolDot = document.getElementById('hv2-tool-dot');
  const toolLabel = document.getElementById('hv2-tool-label');
  if (!el) return;

  // Only show ▾ caret on 待抢单 when online with active grab orders (never when offline/empty)
  const grabCaret = document.querySelector('.hv2-tab[data-tab="new"] .hv2-tab-caret');
  if (grabCaret) grabCaret.style.display = 'none';

  const hs = state.hallSettings || { showNew: true, showPick: true, showDeliver: true };
  const tabAllowed =
    currentHallTab === 'new' ? hs.showNew : currentHallTab === 'pick' ? hs.showPick : hs.showDeliver;
  const rawList = (state.hallOrders && state.hallOrders[currentHallTab]) || [];
  // 真机行为：下线中不会派单，三个 tab 均为空态（录像 00:00–00:37 全程下线中 + 空态）
  const list = isWorking && tabAllowed ? rawList : [];
  const hasNewOrders = Boolean(
    isWorking && hs.showNew && state.hallOrders && state.hallOrders.new && state.hallOrders.new.length > 0
  );

  if (list.length > 0) {
    const btnLabel = currentHallTab === 'new' ? '抢单' : currentHallTab === 'pick' ? '确认取货' : '确认送达';
    el.innerHTML = `<div class="hv2-orders-wrap">${list
      .map(
        (o, idx) => {
          const eta = getDynamicEta(o);
          return `
      <div class="hv2-order-card">
        ${o.isNew ? '<div class="hv2-new-tag">新</div>' : ''}
        <div class="hv2-oc-head">
          <div class="hv2-oc-eta"><b>${eta.etaMin}</b> ${eta.etaClock}</div>
          <div class="hv2-oc-fee"><small>¥</small><span>${o.fee}</span></div>
        </div>
        <div class="hv2-oc-route">
          <div class="hv2-oc-stop pick">
            <div class="hv2-oc-dist"><b>${o.pickDist || '500'}</b><span>${o.pickUnit || 'm'}</span></div>
            <div>
              <div class="hv2-oc-place">${o.pick}</div>
              <div class="hv2-oc-sub">${o.pickSub || ''}</div>
            </div>
          </div>
          <div class="hv2-oc-stop drop">
            <div class="hv2-oc-dist"><b>${o.dropDist || '2.0'}</b><span>${o.dropUnit || 'km'}</span></div>
            <div class="hv2-oc-place">${o.drop}</div>
          </div>
        </div>
        ${o.tag ? `<div class="hv2-oc-tags"><span class="hv2-oc-tag">${o.tag}</span></div>` : ''}
        <div class="hv2-grab-wrap">
          ${o.recommended && currentHallTab === 'new' ? '<span class="hv2-rec-badge">推荐</span>' : ''}
          <button class="hv2-grab-btn" onclick="handleGrabOrAdvance('${currentHallTab}', ${idx})">
            <span class="hv2-grab-slider">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 7l5 5-5 5M13 7l5 5-5 5"/>
              </svg>
            </span>
            <span>${btnLabel}</span>
          </button>
        </div>
      </div>
    `;
        }
      )
      .join('')}</div>`;
    if (taskBar) taskBar.style.display = 'none';
    if (actionBar) actionBar.style.display = 'flex';
  } else if (currentHallTab === 'new') {
    el.innerHTML = `
      <div class="hv2-empty hv2-empty-grab">
        <img src="./assets/orig/hall-empty-grab.png" alt="附近订单较少">
        <div class="hv2-empty-title">附近订单较少</div>
        <div class="hv2-empty-sub">去热力图看看哪里订单更多吧</div>
        <button class="hv2-cta-btn" onclick="openPage('heatmap')">看看哪里单多</button>
      </div>
    `;
    if (!isWorking) {
      if (taskBar) taskBar.style.display = 'block';
      if (actionBar) actionBar.style.display = 'none';
    } else {
      if (taskBar) taskBar.style.display = 'none';
      if (actionBar) actionBar.style.display = 'flex';
    }
  } else {
    el.innerHTML = `
      <div class="hv2-empty hv2-empty-order">
        <img src="./assets/orig/hall-empty-order.png" alt="暂时没有订单">
        <div class="hv2-empty-title">暂时没有订单</div>
        <div class="hv2-empty-sub">建议您持续保持在线或去「待抢单」抢一个</div>
      </div>
    `;
    if (taskBar) taskBar.style.display = 'none';
    if (actionBar) actionBar.style.display = 'flex';
    closeHallTaskSheet();
  }

  if (toolBadge && toolDot) {
    const isGrabTab = currentHallTab === 'new';
    const showBadge = isGrabTab && hasNewOrders;
    toolBadge.style.display = showBadge ? 'inline-block' : 'none';
    toolDot.style.display = 'none';
    if (toolLabel) toolLabel.textContent = isGrabTab ? '跑单设置' : '运单排序';
  }
  if (mainBtn) {
    if (!isWorking && list.length > 0) {
      mainBtn.textContent = '立即上线';
      mainBtn.classList.add('online-cta');
    } else {
      mainBtn.textContent = '刷新订单';
      mainBtn.classList.remove('online-cta');
    }
  }

  const txt = document.getElementById('hall-status-txt');
  const ico = document.getElementById('hall-status-ico');
  if (txt) txt.textContent = isWorking ? '上线中' : '下线中';
  if (ico) {
    ico.innerHTML = isWorking
      ? '<svg width="16" height="16" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" fill="#18B846"/><path d="M5.2 9.2l2.5 2.5 5.1-5.2" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" fill="#E63946"/><rect x="5" y="8" width="8" height="2" rx="1" fill="#FFFFFF"/></svg>';
  }

  const popTxt = document.getElementById('hv2-pop-txt');
  const popIco = document.getElementById('hv2-pop-ico');
  if (popTxt) popTxt.textContent = isWorking ? '下线' : '上线';
  if (popIco) {
    popIco.innerHTML = isWorking
      ? '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#E63946"/><rect x="5.5" y="9" width="9" height="2" rx="1" fill="#FFFFFF"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#18B846"/><path d="M5.8 10.2l2.8 2.8 5.6-5.7" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  if (navStack[navStack.length - 1] === 'hall') applyViewState();
}

function switchHallTab(tab) {
  closeStatusPopover();
  currentHallTab = tab;
  renderHall();
}

function toggleStatusPopover(e) {
  if (e) e.stopPropagation();
  hallStatusPopoverOpen = !hallStatusPopoverOpen;
  const mask = document.getElementById('hv2-popover-mask');
  const pop = document.getElementById('hv2-status-popover');
  if (mask) mask.classList.toggle('show', hallStatusPopoverOpen);
  if (pop) pop.classList.toggle('show', hallStatusPopoverOpen);
}

function closeStatusPopover() {
  hallStatusPopoverOpen = false;
  const mask = document.getElementById('hv2-popover-mask');
  const pop = document.getElementById('hv2-status-popover');
  if (mask) mask.classList.remove('show');
  if (pop) pop.classList.remove('show');
}

function confirmToggleWorkStatus() {
  closeStatusPopover();
  isWorking = !isWorking;
  renderHall();
  showToast(isWorking ? '已上线，开始为您推荐附近订单' : '已切换为下线中');
}

function handleHallMainBtn() {
  if (!isWorking) {
    isWorking = true;
    renderHall();
    showToast('已立即上线，开始接单');
    return;
  }
  refreshHallOrders();
}

function handleGrabOrAdvance(tab, idx) {
  if (tab === 'new' && !isWorking) {
    showToast('当前为下线状态，请先点击上线');
    toggleStatusPopover();
    return;
  }
  advanceOrder(tab, idx);
}

function toggleWorkStatus() {
  confirmToggleWorkStatus();
}

function openHallTaskSheet() {
  hallTaskSheetOpen = true;
  const mask = document.getElementById('hv2-sheet-mask');
  const sheet = document.getElementById('hv2-sheet');
  if (mask) mask.classList.add('show');
  if (sheet) sheet.classList.add('show');
}

function closeHallTaskSheet() {
  hallTaskSheetOpen = false;
  const mask = document.getElementById('hv2-sheet-mask');
  const sheet = document.getElementById('hv2-sheet');
  if (mask) mask.classList.remove('show');
  if (sheet) sheet.classList.remove('show');
}

function completeHallFaceTask() {
  closeHallTaskSheet();
  isWorking = true;
  renderHall();
  showToast('刷脸验证通过，已切换为上线中');
}

function refreshHallOrders() {
  if (currentHallTab === 'new' && state.hallOrders.new.length === 0) {
    state.hallOrders.new = JSON.parse(JSON.stringify(DEFAULT_DATA.hallOrders.new));
    saveState();
    renderHall();
    showToast('已为您刷新 3 个附近新订单');
    return;
  }
  showToast('订单列表已刷新');
}

function initHallSwipeSheet() {
  const bar = document.getElementById('hv2-task-bar');
  const handle = document.getElementById('hv2-sheet-handle');
  let startY = 0;

  if (bar) {
    bar.addEventListener('pointerdown', (e) => { startY = e.clientY; });
    bar.addEventListener('pointerup', (e) => {
      if (startY - e.clientY > 18) openHallTaskSheet();
    });
  }
  if (handle) {
    handle.addEventListener('pointerdown', (e) => { startY = e.clientY; });
    handle.addEventListener('pointerup', (e) => {
      if (e.clientY - startY > 18) closeHallTaskSheet();
    });
  }
}

function advanceOrder(tab, idx) {
  const item = state.hallOrders[tab].splice(idx, 1)[0];
  if (!item) return;
  if (tab === 'new') {
    item.isNew = false;
    item.recommended = false;
    state.hallOrders.pick.unshift(item);
    showToast('抢单成功！已移入「待取货」');
  } else if (tab === 'pick') {
    state.hallOrders.deliver.unshift(item);
    showToast('已确认取货！已移入「待送达」');
  } else {
    state.rider.todayOrders = Number(state.rider.todayOrders) + 1;
    const newBal = (parseFloat(state.rider.balance) + parseFloat(item.fee)).toFixed(2);
    state.rider.balance = newBal;
    const distStr = item.dropDist ? `${item.dropDist}${item.dropUnit || 'km'}` : '1.6km';
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    state.completedOrders.unshift({
      no: '#' + state.rider.todayOrders,
      shop: item.pick,
      time: `${hh}:${mm} 送达`,
      fee: item.fee,
      dist: distStr
    });
    showToast(`送达成功！配送费 +¥${item.fee}`);
  }
  saveState();
  renderAll();
}

// =========================================================
// 今日订单 + 近 31 天下拉日历 (1:1 aligned to f_063 & f_095)
// =========================================================
const ORD_CAL_DAYS = [
  null,
  { key: '11-09', d: '9', done: 54, sub: '2', label: '11月9日' },
  { key: '11-10', d: '10', done: 56, sub: '2', label: '11月10日' },
  { key: '11-11', d: '11', done: 75, sub: '1', label: '11月11日' },
  { key: '11-12', d: '12', done: 69, sub: '3', label: '11月12日' },
  { key: '11-13', d: '13', done: 61, sub: '', label: '11月13日' },
  { key: '11-14', d: '14', done: 55, sub: '', label: '11月14日' },

  { key: '11-15', d: '15', done: 103, sub: '1', label: '11月15日' },
  { key: '11-16', d: '16', done: 51, sub: '1', label: '11月16日' },
  { key: '11-17', d: '17', done: 81, sub: '3', label: '11月17日' },
  { key: '11-18', d: '18', done: 60, sub: '', label: '11月18日' },
  { key: '11-19', d: '19', done: 48, sub: '2', label: '11月19日' },
  { key: '11-20', d: '20', done: 68, sub: '', label: '11月20日' },
  { key: '11-21', d: '21', done: 62, sub: '4', label: '11月21日' },

  { key: '11-22', d: '22', done: 81, sub: '', label: '11月22日' },
  { key: '11-23', d: '23', done: 70, sub: '1', label: '11月23日' },
  { key: '11-24', d: '24', done: 60, sub: '', label: '11月24日' },
  { key: '11-25', d: '25', done: 59, sub: '2', label: '11月25日' },
  { key: '11-26', d: '26', done: 65, sub: '1', label: '11月26日' },
  { key: '11-27', d: '27', done: 65, sub: '', label: '11月27日' },
  { key: '11-28', d: '28', done: 3, sub: '', label: '11月28日' },

  { key: '11-29', d: '29', done: 75, sub: '', label: '11月29日' },
  { key: '11-30', d: '30', done: 68, sub: '1', label: '11月30日' },
  { key: '12-01', d: '1', done: 61, sub: '', label: '12月1日' },
  { key: '12-02', d: '2', done: 72, sub: '1', label: '12月2日' },
  { key: '12-03', d: '3', done: 58, sub: '', label: '12月3日' },
  { key: '12-04', d: '4', done: 67, sub: '', label: '12月4日' },
  { key: '12-05', d: '5', done: 62, sub: '3', label: '12月5日' },

  { key: '12-06', d: '6', done: 97, sub: '1', label: '12月6日' },
  { key: '12-07', d: '7', done: 56, sub: '1', label: '12月7日' },
  { key: '12-08', d: '8', done: 57, sub: '1', label: '12月8日' },
  { key: '12-09', d: '今', done: 0, sub: '', label: '今日订单', isToday: true }
];

let ordActiveTab = 0;
let ordNoticeClosed = false;
let ordCalOpen = false;
let ordSelectedKey = '12-09';

function toggleOrdersCalendar(force) {
  ordCalOpen = typeof force === 'boolean' ? force : !ordCalOpen;
  renderOrders();
}

function selectOrdersDate(key) {
  ordSelectedKey = key;
  ordCalOpen = false;
  renderOrders();
}

function switchOrdersTab(idx) {
  ordActiveTab = idx;
  renderOrders();
}

function closeOrdersNotice() {
  ordNoticeClosed = true;
  renderOrders();
}

function renderOrders() {
  const body = document.getElementById('orders-body');
  if (!body) return;
  const curDay = ORD_CAL_DAYS.find((x) => x && x.key === ordSelectedKey) || ORD_CAL_DAYS[ORD_CAL_DAYS.length - 1];
  const titleEl = document.getElementById('ord-nav-title');
  const caretEl = document.getElementById('ord-caret');
  if (titleEl) titleEl.textContent = curDay.isToday ? '今日订单' : curDay.label + '订单';
  if (caretEl) caretEl.textContent = ordCalOpen ? '▴' : '▾';

  const doneCnt = curDay.isToday ? Number(state.rider.todayOrders || 0) : curDay.done;
  const cancelCnt = 0;
  const transCnt = curDay.sub ? Number(curDay.sub) : 0;

  const calCells = ORD_CAL_DAYS.map((item) => {
    if (!item) return '<div class="ord-cal-cell empty"></div>';
    const isOn = item.key === ordSelectedKey;
    if (item.isToday) {
      return `
        <div class="ord-cal-cell${isOn ? ' on' : ''}" onclick="selectOrdersDate('${item.key}')">
          <div class="ord-cal-today">今</div>
        </div>
      `;
    }
    return `
      <div class="ord-cal-cell${isOn ? ' on' : ''}" onclick="selectOrdersDate('${item.key}')">
        <div class="ord-cal-d">${item.d}</div>
        <div class="ord-cal-stat"><b>${item.done}</b>${item.sub ? `<i>|</i><span>${item.sub}</span>` : ''}</div>
      </div>
    `;
  }).join('');

  const listHtml =
    doneCnt === 0 || ordActiveTab !== 0
      ? `
      <div class="ord-empty-box">
        <img class="ord-empty-img" src="./assets/orig/hall-empty-order.png" alt="暂无记录">
        <div class="ord-empty-title">暂无记录</div>
        <div class="ord-empty-sub">请选择有订单的日期查看</div>
        <button class="ord-empty-btn" onclick="toggleOrdersCalendar(true)">选择日期</button>
      </div>
    `
      : `
      <div class="ord-hist-list">
        <div class="ord-hist-summary">${curDay.label} 共完成 <b>${doneCnt}</b> 单${transCnt ? ` · 转单 ${transCnt} 单` : ''}</div>
        ${state.completedOrders
          .map(
            (o) => `
          <div class="ord-hist-card">
            <div class="ord-hc-top">
              <span class="ord-hc-shop">${o.no} ${o.shop}</span>
              <span class="ord-hc-fee">+¥${o.fee}</span>
            </div>
            <div class="ord-hc-bot">
              <span>${curDay.label} ${o.time.replace(/^今天\s*/, '')}</span>
              <span>配送距离 ${o.dist}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

  body.innerHTML = `
    ${
      ordNoticeClosed
        ? ''
        : `
      <div class="ord-notice">
        <svg class="ord-notice-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D97C2B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
          <path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>
        </svg>
        <span class="ord-notice-txt">为保护顾客隐私，历史订单的送达图片已隐...</span>
        <span class="ord-notice-link" onclick="showToast('为保护顾客隐私，超 7 日历史订单送达照片已自动脱敏隐藏')">详情</span>
        <span class="ord-notice-x" onclick="closeOrdersNotice()">×</span>
      </div>
    `
    }
    <div class="ord-tabs">
      <div class="ord-tab${ordActiveTab === 0 ? ' on' : ''}" onclick="switchOrdersTab(0)">完成单 (${doneCnt})${ordActiveTab === 0 ? '<i></i>' : ''}</div>
      <div class="ord-tab${ordActiveTab === 1 ? ' on' : ''}" onclick="switchOrdersTab(1)">取消单 (${cancelCnt})${ordActiveTab === 1 ? '<i></i>' : ''}</div>
      <div class="ord-tab${ordActiveTab === 2 ? ' on' : ''}" onclick="switchOrdersTab(2)">转单 (${transCnt})${ordActiveTab === 2 ? '<i></i>' : ''}</div>
    </div>
    <div class="ord-content">${listHtml}</div>
    ${
      ordCalOpen
        ? `
      <div class="ord-cal-mask" onclick="toggleOrdersCalendar(false)"></div>
      <div class="ord-cal-panel">
        <div class="ord-cal-tip">可查看近31日的【完成单量、取消单量、转单量】</div>
        <div class="ord-cal-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
        <div class="ord-cal-grid">${calCells}</div>
      </div>
    `
        : ''
    }
  `;
}

function handleSignIn() {
  if (state.rider.signedIn) {
    showToast('今日已签到，连续签到 17 天抽奖资格已激活！');
    return;
  }
  state.rider.signedIn = true;
  saveState();
  renderAll();
  showToast('签到成功！已累计连签 17 天');
}

function openPlanSheet() {
  openSheet(`
    <div class="sheet-title">2026 专送骑士收入方案</div>
    <div class="kv-row"><span class="k">所属站点</span><span class="v">${state.rider.station}</span></div>
    <div class="kv-row"><span class="k">阶梯单价（0-500单）</span><span class="v">5.50 元/单</span></div>
    <div class="kv-row"><span class="k">阶梯单价（501-1000单）</span><span class="v">6.20 元/单</span></div>
    <div class="kv-row"><span class="k">阶梯单价（1000单以上）</span><span class="v">6.80 元/单</span></div>
    <div class="kv-row"><span class="k">大额/远距离/夜宵补贴</span><span class="v">1.00 ~ 5.00 元/单</span></div>
    <div class="kv-row"><span class="k">全勤冲单奖</span><span class="v">最高 600 元/月</span></div>
    <button class="order-btn" style="margin-top:16px;" onclick="closeSheet()">我知道了</button>
  `);
}

function openRankSheet() {
  openSheet(`
    <div class="sheet-title">${state.rider.tier} · 段位权益</div>
    <div class="kv-row"><span class="k">当前段位</span><span class="v" style="color:#b8863b;">${state.rider.tier}</span></div>
    <div class="kv-row"><span class="k">服务分</span><span class="v">99.2 分（优秀）</span></div>
    <div class="kv-row"><span class="k">安全分</span><span class="v">100 分（满分）</span></div>
    <div class="kv-row"><span class="k">专属权益</span><span class="v">免责卡 3 张/月 · 优先派单</span></div>
    <button class="order-btn" style="margin-top:16px;" onclick="closeSheet()">关闭</button>
  `);
}

function populateSettings() {
  const r = state.rider;
  const hs = state.hallSettings || { showNew: true, showPick: true, showDeliver: true };
  const swNew = document.getElementById('ed-show-new');
  const swPick = document.getElementById('ed-show-pick');
  const swDel = document.getElementById('ed-show-deliver');
  if (swNew) swNew.checked = hs.showNew !== false;
  if (swPick) swPick.checked = hs.showPick !== false;
  if (swDel) swDel.checked = hs.showDeliver !== false;
  const ss = state.scheduleSettings || { todayDay: 9, todayStatus: 'none', okUntilMmdd: 1207, missDays: '' };
  const schTodayEl = document.getElementById('ed-sch-today');
  const schStatusEl = document.getElementById('ed-sch-today-status');
  const schUntilEl = document.getElementById('ed-sch-ok-until');
  const schMissEl = document.getElementById('ed-sch-miss-days');
  if (schTodayEl) schTodayEl.value = ss.todayDay || 9;
  if (schStatusEl) schStatusEl.value = ss.todayStatus || 'none';
  if (schUntilEl) schUntilEl.value = String(ss.okUntilMmdd || 1207);
  if (schMissEl) schMissEl.value = ss.missDays || '';
  document.getElementById('ed-name').value = r.name;
  document.getElementById('ed-station').value = r.station;
  document.getElementById('ed-rank').value = r.rank;
  document.getElementById('ed-level').value = r.level;
  document.getElementById('ed-tier').value = r.tier;
  document.getElementById('ed-orders').value = r.todayOrders;
  document.getElementById('ed-balance').value = r.balance;
  document.getElementById('ed-score').value = r.dispatchScore;
  const billsWrap = document.getElementById('ed-bills-list');
  if (billsWrap) {
    billsWrap.innerHTML = state.bills
      .map(
        (b, i) => `
        <div class="form-row">
          <label>${b.month}月应发(元)</label>
          <input id="ed-bill-gross-${i}" type="text" value="${b.gross}">
        </div>
      `
      )
      .join('');
  }
}

function saveSettings() {
  const r = state.rider;
  const swNew = document.getElementById('ed-show-new');
  const swPick = document.getElementById('ed-show-pick');
  const swDel = document.getElementById('ed-show-deliver');
  state.hallSettings = {
    showNew: swNew ? swNew.checked : true,
    showPick: swPick ? swPick.checked : true,
    showDeliver: swDel ? swDel.checked : true
  };
  const schTodayEl = document.getElementById('ed-sch-today');
  const schStatusEl = document.getElementById('ed-sch-today-status');
  const schUntilEl = document.getElementById('ed-sch-ok-until');
  const schMissEl = document.getElementById('ed-sch-miss-days');
  const nextToday = Math.min(31, Math.max(1, parseInt(schTodayEl ? schTodayEl.value : '9', 10) || 9));
  state.scheduleSettings = {
    todayDay: nextToday,
    todayStatus: schStatusEl ? schStatusEl.value : 'none',
    okUntilMmdd: parseInt(schUntilEl ? schUntilEl.value : '1207', 10) || 1207,
    missDays: schMissEl ? schMissEl.value.trim() : ''
  };
  if (typeof schSelectedDay !== 'undefined') {
    schSelectedDay = nextToday;
  }
  r.name = document.getElementById('ed-name').value.trim() || r.name;
  r.station = document.getElementById('ed-station').value.trim() || r.station;
  r.rank = document.getElementById('ed-rank').value.trim() || r.rank;
  r.level = document.getElementById('ed-level').value.trim() || r.level;
  r.tier = document.getElementById('ed-tier').value.trim() || r.tier;
  r.todayOrders = Number(document.getElementById('ed-orders').value) || 0;
  r.balance = document.getElementById('ed-balance').value.trim() || '0.00';
  r.dispatchScore = Number(document.getElementById('ed-score').value) || 0;
  state.bills.forEach((b, i) => {
    const el = document.getElementById(`ed-bill-gross-${i}`);
    if (el && el.value.trim()) {
      const g = parseFloat(el.value.trim());
      if (!Number.isNaN(g)) {
        b.gross = g.toFixed(2);
        const adv = b.advance ? parseFloat(b.advance) : 0;
        b.net = (g + adv).toFixed(2);
      }
    }
  });
  saveState();
  renderAll();
  showToast('演示数据已更新');
  back();
}

function resetDemoData() {
  state = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveState();
  populateSettings();
  renderAll();
  showToast('已恢复默认截图数据');
}

function openSheet(html) {
  document.getElementById('sheet-panel').innerHTML = html;
  document.getElementById('sheet-mask').classList.add('show');
}

function closeSheet(e) {
  if (e && e.target !== document.getElementById('sheet-mask')) return;
  document.getElementById('sheet-mask').classList.remove('show');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

// 3-page swipeable tool grid indicator sync
function onGridScroll() {
  const pager = document.getElementById('grid-pager');
  const dots = document.querySelectorAll('#grid-dots i');
  if (!pager || !dots.length) return;
  const idx = Math.max(0, Math.min(dots.length - 1, Math.round(pager.scrollLeft / pager.clientWidth)));
  dots.forEach((d, i) => d.classList.toggle('on', i === idx));
}

function jumpGridPage(idx) {
  const pager = document.getElementById('grid-pager');
  if (!pager) return;
  pager.scrollTo({ left: idx * pager.clientWidth, behavior: 'smooth' });
}

// Register Service Worker for PWA offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Draggable & edge-snapping Xiao-E Helper widget
const HELPER_POS_KEY = 'fengniao_helper_pos_v1';

function initDraggableHelper() {
  const el = document.getElementById('helper-float');
  const container = document.getElementById('view-work');
  if (!el || !container) return;

  const MIN_TOP = 54;
  const BOTTOM_PAD = 16;

  function getBounds() {
    const rect = container.getBoundingClientRect();
    const w = el.offsetWidth || 52;
    const h = el.offsetHeight || 46;
    return {
      rect,
      w,
      h,
      maxLeft: Math.max(0, rect.width - w),
      maxTop: Math.max(MIN_TOP, rect.height - h - BOTTOM_PAD)
    };
  }

  function applyPos(side, topPx, animate) {
    const { maxLeft, maxTop } = getBounds();
    const clampedTop = Math.max(MIN_TOP, Math.min(maxTop, topPx));
    if (!animate) el.style.transition = 'none';
    el.style.right = 'auto';
    el.style.left = (side === 'left' ? 0 : maxLeft) + 'px';
    el.style.top = clampedTop + 'px';
    el.classList.toggle('dock-left', side === 'left');
    el.classList.toggle('dock-right', side !== 'left');
    if (!animate) {
      el.offsetHeight; // force reflow
      el.style.transition = '';
    }
  }

  function restorePos() {
    const { rect } = getBounds();
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(HELPER_POS_KEY) || 'null');
    } catch (_) {}
    if (saved && typeof saved.topRatio === 'number') {
      applyPos(saved.side === 'left' ? 'left' : 'right', saved.topRatio * rect.height, false);
    } else {
      // Default docked on right edge aligned over the bottom-right grid item
      applyPos('right', Math.round(rect.height * 0.812), false);
    }
  }

  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;
  let curLeft = 0;
  let curTop = 0;
  let moved = false;

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const { rect } = getBounds();
    const elRect = el.getBoundingClientRect();
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = elRect.left - rect.left;
    origTop = elRect.top - rect.top;
    curLeft = origLeft;
    curTop = origTop;
    moved = false;
    el.style.right = 'auto';
    el.style.left = origLeft + 'px';
    el.style.top = origTop + 'px';
    if (el.setPointerCapture) {
      try { el.setPointerCapture(pointerId); } catch (_) {}
    }
  });

  el.addEventListener('pointermove', (e) => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!moved && Math.hypot(dx, dy) >= 5) {
      moved = true;
      el.classList.add('dragging');
      el.classList.remove('dock-left', 'dock-right');
    }
    if (!moved) return;
    e.preventDefault();
    const { maxLeft, maxTop } = getBounds();
    curLeft = Math.max(0, Math.min(maxLeft, origLeft + dx));
    curTop = Math.max(MIN_TOP, Math.min(maxTop, origTop + dy));
    el.style.left = curLeft + 'px';
    el.style.top = curTop + 'px';
  });

  function finishDrag(e) {
    if (pointerId === null || e.pointerId !== pointerId) return;
    if (el.releasePointerCapture) {
      try { el.releasePointerCapture(pointerId); } catch (_) {}
    }
    pointerId = null;

    if (!moved) {
      if (typeof openPage === 'function') openPage('service');
      return;
    }

    el.classList.remove('dragging');
    const { rect, w } = getBounds();
    const side = curLeft + w / 2 < rect.width / 2 ? 'left' : 'right';
    applyPos(side, curTop, true);
    try {
      localStorage.setItem(
        HELPER_POS_KEY,
        JSON.stringify({ side, topRatio: Number((curTop / rect.height).toFixed(4)) })
      );
    } catch (_) {}
  }

  el.addEventListener('pointerup', finishDrag);
  el.addEventListener('pointercancel', finishDrag);
  window.addEventListener('resize', restorePos);

  restorePos();
}

// Auto-rotating 2-slide promo banner on Workbench (电动车 <-> 肯德基套餐)
let bannerSlideIdx = 0;
let bannerTimer = null;

function setBannerSlide(idx) {
  bannerSlideIdx = idx % 2;
  const track = document.getElementById('signin-track');
  const dots = document.querySelectorAll('#signin-dots i');
  if (track) track.style.transform = `translateX(${bannerSlideIdx === 0 ? '0%' : '-50%'})`;
  dots.forEach((d, i) => d.classList.toggle('on', i === bannerSlideIdx));
}

function initBannerCarousel() {
  setBannerSlide(0); // 真机默认展示「连签17天」这一屏
  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = setInterval(() => {
    setBannerSlide((bannerSlideIdx + 1) % 2);
  }, 3500);
}

// Init + support ?view=hall(&tab=deliver&sheet=1) / ?view=work / ?view=schedule
renderAll();
initDraggableHelper();
initHallSwipeSheet();
initBannerCarousel();
const params = new URLSearchParams(location.search);
// Screenshot/QA hook: emulate iPhone safe-area insets in desktop Chrome (?sat=47&sab=34)
if (params.get('sat') !== null) {
  document.documentElement.style.setProperty('--safe-top', params.get('sat') + 'px');
}
if (params.get('sab') !== null) {
  document.documentElement.style.setProperty('--safe-bottom', params.get('sab') + 'px');
}
const initView = params.get('view');
const initTab = params.get('tab');
if (initTab && ['new', 'pick', 'deliver'].includes(initTab)) {
  currentHallTab = initTab;
}
if (params.get('online') === '0') {
  isWorking = false;
} else if (params.get('online') === '1') {
  isWorking = true;
}
renderHall();
if (params.get('popover') === '1') {
  toggleStatusPopover();
}
if (params.get('sheet') === '1') {
  const mask = document.getElementById('hv2-sheet-mask');
  const sheet = document.getElementById('hv2-sheet');
  if (mask) mask.classList.add('instant');
  if (sheet) sheet.classList.add('instant');
  openHallTaskSheet();
}
if (initView === 'schedule') {
  window.addEventListener('DOMContentLoaded', () => {
    if (params.get('expanded') === '1' && typeof toggleSchExpand === 'function') {
      schExpanded = true;
    }
    if (typeof openPage === 'function') openPage('schedule');
  });
} else if (initView && document.getElementById('view-' + initView)) {
  navStack =
    initView === 'hall'
      ? ['hall']
      : initView === 'work'
      ? ['hall', 'work']
      : ['hall', 'work', initView];
}
if (params.get('cal') === '1') {
  ordCalOpen = true;
  renderOrders();
}
applyViewState();
