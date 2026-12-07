/**
 * World Data - 六大势力(Major Powers) · 50城邦 · 172部落
 * 数据正典来源：story/ 九篇设定文档（50国/六大区域/18奴市/6全女国/六大势力）
 * Resources: wood, ore, slaves, recruitment, garrisons
 */

// ===== 172 TRIBES（覆盖全部50国·story 正典）=====
export const TRIBES_FULL = [
  // —— ① 天山以北 ——
  // 乌孙 (6 tribes)
  { id:'t_017', name:'天马部落', x:5, y:5, nation:'wusun', pop:2000, res:{horse:40,leather:20}, troops:200, type:'nomadic' },
  { id:'t_018', name:'草原部落', x:10, y:9, nation:'wusun', pop:1500, res:{horse:30,food:15}, troops:150, type:'nomadic' },
  { id:'t_019', name:'猎鹰部落', x:6, y:9, nation:'wusun', pop:800, res:{fur:20,horse:15}, troops:100, type:'nomadic' },
  { id:'t_020', name:'狼群部落', x:9, y:5, nation:'wusun', pop:1200, res:{horse:25,leather:15}, troops:180, type:'nomadic' },
  { id:'t_021', name:'雪原部落', x:7, y:7, nation:'wusun', pop:600, res:{fur:25,iron:10}, troops:80, type:'nomadic' },
  { id:'t_127', name:'雪山部落', x:11, y:11, nation:'wusun', pop:400, res:{fur:25,iron:10}, troops:60, type:'nomadic' },
  // 呼揭 (4 tribes · 原康居诸部并入)
  { id:'t_071', name:'牧场部落', x:17, y:5, nation:'huje', pop:1800, res:{horse:35,leather:20}, troops:160, type:'nomadic' },
  { id:'t_072', name:'铁骑部落', x:21, y:9, nation:'huje', pop:1200, res:{horse:25,iron:15}, troops:140, type:'nomadic' },
  { id:'t_073', name:'草原部落', x:19, y:7, nation:'huje', pop:1000, res:{horse:20,food:15}, troops:120, type:'nomadic' },
  { id:'t_074', name:'狼旗部落', x:22, y:5, nation:'huje', pop:800, res:{fur:20,horse:15}, troops:100, type:'nomadic' },
  // 赤谷国 (3 tribes · 原北庭诸部并入)
  { id:'t_104', name:'军镇部落', x:29, y:5, nation:'chigu', pop:800, res:{iron:20,horse:15}, troops:70, type:'settled' },
  { id:'t_105', name:'屯军部落', x:33, y:9, nation:'chigu', pop:600, res:{food:20,wood:10}, troops:60, type:'settled' },
  { id:'t_106', name:'铁壁部落', x:31, y:7, nation:'chigu', pop:500, res:{iron:15,stone:15}, troops:50, type:'settled' },
  // 斯基泰 (3 tribes - all female)
  { id:'t_129', name:'铁骑女族', x:5, y:14, nation:'scythians', pop:900, res:{horse:30,iron:15}, troops:160, type:'nomadic', female:true },
  { id:'t_130', name:'密林女族', x:9, y:18, nation:'scythians', pop:700, res:{fur:25,herb:15}, troops:120, type:'nomadic', female:true },
  { id:'t_131', name:'鸣镝女族', x:7, y:16, nation:'scythians', pop:800, res:{horse:25,fur:20}, troops:140, type:'nomadic', female:true },
  // 且弥 (3 tribes · 原突骑施主力并入)
  { id:'t_097', name:'狼群部落', x:41, y:5, nation:'qiemi', pop:1500, res:{horse:30,leather:20}, troops:180, type:'nomadic' },
  { id:'t_098', name:'铁蹄部落', x:45, y:9, nation:'qiemi', pop:1200, res:{horse:25,iron:15}, troops:160, type:'nomadic' },
  { id:'t_099', name:'风暴部落', x:43, y:7, nation:'qiemi', pop:800, res:{horse:20,fur:15}, troops:140, type:'nomadic' },
  // 郁立师 (2 tribes)
  { id:'t_100', name:'苇泽部落', x:53, y:5, nation:'yulishi', pop:700, res:{food:20,fish:15}, troops:50, type:'settled' },
  { id:'t_173', name:'红柳部落', x:56, y:8, nation:'yulishi', pop:450, res:{herb:15,food:15}, troops:30, type:'settled' },
  // 单桓 (3 tribes · 原处密并入)
  { id:'t_132', name:'红山部落', x:65, y:5, nation:'danhan', pop:500, res:{food:25,fruit:15}, troops:30, type:'settled' },
  { id:'t_133', name:'绿谷部落', x:69, y:9, nation:'danhan', pop:450, res:{fruit:20,food:15}, troops:25, type:'settled' },
  { id:'t_176', name:'处密部落', x:67, y:7, nation:'danhan', pop:400, res:{horse:15,food:10}, troops:25, type:'nomadic' },
  // —— ② 天山东部 ——
  // 蒲类 (3 tribes)
  { id:'t_134', name:'蒲海部落', x:41, y:14, nation:'pulei', pop:1200, res:{horse:30,fur:20}, troops:150, type:'nomadic' },
  { id:'t_135', name:'巴里坤部落', x:45, y:18, nation:'pulei', pop:1000, res:{horse:25,food:20}, troops:130, type:'nomadic' },
  { id:'t_136', name:'松林部落', x:43, y:16, nation:'pulei', pop:700, res:{wood:25,fur:15}, troops:90, type:'nomadic' },
  // 车师 (3 tribes)
  { id:'t_174', name:'交河部落', x:53, y:14, nation:'cheshi', pop:700, res:{food:20,iron:15}, troops:80, type:'settled' },
  { id:'t_175', name:'坎儿井部落', x:57, y:18, nation:'cheshi', pop:600, res:{food:25,water:20}, troops:50, type:'settled' },
  { id:'t_178', name:'五垒部落', x:55, y:16, nation:'cheshi', pop:500, res:{food:15,stone:15}, troops:45, type:'settled' },
  // 高昌 (3 tribes)
  { id:'t_101', name:'僧院部落', x:65, y:14, nation:'karakhoja', pop:700, res:{incense:20,food:15}, troops:40, type:'settled' },
  { id:'t_102', name:'佛窟部落', x:69, y:18, nation:'karakhoja', pop:500, res:{incense:15,stone:10}, troops:30, type:'settled' },
  { id:'t_103', name:'火焰部落', x:67, y:16, nation:'karakhoja', pop:600, res:{food:15,iron:10}, troops:35, type:'settled' },
  // 狐胡 (2 tribes)
  { id:'t_137', name:'葡萄沟部落', x:77, y:14, nation:'huhu', pop:600, res:{wine:25,fruit:20}, troops:30, type:'settled' },
  { id:'t_138', name:'火洲驿站', x:81, y:18, nation:'huhu', pop:500, res:{food:15,camel:15}, troops:25, type:'settled' },
  // 弱水国 (3 tribes - all female)
  { id:'t_139', name:'圣泉女族', x:89, y:14, nation:'ruoshui', pop:600, res:{herb:30,water:20}, troops:40, type:'settled', female:true },
  { id:'t_140', name:'弱水女族', x:93, y:18, nation:'ruoshui', pop:500, res:{fish:25,herb:15}, troops:30, type:'settled', female:true },
  { id:'t_141', name:'守泉女族', x:91, y:16, nation:'ruoshui', pop:400, res:{herb:25,silk:10}, troops:35, type:'settled', female:true },
  // 卑陆 (2 tribes)
  { id:'t_145', name:'北狄部落', x:65, y:23, nation:'beilu', pop:700, res:{horse:25,fur:15}, troops:80, type:'nomadic' },
  { id:'t_146', name:'旱田部落', x:69, y:27, nation:'beilu', pop:500, res:{food:25,cotton:10}, troops:40, type:'settled' },
  // 伊吾 (3 tribes)
  { id:'t_142', name:'哈密瓜部落', x:77, y:23, nation:'yiwu', pop:600, res:{fruit:30,food:20}, troops:30, type:'settled' },
  { id:'t_143', name:'屯田部落', x:81, y:27, nation:'yiwu', pop:550, res:{food:30,wood:10}, troops:35, type:'settled' },
  { id:'t_144', name:'雪泉部落', x:79, y:25, nation:'yiwu', pop:400, res:{water:20,food:15}, troops:20, type:'settled' },
  // —— ③ 北道 ——
  // 西梁女国 (5 tribes - all female)
  { id:'t_041', name:'百花女族', x:5, y:23, nation:'xiliang', pop:800, res:{herb:25,silk:15}, troops:40, type:'settled', female:true },
  { id:'t_042', name:'织云女族', x:9, y:27, nation:'xiliang', pop:700, res:{silk:25,dye:15}, troops:30, type:'settled', female:true },
  { id:'t_043', name:'月泉女族', x:6, y:27, nation:'xiliang', pop:600, res:{herb:20,water:25}, troops:25, type:'settled', female:true },
  { id:'t_044', name:'丝语女族', x:8, y:23, nation:'xiliang', pop:750, res:{silk:20,cotton:15}, troops:35, type:'settled', female:true },
  { id:'t_045', name:'子母女族', x:7, y:25, nation:'xiliang', pop:900, res:{food:25,herb:20}, troops:30, type:'settled', female:true },
  // 月氏 (3 tribes)
  { id:'t_147', name:'月骑部落', x:17, y:23, nation:'yuezhi', pop:1200, res:{horse:35,fur:15}, troops:160, type:'nomadic' },
  { id:'t_148', name:'白龙堆部落', x:21, y:27, nation:'yuezhi', pop:800, res:{salt:20,stone:15}, troops:100, type:'nomadic' },
  { id:'t_149', name:'月泉部落', x:19, y:25, nation:'yuezhi', pop:700, res:{water:25,herb:15}, troops:70, type:'settled' },
  // 疏勒 (5 tribes)
  { id:'t_029', name:'巴扎部落', x:29, y:23, nation:'kashgar', pop:1200, res:{silk:20,spice:20}, troops:60, type:'settled' },
  { id:'t_030', name:'织毯部落', x:33, y:27, nation:'kashgar', pop:800, res:{cotton:20,dye:15}, troops:40, type:'settled' },
  { id:'t_031', name:'商队部落', x:30, y:25, nation:'kashgar', pop:1000, res:{silk:15,spice:15}, troops:50, type:'nomadic' },
  { id:'t_032', name:'工匠部落', x:34, y:23, nation:'kashgar', pop:600, res:{tools:20,wood:10}, troops:30, type:'settled' },
  { id:'t_125', name:'西口商队', x:32, y:29, nation:'kashgar', pop:450, res:{silk:20,spice:20}, troops:20, type:'nomadic' },
  // 龟兹 (5 tribes)
  { id:'t_005', name:'千佛部落', x:41, y:32, nation:'kucha', pop:1200, res:{incense:20,cotton:15}, troops:80, type:'settled' },
  { id:'t_006', name:'乐舞部落', x:46, y:36, nation:'kucha', pop:1000, res:{silk:15,food:20}, troops:50, type:'settled' },
  { id:'t_007', name:'石窟部落', x:42, y:36, nation:'kucha', pop:700, res:{stone:25,ore:10}, troops:40, type:'settled' },
  { id:'t_008', name:'铁器部落', x:45, y:32, nation:'kucha', pop:600, res:{iron:20,coal:15}, troops:70, type:'settled' },
  { id:'t_009', name:'葡萄部落', x:43, y:34, nation:'kucha', pop:800, res:{wine:25,food:15}, troops:30, type:'settled' },
  // 焉耆 (6 tribes · 原焉耆南并入)
  { id:'t_022', name:'铁山部落', x:41, y:23, nation:'karashahr', pop:900, res:{iron:30,coal:20}, troops:80, type:'settled' },
  { id:'t_023', name:'锻造部落', x:45, y:27, nation:'karashahr', pop:700, res:{iron:20,wood:15}, troops:60, type:'settled' },
  { id:'t_024', name:'矿脉部落', x:43, y:25, nation:'karashahr', pop:600, res:{ore:25,gold:5}, troops:50, type:'settled' },
  { id:'t_025', name:'铁匠部落', x:46, y:23, nation:'karashahr', pop:500, res:{iron:15,tools:20}, troops:40, type:'settled' },
  { id:'t_107', name:'湖畔女族', x:42, y:27, nation:'karashahr', pop:600, res:{fish:20,food:15}, troops:25, type:'settled' },
  { id:'t_108', name:'水田部落', x:44, y:29, nation:'karashahr', pop:500, res:{food:25,reed:10}, troops:20, type:'settled' },
  // 姑墨 (3 tribes)
  { id:'t_026', name:'葡萄部落', x:53, y:23, nation:'aksu', pop:800, res:{wine:30,food:15}, troops:30, type:'settled' },
  { id:'t_027', name:'酿酒部落', x:57, y:27, nation:'aksu', pop:600, res:{wine:25,water:20}, troops:20, type:'settled' },
  { id:'t_028', name:'果园部落', x:55, y:25, nation:'aksu', pop:700, res:{fruit:25,food:15}, troops:25, type:'settled' },
  // 危须 (4 tribes · 原轮台军屯并入)
  { id:'t_055', name:'渔盐部落', x:53, y:32, nation:'kroran', pop:500, res:{fish:25,salt:15}, troops:20, type:'settled' },
  { id:'t_056', name:'湖畔部落', x:57, y:36, nation:'kroran', pop:400, res:{fish:20,reed:15}, troops:15, type:'settled' },
  { id:'t_057', name:'水草部落', x:55, y:34, nation:'kroran', pop:350, res:{fish:15,food:10}, troops:10, type:'settled' },
  { id:'t_060', name:'军屯部落', x:56, y:32, nation:'kroran', pop:700, res:{food:20,horse:10}, troops:60, type:'settled' },
  // 温宿 (3 tribes)
  { id:'t_114', name:'铁山部落', x:65, y:32, nation:'wensu', pop:600, res:{iron:25,ore:15}, troops:50, type:'settled' },
  { id:'t_115', name:'马场部落', x:69, y:36, nation:'wensu', pop:500, res:{horse:20,iron:10}, troops:40, type:'nomadic' },
  { id:'t_116', name:'矿谷部落', x:67, y:34, nation:'wensu', pop:400, res:{iron:20,stone:10}, troops:30, type:'settled' },
  // 尉犁 (5 tribes · 原轮台灌垦诸部并入)
  { id:'t_117', name:'渔港部落', x:77, y:32, nation:'weili', pop:500, res:{fish:25,food:15}, troops:20, type:'settled' },
  { id:'t_118', name:'灌溉部落', x:81, y:36, nation:'weili', pop:450, res:{food:20,water:20}, troops:15, type:'settled' },
  { id:'t_119', name:'河畔部落', x:79, y:34, nation:'weili', pop:400, res:{fish:15,food:20}, troops:15, type:'settled' },
  { id:'t_058', name:'屯垦部落', x:80, y:32, nation:'weili', pop:800, res:{food:30,wood:10}, troops:50, type:'settled' },
  { id:'t_059', name:'垦殖部落', x:82, y:37, nation:'weili', pop:600, res:{food:25,cotton:10}, troops:40, type:'settled' },
  // —— ④ 南道 ——
  // 东女国 (7 tribes - all female · 原罗布泊两部并入)
  { id:'t_109', name:'织锦女族', x:77, y:41, nation:'dongnv', pop:700, res:{silk:25,herb:15}, troops:35, type:'settled', female:true },
  { id:'t_110', name:'药草女族', x:81, y:45, nation:'dongnv', pop:600, res:{herb:30,silk:10}, troops:25, type:'settled', female:true },
  { id:'t_111', name:'女王卫族', x:79, y:43, nation:'dongnv', pop:800, res:{iron:15,silk:20}, troops:60, type:'settled', female:true },
  { id:'t_112', name:'高原女族', x:83, y:47, nation:'dongnv', pop:500, res:{herb:20,food:15}, troops:20, type:'nomadic', female:true },
  { id:'t_113', name:'织女族', x:82, y:41, nation:'dongnv', pop:650, res:{silk:30,dye:15}, troops:30, type:'settled', female:true },
  { id:'t_003', name:'罗布女族', x:77, y:47, nation:'dongnv', pop:900, res:{fish:25,salt:20}, troops:60, type:'settled', female:true },
  { id:'t_126', name:'沙漠游骑女族', x:83, y:41, nation:'dongnv', pop:350, res:{food:10,camel:10}, troops:30, type:'nomadic', female:true },
  // 莎车 (5 tribes · 原叶尔羌两部并入)
  { id:'t_033', name:'刀匠部落', x:41, y:41, nation:'yarkand', pop:700, res:{iron:20,steel:15}, troops:60, type:'settled' },
  { id:'t_034', name:'歌舞部落', x:45, y:45, nation:'yarkand', pop:600, res:{silk:15,food:15}, troops:30, type:'settled' },
  { id:'t_035', name:'铁矿部落', x:43, y:43, nation:'yarkand', pop:500, res:{iron:25,ore:15}, troops:50, type:'settled' },
  { id:'t_085', name:'染坊部落', x:42, y:45, nation:'yarkand', pop:600, res:{dye:25,silk:15}, troops:20, type:'settled' },
  { id:'t_086', name:'织女部落', x:46, y:41, nation:'yarkand', pop:500, res:{silk:20,cotton:15}, troops:15, type:'settled' },
  // 精绝 (5 tribes · 原于阗西两部并入)
  { id:'t_052', name:'古墓部落', x:53, y:41, nation:'niya', pop:400, res:{relic:15,gold:10}, troops:20, type:'settled' },
  { id:'t_053', name:'沙海部落', x:57, y:45, nation:'niya', pop:300, res:{food:10,spice:10}, troops:10, type:'nomadic' },
  { id:'t_054', name:'遗迹部落', x:55, y:43, nation:'niya', pop:350, res:{relic:10,stone:15}, troops:15, type:'settled' },
  { id:'t_121', name:'河畔部落', x:54, y:45, nation:'niya', pop:400, res:{food:15,cotton:10}, troops:15, type:'settled' },
  { id:'t_122', name:'矿工部落', x:56, y:41, nation:'niya', pop:350, res:{jade:20,ore:10}, troops:10, type:'settled' },
  // 鄯善 (6 tribes · 原楼兰三并入)
  { id:'t_001', name:'盐泽部落', x:65, y:41, nation:'shanshan', pop:800, res:{food:20,salt:15}, troops:50, type:'settled' },
  { id:'t_002', name:'流沙部落', x:69, y:45, nation:'shanshan', pop:600, res:{food:10,sand_pearl:10}, troops:30, type:'nomadic' },
  { id:'t_004', name:'玉门部落', x:71, y:41, nation:'shanshan', pop:500, res:{jade:10,food:10}, troops:40, type:'settled' },
  { id:'t_014', name:'沙暴部落', x:66, y:47, nation:'shanshan', pop:700, res:{food:15,horse:10}, troops:60, type:'nomadic' },
  { id:'t_015', name:'驿站部落', x:70, y:43, nation:'shanshan', pop:500, res:{food:10,camel:15}, troops:30, type:'settled' },
  { id:'t_016', name:'烽火部落', x:67, y:44, nation:'shanshan', pop:400, res:{wood:10,stone:10}, troops:50, type:'settled' },
  // 扜弥 (6 tribes · 原克里雅并入)
  { id:'t_046', name:'玉石部落', x:53, y:50, nation:'jumi', pop:500, res:{jade:20,food:10}, troops:20, type:'settled' },
  { id:'t_047', name:'葡萄部落', x:57, y:54, nation:'jumi', pop:400, res:{wine:20,food:10}, troops:15, type:'settled' },
  { id:'t_048', name:'织工部落', x:55, y:52, nation:'jumi', pop:350, res:{cotton:15,silk:10}, troops:10, type:'settled' },
  { id:'t_088', name:'香料部落', x:54, y:54, nation:'jumi', pop:400, res:{spice:25,food:10}, troops:10, type:'settled' },
  { id:'t_089', name:'沙金部落', x:56, y:50, nation:'jumi', pop:350, res:{gold:15,jade:10}, troops:10, type:'settled' },
  { id:'t_090', name:'绿洲部落', x:53, y:52, nation:'jumi', pop:300, res:{food:15,spice:10}, troops:8, type:'settled' },
  // 且末 (6 tribes · 原且末南并入)
  { id:'t_049', name:'织毯部落', x:65, y:50, nation:'charklik', pop:450, res:{cotton:15,dye:10}, troops:15, type:'settled' },
  { id:'t_050', name:'盐池部落', x:69, y:54, nation:'charklik', pop:350, res:{salt:20,food:10}, troops:10, type:'settled' },
  { id:'t_051', name:'玉工部落', x:67, y:52, nation:'charklik', pop:300, res:{jade:15,stone:10}, troops:10, type:'settled' },
  { id:'t_091', name:'盐湖部落', x:66, y:54, nation:'charklik', pop:400, res:{salt:25,food:10}, troops:15, type:'settled' },
  { id:'t_092', name:'碱地部落', x:70, y:50, nation:'charklik', pop:300, res:{salt:15,stone:10}, troops:10, type:'settled' },
  { id:'t_093', name:'牧羊部落', x:68, y:52, nation:'charklik', pop:350, res:{food:10,leather:10}, troops:12, type:'nomadic' },
  // 皮山 (3 tribes)
  { id:'t_064', name:'果园部落', x:77, y:50, nation:'pishan', pop:450, res:{fruit:25,food:10}, troops:15, type:'settled' },
  { id:'t_065', name:'瓜农部落', x:81, y:54, nation:'pishan', pop:400, res:{fruit:20,food:15}, troops:10, type:'settled' },
  { id:'t_066', name:'花农部落', x:79, y:52, nation:'pishan', pop:350, res:{herb:15,dye:10}, troops:10, type:'settled' },
  // 小宛 (2 tribes · 原隐族花田并入)
  { id:'t_128', name:'绿洲隐族', x:89, y:50, nation:'xiaowan', pop:300, res:{food:15,herb:10}, troops:15, type:'settled' },
  { id:'t_087', name:'花田部落', x:93, y:54, nation:'xiaowan', pop:450, res:{dye:20,herb:10}, troops:10, type:'settled' },
  // 于阗 (5 tribes)
  { id:'t_010', name:'玉石部落', x:89, y:41, nation:'khotan', pop:1100, res:{jade:30,gold:10}, troops:60, type:'settled' },
  { id:'t_011', name:'河畔部落', x:93, y:45, nation:'khotan', pop:900, res:{food:25,cotton:15}, troops:50, type:'settled' },
  { id:'t_012', name:'织锦部落', x:92, y:41, nation:'khotan', pop:800, res:{silk:20,dye:15}, troops:40, type:'settled' },
  { id:'t_013', name:'矿工部落', x:90, y:45, nation:'khotan', pop:600, res:{jade:15,ore:20}, troops:50, type:'settled' },
  { id:'t_120', name:'玉雕部落', x:94, y:43, nation:'khotan', pop:500, res:{jade:30,gold:10}, troops:20, type:'settled' },
  // —— ⑤ 葱岭 ——
  // 青鸾 (2 tribes · 原粟特商队钱庄并入)
  { id:'t_067', name:'商队部落', x:5, y:32, nation:'qingluan', pop:1500, res:{silk:25,spice:25}, troops:40, type:'nomadic' },
  { id:'t_068', name:'钱庄部落', x:9, y:36, nation:'qingluan', pop:800, res:{gold:20,silk:15}, troops:30, type:'settled' },
  // 大宛 (5 tribes · 原粟特驿站并入)
  { id:'t_075', name:'马场部落', x:17, y:32, nation:'dayuan', pop:1400, res:{horse:40,leather:15}, troops:130, type:'nomadic' },
  { id:'t_076', name:'汗血部落', x:21, y:36, nation:'dayuan', pop:1000, res:{horse:35,food:10}, troops:120, type:'nomadic' },
  { id:'t_077', name:'谷地部落', x:19, y:34, nation:'dayuan', pop:800, res:{food:20,horse:20}, troops:80, type:'settled' },
  { id:'t_078', name:'天马部落', x:22, y:32, nation:'dayuan', pop:600, res:{horse:30,gold:5}, troops:100, type:'nomadic' },
  { id:'t_069', name:'驿站部落', x:18, y:37, nation:'dayuan', pop:600, res:{food:15,camel:15}, troops:20, type:'settled' },
  // 阿玛宗 (5 tribes - all female)
  { id:'t_036', name:'猎豹女族', x:29, y:32, nation:'amazons', pop:600, res:{horse:20,fur:15}, troops:120, type:'nomadic', female:true },
  { id:'t_037', name:'鹰翼女族', x:35, y:36, nation:'amazons', pop:500, res:{horse:15,iron:10}, troops:100, type:'nomadic', female:true },
  { id:'t_038', name:'烈焰女族', x:30, y:36, nation:'amazons', pop:700, res:{iron:15,horse:20}, troops:150, type:'nomadic', female:true },
  { id:'t_039', name:'月影女族', x:34, y:32, nation:'amazons', pop:400, res:{fur:20,gold:5}, troops:80, type:'nomadic', female:true },
  { id:'t_040', name:'战矛女族', x:32, y:34, nation:'amazons', pop:550, res:{iron:20,leather:15}, troops:130, type:'nomadic', female:true },
  // 玉河 (2 tribes · 原竭石宝石矿工并入)
  { id:'t_079', name:'宝石部落', x:5, y:41, nation:'yuhe', pop:500, res:{gem:25,gold:10}, troops:20, type:'settled' },
  { id:'t_080', name:'矿工部落', x:9, y:45, nation:'yuhe', pop:400, res:{jade:20,ore:15}, troops:25, type:'settled' },
  // 休循 (2 tribes · 原疏勒西山口并入)
  { id:'t_070', name:'译经部落', x:17, y:45, nation:'xiuxun', pop:500, res:{book:10,food:15}, troops:15, type:'settled' },
  { id:'t_123', name:'山口部落', x:21, y:44, nation:'xiuxun', pop:500, res:{spice:15,silk:15}, troops:35, type:'settled' },
  // 灵山 (2 tribes)
  { id:'t_150', name:'灵山药农', x:29, y:41, nation:'lingshan', pop:600, res:{herb:35,food:10}, troops:30, type:'settled' },
  { id:'t_151', name:'雪莲部落', x:33, y:45, nation:'lingshan', pop:500, res:{herb:25,fur:10}, troops:25, type:'settled' },
  // 无雷 (2 tribes)
  { id:'t_081', name:'石匠部落', x:5, y:50, nation:'wulei', pop:350, res:{stone:20,ore:10}, troops:15, type:'settled' },
  { id:'t_177', name:'铁谷部落', x:9, y:54, nation:'wulei', pop:500, res:{iron:25,ore:15}, troops:45, type:'settled' },
  // 捐毒 (3 tribes · 原乌恰并入)
  { id:'t_094', name:'猎鹰部落', x:17, y:50, nation:'juandu', pop:450, res:{fur:20,falcon:10}, troops:35, type:'nomadic' },
  { id:'t_095', name:'山鹰部落', x:21, y:54, nation:'juandu', pop:350, res:{fur:15,iron:10}, troops:30, type:'nomadic' },
  { id:'t_096', name:'雪岭部落', x:19, y:52, nation:'juandu', pop:300, res:{fur:15,herb:10}, troops:25, type:'nomadic' },
  // 蒲犁 (3 tribes · 原塔什库尔干石城并入)
  { id:'t_082', name:'石城部落', x:29, y:50, nation:'puli', pop:500, res:{stone:25,iron:10}, troops:40, type:'settled' },
  { id:'t_083', name:'关隘部落', x:33, y:54, nation:'puli', pop:400, res:{stone:15,food:10}, troops:35, type:'settled' },
  { id:'t_084', name:'高原部落', x:31, y:52, nation:'puli', pop:300, res:{fur:15,herb:10}, troops:25, type:'nomadic' },
  // 依耐 (2 tribes)
  { id:'t_152', name:'盐湖部落', x:41, y:50, nation:'yinai', pop:500, res:{salt:30,food:10}, troops:25, type:'settled' },
  { id:'t_153', name:'高原牧部落', x:45, y:54, nation:'yinai', pop:450, res:{fur:20,horse:15}, troops:35, type:'nomadic' },
  // —— ⑥ 青藏 ——
  // 瑶池 (3 tribes)
  { id:'t_163', name:'瑶池女族', x:53, y:59, nation:'yaochi', pop:700, res:{herb:30,water:20}, troops:40, type:'settled', female:true },
  { id:'t_164', name:'西王母部落', x:57, y:63, nation:'yaochi', pop:600, res:{incense:20,herb:20}, troops:35, type:'settled' },
  { id:'t_165', name:'药溪部落', x:55, y:61, nation:'yaochi', pop:500, res:{herb:25,food:10}, troops:30, type:'settled' },
  // 苏毗女国 (3 tribes - all female)
  { id:'t_157', name:'苏毗女骑', x:65, y:59, nation:'supi', pop:1000, res:{horse:30,fur:15}, troops:150, type:'nomadic', female:true },
  { id:'t_158', name:'女商队族', x:69, y:63, nation:'supi', pop:800, res:{gold:20,silk:15}, troops:80, type:'settled', female:true },
  { id:'t_159', name:'雪山女族', x:67, y:61, nation:'supi', pop:700, res:{fur:25,herb:15}, troops:90, type:'nomadic', female:true },
  // 玄女 (2 tribes)
  { id:'t_169', name:'玄鸟女族', x:77, y:59, nation:'xuannu', pop:600, res:{horse:20,iron:15}, troops:100, type:'nomadic', female:true },
  { id:'t_170', name:'阵图部落', x:81, y:63, nation:'xuannu', pop:500, res:{tools:20,iron:10}, troops:50, type:'settled' },
  // 唐旄 (2 tribes)
  { id:'t_171', name:'古道部落', x:89, y:59, nation:'tangmao', pop:600, res:{food:20,camel:15}, troops:40, type:'settled' },
  { id:'t_172', name:'转运部落', x:93, y:63, nation:'tangmao', pop:500, res:{gold:15,food:15}, troops:35, type:'settled' },
  // 发羌 (3 tribes)
  { id:'t_166', name:'发羌骑部落', x:53, y:68, nation:'faqiang', pop:1200, res:{horse:30,leather:15}, troops:150, type:'nomadic' },
  { id:'t_167', name:'羌塘部落', x:57, y:72, nation:'faqiang', pop:900, res:{fur:25,food:15}, troops:110, type:'nomadic' },
  { id:'t_168', name:'昆仑部落', x:55, y:70, nation:'faqiang', pop:600, res:{stone:20,ore:15}, troops:60, type:'settled' },
  // 白兰 (3 tribes)
  { id:'t_154', name:'白兰羌部落', x:65, y:68, nation:'bailan', pop:1500, res:{fur:30,horse:20}, troops:170, type:'nomadic' },
  { id:'t_155', name:'牦牛部落', x:69, y:72, nation:'bailan', pop:1100, res:{leather:25,fur:20}, troops:130, type:'nomadic' },
  { id:'t_156', name:'高原药农', x:67, y:70, nation:'bailan', pop:600, res:{herb:25,food:15}, troops:40, type:'settled' },
  // 象雄 (3 tribes)
  { id:'t_160', name:'苯教部落', x:77, y:68, nation:'xiongxiong', pop:900, res:{incense:30,herb:15}, troops:60, type:'settled' },
  { id:'t_161', name:'阿里部落', x:81, y:72, nation:'xiongxiong', pop:700, res:{fur:20,stone:15}, troops:70, type:'nomadic' },
  { id:'t_162', name:'古道部落', x:79, y:70, nation:'xiongxiong', pop:600, res:{food:20,camel:15}, troops:50, type:'settled' },
  // 婼羌 (4 tribes · 原疏勒西驿站并入)
  { id:'t_061', name:'猎户部落', x:89, y:68, nation:'qarqan', pop:500, res:{fur:20,food:10}, troops:40, type:'nomadic' },
  { id:'t_062', name:'山岩部落', x:93, y:72, nation:'qarqan', pop:400, res:{stone:15,ore:10}, troops:30, type:'settled' },
  { id:'t_063', name:'金雕部落', x:91, y:70, nation:'qarqan', pop:350, res:{fur:15,gold:5}, troops:35, type:'nomadic' },
  { id:'t_124', name:'羌道驿站', x:90, y:73, nation:'qarqan', pop:400, res:{food:15,camel:10}, troops:25, type:'settled' },
];

