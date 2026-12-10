// Rich interactive sub-pages for every clickable entry on Workbench & APK Catalog
let parsedCatalogCache = null;
let catalogCategory = '全部';
let catalogQuery = '';
let chatMessages = [
  { role: 'bot', text: '您好，我是蜂鸟骑士专属小饿助手。请问有什么配送、账单或设备问题需要帮助？' }
];

let pageSubStack = [];
let currentSubPage = null;

function popSubPage() {
  if (!pageSubStack.length) {
    currentSubPage = null;
    return false;
  }
  const prevId = pageSubStack.pop();
  openPage(prevId, true);
  return true;
}

function openPage(pageId, isBackNav) {
  if (typeof cleanupFloatingOverlays === 'function') cleanupFloatingOverlays();
  const titleEl = document.getElementById('pg-title');
  const bodyEl = document.getElementById('pg-body');
  const actionEl = document.getElementById('pg-action');
  actionEl.textContent = '';
  actionEl.onclick = null;

  const alreadyInPage = navStack[navStack.length - 1] === 'page';
  if (!isBackNav) {
    if (alreadyInPage && currentSubPage && currentSubPage !== pageId) {
      pageSubStack.push(currentSubPage);
    } else if (!alreadyInPage) {
      pageSubStack = [];
    }
  }
  currentSubPage = pageId;

  const r = state.rider;
  const pfArrow = '<svg class="pf-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c2c4c8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  const pages = {
    profile: {
      title: '个人信息',
      html: () => `
        <div class="pf-wrap">
          <div class="pf-group">
            <div class="pf-row pf-avatar-row" onclick="showToast('当前使用官方认证骑士头像')">
              <span class="pf-label">头像</span>
              <div class="pf-right pf-right-noarrow">
                <img class="pf-avatar" src="./assets/official/avatar_rider.png" alt="头像">
              </div>
            </div>
            <div class="pf-row" onclick="showToast('实名认证：' + state.rider.name + '（已完成）')">
              <span class="pf-label">实名认证</span>
              <div class="pf-right">
                <span class="pf-val">${r.name}</span>
                <span class="pf-tag">已认证</span>
                ${pfArrow}
              </div>
            </div>
            <div class="pf-row" onclick="showToast('已复制骑士ID：' + (state.rider.riderId || '1035540162'))" data-lp="rider:riderId">
              <span class="pf-label">骑士ID</span>
              <div class="pf-right pf-right-noarrow">
                <span class="pf-val">${r.riderId || '1035540162'}</span>
              </div>
            </div>
            <div class="pf-row" onclick="showToast('当前登录手机号：' + (state.rider.phone || '132****2211'))" data-lp="rider:phone">
              <span class="pf-label">登录手机号</span>
              <div class="pf-right">
                <span class="pf-val">${r.phone || '132****2211'}</span>
                ${pfArrow}
              </div>
            </div>
            <div class="pf-row" onclick="showToast('已开启隐私虚拟号呼叫保护')" data-lp="rider:phone">
              <span class="pf-label">呼叫号码设置</span>
              <div class="pf-right">
                <span class="pf-val">${r.phone || '132****2211'}</span>
                ${pfArrow}
              </div>
            </div>
          </div>

          <div class="pf-group">
            <div class="pf-row" onclick="showToast('当前佩戴：九星王者专属头像挂件')">
              <span class="pf-label">头像挂件</span>
              <div class="pf-right">${pfArrow}</div>
            </div>
          </div>

          <div class="pf-group">
            <div class="pf-row" onclick="openPage('health-cert')" data-lp="rider:healthStatus">
              <span class="pf-label">健康证</span>
              <div class="pf-right">
                <span class="pf-val">${r.healthStatus || '生效中'}</span>
                ${pfArrow}
              </div>
            </div>
            <div class="pf-row" onclick="openPage('vehicle')" data-lp="rider:vehicleStatus">
              <span class="pf-label">交通工具</span>
              <div class="pf-right">
                <span class="pf-val">${r.vehicleStatus || '生效中'}</span>
                ${pfArrow}
              </div>
            </div>
            <div class="pf-row" onclick="openPage('mall')" data-lp="rider:gearStatus">
              <span class="pf-label">我的装备</span>
              <div class="pf-right">${pfArrow}</div>
            </div>
          </div>

          <div class="pf-group">
            <div class="pf-row" onclick="openPage('team')">
              <span class="pf-label">团队资料</span>
              <div class="pf-right">${pfArrow}</div>
            </div>
            <div class="pf-row" onclick="showToast('所属站点：' + state.rider.station)">
              <span class="pf-label">详细资料</span>
              <div class="pf-right">${pfArrow}</div>
            </div>
            <div class="pf-row" onclick="showToast('暂未填写收货地址')">
              <span class="pf-label">收货地址</span>
              <div class="pf-right">
                <span class="pf-val">未填写</span>
                ${pfArrow}
              </div>
            </div>
          </div>
        </div>
      `
    },
    'station-rank': {
      title: '完单英雄榜',
      html: () => renderStationRankHtml(r)
    },
    'monthly-stats': {
      title: '月度统计',
      html: () => renderMonthlyStatsHtml(),
      after: () => {
        const actionEl = document.getElementById('pg-action');
        if (actionEl) {
          actionEl.innerHTML = `<span class="ms-month-btn">${msPeriod === 'this' ? '本月' : '上月'} <small>▾</small></span>`;
          actionEl.onclick = (e) => {
            if (e) e.stopPropagation();
            toggleMsDropdown();
          };
        }
      }
    },
    medals: {
      title: '荣誉勋章',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">已点亮荣誉勋章</div>
          <div class="detail-hero-num">${r.medals ?? 6} <span style="font-size:15px;color:#8c8f94;font-weight:400;">/ 9 枚</span></div>
          <div class="detail-hero-sub">佩戴勋章可展示在顾客端骑士名片中</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">我的勋章墙</div>
          <div class="medal-grid">
            <div class="medal-item on"><div class="m-ico">🏆</div><div class="m-n">准时之星</div><div class="m-s">连续30天零超时</div></div>
            <div class="medal-item on"><div class="m-ico">🛡️</div><div class="m-n">安全标兵</div><div class="m-s">安全分满分</div></div>
            <div class="medal-item on"><div class="m-ico">🔥</div><div class="m-n">千单达人</div><div class="m-s">单月破1500单</div></div>
            <div class="medal-item on"><div class="m-ico">⭐</div><div class="m-n">五星好评</div><div class="m-s">累计500好评</div></div>
            <div class="medal-item on"><div class="m-ico">❄️</div><div class="m-n">寒冬守护</div><div class="m-s">低温出勤达标</div></div>
            <div class="medal-item on"><div class="m-ico">⚡</div><div class="m-n">高峰先锋</div><div class="m-s">午高峰连冲</div></div>
            <div class="medal-item"><div class="m-ico">👑</div><div class="m-n">站点冠军</div><div class="m-s">待解锁</div></div>
            <div class="medal-item"><div class="m-ico">💎</div><div class="m-n">万单传奇</div><div class="m-s">8,420/10,000</div></div>
            <div class="medal-item"><div class="m-ico">❤️</div><div class="m-n">公益骑士</div><div class="m-s">待解锁</div></div>
          </div>
        </div>
      `
    },
    level: {
      title: '骑士等级',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">当前等级 · ${r.tier}</div>
          <div class="detail-hero-num">Lv.${r.level}</div>
          <div class="detail-hero-sub">成长值 14,820 / 16,000（距 Lv.${Number(r.level) + 1} 还差 1,180）</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">当前等级专属权益</div>
          <div class="kv-row"><span class="k">申诉免责卡</span><span class="v pos">3 张 / 月</span></div>
          <div class="kv-row"><span class="k">异常订单极速审核</span><span class="v">已开通</span></div>
          <div class="kv-row"><span class="k">商城装备折扣</span><span class="v">8.5 折</span></div>
          <div class="kv-row"><span class="k">专属客服通道</span><span class="v">优先接入</span></div>
        </div>
      `
    },
    dispatch: {
      title: '我的派单',
      actionText: '统计规则',
      actionFn: () => showToast('派单分由超时风险、顺路度与历史履约综合评定'),
      html: () => renderDispatchHtml(r)
    },
    'wallet-history': {
      title: '账单明细',
      html: () => renderWalletHistoryHtml()
    },
    'income-plan': {
      title: '收入方案',
      html: () => renderIncomePlanHtml(r)
    },
    eval: {
      title: '服务评价',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">近 30 日顾客满意度</div>
          <div class="detail-hero-num" style="color:#25c28e;">99.2%</div>
          <div class="detail-hero-sub">好评 486 次 · 差评 0 次 · 获赞「风雨无阻」</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">最新顾客评价</div>
          <div class="kv-row"><span class="k">⭐⭐⭐⭐⭐ 送餐速度非常快，态度很好！</span><span class="v">今天 17:48</span></div>
          <div class="kv-row"><span class="k">⭐⭐⭐⭐⭐ 天这么冷还送到门口，辛苦了</span><span class="v">今天 13:12</span></div>
          <div class="kv-row"><span class="k">⭐⭐⭐⭐⭐ 包装完好没洒，五星好评</span><span class="v">昨天 19:25</span></div>
          <div class="kv-row"><span class="k">⭐⭐⭐⭐⭐ 提前 10 分钟送达，赞！</span><span class="v">昨天 12:04</span></div>
        </div>
      `
    },
    weather: {
      title: '天气与骑行提示',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">宁夏吴忠 · 利通区实时天气</div>
          <div class="detail-hero-num" style="color:#0095ff;">${r.weather}</div>
          <div class="detail-hero-sub">体感温度 -3°C · 西北风 2 级 · 路面干燥</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">天气关怀与补贴</div>
          <div class="kv-row"><span class="k">低温天气补贴</span><span class="v pos">+0.50 元/单（生效中）</span></div>
          <div class="kv-row"><span class="k">超时宽限保护</span><span class="v">低温时段 +5 分钟</span></div>
          <div class="kv-row"><span class="k">骑行建议</span><span class="v">佩戴护膝与防风手套</span></div>
        </div>
      `
    },
    'act-run': {
      title: '跑单活动',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">午高峰冲单奖（11:00-14:00）</div>
          <div class="kv-row"><span class="k">当前进度</span><span class="v pos">14 / 15 单</span></div>
          <div class="kv-row"><span class="k">达成奖励</span><span class="v" style="color:#ff5f00;">+25.00 元</span></div>
          <div class="progress-bar"><i style="width:93%"></i></div>
        </div>
        <div class="sec-card">
          <div class="sec-title">晚高峰连冲激励（17:00-20:00）</div>
          <div class="kv-row"><span class="k">当前进度</span><span class="v">8 / 12 单</span></div>
          <div class="kv-row"><span class="k">达成奖励</span><span class="v" style="color:#ff5f00;">+20.00 元</span></div>
          <div class="progress-bar"><i style="width:66%"></i></div>
        </div>
        <div class="sec-card">
          <button class="order-btn" onclick="go('hall')">去接单大厅冲单</button>
        </div>
      `
    },
    'act-invite': {
      title: '邀请奖励',
      html: () => `
        <div class="detail-hero" style="background:linear-gradient(180deg,#fff3ec,#ffffff);">
          <div class="detail-hero-label">每成功邀请 1 位新骑士最高奖励</div>
          <div class="detail-hero-num" style="color:#ff5f00;">¥800</div>
          <div class="detail-hero-sub">已累计邀请 2 人 · 获奖励 1,200 元</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">我的专属邀请码</div>
          <div class="kv-row"><span class="k">邀请码</span><span class="v" style="letter-spacing:2px;font-weight:700;">FN8857</span></div>
          <div class="kv-row"><span class="k">归属站点</span><span class="v">${r.station}</span></div>
          <button class="order-btn" style="margin-top:12px;" onclick="showToast('邀请链接已复制，可发给微信好友')">复制邀请口令</button>
        </div>
      `
    },
    'act-idle': {
      title: '闲时任务',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">下午茶闲时冲单（14:00-17:00）</div>
          <div class="kv-row"><span class="k">任务目标</span><span class="v">完成 6 单</span></div>
          <div class="kv-row"><span class="k">额外奖金</span><span class="v pos">+12.00 元</span></div>
          <button class="order-btn" style="margin-top:12px;" onclick="showToast('已报名下午茶闲时任务！')">立即报名</button>
        </div>
        <div class="sec-card">
          <div class="sec-title">夜宵专属补贴（21:00-24:00）</div>
          <div class="kv-row"><span class="k">每单加价</span><span class="v pos">+2.00 元/单</span></div>
          <div class="kv-row"><span class="k">参与状态</span><span class="v">无需报名，自动生效</span></div>
        </div>
      `
    },
    signin: {
      title: '连签17天抽电动车',
      html: () => `
        <div class="detail-hero" style="background:linear-gradient(180deg,#fff2eb,#ffffff);">
          <div class="detail-hero-label">已连续签到</div>
          <div class="detail-hero-num" style="color:#d9541e;">${r.signedIn ? '17' : '16'} 天</div>
          <div class="detail-hero-sub">${r.signedIn ? '恭喜！已获得雅迪电动车抽奖资格' : '今日签到即可满 17 天抽品牌电动车'}</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">近期签到记录</div>
          <div class="kv-row"><span class="k">第 14 天</span><span class="v pos">已签到 · 免责券×1</span></div>
          <div class="kv-row"><span class="k">第 15 天</span><span class="v pos">已签到 · 积分+20</span></div>
          <div class="kv-row"><span class="k">第 16 天</span><span class="v pos">已签到 · 积分+20</span></div>
          <div class="kv-row"><span class="k">第 17 天（今日）</span><span class="v" style="color:#d9541e;">${r.signedIn ? '已签到 · 已获抽奖码' : '待签到'}</span></div>
          <button class="order-btn" style="margin-top:14px;background:linear-gradient(90deg,#ff7a33,#e54d1e);" onclick="handleSignIn();openPage('signin')">
            ${r.signedIn ? '今日已完成签到' : '立即签到领抽奖资格'}
          </button>
        </div>
      `
    },
    mall: {
      title: '骑士商城 · 热甲暖冬',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">冬季爆款骑士装备（Lv.${r.level} 享 8.5 折）</div>
          <div class="kv-row"><span class="k">🧥 蜂鸟冬季加厚防风冲锋衣</span><span class="v" style="color:#ff5f00;">¥138</span></div>
          <div class="kv-row"><span class="k">🧤 电动车把套加绒保暖手套</span><span class="v" style="color:#ff5f00;">¥29.9</span></div>
          <div class="kv-row"><span class="k">🪖 蜂鸟蓝牙智能语音头盔 Pro</span><span class="v" style="color:#ff5f00;">¥199</span></div>
          <div class="kv-row"><span class="k">📦 48L 加厚保温外卖箱</span><span class="v" style="color:#ff5f00;">¥68</span></div>
          <button class="order-btn" style="margin-top:14px;" onclick="showToast('已领取装备优惠券并加入购物车')">一键领券选购</button>
        </div>
      `
    },
    care: {
      title: '骑士关怀 · 吃饭抽头盔',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">本周蓝骑士专属餐券</div>
          <div class="kv-row"><span class="k">🍜 老马家牛肉面 · 骑士专享立减</span><span class="v pos">满15减8</span></div>
          <div class="kv-row"><span class="k">🍔 德克士 · 骑士能量套餐</span><span class="v pos">12.9 元</span></div>
          <div class="kv-row"><span class="k">🥤 蜜雪冰城 · 暖冬热饮券</span><span class="v pos">免费领 1 张</span></div>
          <button class="order-btn" style="margin-top:14px;" onclick="showToast('餐券已发放至账户，点餐核销即可抽头盔')">领取今日关怀餐券</button>
        </div>
      `
    },
    learn: {
      title: '学习中心',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">本月必修课程（已完成 100%）</div>
          <div class="kv-row"><span class="k">冬季雨雪路面防滑骑行指南</span><span class="v pos">已通过</span></div>
          <div class="kv-row"><span class="k">电动自行车充电与电池安全</span><span class="v pos">已通过</span></div>
          <div class="kv-row"><span class="k">顾客沟通与异常订单报备规范</span><span class="v pos">已通过</span></div>
          <div class="kv-row"><span class="k">九星王者高阶接单路线规划</span><span class="v" style="color:#0095ff;">去复习</span></div>
        </div>
      `
    },
    'orange-plan': {
      title: '橙意计划 — 骑士关爱项目',
      html: () => `
        <div class="detail-hero" style="background:linear-gradient(180deg,#ffe9d9,#ffffff);">
          <div class="detail-hero-label">饿了么蓝骑士公益专项保障</div>
          <div class="detail-hero-num" style="color:#c75625;font-size:24px;">救疾助学 · 善意激励</div>
          <div class="detail-hero-sub">已为全国超过 1,600 个骑士家庭提供医疗与助学帮扶</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">可申请项目</div>
          <div class="kv-row"><span class="k">大病救助金</span><span class="v">最高 10 万元</span></div>
          <div class="kv-row"><span class="k">骑士子女助学金</span><span class="v">大学本科专项资助</span></div>
          <div class="kv-row"><span class="k">见义勇为善意激励</span><span class="v">荣誉表彰 + 现金奖励</span></div>
          <button class="order-btn" style="margin-top:14px;background:#d9561e;" onclick="showToast('已进入橙意计划公益咨询通道')">了解申请条件</button>
        </div>
      `
    },
    schedule: {
      title: '排班出勤数据',
      html: () => renderScheduleHtml(),
      after: () => {
        const actionEl = document.getElementById('pg-action');
        if (actionEl) {
          actionEl.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1F2329"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
          actionEl.onclick = (e) => {
            if (e) e.stopPropagation();
            toggleScheduleMenu();
          };
        }
      }
    },
    leave: {
      title: '我的请假',
      actionText: '请假申请',
      actionFn: () => showToast('当前暂无可申请的请假时段，如需请假请联系站长'),
      html: () => renderLeaveHtml()
    },
    storm: {
      title: '橙色风暴',
      html: () => `
        <div class="detail-hero" style="background:linear-gradient(180deg,#fff0e5,#ffffff);">
          <div class="detail-hero-label">限时冲单狂欢 · 本周六日开启</div>
          <div class="detail-hero-num" style="color:#ff5f00;">单单加价 +¥1.5</div>
          <div class="detail-hero-sub">满 40 单再领 88 元现金红包</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">活动规则</div>
          <div class="kv-row"><span class="k">活动范围</span><span class="v">${r.station}全区域</span></div>
          <div class="kv-row"><span class="k">有效单要求</span><span class="v">准时送达且无违规取消</span></div>
          <button class="order-btn" style="margin-top:12px;background:#ff5f00;" onclick="showToast('已预约提醒，活动开始前30分钟通知你')">开启活动提醒</button>
        </div>
      `
    },
    service: {
      title: '在线客服 · 小饿助手',
      html: () => `
        <div class="chat-wrap">
          <div class="chat-list" id="chat-list">
            ${chatMessages.map((m) => `<div class="chat-msg ${m.role}"><div class="chat-bubble">${m.text}</div></div>`).join('')}
          </div>
          <div class="chat-quick">
            <span onclick="sendQuickChat('12月账单什么时候出账？')">账单出账时间</span>
            <span onclick="sendQuickChat('联系不上顾客怎么报备？')">联系不上顾客</span>
            <span onclick="sendQuickChat('如何申请超时免责？')">超时免责</span>
          </div>
          <div class="chat-input-bar">
            <input id="chat-input" type="text" placeholder="输入你想咨询的问题..." onkeydown="if(event.key==='Enter')sendChat()">
            <button onclick="sendChat()">发送</button>
          </div>
        </div>
      `
    },
    team: {
      title: '骑士小组',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">吴忠利通一队（共 28 人）</div>
          <div class="kv-row"><span class="k">所属站点</span><span class="v">${r.station}</span></div>
          <div class="kv-row"><span class="k">小组队长</span><span class="v">马强（138****6621）</span></div>
          <div class="kv-row"><span class="k">小组今日总单量</span><span class="v pos">912 单（全站第 1）</span></div>
          <div class="kv-row"><span class="k">我的贡献</span><span class="v">${r.todayOrders} 单</span></div>
        </div>
        <div class="sec-card">
          <div class="sec-title">组内今日活跃骑士</div>
          <div class="kv-row"><span class="k">张伟强（在线跑单中）</span><span class="v">42 单</span></div>
          <div class="kv-row"><span class="k">${r.name}（我）</span><span class="v">${r.todayOrders} 单</span></div>
          <div class="kv-row"><span class="k">王建军（在线跑单中）</span><span class="v">31 单</span></div>
        </div>
      `
    },
    aggregate: {
      title: '聚合送',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">多平台聚合接单</div>
          <div class="kv-row"><span class="k">饿了么餐饮订单</span><span class="v pos">已接入</span></div>
          <div class="kv-row"><span class="k">淘宝小时达 / 商超百货</span><span class="v pos">已接入</span></div>
          <div class="kv-row"><span class="k">医药急送订单</span><span class="v pos">已接入</span></div>
          <div class="kv-row"><span class="k">帮买帮送同城件</span><span class="v">可随时切换</span></div>
        </div>
      `
    },
    'health-cert': {
      title: '电子健康证',
      html: () => `
        <div class="sec-card" style="background:linear-gradient(135deg,#eef7ff 0%,#ffffff 100%);border:1px solid #cce4ff;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="font-size:15px;font-weight:700;color:#0b5cad;">宁夏回族自治区食品从业人员健康证明</span>
            <span style="font-size:11px;padding:2px 8px;border-radius:99px;background:#25c28e;color:#fff;">已认证</span>
          </div>
          <div class="kv-row"><span class="k">持证人姓名</span><span class="v">${r.name}</span></div>
          <div class="kv-row"><span class="k">证件编号</span><span class="v">NX64032026081492</span></div>
          <div class="kv-row"><span class="k">发证机构</span><span class="v">吴忠市利通区疾控中心</span></div>
          <div class="kv-row"><span class="k">有效期至</span><span class="v pos">2027-08-14</span></div>
        </div>
      `
    },
    safety: {
      title: '安全卫士',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">本月骑行安全分</div>
          <div class="detail-hero-num" style="color:#25c28e;">100</div>
          <div class="detail-hero-sub">已连续 48 天零违章 · 头盔佩戴检测通过</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">安全监测项</div>
          <div class="kv-row"><span class="k">智能头盔佩戴</span><span class="v pos">正常（已绑定）</span></div>
          <div class="kv-row"><span class="k">超速预警记录</span><span class="v">0 次</span></div>
          <div class="kv-row"><span class="k">逆行/闯红灯记录</span><span class="v">0 次</span></div>
          <div class="kv-row"><span class="k">紧急联系人</span><span class="v">已设置</span></div>
        </div>
      `
    },
    locker: {
      title: '附近智能柜',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">利通区可用蜂鸟智能取餐柜</div>
          <div class="kv-row"><span class="k">万达广场写字楼 1 号柜（120m）</span><span class="v pos">余 18 格</span></div>
          <div class="kv-row"><span class="k">吴忠市人民医院东门柜（680m）</span><span class="v pos">余 9 格</span></div>
          <div class="kv-row"><span class="k">朝阳小区北门 2 号柜（1.1km）</span><span class="v pos">余 24 格</span></div>
          <button class="order-btn" style="margin-top:12px;" onclick="showToast('请对准智能柜屏幕二维码扫码开柜')">扫码存餐 / 取件</button>
        </div>
      `
    },
    insurance: {
      title: '骑士保险',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">今日生效保障</div>
          <div class="kv-row"><span class="k">保险状态</span><span class="v pos">● 保障中（今日首单已自动投保）</span></div>
          <div class="kv-row"><span class="k">意外身故/伤残</span><span class="v">最高 100 万元</span></div>
          <div class="kv-row"><span class="k">意外医疗报销</span><span class="v">最高 5 万元（0 免赔）</span></div>
          <div class="kv-row"><span class="k">第三者责任险</span><span class="v">最高 30 万元</span></div>
          <button class="order-btn" style="margin-top:12px;" onclick="showToast('理赔专线：400-882-7777')">一键在线报案</button>
        </div>
      `
    },
    diagnose: {
      title: '异常检测',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">设备与接单环境体检</div>
          <div id="diag-list">
            <div class="kv-row"><span class="k">网络连接状态</span><span class="v pos">正常（5G · 26ms）</span></div>
            <div class="kv-row"><span class="k">GPS 高精度定位</span><span class="v pos">正常（误差 &lt; 8m）</span></div>
            <div class="kv-row"><span class="k">新订单语音播报</span><span class="v pos">正常</span></div>
            <div class="kv-row"><span class="k">后台保活与推送权限</span><span class="v pos">正常</span></div>
            <div class="kv-row"><span class="k">账号接单资格</span><span class="v pos">正常</span></div>
          </div>
          <button class="order-btn" style="margin-top:14px;" onclick="runDiagnose()">重新一键检测</button>
        </div>
      `
    },
    heatmap: {
      title: '单量热力',
      html: () => `
        <div class="sec-card" style="padding:10px;">
          <div class="heat-map-box">
            <div class="heat-blob b1"></div>
            <div class="heat-blob b2"></div>
            <div class="heat-blob b3"></div>
            <div class="heat-pin" style="left:46%;top:42%;">🔥 万达商圈 · 爆单</div>
            <div class="heat-pin" style="left:22%;top:64%;">开源广场 · 较多</div>
            <div class="heat-pin" style="left:66%;top:28%;">利通中心 · 较热</div>
            <div class="heat-me" style="left:50%;top:55%;">我的位置</div>
          </div>
        </div>
        <div class="sec-card">
          <div class="sec-title">当前高单量商圈推荐</div>
          <div class="kv-row"><span class="k">1. 吴忠万达广场（距你 420m）</span><span class="v" style="color:#ff5f00;">单量爆满</span></div>
          <div class="kv-row"><span class="k">2. 开源广场美食街（距你 780m）</span><span class="v" style="color:#e29e2b;">单量偏高</span></div>
          <div class="kv-row"><span class="k">3. 朝阳街商圈（距你 1.2km）</span><span class="v pos">平稳出单</span></div>
        </div>
      `
    },
    vehicle: {
      title: '我的车辆',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">已认证配送车辆</div>
          <div class="kv-row"><span class="k">车辆类型</span><span class="v">两轮电动自行车（新国标）</span></div>
          <div class="kv-row"><span class="k">品牌型号</span><span class="v">雅迪冠能 6 代</span></div>
          <div class="kv-row"><span class="k">车牌号</span><span class="v">宁C·D88571</span></div>
          <div class="kv-row"><span class="k">审核状态</span><span class="v pos">● 已通过认证</span></div>
          <div class="kv-row"><span class="k">换电套餐</span><span class="v">铁塔换电无限次月卡（有效）</span></div>
        </div>
      `
    },
    messages: {
      title: '消息中心',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">最新通知</div>
          <div class="kv-row" onclick="go('income')"><span class="k">💰 11月薪资账单已生成（待出账）</span><span class="v">今天 09:00</span></div>
          <div class="kv-row" onclick="openPage('weather')"><span class="k">❄️ 吴忠低温补贴 +0.5元/单已开启</span><span class="v">今天 07:30</span></div>
          <div class="kv-row" onclick="openPage('storm')"><span class="k">⚡ 周末橙色风暴冲单活动预告</span><span class="v">昨天 18:15</span></div>
          <div class="kv-row" onclick="openPage('safety')"><span class="k">🛡️ 本周安全分 100 分，保持优秀！</span><span class="v">12-05</span></div>
        </div>
      `
    },
    catalog: {
      title: 'APK 全量解析模块（178）',
      html: () => `<div id="catalog-root" style="padding:10px 12px;color:#8c8f94;text-align:center;">正在加载 178 个 APK 解析模块...</div>`,
      after: () => loadAndRenderCatalog()
    }
  };

  const def = pages[pageId];
  if (!def) {
    showToast('页面加载中...');
    return;
  }

  titleEl.textContent = def.title;
  if (def.actionText) {
    actionEl.textContent = def.actionText;
    actionEl.onclick = def.actionFn || null;
  }
  bodyEl.innerHTML = def.html();
  go('page');
  applyViewState();
  if (def.after) def.after();
}

function runDiagnose() {
  showToast('正在全面体检设备状态...');
  setTimeout(() => showToast('体检完成：5 项核心指标全部正常'), 800);
}

function sendQuickChat(text) {
  const input = document.getElementById('chat-input');
  if (input) input.value = text;
  sendChat();
}

function sendChat() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const txt = input.value.trim();
  if (!txt) return;
  chatMessages.push({ role: 'user', text: txt });
  let reply = '已收到您的问题，已为您转接吴忠利通站专属客服工单，预计 3 分钟内回复。';
  if (txt.includes('账单') || txt.includes('出账') || txt.includes('薪资')) {
    reply = '每月薪资通常在次月 5–10 日完成核对并出账，15 日前自动打款至您绑定的银行卡。您可以在「收入账单」中实时查看进度。';
  } else if (txt.includes('联系不上') || txt.includes('报备')) {
    reply = '联系不上顾客时，请至少拨打 2 次电话并发送短信，随后在订单详情页点击「遇到问题 → 联系不上顾客」拍照报备即可免责。';
  } else if (txt.includes('免责') || txt.includes('超时')) {
    reply = '您当前为九星王者段位，本月享有 3 张超时免责卡，可在「申诉中心」一键使用。';
  }
  chatMessages.push({ role: 'bot', text: reply });
  openPage('service');
  const list = document.getElementById('chat-list');
  if (list) list.scrollTop = list.scrollHeight;
}

async function loadAndRenderCatalog() {
  if (!parsedCatalogCache) {
    try {
      const res = await fetch('./parsed-catalog.json');
      parsedCatalogCache = await res.json();
    } catch (_) {
      parsedCatalogCache = [];
    }
  }
  renderCatalogUI();
}

function renderCatalogUI() {
  const root = document.getElementById('catalog-root');
  if (!root || !parsedCatalogCache) return;
  const cats = ['全部', '接单与订单', '钱包与账单', '车辆与装备', '账号与认证', '地图与导航', '消息与沟通', '申诉与反馈', '系统设置', '其他业务'];
  const filtered = parsedCatalogCache.filter((item) => {
    const matchCat = catalogCategory === '全部' || item.category === catalogCategory;
    const q = catalogQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.texts.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  root.style.textAlign = 'left';
  root.style.padding = '0';
  root.innerHTML = `
    <div class="sec-card" style="padding:10px 12px;">
      <input id="cat-search" type="text" value="${catalogQuery}" placeholder="搜索 178 个 APK 解析模块名或中文文案..."
        style="width:100%;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;font-size:13.5px;outline:none;"
        oninput="catalogQuery=this.value;renderCatalogUI()">
      <div class="cat-chips">
        ${cats.map((c) => `<span class="cat-chip ${c === catalogCategory ? 'on' : ''}" onclick="catalogCategory='${c}';renderCatalogUI()">${c}</span>`).join('')}
      </div>
      <div style="font-size:12px;color:#8c8f94;margin-top:8px;">共匹配 ${filtered.length} 个解析模块（源自 APK assets/*.mistp）</div>
    </div>
    ${filtered
      .map(
        (m) => `
      <div class="sec-card" style="padding:12px 14px;cursor:pointer;" onclick="openParsedModule('${m.id}')">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:14px;font-weight:600;color:#1a1a1a;">${m.id}</span>
          <span style="font-size:11px;padding:2px 7px;border-radius:4px;background:#f2f4f7;color:#555;">${m.category}</span>
        </div>
        <div style="margin-top:6px;font-size:12px;color:#7a7f87;line-height:1.5;">
          ${m.texts.length ? m.texts.slice(0, 4).join(' · ') : '（动态接口驱动骨架，无静态中文常量）'}
        </div>
      </div>
    `
      )
      .join('')}
  `;
}

function openParsedModule(id) {
  const m = (parsedCatalogCache || []).find((x) => x.id === id);
  if (!m) return;
  const rows = m.texts.length
    ? m.texts.map((t, i) => `<div class="kv-row"><span class="k">字段/文案 ${i + 1}</span><span class="v" style="max-width:68%;text-align:right;">${t}</span></div>`).join('')
    : '<div style="padding:14px 0;color:#8c8f94;font-size:13px;">该模板为纯动态表达式骨架，内容由运行时接口下发。</div>';
  openSheet(`
    <div class="sheet-title">${m.id}</div>
    <div style="font-size:12px;color:#8c8f94;text-align:center;margin:-8px 0 12px;">分类：${m.category} · 包含 ${m.files} 个 .mist 模板文件</div>
    ${rows}
    <button class="order-btn" style="margin-top:14px;" onclick="closeSheet()">关闭</button>
  `);
}

// =========================================================
// 排班出勤数据 (2026.01 ~ 2026.12 Interactive Week / Month Calendar)
// =========================================================
const SCH_YEAR = 2026;
let schExpanded = false;
let schMonth = 12;       // Default 2026年12月 (supports 1..12)
let schSelectedDay = 9;  // Default 2026-12-09（真机：今日选中，蓝底显示「今」）
const SCH_TODAY_DAY = 9;  // 演示：把 12/9 当作今天

// 时段顺序/目标值与真机一致（录像 00:44 排班出勤数据）
const SCH_SHIFTS_TEMPLATE = [
  { name: '早餐2', time: '08:00~10:30', targetTime: '1时30分', targetOrders: '2单', okH: 1, okM: 50, okO: 2, okCarryH: 0, okCarryM: 0 },
  { name: '午高峰', time: '10:30~13:30', targetTime: '2时0分', targetOrders: '5单', okH: 2, okM: 45, okO: 11, okCarryH: 1, okCarryM: 52 },
  { name: '下午茶1', time: '13:30~15:30', targetTime: '1时30分', targetOrders: '2单', okH: 1, okM: 50, okO: 6, okCarryH: 1, okCarryM: 12 },
  { name: '下午茶2', time: '15:30~17:30', targetTime: '1时30分', targetOrders: '2单', okH: 1, okM: 40, okO: 5, okCarryH: 1, okCarryM: 8 },
  { name: '晚高峰', time: '17:30~20:00', targetTime: '2时0分', targetOrders: '4单', okH: 2, okM: 25, okO: 10, okCarryH: 1, okCarryM: 48 }
];

// Rule:
// - 2026-01-01 .. 2026-11-06 => 'ok' (✓)
// - 2026-11-07 .. 2026-12-09 => 'miss' (✗)
// - 2026-12-10 .. 2026-12-31 => 'none' (default)
function getSchTodayDay() {
  return (state.scheduleSettings && Number(state.scheduleSettings.todayDay)) || 9;
}

function getSchDayStatus(year, month, day) {
  if (year !== 2026) return 'none';
  const ov = state.scheduleDayOverrides || {};
  const key = `${year}-${month}-${day}`;
  if (ov[key]) return ov[key];
  const ss = state.scheduleSettings || { todayDay: 9, todayStatus: 'none', okUntilMmdd: 1207, missDays: '' };
  const todayDay = getSchTodayDay();
  if (month === 12 && day === todayDay) {
    return ss.todayStatus || 'none';
  }
  if (month === 12 && ss.missDays) {
    const missList = ss.missDays
      .split(/[,，\s]+/)
      .map((s) => parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
    if (missList.includes(day)) return 'miss';
  }
  const mmdd = month * 100 + day;
  const okUntil = Number(ss.okUntilMmdd) || 1207;
  if (mmdd >= 101 && mmdd <= okUntil) return 'ok';
  return 'none';
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function buildSchMonthCells(year, month) {
  const daysCount = getDaysInMonth(year, month);
  const firstDow = (new Date(year, month - 1, 1).getDay() + 6) % 7; // Mon=0 .. Sun=6
  const cells = [];

  for (let i = 0; i < firstDow; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysCount; d++) {
    cells.push({ y: year, m: month, d, status: getSchDayStatus(year, month, d), muted: false });
  }
  const rem = cells.length % 7;
  if (rem !== 0) {
    const nextY = month === 12 ? year + 1 : year;
    const nextM = month === 12 ? 1 : month + 1;
    for (let d = 1; d <= 7 - rem; d++) {
      cells.push({ y: nextY, m: nextM, d, status: getSchDayStatus(nextY, nextM, d), muted: true });
    }
  }
  return cells;
}

function schMarkSvg(status, selected, muted) {
  if (status === 'none') {
    return `<span class="sch-dot" style="background:transparent"></span>`;
  }
  if (status === 'miss') {
    const color = selected ? '#FFFFFF' : muted ? '#F2A3A3' : '#E64545';
    return `<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg>`;
  }
  const color = selected ? '#FFFFFF' : muted ? '#96DFC3' : '#00A870';
  return `<svg width="12" height="10" viewBox="0 0 14 11" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 5.6L5.3 9.1L12.2 2"/></svg>`;
}

function renderScheduleHtml() {
  const monthCells = buildSchMonthCells(SCH_YEAR, schMonth);
  const selIdx = monthCells.findIndex((c) => c && !c.muted && c.d === schSelectedDay);
  const weekStart = selIdx >= 0 ? Math.floor(selIdx / 7) * 7 : 0;
  const weekCells = monthCells.slice(weekStart, weekStart + 7);
  const visibleCells = schExpanded ? monthCells : weekCells;

  const prevCls = schMonth <= 1 ? 'sch-month-btn dim' : 'sch-month-btn';
  const nextCls = schMonth >= 12 ? 'sch-month-btn dim' : 'sch-month-btn';
  const monthBar = schExpanded
    ? `<div class="sch-month-bar">
         <button class="${prevCls}" onclick="changeSchMonth(-1)" aria-label="上个月">◀</button>
         <span class="sch-month-title">${SCH_YEAR}年${schMonth}月</span>
         <button class="${nextCls}" onclick="changeSchMonth(1)" aria-label="下个月">▶</button>
       </div>`
    : '';

  const daysHtml = visibleCells
    .map((c) => {
      if (!c) return '<div class="sch-day" style="pointer-events:none;"></div>';
      const isSel = !c.muted && c.m === schMonth && c.d === schSelectedDay;
      const cls = `sch-day${isSel ? ' selected' : ''}${c.muted ? ' muted' : ''}`;
      const click =
        c.y === SCH_YEAR
          ? `onclick="selectSchDate(${c.m}, ${c.d})"`
          : `onclick="showToast('${c.y}年${c.m}月${c.d}日 暂无排班数据')"`;
      const lpAttr = c.y === SCH_YEAR ? `data-lp="sch-day:${c.y}-${c.m}-${c.d}"` : '';
      return `
        <div class="${cls}" ${click} ${lpAttr}>
          <div class="sch-day-num">${isSel && c.d === getSchTodayDay() ? '今' : c.d}</div>
          <div class="sch-day-mark">${schMarkSvg(c.status, isSel, c.muted)}</div>
        </div>
      `;
    })
    .join('');

  const curStatus = getSchDayStatus(SCH_YEAR, schMonth, schSelectedDay);
  const isOk = curStatus === 'ok';
  const isMiss = curStatus === 'miss';

  const curDateKey = `${SCH_YEAR}-${schMonth}-${schSelectedDay}`;
  const shiftOvs = state.scheduleShiftOverrides || {};
  let customOrderSum = 0;

  const cardsHtml = SCH_SHIFTS_TEMPLATE.map((s, sIdx) => {
    const ov = shiftOvs[`${curDateKey}:${sIdx}`] || {};
    const h = ov.h !== undefined ? Number(ov.h) : isOk ? s.okH : 0;
    const m = ov.m !== undefined ? Number(ov.m) : isOk ? s.okM : 0;
    const o = ov.o !== undefined ? Number(ov.o) : isOk ? s.okO : 0;
    const ch = ov.ch !== undefined ? Number(ov.ch) : isOk ? s.okCarryH : 0;
    const cm = ov.cm !== undefined ? Number(ov.cm) : isOk ? s.okCarryM : 0;
    customOrderSum += o;
    const pct = h > 0 || m > 0 || o > 0 ? 100 : 0;
    return `
      <div class="sch-card">
        <div class="sch-card-head">
          <div class="sch-card-left">
            <span class="sch-card-name">${s.name}</span>
            <span class="sch-card-time">${s.time}</span>
          </div>
          <span class="sch-badge-gray">达标可得出勤分2分</span>
        </div>
        <div class="sch-metrics">
          <div data-lp="sch-shift:${curDateKey}:${sIdx}:time">
            <div class="sch-m-lbl">时段有效在线时长</div>
            <div class="sch-m-val"><b>${h}</b><span>时</span><b>${m}</b><span>分</span></div>
            <div class="sch-prog-row">
              <div class="sch-prog-track"><i style="width:${pct}%"></i></div>
              <span class="sch-prog-target">${s.targetTime}</span>
            </div>
          </div>
          <div data-lp="sch-shift:${curDateKey}:${sIdx}:orders">
            <div class="sch-m-lbl">时段完成单量</div>
            <div class="sch-m-val"><b>${o}</b><span>单</span></div>
            <div class="sch-prog-row">
              <div class="sch-prog-track"><i style="width:${pct}%"></i></div>
              <span class="sch-prog-target">${s.targetOrders}</span>
            </div>
          </div>
          <div data-lp="sch-shift:${curDateKey}:${sIdx}:carry">
            <div class="sch-m-lbl">背单时长</div>
            <div class="sch-m-val"><b>${ch}</b><span>时</span><b>${cm}</b><span>分</span></div>
          </div>
        </div>
        <div class="sch-stat-bar" data-lp="sch-shift:${curDateKey}:${sIdx}:time">在线时长统计：${h}小时${m}分钟</div>
      </div>
    `;
  }).join('');

  const totalOv = shiftOvs[`${curDateKey}:total`];
  const totalOrders = totalOv !== undefined ? Number(totalOv) : isOk ? Math.max(36, customOrderSum) : customOrderSum;
  const scoreBadge = isOk
    ? '<span class="sch-badge-green">出勤分8/8分</span>'
    : isMiss
    ? '<span class="sch-badge-red">出勤分0/8分</span>'
    : '<span class="sch-badge-gray">未排班</span>';

  const summaryHtml = `
    <div class="sch-card">
      <div class="sch-card-head">
        <div class="sch-card-left"><span class="sch-card-name">当日累计</span></div>
        ${scoreBadge}
      </div>
      <div class="sch-m-lbl">完成单量</div>
      <div class="sch-m-val" data-lp="sch-total:${curDateKey}"><b>${totalOrders}</b><span>单</span></div>
    </div>
  `;

  const toggleSvg = schExpanded
    ? '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8l6-6 6 6"/></svg>'
    : '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l6 6 6-6"/></svg>';

  return `
    <div class="sch-wrap">
      <div class="sch-cal-box">
        ${monthBar}
        <div class="sch-weekdays">
          <span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span>
        </div>
        <div class="sch-days-grid">${daysHtml}</div>
        <div class="sch-toggle" onclick="toggleSchExpand()" aria-label="展开或收起月历">${toggleSvg}</div>
      </div>
      <div class="sch-cards">
        ${cardsHtml}
        ${summaryHtml}
      </div>
    </div>
  `;
}

function toggleSchExpand() {
  schExpanded = !schExpanded;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderScheduleHtml();
}

function changeSchMonth(delta) {
  const next = schMonth + delta;
  if (next < 1) {
    showToast('已是 2026年1月');
    return;
  }
  if (next > 12) {
    showToast('已到 2026年12月');
    return;
  }
  schMonth = next;
  const maxDay = getDaysInMonth(SCH_YEAR, schMonth);
  if (schSelectedDay > maxDay) schSelectedDay = maxDay;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderScheduleHtml();
}

function selectSchDate(month, day) {
  schMonth = month;
  schSelectedDay = day;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderScheduleHtml();
}

function selectSchDay(day) {
  selectSchDate(schMonth, day);
}

// =========================================================
// 账单明细 (1:1 aligned to f_017)
// =========================================================
let whSelectedDay = 9;
const WH_WEEK_DAYS = [
  { wk: '周四', d: 3 },
  { wk: '周五', d: 4 },
  { wk: '周六', d: 5 },
  { wk: '周日', d: 6 },
  { wk: '周一', d: 7 },
  { wk: '周二', d: 8 },
  { wk: '今日', d: 9 }
];

function renderWalletHistoryHtml() {
  const cols = WH_WEEK_DAYS.map((item) => {
    const on = item.d === whSelectedDay;
    return `
      <div class="wh-day${on ? ' on' : ''}" onclick="selectWhDay(${item.d})">
        <div class="wh-wk">${item.wk}</div>
        <div class="wh-num">${item.d}</div>
      </div>
    `;
  }).join('');
  return `
    <div class="wh-wrap">
      <div class="wh-cal">${cols}</div>
      <div class="wh-empty">
        <img src="./assets/orig/hall-empty-order.png" alt="暂无明细">
        <div class="wh-empty-txt">暂无明细</div>
      </div>
    </div>
  `;
}

function selectWhDay(d) {
  whSelectedDay = d;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderWalletHistoryHtml();
}

// =========================================================
// 收入方案 (1:1 aligned to f_061)
// =========================================================
const INCOME_PLANS = [
  { title: '2026年12月代理商收入方案', active: true, confirm: '2026年11月30日 15:55', period: '2026-12-01 00:00:00 ~ 长期生效' },
  { title: '2026年11月代理商收入方案', active: false, confirm: '2026年10月31日 12:27', period: '2026-11-01 00:00:00 ~ 2026-11-30 23:59:59' },
  { title: '2026年10月代理商收入方案', active: false, confirm: '2026年09月30日 14:31', period: '2026-10-01 00:00:00 ~ 2026-10-31 23:59:59' },
  { title: '2026年09月代理商收入方案', active: false, confirm: '2026年08月31日 12:37', period: '2026-09-01 00:00:00 ~ 2026-09-30 23:59:59' },
  { title: '2026年08月代理商收入方案', active: false, confirm: '2026年07月31日 12:55', period: '2026-08-01 00:00:00 ~ 2026-08-31 23:59:59' },
  { title: '2026年07月代理商收入方案', active: false, confirm: '2026年06月30日 16:12', period: '2026-07-01 00:00:00 ~ 2026-07-31 23:59:59' },
  { title: '2026年06月代理商收入方案', active: false, confirm: '2026年05月31日 11:40', period: '2026-06-01 00:00:00 ~ 2026-06-30 23:59:59' },
  { title: '2026年05月代理商收入方案', active: false, confirm: '2026年04月30日 15:08', period: '2026-05-01 00:00:00 ~ 2026-05-31 23:59:59' },
  { title: '2026年04月代理商收入方案', active: false, confirm: '2026年03月31日 14:22', period: '2026-04-01 00:00:00 ~ 2026-04-30 23:59:59' },
  { title: '2026年03月代理商收入方案', active: false, confirm: '2026年02月28日 17:19', period: '2026-03-01 00:00:00 ~ 2026-03-31 23:59:59' },
  { title: '2026年02月代理商收入方案', active: false, confirm: '2026年01月31日 13:45', period: '2026-02-01 00:00:00 ~ 2026-02-28 23:59:59' },
  { title: '2026年01月代理商收入方案', active: false, confirm: '2025年12月31日 18:05', period: '2026-01-01 00:00:00 ~ 2026-01-31 23:59:59' }
];

function renderIncomePlanHtml(r) {
  const ipOv = state.incomePlanOverrides || {};
  return `<div class="ip-wrap">${INCOME_PLANS.map(
    (base, idx) => {
      const ov = ipOv[idx] || {};
      const active = ov.active !== undefined ? ov.active : base.active;
      const confirm = ov.confirm !== undefined ? ov.confirm : base.confirm;
      const period = ov.period !== undefined ? ov.period : base.period;
      return `
    <div class="ip-card ${active ? 'active' : 'expired'}" onclick="openPlanSheet()" data-lp="income-plan:${idx}">
      <div class="ip-head">
        <span class="ip-title">${base.title}</span>
        <span class="ip-status ${active ? 'active' : 'expired'}">
          <i></i>${active ? '生效中' : '已失效'}<small>›</small>
        </span>
      </div>
      <div class="ip-line">签约站点：${r.station}</div>
      <div class="ip-line">确认时间：${confirm}</div>
      <div class="ip-line">生效周期：${period}</div>
    </div>
  `;
    }
  ).join('')}</div>`;
}

// =========================================================
// 我的派单 (1:1 aligned to f_099 & f_106)
// =========================================================
const DISPATCH_FAQS = [
  { q: '如何接到更多单', a: '保持在线时长、优先停靠单量热力图高单区，并保持高准时率与低拒单率，系统会优先派发顺路单。' },
  { q: '为什么派给别人，不派给我', a: '系统会综合评估当前位置距离、背单顺路程度、预计超时风险与派单分，将订单派给综合最优骑士。' },
  { q: '为什么派单的取货距离远', a: '当附近商家出餐集中或周边空闲运力较少时，系统会扩大调度半径以保障整体单量供给。' },
  { q: '为什么手上的单没完成，又派新单', a: '系统检测到新订单与您当前配送路线高度顺路且时间充裕，合并顺路派单可帮您提升单位小时收入。' }
];
let dispatchFaqOpen = -1;

function toggleDispatchFaq(idx) {
  dispatchFaqOpen = dispatchFaqOpen === idx ? -1 : idx;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderDispatchHtml(state.rider);
}

function renderDispatchHtml(r) {
  const faqHtml = DISPATCH_FAQS.map((item, idx) => {
    const open = dispatchFaqOpen === idx;
    return `
      <div class="dp-faq-item" onclick="toggleDispatchFaq(${idx})">
        <div class="dp-faq-q">
          <span>${item.q}</span>
          <svg class="dp-faq-arrow${open ? ' open' : ''}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8C9199" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </div>
        ${open ? `<div class="dp-faq-a">${item.a}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="dp-wrap">
      <!-- Card 1: Score Ring & Metrics -->
      <div class="dp-card dp-card-top">
        <div class="dp-score-row">
          <div class="dp-ring-box" onclick="showToast('当前派单分 ' + r.dispatchScore + '，位列区域前 10%')" data-lp="rider:dispatchScore">
            <svg viewBox="0 0 120 120" width="106" height="106">
              <defs>
                <linearGradient id="dpBlueGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#0052FF"/>
                  <stop offset="100%" stop-color="#408BFF"/>
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="52" fill="none" stroke="#EDEFF2" stroke-width="4.2"/>
              <circle cx="60" cy="60" r="52" fill="none" stroke="url(#dpBlueGrad)" stroke-width="4.8" stroke-linecap="round" stroke-dasharray="78 327" transform="rotate(85 60 60)"/>
            </svg>
            <div class="dp-ring-center">
              <div class="dp-ring-num">${r.dispatchScore}</div>
              <div class="dp-ring-lbl">派单分 ›</div>
            </div>
          </div>
          <div class="dp-kv-list">
            <div class="dp-kv" data-lp="dispatch:rankPct"><span>派单分排名</span><b>${(state.dispatchMeta && state.dispatchMeta.rankPct) || '前10%'}</b></div>
            <div class="dp-kv" data-lp="rider:todayOrders"><span>今日派单</span><b>${Number(r.todayOrders || 0)}单</b></div>
            <div class="dp-kv" data-lp="dispatch:todayOnline"><span>今日上线</span><b>${(state.dispatchMeta && state.dispatchMeta.todayOnline) || '0小时0分'}</b></div>
          </div>
        </div>
        <div class="dp-status-bar">正常派单中，正在持续为您派单</div>
      </div>

      <!-- Card 2: Time Slot Dispatch -->
      <div class="dp-card">
        <div class="dp-sec-head">
          <span class="dp-sec-title">时段派单 (00:00~02:00)</span>
          <span class="dp-sec-link" onclick="showToast('今日全天 12 个派单时段数据正常')">今日所有时段 ›</span>
        </div>
        <div class="dp-slot-grid">
          <div class="dp-slot-col" data-lp="dispatch:slotOrders">
            <div class="dp-slot-lbl">时段派单</div>
            <div class="dp-slot-val"><b>${(state.dispatchMeta && state.dispatchMeta.slotOrders) || 0}</b><span>单</span></div>
          </div>
          <div class="dp-slot-col" data-lp="dispatch:slotOnline">
            <div class="dp-slot-lbl">时段上线</div>
            <div class="dp-slot-val"><b>${(state.dispatchMeta && state.dispatchMeta.slotH) || 0}</b><span>小时</span><b>${(state.dispatchMeta && state.dispatchMeta.slotM) || 0}</b><span>分</span></div>
          </div>
        </div>
        <div class="dp-encourage">
          <div class="dp-enc-txt">非常棒！你的派单分在当前区域排名靠前，请耐心等待派单哦~</div>
          <img class="dp-enc-img" src="./assets/orig/dispatch-rider.png" alt="骑士">
        </div>
      </div>

      <!-- Card 3: Dispatch Rules Comparison Table -->
      <div class="dp-card">
        <div class="dp-sec-title">派单规则</div>
        <div class="dp-rule-desc">
          系统会派单给最适合接这单的骑士，核心有三个评价标准：<b>超时风险低、更顺路、派单分高。</b>人工不可干预哦！
        </div>
        <div class="dp-table">
          <div class="dp-col dp-col-l">
            <div class="dp-td dp-th-l">被派单骑士</div>
            <div class="dp-td dp-td-l"><b>超时风险低</b><span>保障订单准时达</span></div>
            <div class="dp-td dp-td-l dp-alt"><b>更顺路</b><span>骑手省路配送快</span></div>
            <div class="dp-td dp-td-l"><b>派单分高</b><span>高分骑士权益</span></div>
          </div>
          <div class="dp-col dp-col-r">
            <div class="dp-td dp-th-r">其他骑士</div>
            <div class="dp-td dp-td-r">可能超时</div>
            <div class="dp-td dp-td-r dp-alt">不太顺路</div>
            <div class="dp-td dp-td-r">派单分低</div>
          </div>
        </div>
      </div>

      <!-- Card 4: FAQ Accordion -->
      <div class="dp-card">
        <div class="dp-sec-title" style="margin-bottom:6px;">常见问题</div>
        ${faqHtml}
      </div>
    </div>
  `;
}

// =========================================================
// 排班页右上角 ... 气泡菜单 (1:1 aligned to f_036) & 我的请假 (1:1 aligned to f_039)
// =========================================================
let schMenuOpen = false;

function toggleScheduleMenu(force) {
  schMenuOpen = typeof force === 'boolean' ? force : !schMenuOpen;
  let mask = document.getElementById('sch-pop-mask');
  let pop = document.getElementById('sch-pop-menu');
  if (!schMenuOpen) {
    if (mask) mask.remove();
    if (pop) pop.remove();
    return;
  }
  const viewPage = document.getElementById('view-page');
  if (!viewPage) return;
  if (!mask) {
    mask = document.createElement('div');
    mask.id = 'sch-pop-mask';
    mask.className = 'sch-pop-mask';
    mask.onclick = () => toggleScheduleMenu(false);
    viewPage.appendChild(mask);
  }
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'sch-pop-menu';
    pop.className = 'sch-pop-menu';
    pop.innerHTML = `
      <div class="sch-pop-arrow"></div>
      <div class="sch-pop-item" onclick="toggleScheduleMenu(false); openPage('leave');">请假</div>
      <div class="sch-pop-div"></div>
      <div class="sch-pop-item" onclick="toggleScheduleMenu(false); showToast('排班说明：每个达标时段可获得对应出勤分');">说明</div>
    `;
    viewPage.appendChild(pop);
  }
}

const LEAVE_TABS = ['待审批', '已通过', '未通过', '已撤回'];
let leaveTabIdx = 0;

function switchLeaveTab(idx) {
  leaveTabIdx = idx;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderLeaveHtml();
}

function renderLeaveHtml() {
  const tabsHtml = LEAVE_TABS.map(
    (lbl, i) => `
      <div class="lv-tab${i === leaveTabIdx ? ' on' : ''}" onclick="switchLeaveTab(${i})">
        <span>${lbl}</span>
        ${i === leaveTabIdx ? '<i class="lv-tab-line"></i>' : ''}
      </div>
    `
  ).join('');

  return `
    <div class="lv-wrap">
      <div class="lv-tabs">${tabsHtml}</div>
      <div class="lv-body">
        <div class="lv-empty">暂无更多记录</div>
      </div>
      <div class="lv-footer">
        <button class="lv-btn" onclick="showToast('正在联系 ${state.rider.station} 站长（138****6608）')">联系站长</button>
      </div>
    </div>
  `;
}

// =========================================================
// 月度统计 (1:1 aligned to f_067 & f_073)
// =========================================================
const MONTHLY_STATS_DATA = {
  this: {
    done: 473, timeout: 3, fraud: 0, severeTimeout: 0, cancel: 0,
    vArrive: 15, vPick: 8, vDeliver: 3,
    fLoc: 0, fSlow: 0, fNoAns: 0, fAddr: 0,
    onTime: '99.37', avgMin: 23
  },
  last: {
    done: 1682, timeout: 5, fraud: 0, severeTimeout: 0, cancel: 1,
    vArrive: 9, vPick: 4, vDeliver: 2,
    fLoc: 0, fSlow: 0, fNoAns: 0, fAddr: 0,
    onTime: '99.70', avgMin: 22
  }
};
let msPeriod = 'this';
let msDropOpen = false;

function toggleMsDropdown(force) {
  msDropOpen = typeof force === 'boolean' ? force : !msDropOpen;
  let mask = document.getElementById('ms-drop-mask');
  let pop = document.getElementById('ms-drop-menu');
  if (!msDropOpen) {
    if (mask) mask.remove();
    if (pop) pop.remove();
    return;
  }
  const viewPage = document.getElementById('view-page');
  if (!viewPage) return;
  mask = document.createElement('div');
  mask.id = 'ms-drop-mask';
  mask.className = 'sch-pop-mask';
  mask.onclick = () => toggleMsDropdown(false);
  viewPage.appendChild(mask);

  pop = document.createElement('div');
  pop.id = 'ms-drop-menu';
  pop.className = 'ms-drop-menu';
  pop.innerHTML = `
    <div class="ms-drop-item${msPeriod === 'this' ? ' on' : ''}" onclick="selectMsPeriod('this')">本月</div>
    <div class="ms-drop-div"></div>
    <div class="ms-drop-item${msPeriod === 'last' ? ' on' : ''}" onclick="selectMsPeriod('last')">上月</div>
  `;
  viewPage.appendChild(pop);
}

function selectMsPeriod(p) {
  msPeriod = p;
  toggleMsDropdown(false);
  const actionEl = document.getElementById('pg-action');
  if (actionEl) actionEl.innerHTML = `<span class="ms-month-btn">${msPeriod === 'this' ? '本月' : '上月'} <small>▾</small></span>`;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderMonthlyStatsHtml();
}

function renderMonthlyStatsHtml() {
  const ov = (state.monthlyStatsOverrides && state.monthlyStatsOverrides[msPeriod]) || {};
  const d = { ...MONTHLY_STATS_DATA[msPeriod], ...ov };
  return `
    <div class="ms-wrap">
      <div class="ms-notice">
        <svg class="ms-notice-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666666" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
        </svg>
        <div class="ms-notice-txt">因系统服务升级，数据会存在延迟。请转排行榜/违规申诉明细等服务中查看相关单量统计。</div>
      </div>

      <div class="ms-panel">
        <!-- Section 1: 单量 -->
        <div class="ms-sec">
          <div class="ms-sec-head">
            <span class="ms-sec-title">单量</span>
            <span class="ms-sec-link" onclick="showToast('统计口径：含本月已妥投及异常取消订单')">查看说明 ›</span>
          </div>
          <div class="ms-grid-3 ms-vol-grid">
            <div class="ms-col" data-lp="ms:done">
              <div class="ms-num"><b>${d.done}</b><span>单</span></div>
              <div class="ms-lbl">已完成</div>
            </div>
            <div class="ms-col ms-sub-col">
              <div class="ms-sub-row" data-lp="ms:timeout"><em class="red">${d.timeout}</em> 单超时</div>
              <div class="ms-sub-row" data-lp="ms:fraud"><em>${d.fraud}</em> 单欺诈</div>
              <div class="ms-sub-row" data-lp="ms:severeTimeout"><em>${d.severeTimeout}</em> 单严重超时</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:cancel">
              <div class="ms-num muted"><b>${d.cancel}</b><span>单</span></div>
              <div class="ms-lbl">异常取消</div>
            </div>
          </div>
        </div>

        <!-- Section 2: 违规操作 -->
        <div class="ms-sec">
          <div class="ms-sec-head">
            <span class="ms-sec-title">违规操作</span>
            <span class="ms-sec-link" onclick="showToast('可在违规申诉中心查看每笔到店/取货/送达明细')">查看明细 ›</span>
          </div>
          <div class="ms-grid-3">
            <div class="ms-col" data-lp="ms:vArrive">
              <div class="ms-num red"><b>${d.vArrive}</b><span>单</span></div>
              <div class="ms-lbl">违规到店</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:vPick">
              <div class="ms-num red"><b>${d.vPick}</b><span>单</span></div>
              <div class="ms-lbl">违规取货</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:vDeliver">
              <div class="ms-num red"><b>${d.vDeliver}</b><span>单</span></div>
              <div class="ms-lbl">违规送达</div>
            </div>
          </div>
        </div>

        <!-- Section 3: 虚假报备 -->
        <div class="ms-sec">
          <div class="ms-sec-head">
            <span class="ms-sec-title">虚假报备</span>
            <span class="ms-sec-link" onclick="showToast('本月暂无虚假报备记录，继续保持！')">查看明细 ›</span>
          </div>
          <div class="ms-grid-4">
            <div class="ms-col" data-lp="ms:fLoc">
              <div class="ms-num muted"><b>${d.fLoc}</b><span>单</span></div>
              <div class="ms-lbl">用户定位不准</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:fSlow">
              <div class="ms-num muted"><b>${d.fSlow}</b><span>单</span></div>
              <div class="ms-lbl">出餐慢</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:fNoAns">
              <div class="ms-num muted"><b>${d.fNoAns}</b><span>单</span></div>
              <div class="ms-lbl">联系不上用户</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:fAddr">
              <div class="ms-num muted"><b>${d.fAddr}</b><span>单</span></div>
              <div class="ms-lbl">用户修改地址</div>
            </div>
          </div>
        </div>

        <!-- Section 4: 配送质量 -->
        <div class="ms-sec ms-sec-last">
          <div class="ms-sec-head">
            <span class="ms-sec-title">配送质量</span>
            <span class="ms-sec-link" onclick="showToast('准时率 = 准时送达单量 / 总已完成单量')">查看说明 ›</span>
          </div>
          <div class="ms-grid-2">
            <div class="ms-col" data-lp="ms:onTime">
              <div class="ms-num"><b>${d.onTime}</b><span>%</span></div>
              <div class="ms-lbl">配送准时率</div>
            </div>
            <div class="ms-col ms-border-l" data-lp="ms:avgMin">
              <div class="ms-num"><b>${d.avgMin}</b><span>分钟</span></div>
              <div class="ms-lbl">平均配送时长</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// 完单英雄榜 (1:1 aligned to f_119)
// =========================================================
const RANK_BOARD_DATA = {
  day: {
    colLabel: '日订单',
    myOrders: 57,
    myRank: 34,
    list: [
      { rank: 1, name: '*洋', tier: '七星星辰', orders: 94 },
      { rank: 2, name: '*锐', tier: '九星王者', orders: 84 },
      { rank: 3, name: '*凯歌', tier: '七星星辰', orders: 82 },
      { rank: 4, name: '*铭皓', tier: '八星天枢', orders: 81 },
      { rank: 5, name: '*正男', tier: '六星辉煌', orders: 80 },
      { rank: 6, name: '*学丽', tier: '八星天枢', orders: 77 },
      { rank: 7, name: '*海涛', tier: '七星星辰', orders: 75 },
      { rank: 8, name: '*志刚', tier: '八星天枢', orders: 72 }
    ]
  },
  week: {
    colLabel: '周订单',
    myOrders: 398,
    myRank: 29,
    list: [
      { rank: 1, name: '*洋', tier: '七星星辰', orders: 612 },
      { rank: 2, name: '*锐', tier: '九星王者', orders: 589 },
      { rank: 3, name: '*凯歌', tier: '七星星辰', orders: 564 },
      { rank: 4, name: '*铭皓', tier: '八星天枢', orders: 541 },
      { rank: 5, name: '*正男', tier: '六星辉煌', orders: 528 },
      { rank: 6, name: '*学丽', tier: '八星天枢', orders: 503 }
    ]
  },
  month: {
    colLabel: '月订单',
    myOrders: 1682,
    myRank: 34,
    list: [
      { rank: 1, name: '*洋', tier: '七星星辰', orders: 2418 },
      { rank: 2, name: '*锐', tier: '九星王者', orders: 2305 },
      { rank: 3, name: '*凯歌', tier: '七星星辰', orders: 2219 },
      { rank: 4, name: '*铭皓', tier: '八星天枢', orders: 2140 },
      { rank: 5, name: '*正男', tier: '六星辉煌', orders: 2088 },
      { rank: 6, name: '*学丽', tier: '八星天枢', orders: 1974 }
    ]
  }
};
let rankTab = 'day';

function switchRankTab(t) {
  rankTab = t;
  const bodyEl = document.getElementById('pg-body');
  if (bodyEl) bodyEl.innerHTML = renderStationRankHtml(state.rider);
}

function renderStationRankHtml(r) {
  const board = RANK_BOARD_DATA[rankTab];
  const rov = state.rankOverrides || {};
  const rowsHtml = board.list
    .map((item, idx) => {
      const badgeHtml =
        item.rank <= 3
          ? `<img class="rk-crown" src="./assets/orig/rank-crown-${item.rank}.png" alt="${item.rank}">`
          : `<span class="rk-num-badge">${item.rank}</span>`;
      const ordVal = rov[`${rankTab}:${idx}`] !== undefined ? rov[`${rankTab}:${idx}`] : item.orders;
      return `
        <div class="rk-row">
          <div class="rk-c-rank">${badgeHtml}</div>
          <div class="rk-c-user">
            <div class="rk-u-name">${item.name}</div>
            <div class="rk-u-tier">${item.tier}</div>
          </div>
          <div class="rk-c-ord" data-lp="rank-row:${rankTab}:${idx}"><b>${ordVal}</b><span>单</span></div>
        </div>
      `;
    })
    .join('');

  const myRankNum = String(r.rank || 'No.34').replace(/^No\./i, '') || board.myRank;
  const myOrdVal = rov[`me:${rankTab}`] !== undefined ? rov[`me:${rankTab}`] : board.myOrders;
  const myBestVal = rov.best !== undefined ? rov.best : 103;
  return `
    <div class="rk-wrap">
      <div class="rk-hero">
        <div class="rk-nav">
          <button class="rk-back" onclick="back()" aria-label="返回">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2329" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button class="rk-hist-btn" onclick="showToast('近 30 日历史最高排名：站点 No.12')">我的历史榜</button>
        </div>
        <div class="rk-hero-main">
          <div class="rk-hero-left">
            <div class="rk-hero-title">完单英雄榜</div>
            <div class="rk-hero-pill" onclick="showToast('完单英雄榜按站点专送骑士有效完单量实时统计')">
              <span>吴忠利通站/专送骑士</span>
              <i>|</i>
              <span>统计规则 ›</span>
            </div>
          </div>
          <img class="rk-trophy" src="./assets/orig/rank-trophy.png" alt="奖杯">
        </div>
      </div>

      <div class="rk-card">
        <div class="rk-tabs">
          <div class="rk-tab${rankTab === 'day' ? ' on' : ''}" onclick="switchRankTab('day')"><span>今日榜</span>${rankTab === 'day' ? '<i></i>' : ''}</div>
          <div class="rk-tab${rankTab === 'week' ? ' on' : ''}" onclick="switchRankTab('week')"><span>周榜</span>${rankTab === 'week' ? '<i></i>' : ''}</div>
          <div class="rk-tab${rankTab === 'month' ? ' on' : ''}" onclick="switchRankTab('month')"><span>月榜</span>${rankTab === 'month' ? '<i></i>' : ''}</div>
        </div>
        <div class="rk-update-bar">数据更新至2026.12.09 00:38</div>
        <div class="rk-th">
          <span class="rk-th-rank">排名</span>
          <span class="rk-th-user">骑士姓名(段位)</span>
          <span class="rk-th-ord">${board.colLabel}</span>
        </div>
        <div class="rk-list">${rowsHtml}</div>
      </div>

      <div class="rk-footer">
        <div class="rk-me-rank" data-lp="rider:rank"><span class="rk-num-badge">${myRankNum}</span></div>
        <div class="rk-me-info">
          <div class="rk-me-name" data-lp="rider:name">${r.name}</div>
          <div class="rk-me-tier">${r.tier}</div>
          <div class="rk-me-best" onclick="showToast('单日最高纪录：2026年11月15日 完成 ' + ${myBestVal} + ' 单')" data-lp="rank-best">单日最高${myBestVal}单 <span class="rk-q-ico">?</span></div>
        </div>
        <div class="rk-me-ord" data-lp="rank-me:${rankTab}"><b>${myOrdVal}</b><span>单</span></div>
        <button class="rk-share-btn" onclick="showToast('已生成完单英雄榜战绩海报，可分享至微信')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          <span>分享</span>
        </button>
      </div>
    </div>
  `;
}

// Instant initial render when ?view=... is passed
if (typeof initView !== 'undefined' && initView === 'schedule') {
  const mParam = parseInt(params.get('month') || '', 10);
  const dParam = parseInt(params.get('day') || '', 10);
  if (mParam >= 1 && mParam <= 12) schMonth = mParam;
  if (dParam >= 1 && dParam <= getDaysInMonth(SCH_YEAR, schMonth)) schSelectedDay = dParam;
  if (params.get('expanded') === '1') schExpanded = true;
  openPage('schedule');
  if (params.get('menu') === '1') toggleScheduleMenu(true);
} else if (typeof initView !== 'undefined' && ['profile', 'wallet-history', 'income-plan', 'dispatch', 'leave', 'monthly-stats', 'station-rank'].includes(initView)) {
  openPage(initView);
}
