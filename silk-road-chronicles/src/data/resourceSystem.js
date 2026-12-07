/**
 * Resource System v2 - 完整资源-系统闭环（对齐 story 正典）
 * 核心循环: 农业→商业→人口→军事→工业→资源→农业
 * 18大奴隶市场（每区域3个）+ 12核心市场（每区域2个）+ 距离定价 + 月度结算
 */

// ===== 18 SLAVE MARKETS (story·18大奴隶市场·每区域3个) =====
export const SLAVE_MARKETS_V2 = {
  wusun: {
    id: 'wusun', name: '乌孙奴市', icon: '🐎',
    desc: '专卖斯基泰/阿玛宗女性奴（第三国掠获流入）＋男劳奴（战俘）',
    location: { x: 8, y: 6 }, nation: 'wusun',
    supply: {
      maleLaborer:   { base: 30, price: 50,  desc: '草原男劳奴' },
      femaleLaborer: { base: 18, price: 90,  desc: '斯基泰/阿玛宗女奴（专卖）' },
      artisan:       { base: 10, price: 175, desc: '各族匠奴' },
      dancer:        { base: 3,  price: 200, desc: '少量舞女' },
      warrior:       { base: 25, price: 125, desc: '乌孙战奴（骑术精湛）' },
      concubine:     { base: 4,  price: 285, desc: '少量侍妾' },
    },
    specialty: ['warrior', 'femaleLaborer'], femaleRatio: 0.25,
  },
  huje: {
    id: 'huje', name: '呼揭奴市', icon: '⚒️',
    desc: '男劳奴为主（邻斯基泰部众·战俘涌入）',
    location: { x: 20, y: 6 }, nation: 'huje',
    supply: {
      maleLaborer:   { base: 50, price: 45,  desc: '草原男劳奴（体格强壮）' },
      femaleLaborer: { base: 8,  price: 65,  desc: '草原女劳奴' },
      artisan:       { base: 6,  price: 170, desc: '草原匠奴' },
      dancer:        { base: 2,  price: 195, desc: '少量舞女' },
      warrior:       { base: 30, price: 120, desc: '战奴（战斗力强）' },
      concubine:     { base: 2,  price: 295, desc: '少量侍妾' },
    },
    specialty: ['warrior', 'maleLaborer'], femaleRatio: 0.15,
  },
  qiemi: {
    id: 'qiemi', name: '且弥奴市', icon: '🛤️',
    desc: '男劳奴为主（天山通道苦力）',
    location: { x: 44, y: 6 }, nation: 'qiemi',
    supply: {
      maleLaborer:   { base: 35, price: 48,  desc: '通道苦力男劳奴' },
      femaleLaborer: { base: 6,  price: 68,  desc: '少量女劳奴' },
      artisan:       { base: 4,  price: 172, desc: '少量匠奴' },
      dancer:        { base: 1,  price: 200, desc: '极少舞女' },
      warrior:       { base: 15, price: 130, desc: '过境战奴' },
      concubine:     { base: 1,  price: 300, desc: '极少侍妾' },
    },
    specialty: ['maleLaborer'], femaleRatio: 0.14,
  },
  cheshi: {
    id: 'cheshi', name: '车师奴市', icon: '🏹',
    desc: '男劳奴（战俘）最多（父系封建奴隶制）',
    location: { x: 56, y: 15 }, nation: 'cheshi',
    supply: {
      maleLaborer:   { base: 60, price: 45,  desc: '交河战俘男劳奴' },
      femaleLaborer: { base: 10, price: 70,  desc: '屯田女劳奴' },
      artisan:       { base: 12, price: 165, desc: '匠奴' },
      dancer:        { base: 4,  price: 190, desc: '少量舞女' },
      warrior:       { base: 30, price: 122, desc: '战奴' },
      concubine:     { base: 3,  price: 280, desc: '少量侍妾' },
    },
    specialty: ['maleLaborer', 'warrior'], femaleRatio: 0.16,
  },
  karakhoja: {
    id: 'karakhoja', name: '高昌奴市', icon: '🍇',
    desc: '男女均衡，品类齐全',
    location: { x: 68, y: 15 }, nation: 'karakhoja',
    supply: {
      maleLaborer:   { base: 25, price: 52,  desc: '各族男劳奴' },
      femaleLaborer: { base: 25, price: 72,  desc: '各族女劳奴' },
      artisan:       { base: 15, price: 168, desc: '各族匠奴' },
      dancer:        { base: 10, price: 188, desc: '各族舞女' },
      warrior:       { base: 8,  price: 138, desc: '少量战奴' },
      concubine:     { base: 8,  price: 275, desc: '各族侍妾' },
    },
    specialty: ['artisan', 'dancer'], femaleRatio: 0.42,
  },
  yiwu: {
    id: 'yiwu', name: '伊吾奴市', icon: '🧂',
    desc: '男劳/女劳（屯田），小规模低价',
    location: { x: 80, y: 24 }, nation: 'yiwu',
    supply: {
      maleLaborer:   { base: 15, price: 42,  desc: '屯田男劳奴' },
      femaleLaborer: { base: 12, price: 62,  desc: '屯田女劳奴' },
      artisan:       { base: 5,  price: 160, desc: '少量匠奴' },
      dancer:        { base: 2,  price: 185, desc: '少量舞女' },
      warrior:       { base: 3,  price: 135, desc: '极少战奴' },
      concubine:     { base: 2,  price: 265, desc: '少量侍妾' },
    },
    specialty: ['maleLaborer', 'femaleLaborer'], femaleRatio: 0.38,
  },
  kashgar: {
    id: 'kashgar', name: '疏勒奴市', icon: '🏪',
    desc: '西域最大奴市·全品类（价-5%、供+30%）',
    location: { x: 32, y: 24 }, nation: 'kashgar',
    supply: {
      maleLaborer:   { base: 40, price: 55,  desc: '西域各族男劳奴' },
      femaleLaborer: { base: 30, price: 75,  desc: '各族女劳奴' },
      artisan:       { base: 20, price: 170, desc: '各族匠奴' },
      dancer:        { base: 12, price: 190, desc: '龟兹/疏勒舞女' },
      warrior:       { base: 15, price: 140, desc: '各族战奴' },
      concubine:     { base: 8,  price: 280, desc: '各族侍妾' },
    },
    specialty: ['artisan', 'dancer'], femaleRatio: 0.35,
  },
  kucha: {
    id: 'kucha', name: '龟兹奴市', icon: '🎵',
    desc: '女家奴最多、品质最高',
    location: { x: 44, y: 24 }, nation: 'kucha',
    supply: {
      maleLaborer:   { base: 10, price: 58,  desc: '少量男劳奴' },
      femaleLaborer: { base: 20, price: 78,  desc: '龟兹女家奴' },
      artisan:       { base: 12, price: 172, desc: '乐舞匠奴' },
      dancer:        { base: 18, price: 195, desc: '龟兹乐舞女（品质最高）' },
      warrior:       { base: 3,  price: 145, desc: '少量战奴' },
      concubine:     { base: 10, price: 290, desc: '龟兹侍妾（貌美）' },
    },
    specialty: ['dancer', 'concubine'], femaleRatio: 0.55,
  },
  karashahr: {
    id: 'karashahr', name: '焉耆奴市', icon: '⚒️',
    desc: '男劳奴/男匠奴为主（母系邦）',
    location: { x: 44, y: 33 }, nation: 'karashahr',
    supply: {
      maleLaborer:   { base: 30, price: 50,  desc: '男劳奴' },
      femaleLaborer: { base: 10, price: 70,  desc: '少量女劳奴' },
      artisan:       { base: 15, price: 168, desc: '男匠奴（锻造闻名）' },
      dancer:        { base: 3,  price: 195, desc: '少量舞女' },
      warrior:       { base: 6,  price: 135, desc: '少量战奴' },
      concubine:     { base: 2,  price: 280, desc: '极少侍妾' },
    },
    specialty: ['maleLaborer', 'artisan'], femaleRatio: 0.20,
  },
  shanshan: {
    id: 'shanshan', name: '鄯善奴市', icon: '🏜️',
    desc: '原楼兰奴市·男女均衡品类齐全',
    location: { x: 68, y: 42 }, nation: 'shanshan',
    supply: {
      maleLaborer:   { base: 22, price: 52,  desc: '各族男劳奴' },
      femaleLaborer: { base: 22, price: 72,  desc: '各族女劳奴' },
      artisan:       { base: 10, price: 170, desc: '各族匠奴' },
      dancer:        { base: 10, price: 190, desc: '罗布泊舞女' },
      warrior:       { base: 5,  price: 140, desc: '少量战奴' },
      concubine:     { base: 8,  price: 278, desc: '各族侍妾' },
    },
    specialty: ['dancer', 'femaleLaborer'], femaleRatio: 0.42,
  },
  yarkand: {
    id: 'yarkand', name: '莎车奴市', icon: '🗡️',
    desc: '男女均衡，女家奴多',
    location: { x: 44, y: 42 }, nation: 'yarkand',
    supply: {
      maleLaborer:   { base: 20, price: 52,  desc: '各族男劳奴' },
      femaleLaborer: { base: 25, price: 74,  desc: '女家奴（织毯歌舞）' },
      artisan:       { base: 10, price: 170, desc: '刀匠奴' },
      dancer:        { base: 12, price: 190, desc: '歌舞女' },
      warrior:       { base: 5,  price: 138, desc: '少量战奴' },
      concubine:     { base: 10, price: 282, desc: '各族侍妾' },
    },
    specialty: ['dancer', 'femaleLaborer'], femaleRatio: 0.46,
  },
  khotan: {
    id: 'khotan', name: '于阗奴市', icon: '💎',
    desc: '女匠奴/女劳奴为主（玉作坊）',
    location: { x: 92, y: 42 }, nation: 'khotan',
    supply: {
      maleLaborer:   { base: 12, price: 58,  desc: '少量男劳奴' },
      femaleLaborer: { base: 30, price: 72,  desc: '于阗女工（擅长纺织）' },
      artisan:       { base: 18, price: 168, desc: '玉作坊匠奴' },
      dancer:        { base: 8,  price: 188, desc: '于阗舞女（能歌善舞）' },
      warrior:       { base: 3,  price: 148, desc: '少量战奴' },
      concubine:     { base: 8,  price: 272, desc: '于阗侍妾（貌美）' },
    },
    specialty: ['femaleLaborer', 'artisan', 'concubine'], femaleRatio: 0.62,
  },
  dayuan: {
    id: 'dayuan', name: '大宛奴市', icon: '🐎',
    desc: '男劳奴为主（邻阿玛宗·战俘品质高）',
    location: { x: 20, y: 33 }, nation: 'dayuan',
    supply: {
      maleLaborer:   { base: 45, price: 48,  desc: '费尔干纳男劳奴' },
      femaleLaborer: { base: 12, price: 68,  desc: '谷地女劳奴' },
      artisan:       { base: 10, price: 172, desc: '匠奴' },
      dancer:        { base: 4,  price: 192, desc: '少量舞女' },
      warrior:       { base: 25, price: 122, desc: '战俘战奴（品质高）' },
      concubine:     { base: 3,  price: 288, desc: '少量侍妾' },
    },
    specialty: ['maleLaborer', 'warrior'], femaleRatio: 0.17,
  },
  wulei: {
    id: 'wulei', name: '无雷奴市', icon: '⛏️',
    desc: '男劳奴（矿场劳役·父系封建）',
    location: { x: 8, y: 51 }, nation: 'wulei',
    supply: {
      maleLaborer:   { base: 40, price: 46,  desc: '矿场劳役男奴' },
      femaleLaborer: { base: 5,  price: 66,  desc: '少量女劳奴' },
      artisan:       { base: 6,  price: 174, desc: '矿匠奴' },
      dancer:        { base: 1,  price: 198, desc: '极少舞女' },
      warrior:       { base: 12, price: 128, desc: '少量战奴' },
      concubine:     { base: 1,  price: 298, desc: '极少侍妾' },
    },
    specialty: ['maleLaborer'], femaleRatio: 0.12,
  },
  puli: {
    id: 'puli', name: '蒲犁奴市', icon: '🏯',
    desc: '男匠奴精湛（要塞通道南口）',
    location: { x: 32, y: 51 }, nation: 'puli',
    supply: {
      maleLaborer:   { base: 20, price: 50,  desc: '要塞男劳奴' },
      femaleLaborer: { base: 6,  price: 70,  desc: '少量女劳奴' },
      artisan:       { base: 18, price: 165, desc: '蒲犁男匠奴（工艺精湛）' },
      dancer:        { base: 2,  price: 195, desc: '极少舞女' },
      warrior:       { base: 5,  price: 132, desc: '少量战奴' },
      concubine:     { base: 1,  price: 292, desc: '极少侍妾' },
    },
    specialty: ['artisan'], femaleRatio: 0.15,
  },
  bailan: {
    id: 'bailan', name: '白兰奴市', icon: '🐂',
    desc: '男劳奴/女劳奴（牧业）',
    location: { x: 68, y: 69 }, nation: 'bailan',
    supply: {
      maleLaborer:   { base: 25, price: 48,  desc: '牧场男劳奴' },
      femaleLaborer: { base: 18, price: 68,  desc: '牧场女劳奴' },
      artisan:       { base: 6,  price: 170, desc: '毡坊匠奴' },
      dancer:        { base: 3,  price: 192, desc: '少量舞女' },
      warrior:       { base: 8,  price: 130, desc: '羌系战奴' },
      concubine:     { base: 3,  price: 285, desc: '少量侍妾' },
    },
    specialty: ['maleLaborer', 'femaleLaborer'], femaleRatio: 0.34,
  },
  qarqan: {
    id: 'qarqan', name: '婼羌奴市', icon: '🏔️',
    desc: '昆仑山口羌人互市（与西羌交易）',
    location: { x: 92, y: 69 }, nation: 'qarqan',
    supply: {
      maleLaborer:   { base: 20, price: 48,  desc: '羌系男劳奴' },
      femaleLaborer: { base: 10, price: 68,  desc: '羌系女劳奴' },
      artisan:       { base: 4,  price: 172, desc: '少量匠奴' },
      dancer:        { base: 2,  price: 196, desc: '少量舞女' },
      warrior:       { base: 10, price: 126, desc: '西羌战奴' },
      concubine:     { base: 2,  price: 290, desc: '少量侍妾' },
    },
    specialty: ['warrior', 'maleLaborer'], femaleRatio: 0.22,
  },
  tangmao: {
    id: 'tangmao', name: '唐旄奴市', icon: '🛤️',
    desc: '古道枢纽转运奴市·规模小',
    location: { x: 92, y: 60 }, nation: 'tangmao',
    supply: {
      maleLaborer:   { base: 15, price: 46,  desc: '转运男劳奴' },
      femaleLaborer: { base: 8,  price: 66,  desc: '转运女劳奴' },
      artisan:       { base: 3,  price: 170, desc: '少量匠奴' },
      dancer:        { base: 2,  price: 190, desc: '少量舞女' },
      warrior:       { base: 4,  price: 132, desc: '少量战奴' },
      concubine:     { base: 1,  price: 285, desc: '极少侍妾' },
    },
    specialty: ['maleLaborer'], femaleRatio: 0.25,
  },
};