// ===== GARRISONS =====
export const GARRISONS = {
  // City garrisons (城邦守兵 · 50国)
  cities: {
    // ① 天山以北
    wusun: { troops: 1200, type: 'cavalry', morale: 80, commander: 'char_wusun_001' },
    huje: { troops: 1000, type: 'cavalry', morale: 78, commander: 'char_huje_001' },
    chigu: { troops: 400, type: 'infantry', morale: 68, commander: 'char_chigu_001' },
    scythians: { troops: 900, type: 'cavalry', morale: 90, commander: 'char_scythians_001' },
    qiemi: { troops: 300, type: 'mixed', morale: 60, commander: 'char_qiemi_001' },
    yulishi: { troops: 200, type: 'cavalry', morale: 55, commander: 'char_yulishi_001' },
    danhan: { troops: 150, type: 'infantry', morale: 50, commander: 'char_danhan_001' },
    // ② 天山东部
    cheshi: { troops: 900, type: 'infantry', morale: 75, commander: 'char_cheshi_001' },
    karakhoja: { troops: 600, type: 'mixed', morale: 72, commander: 'char_karakhoja_001' },
    pulei: { troops: 800, type: 'cavalry', morale: 72, commander: 'char_pulei_001' },
    huhu: { troops: 350, type: 'infantry', morale: 62, commander: 'char_huhu_001' },
    ruoshui: { troops: 300, type: 'infantry', morale: 88, commander: 'char_ruoshui_001' },
    yiwu: { troops: 150, type: 'infantry', morale: 60, commander: 'char_yiwu_001' },
    beilu: { troops: 150, type: 'cavalry', morale: 52, commander: 'char_beilu_001' },
    // ③ 北道
    xiliang: { troops: 400, type: 'infantry', morale: 85, commander: 'char_xiliang_001' },
    yuezhi: { troops: 900, type: 'cavalry', morale: 82, commander: 'char_yuezhi_001' },
    kashgar: { troops: 900, type: 'mixed', morale: 78, commander: 'char_kashgar_001' },
    kucha: { troops: 600, type: 'infantry', morale: 75, commander: 'char_kucha_001' },
    karashahr: { troops: 500, type: 'infantry', morale: 70, commander: 'char_karashahr_001' },
    aksu: { troops: 350, type: 'infantry', morale: 62, commander: 'char_aksu_001' },
    kroran: { troops: 250, type: 'infantry', morale: 55, commander: 'char_kroran_001' },
    wensu: { troops: 180, type: 'infantry', morale: 55, commander: 'char_wensu_001' },
    weili: { troops: 150, type: 'infantry', morale: 50, commander: 'char_weili_001' },
    // ④ 南道
    dongnv: { troops: 600, type: 'infantry', morale: 86, commander: 'char_dongnv_001' },
    khotan: { troops: 700, type: 'mixed', morale: 72, commander: 'char_khotan_001' },
    yarkand: { troops: 800, type: 'infantry', morale: 70, commander: 'char_yarkand_001' },
    shanshan: { troops: 400, type: 'mixed', morale: 65, commander: 'char_shanshan_001' },
    charklik: { troops: 450, type: 'infantry', morale: 62, commander: 'char_charklik_001' },
    niya: { troops: 250, type: 'infantry', morale: 58, commander: 'char_niya_001' },
    jumi: { troops: 200, type: 'infantry', morale: 55, commander: 'char_jumi_001' },
    pishan: { troops: 120, type: 'infantry', morale: 48, commander: 'char_pishan_001' },
    xiaowan: { troops: 150, type: 'infantry', morale: 55, commander: 'char_xiaowan_001' },
    // ⑤ 葱岭
    qingluan: { troops: 700, type: 'mixed', morale: 76, commander: 'char_qingluan_001' },
    dayuan: { troops: 800, type: 'cavalry', morale: 75, commander: 'char_dayuan_001' },
    amazons: { troops: 1000, type: 'cavalry', morale: 90, commander: 'char_amazon_001' },
    yuhe: { troops: 250, type: 'infantry', morale: 60, commander: 'char_yuhe_001' },
    xiuxun: { troops: 300, type: 'infantry', morale: 58, commander: 'char_xiuxun_001' },
    wulei: { troops: 250, type: 'infantry', morale: 55, commander: 'char_wulei_001' },
    lingshan: { troops: 200, type: 'infantry', morale: 70, commander: 'char_lingshan_001' },
    juandu: { troops: 200, type: 'cavalry', morale: 58, commander: 'char_juandu_001' },
    puli: { troops: 200, type: 'infantry', morale: 62, commander: 'char_puli_001' },
    yinai: { troops: 120, type: 'infantry', morale: 48, commander: 'char_yinai_001' },
    // ⑥ 青藏
    yaochi: { troops: 350, type: 'infantry', morale: 80, commander: 'char_yaochi_001' },
    supi: { troops: 900, type: 'cavalry', morale: 85, commander: 'char_supi_001' },
    xiongxiong: { troops: 400, type: 'mixed', morale: 65, commander: 'char_xiongxiong_001' },
    tangmao: { troops: 120, type: 'infantry', morale: 52, commander: 'char_tangmao_001' },
    faqiang: { troops: 450, type: 'cavalry', morale: 65, commander: 'char_faqiang_001' },
    bailan: { troops: 700, type: 'cavalry', morale: 70, commander: 'char_bailan_001' },
    xuannu: { troops: 220, type: 'infantry', morale: 78, commander: 'char_xuannu_001' },
    qarqan: { troops: 220, type: 'cavalry', morale: 60, commander: 'char_qarqan_001' },
  },
  // Pass garrisons (关隘守兵)
  passes: {
    '铁门关': { troops: 300, type: 'infantry', morale: 80 },
    '葱岭关': { troops: 250, type: 'infantry', morale: 75 },
    '玉门关': { troops: 500, type: 'mixed', morale: 85 },
    '阳关': { troops: 400, type: 'mixed', morale: 80 },
    '天山隘口': { troops: 200, type: 'cavalry', morale: 70 },
    '昆仑隘口': { troops: 150, type: 'infantry', morale: 65 },
    '阿玛宗山口': { troops: 300, type: 'cavalry', morale: 85 },
    '火焰口': { troops: 200, type: 'infantry', morale: 70 },
  },
  // Ferry garrisons (渡口守兵)
  ferries: {
    '鄯善港': { troops: 200, type: 'naval', morale: 65 },
    '危须渔港': { troops: 100, type: 'naval', morale: 55 },
    '焉耆港': { troops: 150, type: 'naval', morale: 60 },
    '于阗港': { troops: 180, type: 'naval', morale: 65 },
    '莎车渡口': { troops: 120, type: 'infantry', morale: 60 },
    '西梁渡口': { troops: 100, type: 'infantry', morale: 55 },
  }
};

