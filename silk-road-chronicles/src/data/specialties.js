/**
 * 特产登记册 - 对齐 story 正典
 * 8 国家特产（36席不可替代刚需）+ 12 区域特产（阶段四刚需·领域互斥）
 * 产国清单与 story/09-商品贸易.md §四/§五 完全一致
 */

// ===== 8 国家特产（36席：6全女国各产2种 + 24非全女国各产1种）=====
export const NATIONAL_SPECIALTIES = [
  {
    id: 'shengshui', name: '女国圣水', icon: '💧', price: 200, monthly: 40,
    producers: ['xiliang', 'ruoshui', 'dongnv', 'supi', 'yaochi', 'yuhe'],
    effect: '圣水受孕唯一媒介（圣女教仪式后生效·产全女）+荒地垦拓唯一手段',
    penalty: '受孕停摆；垦拓田3年退化荒地',
    note: '斯基泰/阿玛宗不产须购入（二级商路）',
  },
  {
    id: 'shengyao', name: '女国圣药', icon: '⚕️', price: 250, monthly: 14,
    producers: ['supi', 'ruoshui', 'scythians', 'amazons', 'lingshan', 'bailan', 'jumi'],
    effect: '唯一死亡率抵扣商品（-20%）+生产力增益（1瓶/城+3%·3年）',
    penalty: '死亡率回升基准；生产力增益关闭',
    note: '扜弥以酒曲药酒工艺参产；白兰为唯一非圣女教特例',
  },
  {
    id: 'shenbing', name: '女国神兵', icon: '⚔️', price: 220, monthly: 7,
    producers: ['amazons', 'scythians', 'xuannu', 'yuezhi'],
    effect: '女兵专用：防守+15%、对男兵+20%战力；天降神兵·30%阵亡女兵重返（每场1次）',
    penalty: '女兵防御-10%；绝境重生失效',
    note: '木材(2)免铁生产·四产国自用优先·神兵禁运=外交杠杆',
  },
  {
    id: 'tianyi', name: '天衣丝绸', icon: '🧵', price: 500, monthly: 8,
    producers: ['xiliang', 'dongnv', 'niya', 'qingluan'],
    effect: '商路升级必需（Lv3×2/Lv4×5）+关税抵扣20%+外交赠礼+40',
    penalty: '商路升级冻结；无关税抵扣',
    note: '售价400~600金·西域最贵布帛·棉花(4)→织坊Lv2',
  },
  {
    id: 'shuinang', name: '沙漠水囊', icon: '🫗', price: 150, monthly: 12,
    producers: ['shanshan', 'charklik', 'qarqan'],
    effect: '沙漠通行证（硬门槛·持囊+骆驼方可入沙）+沙海捷径行程-50%',
    penalty: '沙漠行动全面冻结；绕行远道行程+100%',
    note: '皮毛(2)+木材(1)→制囊坊·每十人1囊每队3驼',
  },
  {
    id: 'hanjian', name: '丝路汉简', icon: '📜', price: 200, monthly: 14,
    producers: ['karakhoja', 'kashgar', 'kucha', 'karashahr', 'dayuan', 'yarkand', 'khotan'],
    effect: '商路控制必需（核心市场行使关税权须常持1简）+贸易保险劫掠-30%',
    penalty: '商路控制权冻结（关税停收）；商队无保险',
    note: '七大商埠同源简牍·市售限量2份/月/核心市场',
  },
  {
    id: 'fadian', name: '转型法典', icon: '⚖️', price: 200, monthly: 3,
    producers: ['xiongxiong', 'tangmao', 'faqiang'],
    effect: '六大社会转型接受生效必需（一次性颁布）+强制同化改制生效须法典',
    penalty: '转型/强制同化无法生效（制度悬置稳定-5/月）',
    note: '与小宛隐纱分工：隐纱=过程密谋/法典=生效颁布·限量1份/2月',
  },
  {
    id: 'junling', name: '屯田军令', icon: '⚑', price: 180, monthly: 6,
    producers: ['cheshi', 'yiwu'],
    effect: '附庸形成必需（一次性·无军令无法附庸）+每季缴1道当季忠诚不降+驻军粮耗-20%',
    penalty: '无法附庸；缺令驻军粮耗+50%、驻防满意度-10/月',
    note: '车师/伊吾垄断·市售限量1份/2月',
  },
];

