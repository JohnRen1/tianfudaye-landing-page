const STORAGE_KEY = 'fengniao_pwa_demo_v2';

const DEFAULT_DATA = {
  rider: {
    name: '李佳琦',
    station: '单元格-吴忠利通站',
    rank: 'No.57',
    level: '14',
    tier: '九星王者',
    weather: '阴·0°',
    todayOrders: 34,
    balance: '9.10',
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
  hallOrders: {
    new: [
      { id: 'FN2026120701', tag: '平台指派 · 准时宝', fee: '6.80', pick: '瑞幸咖啡（吴忠万达广场店）', pickSub: '距你 420m · 取餐号 #48', drop: '利通区朝阳小区 12号楼2单元', dropSub: '全程 1.8km · 要求 25 分钟内送达' },
      { id: 'FN2026120702', tag: '顺路单', fee: '5.50', pick: '蜜雪冰城（开源广场店）', pickSub: '距你 650m · 取餐号 #19', drop: '吴忠市人民医院住院部北门', dropSub: '全程 1.3km · 要求 22 分钟内送达' }
    ],
    pick: [
      { id: 'FN2026120703', tag: '待取货', fee: '7.20', pick: '德克士（利通区中心店）', pickSub: '已出餐 · 请核对顾客取货商品与数量', drop: '明珠花园东区 6号楼', dropSub: '距商家 2.1km · 剩余 18 分钟' }
    ],
    deliver: [
      { id: 'FN2026120704', tag: '配送中', fee: '8.40', pick: '老马家牛肉拉面（利通店）', pickSub: '已取货 · 18:02 取餐', drop: '盛世花园 3期 9号楼1单元', dropSub: '距顾客 860m · 剩余 11 分钟' }
    ]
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
let navStack = ['work'];
let currentHallTab = 'new';
let isWorking = true;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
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
  work: '#2b1c12',
  income: '#ffffff',
  'bill-detail': '#ffffff',
  hall: '#0095ff',
  orders: '#ffffff',
  wallet: '#ffffff',
  settings: '#ffffff',
  page: '#ffffff'
};

const ROOT_TABS = ['hall', 'orders', 'work', 'income'];

function applyViewState() {
  const top = navStack[navStack.length - 1];
  const prev = navStack.length > 1 ? navStack[navStack.length - 2] : null;
  document.querySelectorAll('.view').forEach((el) => {
    const id = el.id.replace('view-', '');
    el.classList.remove('active', 'under');
    if (id === top) el.classList.add('active');
    else if (id === prev) el.classList.add('under');
  });
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', VIEW_THEME[top] || '#ffffff');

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
  if (navStack[navStack.length - 1] === viewName) return;
  if (viewName === 'work') {
    navStack = ['work'];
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
  if (navStack.length > 1) {
    navStack.pop();
  } else {
    navStack = ['work'];
  }
  applyViewState();
}

function renderAll() {
  const r = state.rider;
  document.getElementById('w-name').textContent = r.name;
  document.getElementById('w-rank').textContent = r.rank;
  document.getElementById('w-level').textContent = r.level;
  document.getElementById('w-tier').textContent = r.tier;
  document.getElementById('w-weather').textContent = r.weather;
  document.getElementById('w-today-orders').textContent = r.todayOrders;
  document.getElementById('w-balance').textContent = r.balance;
  document.getElementById('w-dispatch-score').textContent = r.dispatchScore;
  document.getElementById('w-signin-sub').textContent = r.signedIn ? '今日已签到 ›' : '马上签到 ›';

  document.getElementById('wal-balance').textContent = r.balance;
  document.getElementById('wal-station').textContent = r.station;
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

function renderHall() {
  document.getElementById('cnt-new').textContent = state.hallOrders.new.length;
  document.getElementById('cnt-pick').textContent = state.hallOrders.pick.length;
  document.getElementById('cnt-deliver').textContent = state.hallOrders.deliver.length;
  document.querySelectorAll('.hall-tab').forEach((t) => {
    t.classList.toggle('on', t.dataset.tab === currentHallTab);
  });

  const list = state.hallOrders[currentHallTab] || [];
  const el = document.getElementById('hall-list');
  if (!list.length) {
    el.innerHTML = `<div class="sec-card" style="text-align:center;padding:36px 16px;color:#8c8f94;">当前暂无${currentHallTab === 'new' ? '新任务' : currentHallTab === 'pick' ? '待取货订单' : '配送中订单'}</div>`;
    return;
  }

  const btnText =
    currentHallTab === 'new'
      ? '抢单'
      : currentHallTab === 'pick'
      ? '确认取货'
      : '确认送达';

  el.innerHTML = list
    .map(
      (o, i) => `
      <div class="order-card">
        <div class="order-top">
          <span class="order-tag">${o.tag}</span>
          <span class="order-fee">¥${o.fee}</span>
        </div>
        <div class="order-route">
          <div class="route-pt">
            <span class="pt-badge pt-pick">取</span>
            <div><div>${o.pick}</div><div class="route-sub">${o.pickSub}</div></div>
          </div>
          <div class="route-pt">
            <span class="pt-badge pt-drop">送</span>
            <div><div>${o.drop}</div><div class="route-sub">${o.dropSub}</div></div>
          </div>
        </div>
        <button class="order-btn" onclick="advanceOrder('${currentHallTab}', ${i})">${btnText}</button>
      </div>
    `
    )
    .join('');
}

function switchHallTab(tab) {
  currentHallTab = tab;
  renderHall();
}

function toggleWorkStatus() {
  isWorking = !isWorking;
  const btn = document.getElementById('hall-status-btn');
  const txt = document.getElementById('hall-status-txt');
  btn.classList.toggle('off', !isWorking);
  txt.textContent = isWorking ? '开工接单中' : '已收工休息';
  showToast(isWorking ? '已切换为开工接单状态' : '已收工，暂停派单');
}

function advanceOrder(tab, idx) {
  const item = state.hallOrders[tab].splice(idx, 1)[0];
  if (!item) return;
  if (tab === 'new') {
    item.tag = '待取货';
    state.hallOrders.pick.unshift(item);
    showToast('抢单成功！请前往商家取货');
  } else if (tab === 'pick') {
    item.tag = '配送中';
    state.hallOrders.deliver.unshift(item);
    showToast('已确认取货，请注意骑行安全');
  } else {
    state.rider.todayOrders = Number(state.rider.todayOrders) + 1;
    const newBal = (parseFloat(state.rider.balance) + parseFloat(item.fee)).toFixed(2);
    state.rider.balance = newBal;
    state.completedOrders.unshift({
      no: '#' + state.rider.todayOrders,
      shop: item.pick,
      time: '刚刚送达',
      fee: item.fee,
      dist: '1.6km'
    });
    showToast(`送达成功！配送费 +¥${item.fee}`);
  }
  saveState();
  renderAll();
}

function renderOrders() {
  const body = document.getElementById('orders-body');
  body.innerHTML = `
    <div class="sec-card" style="display:flex;justify-content:space-around;text-align:center;">
      <div><div style="font-size:20px;font-weight:700;">${state.rider.todayOrders}</div><div style="font-size:12px;color:#8c8f94;margin-top:4px;">今日完成(单)</div></div>
      <div><div style="font-size:20px;font-weight:700;color:#b8863b;">${state.rider.balance}</div><div style="font-size:12px;color:#8c8f94;margin-top:4px;">钱包余额(元)</div></div>
      <div><div style="font-size:20px;font-weight:700;color:#25c28e;">100%</div><div style="font-size:12px;color:#8c8f94;margin-top:4px;">准时率</div></div>
    </div>
    ${state.completedOrders
      .map(
        (o) => `
      <div class="sec-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:600;font-size:14.5px;">${o.no} ${o.shop}</span>
          <span style="color:#b8863b;font-weight:600;font-size:15px;">+¥${o.fee}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12px;color:#8c8f94;">
          <span>${o.time}</span>
          <span>配送距离 ${o.dist}</span>
        </div>
      </div>
    `
      )
      .join('')}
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

// Register Service Worker for PWA offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Init + support ?view=income for direct preview
renderAll();
const params = new URLSearchParams(location.search);
const initView = params.get('view');
if (initView && document.getElementById('view-' + initView)) {
  navStack = initView === 'work' ? ['work'] : ['work', initView];
}
applyViewState();