// ===== RESOURCES =====
export const RESOURCE_TYPES = {
  // Basic resources
  food: { name: '粮食', icon: '🌾', category: 'basic' },
  wood: { name: '木材', icon: '🪵', category: 'basic' },
  stone: { name: '石材', icon: '🪨', category: 'basic' },
  iron: { name: '铁矿', icon: '⛏️', category: 'basic' },
  gold: { name: '黄金', icon: '🪙', category: 'precious' },
  jade: { name: '玉石', icon: '💎', category: 'precious' },
  gem: { name: '宝石', icon: '💠', category: 'precious' },
  // Trade goods
  silk: { name: '丝绸', icon: '🧵', category: 'trade' },
  spice: { name: '香料', icon: '✨', category: 'trade' },
  cotton: { name: '棉花', icon: '☁️', category: 'trade' },
  dye: { name: '染料', icon: '🎨', category: 'trade' },
  wine: { name: '美酒', icon: '🍷', category: 'trade' },
  incense: { name: '香料', icon: '🪔', category: 'trade' },
  herb: { name: '药草', icon: '🌿', category: 'trade' },
  fruit: { name: '瓜果', icon: '🍈', category: 'trade' },
  salt: { name: '盐', icon: '🧂', category: 'trade' },
  // Animal & military
  horse: { name: '马匹', icon: '🐎', category: 'military' },
  camel: { name: '骆驼', icon: '🐫', category: 'military' },
  leather: { name: '皮革', icon: '🛡️', category: 'military' },
  fur: { name: '皮毛', icon: '🦊', category: 'trade' },
  steel: { name: '精钢', icon: '⚔️', category: 'military' },
  tools: { name: '工具', icon: '🔨', category: 'basic' },
  coal: { name: '煤炭', icon: '⚫', category: 'basic' },
  ore: { name: '矿石', icon: '🪨', category: 'basic' },
  water: { name: '水源', icon: '💧', category: 'basic' },
  fish: { name: '鱼类', icon: '🐟', category: 'trade' },
  reed: { name: '芦苇', icon: '🌾', category: 'basic' },
  relic: { name: '古物', icon: '🏺', category: 'precious' },
  book: { name: '书籍', icon: '📜', category: 'trade' },
  falcon: { name: '猎鹰', icon: '🦅', category: 'military' },
  sand_pearl: { name: '沙珠', icon: '🫧', category: 'precious' },
  // Special: Labor
  slave: { name: '奴隶', icon: '', category: 'labor', desc: '劳动力来源，可从部落购买' },
  labor: { name: '劳动力', icon: '👷', category: 'labor', desc: '用于建设和生产' },
};

// ===== 7 UNIT TYPES WITH COUNTER SYSTEM =====
// 克制关系: 弓骑→步兵, 步兵→骆驼, 骆驼→骑兵, 骑兵→弓骑
// 女兵克制同类型男兵（士气优势）
// 女弓骑兵：骑射精锐，克制步兵和骆驼，被骑兵和骆驼克制
export const UNIT_TYPES = {
  infantry: {
    id: 'infantry', name: '步兵', icon: '⚔️', color: 0x3498DB,
    desc: '西域步兵，持盾执矛，擅长正面推进',
    atk: 8, def: 10, spd: 3, range: 1,
    cost: { gold: 15, food: 5 },
    counters: ['camel'],       // 克制骆驼兵
    counteredBy: ['archerCav'], // 被弓骑克制
    recruitFrom: 'tribe',      // 部落征召
  },
  cavalry: {
    id: 'cavalry', name: '骑兵', icon: '🐎', color: 0xE74C3C,
    desc: '草原铁骑，来去如风，冲击力强',
    atk: 12, def: 6, spd: 8, range: 1,
    cost: { gold: 30, food: 8, horse: 1 },
    counters: ['archerCav'],
    counteredBy: ['camel'],
    recruitFrom: 'tribe',
  },
  archerCav: {
    id: 'archerCav', name: '弓骑兵', icon: '🏹', color: 0x27AE60,
    desc: '西域弓骑，骑射无双，骚扰游击',
    atk: 10, def: 4, spd: 9, range: 3,
    cost: { gold: 25, food: 6, horse: 1 },
    counters: ['infantry'],
    counteredBy: ['cavalry'],
    recruitFrom: 'tribe',
  },
  camel: {
    id: 'camel', name: '骆驼兵', icon: '🐫', color: 0xD4A853,
    desc: '沙漠之舟，骆驼兵在沙地战力倍增，克制骑兵',
    atk: 9, def: 12, spd: 4, range: 1,
    cost: { gold: 25, food: 6, camel: 1 },
    counters: ['cavalry'],
    counteredBy: ['infantry'],
    recruitFrom: 'tribe',
    desertBonus: 1.5, // 沙漠地形加成50%
  },
  femaleInfantry: {
    id: 'femaleInfantry', name: '女步兵', icon: '🗡️', color: 0xFF69B4,
    desc: '阿玛宗/西梁女战士，纪律严明，克制同类型男兵',
    atk: 9, def: 11, spd: 4, range: 1,
    cost: { gold: 18, food: 5 },
    counters: ['infantry', 'camel'],
    counteredBy: ['archerCav', 'femaleArcherCav'],
    recruitFrom: 'tribe',
    femaleOnly: true,
    moraleBonus: 10, // 士气加成
  },
  femaleCavalry: {
    id: 'femaleCavalry', name: '女骑兵', icon: '🏇', color: 0xFF1493,
    desc: '阿玛宗女骑兵，骁勇善战，速度与力量兼备',
    atk: 13, def: 7, spd: 9, range: 1,
    cost: { gold: 35, food: 8, horse: 1 },
    counters: ['cavalry', 'archerCav'],
    counteredBy: ['camel'],
    recruitFrom: 'tribe',
    femaleOnly: true,
    moraleBonus: 15,
  },
  femaleArcherCav: {
    id: 'femaleArcherCav', name: '女弓骑兵', icon: '🏹‍♀️', color: 0xE91E63,
    desc: '阿玛宗/西梁骑射精锐，百步穿杨，克制步兵与骆驼',
    atk: 11, def: 5, spd: 10, range: 3,
    cost: { gold: 30, food: 7, horse: 1 },
    counters: ['infantry', 'camel', 'femaleInfantry'],
    counteredBy: ['cavalry', 'femaleCavalry'],
    recruitFrom: 'tribe',
    femaleOnly: true,
    moraleBonus: 12,
  },
};

