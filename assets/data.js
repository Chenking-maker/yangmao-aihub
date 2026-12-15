/* 羊毛Hub 数据 — 演示兜底数据 + 活动清单 + 双12 日历
 * 接口联通后由 /api/feed、/api/search、/api/activities 实时替换；此文件仅离线兜底
 * 注意：不含任何佣金字段（前端不展示佣金）
 */
window.WOOL_DEMO = true;

window.PRODUCTS = [
  { id: "d001", tag: "9.9", icon: "🥛", title: "金典纯牛奶 250ml×12 整箱装 旗舰店", shop: "伊利旗舰店", sales: 12847, price: 69, endPrice: 39.9, coupon: 29, taoword: "¥demo01¥" },
  { id: "d002", tag: "9.9", icon: "🧻", title: "原木纯品抽纸 30包 家用整箱批发", shop: "洁柔居家专卖", sales: 52310, price: 24.9, endPrice: 9.9, coupon: 15, taoword: "¥demo02¥" },
  { id: "d003", tag: "9.9", icon: "🍫", title: "德芙巧克力礼盒装 520g 零食大礼包", shop: "德芙官方店", sales: 8932, price: 59.9, endPrice: 19.9, coupon: 40, taoword: "¥demo03¥" },
  { id: "d004", tag: "juhuasuan", icon: "👟", title: "回力男鞋秋季透气板鞋 男女同款", shop: "回力旗舰店", sales: 34120, price: 139, endPrice: 69, coupon: 70, taoword: "¥demo04¥" },
  { id: "d005", tag: "juhuasuan", icon: "🧥", title: "轻薄羽绒服 秋冬新款 多色可选", shop: "风尚男装旗舰", sales: 15680, price: 499, endPrice: 199, coupon: 300, taoword: "¥demo05¥" },
  { id: "d006", tag: "juhuasuan", icon: "🎧", title: "蓝牙耳机真无线 降噪超长续航", shop: "数码电子城", sales: 27650, price: 199, endPrice: 59, coupon: 140, taoword: "¥demo06¥" },
  { id: "d007", tag: "brand", icon: "🧴", title: "护肤精华 50ml 正装套装 清爽不黏腻", shop: "美妆旗舰店", sales: 9840, price: 329, endPrice: 169, coupon: 160, taoword: "¥demo07¥" },
  { id: "d008", tag: "brand", icon: "🍵", title: "精品挂耳咖啡 混合装 24包 送礼自饮", shop: "咖啡旗舰店", sales: 6120, price: 168, endPrice: 89, coupon: 79, taoword: "¥demo08¥" },
  { id: "d009", tag: "hot", icon: "🍜", title: "大骨面整箱 24袋 泡面速食囤货装", shop: "食品旗舰店", sales: 89430, price: 49.9, endPrice: 24.9, coupon: 25, taoword: "¥demo09¥" },
  { id: "d010", tag: "hot", icon: "🧴", title: "婴儿湿巾 80抽×10包 手口可用", shop: "母婴官方店", sales: 45210, price: 79, endPrice: 39, coupon: 40, taoword: "¥demo10¥" },
  { id: "d011", tag: "hot", icon: "🪥", title: "电动牙刷 声波充电式 送4刷头", shop: "个护健康店", sales: 33980, price: 159, endPrice: 49, coupon: 110, taoword: "¥demo11¥" },
  { id: "d012", tag: "seckill", icon: "🧦", title: "纯棉短袜 男女通用 10双装", shop: "袜业工厂店", sales: 19870, price: 39, endPrice: 12.9, coupon: 26, taoword: "¥demo12¥" }
];

/* 活动入口（来源：好单库活动中心） */
window.ACTIVITIES = [
  { name: "天猫双12主会场", platform: "淘宝", time: "12.04 - 12.14", desc: "双12 官方立减，单件直减无需凑单", hot: true },
  { name: "双旦礼遇季", platform: "淘宝", time: "12.15 - 12.25", desc: "双12 接续会场，官方立减持续", hot: true },
  { name: "京东双12主会场", platform: "京东", time: "12.04 - 12.13", desc: "现货直降，跨店满减可叠加", hot: true },
  { name: "京东领券中心", platform: "京东", time: "长期", desc: "全品类券加码领取", hot: false },
  { name: "1元好礼", platform: "淘宝", time: "长期", desc: "1 元购好物专场，新客专享", hot: false },
  { name: "抖音年终狂欢季", platform: "抖音", time: "12.05 - 12.31", desc: "一件直降，官方立减", hot: false },
  { name: "美团外卖节", platform: "美团", time: "长期", desc: "外卖优惠节，天天有券", hot: false },
  { name: "吃喝玩乐每日福利", platform: "美团", time: "长期", desc: "到店餐饮、休闲娱乐优惠", hot: false },
  { name: "甄选好店优惠专享", platform: "淘宝", time: "长期", desc: "精选好店专属优惠", hot: false },
  { name: "闪购品牌日", platform: "闪购", time: "长期", desc: "闪购品牌日，单单有福利", hot: false },
  { name: "淘宝闪购", platform: "淘宝", time: "长期", desc: "淘宝闪购频道入口", hot: false },
  { name: "淘票票", platform: "淘票票", time: "长期", desc: "电影票优惠入口", hot: false },
  { name: "88VIP开通奖励", platform: "淘宝", time: "长期", desc: "88VIP 开通享奖励", hot: false },
  { name: "闪购学生专属福利", platform: "闪购", time: "长期", desc: "学生专属福利通道", hot: false },
  { name: "来闪购一下赢免单", platform: "闪购", time: "长期", desc: "闪购免单福利活动", hot: false }
];

/* 双12 日历 */
window.CALENDAR = [
  { date: "12.04 20:00", name: "双12 开卖", desc: "官方立减，单件直减不用凑单", state: "past" },
  { date: "12.11 20:00", name: "优惠峰值", desc: "大额品类券集中放量", state: "past" },
  { date: "12.14 23:59", name: "双12 收官", desc: "主会场结束，捡漏返场", state: "past" },
  { date: "12.15 - 12.25", name: "双旦礼遇季", desc: "接续双12，官方立减持续", state: "active" },
  { date: "12.31", name: "国补收官", desc: "以旧换新国补年底截止", state: "" }
];
