// Rich interactive sub-pages for every clickable entry on Workbench & APK Catalog
let parsedCatalogCache = null;
let catalogCategory = '全部';
let catalogQuery = '';
let chatMessages = [
  { role: 'bot', text: '您好，我是蜂鸟骑士专属小饿助手。请问有什么配送、账单或设备问题需要帮助？' }
];

function openPage(pageId) {
  const titleEl = document.getElementById('pg-title');
  const bodyEl = document.getElementById('pg-body');
  const actionEl = document.getElementById('pg-action');
  actionEl.textContent = '';
  actionEl.onclick = null;

  const r = state.rider;
  const pages = {
    'station-rank': {
      title: '站点排名',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">${r.station} · 本月综合排名</div>
          <div class="detail-hero-num">${r.rank}</div>
          <div class="detail-hero-sub">超越本站 68% 骑士 · 距前 50 仅差 18 单</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">本站排行榜（前 5 名 + 我的位置）</div>
          <div class="kv-row"><span class="k">🥇 No.1 张伟强</span><span class="v">1,892 单</span></div>
          <div class="kv-row"><span class="k">🥈 No.2 马志刚</span><span class="v">1,810 单</span></div>
          <div class="kv-row"><span class="k">🥉 No.3 王建军</span><span class="v">1,745 单</span></div>
          <div class="kv-row"><span class="k">No.56 刘海涛</span><span class="v">1,126 单</span></div>
          <div class="kv-row" style="background:#fff8ee;margin:4px -10px;padding:8px 10px;border-radius:8px;">
            <span class="k" style="color:#b8863b;font-weight:600;">${r.rank} ${r.name}（我）</span>
            <span class="v" style="color:#b8863b;font-weight:700;">1,108 单</span>
          </div>
          <div class="kv-row"><span class="k">No.58 赵明辉</span><span class="v">1,095 单</span></div>
        </div>
      `
    },
    medals: {
      title: '荣誉勋章',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">已点亮荣誉勋章</div>
          <div class="detail-hero-num">6 <span style="font-size:15px;color:#8c8f94;font-weight:400;">/ 9 枚</span></div>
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
      title: '我的派单分',
      html: () => `
        <div class="detail-hero">
          <div class="detail-hero-label">当前派单分（高于本站 89% 骑士）</div>
          <div class="detail-hero-num">${r.dispatchScore}</div>
          <div class="detail-hero-sub">系统已为你开启「优质顺路单优先派发」</div>
        </div>
        <div class="sec-card">
          <div class="sec-title">分数构成</div>
          <div class="kv-row"><span class="k">履约准时分</span><span class="v pos">+520</span></div>
          <div class="kv-row"><span class="k">出勤稳定分</span><span class="v pos">+384</span></div>
          <div class="kv-row"><span class="k">顾客满意度分</span><span class="v pos">+310</span></div>
          <div class="kv-row"><span class="k">九星王者段位加成</span><span class="v pos">+200</span></div>
        </div>
        <div class="sec-card">
          <div class="sec-title">派单偏好设置</div>
          <div class="kv-row"><span class="k">接全部指派单（单量更多）</span><span class="v pos">已开启</span></div>
          <div class="kv-row"><span class="k">自动刷新抢单大厅</span><span class="v pos">已开启</span></div>
          <div class="kv-row"><span class="k">同时最大背单量</span><span class="v">6 单</span></div>
        </div>
      `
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
          <button class="order-btn" style="margin-top:14px;" onclick="showToast('演示模式：已加入骑士装备购物车')">一键领券选购</button>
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
      title: '我的排班',
      html: () => `
        <div class="sec-card">
          <div class="sec-title">本周排班表（${r.station}）</div>
          <div class="kv-row"><span class="k">周一（12.07 今日）</span><span class="v pos">09:00-21:00 · 正常出勤</span></div>
          <div class="kv-row"><span class="k">周二（12.08）</span><span class="v">09:00-21:00</span></div>
          <div class="kv-row"><span class="k">周三（12.09）</span><span class="v">09:00-21:00</span></div>
          <div class="kv-row"><span class="k">周四（12.10）</span><span class="v" style="color:#0095ff;">调休</span></div>
          <div class="kv-row"><span class="k">周五（12.11）</span><span class="v">09:00-21:00</span></div>
          <div class="kv-row"><span class="k">周六（12.12）</span><span class="v">09:00-21:30（高峰班）</span></div>
          <div class="kv-row"><span class="k">周日（12.13）</span><span class="v">09:00-21:30（高峰班）</span></div>
          <button class="order-btn" style="margin-top:14px;" onclick="showToast('已提交调休申请，等待站长审批')">申请调休 / 换班</button>
        </div>
      `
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
          <button class="order-btn" style="margin-top:12px;" onclick="showToast('已打开扫码开柜相机（演示模式）')">扫码存餐 / 取件</button>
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
  bodyEl.innerHTML = def.html();
  go('page');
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