// 克制关系表 (attacker → defender → damage multiplier)
export const COUNTER_TABLE = {
  infantry:        { infantry: 1.0, cavalry: 0.8, archerCav: 0.7, camel: 1.4, femaleInfantry: 0.7, femaleCavalry: 0.7, femaleArcherCav: 0.6 },
  cavalry:         { infantry: 1.2, cavalry: 1.0, archerCav: 1.4, camel: 0.6, femaleInfantry: 0.8, femaleCavalry: 0.7, femaleArcherCav: 1.3 },
  archerCav:       { infantry: 1.4, cavalry: 0.6, archerCav: 1.0, camel: 0.8, femaleInfantry: 1.2, femaleCavalry: 0.8, femaleArcherCav: 0.9 },
  camel:           { infantry: 0.7, cavalry: 1.5, archerCav: 1.0, camel: 1.0, femaleInfantry: 0.6, femaleCavalry: 1.3, femaleArcherCav: 1.2 },
  femaleInfantry:  { infantry: 1.3, cavalry: 0.8, archerCav: 0.7, camel: 1.4, femaleInfantry: 1.0, femaleCavalry: 1.0, femaleArcherCav: 0.8 },
  femaleCavalry:   { infantry: 1.2, cavalry: 1.3, archerCav: 1.3, camel: 0.7, femaleInfantry: 1.0, femaleCavalry: 1.0, femaleArcherCav: 1.1 },
  femaleArcherCav: { infantry: 1.4, cavalry: 0.7, archerCav: 1.2, camel: 1.3, femaleInfantry: 1.3, femaleCavalry: 0.8, femaleArcherCav: 1.0 },
};

// ===== MERCENARY SYSTEM (雇佣兵 · story 十种佣兵) =====
export const MERCENARY_TYPES = {
  scythianHorseArcher: { name: '弓骑女兵', type: 'femaleArcherCav', cost: 95, atk: 13, def: 7, desc: '斯基泰骑射女兵·射程+1，密林+15%' },
  amazonHuntress: { name: '猎头女卫', type: 'femaleInfantry', cost: 95, atk: 13, def: 13, desc: '阿玛宗精锐女猎手·掠夺+30%，密林+15%' },
  xuannuPhalanx: { name: '玄女阵兵', type: 'femaleInfantry', cost: 80, atk: 11, def: 14, desc: '玄女阵法女兵·阵法+15%，经验+20%' },
  wusunSkyRider: { name: '天马铁骑', type: 'cavalry', cost: 90, atk: 16, def: 9, desc: '乌孙天马骑兵·冲锋+25%（平原王地）' },
  dayuanLancer: { name: '大宛铁骑', type: 'cavalry', cost: 85, atk: 15, def: 9, desc: '大宛汗血骑士·冲锋+20%，克骑+15%' },
  pamirGuard: { name: '帕米尔卫队', type: 'infantry', cost: 60, atk: 10, def: 13, desc: '疏勒输出卫队·全地形无惩罚' },
  jiaoheHeavy: { name: '交河重步', type: 'infantry', cost: 65, atk: 11, def: 14, desc: '车师重步兵·攻城+20%，城垣守+15%' },
  chiguRedArmor: { name: '赤甲卫', type: 'infantry', cost: 70, atk: 10, def: 15, desc: '赤谷国赤甲卫·防+30%，攻城+20%' },
  yuezhiBowRider: { name: '月氏弓骑', type: 'archerCav', cost: 78, atk: 12, def: 6, desc: '月氏混编弓骑·移动射击，夜战+15%' },
  plateauMixed: { name: '高原混编', type: 'infantry', cost: 65, atk: 10, def: 12, desc: '象雄高原混编·高原无惩罚，山地+15%' },
};

// ===== 6 SLAVE TYPES (六大奴隶类型) =====
// 每种奴隶有不同的用途、价值和培养路径
export const SLAVE_TYPES = {
  femaleLaborer: {
    id: 'femaleLaborer', name: '女劳奴', icon: '👩‍🌾', gender: 'female',
    desc: '女性劳力奴隶，擅长纺织、采集、家务',
    basePrice: 80, tier: 1,
    bestRoles: ['labor_farm', 'labor_craft', 'entertainment'],
    trainTo: ['dancer', 'concubine', 'craftswoman'],
    color: 0xFFB6C1,
  },
  maleLaborer: {
    id: 'maleLaborer', name: '男劳奴', icon: '👨‍🌾', gender: 'male',
    desc: '男性劳力奴隶，擅长采矿、伐木、建筑',
    basePrice: 60, tier: 1,
    bestRoles: ['labor_farm', 'labor_mine', 'labor_wood'],
    trainTo: ['craftsman', 'soldier', 'farmer'],
    color: 0xDEB887,
  },
  dancer: {
    id: 'dancer', name: '舞女', icon: '💃', gender: 'female',
    desc: '擅长歌舞的才艺奴隶，价值高昂',
    basePrice: 200, tier: 2,
    bestRoles: ['entertainment'],
    trainTo: ['courtesan', 'musician'],
    color: 0xFF69B4,
  },
  warrior: {
    id: 'warrior', name: '战奴', icon: '⚔️', gender: 'any',
    desc: '有战斗经验的奴隶，可训练为士兵',
    basePrice: 150, tier: 2,
    bestRoles: ['sacrifice', 'training_soldier'],
    trainTo: ['elite_soldier', 'gladiator'],
    color: 0xE74C3C,
  },
  concubine: {
    id: 'concubine', name: '侍妾', icon: '👸', gender: 'female',
    desc: '容貌出众的女性奴隶，用于繁衍或外交赠礼',
    basePrice: 300, tier: 3,
    bestRoles: ['breeding', 'entertainment'],
    trainTo: ['noble_consort'],
    color: 0xDA70D6,
  },
  artisan: {
    id: 'artisan', name: '匠奴', icon: '🔨', gender: 'any',
    desc: '拥有手艺技能的奴隶，价值不菲',
    basePrice: 180, tier: 2,
    bestRoles: ['labor_craft'],
    trainTo: ['master_craftsman', 'merchant'],
    color: 0xDAA520,
  },
};

// 奴隶用途（分配角色）
export const SLAVE_ROLES = {
  labor_farm:    { id: 'labor_farm',    name: '农业劳力', icon: '🌾', output: 'food',  perSlave: 2,  desc: '奴隶耕种，每奴隶产出2粮食/回合', acceptTypes: ['femaleLaborer', 'maleLaborer', 'artisan'] },
  labor_mine:    { id: 'labor_mine',    name: '采矿劳力', icon: '⛏️', output: 'ore',   perSlave: 1,  desc: '奴隶采矿，每奴隶产出1矿石/回合', acceptTypes: ['maleLaborer', 'warrior'] },
  labor_wood:    { id: 'labor_wood',    name: '伐木劳力', icon: '🪵', output: 'wood',  perSlave: 1,  desc: '奴隶伐木，每奴隶产出1木材/回合', acceptTypes: ['maleLaborer', 'artisan'] },
  labor_craft:   { id: 'labor_craft',   name: '工匠劳力', icon: '🔨', output: 'gold',  perSlave: 3,  desc: '奴隶手工业，每奴隶产出3金/回合', acceptTypes: ['artisan', 'femaleLaborer'] },
  breeding:      { id: 'breeding',      name: '生育繁衍', icon: '👶', output: 'pop',   perSlave: 0.1, desc: '奴隶生育，增加人口', acceptTypes: ['femaleLaborer', 'concubine'] },
  entertainment: { id: 'entertainment', name: '舞女乐师', icon: '💃', output: 'gold',  perSlave: 5,  desc: '奴隶表演，增加收入和声望', acceptTypes: ['dancer', 'concubine'] },
  sacrifice:     { id: 'sacrifice',     name: '祭祀牺牲', icon: '🔥', output: 'faith', perSlave: 10, desc: '祭祀用，提升信仰和士气', acceptTypes: ['warrior', 'maleLaborer'] },
};

// ===== SLAVE → CITIZEN CONVERSION PATHS (奴隶→公民转换) =====
// 奴隶通过培训成为公民，公民承担征兵、商业、工匠等职责
// 伐木/采矿/农业只能由奴隶承担；征兵/商业/工匠只能由公民承担
export const SLAVE_TRAINING = {
  // === 男劳奴 → 男公民 ===
  toMaleCitizen:    { id: 'toMaleCitizen',    name: '解放为男公民', fromType: 'maleLaborer', cost: { gold: 80, food: 30 },  turns: 5,  result: 'maleCitizen',    resultCategory: 'citizens', desc: '男劳奴→男公民，可征兵/经商/工匠' },
  // === 女劳奴 → 女公民 ===
  toFemaleCitizen:  { id: 'toFemaleCitizen',  name: '解放为女公民', fromType: 'femaleLaborer', cost: { gold: 80, food: 30 },  turns: 5,  result: 'femaleCitizen',  resultCategory: 'citizens', desc: '女劳奴→女公民，可征兵/经商' },
  // === 男战奴 → 男公民(军事) ===
  toMaleWarrior:    { id: 'toMaleWarrior',    name: '编入男兵籍', fromType: 'warrior', cost: { gold: 150, food: 60 },  turns: 10, result: 'maleCitizen',    resultCategory: 'citizens', desc: '战奴→男公民(军事)，擅长征兵' },
  // === 女战奴 → 女公民(军事) ===
  toFemaleWarrior:  { id: 'toFemaleWarrior',  name: '编入女兵籍', fromType: 'warrior', cost: { gold: 150, food: 60 },  turns: 10, result: 'femaleCitizen',  resultCategory: 'citizens', desc: '女战奴→女公民(军事)，可征女兵' },
  // === 舞女 → 女商人(有加成) ===
  toFemaleMerchant: { id: 'toFemaleMerchant', name: '培养女商人', fromType: 'dancer', cost: { gold: 200, food: 50 },  turns: 12, result: 'femaleMerchant', resultCategory: 'citizens', desc: '舞女→女商人，商业收入+30%加成' },
  // === 侍妾 → 女武将 ===
  toFemaleGeneral:  { id: 'toFemaleGeneral',  name: '培养女武将', fromType: 'concubine', cost: { gold: 500, food: 100 }, turns: 30, result: 'femaleGeneral',  resultCategory: 'generals', desc: '侍妾→女武将，进入武将系统，可带兵攻城' },
  // === 匠奴 → 工匠(科技/建造) ===
  toCraftsman:      { id: 'toCraftsman',      name: '培养工匠', fromType: 'artisan', cost: { gold: 120, food: 40 },  turns: 10, result: 'craftsman',      resultCategory: 'citizens', desc: '匠奴→工匠，负责科技研发和建造' },
  // === 匠奴 → 男女武将系统 ===
  toMaleGeneral:    { id: 'toMaleGeneral',    name: '培养男武将', fromType: 'artisan', cost: { gold: 400, food: 100 }, turns: 25, result: 'maleGeneral',    resultCategory: 'generals', desc: '匠奴→男武将，进入武将系统，可带兵攻城' },
  // === 高级路径 ===
  toEliteSoldier:   { id: 'toEliteSoldier',   name: '精锐训练', fromType: 'warrior', cost: { gold: 350, food: 120 }, turns: 20, result: 'eliteSoldier',   resultCategory: 'army', desc: '战奴→精锐兵，直接编入军队' },
};

// ===== CITIZEN SYSTEM (公民系统) =====
// 公民承担：征兵、商业（税收/贸易）、工匠（科技/建造）
// 公民只能从奴隶培训转化而来
export const CITIZEN_TYPES = {
  maleCitizen: {
    id: 'maleCitizen', name: '男公民', icon: '👨', gender: 'male',
    desc: '男性公民，可征兵(男性兵种)、经商、繁衍',
    canRecruit: ['infantry', 'cavalry', 'archerCav', 'camel'],  // 可征召的兵种
    canWork: ['soldier', 'merchant', 'official'],               // 可从事的职业
    breedingRate: 0.05,  // 繁衍率
  },
  femaleCitizen: {
    id: 'femaleCitizen', name: '女公民', icon: '👩', gender: 'female',
    desc: '女性公民，可征兵(女兵种)、经商、工匠',
    canRecruit: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],  // 可征召的女兵种（含女弓骑兵）
    canWork: ['soldier', 'merchant', 'craftsman', 'builder'],            // 女性可从事所有职业
    breedingRate: 0.08,
  },
  femaleMerchant: {
    id: 'femaleMerchant', name: '女商人', icon: '💃', gender: 'female',
    desc: '由舞女培养的女商人，商业收入+30%加成',
    canRecruit: [],
    canWork: ['merchant'],
    commerceBonus: 1.3,  // 30%商业加成
  },
  craftsman: {
    id: 'craftsman', name: '工匠', icon: '🔨', gender: 'any',
    desc: '工匠公民，负责科技研发和建造',
    canRecruit: [],
    canWork: ['craftsman', 'builder'],
    techBonus: 1.2,
    buildBonus: 1.3,
  },
};