// ===== 12 CORE TRADE MARKETS (story·十二核心市场·每区域2个·交易区域特产+势力特产) =====
export const TRADE_MARKETS = {
  wusun_tianma: {
    id: 'wusun_tianma', name: '乌孙天马市', icon: '🐎',
    desc: '伊犁马匹皮毛集散，天马交易核心',
    location: { x: 8, y: 6 }, nation: 'wusun', region: '天山以北',
    goods: { horse: { basePrice: 32, supply: 55 }, fur: { basePrice: 11, supply: 25 }, leather: { basePrice: 9, supply: 20 }, iron: { basePrice: 20, supply: 10 } },
    demand: ['silk', 'spice', 'wine', 'salt'],
  },
  huje_hushi: {
    id: 'huje_hushi', name: '呼揭互市', icon: '🏹',
    desc: '准噶尔畜产互市，匈奴皮毛中转',
    location: { x: 20, y: 6 }, nation: 'huje', region: '天山以北',
    goods: { horse: { basePrice: 30, supply: 45 }, fur: { basePrice: 12, supply: 35 }, leather: { basePrice: 10, supply: 25 }, iron: { basePrice: 18, supply: 15 } },
    demand: ['silk', 'jade', 'gold'],
  },
  karakhoja_dash: {
    id: 'karakhoja_dash', name: '高昌大市', icon: '🍇',
    desc: '丝路重镇，瓜果陶器美酒集散',
    location: { x: 68, y: 15 }, nation: 'karakhoja', region: '天山东部',
    goods: { fruit: { basePrice: 10, supply: 50 }, wine: { basePrice: 14, supply: 40 }, cotton: { basePrice: 13, supply: 30 }, iron: { basePrice: 18, supply: 20 } },
    demand: ['silk', 'jade', 'horse'],
  },
  yiwu_huozhan: {
    id: 'yiwu_huozhan', name: '伊吾货栈', icon: '🧂',
    desc: '河西门户，汉朝商货入西域第一市',
    location: { x: 80, y: 24 }, nation: 'yiwu', region: '天山东部',
    goods: { salt: { basePrice: 8, supply: 45 }, fruit: { basePrice: 10, supply: 35 }, silk: { basePrice: 26, supply: 25 }, spice: { basePrice: 22, supply: 20 } },
    demand: ['horse', 'fur', 'jade'],
  },
  kashgar_bazaar: {
    id: 'kashgar_bazaar', name: '疏勒大巴扎', icon: '🏪',
    desc: '西域第一大市：南北道交汇，全品类（价-5%、供+30%）',
    location: { x: 32, y: 24 }, nation: 'kashgar', region: '北道',
    goods: { silk: { basePrice: 28, supply: 50 }, spice: { basePrice: 22, supply: 45 }, cotton: { basePrice: 12, supply: 30 }, dye: { basePrice: 18, supply: 20 }, wine: { basePrice: 15, supply: 15 } },
    demand: ['iron', 'horse', 'jade'],
  },
  kucha_yue: {
    id: 'kucha_yue', name: '龟兹乐市', icon: '🎵',
    desc: '西域文化中心，乐谱梵卷美酒',
    location: { x: 44, y: 24 }, nation: 'kucha', region: '北道',
    goods: { wine: { basePrice: 14, supply: 40 }, cotton: { basePrice: 13, supply: 30 }, iron: { basePrice: 18, supply: 20 }, incense: { basePrice: 16, supply: 25 } },
    demand: ['silk', 'jade', 'horse'],
  },
  khotan_jade: {
    id: 'khotan_jade', name: '于阗玉市', icon: '💎',
    desc: '玉龙喀什玉都，昆仑玉髓交易核心',
    location: { x: 92, y: 42 }, nation: 'khotan', region: '南道',
    goods: { jade: { basePrice: 45, supply: 40 }, silk: { basePrice: 30, supply: 25 }, cotton: { basePrice: 14, supply: 20 }, herb: { basePrice: 20, supply: 15 } },
    demand: ['iron', 'spice', 'wine'],
  },
  yarkand_huo: {
    id: 'yarkand_huo', name: '莎车货栈', icon: '🗡️',
    desc: '丝路岔口，南道最大商贸中转',
    location: { x: 44, y: 42 }, nation: 'yarkand', region: '南道',
    goods: { silk: { basePrice: 26, supply: 40 }, spice: { basePrice: 21, supply: 35 }, jade: { basePrice: 44, supply: 20 }, wine: { basePrice: 15, supply: 20 }, iron: { basePrice: 18, supply: 18 } },
    demand: ['horse', 'fur', 'gold'],
  },
  dayuan_hanxue: {
    id: 'dayuan_hanxue', name: '大宛汗血市', icon: '🏇',
    desc: '费尔干纳商贸古国，汗血马香料钢刀',
    location: { x: 20, y: 33 }, nation: 'dayuan', region: '葱岭',
    goods: { horse: { basePrice: 35, supply: 50 }, leather: { basePrice: 10, supply: 30 }, fur: { basePrice: 12, supply: 20 }, spice: { basePrice: 20, supply: 25 } },
    demand: ['silk', 'spice', 'iron', 'wine'],
  },
  qingluan_yudiao: {
    id: 'qingluan_yudiao', name: '青鸾玉雕市', icon: '🦚',
    desc: '母系商贸盟主，青玉矿脉玉雕核心',
    location: { x: 8, y: 33 }, nation: 'qingluan', region: '葱岭',
    goods: { jade: { basePrice: 46, supply: 35 }, silk: { basePrice: 27, supply: 30 }, spice: { basePrice: 21, supply: 30 }, gem: { basePrice: 70, supply: 12 } },
    demand: ['iron', 'horse', 'gold'],
  },
  supi_shang: {
    id: 'supi_shang', name: '苏毗商市', icon: '🧵',
    desc: '女国商队转口，高原商税枢纽',
    location: { x: 68, y: 60 }, nation: 'supi', region: '青藏',
    goods: { silk: { basePrice: 29, supply: 30 }, fur: { basePrice: 12, supply: 35 }, herb: { basePrice: 20, supply: 30 }, gold: { basePrice: 55, supply: 15 } },
    demand: ['horse', 'salt', 'iron'],
  },
  tangmao_gudao: {
    id: 'tangmao_gudao', name: '唐旄古道市', icon: '🏔️',
    desc: '高原古道枢纽，牦牛高原药草',
    location: { x: 92, y: 60 }, nation: 'tangmao', region: '青藏',
    goods: { herb: { basePrice: 21, supply: 35 }, fur: { basePrice: 12, supply: 30 }, salt: { basePrice: 9, supply: 25 }, camel: { basePrice: 30, supply: 15 } },
    demand: ['silk', 'wine', 'iron'],
  },
};

