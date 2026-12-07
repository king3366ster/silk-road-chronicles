/**
 * 绿洲选择点 - Oasis Selection Points for game start
 * 坐标与邻国对齐 story 正典 50 国新版地图
 */
export const OASIS_POINTS = [
  { id: 'oasis_1', name: '月牙泉', x: 66, y: 46, desc: '罗布泊畔沙漠中的一弯明月', terrain: 'desert', water: 60, fertility: 30, nearbyNations: ['shanshan', 'dongnv', 'niya'], difficulty: 'medium', resources: { jade: 1, silk: 0, spice: 0, horse: 0, iron: 0, gold: 0 } },
  { id: 'oasis_2', name: '孔雀河畔', x: 78, y: 33, desc: '孔雀河滋养的绿洲', terrain: 'oasis', water: 80, fertility: 60, nearbyNations: ['weili', 'kroran', 'kucha'], difficulty: 'easy', resources: { jade: 0, silk: 1, spice: 0, horse: 0, iron: 1, gold: 0 } },
  { id: 'oasis_3', name: '玉龙喀什', x: 90, y: 44, desc: '于阗附近的玉石之河', terrain: 'oasis', water: 75, fertility: 55, nearbyNations: ['khotan', 'pishan', 'dongnv'], difficulty: 'easy', resources: { jade: 2, silk: 0, spice: 0, horse: 0, iron: 0, gold: 1 } },
  { id: 'oasis_4', name: '火焰谷', x: 66, y: 15, desc: '火焰山下的热浪绿洲', terrain: 'desert', water: 40, fertility: 25, nearbyNations: ['karakhoja', 'cheshi', 'huhu'], difficulty: 'hard', resources: { jade: 0, silk: 0, spice: 1, horse: 0, iron: 1, gold: 0 } },
  { id: 'oasis_5', name: '天山雪泉', x: 36, y: 6, desc: '天山融雪形成的绿洲', terrain: 'steppe', water: 70, fertility: 40, nearbyNations: ['qiemi', 'chigu', 'yulishi'], difficulty: 'hard', resources: { jade: 0, silk: 0, spice: 0, horse: 2, iron: 0, gold: 0 } },
  { id: 'oasis_6', name: '子母河畔', x: 8, y: 24, desc: '西梁女国附近的神秘绿洲', terrain: 'valley', water: 90, fertility: 70, nearbyNations: ['xiliang', 'yuezhi', 'scythians'], difficulty: 'easy', resources: { jade: 0, silk: 1, spice: 1, horse: 0, iron: 0, gold: 0 } },
  { id: 'oasis_7', name: '阿玛宗山泉', x: 36, y: 35, desc: '阿玛宗领地边缘的隐蔽泉眼', terrain: 'mountain', water: 50, fertility: 20, nearbyNations: ['amazons', 'dayuan', 'qingluan'], difficulty: 'hard', resources: { jade: 0, silk: 0, spice: 0, horse: 1, iron: 1, gold: 0 } },
  { id: 'oasis_8', name: '葱岭牧场', x: 20, y: 51, desc: '帕米尔高原下的牧场绿洲', terrain: 'valley', water: 65, fertility: 45, nearbyNations: ['juandu', 'wulei', 'puli'], difficulty: 'medium', resources: { jade: 1, silk: 0, spice: 0, horse: 1, iron: 0, gold: 0 } },
  { id: 'oasis_9', name: '瑶池雪泉', x: 55, y: 62, desc: '西王母瑶池脚下的药草泉', terrain: 'mountain', water: 85, fertility: 50, nearbyNations: ['yaochi', 'supi', 'faqiang'], difficulty: 'medium', resources: { jade: 0, silk: 0, spice: 0, horse: 1, iron: 0, gold: 0 } },
  { id: 'oasis_10', name: '伊犁河谷', x: 10, y: 10, desc: '天马故乡的丰饶河谷', terrain: 'steppe', water: 85, fertility: 65, nearbyNations: ['wusun', 'huje', 'scythians'], difficulty: 'medium', resources: { jade: 0, silk: 0, spice: 0, horse: 2, iron: 1, gold: 0 } }
];