// ===== GENERAL SYSTEM (武将系统 - 参考三国志) =====
// 武将可带兵攻城掠地，有统率/武力/智力/政治/魅力五维属性
// 攻城必须有武将带兵
export const GENERAL_SYSTEM = {
  // 武将来源
  sources: {
    slaveConcubine: { from: 'concubine', result: 'femaleGeneral', desc: '侍妾→女武将' },
    slaveArtisan:   { from: 'artisan', result: 'maleGeneral', desc: '匠奴→男武将' },
    cityHire:       { cost: { gold: 500 }, desc: '城邦招聘武将' },
    questReward:    { desc: '任务奖励武将' },
  },
  // 武将属性范围
  baseStats: {
    leadership: { min: 30, max: 100, name: '统率', desc: '影响带兵数量和军队士气' },
    force:      { min: 20, max: 100, name: '武力', desc: '影响单挑和近战伤害' },
    strategy:   { min: 20, max: 100, name: '智力', desc: '影响计策成功率和防御' },
    politics:   { min: 10, max: 100, name: '政治', desc: '影响内政和外交' },
    charisma:   { min: 10, max: 100, name: '魅力', desc: '影响招募和忠诚度' },
  },
  // 武将等级
  ranks: [
    { name: '伍长',   minLevel: 1,  maxTroops: 500,  bonus: 0 },
    { name: '什长',   minLevel: 3,  maxTroops: 1000, bonus: 0.05 },
    { name: '百夫长', minLevel: 5,  maxTroops: 2000, bonus: 0.1 },
    { name: '千夫长', minLevel: 8,  maxTroops: 5000, bonus: 0.15 },
    { name: '万夫长', minLevel: 12, maxTroops: 10000, bonus: 0.2 },
    { name: '将军',   minLevel: 15, maxTroops: 20000, bonus: 0.3 },
    { name: '大将军', minLevel: 20, maxTroops: 50000, bonus: 0.4 },
  ],
  // 生成随机武将
  createGeneral: function(name, gender, source) {
    const stats = {};
    Object.entries(this.baseStats).forEach(([key, range]) => {
      stats[key] = Math.floor(Math.random() * (range.max - range.min)) + range.min;
    });
    return {
      id: `gen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name, gender, source,
      level: 1, exp: 0,
      stats,
      loyalty: 70 + Math.floor(Math.random() * 20),
      troops: {},  // { infantry: 100, cavalry: 50, ... }
      rank: this.ranks[0],
    };
  },
};

// ===== CITIZEN JOB SYSTEM (公民职业系统) =====
// 公民可分配的职业（奴隶不能承担这些职业）
export const CITIZEN_JOBS = {
  soldier:   { id: 'soldier',   name: '征兵入伍', icon: '⚔️', desc: '公民参军，增加可征召兵力', require: ['maleCitizen', 'femaleCitizen'], output: 'military' },
  merchant:  { id: 'merchant',  name: '经商贸易', icon: '💰', desc: '公民经商，增加税收和贸易收入', require: ['maleCitizen', 'femaleCitizen', 'femaleMerchant'], output: 'gold', bonus: { femaleMerchant: 1.3 } },
  craftsman: { id: 'craftsman', name: '工匠科技', icon: '🔬', desc: '工匠负责科技研发和建筑建造', require: ['craftsman'], output: 'tech' },
  builder:   { id: 'builder',   name: '建筑建造', icon: '🏗️', desc: '工匠负责建造农场/市场/兵营', require: ['craftsman'], output: 'build' },
  breeding:  { id: 'breeding',  name: '繁衍后代', icon: '👶', desc: '公民繁衍，增加人口', require: ['maleCitizen', 'femaleCitizen'], output: 'population' },
};

// ===== SLAVE-ONLY JOBS (奴隶专属职业) =====
// 伐木、采矿、农业等只能由奴隶承担
export const SLAVE_ONLY_JOBS = {
  labor_farm:    { id: 'labor_farm',    name: '农业劳力', icon: '🌾', output: 'food',  perSlave: 2,  desc: '奴隶耕种（公民不可承担）' },
  labor_mine:    { id: 'labor_mine',    name: '采矿劳力', icon: '⛏️', output: 'ore',   perSlave: 1,  desc: '奴隶采矿（公民不可承担）' },
  labor_wood:    { id: 'labor_wood',    name: '伐木劳力', icon: '🪵', output: 'wood',  perSlave: 1,  desc: '奴隶伐木（公民不可承担）' },
  entertainment: { id: 'entertainment', name: '舞女表演', icon: '💃', output: 'gold',  perSlave: 5,  desc: '舞女表演增加收入' },
  sacrifice:     { id: 'sacrifice',     name: '祭祀牺牲', icon: '🔥', output: 'faith', perSlave: 10, desc: '祭祀提升士气' },
};

// 城邦/国家对奴隶类型的喜好（对齐 story：全女国偏好男奴·禁持女奴；母系偏好男奴；商贸邦偏好匠舞）
export const SLAVE_PREFERENCES = {
  // 全女国家 - 需要男奴（男奴营繁衍+劳作），禁持女奴
  amazons:    { prefer: ['maleLaborer', 'warrior'],  dislike: ['femaleLaborer', 'dancer', 'concubine'], desc: '阿玛宗需要男奴入营繁衍劳作，禁持女奴', buyPremium: 1.5 },
  xiliang:    { prefer: ['maleLaborer', 'warrior'],  dislike: ['femaleLaborer', 'dancer', 'concubine'], desc: '西梁女国需要男奴入营繁衍，禁持女奴', buyPremium: 1.4 },
  scythians:  { prefer: ['maleLaborer', 'warrior'],  dislike: ['femaleLaborer', 'dancer', 'concubine'], desc: '斯基泰需要男奴入营，禁持女奴', buyPremium: 1.4 },
  supi:       { prefer: ['maleLaborer', 'warrior'],  dislike: ['femaleLaborer', 'concubine'], desc: '苏毗女国需要男奴入营，禁持女奴', buyPremium: 1.3 },
  ruoshui:    { prefer: ['maleLaborer'],             dislike: ['femaleLaborer', 'dancer', 'concubine'], desc: '弱水国需要男奴守泉耕作，禁持女奴', buyPremium: 1.3 },
  dongnv:     { prefer: ['maleLaborer', 'artisan'],  dislike: ['femaleLaborer', 'concubine'], desc: '东女国开放通商，需男劳男匠，禁持女奴', buyPremium: 1.3 },
  // 母系国家 - 偏好男奴（营/劳力）
  yuezhi:     { prefer: ['maleLaborer', 'warrior'],  dislike: [], desc: '月氏母系尚武，偏好男劳与战奴', buyPremium: 1.3 },
  // 游牧国家 - 喜欢战奴和男劳奴
  wusun:      { prefer: ['warrior', 'maleLaborer'],  dislike: ['dancer'], desc: '乌孙尚武，偏好战奴', buyPremium: 1.3 },
  huje:       { prefer: ['warrior', 'maleLaborer'],  dislike: ['concubine'], desc: '呼揭尚武，偏好战奴和劳奴', buyPremium: 1.2 },
  dayuan:     { prefer: ['maleLaborer', 'artisan'],  dislike: [], desc: '大宛偏好劳奴和匠奴', buyPremium: 1.1 },
  faqiang:    { prefer: ['warrior', 'maleLaborer'],  dislike: ['dancer'], desc: '发羌尚武，偏好战奴劳奴', buyPremium: 1.2 },
  // 文明城邦 - 喜欢舞女和匠奴
  kucha:      { prefer: ['dancer', 'artisan'],       dislike: ['warrior'], desc: '龟兹乐舞之都，喜爱舞女和匠人', buyPremium: 1.3 },
  kashgar:    { prefer: ['artisan', 'dancer'],       dislike: [], desc: '疏勒商贸中心，偏好匠奴', buyPremium: 1.2 },
  khotan:     { prefer: ['femaleLaborer', 'artisan'], dislike: ['warrior'], desc: '于阗玉石之城，偏好女工和匠人', buyPremium: 1.2 },
  qingluan:   { prefer: ['artisan', 'dancer'],       dislike: ['warrior'], desc: '青鸾玉雕之邦，偏好匠奴舞女', buyPremium: 1.2 },
  // 六大势力偏好
  han:      { prefer: ['dancer', 'concubine', 'artisan'], dislike: ['warrior'], desc: '大汉偏好舞女、侍妾和匠奴', buyPremium: 2.0 },
  xiongnu:  { prefer: ['warrior', 'maleLaborer'],   dislike: ['dancer'],    desc: '匈奴偏好战奴和劳奴', buyPremium: 1.8 },
  kushan:   { prefer: ['dancer', 'artisan'],        dislike: [],             desc: '贵霜偏好舞女和匠奴', buyPremium: 1.6 },
  parthia:  { prefer: ['concubine', 'dancer'],       dislike: ['maleLaborer'], desc: '安息偏好侍妾和舞女', buyPremium: 1.7 },
  rome:     { prefer: ['warrior', 'dancer'],         dislike: [],             desc: '罗马偏好角斗士和舞女', buyPremium: 2.5 },
  xiqiang:  { prefer: ['warrior', 'maleLaborer'],    dislike: ['dancer'],    desc: '西羌偏好战士和劳力', buyPremium: 1.5 },
};

// 奴隶市场（story·18大奴市·每区域3个）
export const SLAVE_MARKETS = {
  wusun:     { name: '乌孙奴市', capacity: 120, desc: '专卖斯基泰/阿玛宗女性奴＋男劳奴（战俘）', supply: { maleLaborer: 30, femaleLaborer: 18, artisan: 10, dancer: 3, warrior: 25, concubine: 4 } },
  huje:      { name: '呼揭奴市', capacity: 110, desc: '男劳奴为主（邻斯基泰部众·战俘涌入）', supply: { maleLaborer: 50, femaleLaborer: 8, artisan: 6, dancer: 2, warrior: 30, concubine: 2 } },
  qiemi:     { name: '且弥奴市', capacity: 60,  desc: '男劳奴为主（天山通道苦力）', supply: { maleLaborer: 35, femaleLaborer: 6, artisan: 4, dancer: 1, warrior: 15, concubine: 1 } },
  cheshi:    { name: '车师奴市', capacity: 130, desc: '男劳奴最多（父系封建奴隶制）', supply: { maleLaborer: 60, femaleLaborer: 10, artisan: 12, dancer: 4, warrior: 30, concubine: 3 } },
  karakhoja: { name: '高昌奴市', capacity: 100, desc: '男女均衡，品类齐全', supply: { maleLaborer: 25, femaleLaborer: 25, artisan: 15, dancer: 10, warrior: 8, concubine: 8 } },
  yiwu:      { name: '伊吾奴市', capacity: 50,  desc: '男劳/女劳（屯田），小规模低价', supply: { maleLaborer: 15, femaleLaborer: 12, artisan: 5, dancer: 2, warrior: 3, concubine: 2 } },
  kashgar:   { name: '疏勒奴市', capacity: 200, desc: '西域最大奴市·全品类（价-5%供+30%）', supply: { maleLaborer: 40, femaleLaborer: 30, artisan: 20, dancer: 12, warrior: 15, concubine: 8 } },
  kucha:     { name: '龟兹奴市', capacity: 90,  desc: '女家奴最多、品质最高', supply: { maleLaborer: 10, femaleLaborer: 20, artisan: 12, dancer: 18, warrior: 3, concubine: 10 } },
  karashahr: { name: '焉耆奴市', capacity: 70,  desc: '男劳奴/男匠奴为主（母系邦）', supply: { maleLaborer: 30, femaleLaborer: 10, artisan: 15, dancer: 3, warrior: 6, concubine: 2 } },
  shanshan:  { name: '鄯善奴市', capacity: 80,  desc: '原楼兰奴市·男女均衡品类齐全', supply: { maleLaborer: 22, femaleLaborer: 22, artisan: 10, dancer: 10, warrior: 5, concubine: 8 } },
  yarkand:   { name: '莎车奴市', capacity: 100, desc: '男女均衡，女家奴多', supply: { maleLaborer: 20, femaleLaborer: 25, artisan: 10, dancer: 12, warrior: 5, concubine: 10 } },
  khotan:    { name: '于阗奴市', capacity: 90,  desc: '女匠奴/女劳奴为主（玉作坊）', supply: { maleLaborer: 12, femaleLaborer: 30, artisan: 18, dancer: 8, warrior: 3, concubine: 8 } },
  dayuan:    { name: '大宛奴市', capacity: 110, desc: '男劳奴为主（邻阿玛宗·战俘品质高）', supply: { maleLaborer: 45, femaleLaborer: 12, artisan: 10, dancer: 4, warrior: 25, concubine: 3 } },
  wulei:     { name: '无雷奴市', capacity: 70,  desc: '男劳奴（矿场劳役·父系封建）', supply: { maleLaborer: 40, femaleLaborer: 5, artisan: 6, dancer: 1, warrior: 12, concubine: 1 } },
  puli:      { name: '蒲犁奴市', capacity: 60,  desc: '男匠奴精湛（要塞通道南口）', supply: { maleLaborer: 20, femaleLaborer: 6, artisan: 18, dancer: 2, warrior: 5, concubine: 1 } },
  bailan:    { name: '白兰奴市', capacity: 80,  desc: '男劳奴/女劳奴（牧业）', supply: { maleLaborer: 25, femaleLaborer: 18, artisan: 6, dancer: 3, warrior: 8, concubine: 3 } },
  qarqan:    { name: '婼羌奴市', capacity: 60,  desc: '昆仑山口羌人互市（与西羌交易）', supply: { maleLaborer: 20, femaleLaborer: 10, artisan: 4, dancer: 2, warrior: 10, concubine: 2 } },
  tangmao:   { name: '唐旄奴市', capacity: 40,  desc: '古道枢纽转运奴市·规模小', supply: { maleLaborer: 15, femaleLaborer: 8, artisan: 3, dancer: 2, warrior: 4, concubine: 1 } },
};

// 掠夺规则：同盟/归降/占领30天以上不可掠夺
// 掠夺不同城邦/部落获得的奴隶类型不同
export const PLUNDER_RULES = {
  canPlunder: (tribe, state) => {
    if (state.alliances.includes(tribe.nation)) return false;
    if (state.controlledTribes.has(tribe.id)) {
      const days = state.controlledSince?.[tribe.id] || 0;
      if (state.turn - days >= 30) return false;
    }
    return true;
  },
  // 掠夺奴隶产出 - 根据部落所属城邦决定奴隶类型分布
  getPlunderYield: (tribe) => {
    const nation = tribe.nation;
    const base = { maleLaborer: 0, femaleLaborer: 0, dancer: 0, warrior: 0, concubine: 0, artisan: 0 };
    const total = Math.floor(Math.random() * 20) + 5;

    // 全女国掠夺 - 男性战俘为主（story·掠夺所得女性自动转为公民不入统计）
    if (['amazons', 'scythians', 'supi', 'ruoshui', 'dongnv', 'xiliang'].includes(nation)) {
      base.maleLaborer = Math.floor(total * 0.5);
      base.warrior = Math.floor(total * 0.3);
      base.artisan = Math.floor(total * 0.2);
    }
    // 游牧国家 - 多战奴和男劳奴
    else if (['wusun', 'huje', 'qiemi', 'yulishi', 'danhan', 'pulei', 'beilu', 'dayuan', 'yuezhi', 'faqiang', 'juandu', 'qarqan'].includes(nation)) {
      base.maleLaborer = Math.floor(total * 0.4);
      base.warrior = Math.floor(total * 0.35);
      base.femaleLaborer = Math.floor(total * 0.15);
      base.artisan = Math.floor(total * 0.1);
    }
    // 文明城邦 - 多匠奴和舞女
    else if (['kucha', 'kashgar', 'khotan', 'yarkand', 'karakhoja', 'qingluan'].includes(nation)) {
      base.femaleLaborer = Math.floor(total * 0.25);
      base.maleLaborer = Math.floor(total * 0.2);
      base.artisan = Math.floor(total * 0.2);
      base.dancer = Math.floor(total * 0.2);
      base.concubine = Math.floor(total * 0.1);
      base.warrior = Math.floor(total * 0.05);
    }
    // 其他城邦 - 混合
    else {
      base.maleLaborer = Math.floor(total * 0.35);
      base.femaleLaborer = Math.floor(total * 0.25);
      base.warrior = Math.floor(total * 0.15);
      base.artisan = Math.floor(total * 0.1);
      base.dancer = Math.floor(total * 0.1);
      base.concubine = Math.floor(total * 0.05);
    }
    return base;
  },
  plunderYield: { min: 5, max: 30, goldMin: 20, goldMax: 100 },
};

// 奴隶贡品/赠礼效果
export const SLAVE_TRIBUTE = {
  // 赠送给六大帝国的效果
  majorPower: {
    han:      { bestGift: ['dancer', 'concubine'], relationBonus: 15, goldBonus: 0, desc: '大汉喜爱舞女和侍妾' },
    xiongnu:  { bestGift: ['warrior', 'maleLaborer'], relationBonus: 12, goldBonus: 0, desc: '匈奴喜爱战奴和劳奴' },
    kushan:   { bestGift: ['dancer', 'artisan'], relationBonus: 10, goldBonus: 50, desc: '贵霜喜爱舞女和匠奴' },
    parthia:  { bestGift: ['concubine', 'dancer'], relationBonus: 12, goldBonus: 30, desc: '安息喜爱侍妾和舞女' },
    rome:     { bestGift: ['warrior', 'dancer'], relationBonus: 8, goldBonus: 100, desc: '罗马喜爱角斗士和舞女' },
    xiqiang:  { bestGift: ['warrior', 'maleLaborer'], relationBonus: 10, goldBonus: 40, desc: '西羌喜爱战士和劳力' },
  },
  // 赠送给城邦的效果
  cityState: {
    amazons:    { bestGift: ['maleLaborer', 'warrior'], relationBonus: 20, desc: '阿玛宗急需男奴入营' },
    scythians:  { bestGift: ['maleLaborer', 'warrior'], relationBonus: 18, desc: '斯基泰需要男奴入营' },
    xiliang:    { bestGift: ['maleLaborer', 'warrior'], relationBonus: 18, desc: '西梁女国需要男奴' },
    supi:       { bestGift: ['maleLaborer', 'artisan'], relationBonus: 16, desc: '苏毗女国需要男奴与男匠' },
    ruoshui:    { bestGift: ['maleLaborer'], relationBonus: 15, desc: '弱水国需要男奴守泉耕作' },
    dongnv:     { bestGift: ['maleLaborer', 'artisan'], relationBonus: 14, desc: '东女国开放通商需男劳男匠' },
    kucha:      { bestGift: ['dancer', 'artisan'], relationBonus: 12, desc: '龟兹喜爱舞女' },
    kashgar:    { bestGift: ['artisan', 'dancer'], relationBonus: 10, desc: '疏勒偏好匠奴' },
    default:  { bestGift: ['femaleLaborer', 'maleLaborer'], relationBonus: 8, desc: '通用赠礼' },
  },
  // 计算赠礼效果
  calcGiftEffect: function(targetId, slaveType, count, isMajorPower) {
    const table = isMajorPower ? this.majorPower : this.cityState;
    const entry = table[targetId] || table.default;
    const isBest = entry.bestGift.includes(slaveType);
    const baseRelation = isBest ? entry.relationBonus : Math.floor(entry.relationBonus / 3);
    const relationGain = baseRelation * Math.min(count, 10);
    const goldGain = (entry.goldBonus || 0) * Math.min(count, 5);
    return { relationGain, goldGain, isBest, desc: entry.desc };
  },
};

// ===== ALL-FEMALE NATION RULES (全女性国家规则) =====
// 西梁女国和阿玛宗：市民全为女性，女性覆盖所有业务能力
// 不允许培养男奴，但女奴隶培训成本低于其他城邦
export const ALL_FEMALE_NATIONS = {
  amazons: {
    id: 'amazons', name: '阿玛宗女战士部落',
    desc: '全女性国家，所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,    // 禁止培养男奴
      femaleSlaveCostDiscount: 0.6, // 女奴隶培训成本6折
      femaleOnlyArmy: true,         // 只能征召女兵
      femaleBusinessBonus: 1.2,     // 女性经商加成20%
      femaleCraftBonus: 1.15,       // 女性工匠加成15%
    },
    // 可征召兵种（全女兵）
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    // 可从事职业（女性覆盖全部）
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    // 女性专属角色名称
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
  xiliang: {
    id: 'xiliang', name: '西梁女国',
    desc: '全女性国家（子母河圣水·神话圣水系），所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,    // 全女禁持女奴
      femaleSlaveCostDiscount: 0.5, // 女性培训成本5折（更低）
      femaleOnlyArmy: true,         // 只能征召女兵
      femaleBusinessBonus: 1.3,     // 女性经商加成30%（丝绸之利）
      femaleCraftBonus: 1.25,       // 女性工匠加成25%（织锦之利）
      plunderFemaleToCitizen: true, // story·掠夺所得女性自动转为公民
    },
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
  dongnv: {
    id: 'dongnv', name: '东女国',
    desc: '全女性国家（制度转型系·相对开放），所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,
      femaleSlaveCostDiscount: 0.6,
      femaleOnlyArmy: true,
      femaleBusinessBonus: 1.25,
      femaleCraftBonus: 1.2,
      plunderFemaleToCitizen: true,
    },
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
  supi: {
    id: 'supi', name: '苏毗女国',
    desc: '全女性国家（王统古国系·女国商队），所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,
      femaleSlaveCostDiscount: 0.6,
      femaleOnlyArmy: true,
      femaleBusinessBonus: 1.3,
      femaleCraftBonus: 1.15,
      plunderFemaleToCitizen: true,
    },
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
  ruoshui: {
    id: 'ruoshui', name: '弱水国',
    desc: '全女性国家（圣泉祭司系·封闭自保），所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,
      femaleSlaveCostDiscount: 0.5,
      femaleOnlyArmy: true,
      femaleBusinessBonus: 1.2,
      femaleCraftBonus: 1.2,
      plunderFemaleToCitizen: true,
    },
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
  scythians: {
    id: 'scythians', name: '斯基泰',
    desc: '全女性国家（同源复仇国·女奴起义建国），所有市民均为女性',
    rules: {
      noMaleSlaveTraining: true,
      femaleSlaveCostDiscount: 0.6,
      femaleOnlyArmy: true,
      femaleBusinessBonus: 1.15,
      femaleCraftBonus: 1.15,
      plunderFemaleToCitizen: true,
    },
    availableUnits: ['femaleInfantry', 'femaleCavalry', 'femaleArcherCav'],
    availableJobs: ['soldier', 'merchant', 'craftsman', 'builder', 'breeding'],
    femaleRoles: {
      merchant: '女商人', artisan: '女匠人', soldier: '女战士',
      cavalry: '女骑兵', archerCav: '女弓骑兵', infantry: '女步兵',
    },
  },
};

// 检查是否为全女性国家
export function isAllFemaleNation(nationId) {
  return ALL_FEMALE_NATIONS[nationId] !== undefined;
}

// 获取全女性国家的培训成本折扣
export function getFemaleTrainingDiscount(nationId) {
  const nation = ALL_FEMALE_NATIONS[nationId];
  return nation ? nation.rules.femaleSlaveCostDiscount : 1.0;
}

// ===== RECRUITMENT (from tribes only - 部落征召) =====
export const RECRUIT_RULES = {
  tribeConscription: {
    desc: '部落征召兵',
    cost: { gold: 10, food: 5 },
    yield: { min: 5, max: 30 },
    loyaltyLoss: 10,
    cooldown: 30,
    types: ['infantry', 'cavalry', 'archerCav', 'camel'],
  },
  tribeVolunteer: {
    desc: '部落志愿兵',
    cost: { gold: 20, food: 10 },
    yield: { min: 2, max: 15 },
    loyaltyGain: 5,
    cooldown: 15,
    types: ['infantry', 'cavalry'],
  },
  femaleTribeConscript: {
    desc: '女族征召（阿玛宗/西梁）',
    cost: { gold: 15, food: 5 },
    yield: { min: 3, max: 20 },
    loyaltyLoss: 5,
    cooldown: 20,
    types: ['femaleInfantry', 'femaleCavalry'],
    femaleOnly: true,
  },
};

// ===== CITY HIRING (武将/文官) =====
export const HIRING_RULES = {
  general: {
    desc: '招聘武将',
    location: 'city',
    cost: { gold: 200, silk: 5 },
    stats: ['leadership', 'force', 'strategy'],
    pool: 'military',
  },
  official: {
    desc: '招聘文官',
    location: 'city',
    cost: { gold: 150, jade: 3 },
    stats: ['politics', 'intelligence', 'charisma'],
    pool: 'civil',
  },
  merchant: {
    desc: '招聘商人',
    location: 'city',
    cost: { gold: 100, spice: 5 },
    stats: ['commerce', 'negotiation', 'logistics'],
    pool: 'commerce',
  },
  spy: {
    desc: '招聘密探',
    location: 'city',
    cost: { gold: 300 },
    stats: ['stealth', 'intelligence', 'assassination'],
    pool: 'spy',
  },
};

// ===== CITY/TRIBE LEVEL SYSTEM (城邦/部落等级系统) =====
// 城邦(city-state)最高5级，部落(tribe)最高3级
// 等级影响每周期产出的金钱、资源、粮食、兵源
// 战争会根据惨烈程度降级
export const CITY_LEVELS = {
  1: { name: '村落', icon: '🏘️', maxLevel: 5, type: 'city',
    production: { gold: 10, food: 15, resource: 5, recruit: 5 },
    defense: 10, population: 2000, desc: '小型聚落，基础产出' },
  2: { name: '镇集', icon: '🏘️', maxLevel: 5, type: 'city',
    production: { gold: 25, food: 30, resource: 12, recruit: 12 },
    defense: 20, population: 5000, desc: '发展中的集镇' },
  3: { name: '城邦', icon: '🏰', maxLevel: 5, type: 'city',
    production: { gold: 50, food: 55, resource: 25, recruit: 25 },
    defense: 35, population: 10000, desc: '成熟的城邦国家' },
  4: { name: '大都', icon: '🏯', maxLevel: 5, type: 'city',
    production: { gold: 90, food: 90, resource: 45, recruit: 45 },
    defense: 55, population: 18000, desc: '繁荣的大城市' },
  5: { name: '王都', icon: '👑', maxLevel: 5, type: 'city',
    production: { gold: 150, food: 140, resource: 70, recruit: 70 },
    defense: 80, population: 30000, desc: '西域最强盛的王都' },
};

export const TRIBE_LEVELS = {
  1: { name: '小部落', icon: '⛺', maxLevel: 3, type: 'tribe',
    production: { gold: 3, food: 8, resource: 2, recruit: 3 },
    defense: 5, population: 500, desc: '小型游牧部落' },
  2: { name: '大部族', icon: '🏕️', maxLevel: 3, type: 'tribe',
    production: { gold: 8, food: 20, resource: 6, recruit: 8 },
    defense: 15, population: 1500, desc: '发展壮大的部族' },
  3: { name: '部落联盟', icon: '🏴', maxLevel: 3, type: 'tribe',
    production: { gold: 18, food: 40, resource: 15, recruit: 18 },
    defense: 30, population: 4000, desc: '强大的部落联盟' },
};

// 升级所需资源
export const LEVEL_UPGRADE_COST = {
  city: {
    2: { gold: 500, food: 300, wood: 100, stone: 80 },
    3: { gold: 1500, food: 800, wood: 300, stone: 200, iron: 50 },
    4: { gold: 4000, food: 2000, wood: 800, stone: 500, iron: 150, jade: 20 },
    5: { gold: 10000, food: 5000, wood: 2000, stone: 1200, iron: 400, jade: 50, silk: 30 },
  },
  tribe: {
    2: { gold: 200, food: 150, wood: 50 },
    3: { gold: 800, food: 500, wood: 200, stone: 100 },
  },
};

// 战争降级规则
export const WAR_DAMAGE = {
  // 战争惨烈程度 → 降级概率
  light:   { downgradeChance: 0.1, levelLoss: 1, desc: '轻微损失', resourceLoss: 0.05 },
  medium:  { downgradeChance: 0.3, levelLoss: 1, desc: '中等损失', resourceLoss: 0.15 },
  heavy:   { downgradeChance: 0.6, levelLoss: 1, desc: '惨重损失', resourceLoss: 0.3 },
  devastating: { downgradeChance: 0.9, levelLoss: 2, desc: '毁灭性打击', resourceLoss: 0.5 },
};

// 国家类型判定（城邦 vs 游牧族邦）——游牧/部落酋长制邦国按部落成长（story）
export function getNationType(nationId) {
  const tribeNations = ['wusun', 'huje', 'qiemi', 'yulishi', 'danhan', 'pulei', 'beilu',
    'scythians', 'yuezhi', 'amazons', 'juandu', 'faqiang', 'qarqan', 'bailan'];
  return tribeNations.includes(nationId) ? 'tribe' : 'city';
}

export function getMaxLevel(nationId) {
  return getNationType(nationId) === 'tribe' ? 3 : 5;
}

export function getLevelData(nationId, level) {
  const type = getNationType(nationId);
  const table = type === 'tribe' ? TRIBE_LEVELS : CITY_LEVELS;
  return table[level] || table[1];
}

// ===== DIFFICULTY SYSTEM (难度系统 · 对齐 story 各国难度星级) =====
// 根据所选国家决定游戏难度
export const NATION_DIFFICULTY = {
  // 简单（story ★~★★）：大国富邦或区位优越
  easy: {
    nations: ['wusun', 'xiliang', 'yuezhi', 'kashgar', 'kucha', 'karashahr', 'karakhoja',
              'yiwu', 'khotan', 'yarkand', 'shanshan', 'dongnv', 'yaochi'],
    bonus: { gold: 500, food: 300, startingTroops: 50 },
    desc: '大国富邦，资源丰富，适合新手',
  },
  // 普通（story ★★★）：中等国家
  medium: {
    nations: ['huje', 'chigu', 'cheshi', 'huhu', 'aksu', 'kroran', 'wensu', 'charklik',
              'niya', 'jumi', 'qingluan', 'bailan', 'supi', 'xiongxiong', 'xuannu',
              'qarqan', 'dayuan'],
    bonus: { gold: 300, food: 200, startingTroops: 30 },
    desc: '中等国家，需要策略发展',
  },
  // 困难（story ★★★★）：小国或强敌环伺
  hard: {
    nations: ['scythians', 'qiemi', 'yulishi', 'danhan', 'pulei', 'beilu', 'weili',
              'pishan', 'xiaowan', 'amazons', 'xiuxun', 'puli', 'yinai', 'faqiang', 'tangmao'],
    bonus: { gold: 150, food: 100, startingTroops: 15 },
    desc: '小国寡民或强敌环伺，极具挑战',
  },
  // 极难（story ★★★★★）：封闭险地小邦
  veryhard: {
    nations: ['ruoshui', 'yuhe', 'wulei', 'lingshan', 'juandu'],
    bonus: { gold: 100, food: 80, startingTroops: 10 },
    desc: '天险绝地求存，只推荐老手',
  },
};

export function getDifficulty(nationId) {
  for (const [diff, data] of Object.entries(NATION_DIFFICULTY)) {
    if (data.nations.includes(nationId)) return { level: diff, ...data };
  }
  return { level: 'medium', ...NATION_DIFFICULTY.medium };
}

// ===== EVENT/QUEST SYSTEM (事件任务系统) =====
// 随商业、战争等触发事件任务（解锁能力）
export const GAME_EVENTS = {
  // === 商业事件 ===
  trade_boom: {
    id: 'trade_boom', name: '商贸繁荣', type: 'commerce', icon: '💰',
    trigger: { minGold: 1000, minTradeRoutes: 2 },
    reward: { gold: 500, unlock: 'caravan_upgrade' },
    desc: '你的商路日益繁荣，商人们带来了丰厚的利润！解锁：高级商队',
  },
  silk_road_monopoly: {
    id: 'silk_road_monopoly', name: '丝路垄断', type: 'commerce', icon: '🧵',
    trigger: { minGold: 5000, minTradeRoutes: 5, controlledCities: 3 },
    reward: { gold: 2000, unlock: 'trade_embargo', relationBonus: 10 },
    desc: '你控制了丝绸之路的关键节点！解锁：贸易禁运能力',
  },
  slave_market_expansion: {
    id: 'slave_market_expansion', name: '奴隶市场扩张', type: 'commerce', icon: '',
    trigger: { minSlaves: 50 },
    reward: { unlock: 'slave_market_2', gold: 300 },
    desc: '奴隶贸易规模扩大！解锁：高级奴隶市场',
  },
  // === 军事事件 ===
  first_conquest: {
    id: 'first_conquest', name: '初战告捷', type: 'military', icon: '⚔️',
    trigger: { minBattles: 1 },
    reward: { unlock: 'military_doctrine', exp: 100 },
    desc: '你的第一场胜利！解锁：军事学说选择',
  },
  warrior_queen: {
    id: 'warrior_queen', name: '女武神崛起', type: 'military', icon: '👸⚔️',
    trigger: { minFemaleGenerals: 2, minBattles: 5 },
    reward: { unlock: 'female_elite_units', moraleBonus: 10 },
    desc: '女武将们展现了非凡的统帅才能！解锁：精锐女兵种',
  },
  desert_dominion: {
    id: 'desert_dominion', name: '沙漠霸主', type: 'military', icon: '🏜️',
    trigger: { controlledCities: 5, minArmy: 500 },
    reward: { unlock: 'desert_fortress', gold: 1000 },
    desc: '你征服了沙漠中的五座城邦！解锁：沙漠要塞建造',
  },
  unification_war: {
    id: 'unification_war', name: '统一战争', type: 'military', icon: '👑',
    trigger: { controlledCities: 15 },
    reward: { unlock: 'emperor_title', allStatsBonus: 10 },
    desc: '你已控制半数西域城邦！解锁：称王称号',
  },
  // === 外交事件 ===
  alliance_network: {
    id: 'alliance_network', name: '联盟网络', type: 'diplomacy', icon: '🤝',
    trigger: { minAlliances: 3 },
    reward: { unlock: 'trade_league', relationBonus: 15 },
    desc: '你的外交网络初具规模！解锁：贸易联盟',
  },
  marriage_alliance: {
    id: 'marriage_alliance', name: '联姻结盟', type: 'diplomacy', icon: '💒',
    trigger: { minAlliances: 1, minFemaleCitizens: 10 },
    reward: { unlock: 'royal_marriage', relationBonus: 25 },
    desc: '通过联姻巩固了盟约！解锁：王室联姻',
  },
  // === 发展事件 ===
  city_growth: {
    id: 'city_growth', name: '城邦兴盛', type: 'development', icon: '🏙️',
    trigger: { minCityLevel: 3 },
    reward: { unlock: 'advanced_building', gold: 500 },
    desc: '城邦发展到了新的高度！解锁：高级建筑',
  },
  population_boom: {
    id: 'population_boom', name: '人口爆炸', type: 'development', icon: '👶',
    trigger: { minPopulation: 5000 },
    reward: { unlock: 'mass_recruitment', food: 200 },
    desc: '人口大幅增长！解锁：大规模征兵',
  },
  tech_breakthrough: {
    id: 'tech_breakthrough', name: '科技突破', type: 'development', icon: '🔬',
    trigger: { minTechLevel: 5 },
    reward: { unlock: 'advanced_weapons', resourceBonus: 0.1 },
    desc: '科技研发取得重大突破！解锁：高级武器',
  },
  // === 特殊事件（全女性国家）===
  amazon_tradition: {
    id: 'amazon_tradition', name: '阿玛宗传统', type: 'special', icon: '⚔️♀️',
    trigger: { nation: 'amazons', minTurn: 10 },
    reward: { unlock: 'amazon_elite', moraleBonus: 20 },
    desc: '阿玛宗战士传统发扬光大！解锁：阿玛宗精锐卫队',
  },
  xiliang_prosperity: {
    id: 'xiliang_prosperity', name: '西梁盛世', type: 'special', icon: '🌸',
    trigger: { nation: 'xiliang', minCityLevel: 3 },
    reward: { unlock: 'silk_mastery', gold: 1000 },
    desc: '西梁女国进入盛世！解锁：丝绸大师级工艺',
  },
};

// 检查事件是否可触发
export function checkEvents(state) {
  const triggered = [];
  for (const [id, event] of Object.entries(GAME_EVENTS)) {
    if (state.completedQuests.includes(id)) continue;
    const t = event.trigger;
    let canTrigger = true;
    if (t.minGold && state.player.gold < t.minGold) canTrigger = false;
    if (t.minTradeRoutes && state.tradeRoutes.length < t.minTradeRoutes) canTrigger = false;
    if (t.controlledCities && state.controlledCities.size < t.controlledCities) canTrigger = false;
    if (t.minSlaves && state.slaves.total < t.minSlaves) canTrigger = false;
    if (t.minBattles && (state.battleCount || 0) < t.minBattles) canTrigger = false;
    if (t.minFemaleGenerals && state.generals.filter(g => g.gender === 'female').length < t.minFemaleGenerals) canTrigger = false;
    if (t.minArmy && state.totalArmy < t.minArmy) canTrigger = false;
    if (t.minAlliances && state.alliances.length < t.minAlliances) canTrigger = false;
    if (t.minFemaleCitizens && (state.citizens.inventory.femaleCitizen || 0) < t.minFemaleCitizens) canTrigger = false;
    if (t.minCityLevel && (state.nationLevel || 1) < t.minCityLevel) canTrigger = false;
    if (t.minPopulation && state.tribe.population < t.minPopulation) canTrigger = false;
    if (t.minTechLevel && state.tribe.techLevel < t.minTechLevel) canTrigger = false;
    if (t.minTurn && state.turn < t.minTurn) canTrigger = false;
    if (t.nation && state.player.currentNation !== t.nation) canTrigger = false;
    if (canTrigger) triggered.push(event);
  }
  return triggered;
}

// ===== PASSES & PORTS (关隘+港口 · nation 对齐 50 国) =====
export const PASSES_PORTS = {
  // === 关隘 (48 passes) ===
  passes: [
    { id:'p_01', name:'玉门关', x:88, y:38, type:'pass', nation:'shanshan', troops:500, desc:'丝路东端第一关' },
    { id:'p_02', name:'阳关', x:85, y:46, type:'pass', nation:'shanshan', troops:400, desc:'西出阳关无故人' },
    { id:'p_03', name:'铁门关', x:46, y:33, type:'pass', nation:'karashahr', troops:300, desc:'天山南麓铁门天险' },
    { id:'p_04', name:'葱岭关', x:14, y:35, type:'pass', nation:'kashgar', troops:250, desc:'帕米尔高原要隘' },
    { id:'p_05', name:'天山隘口', x:36, y:12, type:'pass', nation:'qiemi', troops:200, desc:'天山南北通道（且弥秘道）' },
    { id:'p_06', name:'昆仑隘口', x:60, y:64, type:'pass', nation:'qarqan', troops:150, desc:'昆仑山东端要道' },
    { id:'p_07', name:'阿玛宗山口', x:36, y:37, type:'pass', nation:'amazons', troops:300, desc:'阿玛宗领地入口' },
    { id:'p_08', name:'火焰口', x:66, y:19, type:'pass', nation:'karakhoja', troops:200, desc:'火焰山隘口' },
    { id:'p_09', name:'白龙堆', x:74, y:46, type:'pass', nation:'shanshan', troops:180, desc:'白龙堆沙漠险道' },
    { id:'p_10', name:'孔雀河口', x:78, y:37, type:'pass', nation:'weili', troops:120, desc:'孔雀河入湖口' },
    { id:'p_11', name:'塔里木渡', x:62, y:36, type:'pass', nation:'weili', troops:150, desc:'塔里木河渡口' },
    { id:'p_12', name:'疏勒西口', x:38, y:27, type:'pass', nation:'kashgar', troops:200, desc:'疏勒西出要道' },
    { id:'p_13', name:'于阗南口', x:92, y:48, type:'pass', nation:'khotan', troops:130, desc:'于阗南通昆仑' },
    { id:'p_14', name:'龟兹北口', x:44, y:30, type:'pass', nation:'kucha', troops:180, desc:'龟兹北上天山' },
    { id:'p_15', name:'焉耆西口', x:42, y:31, type:'pass', nation:'karashahr', troops:160, desc:'焉耆西行要道' },
    { id:'p_16', name:'姑墨南口', x:56, y:27, type:'pass', nation:'aksu', troops:100, desc:'姑墨南通莎车' },
    { id:'p_17', name:'莎车北口', x:42, y:39, type:'pass', nation:'yarkand', troops:140, desc:'莎车北上要道' },
    { id:'p_18', name:'精绝隘', x:56, y:47, type:'pass', nation:'niya', troops:80, desc:'精绝古国隘口' },
    { id:'p_19', name:'且末隘', x:68, y:55, type:'pass', nation:'charklik', troops:90, desc:'且末绿洲隘口' },
    { id:'p_20', name:'婼羌山口', x:90, y:65, type:'pass', nation:'qarqan', troops:110, desc:'阿尔金山口' },
    { id:'p_21', name:'皮山隘', x:78, y:55, type:'pass', nation:'pishan', troops:70, desc:'皮山小隘' },
    { id:'p_22', name:'玉河关', x:12, y:46, type:'pass', nation:'yuhe', troops:160, desc:'玉河籽料关隘' },
    { id:'p_23', name:'石头城关', x:31, y:56, type:'pass', nation:'puli', troops:250, desc:'蒲犁石头城' },
    { id:'p_24', name:'叶尔羌口', x:47, y:38, type:'pass', nation:'yarkand', troops:100, desc:'叶尔羌河隘口' },
    { id:'p_25', name:'克里雅隘', x:58, y:55, type:'pass', nation:'jumi', troops:60, desc:'克里雅河隘口' },
    { id:'p_26', name:'捐毒山口', x:22, y:55, type:'pass', nation:'juandu', troops:130, desc:'捐毒天山隘口' },
    { id:'p_27', name:'赤谷关', x:34, y:12, type:'pass', nation:'chigu', troops:300, desc:'赤谷城关隘' },
    { id:'p_28', name:'交河隘', x:58, y:19, type:'pass', nation:'cheshi', troops:200, desc:'交河城隘口' },
    { id:'p_29', name:'温宿山口', x:66, y:37, type:'pass', nation:'wensu', troops:140, desc:'温宿温泉隘口' },
    { id:'p_30', name:'东女国关', x:82, y:48, type:'pass', nation:'dongnv', troops:200, desc:'东女国入口关隘' },
    { id:'p_31', name:'西梁谷口', x:14, y:27, type:'pass', nation:'xiliang', troops:180, desc:'西梁女国谷口' },
    { id:'p_32', name:'大宛西口', x:26, y:39, type:'pass', nation:'dayuan', troops:220, desc:'大宛国西端' },
    { id:'p_33', name:'呼揭北口', x:20, y:2, type:'pass', nation:'huje', troops:250, desc:'呼揭北部关隘' },
    { id:'p_34', name:'青鸾东口', x:14, y:33, type:'pass', nation:'qingluan', troops:180, desc:'青鸾东境关隘' },
    { id:'p_35', name:'且弥北口', x:44, y:2, type:'pass', nation:'qiemi', troops:200, desc:'且弥北境' },
    { id:'p_36', name:'单桓隘', x:70, y:12, type:'pass', nation:'danhan', troops:100, desc:'单桓部隘口' },
    { id:'p_37', name:'乌孙谷口', x:14, y:6, type:'pass', nation:'wusun', troops:110, desc:'伊犁河谷隘口' },
    { id:'p_38', name:'于阗西口', x:86, y:44, type:'pass', nation:'khotan', troops:90, desc:'于阗西境隘口' },
    { id:'p_39', name:'焉耆南口', x:48, y:31, type:'pass', nation:'karashahr', troops:120, desc:'焉耆南境' },
    { id:'p_40', name:'危须渡口', x:60, y:31, type:'pass', nation:'kroran', troops:80, desc:'博斯腾湖渡口' },
    { id:'p_41', name:'扜弥隘', x:60, y:55, type:'pass', nation:'jumi', troops:60, desc:'扜弥小国隘口' },
    { id:'p_42', name:'车师南口', x:64, y:19, type:'pass', nation:'cheshi', troops:70, desc:'车师南境隘口' },
    { id:'p_43', name:'鄯善东口', x:76, y:43, type:'pass', nation:'shanshan', troops:200, desc:'鄯善东境关隘' },
    { id:'p_44', name:'龟兹南口', x:46, y:37, type:'pass', nation:'kucha', troops:150, desc:'龟兹南下要道' },
    { id:'p_45', name:'疏勒南口', x:32, y:31, type:'pass', nation:'kashgar', troops:170, desc:'疏勒南通要道' },
    { id:'p_46', name:'乌孙东口', x:16, y:6, type:'pass', nation:'wusun', troops:230, desc:'乌孙东境' },
    { id:'p_47', name:'蒲类北口', x:46, y:11, type:'pass', nation:'pulei', troops:130, desc:'蒲类北境' },
    { id:'p_48', name:'鄯善南口', x:70, y:50, type:'pass', nation:'shanshan', troops:100, desc:'鄯善南境' },
  ],
  // === 港口 (24 ports) ===
  ports: [
    { id:'pt_01', name:'鄯善港', x:68, y:45, type:'port', nation:'shanshan', troops:200, desc:'罗布泊水运枢纽' },
    { id:'pt_02', name:'危须渔港', x:55, y:34, type:'port', nation:'kroran', troops:100, desc:'博斯腾湖渔港' },
    { id:'pt_03', name:'焉耆港', x:45, y:29, type:'port', nation:'karashahr', troops:150, desc:'焉耆湖水港' },
    { id:'pt_04', name:'于阗港', x:91, y:46, type:'port', nation:'khotan', troops:180, desc:'于阗河港' },
    { id:'pt_05', name:'莎车渡口', x:45, y:46, type:'port', nation:'yarkand', troops:120, desc:'叶尔羌河渡口' },
    { id:'pt_06', name:'西梁渡口', x:10, y:28, type:'port', nation:'xiliang', troops:100, desc:'西梁女国渡口' },
    { id:'pt_07', name:'龟兹码头', x:43, y:35, type:'port', nation:'kucha', troops:130, desc:'龟兹河运码头' },
    { id:'pt_08', name:'疏勒商港', x:30, y:27, type:'port', nation:'kashgar', troops:160, desc:'疏勒商贸港口' },
    { id:'pt_09', name:'姑墨渡口', x:55, y:27, type:'port', nation:'aksu', troops:90, desc:'姑墨河渡' },
    { id:'pt_10', name:'尉犁渡口', x:80, y:35, type:'port', nation:'weili', troops:110, desc:'孔雀河渡' },
    { id:'pt_11', name:'尉犁渔港', x:78, y:37, type:'port', nation:'weili', troops:80, desc:'孔雀河渔港' },
    { id:'pt_12', name:'精绝古渡', x:55, y:46, type:'port', nation:'niya', troops:60, desc:'尼雅河古渡' },
    { id:'pt_13', name:'且末码头', x:67, y:53, type:'port', nation:'charklik', troops:70, desc:'且末河码头' },
    { id:'pt_14', name:'大宛商港', x:19, y:37, type:'port', nation:'dayuan', troops:140, desc:'费尔干纳商港' },
    { id:'pt_15', name:'大宛渡口', x:17, y:33, type:'port', nation:'dayuan', troops:100, desc:'大宛河渡' },
    { id:'pt_16', name:'玉河港', x:8, y:43, type:'port', nation:'yuhe', troops:80, desc:'玉河港' },
    { id:'pt_17', name:'莎车北港', x:43, y:39, type:'port', nation:'yarkand', troops:90, desc:'叶尔羌河港' },
    { id:'pt_18', name:'交河码头', x:56, y:16, type:'port', nation:'cheshi', troops:100, desc:'交河码头' },
    { id:'pt_19', name:'赤谷港', x:31, y:6, type:'port', nation:'chigu', troops:120, desc:'赤谷城水运' },
    { id:'pt_20', name:'东女国港', x:79, y:47, type:'port', nation:'dongnv', troops:90, desc:'东女国河港' },
    { id:'pt_21', name:'于阗玉港', x:94, y:41, type:'port', nation:'khotan', troops:70, desc:'于阗玉河港' },
    { id:'pt_22', name:'疏勒西港', x:29, y:29, type:'port', nation:'kashgar', troops:80, desc:'疏勒西境港' },
    { id:'pt_23', name:'温宿渡口', x:67, y:33, type:'port', nation:'wensu', troops:60, desc:'温宿河渡' },
    { id:'pt_24', name:'扜弥渡口', x:55, y:52, type:'port', nation:'jumi', troops:50, desc:'克里雅河渡' },
  ],
};

// ===== 50 NATION STORY EVENTS（特色国剧本事件 + 通用模板）=====
// 当玩家扩张到对应国家附近时触发
export const NATION_STORY_EVENTS = {
  // === 鄯善（原楼兰） ===
  shanshan: [
    { id:'ns_loulan_1', name:'沙海迷城', trigger:{ nearNation:'shanshan', minTurn:5 },
      desc:'你在沙漠中发现了一座被遗忘的楼兰古城遗迹...', choices:[
        { text:'探索遗迹', reward:{ gold:300, relic:1 }, risk:'ambush' },
        { text:'报告鄯善王', reward:{ relation:20, gold:100 }, risk:'none' }],
      lore:'楼兰古城下埋藏着无数秘密（鄯善即原楼兰）...' },
    { id:'ns_loulan_2', name:'罗布泊之谜', trigger:{ nearNation:'shanshan', minTurn:15 },
      desc:'罗布泊的水位正在下降，鄯善人面临生存危机...', choices:[
        { text:'帮助修建水渠', cost:{ gold:200, wood:100 }, reward:{ relation:30, unlock:'irrigation_master' } },
        { text:'趁机进攻', reward:{ plunder:500 }, risk:'war' }],
      lore:'罗布泊是鄯善的生命之源...' },
    { id:'ns_loulan_3', name:'丝路关税之争', trigger:{ nearNation:'shanshan', minTurn:20, controlledCities:2 },
      desc:'鄯善商队经过你的领地，是否征收高额关税？', choices:[
        { text:'合理征税', reward:{ gold:200, relation:-5 } },
        { text:'免税通行', reward:{ relation:15, tradeRoute:'loulan_silk' } },
        { text:'扣押商队', reward:{ gold:500, silk:20 }, risk:'war' }] },
  ],
  // === 龟兹 ===
  kucha: [
    { id:'ns_kucha_1', name:'龟兹乐舞', trigger:{ nearNation:'kucha', minTurn:3 },
      desc:'龟兹乐师前来献艺，美妙的音乐令人陶醉...', choices:[
        { text:'重赏乐师', cost:{ gold:100 }, reward:{ culture:20, unlock:'kucha_music' } },
        { text:'邀请留任', cost:{ gold:200 }, reward:{ culture:40, dancer:5 } }] },
    { id:'ns_kucha_2', name:'千佛洞秘宝', trigger:{ nearNation:'kucha', minTurn:20 },
      desc:'龟兹千佛洞中发现了古代经卷和宝物...', choices:[
        { text:'保护文物', reward:{ culture:30, relation:20 } },
        { text:'取走宝物', reward:{ gold:500, relic:3 }, risk:'relation_-30' }] },
    { id:'ns_kucha_3', name:'佛教东传', trigger:{ nearNation:'kucha', minTurn:30 },
      desc:'龟兹高僧希望借道传播佛法...', choices:[
        { text:'支持传教', reward:{ culture:50, unlock:'buddhism_spread' } },
        { text:'收取过境费', reward:{ gold:300 } }] },
  ],
  // === 于阗 ===
  khotan: [
    { id:'ns_khotan_1', name:'美玉之争', trigger:{ nearNation:'khotan', minTurn:8 },
      desc:'于阗玉矿发现了罕见的巨型玉石，各方势力虎视眈眈...', choices:[
        { text:'协助护送', reward:{ jade:30, relation:25 } },
        { text:'半路截取', reward:{ jade:50 }, risk:'war' }] },
    { id:'ns_khotan_2', name:'于阗织女', trigger:{ nearNation:'khotan', minTurn:15 },
      desc:'于阗最出色的织女愿意加入你的领地...', choices:[
        { text:'欢迎接纳', cost:{ gold:200 }, reward:{ silk_production:30, femaleCitizen:5 } },
        { text:'送回于阗', reward:{ relation:20 } }] },
    { id:'ns_khotan_3', name:'玉石之路', trigger:{ nearNation:'khotan', minTurn:25, controlledCities:3 },
      desc:'于阗希望开辟新的玉石贸易路线...', choices:[
        { text:'合作共赢', reward:{ tradeRoute:'jade_road', gold:400 } },
        { text:'独占贸易', reward:{ gold:200 }, risk:'relation_-20' }] },
  ],
  // === 阿玛宗 ===
  amazons: [
    { id:'ns_amazons_1', name:'女战士的挑战', trigger:{ nearNation:'amazons', minTurn:10 },
      desc:'阿玛宗女战士向你发出了武斗挑战！', choices:[
        { text:'应战', reward:{ relation:30, exp:200 }, risk:'injury' },
        { text:'婉拒', reward:{ relation:-10 } }] },
    { id:'ns_amazons_2', name:'猎豹之盟', trigger:{ nearNation:'amazons', minTurn:20 },
      desc:'阿玛宗驯养的猎豹可以帮助你侦察敌情...', choices:[
        { text:'结盟交换', cost:{ horse:20 }, reward:{ unlock:'falcon_scout', relation:25 } },
        { text:'购买猎豹', cost:{ gold:500 }, reward:{ falcon:5 } }] },
    { id:'ns_amazons_3', name:'阿玛宗女王', trigger:{ nearNation:'amazons', minTurn:35 },
      desc:'阿玛宗女王希望与你面谈联盟事宜...', choices:[
        { text:'亲自前往', reward:{ alliance:'amazons', femaleGeneral:1 } },
        { text:'派使者', reward:{ relation:15 } }] },
  ],
  // === 西梁女国 ===
  xiliang: [
    { id:'ns_xiliang_1', name:'子母河之水', trigger:{ nearNation:'xiliang', minTurn:5 },
      desc:'你发现了传说中的子母河，河水有神奇力量...', choices:[
        { text:'取水饮用', reward:{ population:50, unlock:'spring_water' } },
        { text:'献给西梁', reward:{ relation:30, silk:20 } }] },
    { id:'ns_xiliang_2', name:'天衣无缝', trigger:{ nearNation:'xiliang', minTurn:18 },
      desc:'西梁织女织出了传说中的"天衣"...', choices:[
        { text:'购买天衣', cost:{ gold:1000 }, reward:{ silk:100, unlock:'heavenly_silk' } },
        { text:'请求学艺', cost:{ gold:300 }, reward:{ unlock:'weaving_tech' } }] },
    { id:'ns_xiliang_3', name:'女王招亲', trigger:{ nearNation:'xiliang', minTurn:30 },
      desc:'西梁女王公开招亲，各国使者云集...', choices:[
        { text:'参加招亲', reward:{ alliance:'xiliang', femaleGeneral:1, relation:50 } },
        { text:'送礼祝贺', cost:{ gold:500 }, reward:{ relation:20 } }] },
  ],
  // === 乌孙 ===
  wusun: [
    { id:'ns_wusun_1', name:'天马传说', trigger:{ nearNation:'wusun', minTurn:8 },
      desc:'乌孙人声称拥有汗血宝马的后代...', choices:[
        { text:'购买宝马', cost:{ gold:800 }, reward:{ horse:50, unlock:'heavenly_horse' } },
        { text:'以物易物', cost:{ silk:30 }, reward:{ horse:30 } }] },
    { id:'ns_wusun_2', name:'草原风暴', trigger:{ nearNation:'wusun', minTurn:20 },
      desc:'乌孙草原上出现了大规模马匪...', choices:[
        { text:'协助剿匪', reward:{ relation:25, horse:20, exp:150 } },
        { text:'置之不理', risk:'raid' }] },
    { id:'ns_wusun_3', name:'和亲之议', trigger:{ nearNation:'wusun', minTurn:30 },
      desc:'乌孙王提议和亲，以巩固两国关系...', choices:[
        { text:'同意和亲', reward:{ alliance:'wusun', relation:40, horse:100 } },
        { text:'婉言拒绝', reward:{ relation:-15 } }] },
  ],
  // === 疏勒 ===
  kashgar: [
    { id:'ns_kashgar_1', name:'巴扎盛会', trigger:{ nearNation:'kashgar', minTurn:5 },
      desc:'疏勒大巴扎正在举办年度商贸盛会...', choices:[
        { text:'参加商贸', cost:{ gold:200 }, reward:{ spice:30, silk:20, relation:10 } },
        { text:'设摊售卖', reward:{ gold:400 } }] },
    { id:'ns_kashgar_2', name:'东西交汇', trigger:{ nearNation:'kashgar', minTurn:15 },
      desc:'疏勒成为了东西方文化交汇的中心...', choices:[
        { text:'建设学堂', cost:{ gold:500 }, reward:{ culture:30, unlock:'academy' } },
        { text:'招募翻译', cost:{ gold:200 }, reward:{ unlock:'translator', diplomacy:15 } }] },
  ],
  // === 斯基泰（同源复仇国·全女） ===
  scythians: [
    { id:'ns_scythians_1', name:'血仇之路', trigger:{ nearNation:'scythians', minTurn:5 },
      desc:'斯基泰女骑邀你共袭父系城邦，同叙女奴起义的血仇...', choices:[
        { text:'共举义旗', reward:{ relation:30, plunder:300 }, risk:'war' },
        { text:'婉拒结盟', reward:{ relation:-10 } }],
      lore:'斯基泰与阿玛宗同出一支被奴役的女奴部族...' },
    { id:'ns_scythians_2', name:'鸣镝密林', trigger:{ nearNation:'scythians', minTurn:20 },
      desc:'斯基泰铁骑在密林中设伏，邀你观摩骑射战法...', choices:[
        { text:'观摩学艺', cost:{ gold:200 }, reward:{ unlock:'forest_ambush', exp:150 } },
        { text:'赠送铁料', cost:{ iron:30 }, reward:{ relation:25, femaleGeneral:1 } }] },
  ],
  // === 苏毗女国（高原女国·全女） ===
  supi: [
    { id:'ns_supi_1', name:'女国商队', trigger:{ nearNation:'supi', minTurn:5 },
      desc:'苏毗女国商队希望借道你的领地转口高原货物...', choices:[
        { text:'签订通商', cost:{ gold:200 }, reward:{ tradeRoute:'supi_plateau', gold_per_turn:40, relation:20 } },
        { text:'征收重税', reward:{ gold:300, relation:-15 } }] },
    { id:'ns_supi_2', name:'圣水之约', trigger:{ nearNation:'supi', minTurn:22 },
      desc:'苏毗女王提议以女国圣水换取你的战马...', choices:[
        { text:'以马换水', cost:{ horse:30 }, reward:{ population:80, relation:30 } },
        { text:'请求联姻', reward:{ alliance:'supi', relation:25 }, risk:'rebuff' }] },
  ],
  // === 大宛 ===
  dayuan: [
    { id:'ns_dayuan_1', name:'汗血宝马', trigger:{ nearNation:'dayuan', minTurn:8 },
      desc:'大宛国愿意出售汗血宝马，但价格不菲...', choices:[
        { text:'重金购买', cost:{ gold:1500 }, reward:{ horse:100, unlock:'ferghana_horse' } },
        { text:'以粮换马', cost:{ food:500 }, reward:{ horse:40 } }] },
    { id:'ns_dayuan_2', name:'费尔干纳谷地', trigger:{ nearNation:'dayuan', minTurn:22 },
      desc:'费尔干纳谷地物产丰富，是理想的屯田之地...', choices:[
        { text:'请求租借', cost:{ gold:500 }, reward:{ food_per_turn:30, relation:10 } },
        { text:'武力夺取', risk:'war', reward:{ territory:1 } }] },
  ],
  // === 东女国 ===
  dongnv: [
    { id:'ns_dongnv_1', name:'女王使者', trigger:{ nearNation:'dongnv', minTurn:8 },
      desc:'东女国女王派来使者，希望建立贸易关系...', choices:[
        { text:'欢迎使者', reward:{ relation:20, silk:15 } },
        { text:'扣押使者', reward:{ intel:20 }, risk:'war' }] },
    { id:'ns_dongnv_2', name:'高原药草', trigger:{ nearNation:'dongnv', minTurn:18 },
      desc:'东女国的药草师拥有神奇的医术...', choices:[
        { text:'邀请药草师', cost:{ gold:300 }, reward:{ unlock:'herb_mastery', herb:30 } },
        { text:'交换药草', cost:{ silk:20 }, reward:{ herb:50 } }] },
    { id:'ns_dongnv_3', name:'女王继承', trigger:{ nearNation:'dongnv', minTurn:35 },
      desc:'东女国女王驾崩，两位公主争夺王位...', choices:[
        { text:'支持大公主', reward:{ relation:30, alliance_chance:0.5 }, risk:'civil_war' },
        { text:'保持中立', reward:{ relation:5 } }] },
  ],
  // 通用小国事件模板 (覆盖其余国家)
  _default: [
    { id:'ns_default_1', name:'边境冲突', trigger:{ minTurn:10 },
      desc:'边境部落发生了冲突，需要你出面调停...', choices:[
        { text:'调停', cost:{ gold:100 }, reward:{ relation:15, exp:50 } },
        { text:'坐视不管', risk:'relation_-10' }] },
    { id:'ns_default_2', name:'商队遇袭', trigger:{ minTurn:15 },
      desc:'一支商队在你的领地附近被马匪袭击...', choices:[
        { text:'出兵救援', reward:{ gold:200, relation:10, exp:100 } },
        { text:'收取过路费后放行', reward:{ gold:100 } }] },
    { id:'ns_default_3', name:'流民涌入', trigger:{ minTurn:20 },
      desc:'大量流民从邻国涌入你的领地...', choices:[
        { text:'接纳安置', cost:{ food:200, gold:100 }, reward:{ population:100, relation:10 } },
        { text:'关闭边境', reward:{ relation:-15 } }] },
  ],
};

// 获取国家的剧本事件
export function getNationStoryEvents(nationId) {
  return NATION_STORY_EVENTS[nationId] || NATION_STORY_EVENTS._default;
}

// 检查玩家是否在某国附近（简化版：基于领地距离）
export function isNearNation(playerLocation, nationId, nations) {
  if (!nations || !nations[nationId]) return false;
  const nation = nations[nationId];
  const cap = nation.capital;
  if (!cap) return false;
  const dx = Math.abs(playerLocation.x - cap.x);
  const dy = Math.abs(playerLocation.y - cap.y);
  return (dx + dy) <= 20; // 曼哈顿距离<=20视为"附近"
}

// ===== 6 MAJOR POWER INFLUENCE ZONES（六大势力影响圈·story）=====
export const INFLUENCE_ZONES = {
  han: {
    name: '大汉帝国', influence: 70,
    zones: ['yiwu', 'cheshi', 'karakhoja', 'karashahr'],
    bonus: { diplomacy: 10, trade: 15 },
    troops: 2000, garrison: '玉门关',
  },
  xiongnu: {
    name: '匈奴帝国', influence: 65,
    zones: ['huje', 'pulei', 'wusun', 'beilu'],
    bonus: { military: 15, cavalry: 20 },
    troops: 3000, garrison: '草原以北',
  },
  kushan: {
    name: '贵霜帝国', influence: 55,
    zones: ['qingluan', 'puli', 'yinai', 'kashgar'],
    bonus: { trade: 20, culture: 10 },
    troops: 1500, garrison: '葱岭以西',
  },
  parthia: {
    name: '帕提亚（安息）帝国', influence: 40,
    zones: ['wulei', 'juandu'],
    bonus: { trade: 15, military: 5 },
    troops: 1000, garrison: '葱岭以西·丝路西段',
  },
  rome: {
    name: '罗马帝国', influence: 20,
    zones: [],
    bonus: { trade: 10 },
    troops: 0, garrison: '极西之地',
  },
  xiqiang: {
    name: '西羌联盟', influence: 35,
    zones: ['faqiang', 'qarqan', 'bailan'],
    bonus: { military: 10, highland: 8 },
    troops: 800, garrison: '昆仑山东段',
  },
};