// ===== NATION SPECIALTIES (城邦特产 · 50国) =====
export const NATION_SPECIALTIES = {
  // 天山以北
  wusun: ['horse', 'fur', 'leather'], huje: ['horse', 'fur', 'iron'], chigu: ['iron', 'jade', 'incense'],
  scythians: ['horse', 'fur', 'iron'], qiemi: ['horse', 'iron'], yulishi: ['horse', 'fur'], danhan: ['horse', 'fruit'],
  // 天山东部
  cheshi: ['iron', 'food', 'stone'], karakhoja: ['wine', 'fruit', 'silk', 'cotton'], pulei: ['horse', 'fur', 'wood'],
  huhu: ['wine', 'fruit', 'silk'], ruoshui: ['herb', 'silk', 'fish'], yiwu: ['fruit', 'salt', 'silk'], beilu: ['horse', 'fur', 'food'],
  // 北道
  xiliang: ['silk', 'herb', 'dye'], yuezhi: ['horse', 'fur', 'salt'], kashgar: ['silk', 'spice', 'cotton', 'jade'],
  kucha: ['wine', 'cotton', 'iron', 'incense'], karashahr: ['iron', 'coal', 'ore', 'fish'], aksu: ['wine', 'fruit'],
  kroran: ['iron', 'fish', 'salt'], wensu: ['iron', 'stone'], weili: ['fish', 'food'],
  // 南道
  dongnv: ['silk', 'herb', 'dye'], khotan: ['jade', 'silk', 'cotton'], yarkand: ['iron', 'steel', 'silk', 'dye'],
  shanshan: ['salt', 'camel', 'jade'], charklik: ['salt', 'cotton', 'jade', 'camel'], niya: ['silk', 'relic', 'spice'],
  jumi: ['wine', 'spice', 'herb', 'silk'], pishan: ['jade', 'fruit'], xiaowan: ['silk', 'herb', 'dye'],
  // 葱岭
  qingluan: ['jade', 'silk', 'spice', 'gem'], dayuan: ['horse', 'leather', 'spice'], amazons: ['horse', 'fur', 'iron'],
  yuhe: ['jade', 'gem'], xiuxun: ['food', 'silk'], wulei: ['iron', 'ore', 'stone'], lingshan: ['herb', 'fur'],
  juandu: ['fur', 'falcon', 'horse'], puli: ['stone', 'iron', 'spice'], yinai: ['salt', 'fur'],
  // 青藏
  yaochi: ['herb', 'incense', 'silk'], supi: ['horse', 'fur', 'silk', 'gold'], xiongxiong: ['incense', 'fur', 'stone'],
  tangmao: ['food', 'camel', 'gold', 'herb'], faqiang: ['horse', 'leather', 'fur'], bailan: ['fur', 'leather', 'herb'],
  xuannu: ['iron', 'tools', 'horse'], qarqan: ['fur', 'salt', 'camel', 'stone'],
};

