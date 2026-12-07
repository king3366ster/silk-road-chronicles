/**
 * 西域群英传 - 五十国数据（以 story/ 九篇设定文档为正典）
 * 50国 = 父系10 + 普通24 + 母系10 + 全女6
 * 六大区域：天山以北(7) 天山东部(7) 北道(9) 南道(9) 葱岭(10) 青藏(8)
 * 等级：大国15 / 中等国15 / 小国20
 * 六大外部势力另见 majorPowers.js（汉/匈奴/贵霜/帕提亚/罗马/西羌）
 */

export const NATIONS = {
  // ======== ① 天山以北（7国：4父系+2普通+1全女）========

  wusun: {
    id: 'wusun', name: '乌孙', nameEn: 'Wusun', region: '天山以北', tier: '大国', nationType: '父系',
    politicalSystem: '君主专政制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '伊犁河谷天马牧场，游牧军事强国，控匈奴走廊西段，骑兵冠绝西域。',
    color: '#E67E22', emblem: '🐎', terrain: 'steppe',
    resources: { jade: 2, silk: 1, spice: 1, horse: 5, iron: 2, gold: 2 },
    military: 88, economy: 65, diplomacy: 55, culture: 50, population: 10000,
    ruler: 'char_wusun_001', capital: { x: 8, y: 6 },
    territory: [{ x: 4, y: 4 }, { x: 8, y: 4 }, { x: 12, y: 4 }, { x: 4, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }],
    speciality: '天马骑兵',
    skills: { military: { name: '天马骑兵', desc: '骑兵速度+30%，攻击+20%', icon: '🐎' }, economy: { name: '马匹贸易', desc: '马匹售价+50%', icon: '💰' }, agriculture: { name: '伊犁牧草', desc: '畜牧产出+30%', icon: '🐄' }, diplomacy: { name: '和亲政策', desc: '联姻外交效果x2', icon: '💒' }, population: { name: '部落联盟', desc: '部落人口增长+20%', icon: '⛺' } },
    lore: '乌孙居于伊犁河谷，是天马产地、最强骑兵之国。女奴营维持生育，女性为联姻工具无自主权，掠夺女奴是人口增长的核心燃料。',
    difficulty: 'easy', attitude: 'neutral'
  },

  huje: {
    id: 'huje', name: '呼揭', nameEn: 'Hujie', region: '天山以北', tier: '大国', nationType: '父系',
    politicalSystem: '君主专政制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '准噶尔霸主，游牧军事强国，控匈奴走廊，需在汉匈之间选边。',
    color: '#D35400', emblem: '🏹', terrain: 'steppe',
    resources: { jade: 1, silk: 0, spice: 0, horse: 4, iron: 3, gold: 1 },
    military: 85, economy: 55, diplomacy: 45, culture: 40, population: 9000,
    ruler: 'char_huje_001', capital: { x: 20, y: 6 },
    territory: [{ x: 16, y: 4 }, { x: 20, y: 4 }, { x: 24, y: 4 }, { x: 16, y: 8 }, { x: 20, y: 8 }, { x: 24, y: 8 }],
    speciality: '准噶尔游牧',
    skills: { military: { name: '草原风暴', desc: '骑兵冲锋+25%', icon: '🏹' }, economy: { name: '畜产互市', desc: '匈奴皮毛中转+30%', icon: '💰' }, agriculture: { name: '准噶尔牧场', desc: '畜牧产出+25%', icon: '🐄' }, diplomacy: { name: '走廊要冲', desc: '过境税+20%', icon: '🛤️' }, population: { name: '控弦部落', desc: '兵源征召+20%', icon: '⛺' } },
    lore: '呼揭据准噶尔，是匈奴走廊的门户，游牧骑兵传统深厚，邻斯基泰部众战俘涌入其奴市。',
    difficulty: 'medium', attitude: 'aggressive'
  },

  chigu: {
    id: 'chigu', name: '赤谷国', nameEn: 'Chigu', region: '天山以北', tier: '中等国', nationType: '父系',
    politicalSystem: '宗教领袖制', industries: '轻工、服务', religion: '多神教', nationalSpecialty: null,
    description: '楚河谷赤谷城，多神祭仪圣城，匠作轻工兴盛，赤甲卫佣兵输出。',
    color: '#C0392B', emblem: '⛩️', terrain: 'valley',
    resources: { jade: 2, silk: 1, spice: 1, horse: 1, iron: 3, gold: 2 },
    military: 55, economy: 60, diplomacy: 60, culture: 70, population: 6000,
    ruler: 'char_chigu_001', capital: { x: 32, y: 6 },
    territory: [{ x: 28, y: 4 }, { x: 32, y: 4 }, { x: 36, y: 4 }, { x: 28, y: 8 }, { x: 32, y: 8 }, { x: 36, y: 8 }],
    speciality: '祭仪圣城',
    skills: { military: { name: '赤甲卫', desc: '防御+30%，攻城+20%', icon: '🛡️' }, economy: { name: '匠作兴盛', desc: '轻工产出+20%', icon: '⚒️' }, agriculture: { name: '楚河谷地', desc: '河谷农业+20%', icon: '🌾' }, diplomacy: { name: '祭仪圣城', desc: '同信仰外交+20', icon: '⛩️' }, population: { name: '圣城朝圣', desc: '移民吸引+15%', icon: '📚' } },
    lore: '赤谷城沿楚河谷而建，是多神教的祭仪圣城，赤铁矿滋养匠作，赤甲卫是西域闻名的佣兵。',
    difficulty: 'medium', attitude: 'neutral'
  },

  scythians: {
    id: 'scythians', name: '斯基泰', nameEn: 'Scythians', region: '天山以北', tier: '中等国', nationType: '全女',
    politicalSystem: '全女部落酋长制', industries: '畜牧、重工', religion: '多神教+圣女教', nationalSpecialty: '女国神兵+女国圣药',
    description: '女奴起义建国的同源复仇国，铁骑骑射冠绝草原，攻父系国掠夺/俘虏/歼灭男性+20%。',
    color: '#8E44AD', emblem: '🏹', terrain: 'valley', isAllFemale: true,
    resources: { jade: 1, silk: 0, spice: 0, horse: 4, iron: 3, gold: 1 },
    military: 90, economy: 50, diplomacy: 40, culture: 55, population: 6000,
    ruler: 'char_scythians_001', capital: { x: 8, y: 15 },
    territory: [{ x: 4, y: 13 }, { x: 8, y: 13 }, { x: 12, y: 13 }, { x: 4, y: 17 }, { x: 8, y: 17 }, { x: 12, y: 17 }],
    speciality: '铁骑骑射',
    skills: { military: { name: '斯基泰铁骑', desc: '骑射射程+1，齐射+25%', icon: '🏹' }, economy: { name: '以战养战', desc: '每场胜仗战利品翻倍', icon: '💰' }, agriculture: { name: '密林采集', desc: '森林采集+25%', icon: '🌿' }, diplomacy: { name: '同源血盟', desc: '与阿玛宗联军攻防+10%', icon: '🌸' }, population: { name: '收养孤儿', desc: '收养女婴增加人口', icon: '👶' } },
    lore: '斯基泰与阿玛宗同出一支被奴役的女奴部族——斯基泰以女奴起义夺地建国，城邦居山谷密林易守难攻。两国不产圣水须购入，附近奴市男劳奴为主。',
    difficulty: 'hard', attitude: 'aggressive'
  },

  qiemi: {
    id: 'qiemi', name: '且弥', nameEn: 'Qiemi', region: '天山以北', tier: '小国', nationType: '父系',
    politicalSystem: '君主专政制', industries: '均衡（基准）', religion: '萨满教', nationalSpecialty: null,
    description: '天山通道之国，行军时间-30%，军国父权体制，女性地位最低。',
    color: '#7F8C8D', emblem: '🛤️', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 0, horse: 2, iron: 2, gold: 1 },
    military: 60, economy: 40, diplomacy: 40, culture: 35, population: 3500,
    ruler: 'char_qiemi_001', capital: { x: 44, y: 6 },
    territory: [{ x: 40, y: 4 }, { x: 44, y: 4 }, { x: 48, y: 4 }, { x: 40, y: 8 }, { x: 44, y: 8 }, { x: 48, y: 8 }],
    speciality: '天山秘道',
    skills: { military: { name: '天山秘道', desc: '行军时间-30%', icon: '🛤️' }, economy: { name: '通道过庇', desc: '过境庇护费+25%', icon: '💰' }, agriculture: { name: '山地牧作', desc: '山地产出+15%', icon: '🐄' }, diplomacy: { name: '通道中立', desc: '被攻击概率降低', icon: '🕊️' }, population: { name: '通道人口', desc: '流动人口+15%', icon: '🏘️' } },
    lore: '且弥扼天山秘道连通北道，行军时间减三成，是兵家必争的通道小国。',
    difficulty: 'hard', attitude: 'neutral'
  },

  yulishi: {
    id: 'yulishi', name: '郁立师', nameEn: 'Yulishi', region: '天山以北', tier: '小国', nationType: '普通',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '准噶尔南缘游牧部落，父系强国间的缓冲小邦。',
    color: '#95A5A6', emblem: '⛺', terrain: 'steppe',
    resources: { jade: 0, silk: 0, spice: 0, horse: 3, iron: 1, gold: 1 },
    military: 45, economy: 35, diplomacy: 45, culture: 30, population: 4000,
    ruler: 'char_yulishi_001', capital: { x: 56, y: 6 },
    territory: [{ x: 52, y: 4 }, { x: 56, y: 4 }, { x: 60, y: 4 }, { x: 52, y: 8 }, { x: 56, y: 8 }, { x: 60, y: 8 }],
    speciality: '缓冲游牧',
    skills: { military: { name: '全民骑射', desc: '民兵征召+20%', icon: '🏹' }, economy: { name: '草原皮毛', desc: '皮毛产出+20%', icon: '💰' }, agriculture: { name: '南缘牧场', desc: '畜牧+15%', icon: '🐄' }, diplomacy: { name: '缓冲中立', desc: '各方好感衰减减半', icon: '🕊️' }, population: { name: '部落迁转', desc: '游牧人口稳定', icon: '⛺' } },
    lore: '郁立师游牧于准噶尔南缘，在呼揭与车师两大父系强国之间艰难求生。',
    difficulty: 'hard', attitude: 'neutral'
  },

  danhan: {
    id: 'danhan', name: '单桓', nameEn: 'Danhan', region: '天山以北', tier: '小国', nationType: '普通',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '乌鲁木齐一带的绿洲小国，以牧业和小规模绿洲农耕为生。',
    color: '#16A085', emblem: '⛰️', terrain: 'oasis',
    resources: { jade: 0, silk: 0, spice: 0, horse: 2, iron: 1, gold: 1 },
    military: 40, economy: 35, diplomacy: 40, culture: 30, population: 3000,
    ruler: 'char_danhan_001', capital: { x: 68, y: 6 },
    territory: [{ x: 64, y: 4 }, { x: 68, y: 4 }, { x: 72, y: 4 }, { x: 64, y: 8 }, { x: 68, y: 8 }, { x: 72, y: 8 }],
    speciality: '绿洲牧农',
    skills: { military: { name: '部落志愿兵', desc: '志愿兵忠诚+10', icon: '🏹' }, economy: { name: '绿洲互市', desc: '集市收入+15%', icon: '💰' }, agriculture: { name: '绿洲牧农', desc: '绿洲产出+15%', icon: '🌾' }, diplomacy: { name: '小国寡民', desc: '不引人注目，被攻击概率低', icon: '🕊️' }, population: { name: '安居乐业', desc: '人口稳定增长', icon: '🏡' } },
    lore: '单桓是乌鲁木齐一带的小绿洲邦国，牧农并作，安守一隅。',
    difficulty: 'hard', attitude: 'neutral'
  },

  // ======== ② 天山东部（7国：1父系+5普通+1全女）========

  cheshi: {
    id: 'cheshi', name: '车师', nameEn: 'Jushi', region: '天山东部', tier: '大国', nationType: '父系',
    politicalSystem: '封建奴隶制', industries: '重工、农业', religion: '儒教', nationalSpecialty: '屯田军令',
    description: '交河故城，天山门户。坎儿井灌溉，儒教礼法，男劳奴最大供应地。',
    color: '#BA4A00', emblem: '🏰', terrain: 'desert',
    resources: { jade: 1, silk: 1, spice: 0, horse: 2, iron: 4, gold: 2 },
    military: 78, economy: 65, diplomacy: 50, culture: 55, population: 10000,
    ruler: 'char_cheshi_001', capital: { x: 56, y: 15 },
    territory: [{ x: 52, y: 13 }, { x: 56, y: 13 }, { x: 60, y: 13 }, { x: 52, y: 17 }, { x: 56, y: 17 }, { x: 60, y: 17 }],
    speciality: '交河故城',
    skills: { military: { name: '天山镇户', desc: '城防+40%', icon: '🏰' }, economy: { name: '坎儿井农业', desc: '灌溉粮食+15%', icon: '💧' }, agriculture: { name: '屯田垦殖', desc: '屯田粮产+10%', icon: '🌾' }, diplomacy: { name: '汉匈之间', desc: '两头逢源获贸易+15%', icon: '🤝' }, population: { name: '奴市红利', desc: '奴隶消化产出+15%', icon: '⚒️' } },
    lore: '车师据交河故城扼天山南北两口，是汉匈拉锯前沿。封建奴隶制+儒教礼法固化男尊女卑，设女奴营，奴市战俘最多。',
    difficulty: 'medium', attitude: 'neutral'
  },

  karakhoja: {
    id: 'karakhoja', name: '高昌', nameEn: 'Gaochang', region: '天山东部', tier: '大国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '佛教', nationalSpecialty: '丝路汉简',
    description: '丝路重镇（历史高昌国），绿洲商贸，佛教东传中转。',
    color: '#F39C12', emblem: '🍇', terrain: 'oasis',
    resources: { jade: 1, silk: 3, spice: 1, horse: 1, iron: 1, gold: 3 },
    military: 45, economy: 80, diplomacy: 75, culture: 75, population: 10000,
    ruler: 'char_karakhoja_001', capital: { x: 68, y: 15 },
    territory: [{ x: 64, y: 13 }, { x: 68, y: 13 }, { x: 72, y: 13 }, { x: 64, y: 17 }, { x: 68, y: 17 }, { x: 72, y: 17 }],
    speciality: '绿洲商贸',
    skills: { military: { name: '城邦卫队', desc: '守城防御+20%', icon: '🛡️' }, economy: { name: '丝路重镇', desc: '贸易利润+25%', icon: '💰' }, agriculture: { name: '瓜果葡萄', desc: '瓜果产出+30%', icon: '🍇' }, diplomacy: { name: '佛门中转', desc: '佛教国外交+20', icon: '☸️' }, population: { name: '商旅定居', desc: '商路吸引人口+15%', icon: '🏘️' } },
    lore: '高昌是吐鲁番盆地的丝路重镇，坎儿井水系滋养瓜果葡萄，佛寺林立，是佛教东传的中转站。',
    difficulty: 'easy', attitude: 'friendly'
  },

  pulei: {
    id: 'pulei', name: '蒲类', nameEn: 'Pulei', region: '天山东部', tier: '大国', nationType: '普通',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '巴里坤草原游牧之国，夏季产出+20%，匈奴南下首站。',
    color: '#A04000', emblem: '🐾', terrain: 'steppe',
    resources: { jade: 0, silk: 0, spice: 0, horse: 4, iron: 2, gold: 1 },
    military: 70, economy: 50, diplomacy: 45, culture: 35, population: 8000,
    ruler: 'char_pulei_001', capital: { x: 44, y: 15 },
    territory: [{ x: 40, y: 13 }, { x: 44, y: 13 }, { x: 48, y: 13 }, { x: 40, y: 17 }, { x: 44, y: 17 }, { x: 48, y: 17 }],
    speciality: '巴里坤牧马',
    skills: { military: { name: '草原游猎', desc: '骑兵游击+15%', icon: '🐾' }, economy: { name: '夏季牧场', desc: '夏季产出+20%', icon: '☀️' }, agriculture: { name: '巴里坤草场', desc: '畜牧+20%', icon: '🐄' }, diplomacy: { name: '匈奴跳板', desc: '匈奴好感+15', icon: '🐺' }, population: { name: '迁徙部落', desc: '游牧承载力+15%', icon: '⛺' } },
    lore: '蒲类据巴里坤草原，是匈奴南下的马场跳板，游牧与农耕在此交界。',
    difficulty: 'hard', attitude: 'neutral'
  },

  huhu: {
    id: 'huhu', name: '狐胡', nameEn: 'Huhu', region: '天山东部', tier: '中等国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '佛教', nationalSpecialty: null,
    description: '吐鲁番西缘绿洲小邦，商贸中转，葡萄沟美酒闻名。',
    color: '#F5B041', emblem: '🦊', terrain: 'oasis',
    resources: { jade: 1, silk: 2, spice: 1, horse: 1, iron: 1, gold: 2 },
    military: 40, economy: 60, diplomacy: 60, culture: 50, population: 6000,
    ruler: 'char_huhu_001', capital: { x: 80, y: 15 },
    territory: [{ x: 76, y: 13 }, { x: 80, y: 13 }, { x: 84, y: 13 }, { x: 76, y: 17 }, { x: 80, y: 17 }, { x: 84, y: 17 }],
    speciality: '商贸中转',
    skills: { military: { name: '城邦自卫', desc: '民兵守城+15%', icon: '🛡️' }, economy: { name: '中转贸易', desc: '过境贸易+20%', icon: '💰' }, agriculture: { name: '葡萄沟', desc: '美酒产出+25%', icon: '🍇' }, diplomacy: { name: '四通八达', desc: '外交好感+10', icon: '🤝' }, population: { name: '商民杂居', desc: '移民+15%', icon: '🏘️' } },
    lore: '狐胡是吐鲁番西缘的历史小邦，商贸中转，绿洲虽小却扼要道。',
    difficulty: 'medium', attitude: 'friendly'
  },

  ruoshui: {
    id: 'ruoshui', name: '弱水国', nameEn: 'Ruoshui', region: '天山东部', tier: '中等国', nationType: '全女',
    politicalSystem: '全女宗教领袖制', industries: '轻工、服务', religion: '圣女教', nationalSpecialty: '女国圣水+女国圣药',
    description: '弱水圣泉祭司女团立国，守泉代代全女，封闭自保，敌渡河攻-30%。',
    color: '#AF7AC5', emblem: '💧', terrain: 'valley', isAllFemale: true,
    resources: { jade: 1, silk: 2, spice: 0, horse: 0, iron: 0, gold: 2 },
    military: 40, economy: 55, diplomacy: 50, culture: 80, population: 5000,
    ruler: 'char_ruoshui_001', capital: { x: 92, y: 15 },
    territory: [{ x: 88, y: 13 }, { x: 92, y: 13 }, { x: 96, y: 13 }, { x: 88, y: 17 }, { x: 92, y: 17 }, { x: 96, y: 17 }],
    speciality: '圣泉祭司',
    skills: { military: { name: '弱水天险', desc: '敌渡河攻-30%', icon: '🌊' }, economy: { name: '圣水专营', desc: '圣水外售+25%', icon: '💧' }, agriculture: { name: '泉畔药圃', desc: '药草+25%', icon: '🌿' }, diplomacy: { name: '封闭自保', desc: '防御外交，好感获取-20%', icon: '🐚' }, population: { name: '圣水受孕', desc: '人口增长速度x3', icon: '🌊' } },
    lore: '弱水国以弱水河得名，圣泉祭司女团立国，代代全女。人口仅数千，粮食八成靠进口，以圣水与圣药的高外交价值换取生存空间。',
    difficulty: 'hard', attitude: 'neutral'
  },

  yiwu: {
    id: 'yiwu', name: '伊吾', nameEn: 'Yiwu', region: '天山东部', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '儒教', nationalSpecialty: '屯田军令',
    description: '哈密绿洲，河西门户粮仓，汉朝入西域第一站。',
    color: '#27AE60', emblem: '🧂', terrain: 'oasis',
    resources: { jade: 0, silk: 1, spice: 0, horse: 1, iron: 1, gold: 2 },
    military: 35, economy: 50, diplomacy: 60, culture: 55, population: 4000,
    ruler: 'char_yiwu_001', capital: { x: 80, y: 24 },
    territory: [{ x: 76, y: 22 }, { x: 80, y: 22 }, { x: 84, y: 22 }, { x: 76, y: 26 }, { x: 80, y: 26 }, { x: 84, y: 26 }],
    speciality: '河西门户',
    skills: { military: { name: '屯田戍堡', desc: '驻军粮耗-20%', icon: '🏰' }, economy: { name: '门户商税', desc: '汉朝商货入市抽税+20%', icon: '💰' }, agriculture: { name: '绿洲粮仓', desc: '粮食产出+20%', icon: '🌾' }, diplomacy: { name: '亲汉藩屏', desc: '汉朝好感+20', icon: '🐉' }, population: { name: '屯民定居', desc: '屯田人口稳定', icon: '🏘️' } },
    lore: '伊吾踞哈密绿洲，是汉朝商货与屯田入西域的第一站，儒教随屯田移民扎根。',
    difficulty: 'easy', attitude: 'friendly'
  },

  beilu: {
    id: 'beilu', name: '卑陆', nameEn: 'Beilu', region: '天山东部', tier: '小国', nationType: '普通',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '北庭驿站，游牧与农耕交界，商队过境+20%。',
    color: '#7D6608', emblem: '🐎', terrain: 'steppe',
    resources: { jade: 0, silk: 0, spice: 0, horse: 2, iron: 1, gold: 1 },
    military: 40, economy: 40, diplomacy: 40, culture: 30, population: 3000,
    ruler: 'char_beilu_001', capital: { x: 68, y: 24 },
    territory: [{ x: 64, y: 22 }, { x: 68, y: 22 }, { x: 72, y: 22 }, { x: 64, y: 26 }, { x: 68, y: 26 }, { x: 72, y: 26 }],
    speciality: '北庭驿站',
    skills: { military: { name: '骑射民兵', desc: '民兵士气+10%', icon: '🏹' }, economy: { name: '驿道过境', desc: '商队过境+20%', icon: '💰' }, agriculture: { name: '农牧交界', desc: '农牧双产+10%', icon: '🌾' }, diplomacy: { name: '驿站迎送', desc: '使者速度+20%', icon: '🏇' }, population: { name: '驿户繁衍', desc: '人口增长+10%', icon: '🏘️' } },
    lore: '卑陆踞北庭驿道，游牧与农耕在此交界，商队络绎。',
    difficulty: 'hard', attitude: 'neutral'
  },

  // ======== ③ 北道（9国：1父系+5普通+2母系+1全女）========

  xiliang: {
    id: 'xiliang', name: '西梁女国', nameEn: 'Kingdom of Women', region: '北道', tier: '大国', nationType: '全女',
    politicalSystem: '全女君主专政制', industries: '均衡（基准）', religion: '佛教+圣女教', nationalSpecialty: '女国圣水+天衣丝绸',
    description: '《西游记》女儿国原型，子母河圣水孕育全女社会，天衣丝绸名动西域。',
    color: '#FF69B4', emblem: '🌸', terrain: 'valley', isAllFemale: true,
    resources: { jade: 2, silk: 4, spice: 1, horse: 0, iron: 0, gold: 3 },
    military: 45, economy: 85, diplomacy: 85, culture: 90, population: 10000,
    ruler: 'char_xiliang_001', capital: { x: 8, y: 24 },
    territory: [{ x: 4, y: 22 }, { x: 8, y: 22 }, { x: 12, y: 22 }, { x: 4, y: 26 }, { x: 8, y: 26 }, { x: 12, y: 26 }],
    speciality: '圣水丝绸',
    skills: { military: { name: '女儿卫队', desc: '守城攻+20%防+15%', icon: '🛡️' }, economy: { name: '天衣无缝', desc: '丝绸产出+50%', icon: '🧵' }, agriculture: { name: '子母河灌', desc: '河畔农业+25%', icon: '🌊' }, diplomacy: { name: '圣水外交', desc: '外交好感获取x2', icon: '💕' }, population: { name: '子母河', desc: '人口增长速度x3', icon: '🌊' } },
    lore: '西梁女国踞北道西端，上古母神遗裔饮子母河圣水建国。国中皆为女子，女国圣水（8/月）与天衣丝绸双特产垄断定价，是姐妹之盟的天然盟主。',
    difficulty: 'easy', attitude: 'friendly'
  },

  yuezhi: {
    id: 'yuezhi', name: '月氏', nameEn: 'Yuezhi', region: '北道', tier: '大国', nationType: '母系',
    politicalSystem: '母系部落酋长制', industries: '畜牧、重工', religion: '多神教+圣女教', nationalSpecialty: '女国神兵',
    description: '北道偏西要冲，月骑传承骑兵+15%，圣女即部族大祭司，复仇夙愿。',
    color: '#9B59B6', emblem: '🌙', terrain: 'steppe',
    resources: { jade: 1, silk: 1, spice: 1, horse: 4, iron: 3, gold: 1 },
    military: 82, economy: 55, diplomacy: 55, culture: 60, population: 9000,
    ruler: 'char_yuezhi_001', capital: { x: 20, y: 24 },
    territory: [{ x: 16, y: 22 }, { x: 20, y: 22 }, { x: 24, y: 22 }, { x: 16, y: 26 }, { x: 20, y: 26 }, { x: 24, y: 26 }],
    speciality: '月骑传承',
    skills: { military: { name: '月骑', desc: '骑兵+15%，移动+2，撤退损-40%', icon: '🌙' }, economy: { name: '神兵专营', desc: '女国神兵外销获利', icon: '⚔️' }, agriculture: { name: '要冲牧作', desc: '畜牧+15%', icon: '🐄' }, diplomacy: { name: '圣女祭司', desc: '圣女教国外交+20', icon: '🌸' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '月氏曾被匈奴击败西迁，复归北道偏西要冲。母系部族以圣女为大祭司，月骑来去如风，铸女国神兵专克男兵。',
    difficulty: 'easy', attitude: 'neutral'
  },

  kashgar: {
    id: 'kashgar', name: '疏勒', nameEn: 'Kashgar', region: '北道', tier: '大国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '拜火教', nationalSpecialty: '丝路汉简',
    description: '丝路第一大巴扎，南北道交汇，西域最大商业中心与最大奴隶市场。',
    color: '#1ABC9C', emblem: '🏪', terrain: 'oasis',
    resources: { jade: 3, silk: 3, spice: 3, horse: 1, iron: 1, gold: 4 },
    military: 40, economy: 95, diplomacy: 85, culture: 70, population: 12000,
    ruler: 'char_kashgar_001', capital: { x: 32, y: 24 },
    territory: [{ x: 28, y: 22 }, { x: 32, y: 22 }, { x: 36, y: 22 }, { x: 28, y: 26 }, { x: 32, y: 26 }, { x: 36, y: 26 }],
    speciality: '丝路大巴扎',
    skills: { military: { name: '雇佣卫队', desc: '可雇各国佣兵', icon: '⚔️' }, economy: { name: '东西交汇', desc: '所有贸易利润+20%', icon: '💰' }, agriculture: { name: '绿洲集市', desc: '农产品售价+30%', icon: '🏪' }, diplomacy: { name: '万国来客', desc: '全外交+15%', icon: '🌍' }, population: { name: '商旅之城', desc: '各国移民+25%', icon: '🏘️' } },
    lore: '疏勒是南北道交汇的西域第一大市，商路利润+20%，圣火庙与巴扎共存，奴隶市场全品类价格-5%、供应+30%。',
    difficulty: 'easy', attitude: 'friendly'
  },

  kucha: {
    id: 'kucha', name: '龟兹', nameEn: 'Kucha', region: '北道', tier: '中等国', nationType: '普通',
    politicalSystem: '宗教领袖制', industries: '轻工、服务', religion: '佛教', nationalSpecialty: '丝路汉简',
    description: '西域佛教文化中心，乐舞之乡，文化+30%，龟兹乐谱名动丝路。',
    color: '#4A90D9', emblem: '🎵', terrain: 'oasis',
    resources: { jade: 1, silk: 2, spice: 1, horse: 1, iron: 1, gold: 2 },
    military: 40, economy: 65, diplomacy: 70, culture: 95, population: 7000,
    ruler: 'char_kucha_001', capital: { x: 44, y: 24 },
    territory: [{ x: 40, y: 22 }, { x: 44, y: 22 }, { x: 48, y: 22 }, { x: 40, y: 26 }, { x: 44, y: 26 }, { x: 48, y: 26 }],
    speciality: '乐舞佛国',
    skills: { military: { name: '战鼓舞', desc: '战斗士气恢复+20', icon: '🥁' }, economy: { name: '艺苑经济', desc: '文化转化收入', icon: '🎭' }, agriculture: { name: '佛寺农庄', desc: '寺庙农田+25%', icon: '☸️' }, diplomacy: { name: '乐舞外交', desc: '文化交流+30', icon: '💃' }, population: { name: '文化吸引', desc: '移民+15%', icon: '📚' } },
    lore: '龟兹是西域佛教文化中心，译经与乐舞并盛，龟兹乐谱是Lv3+大城市文化治理刚需。',
    difficulty: 'easy', attitude: 'friendly'
  },

  karashahr: {
    id: 'karashahr', name: '焉耆', nameEn: 'Karashahr', region: '北道', tier: '中等国', nationType: '母系',
    politicalSystem: '母系贵族议政制', industries: '农业、商业', religion: '佛教', nationalSpecialty: '丝路汉简',
    description: '博斯腾湖渔场，粮食+20%，渔家女系社会，焉耆梵卷译经之名源于此。',
    color: '#48C9B0', emblem: '🐟', terrain: 'lake',
    resources: { jade: 1, silk: 1, spice: 0, horse: 1, iron: 1, gold: 2 },
    military: 45, economy: 65, diplomacy: 65, culture: 65, population: 6000,
    ruler: 'char_karashahr_001', capital: { x: 44, y: 33 },
    territory: [{ x: 40, y: 31 }, { x: 44, y: 31 }, { x: 48, y: 31 }, { x: 40, y: 35 }, { x: 44, y: 35 }, { x: 48, y: 35 }],
    speciality: '渔家女系',
    skills: { military: { name: '湖防女卫', desc: '水域防御+20%', icon: '🛡️' }, economy: { name: '渔市贸易', desc: '渔获贸易+20%', icon: '💰' }, agriculture: { name: '博斯腾渔场', desc: '粮食+20%', icon: '🐟' }, diplomacy: { name: '译经之名', desc: '佛教国好感+15', icon: '☸️' }, population: { name: '渔家女系', desc: '女性人口稳定+15%', icon: '👩‍🌾' } },
    lore: '焉耆傍博斯腾湖（西域最大淡水湖）而居，渔家女系社会，女贵族议会掌权，乌垒都护府为其附庸城。',
    difficulty: 'easy', attitude: 'friendly'
  },

  aksu: {
    id: 'aksu', name: '姑墨', nameEn: 'Aksu', region: '北道', tier: '中等国', nationType: '普通',
    politicalSystem: '宗教领袖制', industries: '轻工、服务', religion: '多神教', nationalSpecialty: null,
    description: '美酒之国，美酒售价+50%，工匠行会发达。',
    color: '#8E44AD', emblem: '🍷', terrain: 'oasis',
    resources: { jade: 0, silk: 1, spice: 1, horse: 1, iron: 1, gold: 2 },
    military: 40, economy: 60, diplomacy: 55, culture: 60, population: 6000,
    ruler: 'char_aksu_001', capital: { x: 56, y: 24 },
    territory: [{ x: 52, y: 22 }, { x: 56, y: 22 }, { x: 60, y: 22 }, { x: 52, y: 26 }, { x: 56, y: 26 }, { x: 60, y: 26 }],
    speciality: '美酒之国',
    skills: { military: { name: '酒壮行伍', desc: '战前饮酒士气+15', icon: '🍷' }, economy: { name: '名酿行销', desc: '美酒售价+50%', icon: '💰' }, agriculture: { name: '葡萄果园', desc: '果园产出+30%', icon: '🍇' }, diplomacy: { name: '酒宴外交', desc: '宴请好感+25', icon: '🥂' }, population: { name: '酿世家传', desc: '酿酒师世代传承', icon: '👨‍🌾' } },
    lore: '姑墨以葡萄美酒名动西域，工匠行会发达，多神教节庆与酒神祭典交织。',
    difficulty: 'medium', attitude: 'friendly'
  },

  kroran: {
    id: 'kroran', name: '危须', nameEn: 'Weixu', region: '北道', tier: '小国', nationType: '父系',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: null,
    description: '河谷矿工城邦，矿品加工贸易，父系行会垄断铸兵器售四方。',
    color: '#5D6D7E', emblem: '⛏️', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 0, horse: 1, iron: 3, gold: 1 },
    military: 50, economy: 50, diplomacy: 40, culture: 35, population: 3500,
    ruler: 'char_kroran_001', capital: { x: 56, y: 33 },
    territory: [{ x: 52, y: 31 }, { x: 56, y: 31 }, { x: 60, y: 31 }, { x: 52, y: 35 }, { x: 56, y: 35 }, { x: 60, y: 35 }],
    speciality: '河谷矿冶',
    skills: { military: { name: '行会兵器', desc: '兵器产出+20%', icon: '⚒️' }, economy: { name: '矿品加工', desc: '矿品贸易+20%', icon: '💰' }, agriculture: { name: '河谷渔粮', desc: '渔粮+15%', icon: '🐟' }, diplomacy: { name: '行会垄断', desc: '兵器外交独占', icon: '🗡️' }, population: { name: '矿工家族', desc: '矿工人口+20%', icon: '⛏️' } },
    lore: '危须踞危须河谷，父系矿工行会垄断铁冶，铸兵器售四方。',
    difficulty: 'medium', attitude: 'neutral'
  },

  wensu: {
    id: 'wensu', name: '温宿', nameEn: 'Wensu', region: '北道', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: null,
    description: '天山温泉之邦，石材之国，石匠建筑闻名。',
    color: '#BDC3C7', emblem: '♨️', terrain: 'mountain',
    resources: { jade: 0, silk: 0, spice: 0, horse: 1, iron: 2, gold: 1 },
    military: 35, economy: 45, diplomacy: 45, culture: 40, population: 3500,
    ruler: 'char_wensu_001', capital: { x: 68, y: 33 },
    territory: [{ x: 64, y: 31 }, { x: 68, y: 31 }, { x: 72, y: 31 }, { x: 64, y: 35 }, { x: 68, y: 35 }, { x: 72, y: 35 }],
    speciality: '温泉石材',
    skills: { military: { name: '石堡防御', desc: '石堡城防+20%', icon: '🏰' }, economy: { name: '石材专营', desc: '石材售价+25%', icon: '💰' }, agriculture: { name: '温泉暖田', desc: '温泉灌溉+15%', icon: '♨️' }, diplomacy: { name: '泉疗外交', desc: '温泉宴请好感+15', icon: '♨️' }, population: { name: '石匠世家', desc: '石匠+20%', icon: '🔨' } },
    lore: '温宿以天山温泉与石材之邦闻名，石匠垒砌的城郭坚固异常。',
    difficulty: 'medium', attitude: 'neutral'
  },

  weili: {
    id: 'weili', name: '尉犁', nameEn: 'Weili', region: '北道', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: null,
    description: '孔雀河绿洲，罗布泊渔猎，粮食+10%。',
    color: '#20B2AA', emblem: '🦢', terrain: 'lake',
    resources: { jade: 0, silk: 1, spice: 0, horse: 1, iron: 0, gold: 1 },
    military: 30, economy: 45, diplomacy: 45, culture: 35, population: 3500,
    ruler: 'char_weili_001', capital: { x: 80, y: 33 },
    territory: [{ x: 76, y: 31 }, { x: 80, y: 31 }, { x: 84, y: 31 }, { x: 76, y: 35 }, { x: 80, y: 35 }, { x: 84, y: 35 }],
    speciality: '孔雀河渔猎',
    skills: { military: { name: '河防', desc: '河流防御+20%', icon: '🌊' }, economy: { name: '灌溉农业', desc: '灌溉产出+20%', icon: '💧' }, agriculture: { name: '渔猎', desc: '渔猎产出+25%', icon: '🐟' }, diplomacy: { name: '河畔交流', desc: '邻国好感+10', icon: '🤝' }, population: { name: '渔农家族', desc: '渔农+15%', icon: '🎣' } },
    lore: '尉犁依孔雀河而建，灌溉精巧，与焉耆争孔雀河上下游之水。',
    difficulty: 'hard', attitude: 'neutral'
  },

  // ======== ④ 南道（9国：1父系+5普通+2母系+1全女）========

  dongnv: {
    id: 'dongnv', name: '东女国', nameEn: 'Eastern Queendom', region: '南道', tier: '大国', nationType: '全女',
    politicalSystem: '全女君主专政制', industries: '均衡（基准）', religion: '多神教+圣女教', nationalSpecialty: '天衣丝绸+女国圣水',
    description: '母系古国「女儿当国」主动转型建国，相对开放，外部通婚维系人口。',
    color: '#E74C3C', emblem: '👑', terrain: 'valley', isAllFemale: true,
    resources: { jade: 2, silk: 3, spice: 1, horse: 1, iron: 1, gold: 3 },
    military: 55, economy: 80, diplomacy: 75, culture: 80, population: 10000,
    ruler: 'char_dongnv_001', capital: { x: 80, y: 42 },
    territory: [{ x: 76, y: 40 }, { x: 80, y: 40 }, { x: 84, y: 40 }, { x: 76, y: 44 }, { x: 80, y: 44 }, { x: 84, y: 44 }],
    speciality: '丝绸圣水',
    skills: { military: { name: '铁壁防线', desc: '边境入侵-80%', icon: '🛡️' }, economy: { name: '丝绸圣水双营', desc: '双特产专营定价', icon: '🧵' }, agriculture: { name: '药草织造', desc: '药草丝绸+20%', icon: '🌿' }, diplomacy: { name: '外部通婚', desc: '通婚协议外交+20', icon: '💞' }, population: { name: '优种外交', desc: '优种外交效果+20%', icon: '👶' } },
    lore: '东女国踞南道东端，是母系古国经「女儿当国」主动转型的全女之国。天衣丝绸与女国圣水（6/月）双特产，相对开放，以外部通婚维系人口。',
    difficulty: 'easy', attitude: 'friendly'
  },

  khotan: {
    id: 'khotan', name: '于阗', nameEn: 'Khotan', region: '南道', tier: '大国', nationType: '普通',
    politicalSystem: '贵族议政制', industries: '农业、商业', religion: '佛教', nationalSpecialty: '丝路汉简',
    description: '玉龙喀什河玉都，玉石+30%，佛教东传第一站，昆仑玉髓交易核心。',
    color: '#50C878', emblem: '💎', terrain: 'oasis',
    resources: { jade: 5, silk: 2, spice: 1, horse: 1, iron: 1, gold: 3 },
    military: 45, economy: 85, diplomacy: 75, culture: 80, population: 10000,
    ruler: 'char_khotan_001', capital: { x: 92, y: 42 },
    territory: [{ x: 88, y: 40 }, { x: 92, y: 40 }, { x: 96, y: 40 }, { x: 88, y: 44 }, { x: 92, y: 44 }, { x: 96, y: 44 }],
    speciality: '玉石之路',
    skills: { military: { name: '玉甲兵', desc: '精良装备防御+15%', icon: '🛡️' }, economy: { name: '玉石之路', desc: '玉石贸易利润+50%', icon: '💎' }, agriculture: { name: '河畔农耕', desc: '河畔农业+30%', icon: '🌾' }, diplomacy: { name: '玉帛之交', desc: '赠玉好感+25', icon: '🎁' }, population: { name: '玉匠家族', desc: '玉匠+20%', icon: '👨‍🎨' } },
    lore: '于阗是玉龙喀什河畔的玉都，籽料冠绝昆仑，佛教东传第一站，丝路汉简七大商埠之一。',
    difficulty: 'easy', attitude: 'friendly'
  },

  yarkand: {
    id: 'yarkand', name: '莎车', nameEn: 'Yarkand', region: '南道', tier: '大国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '拜火教', nationalSpecialty: '丝路汉简',
    description: '丝路岔口，南道最大商贸国，南道-葱岭贸易+20%。',
    color: '#D4AC0D', emblem: '🗡️', terrain: 'oasis',
    resources: { jade: 2, silk: 2, spice: 2, horse: 1, iron: 2, gold: 3 },
    military: 50, economy: 80, diplomacy: 70, culture: 60, population: 9000,
    ruler: 'char_yarkand_001', capital: { x: 44, y: 42 },
    territory: [{ x: 40, y: 40 }, { x: 44, y: 40 }, { x: 48, y: 40 }, { x: 40, y: 44 }, { x: 44, y: 44 }, { x: 48, y: 44 }],
    speciality: '丝路岔口',
    skills: { military: { name: '莎车利刃', desc: '近战攻击+20%', icon: '🗡️' }, economy: { name: '岔口关税', desc: '南道-葱岭贸易+20%', icon: '💰' }, agriculture: { name: '绿洲果园', desc: '果园+20%', icon: '🌳' }, diplomacy: { name: '歌舞外交', desc: '歌舞好感+20', icon: '💃' }, population: { name: '匠人传承', desc: '手工业人口+15%', icon: '👨‍🎨' } },
    lore: '莎车踞南道岔口，叶尔羌河畔刀剑与歌舞齐名，是南道最大的商贸中转国。',
    difficulty: 'easy', attitude: 'friendly'
  },

  shanshan: {
    id: 'shanshan', name: '鄯善', nameEn: 'Shanshan', region: '南道', tier: '中等国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '佛教', nationalSpecialty: '沙漠水囊',
    description: '原楼兰，罗布泊丝路门户，商路过境+25%，沙漠水囊产地。',
    color: '#C8A850', emblem: '🏜️', terrain: 'desert',
    resources: { jade: 1, silk: 1, spice: 1, horse: 1, iron: 0, gold: 2 },
    military: 40, economy: 70, diplomacy: 70, culture: 55, population: 6000,
    ruler: 'char_shanshan_001', capital: { x: 68, y: 42 },
    territory: [{ x: 64, y: 40 }, { x: 68, y: 40 }, { x: 72, y: 40 }, { x: 64, y: 44 }, { x: 68, y: 44 }, { x: 72, y: 44 }],
    speciality: '罗布泊门户',
    skills: { military: { name: '沙漠之盾', desc: '沙漠防御+25%', icon: '🛡️' }, economy: { name: '丝路关税', desc: '过境收入+25%', icon: '💰' }, agriculture: { name: '坎儿井', desc: '绿洲灌溉+20%', icon: '💧' }, diplomacy: { name: '四方来朝', desc: '全国家初始关系+10', icon: '🤝' }, population: { name: '水囊商旅', desc: '水囊贸易聚人口', icon: '🫗' } },
    lore: '鄯善原为楼兰，更名而立，扼罗布泊丝路门户。所产沙漠水囊是穿越塔克拉玛干的硬性通行证。',
    difficulty: 'easy', attitude: 'friendly'
  },

  charklik: {
    id: 'charklik', name: '且末', nameEn: 'Charklik', region: '南道', tier: '中等国', nationType: '父系',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: '沙漠水囊',
    description: '车尔臣河绿洲，军事化边城，南道唯一父系重镇，沙漠水囊产地。',
    color: '#6E2C00', emblem: '🏕️', terrain: 'desert',
    resources: { jade: 1, silk: 0, spice: 0, horse: 1, iron: 2, gold: 1 },
    military: 60, economy: 50, diplomacy: 45, culture: 35, population: 5000,
    ruler: 'char_charklik_001', capital: { x: 68, y: 51 },
    territory: [{ x: 64, y: 49 }, { x: 68, y: 49 }, { x: 72, y: 49 }, { x: 64, y: 53 }, { x: 68, y: 53 }, { x: 72, y: 53 }],
    speciality: '军事边城',
    skills: { military: { name: '边城戍卫', desc: '边城防御+25%', icon: '🏰' }, economy: { name: '水囊织毯', desc: '水囊织毯贸易+20%', icon: '💰' }, agriculture: { name: '车尔臣河田', desc: '河田+15%', icon: '🌾' }, diplomacy: { name: '边城威慑', desc: '军事威慑+15', icon: '⚔️' }, population: { name: '戍边家族', desc: '军户+15%', icon: '👨‍✈️' } },
    lore: '且末是南道唯一父系重镇，军事化边城与母系邻邦若即若离，织毯与水囊并产。',
    difficulty: 'medium', attitude: 'neutral'
  },

  niya: {
    id: 'niya', name: '精绝', nameEn: 'Niya', region: '南道', tier: '小国', nationType: '母系',
    politicalSystem: '母系贵族议政制', industries: '农业、商业', religion: '佛教+圣女教', nationalSpecialty: '天衣丝绸',
    description: '尼雅女神崇拜，古墓探索（剧情），天衣丝绸产地，沙漠化危机。',
    color: '#BB8FCE', emblem: '🏺', terrain: 'desert',
    resources: { jade: 1, silk: 3, spice: 1, horse: 0, iron: 0, gold: 2 },
    military: 30, economy: 60, diplomacy: 55, culture: 70, population: 4000,
    ruler: 'char_niya_001', capital: { x: 56, y: 42 },
    territory: [{ x: 52, y: 40 }, { x: 56, y: 40 }, { x: 60, y: 40 }, { x: 52, y: 44 }, { x: 56, y: 44 }, { x: 60, y: 44 }],
    speciality: '尼雅织锦',
    skills: { military: { name: '古城隐卫', desc: '本土防御+20%', icon: '🛡️' }, economy: { name: '天衣织锦', desc: '丝绸产出+30%', icon: '🧵' }, agriculture: { name: '尼雅河田', desc: '河田+15%（沙化威胁）', icon: '🌾' }, diplomacy: { name: '女神崇拜', desc: '圣女教国外交+15', icon: '🌸' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '精绝踞尼雅河绿洲，尼雅女神崇拜与古墓传说并存，母系贵族议会掌权。尼雅河沙化是悬顶之剑。',
    difficulty: 'medium', attitude: 'neutral'
  },

  jumi: {
    id: 'jumi', name: '扜弥', nameEn: 'Jumi', region: '南道', tier: '小国', nationType: '母系',
    politicalSystem: '母系城邦市政制', industries: '轻工、服务', religion: '多神教+圣女教', nationalSpecialty: '女国圣药',
    description: '克里雅河绿洲，酿酒之乡美酒+20%，女国圣药第七产国（药酒基底）。',
    color: '#F4D03F', emblem: '🍷', terrain: 'oasis',
    resources: { jade: 1, silk: 1, spice: 1, horse: 0, iron: 0, gold: 2 },
    military: 30, economy: 55, diplomacy: 55, culture: 50, population: 4000,
    ruler: 'char_jumi_001', capital: { x: 56, y: 51 },
    territory: [{ x: 52, y: 49 }, { x: 56, y: 49 }, { x: 60, y: 49 }, { x: 52, y: 53 }, { x: 56, y: 53 }, { x: 60, y: 53 }],
    speciality: '药酒酿造',
    skills: { military: { name: '酒乡民团', desc: '民兵士气+10%', icon: '🛡️' }, economy: { name: '酿酒之乡', desc: '美酒+20%，药酒外销', icon: '💰' }, agriculture: { name: '药草葡萄', desc: '药草葡萄+20%', icon: '🌿' }, diplomacy: { name: '药酒赠礼', desc: '赠药酒好感+20', icon: '🎁' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '扜弥踞克里雅河绿洲，酿酒之乡，以酒曲药酒工艺参产女国圣药，是七产国中唯一的酿酒主产邦。',
    difficulty: 'medium', attitude: 'friendly'
  },

  pishan: {
    id: 'pishan', name: '皮山', nameEn: 'Pishan', region: '南道', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '佛教', nationalSpecialty: null,
    description: '玉石中转商栈，玉石过境+15%。',
    color: '#A3E4D7', emblem: '💠', terrain: 'oasis',
    resources: { jade: 2, silk: 1, spice: 0, horse: 0, iron: 0, gold: 2 },
    military: 30, economy: 50, diplomacy: 50, culture: 35, population: 3000,
    ruler: 'char_pishan_001', capital: { x: 80, y: 51 },
    territory: [{ x: 76, y: 49 }, { x: 80, y: 49 }, { x: 84, y: 49 }, { x: 76, y: 53 }, { x: 80, y: 53 }, { x: 84, y: 53 }],
    speciality: '玉石中转',
    skills: { military: { name: '商栈护卫', desc: '护卫部队+20%', icon: '🛡️' }, economy: { name: '玉石过境', desc: '玉石过境+15%', icon: '💰' }, agriculture: { name: '绿洲果田', desc: '果田+15%', icon: '🌾' }, diplomacy: { name: '商栈往来', desc: '商队外交+10', icon: '🤝' }, population: { name: '商栈聚落', desc: '商旅定居+15%', icon: '🏘️' } },
    lore: '皮山是于阗—莎车玉石链上的中转商栈，小而富。',
    difficulty: 'hard', attitude: 'neutral'
  },

  xiaowan: {
    id: 'xiaowan', name: '小宛', nameEn: 'Xiaowan', region: '南道', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: null,
    description: '隐匿绿洲，防御+20，沙漠屏障，小宛隐纱产地。',
    color: '#5DADE2', emblem: '🌫️', terrain: 'desert',
    resources: { jade: 0, silk: 1, spice: 0, horse: 0, iron: 0, gold: 1 },
    military: 35, economy: 35, diplomacy: 40, culture: 30, population: 3000,
    ruler: 'char_xiaowan_001', capital: { x: 92, y: 51 },
    territory: [{ x: 88, y: 49 }, { x: 92, y: 49 }, { x: 96, y: 49 }, { x: 88, y: 53 }, { x: 92, y: 53 }, { x: 96, y: 53 }],
    speciality: '隐匿绿洲',
    skills: { military: { name: '隐匿设伏', desc: '本土防御+20，伏击+15%', icon: '🌫️' }, economy: { name: '隐纱织造', desc: '小宛隐纱专营', icon: '💰' }, agriculture: { name: '隐泉灌溉', desc: '隐泉田+10%', icon: '💧' }, diplomacy: { name: '隐国中立', desc: '不被注意，谍报+15%', icon: '🕊️' }, population: { name: '隐世聚落', desc: '人口不易流失', icon: '🏘️' } },
    lore: '小宛藏于沙漠屏障之后的隐匿绿洲，所产小宛隐纱是转型故事线的密谋之物。',
    difficulty: 'hard', attitude: 'neutral'
  },

  // ======== ⑤ 葱岭（10国：2父系+4普通+3母系+1全女）========

  qingluan: {
    id: 'qingluan', name: '青鸾', nameEn: 'Qingluan', region: '葱岭', tier: '大国', nationType: '母系',
    politicalSystem: '母系贵族议政制', industries: '农业、商业', religion: '多神教+圣女教', nationalSpecialty: '天衣丝绸',
    description: '帕米尔东麓青玉矿脉，玉石+25%，母系商贸盟主，青鸾玉雕市所在。',
    color: '#117A65', emblem: '🦚', terrain: 'mountain',
    resources: { jade: 4, silk: 2, spice: 3, horse: 1, iron: 1, gold: 3 },
    military: 50, economy: 80, diplomacy: 80, culture: 70, population: 9000,
    ruler: 'char_qingluan_001', capital: { x: 8, y: 33 },
    territory: [{ x: 4, y: 31 }, { x: 8, y: 31 }, { x: 12, y: 31 }, { x: 4, y: 35 }, { x: 8, y: 35 }, { x: 12, y: 35 }],
    speciality: '青玉玉雕',
    skills: { military: { name: '盟主卫队', desc: '联军攻防+10%', icon: '🛡️' }, economy: { name: '青玉矿脉', desc: '玉石+25%，玉雕核心', icon: '💎' }, agriculture: { name: '香料种植', desc: '香料+25%', icon: '🌿' }, diplomacy: { name: '母系商贸盟主', desc: '商贸谈判+25%', icon: '🦚' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '青鸾踞帕米尔东麓，青玉矿脉滋养玉雕之业，是母系文明圈的商贸盟主。',
    difficulty: 'medium', attitude: 'friendly'
  },

  dayuan: {
    id: 'dayuan', name: '大宛', nameEn: 'Ferghana', region: '葱岭', tier: '大国', nationType: '普通',
    politicalSystem: '贵族议政制', industries: '农业、商业', religion: '拜火教', nationalSpecialty: '丝路汉简',
    description: '费尔干纳盆地商贸古国，汗血宝马故乡，汗血市所在。',
    color: '#CA6F1E', emblem: '🏇', terrain: 'valley',
    resources: { jade: 1, silk: 2, spice: 2, horse: 5, iron: 2, gold: 2 },
    military: 65, economy: 75, diplomacy: 70, culture: 60, population: 10000,
    ruler: 'char_dayuan_001', capital: { x: 20, y: 33 },
    territory: [{ x: 16, y: 31 }, { x: 20, y: 31 }, { x: 24, y: 31 }, { x: 16, y: 35 }, { x: 20, y: 35 }, { x: 24, y: 35 }],
    speciality: '汗血宝马',
    skills: { military: { name: '汗血铁骑', desc: '冲击骑兵冲锋+30%', icon: '🏇' }, economy: { name: '汗血马市', desc: '马匹贸易+40%', icon: '💰' }, agriculture: { name: '谷地丰饶', desc: '农业+20%', icon: '🌾' }, diplomacy: { name: '商贸古国', desc: '外交谈判+15%', icon: '🤝' }, population: { name: '马场之民', desc: '牧民+20%', icon: '🐎' } },
    lore: '大宛居费尔干纳盆地，汗血宝马引来汉匈争购，商贸古国兼产波斯镔铁。',
    difficulty: 'medium', attitude: 'neutral'
  },

  yuhe: {
    id: 'yuhe', name: '玉河', nameEn: 'Yuhe', region: '葱岭', tier: '中等国', nationType: '母系',
    politicalSystem: '母系贵族议政制', industries: '农业、商业', religion: '多神教+圣女教', nationalSpecialty: '女国圣水',
    description: '玉河上游籽料，玉雕业兴盛，女国圣水产国（6/月）。',
    color: '#85C1E9', emblem: '💠', terrain: 'valley',
    resources: { jade: 4, silk: 1, spice: 0, horse: 1, iron: 0, gold: 2 },
    military: 35, economy: 65, diplomacy: 60, culture: 60, population: 5000,
    ruler: 'char_yuhe_001', capital: { x: 8, y: 42 },
    territory: [{ x: 4, y: 40 }, { x: 8, y: 40 }, { x: 12, y: 40 }, { x: 4, y: 44 }, { x: 8, y: 44 }, { x: 12, y: 44 }],
    speciality: '籽料玉雕',
    skills: { military: { name: '玉卫仪仗', desc: '仪卫防御+10%（极弱型）', icon: '🛡️' }, economy: { name: '圣水玉雕', desc: '圣水+籽料双专营', icon: '💧' }, agriculture: { name: '河上游田', desc: '河谷农业+15%', icon: '🌾' }, diplomacy: { name: '玉水赠礼', desc: '赠玉赠水好感x1.5', icon: '🎁' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '玉河踞玉河上游，籽料与圣水并出，母系女邦以玉雕与圣水立国。',
    difficulty: 'hard', attitude: 'neutral'
  },

  amazons: {
    id: 'amazons', name: '阿玛宗', nameEn: 'Amazon Warriors', region: '葱岭', tier: '中等国', nationType: '全女',
    politicalSystem: '全女部落酋长制', industries: '畜牧、重工', religion: '多神教+圣女教', nationalSpecialty: '女国神兵+女国圣药',
    description: '女性西逃汇聚建国的同源复仇国，猎头女卫，攻父系国掠夺/俘虏/歼灭男性+20%。',
    color: '#DC143C', emblem: '⚔️', terrain: 'mountain', isAllFemale: true,
    resources: { jade: 1, silk: 0, spice: 0, horse: 4, iron: 3, gold: 1 },
    military: 95, economy: 45, diplomacy: 35, culture: 55, population: 6000,
    ruler: 'char_amazon_001', capital: { x: 32, y: 33 },
    territory: [{ x: 28, y: 31 }, { x: 32, y: 31 }, { x: 36, y: 31 }, { x: 28, y: 35 }, { x: 32, y: 35 }, { x: 36, y: 35 }],
    speciality: '猎头女卫',
    skills: { military: { name: '战神之女', desc: '步兵攻+25%，掠夺+30%', icon: '⚔️' }, economy: { name: '以战养战', desc: '战利品翻倍，俘虏+15%', icon: '💰' }, agriculture: { name: '密林采集', desc: '山地采集+20%', icon: '🌿' }, diplomacy: { name: '武斗招亲', desc: '比武招亲联姻', icon: '💘' }, population: { name: '收养制度', desc: '收养女婴+掠夺女性自动入籍', icon: '👶' } },
    lore: '阿玛宗是不堪父权压迫的女性集体西逃汇聚建国，与斯基泰同源呼应、共叙血仇。城邦居山谷密林易守难攻，猎头女卫令商队胆寒。',
    difficulty: 'hard', attitude: 'aggressive'
  },

  xiuxun: {
    id: 'xiuxun', name: '休循', nameEn: 'Xiuxun', region: '葱岭', tier: '中等国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '农业、商业', religion: '多神教', nationalSpecialty: null,
    description: '河谷绿洲，葱岭粮仓，粮食+15%。',
    color: '#D68910', emblem: '🌾', terrain: 'valley',
    resources: { jade: 0, silk: 1, spice: 1, horse: 1, iron: 0, gold: 1 },
    military: 35, economy: 50, diplomacy: 50, culture: 35, population: 5000,
    ruler: 'char_xiuxun_001', capital: { x: 20, y: 42 },
    territory: [{ x: 16, y: 40 }, { x: 20, y: 40 }, { x: 24, y: 40 }, { x: 16, y: 44 }, { x: 20, y: 44 }, { x: 24, y: 44 }],
    speciality: '葱岭粮仓',
    skills: { military: { name: '粮仓守备', desc: '本土防御+15%', icon: '🛡️' }, economy: { name: '粮贸盈余', desc: '粮贸+20%', icon: '💰' }, agriculture: { name: '河谷沃田', desc: '粮食+15%', icon: '🌾' }, diplomacy: { name: '四邻输粮', desc: '援助外交+15', icon: '🤝' }, population: { name: '谷民安居', desc: '人口稳定', icon: '🏡' } },
    lore: '休循河谷沃野，是葱岭的粮仓，四邻缺粮皆仰给于此。',
    difficulty: 'hard', attitude: 'neutral'
  },

  wulei: {
    id: 'wulei', name: '无雷', nameEn: 'Wulei', region: '葱岭', tier: '小国', nationType: '父系',
    politicalSystem: '封建奴隶制', industries: '重工、农业', religion: '萨满教', nationalSpecialty: null,
    description: '帕米尔腹地铁矿，铁矿+15%，奴隶制+父权双重压迫，逃奴线通母系邻国。',
    color: '#424949', emblem: '⛏️', terrain: 'mountain',
    resources: { jade: 0, silk: 0, spice: 0, horse: 1, iron: 4, gold: 1 },
    military: 55, economy: 40, diplomacy: 30, culture: 30, population: 3500,
    ruler: 'char_wulei_001', capital: { x: 8, y: 51 },
    territory: [{ x: 4, y: 49 }, { x: 8, y: 49 }, { x: 12, y: 49 }, { x: 4, y: 53 }, { x: 8, y: 53 }, { x: 12, y: 53 }],
    speciality: '帕米尔铁矿',
    skills: { military: { name: '矿奴兵器', desc: '兵器产出+20%', icon: '⚒️' }, economy: { name: '铁矿专营', desc: '铁矿+15%', icon: '💰' }, agriculture: { name: '谷地薄田', desc: '农业+10%', icon: '🌾' }, diplomacy: { name: '高压统治', desc: '外交好感-10%', icon: '⛓️' }, population: { name: '矿奴劳作', desc: '奴隶产出+15%（叛乱风险+）', icon: '⛏️' } },
    lore: '无雷深居帕米尔腹地，铁矿滋养兵锋，封建奴隶制下逃奴不绝，逃亡线指向母系邻国。',
    difficulty: 'hard', attitude: 'aggressive'
  },

  lingshan: {
    id: 'lingshan', name: '灵山', nameEn: 'Lingshan', region: '葱岭', tier: '小国', nationType: '母系',
    politicalSystem: '母系宗教领袖制', industries: '轻工、服务', religion: '佛教+圣女教', nationalSpecialty: '女国圣药',
    description: '高山药草圣地，药草+25%，药女卫每回合恢复邻军15%。',
    color: '#82E0AA', emblem: '🌿', terrain: 'mountain',
    resources: { jade: 0, silk: 1, spice: 0, horse: 0, iron: 0, gold: 2 },
    military: 30, economy: 50, diplomacy: 55, culture: 70, population: 3500,
    ruler: 'char_lingshan_001', capital: { x: 32, y: 42 },
    territory: [{ x: 28, y: 40 }, { x: 32, y: 40 }, { x: 36, y: 40 }, { x: 28, y: 44 }, { x: 32, y: 44 }, { x: 36, y: 44 }],
    speciality: '药草圣地',
    skills: { military: { name: '药女卫', desc: '每回合恢复邻军15%', icon: '⚕️' }, economy: { name: '圣药专营', desc: '女国圣药外销', icon: '💰' }, agriculture: { name: '高山药圃', desc: '药草+25%', icon: '🌿' }, diplomacy: { name: '医者仁心', desc: '全阵营好感+10', icon: '⚕️' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '灵山是高山药草圣地，药女卫随军疗伤，女国圣药名扬西域。',
    difficulty: 'hard', attitude: 'friendly'
  },

  juandu: {
    id: 'juandu', name: '捐毒', nameEn: 'Juandu', region: '葱岭', tier: '小国', nationType: '父系',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: null,
    description: '帕米尔山口哨国，预警+50%，封闭山地部落。',
    color: '#616A6B', emblem: '🗻', terrain: 'mountain',
    resources: { jade: 0, silk: 0, spice: 0, horse: 2, iron: 1, gold: 1 },
    military: 45, economy: 30, diplomacy: 30, culture: 25, population: 3000,
    ruler: 'char_juandu_001', capital: { x: 20, y: 51 },
    territory: [{ x: 16, y: 49 }, { x: 20, y: 49 }, { x: 24, y: 49 }, { x: 16, y: 53 }, { x: 20, y: 53 }, { x: 24, y: 53 }],
    speciality: '山口哨戒',
    skills: { military: { name: '山口哨戒', desc: '预警+50%', icon: '🗻' }, economy: { name: '口税微薄', desc: '过口税+10%', icon: '💰' }, agriculture: { name: '高山牧羊', desc: '牧业+15%', icon: '🐐' }, diplomacy: { name: '封闭部落', desc: '外交范围-20%', icon: '🕊️' }, population: { name: '哨户部落', desc: '人口虽少皆兵', icon: '⛺' } },
    lore: '捐毒扼帕米尔山口，是西域的烽哨之国，山口封冻季贸易中断。',
    difficulty: 'hard', attitude: 'neutral'
  },

  puli: {
    id: 'puli', name: '蒲犁', nameEn: 'Puli', region: '葱岭', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '萨满教+圣女教', nationalSpecialty: null,
    description: '葱岭要塞，石头城防御+25，男匠奴精湛，圣女即萨满。',
    color: '#AEB6BF', emblem: '🏯', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 1, horse: 1, iron: 1, gold: 1 },
    military: 45, economy: 40, diplomacy: 40, culture: 40, population: 3000,
    ruler: 'char_puli_001', capital: { x: 32, y: 51 },
    territory: [{ x: 28, y: 49 }, { x: 32, y: 49 }, { x: 36, y: 49 }, { x: 28, y: 53 }, { x: 32, y: 53 }, { x: 36, y: 53 }],
    speciality: '石头城要塞',
    skills: { military: { name: '石头城', desc: '城防+25%', icon: '🏯' }, economy: { name: '要塞通衢', desc: '通道贸易+15%', icon: '💰' }, agriculture: { name: '山田牧作', desc: '山地产出+10%', icon: '🐐' }, diplomacy: { name: '圣女萨满', desc: '萨满与圣女教两界好感+10', icon: '🌸' }, population: { name: '匠户精湛', desc: '男匠奴工艺+15%', icon: '🔨' } },
    lore: '蒲犁石头城扼葱岭要塞南口，男匠奴工艺精湛，圣女兼任大萨满。',
    difficulty: 'hard', attitude: 'neutral'
  },

  yinai: {
    id: 'yinai', name: '依耐', nameEn: 'Yinai', region: '葱岭', tier: '小国', nationType: '普通',
    politicalSystem: '城邦市政制', industries: '轻工、商业', religion: '多神教', nationalSpecialty: null,
    description: '盐湖开采之国，盐+30%。',
    color: '#85929E', emblem: '🧂', terrain: 'desert',
    resources: { jade: 0, silk: 0, spice: 0, horse: 1, iron: 0, gold: 1 },
    military: 30, economy: 40, diplomacy: 40, culture: 25, population: 3000,
    ruler: 'char_yinai_001', capital: { x: 44, y: 51 },
    territory: [{ x: 40, y: 49 }, { x: 44, y: 49 }, { x: 48, y: 49 }, { x: 40, y: 53 }, { x: 44, y: 53 }, { x: 48, y: 53 }],
    speciality: '盐湖经济',
    skills: { military: { name: '盐丁卫队', desc: '本土防御+15%', icon: '🛡️' }, economy: { name: '盐湖专营', desc: '盐产出+30%', icon: '💰' }, agriculture: { name: '盐碱薄田', desc: '农业+5%', icon: '🌾' }, diplomacy: { name: '盐贸四方', desc: '盐路外交+10', icon: '🤝' }, population: { name: '盐工聚落', desc: '盐工家庭+15%', icon: '🧂' } },
    lore: '依耐以盐湖立国，白花花的盐是它通向四方的名片。',
    difficulty: 'hard', attitude: 'neutral'
  },

  // ======== ⑥ 青藏（8国：1父系+3普通+3母系+1全女）========

  yaochi: {
    id: 'yaochi', name: '瑶池', nameEn: 'Yaochi', region: '青藏', tier: '中等国', nationType: '母系',
    politicalSystem: '母系宗教领袖制', industries: '轻工、服务', religion: '佛教+圣女教', nationalSpecialty: '女国圣水',
    description: '西王母瑶池信仰，药草+25%，昆仑卫山地防+35%，凤翎军首创之邦。',
    color: '#4871E8', emblem: '🏔️', terrain: 'mountain',
    resources: { jade: 1, silk: 1, spice: 0, horse: 1, iron: 1, gold: 2 },
    military: 50, economy: 55, diplomacy: 60, culture: 85, population: 6000,
    ruler: 'char_yaochi_001', capital: { x: 56, y: 60 },
    territory: [{ x: 52, y: 58 }, { x: 56, y: 58 }, { x: 60, y: 58 }, { x: 52, y: 62 }, { x: 56, y: 62 }, { x: 60, y: 62 }],
    speciality: '西王母信仰',
    skills: { military: { name: '昆仑卫', desc: '山地防+35%', icon: '🏔️' }, economy: { name: '圣水药草', desc: '圣水药草双营+20%', icon: '💧' }, agriculture: { name: '瑶池药圃', desc: '药草+25%', icon: '🌿' }, diplomacy: { name: '圣域之名', desc: '信仰外交+20', icon: '⛩️' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '瑶池是西王母信仰的发源地，药草圣地，母系神权之邦。瑶姬将军在此首创独立女兵军团「凤翎军」。',
    difficulty: 'easy', attitude: 'friendly'
  },

  supi: {
    id: 'supi', name: '苏毗女国', nameEn: 'Supi Queendom', region: '青藏', tier: '大国', nationType: '全女',
    politicalSystem: '全女贵族议政制', industries: '农业、商业', religion: '圣女教', nationalSpecialty: '女国圣水+女国圣药',
    description: '高原女王古国王统延续（藏北），女官女商共治，女国商队商税+30%。',
    color: '#C0392B', emblem: '🧵', terrain: 'mountain', isAllFemale: true,
    resources: { jade: 2, silk: 2, spice: 1, horse: 2, iron: 1, gold: 3 },
    military: 65, economy: 75, diplomacy: 65, culture: 65, population: 9000,
    ruler: 'char_supi_001', capital: { x: 68, y: 60 },
    territory: [{ x: 64, y: 58 }, { x: 68, y: 58 }, { x: 72, y: 58 }, { x: 64, y: 62 }, { x: 68, y: 62 }, { x: 72, y: 62 }],
    speciality: '女国商队',
    skills: { military: { name: '高原女骑', desc: '山地防+25%，商路军费-5%', icon: '🐎' }, economy: { name: '转口枢纽', desc: '商税+30%，高原-南道转口', icon: '💰' }, agriculture: { name: '河谷青稞', desc: '高原农业+15%', icon: '🌾' }, diplomacy: { name: '商队纵横', desc: '高原外交+20', icon: '🤝' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '苏毗女国是藏北高原的女王古国，女官女商共治，女国商队纵横高原联通南道，圣水与圣药并出。',
    difficulty: 'medium', attitude: 'friendly'
  },

  xiongxiong: {
    id: 'xiongxiong', name: '象雄', nameEn: 'Zhangzhung', region: '青藏', tier: '中等国', nationType: '普通',
    politicalSystem: '贵族议政制', industries: '畜牧、重工', religion: '多神教', nationalSpecialty: '转型法典',
    description: '历史象雄古国（阿里），苯教之源，高原农牧，苯教律法统。',
    color: '#B9770E', emblem: '📜', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 1, horse: 2, iron: 2, gold: 1 },
    military: 50, economy: 45, diplomacy: 50, culture: 75, population: 6000,
    ruler: 'char_xiongxiong_001', capital: { x: 80, y: 69 },
    territory: [{ x: 76, y: 67 }, { x: 80, y: 67 }, { x: 84, y: 67 }, { x: 76, y: 71 }, { x: 80, y: 71 }, { x: 84, y: 71 }],
    speciality: '苯教之源',
    skills: { military: { name: '高原武装', desc: '高原作战+15%', icon: '🏔️' }, economy: { name: '农牧并作', desc: '高原农牧+15%', icon: '🐄' }, agriculture: { name: '阿里牧谷', desc: '牧谷+15%', icon: '🌾' }, diplomacy: { name: '古国之名', desc: '古国威望外交+15', icon: '📜' }, population: { name: '苯教聚落', desc: '信仰聚落稳定', icon: '⛩️' } },
    lore: '象雄是高原苯教文明古国，所传转型法典（苯教律法统）是西域制度转型的生效凭据。',
    difficulty: 'medium', attitude: 'neutral'
  },

  tangmao: {
    id: 'tangmao', name: '唐旄', nameEn: 'Tangmao', region: '青藏', tier: '小国', nationType: '普通',
    politicalSystem: '贵族议政制', industries: '农业、商业', religion: '多神教', nationalSpecialty: '转型法典',
    description: '历史唐旄（藏北），高原古道枢纽，古道市所在。',
    color: '#A569BD', emblem: '🏔️', terrain: 'mountain',
    resources: { jade: 0, silk: 1, spice: 0, horse: 1, iron: 0, gold: 2 },
    military: 30, economy: 45, diplomacy: 50, culture: 45, population: 3500,
    ruler: 'char_tangmao_001', capital: { x: 92, y: 60 },
    territory: [{ x: 88, y: 58 }, { x: 92, y: 58 }, { x: 96, y: 58 }, { x: 88, y: 62 }, { x: 92, y: 62 }, { x: 96, y: 62 }],
    speciality: '古道枢纽',
    skills: { military: { name: '古道戍卫', desc: '通道防御+15%', icon: '🛡️' }, economy: { name: '古道转口', desc: '转口贸易+20%', icon: '💰' }, agriculture: { name: '藏北田牧', desc: '田牧+10%', icon: '🌾' }, diplomacy: { name: '枢纽四方', desc: '过路外交+15', icon: '🤝' }, population: { name: '古道驿户', desc: '驿户+10%', icon: '🏘️' } },
    lore: '唐旄扼高原古道枢纽，与象雄争古道贸易正统，所传转型法典与象雄同源。',
    difficulty: 'hard', attitude: 'neutral'
  },

  faqiang: {
    id: 'faqiang', name: '发羌', nameEn: 'Faqiang', region: '青藏', tier: '中等国', nationType: '父系',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: '转型法典',
    description: '历史发羌部落联盟，羌人父系轻骑，控昆仑东端，与西羌同源联动。',
    color: '#935116', emblem: '🏹', terrain: 'steppe',
    resources: { jade: 0, silk: 0, spice: 0, horse: 3, iron: 2, gold: 1 },
    military: 60, economy: 40, diplomacy: 40, culture: 35, population: 5000,
    ruler: 'char_faqiang_001', capital: { x: 56, y: 69 },
    territory: [{ x: 52, y: 67 }, { x: 56, y: 67 }, { x: 60, y: 67 }, { x: 52, y: 71 }, { x: 56, y: 71 }, { x: 60, y: 71 }],
    speciality: '羌人轻骑',
    skills: { military: { name: '羌骑游击', desc: '轻骑游击+20%', icon: '🏹' }, economy: { name: '牧业皮毛', desc: '皮毛+15%', icon: '💰' }, agriculture: { name: '羌塘牧场', desc: '牧场+15%', icon: '🐐' }, diplomacy: { name: '西羌同源', desc: '西羌好感+20', icon: '🤝' }, population: { name: '部落繁衍', desc: '部落人口+15%', icon: '⛺' } },
    lore: '发羌是羌人父系部落联盟，与西羌同源联动，控昆仑东端，所传转型法典沿古道流布。',
    difficulty: 'hard', attitude: 'neutral'
  },

  bailan: {
    id: 'bailan', name: '白兰', nameEn: 'Bailan', region: '青藏', tier: '大国', nationType: '母系',
    politicalSystem: '母系部落酋长制', industries: '畜牧、重工', religion: '多神教', nationalSpecialty: '女国圣药',
    description: '历史白兰羌，高原牧场盟主，牦牛畜群，圣药产国中唯一非圣女教特例。',
    color: '#D68910', emblem: '🐂', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 0, horse: 2, iron: 1, gold: 2 },
    military: 55, economy: 55, diplomacy: 55, culture: 50, population: 8000,
    ruler: 'char_bailan_001', capital: { x: 68, y: 69 },
    territory: [{ x: 64, y: 67 }, { x: 68, y: 67 }, { x: 72, y: 67 }, { x: 64, y: 71 }, { x: 68, y: 71 }, { x: 72, y: 71 }],
    speciality: '高原牧场',
    skills: { military: { name: '牧场联盟军', desc: '盟军协同+15%', icon: '🛡️' }, economy: { name: '牦牛畜群', desc: '牧业+20%，牦牛运力', icon: '🐂' }, agriculture: { name: '高原药理', desc: '药草+15%（圣药等效加持）', icon: '🌿' }, diplomacy: { name: '羌女联盟', desc: '母系盟国外交+15', icon: '🤝' }, population: { name: '牧场部落', desc: '牧区人口稳定', icon: '⛺' } },
    lore: '白兰是白兰羌的高原牧场盟主，以高原药理传统等效加持女国圣药——七产国中唯一的非圣女教特例（改宗圣女教则产量+20%）。',
    difficulty: 'medium', attitude: 'friendly'
  },

  xuannu: {
    id: 'xuannu', name: '玄女', nameEn: 'Xuannu', region: '青藏', tier: '小国', nationType: '母系',
    politicalSystem: '母系君主专政制', industries: '均衡（基准）', religion: '多神教+圣女教', nationalSpecialty: '女国神兵',
    description: '九天玄女兵法传承，武将培养+20%，阵法闻名，玄女阵兵输出。',
    color: '#7D3C98', emblem: '⚔️', terrain: 'mountain',
    resources: { jade: 0, silk: 1, spice: 0, horse: 1, iron: 2, gold: 1 },
    military: 60, economy: 40, diplomacy: 45, culture: 70, population: 3500,
    ruler: 'char_xuannu_001', capital: { x: 80, y: 60 },
    territory: [{ x: 76, y: 58 }, { x: 80, y: 58 }, { x: 84, y: 58 }, { x: 76, y: 62 }, { x: 80, y: 62 }, { x: 84, y: 62 }],
    speciality: '兵法阵图',
    skills: { military: { name: '玄女阵法', desc: '阵法+10%，经验+25%', icon: '⚔️' }, economy: { name: '神兵外销', desc: '女国神兵输出', icon: '💰' }, agriculture: { name: '雪谷耕牧', desc: '雪谷产出+10%', icon: '🌾' }, diplomacy: { name: '兵法之名', desc: '军事外交+15', icon: '📜' }, population: { name: '圣水受孕', desc: '人口增长+15%', icon: '🌊' } },
    lore: '玄女传九天玄女兵法，小国而兵甲森然，玄女阵兵是西域闻名的女兵佣队。',
    difficulty: 'medium', attitude: 'neutral'
  },

  qarqan: {
    id: 'qarqan', name: '婼羌', nameEn: 'Qarqan', region: '青藏', tier: '小国', nationType: '普通',
    politicalSystem: '部落酋长制', industries: '畜牧、重工', religion: '萨满教', nationalSpecialty: '沙漠水囊',
    description: '昆仑东端山口（若羌），羌人通道，与西羌特殊贸易，沙漠水囊产地。',
    color: '#99A3A4', emblem: '🏔️', terrain: 'mountain',
    resources: { jade: 1, silk: 0, spice: 0, horse: 2, iron: 1, gold: 1 },
    military: 45, economy: 40, diplomacy: 45, culture: 30, population: 3500,
    ruler: 'char_qarqan_001', capital: { x: 92, y: 69 },
    territory: [{ x: 88, y: 67 }, { x: 92, y: 67 }, { x: 96, y: 67 }, { x: 88, y: 71 }, { x: 92, y: 71 }, { x: 96, y: 71 }],
    speciality: '昆仑山口',
    skills: { military: { name: '山口猎队', desc: '山口防御+20%，预警+30%', icon: '🏔️' }, economy: { name: '羌人互市', desc: '西羌互市贸易+25%', icon: '💰' }, agriculture: { name: '山口牧猎', desc: '牧猎+15%', icon: '🐐' }, diplomacy: { name: '羌道之桥', desc: '西羌好感+20', icon: '🤝' }, population: { name: '水囊匠户', desc: '水囊工艺传承', icon: '🫗' } },
    lore: '婼羌扼昆仑东端山口衔接南道，是羌人通道与西羌互市的桥梁，所制沙漠水囊行销西域。',
    difficulty: 'medium', attitude: 'neutral'
  }
};

// Re-export from split files for backward compatibility
export { MAJOR_POWERS } from './majorPowers.js';
export { OASIS_POINTS } from './oasisPoints.js';

export const NATION_LIST = Object.values(NATIONS);
export const NATION_COUNT = NATION_LIST.length;
export const ALL_FEMALE_NATIONS = NATION_LIST.filter(n => n.isAllFemale);

// ===== 六大区域统计（供选择界面/图例使用）=====
export const REGION_STATS = {
  '天山以北': { count: 7, desc: '父系居多（4父系+2普通+1全女）·匈奴走廊' },
  '天山东部': { count: 7, desc: '1父系+5普通+1全女·丝路咽喉汉匈拉锯' },
  '北道': { count: 9, desc: '1父系+5普通+2母系+1全女·文化中心' },
  '南道': { count: 9, desc: '1父系+5普通+2母系+1全女·玉石之路' },
  '葱岭': { count: 10, desc: '2父系+4普通+3母系+1全女·丝路西端天险' },
  '青藏': { count: 8, desc: '1父系+3普通+3母系+1全女·高原圣域西羌通道' }
};
