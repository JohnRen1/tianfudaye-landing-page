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
    signedIn: false,
    bellCount: 26,
    medals: 6,
    riderId: '1035540162',
    phone: '132****2211',
    healthStatus: '生效中',
    vehicleStatus: '生效中',
    gearStatus: '生效中'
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
      gross: '11958.75',
      advance: null,
      net: '11958.75',
      status: '待出账',
      statusType: 'pending',
      orders: 1776,
      basePay: '11745.00',
      subsidy: '438.00',
      reward: '106.50',
      deduct: '110.00',
      detail: {
        net: 11958.75,
        basePay: 11745.0,
        orders: 1776,
        longTerm: 100.0,
        runReward: 6.5,
        rwTime: 2.5,
        rwBig: 1.0,
        rwQuality: 0.0,
        rwWeight: 3.0,
        subsidy: 438.0,
        vioCancel: 50.0,
        vioReport: 30.0,
        vioDeliver: 30.0,
        otherDeduct: 220.75
      }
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
  wallet: {
    pending: '0.50',
    coins: 16
  },
  dispatchMeta: {
    rankPct: '前10%',
    todayOnline: '0小时0分',
    slotOrders: 0,
    slotH: 0,
    slotM: 0
  },
  scheduleDayOverrides: {},
  scheduleShiftOverrides: {},
  monthlyStatsOverrides: { this: {}, last: {} },
  rankOverrides: {},
  ordCalOverrides: {},
  incomePlanOverrides: {},
  withdrawMeta: {
    balance: '0.00',
    account: '暂未添加提现账户',
    maxLimit: '10000.00',
    arrivalTip: '提现金额预计 3-5 个工作日内到账'
  },
  watermarkSettings: {
    mode: 'biz',
    format: 'id',
    riderId: '1035540162',
    customText: ''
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
let isWorking = false;  // 默认下线状态（真机首屏）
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
      if (!parsed.wallet) parsed.wallet = { pending: '0.50', coins: 16 };
      if (!parsed.dispatchMeta) parsed.dispatchMeta = { rankPct: '前10%', todayOnline: '0小时0分', slotOrders: 0, slotH: 0, slotM: 0 };
      if (!parsed.scheduleDayOverrides) parsed.scheduleDayOverrides = {};
      if (!parsed.scheduleShiftOverrides) parsed.scheduleShiftOverrides = {};
      if (!parsed.monthlyStatsOverrides) parsed.monthlyStatsOverrides = { this: {}, last: {} };
      if (!parsed.rankOverrides) parsed.rankOverrides = {};
      if (!parsed.ordCalOverrides) parsed.ordCalOverrides = {};
      if (!parsed.incomePlanOverrides) parsed.incomePlanOverrides = {};
      if (!parsed.withdrawMeta) {
        parsed.withdrawMeta = { balance: '0.00', account: '暂未添加提现账户', maxLimit: '10000.00', arrivalTip: '提现金额预计 3-5 个工作日内到账' };
      }
      if (parsed.withdrawMeta.balance === undefined) parsed.withdrawMeta.balance = '0.00';
      if (parsed.rider.bellCount === undefined) parsed.rider.bellCount = 26;
      if (!parsed.rider.riderId) parsed.rider.riderId = '1035540162';
      if (!parsed.rider.phone) parsed.rider.phone = '132****2211';
      if (!parsed.rider.healthStatus) parsed.rider.healthStatus = '生效中';
      if (!parsed.rider.vehicleStatus) parsed.rider.vehicleStatus = '生效中';
      if (!parsed.rider.gearStatus) parsed.rider.gearStatus = '生效中';
      if (!parsed.watermarkSettings) {
        parsed.watermarkSettings = { mode: 'biz', format: 'id', riderId: '1035540162', customText: '' };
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
  'bill-detail': '#ff6a00',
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


function ensureBillDetailRendered() {
  const view = document.getElementById('view-bill-detail');
  const body = document.getElementById('bd-body');
  if (!view || !body) return;
  if (!view.classList.contains('active')) return;
  if (body.innerHTML.trim()) return;
  if (typeof openBillDetail === 'function') openBillDetail(0, true);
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
  const wm = document.getElementById('app-watermark');
  const ws = state.watermarkSettings || { mode: 'biz' };
  const wmVisible = ws.mode === 'all' || (ws.mode !== 'off' && top === 'hall');
  if (wm) wm.style.display = wmVisible ? 'block' : 'none';
  const wmTrace = document.getElementById('app-wm-trace');
  if (wmTrace) wmTrace.style.display = ws.mode !== 'off' && top === 'hall' ? 'block' : 'none';
  if (window.innerWidth < 640) {
    document.documentElement.style.backgroundColor = '#f5f6f8';
    document.body.style.backgroundColor = '#f5f6f8';
  }

  setTimeout(ensureBillDetailRendered, 0);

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
  const ws = state.watermarkSettings || { mode: 'biz', format: 'id', riderId: '1035540162', customText: '' };
  const riderName = (state.rider && state.rider.name) || '李佳琦';
  const riderId = ws.riderId || '1035540162';
  let label = `${riderName} ID${riderId}`;
  if (ws.format === 'knight') {
    label = `${riderName} KnightID${riderId}`;
  } else if (ws.format === 'space') {
    label = `${riderName} ${riderId}`;
  } else if (ws.format === 'custom' && ws.customText) {
    label = ws.customText;
  }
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
  const walPend = document.getElementById('wal-pending');
  if (walPend && state.wallet) walPend.textContent = state.wallet.pending || '0.50';
  const walCoins = document.getElementById('wal-coins');
  if (walCoins && state.wallet) walCoins.textContent = state.wallet.coins ?? 16;
  const bellEl = document.getElementById('hv2-bell-badge');
  if (bellEl) {
    const cnt = Number(r.bellCount ?? 26);
    bellEl.textContent = cnt > 99 ? '99+' : String(cnt);
    bellEl.style.display = cnt > 0 ? 'inline-flex' : 'none';
  }
  renderWithdrawView();
  const walSta = document.getElementById('wal-station');
  if (walSta) walSta.textContent = r.station;
  document.getElementById('inc-year').textContent = state.year;

  renderBills();
  renderHall();
  renderOrders();
}

function renderWithdrawView() {
  const wm = state.withdrawMeta || { balance: '0.00', account: '暂未添加提现账户', maxLimit: '10000.00', arrivalTip: '提现金额预计 3-5 个工作日内到账' };
  const balNum = parseFloat(wm.balance || '0');
  const balStr = Number.isNaN(balNum) ? '0.00' : balNum.toFixed(2);
  const acc = wm.account || '暂未添加提现账户';
  const maxLimit = wm.maxLimit || '10000.00';
  const arrivalTip = wm.arrivalTip || '提现金额预计 3-5 个工作日内到账';
  const elBal = document.getElementById('wd-bal-num');
  if (elBal) elBal.textContent = balStr;
  const elPh = document.getElementById('wd-avail-ph');
  if (elPh) elPh.textContent = `可提现余额 ${balStr} 元`;
  const elAcc = document.getElementById('wd-acc-val');
  if (elAcc) {
    elAcc.innerHTML = `${acc} <i class="wd-arrow">›</i>`;
    elAcc.style.color = acc === '暂未添加提现账户' ? '' : '#1a1a1a';
  }
  const elRule = document.getElementById('wd-rule-tip');
  if (elRule) elRule.textContent = `提现无手续费，提现单次最高 ${maxLimit} 元、不限次数`;
  const elArr = document.getElementById('wd-arrival-tip');
  if (elArr) elArr.textContent = arrivalTip;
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
              <span class="bill-amount" data-lp="bill:${idx}"><span class="bill-num">${b.gross}</span><span class="bill-unit">元</span></span>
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
            <span class="bill-status ${statusCls}" data-lp="bill-status:${idx}"><i class="dot"></i>${b.status}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

let bdAmountHidden = false;
let bdCurrentIdx = 0;

function toggleBdEye() {
  bdAmountHidden = !bdAmountHidden;
  openBillDetail(bdCurrentIdx, true);
}

function onBdSummaryScroll() {
  const pager = document.getElementById('bd-sum-pager');
  const dots = document.querySelectorAll('#bd-sum-dots .bd-dot');
  if (!pager || !dots.length) return;
  const page = pager.scrollLeft > pager.clientWidth * 0.4 ? 1 : 0;
  dots.forEach((d, i) => d.classList.toggle('active', i === page));
}

function setBdSummaryPage(page) {
  const pager = document.getElementById('bd-sum-pager');
  if (!pager) return;
  pager.scrollTo({ left: page * pager.clientWidth, behavior: 'smooth' });
}

function fmtBdVal(val, forceNeg) {
  if (bdAmountHidden) return '****';
  const num = Number(val) || 0;
  if (forceNeg && num > 0) return `-${num.toFixed(2)}`;
  return num.toFixed(2);
}

function parseCutoffDate(rangeStr, month) {
  const parts = String(rangeStr || '').split(/[-–]/);
  const end = (parts[1] || '').trim();
  const m = end.match(/^(\d{1,2})\.(\d{1,2})$/);
  if (m) return `${parseInt(m[1], 10)}月${parseInt(m[2], 10)}日`;
  return `${month}月30日`;
}


// 仪表盘弧线几何：按真机截图拟合（中心 215,297.6 半径 128，起止角 190.9°→370.9°）
const BD_GAUGE = { cx: 148, cy: 155, r: 123 };
function bdArcPath(a0, a1) {
  const rad = (d) => (d * Math.PI) / 180;
  const pt = (a) => [BD_GAUGE.cx + BD_GAUGE.r * Math.cos(rad(a)), BD_GAUGE.cy + BD_GAUGE.r * Math.sin(rad(a))];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${BD_GAUGE.r} ${BD_GAUGE.r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

function bdT(b, key, fallback) {
  const texts = b && b.bdTexts;
  if (texts && texts[key] !== undefined) return texts[key];
  return fallback;
}

function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function openBillDetail(idx, keepScroll) {
  const b = state.bills[idx];
  if (!b) return;
  bdCurrentIdx = idx;
  const titleEl = document.getElementById('bd-title');
  if (titleEl) titleEl.textContent = bdT(b, 'navTitle', '账单详情');
  const actionEl = document.getElementById('bd-nav-action');
  if (actionEl) actionEl.textContent = bdT(b, 'navAction', '查看方案');

  const cutoff = parseCutoffDate(b.range, b.month);
  const netVal = Number(b.net) || 0;
  const basePay = Number(b.basePay) || 0;
  const orders = Number(b.orders) || 0;
  const subsidy = Number(b.subsidy) || 0;
  const rewardTotal = Number(b.reward) || 0;
  const deductAbs = Math.abs(Number(b.deduct) || 0);
  const advanceAbs = b.advance ? Math.abs(Number(b.advance) || 0) : 0;

  // 1. 基础配送费阶梯明细
  let baseRowsHtml = '';
  if (orders > 450) {
    const t1Orders = 450;
    const t1Price = 4.0;
    const t1Total = +(t1Orders * t1Price).toFixed(2);
    const t2Orders = orders - t1Orders;
    const t2Total = Math.max(0, +(basePay - t1Total).toFixed(2));
    const t2Price = t2Orders > 0 ? +(t2Total / t2Orders).toFixed(2) : 0;
    baseRowsHtml = `
      <div class="bd-trow bd-trow-4">
        <span class="bd-c1" data-lp="bd-text:baseR1C1">${bdT(b, 'baseR1C1', '1-450单')}</span>
        <span class="bd-c2" data-lp="bd-text:baseR1C2">${bdT(b, 'baseR1C2', t1Orders)}</span>
        <span class="bd-c3" data-lp="bd-text:baseR1C3">${bdT(b, 'baseR1C3', t1Price.toFixed(2))}</span>
        <span class="bd-c4" data-lp="bd-text:baseR1C4">${bdT(b, 'baseR1C4', fmtBdVal(t1Total))}</span>
      </div>
      <div class="bd-trow bd-trow-4">
        <span class="bd-c1" data-lp="bd-text:baseR2C1">${bdT(b, 'baseR2C1', '451单起')}</span>
        <span class="bd-c2" data-lp="bd-text:baseR2C2">${bdT(b, 'baseR2C2', t2Orders)}</span>
        <span class="bd-c3" data-lp="bd-text:baseR2C3">${bdT(b, 'baseR2C3', t2Price.toFixed(2))}</span>
        <span class="bd-c4" data-lp="bd-text:baseR2C4">${bdT(b, 'baseR2C4', fmtBdVal(t2Total))}</span>
      </div>
    `;
  } else {
    const unitPrice = orders > 0 ? +(basePay / orders).toFixed(2) : 0;
    baseRowsHtml = `
      <div class="bd-trow bd-trow-4">
        <span class="bd-c1" data-lp="bd-text:baseR1C1">${bdT(b, 'baseR1C1', '1-450单')}</span>
        <span class="bd-c2" data-lp="bd-text:baseR1C2">${bdT(b, 'baseR1C2', orders)}</span>
        <span class="bd-c3" data-lp="bd-text:baseR1C3">${bdT(b, 'baseR1C3', unitPrice.toFixed(2))}</span>
        <span class="bd-c4" data-lp="bd-text:baseR1C4">${bdT(b, 'baseR1C4', fmtBdVal(basePay))}</span>
      </div>
    `;
  }

  // 2. 长期奖励 & 跑单奖励拆分
  const longTerm = b.longTerm !== undefined ? (Number(b.longTerm) || 0) : (rewardTotal >= 100 ? 100.0 : 0.0);
  const runReward = b.runReward !== undefined ? (Number(b.runReward) || 0) : Math.max(0, +(rewardTotal - longTerm).toFixed(2));
  let rwTime = 0;
  let rwBig = 0;
  const rwQuality = 0;
  let rwWeight = 0;
  if (Math.abs(runReward - 6.5) < 0.001) {
    rwTime = 2.5;
    rwBig = 1.0;
    rwWeight = 3.0;
  } else if (runReward > 0) {
    rwTime = +(runReward * 0.4).toFixed(2);
    rwBig = +(runReward * 0.2).toFixed(2);
    rwWeight = +(runReward - rwTime - rwBig).toFixed(2);
  }

  // 3. 违规扣款 & 其他扣款拆分
  let vioCancel = 0;
  let vioReport = 0;
  let vioDeliver = 0;
  let otherDeduct = 0;
  if (deductAbs > 0) {
    const vioTotal = +(deductAbs * 0.33).toFixed(2);
    vioCancel = +(vioTotal * 0.45).toFixed(2);
    vioReport = +(vioTotal * 0.275).toFixed(2);
    vioDeliver = +(vioTotal - vioCancel - vioReport).toFixed(2);
    otherDeduct = +(deductAbs - vioTotal).toFixed(2);
  }
  const vioSum = b.deductOverride !== undefined ? (Number(b.deductOverride) || 0) : +(vioCancel + vioReport + vioDeliver).toFixed(2);
  const otherDeductSum = b.otherDeduct !== undefined ? (Number(b.otherDeduct) || 0) : +(otherDeduct + advanceAbs).toFixed(2);

  const qIcon = `<span class="bd-q-icon" onclick="event.stopPropagation();showToast('具体计算规则请查看收入方案')">?</span>`;
  const eyeIcon = bdAmountHidden
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86909c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86909c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

  // 环形按各项金额占比：从 190.9° 起顺时针扫过 180°
  const ringItems = [
    { v: Math.max(basePay, 0), color: '#1668ff' },
    { v: Math.max(longTerm, 0), color: '#e84d69' },
    { v: Math.max(runReward, 0), color: '#7b4dff' },
    { v: Math.max(subsidy, 0), color: '#5cc8a1' }
  ];
  const ringTotal = ringItems.reduce((sum, it) => sum + it.v, 0);
  let ringAngle = 170;
  const bdRingParts = ringTotal > 0
    ? ringItems.filter(it => it.v > 0).map(it => {
        const span = 200 * (it.v / ringTotal);
        const d = bdArcPath(ringAngle, ringAngle + Math.max(span, 0.6));
        ringAngle += span;
        return { d, color: it.color };
      })
    : [];
  if (!bdRingParts.length) bdRingParts.push({ d: bdArcPath(170, 170.6), color: '#1668ff' });

  // 弧末端竖向色点
  const endX = BD_GAUGE.cx + BD_GAUGE.r * Math.cos((370 * Math.PI) / 180);
  const endY = BD_GAUGE.cy + BD_GAUGE.r * Math.sin((370 * Math.PI) / 180);
  const tipColors = ['#e84d69', '#7b4dff', '#5cc8a1'];
  const tipVals = [longTerm, runReward, subsidy];
  const bdTipDots = [];
  tipVals.forEach((v, i) => {
    if (v > 0) bdTipDots.push({ x: endX.toFixed(1), y: (endY - 6 + bdTipDots.length * 7).toFixed(1), color: tipColors[i] });
  });

  const scrollEl = document.getElementById('bd-body');
  const prevTop = keepScroll && scrollEl ? scrollEl.scrollTop : 0;

  scrollEl.innerHTML = `
    <div class="bd-hero-bg">
      <div class="bd-summary-card">
        <div class="bd-notice-bar">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.3L2.5 3.6v4.1c0 3.3 2.3 6.1 5.5 7 3.2-.9 5.5-3.7 5.5-7V3.6L8 1.3z" fill="#ef6d24"/>
            <path d="M5.6 8.1l1.6 1.6 3.3-3.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span data-lp="bd-text:cutoff">${bdT(b, 'cutoff', `数据统计截止${cutoff}`)}</span>
        </div>

        <div class="bd-gauge-wrap">
          <svg class="bd-gauge-svg" viewBox="0 0 300 190" aria-hidden="true">
            <!-- 底部灰底轨道 -->
            <path d="${bdArcPath(170, 370)}" fill="none" stroke="#edf0f5" stroke-width="10" stroke-linecap="round"/>
            <!-- 按各项金额占比绘制主弧 -->
            ${bdRingParts.map(part => `<path d="${part.d}" fill="none" stroke="${part.color}" stroke-width="10" stroke-linecap="round"/>`).join('')}
            <!-- 末端竖向堆叠色点（长期奖励 / 跑单奖励 / 其他收入） -->
            ${bdTipDots.map((d, i) => `<circle cx="${d.x}" cy="${d.y}" r="2.6" fill="${d.color}"/>`).join('')}
            <!-- 右下角多色分段 (长期奖励 / 跑单奖励 / 其他收入)：仅在该项 > 0 时绘制 -->
            ${longTerm > 0 ? '<path d="${bdArcPath(355, 358)}" fill="none" stroke="#e84d69" stroke-width="10" stroke-linecap="round"/>' : ''}
            ${runReward > 0 ? '<path d="${bdArcPath(358, 362)}" fill="none" stroke="#7b4dff" stroke-width="10" stroke-linecap="round"/>' : ''}
            ${subsidy > 0 ? '<path d="${bdArcPath(362, 370.9)}" fill="none" stroke="#5cc8a1" stroke-width="10" stroke-linecap="round"/>' : ''}
          </svg>

          <div class="bd-gauge-inner">
            <div class="bd-gauge-label">
              <span data-lp="bd-text:netLabel">${bdT(b, 'netLabel', '实际收入(元)')}</span>
              <button class="bd-eye-btn" onclick="toggleBdEye()" aria-label="显示或隐藏金额">${eyeIcon}</button>
            </div>
            <div class="bd-gauge-amount" data-lp="bd:net">${fmtBdVal(netVal)}</div>
            <div class="bd-formula-pill" data-lp="bd-text:formulaPill">${bdT(b, 'formulaPill', '基础配送费+跑单奖励+长期奖励+其他收入+违约金或赔偿+代扣代付')}</div>
          </div>
        </div>

        <div class="bd-sum-pager" id="bd-sum-pager" onscroll="onBdSummaryScroll()">
          <div class="bd-sum-page">
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#1668ff"></i><span data-lp="bd-text:sumBaseLabel">${bdT(b, 'sumBaseLabel', '基础配送费')}</span></div>
              <div class="bd-sum-v" data-lp="bd:basePay">${fmtBdVal(basePay)}</div>
            </div>
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#e84d69"></i><span data-lp="bd-text:sumLongLabel">${bdT(b, 'sumLongLabel', '长期奖励')}</span></div>
              <div class="bd-sum-v" data-lp="bd:longTerm">${fmtBdVal(longTerm)}</div>
            </div>
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#7b4dff"></i><span data-lp="bd-text:sumRunLabel">${bdT(b, 'sumRunLabel', '跑单奖励')}</span></div>
              <div class="bd-sum-v" data-lp="bd:runReward">${fmtBdVal(runReward)}</div>
            </div>
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#5cc8a1"></i><span data-lp="bd-text:sumSubLabel">${bdT(b, 'sumSubLabel', '其他收入')}</span></div>
              <div class="bd-sum-v" data-lp="bd:subsidy">${fmtBdVal(subsidy)}</div>
            </div>
          </div>
          <div class="bd-sum-page">
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#ff7d00"></i><span data-lp="bd-text:sumVioLabel">${bdT(b, 'sumVioLabel', '违规扣款')}</span></div>
              <div class="bd-sum-v" data-lp="bd:deduct">${vioSum > 0 ? fmtBdVal(vioSum, true) : fmtBdVal(0)}</div>
            </div>
            <div class="bd-sum-item">
              <div class="bd-sum-k"><i class="bd-sq" style="background:#86909c"></i><span data-lp="bd-text:sumOtherDedLabel">${bdT(b, 'sumOtherDedLabel', '其他扣款')}</span></div>
              <div class="bd-sum-v" data-lp="bd:otherDeduct">${otherDeductSum > 0 ? fmtBdVal(otherDeductSum, true) : fmtBdVal(0)}</div>
            </div>
            <div class="bd-sum-item"></div>
            <div class="bd-sum-item"></div>
          </div>
        </div>

        <div class="bd-sum-dots" id="bd-sum-dots">
          <span class="bd-dot active" onclick="setBdSummaryPage(0)"></span>
          <span class="bd-dot" onclick="setBdSummaryPage(1)"></span>
        </div>
      </div>
    </div>

    <div class="bd-cards-wrap">
      <!-- 基础配送费 -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c1Title">${bdT(b, 'c1Title', '基础配送费')}</span>
          <span class="bd-card-sub" onclick="openPage('income-plan')" data-lp="bd-text:c1Sub">${bdT(b, 'c1Sub', '具体规则见收入方案')}</span>
        </div>
        <div class="bd-thead bd-trow-4">
          <span class="bd-c1" data-lp="bd-text:c1H1">${bdT(b, 'c1H1', '类型')}</span>
          <span class="bd-c2" data-lp="bd-text:c1H2">${bdT(b, 'c1H2', '完单量')}</span>
          <span class="bd-c3" data-lp="bd-text:c1H3">${bdT(b, 'c1H3', '单价')}</span>
          <span class="bd-c4" data-lp="bd-text:c1H4">${bdT(b, 'c1H4', '小计')}</span>
        </div>
        ${baseRowsHtml}
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c1TotalLabel">${bdT(b, 'c1TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:basePay">${fmtBdVal(basePay)}</span>
        </div>
      </div>

      <!-- 跑单奖励 -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c2Title">${bdT(b, 'c2Title', '跑单奖励')}</span>
        </div>
        <div class="bd-thead bd-trow-2">
          <span data-lp="bd-text:c2H1">${bdT(b, 'c2H1', '类型')}</span>
          <span data-lp="bd-text:c2H2">${bdT(b, 'c2H2', '小计')}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:rwTimeLabel">${bdT(b, 'rwTimeLabel', '时段奖励')}</span>
          <span class="bd-val" data-lp="bd-text:rwTimeVal">${bdT(b, 'rwTimeVal', fmtBdVal(rwTime))}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:rwBigLabel">${bdT(b, 'rwBigLabel', '大额单补贴')}</span>
          <span class="bd-val" data-lp="bd-text:rwBigVal">${bdT(b, 'rwBigVal', fmtBdVal(rwBig))}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span class="bd-label-q"><span data-lp="bd-text:rwQualLabel">${bdT(b, 'rwQualLabel', '服务质量优异奖')}</span>${qIcon}</span>
          <span class="bd-val" data-lp="bd-text:rwQualVal">${bdT(b, 'rwQualVal', fmtBdVal(rwQuality))}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:rwWeightLabel">${bdT(b, 'rwWeightLabel', '重量奖励')}</span>
          <span class="bd-val" data-lp="bd-text:rwWeightVal">${bdT(b, 'rwWeightVal', fmtBdVal(rwWeight))}</span>
        </div>
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c2TotalLabel">${bdT(b, 'c2TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:runReward">${fmtBdVal(runReward)}</span>
        </div>
      </div>

      <!-- 长期奖励（按服务天数分档） -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c3Title">${bdT(b, 'c3Title', '长期奖励')}</span>
        </div>
        <div class="bd-thead bd-trow-4">
          <span class="bd-c1" data-lp="bd-text:c3H1">${bdT(b, 'c3H1', '类型')}</span>
          <span class="bd-c2" data-lp="bd-text:c3H2">${bdT(b, 'c3H2', '完单量')}</span>
          <span class="bd-c3" data-lp="bd-text:c3H3">${bdT(b, 'c3H3', '单价')}</span>
          <span class="bd-c4" data-lp="bd-text:c3H4">${bdT(b, 'c3H4', '小计')}</span>
        </div>
        ${[
          ['第0-179天', 0, 0],
          ['第180-359天', 0, 0],
          ['第360-539天', 0, 0],
          ['第540-719天', 0, 0],
          ['第720天起', 0, 0]
        ].map(([name, cnt, sub], ltIdx) => `
        <div class="bd-trow bd-trow-4">
          <span class="bd-c1" data-lp="bd-text:ltR${ltIdx}C1">${bdT(b, `ltR${ltIdx}C1`, name)}</span>
          <span class="bd-c2" data-lp="bd-text:ltR${ltIdx}C2">${bdT(b, `ltR${ltIdx}C2`, cnt ? cnt : '-')}</span>
          <span class="bd-c3" data-lp="bd-text:ltR${ltIdx}C3">${bdT(b, `ltR${ltIdx}C3`, (sub ? (sub / (cnt || 1)) : 0).toFixed(2))}</span>
          <span class="bd-c4" data-lp="bd-text:ltR${ltIdx}C4">${bdT(b, `ltR${ltIdx}C4`, fmtBdVal(sub))}</span>
        </div>`).join('')}
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c3TotalLabel">${bdT(b, 'c3TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:longTerm">${fmtBdVal(longTerm)}</span>
        </div>
      </div>

      <!-- 其他收入 -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c4Title">${bdT(b, 'c4Title', '其他收入')}</span>
        </div>
        <div class="bd-thead bd-trow-2">
          <span data-lp="bd-text:c4H1">${bdT(b, 'c4H1', '类型')}</span>
          <span data-lp="bd-text:c4H2">${bdT(b, 'c4H2', '小计')}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span class="bd-label-q"><span data-lp="bd-text:subR1Label">${bdT(b, 'subR1Label', '拼团·一口价')}</span>${qIcon}</span>
          <span class="bd-val" data-lp="bd-text:subR1Val">${bdT(b, 'subR1Val', fmtBdVal(subsidy))}</span>
        </div>
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c4TotalLabel">${bdT(b, 'c4TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:subsidy">${fmtBdVal(subsidy)}</span>
        </div>
      </div>

      <!-- 违规扣款 -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c5Title">${bdT(b, 'c5Title', '违规扣款')}</span>
        </div>
        <div class="bd-thead bd-trow-2">
          <span data-lp="bd-text:c5H1">${bdT(b, 'c5H1', '扣款项目')}</span>
          <span data-lp="bd-text:c5H2">${bdT(b, 'c5H2', '小计')}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:vioCancelLabel">${bdT(b, 'vioCancelLabel', '配送原因取消')}</span>
          <span class="bd-val" data-lp="bd-text:vioCancelVal">${bdT(b, 'vioCancelVal', vioCancel > 0 ? fmtBdVal(vioCancel, true) : fmtBdVal(0))}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:vioReportLabel">${bdT(b, 'vioReportLabel', '虚假报备')}</span>
          <span class="bd-val" data-lp="bd-text:vioReportVal">${bdT(b, 'vioReportVal', vioReport > 0 ? fmtBdVal(vioReport, true) : fmtBdVal(0))}</span>
        </div>
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:vioDeliverLabel">${bdT(b, 'vioDeliverLabel', '违规送达')}</span>
          <span class="bd-val" data-lp="bd-text:vioDeliverVal">${bdT(b, 'vioDeliverVal', vioDeliver > 0 ? fmtBdVal(vioDeliver, true) : fmtBdVal(0))}</span>
        </div>
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c5TotalLabel">${bdT(b, 'c5TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:deduct">${vioSum > 0 ? fmtBdVal(vioSum, true) : fmtBdVal(0)}</span>
        </div>
      </div>

      <!-- 其他扣款 -->
      <div class="bd-card">
        <div class="bd-card-head">
          <span class="bd-card-title" data-lp="bd-text:c6Title">${bdT(b, 'c6Title', '其他扣款')}</span>
        </div>
        <div class="bd-thead bd-trow-2">
          <span data-lp="bd-text:c6H1">${bdT(b, 'c6H1', '扣款项目')}</span>
          <span data-lp="bd-text:c6H2">${bdT(b, 'c6H2', '小计')}</span>
        </div>
        ${advanceAbs > 0 ? `
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:advLabel">${bdT(b, 'advLabel', '预支薪资扣除')}</span>
          <span class="bd-val" data-lp="bd-text:advVal">${bdT(b, 'advVal', fmtBdVal(advanceAbs, true))}</span>
        </div>` : ''}
        <div class="bd-trow bd-trow-2">
          <span data-lp="bd-text:otherDedLabel">${bdT(b, 'otherDedLabel', '其他减项')}</span>
          <span class="bd-val" data-lp="bd-text:otherDedVal">${bdT(b, 'otherDedVal', otherDeduct > 0 ? fmtBdVal(otherDeduct, true) : fmtBdVal(0))}</span>
        </div>
        <div class="bd-total-row">
          <span class="bd-total-k" data-lp="bd-text:c6TotalLabel">${bdT(b, 'c6TotalLabel', '合计')}</span>
          <span class="bd-total-v" data-lp="bd:otherDeduct">${otherDeductSum > 0 ? fmtBdVal(otherDeductSum, true) : fmtBdVal(0)}</span>
        </div>
      </div>
    </div>
  `;

  if (keepScroll) {
    scrollEl.scrollTop = prevTop;
  } else {
    scrollEl.scrollTop = 0;
    go('bill-detail');
  }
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

function getOrdDayData(item) {
  const ov = (state.ordCalOverrides && state.ordCalOverrides[item.key]) || {};
  const done = ov.done !== undefined ? Number(ov.done) : item.isToday ? Number(state.rider.todayOrders || 0) : item.done;
  const cancel = ov.cancel !== undefined ? Number(ov.cancel) : 0;
  const sub = ov.sub !== undefined ? String(ov.sub) : item.sub || '';
  return { done, cancel, sub };
}

function renderOrders() {
  const body = document.getElementById('orders-body');
  if (!body) return;
  const curDay = ORD_CAL_DAYS.find((x) => x && x.key === ordSelectedKey) || ORD_CAL_DAYS[ORD_CAL_DAYS.length - 1];
  const curData = getOrdDayData(curDay);
  const titleEl = document.getElementById('ord-nav-title');
  const caretEl = document.getElementById('ord-caret');
  if (titleEl) titleEl.textContent = curDay.isToday ? '今日订单' : curDay.label + '订单';
  if (caretEl) caretEl.textContent = ordCalOpen ? '▴' : '▾';

  const doneCnt = curData.done;
  const cancelCnt = curData.cancel;
  const transCnt = curData.sub ? Number(curData.sub) : 0;

  const calCells = ORD_CAL_DAYS.map((item) => {
    if (!item) return '<div class="ord-cal-cell empty"></div>';
    const isOn = item.key === ordSelectedKey;
    const dData = getOrdDayData(item);
    if (item.isToday) {
      return `
        <div class="ord-cal-cell${isOn ? ' on' : ''}" onclick="selectOrdersDate('${item.key}')" data-lp="ord-cal:${item.key}">
          <div class="ord-cal-today">今</div>
        </div>
      `;
    }
    return `
      <div class="ord-cal-cell${isOn ? ' on' : ''}" onclick="selectOrdersDate('${item.key}')" data-lp="ord-cal:${item.key}">
        <div class="ord-cal-d">${item.d}</div>
        <div class="ord-cal-stat"><b>${dData.done}</b>${dData.sub && Number(dData.sub) > 0 ? `<i>|</i><span>${dData.sub}</span>` : ''}</div>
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
      <div class="ord-tab${ordActiveTab === 0 ? ' on' : ''}" onclick="switchOrdersTab(0)" data-lp="ord-cal:${curDay.key}">完成单 (${doneCnt})${ordActiveTab === 0 ? '<i></i>' : ''}</div>
      <div class="ord-tab${ordActiveTab === 1 ? ' on' : ''}" onclick="switchOrdersTab(1)" data-lp="ord-cal:${curDay.key}">取消单 (${cancelCnt})${ordActiveTab === 1 ? '<i></i>' : ''}</div>
      <div class="ord-tab${ordActiveTab === 2 ? ' on' : ''}" onclick="switchOrdersTab(2)" data-lp="ord-cal:${curDay.key}">转单 (${transCnt})${ordActiveTab === 2 ? '<i></i>' : ''}</div>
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
  const bellIn = document.getElementById('ed-bell-count');
  if (bellIn) bellIn.value = r.bellCount ?? 26;
  const ss = state.scheduleSettings || { todayDay: 9, todayStatus: 'none', okUntilMmdd: 1207, missDays: '' };
  const schTodayEl = document.getElementById('ed-sch-today');
  const schStatusEl = document.getElementById('ed-sch-today-status');
  const schUntilEl = document.getElementById('ed-sch-ok-until');
  const schMissEl = document.getElementById('ed-sch-miss-days');
  if (schTodayEl) schTodayEl.value = ss.todayDay || 9;
  if (schStatusEl) schStatusEl.value = ss.todayStatus || 'none';
  if (schUntilEl) schUntilEl.value = String(ss.okUntilMmdd || 1207);
  if (schMissEl) schMissEl.value = ss.missDays || '';
  const ws = state.watermarkSettings || { mode: 'biz', format: 'id', riderId: '1035540162', customText: '' };
  const wmModeEl = document.getElementById('ed-wm-mode');
  const wmFmtEl = document.getElementById('ed-wm-format');
  const wmIdEl = document.getElementById('ed-wm-id');
  const wmCustEl = document.getElementById('ed-wm-custom');
  if (wmModeEl) wmModeEl.value = ws.mode || 'biz';
  if (wmFmtEl) wmFmtEl.value = ws.format || 'id';
  if (wmIdEl) wmIdEl.value = ws.riderId || '1035540162';
  if (wmCustEl) wmCustEl.value = ws.customText || '';
  document.getElementById('ed-name').value = r.name;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('ed-rider-id', r.riderId || '1035540162');
  setVal('ed-phone', r.phone || '132****2211');
  setVal('ed-health', r.healthStatus || '生效中');
  setVal('ed-vehicle', r.vehicleStatus || '生效中');
  setVal('ed-gear', r.gearStatus || '生效中');
  document.getElementById('ed-station').value = r.station;
  document.getElementById('ed-rank').value = r.rank;
  document.getElementById('ed-level').value = r.level;
  document.getElementById('ed-tier').value = r.tier;
  const edWeather = document.getElementById('ed-weather');
  if (edWeather) edWeather.value = r.weather || '阴·-4°';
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
  const bellIn = document.getElementById('ed-bell-count');
  if (bellIn) r.bellCount = Math.max(0, parseInt(bellIn.value, 10) || 0);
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
  const wmModeEl = document.getElementById('ed-wm-mode');
  const wmFmtEl = document.getElementById('ed-wm-format');
  const wmIdEl = document.getElementById('ed-wm-id');
  const wmCustEl = document.getElementById('ed-wm-custom');
  state.watermarkSettings = {
    mode: wmModeEl ? wmModeEl.value : 'biz',
    format: wmFmtEl ? wmFmtEl.value : 'id',
    riderId: (wmIdEl ? wmIdEl.value.trim() : '') || '1035540162',
    customText: wmCustEl ? wmCustEl.value.trim() : ''
  };
  r.name = document.getElementById('ed-name').value.trim() || r.name;
  const getVal = (id) => (document.getElementById(id)?.value || '').trim();
  if (getVal('ed-rider-id')) r.riderId = getVal('ed-rider-id');
  if (getVal('ed-phone')) r.phone = getVal('ed-phone');
  if (getVal('ed-health')) r.healthStatus = getVal('ed-health');
  if (getVal('ed-vehicle')) r.vehicleStatus = getVal('ed-vehicle');
  if (getVal('ed-gear')) r.gearStatus = getVal('ed-gear');
  r.station = document.getElementById('ed-station').value.trim() || r.station;
  r.rank = document.getElementById('ed-rank').value.trim() || r.rank;
  r.level = document.getElementById('ed-level').value.trim() || r.level;
  r.tier = document.getElementById('ed-tier').value.trim() || r.tier;
  const edWeather = document.getElementById('ed-weather');
  if (edWeather && edWeather.value.trim()) r.weather = edWeather.value.trim();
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

// =========================================================
// 全站长按即时修改引擎 (Long-Press Inline Editor)
// =========================================================
let lpEditTarget = null;

function refreshCurrentSubPage() {
  if (typeof currentSubPage !== 'undefined' && currentSubPage && navStack[navStack.length - 1] === 'page') {
    const bodyEl = document.getElementById('pg-body');
    if (!bodyEl) return;
    if (currentSubPage === 'schedule' && typeof renderScheduleHtml === 'function') {
      bodyEl.innerHTML = renderScheduleHtml();
    } else if (currentSubPage === 'monthly-stats' && typeof renderMonthlyStatsHtml === 'function') {
      bodyEl.innerHTML = renderMonthlyStatsHtml();
    } else if (currentSubPage === 'dispatch' && typeof renderDispatchHtml === 'function') {
      bodyEl.innerHTML = renderDispatchHtml(state.rider);
    } else if (currentSubPage === 'station-rank' && typeof renderStationRankHtml === 'function') {
      bodyEl.innerHTML = renderStationRankHtml(state.rider);
    } else if (currentSubPage === 'income-plan' && typeof renderIncomePlanHtml === 'function') {
      bodyEl.innerHTML = renderIncomePlanHtml(state.rider);
    } else if (currentSubPage === 'withdraw' && typeof renderWithdrawHtml === 'function') {
      bodyEl.innerHTML = renderWithdrawHtml(state.rider);
    } else if (currentSubPage === 'profile') {
      openPage('profile', true);
    }
  }
}

function handleScheduleDayLongPress(dateKey) {
  if (!state.scheduleDayOverrides) state.scheduleDayOverrides = {};
  const parts = dateKey.split('-').map(Number);
  const cur = typeof getSchDayStatus === 'function' ? getSchDayStatus(parts[0], parts[1], parts[2]) : 'none';
  const next = cur === 'ok' ? 'miss' : cur === 'miss' ? 'none' : 'ok';
  state.scheduleDayOverrides[dateKey] = next;
  saveState();
  refreshCurrentSubPage();
  const label = next === 'ok' ? '已达标 ✓' : next === 'miss' ? '未达标 ✗' : '已清除标记';
  showToast(`${parts[1]}月${parts[2]}日：${label}`);
}

const MS_FIELD_LABELS = {
  done: '已完成单量', timeout: '超时单量', fraud: '欺诈单量', severeTimeout: '严重超时单量',
  cancel: '异常取消单量', vArrive: '违规到店单量', vPick: '违规取货单量', vDeliver: '违规送达单量',
  fLoc: '用户定位不准', fSlow: '出餐慢', fNoAns: '联系不上用户', fAddr: '用户修改地址',
  onTime: '配送准时率(%)', avgMin: '平均配送时长(分钟)'
};

const RIDER_FIELD_LABELS = {
  name: '骑手姓名', rank: '站点排名(如 No.34)', medals: '已点亮荣誉勋章(枚)', level: '骑士等级',
  weather: '实时天气(如 阴·-4°)', todayOrders: '今日完成单量',
  balance: '钱包余额(元)', dispatchScore: '派单分',
  riderId: '骑士ID', phone: '手机号',
  healthStatus: '健康证状态', vehicleStatus: '交通工具状态', gearStatus: '我的装备状态'
};


function saveBdField(field) {
  const el = document.getElementById('bd-in-1');
  if (!el) return;
  const raw = el.value.trim();
  const b = state.bills && state.bills[bdCurrentIdx];
  if (!b) return;
  if (field === 'orders') b.orders = Number(raw) || 0;
  else if (field === 'deduct') {
    b.deduct = raw;
    b.deductOverride = raw;
  } else b[field] = raw;
  if (field === 'net') b.gross = raw;
  saveState();
  renderAll();
  closeSheet();
  openBillDetail(bdCurrentIdx, true);
  showToast('已保存并重新计算');
}

function openLpEditSheet(spec, targetEl) {
  const parts = spec.split(':');
  const kind = parts[0];

  if (kind === 'sch-day') {
    handleScheduleDayLongPress(parts[1]);
    return;
  }

  lpEditTarget = spec;
  if (kind === 'sch-shift' && (parts[3] === 'time' || parts[3] === 'carry')) {
    const [, dateKey, sIdx, sub] = parts;
    const ov = (state.scheduleShiftOverrides && state.scheduleShiftOverrides[`${dateKey}:${sIdx}`]) || {};
    const tpl = (typeof SCH_SHIFTS_TEMPLATE !== 'undefined' && SCH_SHIFTS_TEMPLATE[Number(sIdx)]) || {};
    const curStatus = typeof getSchDayStatus === 'function' ? getSchDayStatus(...dateKey.split('-').map(Number)) : 'none';
    const isOk = curStatus === 'ok';
    const curH = sub === 'time'
      ? (ov.h !== undefined ? ov.h : isOk ? tpl.okH : 0)
      : (ov.ch !== undefined ? ov.ch : isOk ? tpl.okCarryH : 0);
    const curM = sub === 'time'
      ? (ov.m !== undefined ? ov.m : isOk ? tpl.okM : 0)
      : (ov.cm !== undefined ? ov.cm : isOk ? tpl.okCarryM : 0);
    const title = `${tpl.name || ''} · ${sub === 'time' ? '时段有效在线时长' : '背单时长'}`;
    openSheet(`
      <div class="sheet-title">修改 ${title}</div>
      <div class="form-row"><label>小时</label><input id="lp-in-1" type="number" min="0" value="${curH}"></div>
      <div class="form-row"><label>分钟</label><input id="lp-in-2" type="number" min="0" max="59" value="${curM}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    return;
  }

  if (kind === 'bd') {
    const field = parts[1];
    const b = (state.bills && state.bills[bdCurrentIdx]) || {};
    const labels = { net: '实际收入', basePay: '基础配送费', longTerm: '长期奖励', runReward: '跑单奖励',
      subsidy: '其他收入', deduct: '违规扣款', otherDeduct: '其他扣款', orders: '完单量' };
    let cur = b[field] !== undefined ? b[field] : '';
    if (cur === '' && targetEl) cur = targetEl.textContent.trim();
    openSheet(`
      <div class="sheet-title">修改 ${labels[field] || field}</div>
      <div class="form-row"><label>${labels[field] || field}</label><input id="bd-in-1" type="text" value="${escAttr(cur)}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveBdField('${field}')">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    setTimeout(() => {
      const inp = document.getElementById('bd-in-1');
      if (inp) { inp.focus(); if (inp.select) inp.select(); }
    }, 60);
    return;
  }

  if (kind === 'bd-text') {
    const key = parts.slice(1).join(':');
    const b = (state.bills && state.bills[bdCurrentIdx]) || {};
    const cur = (b.bdTexts && b.bdTexts[key] !== undefined)
      ? b.bdTexts[key]
      : (targetEl ? targetEl.textContent.trim() : '');
    openSheet(`
      <div class="sheet-title">修改文字内容</div>
      <div class="form-row"><label>内容</label><input id="lp-in-1" type="text" value="${escAttr(cur)}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    setTimeout(() => {
      const inp = document.getElementById('lp-in-1');
      if (inp) { inp.focus(); if (inp.select) inp.select(); }
    }, 60);
    return;
  }

  if (kind === 'income-plan') {
    const idx = Number(parts[1]);
    const base = (typeof INCOME_PLANS !== 'undefined' && INCOME_PLANS[idx]) || {};
    const ov = (state.incomePlanOverrides && state.incomePlanOverrides[idx]) || {};
    const active = ov.active !== undefined ? ov.active : base.active;
    const confirm = ov.confirm !== undefined ? ov.confirm : base.confirm || '';
    const period = ov.period !== undefined ? ov.period : base.period || '';
    openSheet(`
      <div class="sheet-title">修改 ${base.title || '收入方案'}</div>
      <div class="form-row"><label>方案状态</label>
        <select id="lp-in-1">
          <option value="1" ${active ? 'selected' : ''}>生效中</option>
          <option value="0" ${!active ? 'selected' : ''}>已失效</option>
        </select>
      </div>
      <div class="form-row"><label>确认时间</label><input id="lp-in-2" type="text" value="${confirm}"></div>
      <div class="form-row"><label>生效周期</label><input id="lp-in-3" type="text" value="${period}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    return;
  }

  if (kind === 'ord-cal') {
    const key = parts[1];
    const item = (typeof ORD_CAL_DAYS !== 'undefined' && ORD_CAL_DAYS.find((x) => x && x.key === key)) || { key, label: key, done: 0, sub: '' };
    const dData = getOrdDayData(item);
    openSheet(`
      <div class="sheet-title">修改 ${item.label || key} 订单数</div>
      <div class="form-row"><label>完成单量</label><input id="lp-in-1" type="number" min="0" value="${dData.done}"></div>
      <div class="form-row"><label>取消单量</label><input id="lp-in-2" type="number" min="0" value="${dData.cancel}"></div>
      <div class="form-row"><label>转单量</label><input id="lp-in-3" type="number" min="0" value="${dData.sub || 0}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    return;
  }

  if (kind === 'dispatch' && parts[1] === 'slotOnline') {
    const dm = state.dispatchMeta || { slotH: 0, slotM: 0 };
    openSheet(`
      <div class="sheet-title">修改 时段上线时长</div>
      <div class="form-row"><label>小时</label><input id="lp-in-1" type="number" min="0" value="${dm.slotH || 0}"></div>
      <div class="form-row"><label>分钟</label><input id="lp-in-2" type="number" min="0" max="59" value="${dm.slotM || 0}"></div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    return;
  }

  if (kind === 'bill-status') {
    const idx = Number(parts[1]);
    const b = state.bills && state.bills[idx];
    if (!b) return;
    openSheet(`
      <div class="sheet-title">修改 ${b.month}月账单状态</div>
      <div class="form-row"><label>账单状态</label>
        <select id="lp-in-1">
          <option value="ongoing" ${b.statusType === 'ongoing' ? 'selected' : ''}>进行中</option>
          <option value="pending" ${b.statusType === 'pending' ? 'selected' : ''}>待出账</option>
          <option value="paid" ${b.statusType === 'paid' ? 'selected' : ''}>已出账，已打款</option>
        </select>
      </div>
      <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
      <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
    `);
    return;
  }

  let title = '修改数值';
  let val = '';
  let inputType = 'text';

  if (kind === 'rider') {
    const k = parts[1];
    title = RIDER_FIELD_LABELS[k] || k;
    val = state.rider[k] ?? (k === 'medals' ? 6 : '');
    if (k === 'todayOrders' || k === 'dispatchScore' || k === 'medals') inputType = 'number';
  } else if (kind === 'wallet') {
    const k = parts[1];
    title = k === 'pending' ? '即将到账金额(元)' : '金币数量';
    val = (state.wallet && state.wallet[k]) ?? (k === 'pending' ? '0.50' : 16);
    if (k === 'coins') inputType = 'number';
  } else if (kind === 'dispatch') {
    const k = parts[1];
    title = k === 'rankPct' ? '派单分排名' : k === 'todayOnline' ? '今日上线时长' : '时段派单(单)';
    val = (state.dispatchMeta && state.dispatchMeta[k]) ?? '';
    if (k === 'slotOrders') inputType = 'number';
  } else if (kind === 'sch-shift' && parts[3] === 'orders') {
    const [, dateKey, sIdx] = parts;
    const ov = (state.scheduleShiftOverrides && state.scheduleShiftOverrides[`${dateKey}:${sIdx}`]) || {};
    const tpl = (typeof SCH_SHIFTS_TEMPLATE !== 'undefined' && SCH_SHIFTS_TEMPLATE[Number(sIdx)]) || {};
    const isOk = (typeof getSchDayStatus === 'function' ? getSchDayStatus(...dateKey.split('-').map(Number)) : 'none') === 'ok';
    title = `${tpl.name || ''} · 时段完成单量`;
    val = ov.o !== undefined ? ov.o : isOk ? tpl.okO : 0;
    inputType = 'number';
  } else if (kind === 'sch-total') {
    const dateKey = parts[1];
    const ov = state.scheduleShiftOverrides && state.scheduleShiftOverrides[`${dateKey}:total`];
    const isOk = (typeof getSchDayStatus === 'function' ? getSchDayStatus(...dateKey.split('-').map(Number)) : 'none') === 'ok';
    title = '当日累计完成单量';
    val = ov !== undefined ? ov : isOk ? 36 : 0;
    inputType = 'number';
  } else if (kind === 'ms') {
    const k = parts[1];
    const period = typeof msPeriod !== 'undefined' ? msPeriod : 'this';
    const ov = (state.monthlyStatsOverrides && state.monthlyStatsOverrides[period]) || {};
    const base = typeof MONTHLY_STATS_DATA !== 'undefined' ? MONTHLY_STATS_DATA[period] : {};
    title = `${period === 'this' ? '本月' : '上月'} · ${MS_FIELD_LABELS[k] || k}`;
    val = ov[k] !== undefined ? ov[k] : base[k] ?? 0;
    if (k !== 'onTime') inputType = 'number';
  } else if (kind === 'rank-row') {
    const [, tab, idx] = parts;
    const rov = state.rankOverrides || {};
    const base = typeof RANK_BOARD_DATA !== 'undefined' && RANK_BOARD_DATA[tab]?.list[Number(idx)];
    title = `${base ? base.name : '骑士'} · 完单数`;
    val = rov[`${tab}:${idx}`] !== undefined ? rov[`${tab}:${idx}`] : base ? base.orders : 0;
    inputType = 'number';
  } else if (kind === 'rank-me') {
    const tab = parts[1];
    const rov = state.rankOverrides || {};
    const base = typeof RANK_BOARD_DATA !== 'undefined' && RANK_BOARD_DATA[tab];
    title = '我的完单数';
    val = rov[`me:${tab}`] !== undefined ? rov[`me:${tab}`] : base ? base.myOrders : 57;
    inputType = 'number';
  } else if (kind === 'rank-best') {
    const rov = state.rankOverrides || {};
    title = '单日最高纪录(单)';
    val = rov.best !== undefined ? rov.best : 103;
    inputType = 'number';
  } else if (kind === 'income-plan') {
    if (!state.incomePlanOverrides) state.incomePlanOverrides = {};
    const idx = Number(parts[1]);
    const v3 = (document.getElementById('lp-in-3')?.value || '').trim();
    state.incomePlanOverrides[idx] = {
      active: v1 === '1',
      confirm: v2 || undefined,
      period: v3 || undefined
    };
  } else if (kind === 'ord-cal') {
    if (!state.ordCalOverrides) state.ordCalOverrides = {};
    const key = parts[1];
    const v3 = (document.getElementById('lp-in-3')?.value || '').trim();
    const doneNum = Math.max(0, parseInt(v1, 10) || 0);
    const cancelNum = Math.max(0, parseInt(v2, 10) || 0);
    const subNum = Math.max(0, parseInt(v3, 10) || 0);
    state.ordCalOverrides[key] = { done: doneNum, cancel: cancelNum, sub: subNum > 0 ? String(subNum) : '' };
    const todayItem = typeof ORD_CAL_DAYS !== 'undefined' && ORD_CAL_DAYS.find((x) => x && x.key === key && x.isToday);
    if (todayItem) state.rider.todayOrders = doneNum;
  } else if (kind === 'bill-status') {
    const b = state.bills[Number(parts[1])];
    if (b) {
      b.statusType = v1 || 'paid';
      b.status = v1 === 'ongoing' ? '进行中' : v1 === 'pending' ? '待出账' : '已出账，已打款';
    }
  } else if (kind === 'bill') {
    const idx = Number(parts[1]);
    const b = state.bills[idx];
    title = `${b ? b.month : ''}月应发薪资(元)`;
    val = b ? b.gross : '0.00';
  } else if (kind === 'bd-text') {
    const key = parts.slice(1).join(':');
    const b = state.bills && state.bills[bdCurrentIdx];
    if (b) {
      if (!b.bdTexts) b.bdTexts = {};
      if (v1 === '') delete b.bdTexts[key];
      else b.bdTexts[key] = v1;
      saveState();
      openBillDetail(bdCurrentIdx, true);
    }
    closeSheet();
    showToast('已更新');
    return;
  } else if (kind === 'withdraw') {
    const k = parts[1];
    const wm = state.withdrawMeta || {};
    title = k === 'balance' ? '账户可提现余额(元)' : k === 'account' ? '提现账户' : k === 'maxLimit' ? '单次最高限额(元)' : '到账时间提示';
    val = wm[k] ?? (k === 'balance' ? '0.00' : k === 'account' ? '暂未添加提现账户' : k === 'maxLimit' ? '10000.00' : '提现金额预计 3-5 个工作日内到账');
  }

  openSheet(`
    <div class="sheet-title">修改 ${title}</div>
    <div class="form-row"><label>${title}</label><input id="lp-in-1" type="${inputType}" value="${val}"></div>
    <button class="order-btn" style="margin-top:14px;" onclick="saveLpEdit()">保存修改</button>
    <button class="order-btn" style="margin-top:8px;background:#f2f3f5;color:#555;" onclick="closeSheet()">取消</button>
  `);
  setTimeout(() => {
    const inp = document.getElementById('lp-in-1');
    if (inp) { inp.focus(); if (inp.select) inp.select(); }
  }, 60);
}

function saveLpEdit() {
  if (!lpEditTarget) return;
  const parts = lpEditTarget.split(':');
  const kind = parts[0];
  const v1 = (document.getElementById('lp-in-1')?.value || '').trim();
  const v2 = (document.getElementById('lp-in-2')?.value || '').trim();

  if (kind === 'rider') {
    const k = parts[1];
    state.rider[k] = (k === 'todayOrders' || k === 'dispatchScore' || k === 'medals') ? (parseInt(v1, 10) || 0) : v1 || state.rider[k];
  } else if (kind === 'wallet') {
    if (!state.wallet) state.wallet = { pending: '0.50', coins: 16 };
    state.wallet[parts[1]] = parts[1] === 'coins' ? (parseInt(v1, 10) || 0) : v1 || '0.00';
  } else if (kind === 'dispatch') {
    if (!state.dispatchMeta) state.dispatchMeta = { rankPct: '前10%', todayOnline: '0小时0分', slotOrders: 0, slotH: 0, slotM: 0 };
    if (parts[1] === 'slotOnline') {
      state.dispatchMeta.slotH = Math.max(0, parseInt(v1, 10) || 0);
      state.dispatchMeta.slotM = Math.min(59, Math.max(0, parseInt(v2, 10) || 0));
    } else if (parts[1] === 'slotOrders') {
      state.dispatchMeta.slotOrders = Math.max(0, parseInt(v1, 10) || 0);
    } else {
      state.dispatchMeta[parts[1]] = v1 || state.dispatchMeta[parts[1]];
    }
  } else if (kind === 'sch-shift') {
    if (!state.scheduleShiftOverrides) state.scheduleShiftOverrides = {};
    const key = `${parts[1]}:${parts[2]}`;
    const cur = state.scheduleShiftOverrides[key] || {};
    if (parts[3] === 'time') {
      cur.h = Math.max(0, parseInt(v1, 10) || 0);
      cur.m = Math.min(59, Math.max(0, parseInt(v2, 10) || 0));
    } else if (parts[3] === 'carry') {
      cur.ch = Math.max(0, parseInt(v1, 10) || 0);
      cur.cm = Math.min(59, Math.max(0, parseInt(v2, 10) || 0));
    } else if (parts[3] === 'orders') {
      cur.o = Math.max(0, parseInt(v1, 10) || 0);
    }
    state.scheduleShiftOverrides[key] = cur;
  } else if (kind === 'sch-total') {
    if (!state.scheduleShiftOverrides) state.scheduleShiftOverrides = {};
    state.scheduleShiftOverrides[`${parts[1]}:total`] = Math.max(0, parseInt(v1, 10) || 0);
  } else if (kind === 'ms') {
    if (!state.monthlyStatsOverrides) state.monthlyStatsOverrides = { this: {}, last: {} };
    const period = typeof msPeriod !== 'undefined' ? msPeriod : 'this';
    if (!state.monthlyStatsOverrides[period]) state.monthlyStatsOverrides[period] = {};
    state.monthlyStatsOverrides[period][parts[1]] = parts[1] === 'onTime' ? (v1 || '99.37') : (parseInt(v1, 10) || 0);
  } else if (kind === 'rank-row') {
    if (!state.rankOverrides) state.rankOverrides = {};
    state.rankOverrides[`${parts[1]}:${parts[2]}`] = Math.max(0, parseInt(v1, 10) || 0);
  } else if (kind === 'rank-me') {
    if (!state.rankOverrides) state.rankOverrides = {};
    state.rankOverrides[`me:${parts[1]}`] = Math.max(0, parseInt(v1, 10) || 0);
  } else if (kind === 'rank-best') {
    if (!state.rankOverrides) state.rankOverrides = {};
    state.rankOverrides.best = Math.max(0, parseInt(v1, 10) || 0);
  } else if (kind === 'income-plan') {
    if (!state.incomePlanOverrides) state.incomePlanOverrides = {};
    const idx = Number(parts[1]);
    const v3 = (document.getElementById('lp-in-3')?.value || '').trim();
    state.incomePlanOverrides[idx] = {
      active: v1 === '1',
      confirm: v2 || undefined,
      period: v3 || undefined
    };
  } else if (kind === 'ord-cal') {
    if (!state.ordCalOverrides) state.ordCalOverrides = {};
    const key = parts[1];
    const v3 = (document.getElementById('lp-in-3')?.value || '').trim();
    const doneNum = Math.max(0, parseInt(v1, 10) || 0);
    const cancelNum = Math.max(0, parseInt(v2, 10) || 0);
    const subNum = Math.max(0, parseInt(v3, 10) || 0);
    state.ordCalOverrides[key] = { done: doneNum, cancel: cancelNum, sub: subNum > 0 ? String(subNum) : '' };
    const todayItem = typeof ORD_CAL_DAYS !== 'undefined' && ORD_CAL_DAYS.find((x) => x && x.key === key && x.isToday);
    if (todayItem) state.rider.todayOrders = doneNum;
  } else if (kind === 'bill-status') {
    const b = state.bills[Number(parts[1])];
    if (b) {
      b.statusType = v1 || 'paid';
      b.status = v1 === 'ongoing' ? '进行中' : v1 === 'pending' ? '待出账' : '已出账，已打款';
    }
  } else if (kind === 'bill') {
    const b = state.bills[Number(parts[1])];
    const g = parseFloat(v1);
    if (b && !Number.isNaN(g)) {
      b.gross = g.toFixed(2);
      const adv = b.advance ? parseFloat(b.advance) : 0;
      b.net = (g + adv).toFixed(2);
    }
  } else if (kind === 'bd-text') {
    const key = parts.slice(1).join(':');
    const b = state.bills && state.bills[bdCurrentIdx];
    if (b) {
      if (!b.bdTexts) b.bdTexts = {};
      if (v1 === '') delete b.bdTexts[key];
      else b.bdTexts[key] = v1;
      saveState();
      openBillDetail(bdCurrentIdx, true);
    }
    closeSheet();
    showToast('已更新');
    return;
  } else if (kind === 'withdraw') {
    if (!state.withdrawMeta) state.withdrawMeta = {};
    if (parts[1] === 'balance') {
      const n = parseFloat(v1);
      state.withdrawMeta.balance = Number.isNaN(n) ? '0.00' : Math.max(0, n).toFixed(2);
    } else {
      state.withdrawMeta[parts[1]] = v1 || state.withdrawMeta[parts[1]];
    }
  }

  saveState();
  renderAll();
  if (navStack[navStack.length - 1] === 'orders') renderOrders();
  refreshCurrentSubPage();
  closeSheet();
  showToast('已更新');
}

function initLongPressEditor() {
  const shell = document.querySelector('.app-shell');
  if (!shell) return;
  let timer = null;
  let startX = 0;
  let startY = 0;
  let suppressClick = false;

  const cancel = () => {
    if (timer) { clearTimeout(timer); timer = null; }
  };

  shell.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('[data-lp]');
    if (!target) return;
    startX = e.clientX;
    startY = e.clientY;
    cancel();
    timer = setTimeout(() => {
      timer = null;
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 380);
      openLpEditSheet(target.dataset.lp, target);
    }, 460);
  });

  shell.addEventListener('pointermove', (e) => {
    if (!timer) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) cancel();
  });
  shell.addEventListener('pointerup', cancel);
  shell.addEventListener('pointercancel', cancel);
  shell.addEventListener('click', (e) => {
    if (suppressClick) {
      suppressClick = false;
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  shell.addEventListener('contextmenu', (e) => {
    if (e.target.closest('[data-lp]')) e.preventDefault();
  });
}

// Init + support ?view=hall(&tab=deliver&sheet=1) / ?view=work / ?view=schedule
renderAll();
initDraggableHelper();
initHallSwipeSheet();
initBannerCarousel();
initLongPressEditor();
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