// ===== DISTANCE-BASED PRICING =====
export function calculateMarketPrice(market, goodId, basePrice, playerLocation) {
  if (!market.location || !playerLocation) return basePrice;
  const dist = Math.abs(market.location.x - playerLocation.x) + Math.abs(market.location.y - playerLocation.y);
  let mult;
  if (dist <= 10) mult = 0.7;
  else if (dist <= 20) mult = 0.85;
  else if (dist <= 30) mult = 1.0;
  else if (dist <= 40) mult = 1.15;
  else mult = 1.3;
  const spec = NATION_SPECIALTIES[market.nation];
  if (spec && spec.includes(goodId)) mult *= 0.8;
  return Math.floor(basePrice * mult);
}

// ===== TURN SYSTEM (月度回合制) =====
export const TURN_SYSTEM = {
  months: ['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'],
  seasons: ['春','春','春','夏','夏','夏','秋','秋','秋','冬','冬','冬'],
  seasonEffects: {
    '春': { foodBonus: 1.3, desc: '春耕时节，粮食+30%' },
    '夏': { foodBonus: 1.0, tradeBonus: 1.1, desc: '商贸旺季，商业+10%' },
    '秋': { foodBonus: 1.5, desc: '秋收时节，粮食+50%' },
    '冬': { foodBonus: 0.6, militaryBonus: 0.8, desc: '寒冬，粮食-40%，军耗+20%' },
  },
  getMonthInfo(turn) {
    const year = Math.floor((turn - 1) / 12) + 1;
    const month = (turn - 1) % 12;
    const season = this.seasons[month];
    return { turn, year, month, monthName: this.months[month], season, effect: this.seasonEffects[season] };
  },
  refreshMarketSupply(market) {
    const r = {};
    Object.entries(market.supply).forEach(([g, d]) => {
      r[g] = { ...d, current: d.base <= 0 ? 0 : Math.floor(d.base * (0.7 + Math.random() * 0.6)) };
    });
    return r;
  },
};