// ===== 12 区域特产（每区域2种·阶段四刚需·领域互斥）=====
export const REGIONAL_SPECIALTIES = [
  { id: 'xuelian', name: '天山雪莲', icon: '❄️', region: '天山以北', price: 500, producers: ['wusun', 'huje', 'chigu', 'scythians', 'qiemi', 'yulishi', 'danhan'], effect: '重伤武将立即康复；炼丹+100%', penalty: '重伤武将死亡风险+50%' },
  { id: 'tianma', name: '天马（伊犁马）', icon: '🐎', region: '天山以北', price: 400, producers: ['wusun', 'huje'], effect: '弓骑兵系编成必需；骑兵移动+1、行军+15%', penalty: '弓骑兵系无法编成' },
  { id: 'guaguo', name: '坎儿井瓜果', icon: '🍈', region: '天山东部', price: 180, producers: ['cheshi', 'karakhoja', 'yiwu'], effect: '行军粮耗-30%', penalty: '行军粮耗+30%' },
  { id: 'shuigongtu', name: '坎儿井水工图', icon: '🛠️', region: '天山东部', price: 240, producers: ['cheshi', 'karakhoja'], effect: '建筑城墙速度+20%；灌溉效果+15%', penalty: '工期+30%、水利失修' },
  { id: 'yuepu', name: '龟兹乐谱', icon: '🎵', region: '北道', price: 350, producers: ['kucha'], effect: 'Lv3+大城市文化治理（满意+5/月·魅力培训+15）', penalty: '满意-5/月、稳定-3/月' },
  { id: 'fanjuan', name: '焉耆梵卷', icon: '📜', region: '北道', price: 300, producers: ['karashahr', 'kucha'], effect: '佛/儒/拜火/萨满寺院运作刚需（信仰+5/月）', penalty: '信仰停滞、寺院经济-15%（圣女教/多神教豁免）' },
  { id: 'yusui', name: '昆仑玉髓', icon: '💎', region: '南道', price: 400, producers: ['khotan'], effect: '势力级联姻必成（聘礼×2）；玉器售价×3', penalty: '联姻成功率-50%' },
  { id: 'yinsha', name: '小宛隐纱', icon: '🥻', region: '南道', price: 150, producers: ['xiaowan'], effect: '转型事件链判定+15%、暴露-50%（每转型限3匹）', penalty: '转型故事线暴露即败' },
  { id: 'hanxue', name: '汗血宝马', icon: '🏇', region: '葱岭', price: 450, producers: ['dayuan'], effect: '冲击骑兵系编成必需；冲锋+30%', penalty: '冲击骑兵系无法编成' },
  { id: 'bintie', name: '波斯镔铁', icon: '⚔️', region: '葱岭', price: 320, producers: ['dayuan', 'wulei'], effect: 'Lv3精锐部队成编；武将武力+10永久', penalty: 'Lv3部队不可晋级·战力-15%' },
  { id: 'yaocao', name: '高原药草', icon: '🌿', region: '青藏', price: 280, producers: ['bailan', 'yaochi'], effect: '疫情死亡率-40%；封锁令药材；疗伤+40%', penalty: '疫情死亡率×2且封锁无效' },
  { id: 'maoniu', name: '高原牦牛', icon: '🐂', region: '青藏', price: 180, producers: ['bailan', 'supi', 'faqiang'], effect: '高原辎重运力足额；绒毯冬季御寒（减员-2%/月）', penalty: '高原辎重运输减半' },
];

// 国家产出的特产 id 列表
export function getSpecialtiesOfNation(nationId) {
  return NATIONAL_SPECIALTIES.filter(s => s.producers.includes(nationId)).map(s => s.id);
}

// 区域特产
export function getRegionSpecialties(region) {
  return REGIONAL_SPECIALTIES.filter(s => s.region === region);
}

// 按 id 查找
export function findNationalSpecialty(id) {
  return NATIONAL_SPECIALTIES.find(s => s.id === id);
}
export function findRegionalSpecialty(id) {
  return REGIONAL_SPECIALTIES.find(s => s.id === id);
}
