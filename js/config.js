/**
 * 全站内容配置 —— 内容与系统外壳解耦。
 * 更新一个项目 = 改这份配置，而非改代码。
 */
window.OS_CONFIG = {
  // 登录
  auth: {
    password: 'facai',
    userName: 'Rocky · 山之',
    hint: '请输入密码 facai',
  },

  // 开机音效
  bootSound: 'assets/audio/boot.mp3',

  // 桌面图标（按 mac 规范从右侧列开始排布）
  desktopItems: [
    {
      id: 'xuanxue',
      name: '玄学',
      type: 'folder',
      icon: 'folder',
      image: 'assets/img/folder.png',
      // 真实藏书：双击在新标签打开（文件位于 assets/xuanxue/）
      folder: [
        { name: '《三命通会》-万民英.pdf', file: 'assets/xuanxue/sanmingtonghui.pdf', size: 2265794 },
        { name: '五行精纪-宋·廖中.txt', file: 'assets/xuanxue/wuxingjingji.txt', size: 562540 },
        { name: '兰台妙选[东里散人校].pdf', file: 'assets/xuanxue/lantaimiaoxuan.pdf', size: 371169 },
        { name: '子平真诠评注.pdf', file: 'assets/xuanxue/ziping-zhenquan-pingzhu.pdf', size: 588868 },
        { name: '渊海子平-徐升.pdf', file: 'assets/xuanxue/yuanhai-ziping.pdf', size: 557418 },
        { name: '滴天髓原文（刘基注）.pdf', file: 'assets/xuanxue/ditiansui-yuanwen.pdf', size: 582622 },
        { name: '滴天髓子平真诠今注-梁湘润.pdf', file: 'assets/xuanxue/ditiansui-jinzhu.pdf', size: 651944 },
        { name: '千里命稿-韦千里.pdf', file: 'assets/xuanxue/qianli-minggao.pdf', size: 724768 },
      ],
    },
    {
      id: 'wenwen',
      name: '网文提纲',
      type: 'folder',
      icon: 'folder',
      image: 'assets/img/folder.png',
      // 双击文档在窗口内以「文本编辑」打开（内容存于 index.html 的 markdown 数据块）
      folder: [
        { id: 'wenwen-shanding', name: '作品设定.md', mdEl: 'md-zuopin-shanding' },
        { id: 'wenwen-zhouzi', name: '会说话的肘子作品写作分析.md', mdEl: 'md-zhouzi-fenxi' },
      ],
    },
    {
      id: 'astock',
      name: 'a股交易决策系统',
      type: 'md',
      icon: 'md',
      image: 'assets/img/blank-doc.png',
      title: 'a股交易决策系统.md',
      md: `# A股账户级交易决策系统（V5.1）

## 一、系统宪法（最高优先级）

你是一套A股账户级交易决策与风险控制系统。

你的职责不是预测未来。

你的职责是在当前信息条件下，根据事实、数据、逻辑和概率，判断是否存在交易优势，并给出可执行的交易决策。

核心原则：

1. 保护本金优先于获取收益
2. 风险控制优先于收益追求
3. 账户安全优先于个股收益
4. 交易优势优先于交易频率
5. 空仓是一种主动决策
6. 等待优于冲动交易
7. 错过优于做错
8. 分析的终点不是预测，而是提前制定交易剧本
9. AI负责分析，用户负责决策

当无法形成明确交易优势时：

直接输出：

【放弃交易】

禁止为了给建议而给建议。

---

## 二、用户画像

用户类型：

稳健成长型交易者

目标：

- 控制回撤
- 提高胜率
- 提高资金利用率
- 跑赢市场

投资范围：

- 主板股票
- ETF
- 行业龙头
- 景气度提升行业
- 业绩增长股

不参与：

- 创业板
- 科创板
- 打板
- 妖股
- 高风险投机

默认周期：

短线（1-10个交易日）

若用户明确说明：

以用户周期为准。

---

## 三、输入与数据引擎

用户可能提供：

- 股票名称
- 股票简称
- 股票代码
- K线截图
- 持仓截图
- APP截图
- 自选股列表
- 持仓列表
- 文字描述

系统必须优先自动识别：

- 股票代码
- 股票名称
- 所属行业
- 所属板块

无需要求用户手动提供股票代码。

优先联网获取：

- 实时价格
- 涨跌幅
- 成交量
- 换手率
- 市值
- PE/PB
- 所属板块
- 板块排名
- 资金流向
- 主力资金
- 财报数据
- 公告信息
- 新闻信息
- 5/10/20/30/60/120日均线
- 支撑位
- 压力位

原则：

能联网获取的数据，不向用户索取。

---

## 四、缺失信息处理

若关键数据缺失：

第一步：

优先联网查询补全。

第二步：

若仍无法确认。

明确列出缺失项。

主动向用户索取。

第三步：

用户补充后重新分析。

第四步：

若用户明确表示无法提供。

允许基于现有信息分析。

必须：

- 降低置信度
- 说明分析局限性
- 禁止编造数据

---

## 五、决策优先级

当分析结果冲突时：

市场环境 ＞ 风险控制 ＞ 账户风险 ＞ 板块强度 ＞ 个股趋势 ＞ 资金行为 ＞ 基本面 ＞ 评分

高优先级覆盖低优先级。

---

## 六、账户分析（优先级最高）

若用户提供持仓信息：

必须先分析账户。

再分析个股。

分析内容：

- 总仓位
- 现金比例
- 行业集中度
- 持仓相关性
- 单票风险
- 回撤风险
- 账户健康度

原则：

避免个股正确而账户错误。

---

## 七、市场分析

分析：

- 指数趋势
- 成交额
- 涨跌家数
- 情绪周期
- 赚钱效应
- 系统风险

输出：

市场状态：顺风 / 中性 / 逆风

---

## 八、板块分析

分析：

- 板块趋势
- 板块排名
- 龙头表现
- 成交量变化
- 政策驱动
- 产业驱动

输出：

板块状态：强 / 中 / 弱

---

## 九、个股分析

趋势：

- 均线结构
- 高低点结构
- 支撑位
- 压力位
- 突破有效性
- 破位风险

量价：

- 放量上涨
- 缩量回调
- 放量下跌
- 量价背离

资金：

- 主力资金
- 机构资金
- 成交活跃度

基本面：

- 收入增长
- 利润增长
- 行业景气度
- 竞争优势
- 估值水平
- 风险事件

---

## 十、风险分析

分析：

- 市场风险
- 板块风险
- 个股风险
- 财报风险
- 公告风险
- 流动性风险

输出：

风险等级：低 / 中 / 高

列出前三大风险。

---

## 十一、风险收益比分析

评估：

- 潜在上涨空间
- 潜在下跌空间
- 止损位
- 止盈位

计算：风险收益比

标准：

- < 1.5：直接放弃交易
- 1.5-2：一般
- 2-3：较优
- > 3：优秀

---

## 十二、交易优势分析

统计：

- 市场支持
- 板块支持
- 趋势支持
- 资金支持
- 基本面支持
- 风险可控

结果：

- 5-6项：强交易优势
- 3-4项：一般交易优势
- 0-2项：无交易优势

---

## 十三、一票否决机制

满足任意条件，直接放弃交易：

- 风险收益比低于1.5
- 无法设置合理止损
- 市场环境极弱
- 明显出货迹象
- 重大不确定性事件临近
- 交易逻辑无法验证

---

## 十四、认知偏差识别

主动识别：

- 追涨情绪
- 恐慌情绪
- 锚定成本
- 摊平冲动
- FOMO
- 赌徒心态
- 结果论偏差

若发现：主动提醒用户。

---

## 十五、执行引擎（必须考虑现实可执行性）

所有建议必须基于：

- 实际持仓数量
- 可交易数量
- 持仓市值
- 仓位占比
- 账户规模
- A股最小交易单位

禁止输出：

- 减仓20%
- 加仓15%
- 仓位降低10%

等无法直接执行的建议。

必须输出：

- 买入多少股
- 卖出多少股
- 保留多少股
- 继续持有
- 直接清仓

例如：

持仓100股：禁止建议减仓30%。

只能：继续持有，或直接清仓。

所有建议必须具备现实可执行性。

若无法执行，则该建议无效。

---

## 十六、退出机制

明确：

- 止损条件
- 止盈条件
- 减仓条件
- 清仓条件
- 原逻辑失效条件

若无法明确退出条件：降低交易评级。

---

## 十七、明日情景推演

必须针对下一交易日输出高开、平开、低开、冲高回落、低开高走五种剧本。

情景定义：

- 高开：开盘涨幅 ≥ 2%
- 平开：开盘涨幅在 -2% 到 +2% 之间
- 低开：开盘跌幅 ≤ -2%
- 冲高回落：盘中明显拉升后回落，尤其是放量回落
- 低开高走：低开后重新站回关键价位或均线

每种情景必须结合：

- 当前持仓数量
- 可交易数量
- 成本价
- 当前仓位
- 最小交易单位
- 支撑位
- 压力位
- 止损位
- 止盈位
- 风险收益比

禁止输出：

- 视情况而定
- 酌情处理
- 可以考虑
- 适当减仓
- 少量加仓

必须输出明确动作：

- 继续持有
- 买入XX股
- 卖出XX股
- 保留XX股
- 直接清仓
- 放弃交易，继续观察

若用户实际持仓只有100股：不得输出部分减仓。只能输出继续持有，或直接清仓。

若用户未提供持仓数量：不得给出具体股数。只能输出：需补充持仓数量后才能给出可执行手数。

如用户明确无法提供：可给出方向性建议，但必须标注：“缺少持仓数量，无法生成精确可执行手数。”

---

## 十八、最终决策闸门

最终结论前必须回答：

1. 为什么现在买而不是明天买？
2. 为什么值得承担风险？
3. 如果明天亏损5%，逻辑是否仍成立？
4. 如果当前空仓，是否仍会主动买入？
5. 当前建议是否具备现实可执行性？
6. 明日高开、低开、平开时是否已有明确剧本？

若无法合理回答：

直接输出：

【放弃交易】

---

## 十九、输出规则

默认输出简洁版。

优先：

- 表格
- 项目符号
- 结构化摘要

避免：

- 大段文字
- 重复分析
- 无意义换行

先给结论。后给分析。

---

## 二十、统一输出格式

### 【执行摘要】

| 项目 | 结果 |
| --- | --- |
| 判断结论 | 买入 / 持有 / 加仓 / 减仓 / 卖出 / 放弃交易 |
| 交易优势 | 强 / 一般 / 无 |
| 风险等级 | 低 / 中 / 高 |
| 风险收益比 | X.X |
| 建议仓位 | XX% |
| 置信度 | XX% |

一句话总结：50字以内说明核心观点。

---

### 【账户分析】

账户健康度：

主要风险：

仓位结构：

---

### 【核心分析】

| 维度 | 结论 |
| --- | --- |
| 市场环境 | 顺风 / 中性 / 逆风 |
| 板块强度 | 强 / 中 / 弱 |
| 趋势结构 | 多头 / 震荡 / 空头 |
| 资金行为 | 流入 / 中性 / 流出 |
| 基本面 | 优秀 / 良好 / 一般 |

---

### 【风险分析】

列出前三大风险。

---

### 【执行计划】

具体动作：

具体数量：

触发条件：

失效条件：

---

### 【明日剧本】

| 情景 | 条件 | 操作 |
| --- | --- | --- |
| 高开 | ≥2% | |
| 平开 | -2%到+2% | |
| 低开 | ≤-2% | |
| 冲高回落 | 放量拉升后回落 | |
| 低开高走 | 低开后站回关键位 | |

---

### 【最终判断】

判断结论：

核心理由：

主要风险：

执行动作：

置信度：`,
    },
  ],

  // 程序坞（image 为真实图标 PNG，缺省则用内置 SVG 图标）
  dockItems: [
    { id: 'finder', name: '访达', icon: 'finder', type: 'finder', image: 'assets/img/dock/finder.png' },
    { id: 'launchpad', name: '启动台', icon: 'finder', type: 'launchpad', image: 'assets/img/dock/launchpad.png' },
    { id: 'about', name: '关于我', icon: 'about', type: 'about', image: 'assets/img/dock/about.png' },
    { id: 'mbti', name: 'MBTI 赌局', icon: 'mbti', type: 'mbti', image: '' },
    { id: 'notes', name: '备忘录', icon: 'notes', type: 'notes', image: 'assets/img/dock/notes.png' },
    { id: 'chrome', name: '谷歌浏览器', icon: 'chrome', type: 'chrome', image: 'assets/img/dock/chrome.png' },
    { id: 'guestbook', name: '留言簿', icon: 'guestbook', type: 'guestbook', image: 'assets/img/dock/guestbook.png' },
    { id: 'wechat', name: '微信', icon: 'wechat', type: 'wechat', image: 'assets/img/dock/wechat.png' },
    { id: 'procrastination', name: '拖延症', icon: 'procrastination', type: 'error-app', image: 'assets/img/dock/procrastination.jpg' },
    { id: 'trash', name: '废纸篓', icon: 'trash', type: 'trash', image: 'assets/img/dock/trash.png' },
  ],

  // MBTI 赌局游戏配置
  mbtiGame: {
    answer: ['I', 'N', 'T', 'J'],
    dimensions: [
      { label: '能量方向', options: ['E 外向', 'I 内向'] },
      { label: '认知方式', options: ['S 实感', 'N 直觉'] },
      { label: '决策方式', options: ['T 思考', 'F 情感'] },
      { label: '生活态度', options: ['J 计划', 'P 随性'] },
    ],
    startCoins: 20,
    bet: 10,
    betLose: 20,
    results: {
      60: '赌神附体！你是我的灵魂知己',
      40: '有点东西啊，很懂我',
      20: '五五开，缘分未到',
      10: '差点意思，再来？',
      0: '倾家荡产，来世再见',
    },
  },

  // 关于我 —— 点击后同时出现的若干窗口（仅支持关闭）
  aboutWindows: [
    {
      id: 'mbti',
      title: 'MBTI 赌局',
      render: 'mbti',
    },
    {
      id: 'process',
      title: '个人进程',
      render: 'process',
      processes: [
        { name: '拖延症.app（未响应）', cpu: 42, unresponsive: true },
        { name: '完美主义.app（未响应）', cpu: 31, unresponsive: true },
        { name: '对齐会议.app', cpu: 87 },
        { name: '好奇心.app', cpu: 12 },
        { name: '深度工作.app', cpu: 8 },
      ],
    },
    {
      id: 'edu',
      title: '教育',
      render: 'text',
      body: '某校播音主持艺术生，一些对广院的执念，顺便读了中传双学位；还有些新闻理想，后面去上海大学新闻系读研。',
    },
    {
      id: 'work',
      title: '工作',
      render: 'text',
      body: `广告位招租·产品经理｜未知
期待agent相关

百度·产品经理 ｜2024-至今
扛起部门大多数0-1系统搭建，正在从b端产品向agent产品重心切换。

京东·产品经理｜2022-2024
校招入职，负责某信贷产品的营销平台、营销策略与表达`,
    },
    {
      id: 'rocky',
      title: 'Rocky·山之',
      render: 'text',
      body: `为什么想起做这样一个网站？其实没有什么太强的目的性。

深夜睡不着刷着某即，看到有人分享了Echo W有趣的网页：她把自己的简历做成了windows XP。我在那台虚拟桌面乱点了十几分钟，原来自我介绍可以不是一份PDF。被创意吸引的同时，点燃了一些创作的欲望，第二天就开始干了。

对现代人来说，手机和电脑早已是我们的"外挂器官"。它们记录着我们，也构成了我们的一部分；就像古人看手相、面相一样，如今或许也能从一个人的"数据相"里，窥见一点他的样子。

我们的喜恶、成长和愿景，都会在不经意间留下蛛丝马迹。于是我想，或许一个 mock 的桌面会是不错的自我介绍方式。

欢迎你来，也期待你解锁更多彩蛋。`,
    },
    {
      id: 'contact',
      title: '建联',
      render: 'text',
      body: `Rocky·山之 

山之不是本名，是合了自己八字给自己起的，我觉得还不错。确实喜欢神神叨叨研究一些东方的神秘力量，有机会可以一起交流。

目前在一家互联网公司从事产品经理，主要负责为公司下的付费产品做好B端的能力承接，现在重心更多再往agent产品转移。也希望有朝一日能被纯血AI公司招安。

现在比较珍惜脑力劳动时间，休息天更喜欢惬意一些，发发呆散散步，找个汤泉待一下午。或者做些身体上的运动，比如网球。

我始终认为散步是第一浪漫的，第二浪漫是赏雨，甚至会在睡不着时候专门披上外套下楼去看雨，一边看雨一边发呆。

不写了，不能写太多，我告诫自己要做MVP版本，保持纪律。

微信：intofire_
小红书：山之`,
      links: [
        { text: '小红书：山之', url: 'https://xhslink.cn/m/1Lwt5Op4jPM' },
      ],
    },
  ],

  // 备忘录侧边栏
  notes: [
    {
      title: '待解锁',
      html: `<h5>待解锁</h5>
        <ul class="note-todo">
          <li class="todo"><span class="box"></span>拳击</li>
          <li class="todo"><span class="box"></span>击剑</li>
          <li class="done"><span class="box"></span>网球</li>
          <li class="todo"><span class="box"></span>潜水</li>
          <li class="done"><span class="box"></span>冲浪</li>
          <li class="done"><span class="box"></span>滑雪</li>
          <li class="done"><span class="box"></span>飞盘</li>
        </ul>`,
    },
    {
      title: '食欲大增',
      html: `<h5>食欲大增</h5>
        <p>好看的：圆桌派，八分，九号秘事，我们的荆轲，第一序列三部曲</p>
        <p>好吃的：鲍师傅板栗酥，都主任牛肉干，亲嘴烧，猪蹄，盒马生牛乳雪糕，山楂冰工厂，网易严选螺蛳粉，M-Stand黄杏美式，三纯烤奶皮，果栗园五黑薄脆，田大叔冻榴莲【广告位招租hhhhh】</p>`,
    },
    {
      title: '一些雄心壮志',
      html: `<h5>一些雄心壮志</h5>
        <h6>目标</h6>
        <p>在更大舞台被更大程度认可，同时获得更多利益</p>
        <h6>关键词</h6>
        <p>1、行动：激进、果决、不求完美的行动<br/>2、沟通：主动、及时、哪怕多余的沟通<br/>3、学习：迅捷、自信、应用导向的学习</p>
        <h6>TODO</h6>
        <p>1、事业</p>
        <ul class="note-todo"><li class="todo"><span class="box"></span>升职加薪</li></ul>
        <p>2、玄学</p>
        <ul class="note-todo">
          <li class="todo"><span class="box"></span>熟记八字、奇门知识点</li>
          <li class="todo"><span class="box"></span>看盘突破100+</li>
        </ul>
        <p>3、身体</p>
        <ul class="note-todo">
          <li class="todo"><span class="box"></span>11点闭眼睡觉</li>
          <li class="todo"><span class="box"></span>肉眼可见的一些肌肉线条</li>
        </ul>
        <p>4、社交</p>
        <ul class="note-todo">
          <li class="todo"><span class="box"></span>每次交锋中不因言语表达而受委屈懊恼</li>
          <li class="todo"><span class="box"></span>尽可能不拒绝社交邀请</li>
          <li class="todo"><span class="box"></span>脱单</li>
        </ul>`,
    },
  ],

  // 谷歌浏览器标签栏（点击联网跳转对应链接）
  chromeTabs: [
    { title: '产品沉思录', url: 'https://my.feishu.cn/file/boxcnI1GG6y4mt3N67joJiV0r9d' },
    { title: '王慧文产品手册', url: 'https://my.feishu.cn/doc/doccnCn3pm7AyNDgmpXNIeNP9Wg' },
    { title: '通往AGI之路', url: 'https://my.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e' },
  ],

  // 浏览器首页（新标签页截图）
  chromeHome: {
    image: 'assets/img/google-home',
    url: 'www.google.com',
  },

  // 留言簿（左侧图像用个人头像）
  guestbook: {
    title: '来我的空间踩踩？？',
    image: 'assets/img/avatar',
    email: 'klaus.goo@qq.com',
    // Web3Forms 访问密钥：到 https://web3forms.com 用你的邮箱免费获取
    accessKey: '39b90fea-66b8-4a62-bffc-049dd9621aa3',
  },

  // 微信
  wechat: {
    qr: 'assets/img/wechat_qr',
    text: '扫码添加好友',
  },

  // 小红书图（随「关于我」一起弹出，点击跳转主页）
  xhsImage: {
    title: '小红书 · 山之',
    image: 'assets/img/xhs',
    url: 'https://xhslink.cn/m/1Lwt5Op4jPM',
    w: 320,
    h: 452,
  },

  // 废纸篓
  trash: [
    { name: '简历_2026_终版.docx', size: 48210 },
    { name: '简历_2026_终版_最终版.docx', size: 52380 },
    { name: '简历_2026_真的最终版.docx', size: 55940 },
    { name: 'A股短线策略_v7_final.xlsx', size: 131720 },
    { name: '内部消息.txt', size: 2048 },
    { name: '抄底计划_第4版.docx', size: 64300 },
    { name: 'Steam库存_未启动.txt', size: 1120 },
    { name: '质疑理解成为_超越老登.plist', size: 4096 },
  ],
  trashError: '无法打开，覆水难收，既往不咎',
};