// ===== PRODUCTION CHAIN =====
export const PRODUCTION_CHAIN = {
  agriculture: {
    levelBonus: { 1: 1.0, 2: 1.3, 3: 1.6, 4: 2.0, 5: 2.5 },
  },
  commerce: {
    levelBonus: { 1: 1.0, 2: 1.3, 3: 1.6, 4: 2.0, 5: 2.5 },
  },
  population: {
    growthRate: { 1: 0.005, 2: 0.008, 3: 0.012, 4: 0.015, 5: 0.020 },
    maxPopulation: { 1: 500, 2: 2000, 3: 5000, 4: 15000, 5: 30000 },
  },
  military: {
    foodConsumption: 0.1,
    goldConsumption: 0.05,
  },
};

// ===== OFFICIAL SYSTEM (文官系统) =====
export const OFFICIAL_SYSTEM = {
  stats: {
    administration: { name: '行政', icon: '📜' },
    economy:        { name: '经济', icon: '💰' },
    agriculture:    { name: '农学', icon: '🌾' },
    diplomacy:      { name: '外交', icon: '🤝' },
    intelligence:   { name: '智谋', icon: '🧠' },
  },
  ranks: [
    { name: '小吏', minLevel: 1, bonus: 0, maxProjects: 1 },
    { name: '书吏', minLevel: 3, bonus: 0.05, maxProjects: 2 },
    { name: '主簿', minLevel: 5, bonus: 0.10, maxProjects: 3 },
    { name: '长史', minLevel: 8, bonus: 0.15, maxProjects: 4 },
    { name: '别驾', minLevel: 12, bonus: 0.20, maxProjects: 5 },
    { name: '军师', minLevel: 15, bonus: 0.30, maxProjects: 6 },
    { name: '丞相', minLevel: 20, bonus: 0.40, maxProjects: 8 },
  ],
  createOfficial(name, gender, source) {
    const stats = {};
    Object.keys(this.stats).forEach(key => {
      stats[key] = Math.floor(Math.random() * 70) + 30;
    });
    return {
      id: `off_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name, gender, source, type: 'official',
      level: 1, exp: 0, stats,
      loyalty: 70 + Math.floor(Math.random() * 20),
      rank: this.ranks[0], assignedTask: null,
    };
  },
};

// ===== GENERAL RECRUITMENT =====
export const GENERAL_RECRUITMENT = {
  cityHire: { cost: { gold: 500 }, cooldown: 3 },
  slaveTraining: {
    fromConcubine: { cost: { gold: 500, food: 100 }, turns: 30, result: 'femaleGeneral' },
    fromArtisan:   { cost: { gold: 400, food: 100 }, turns: 25, result: 'maleGeneral' },
    fromWarrior:   { cost: { gold: 350, food: 80 },  turns: 20, result: 'maleGeneral' },
  },
  captureSurrender: { chance: 0.3, loyaltyBase: 40 },
};

// ===== MONTHLY SETTLEMENT =====
export const MONTHLY_SETTLEMENT = {
  execute(state) {
    const info = TURN_SYSTEM.getMonthInfo(state.turn);
    const se = info.effect;
    const res = { turnInfo: info, production: {}, consumption: {}, events: [], population: {} };

    // 1. Agriculture
    const farmSlaves = state.slaves.assigned.labor_farm || 0;
    let foodProd = farmSlaves * 2 + (state.cityStats.food_production || 0);
    foodProd = Math.floor(foodProd * (se.foodBonus || 1.0) * (PRODUCTION_CHAIN.agriculture.levelBonus[state.nationLevel] || 1.0));
    state.resources.food += foodProd;
    res.production.food = foodProd;

    // 2. Industry
    const mineSlaves = state.slaves.assigned.labor_mine || 0;
    const woodSlaves = state.slaves.assigned.labor_wood || 0;
    state.resources.ore += mineSlaves;
    state.resources.wood += woodSlaves;
    res.production.ore = mineSlaves;
    res.production.wood = woodSlaves;

    // Forge: ore → iron
    if (state.cityProjects.forge_1) {
      const conv = Math.min(state.resources.ore, 4);
      state.resources.ore -= conv;
      state.resources.iron += Math.floor(conv / 2);
      res.production.iron = Math.floor(conv / 2);
    }

    // 3. Commerce
    const merchants = state.citizens.assigned.merchant || 0;
    let goldProd = merchants * 10 + (state.cityStats.gold_production || 0);
    const tradeBonus = se.tradeBonus || 1.0;
    const commBonus = PRODUCTION_CHAIN.commerce.levelBonus[state.nationLevel] || 1.0;
    goldProd = Math.floor(goldProd * tradeBonus * commBonus);
    if ((state.citizens.inventory.femaleMerchant || 0) > 0) goldProd = Math.floor(goldProd * 1.3);
    // Official economy bonus
    (state.officials || []).forEach(o => {
      if (o.assignedTask === 'commerce') goldProd = Math.floor(goldProd * (1 + (o.stats.economy || 0) * 0.005));
    });
    state.player.gold += goldProd;
    res.production.gold = goldProd;

    // 4. Military consumption
    const army = state.totalArmy;
    const winterPen = se.militaryBonus ? (2 - se.militaryBonus) : 1.0;
    const foodCost = Math.floor(army * PRODUCTION_CHAIN.military.foodConsumption * winterPen);
    const goldCost = Math.floor(army * PRODUCTION_CHAIN.military.goldConsumption * winterPen);
    state.resources.food -= foodCost;
    state.player.gold -= goldCost;
    res.consumption.food = foodCost;
    res.consumption.gold = goldCost;

    // 5. Population growth
    const gr = PRODUCTION_CHAIN.population.growthRate[state.nationLevel] || 0.005;
    const maxPop = PRODUCTION_CHAIN.population.maxPopulation[state.nationLevel] || 500;
    if (state.tribe.population < maxPop && state.resources.food > 50) {
      const growth = Math.floor(state.tribe.population * gr);
      state.tribe.population = Math.min(maxPop, state.tribe.population + growth);
      res.population.growth = growth;
    }

    // 6. Entertainment
    const ent = state.slaves.assigned.entertainment || 0;
    if (ent > 0) {
      const entGold = ent * 5;
      state.player.gold += entGold;
      res.production.entertainmentGold = entGold;
    }

    // 7. Tax
    if (state.unlockedAbilities.includes('taxation')) {
      const tax = Math.floor(state.tribe.population * 0.1);
      state.player.gold += tax;
      res.production.tax = tax;
    }

    // 8. Controlled tribes income
    state.controlledTribes.forEach(() => { state.resources.food += 5; state.player.gold += 3; });

    // 9. Trade routes
    const trBonus = commBonus;
    state.tradeRoutes.forEach(t => { state.player.gold += Math.floor((t.income || 10) * trBonus); });

    // 10. General EXP
    (state.generals || []).forEach(g => {
      g.exp += 10;
      const needed = g.level * 100;
      if (g.exp >= needed) {
        g.level++; g.exp -= needed;
        const ranks = [
          { name: '伍长', minLevel: 1, maxTroops: 200 },
          { name: '什长', minLevel: 3, maxTroops: 500 },
          { name: '百夫长', minLevel: 5, maxTroops: 1000 },
          { name: '千夫长', minLevel: 8, maxTroops: 2000 },
          { name: '将军', minLevel: 12, maxTroops: 5000 },
          { name: '大将军', minLevel: 18, maxTroops: 10000 },
        ];
        for (let i = ranks.length - 1; i >= 0; i--) {
          if (g.level >= ranks[i].minLevel) { g.rank = ranks[i]; break; }
        }
        const sk = Object.keys(g.stats);
        g.stats[sk[Math.floor(Math.random() * sk.length)]] += 2;
      }
    });

    // 11. Official EXP
    (state.officials || []).forEach(o => {
      o.exp += 8;
      const needed = o.level * 80;
      if (o.exp >= needed) {
        o.level++; o.exp -= needed;
        for (let i = OFFICIAL_SYSTEM.ranks.length - 1; i >= 0; i--) {
          if (o.level >= OFFICIAL_SYSTEM.ranks[i].minLevel) { o.rank = OFFICIAL_SYSTEM.ranks[i]; break; }
        }
        const sk = Object.keys(o.stats);
        o.stats[sk[Math.floor(Math.random() * sk.length)]] += 2;
      }
    });

    // 12. Slave training completion
    state.slaves.training = (state.slaves.training || []).filter(t => {
      t.turnsLeft--;
      if (t.turnsLeft <= 0) {
        if (t.resultCategory === 'citizens') {
          state.citizens.inventory[t.result] = (state.citizens.inventory[t.result] || 0) + 1;
          state.citizens.total++;
        } else if (t.resultCategory === 'army') {
          if (t.result === 'eliteSoldier') state.army.infantry += 10;
        }
        return false;
      }
      return true;
    });

    // 13. Triggered events
    if (state.checkAndTriggerEvents) {
      res.events = state.checkAndTriggerEvents();
    }

    return res;
  },
};