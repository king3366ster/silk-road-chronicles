/**
 * 社会制度转型系统 - 对齐 story 正典六大转型
 * 凤鸣觉醒(普通→母系) 男权至上(普通→父系) 男女平等(父系→普通)
 * 父权复辟(母系→普通) 女儿当国(母系→全女·需圣女教) 凤归母巢(全女→母系·主动)
 * 规则：公民男比越界触发 · 月概率模型 · 转型后24个月保护期禁逆向
 */

import { NATIONS } from './nations.js';

// 公民性别比默认值（story 初始比：父系8:2 普通5:5 母系2:8 全女0:10）
export const DEFAULT_MALE_RATIO = { '父系': 0.8, '普通': 0.5, '母系': 0.2, '全女': 0.0 };

// 当前社会类型（含转型覆盖）
export function getSocialType(state) {
  return state.socialType || '普通';
}

// 公民男比（公民池口径·不含常备兵——story 基础准则）
export function getMaleRatio(state) {
  const inv = state.citizens.inventory;
  const male = inv.maleCitizen || 0;
  const female = (inv.femaleCitizen || 0) + (inv.femaleMerchant || 0);
  if (male + female === 0) return DEFAULT_MALE_RATIO[getSocialType(state)] ?? 0.5;
  return male / (male + female);
}

// 是否信奉圣女教（女儿当国的必要条件·立国约定）
export function hasFaith(state, faith) {
  const meta = state.nationMeta || {};
  if ((meta.religion || '').includes(faith)) return true;
  const nation = state.player && NATIONS[state.player.currentNation];
  return !!(nation && (nation.religion || '').includes(faith));
}

// 是否处于转型保护期（24个月禁逆向）
export function inProtection(state) {
  return state.transformProtectionUntil > state.turn;
}

// 调整公民男比到目标值（保持女性总数不变，增减男公民；全女=男性入奴营/遣散）
function setMaleRatio(state, target) {
  const inv = state.citizens.inventory;
  const female = (inv.femaleCitizen || 0) + (inv.femaleMerchant || 0);
  if (target <= 0) {
    // 男性全部降奴/遣散（story·女儿当国：降罪男性入营或出售）
    const moved = Math.floor((inv.maleCitizen || 0) * 0.5);
    state.slaves.inventory.maleLaborer = (state.slaves.inventory.maleLaborer || 0) + moved;
    state.citizens.total -= (inv.maleCitizen || 0) - moved;
    inv.maleCitizen = 0;
    return;
  }
  const maleTarget = Math.max(0, Math.round((target / (1 - target)) * female));
  const delta = maleTarget - (inv.maleCitizen || 0);
  inv.maleCitizen = Math.max(0, maleTarget);
  state.citizens.total = Math.max(0, state.citizens.total + delta);
}

// ===== 六大转型定义 =====
export const TRANSFORM_DEFS = {
  fengming: {
    id: 'fengming', name: '凤鸣觉醒', icon: '🌸', from: '普通', to: '母系',
    cond: r => r < 0.30, base: 5, cap: 15,
    desc: '公民男比<30%时触发女权运动（story·月概率5%~15%）',
    choices: [
      { key: 'accept', label: '🌸 接受觉醒（转型为母系）', desc: '女性满意度大增，保守派反弹稳定-15' },
      { key: 'mild', label: '⚖️ 温和改良（部分让权）', desc: '根本矛盾未解决，24个月后概率翻倍再判' },
    ],
  },
  nanshang: {
    id: 'nanshang', name: '男权至上', icon: '⚔️', from: '普通', to: '父系',
    cond: r => r > 0.60, base: 8, cap: 18,
    desc: '公民男比>60%时战争红利催生男权法案（story·8%~18%）',
    choices: [
      { key: 'accept', label: '⚔️ 签署法案（转型为父系）', desc: '男权凝聚+，女性不满累积' },
      { key: 'reject', label: '🔒 否决法案', desc: '保守派-20，政变风险上升' },
    ],
  },
  pingdeng: {
    id: 'pingdeng', name: '男女平等', icon: '⚖️', from: '父系', to: '普通',
    cond: r => r < 0.60, base: 5, cap: 12,
    desc: '父系国男比跌破60%下界，女奴营解散革命（story·5%~12%）',
    choices: [
      { key: 'accept', label: '✊ 支持革命（转型为普通）', desc: '女奴营解散，重建费用2000金' },
      { key: 'suppress', label: '🛡️ 铁腕镇压', desc: '短期稳定+，人口-10%风险' },
    ],
  },
  fubi: {
    id: 'fubi', name: '父权复辟', icon: '🔄', from: '母系', to: '普通',
    cond: r => r > 0.30, base: 5, cap: 12,
    desc: '母系国男比越30%上界，男性反攻倒算（story·5%~12%）',
    choices: [
      { key: 'accept', label: '🔄 接受复辟（转型为普通）', desc: '女王退位，避免内战' },
      { key: 'resist', label: '🛡️ 武装抵抗（9回合平叛）', desc: '成功保住母系（60%），失败即复辟' },
    ],
  },
  nver: {
    id: 'nver', name: '女儿当国', icon: '🔥', from: '母系', to: '全女',
    cond: (r, st) => r < 0.10, requiresFaith: '圣女教',
    base: 8, cap: 18,
    desc: '男比<10%+信奉圣女教（立国约定·必要条件），激进女权革命（8%~18%）',
    choices: [
      { key: 'accept', label: '🔥 支持全女（转型为全女国）', desc: '男性降奴/遣散，解锁圣水受孕全上限' },
      { key: 'mild', label: '⚖️ 温和改良', desc: '女性特权加强但不驱逐男性' },
    ],
  },
  fenggui: {
    id: 'fenggui', name: '凤归母巢', icon: '💧', from: '全女', to: '母系',
    manual: true, base: 10, cap: 25, minTurn: 48,
    desc: '全女国主动开放：引入男性公民+稳定≥70（story·人口危机/经济困境/特殊契机）',
    choices: [
      { key: 'open', label: '💧 凤归母巢（开放转型为母系）', desc: '释放男奴营≤50%转男公民，24月过渡' },
      { key: 'limited', label: '⚖️ 有条件开放（外籍劳工制）', desc: '男比小幅回升但不转型，24个月后需再抉择' },
    ],
  },
};

// 检查本月是否触发转型事件（月概率模型 · 阶段一~二新手保护简化为 turn>=12）
export function checkTransformation(state) {
  if (state.pendingTransform) return null;
  if (state.turn < 12) return null; // 新手保护
  const social = getSocialType(state);
  const ratio = getMaleRatio(state);
  for (const def of Object.values(TRANSFORM_DEFS)) {
    if (def.from !== social) continue;
    if (def.id === 'fenggui') continue; // 主动事件不在月检触发
    if (inProtection(state)) {
      // 保护期内禁逆向（story·基础准则）：禁"回到上一个类型"；同向连锁不受限
      if (isReverse(state, def, social)) continue;
    }
    if (def.requiresFaith && !hasFaith(state, def.requiresFaith)) continue;
    if (!def.cond(ratio, state)) continue;
    const p = Math.min(def.cap, def.base) / 100;
    if (Math.random() < p) {
      return {
        id: def.id, name: def.name, icon: def.icon, from: def.from, to: def.to,
        desc: def.desc, ratio,
        choices: def.choices.map(c => ({ key: c.key, label: c.label, desc: c.desc })),
      };
    }
  }
  return null;
}

function isReverse(state, def, social) {
  // story·24个月保护期：禁"回到上一个类型"的逆向事件（凤鸣⇄复辟/男权⇄平等/女儿⇄凤归）；
  // 同向连锁（如 男女平等→凤鸣觉醒→女儿当国）不受保护期限制
  return def.from === social && def.to === state.transformLastFrom;
}

// 应用玩家抉择
export function resolveTransformChoice(state, choiceKey) {
  const pending = state.pendingTransform;
  if (!pending) return { success: false, msg: '当前无待决转型事件' };
  const def = TRANSFORM_DEFS[pending.id];
  if (!def) return { success: false, msg: '未知转型事件' };

  const log = `第${state.turn}月【${def.name}】`;
  state.transformLog.unshift(log);
  state.transformLog = state.transformLog.slice(0, 10);
  state.pendingTransform = null;

  switch (def.id) {
    case 'fengming':
      if (choiceKey === 'accept') {
        applyTransform(state, '母系', 0.20);
        state.army.morale = Math.max(0, state.army.morale - 15);
        return { success: true, msg: '🌸 凤鸣觉醒！国家转型为母系（男比调整至20%），稳定-15' };
      }
      setMaleRatio(state, 0.42);
      state.transformMildUntil = state.turn + 24;
      return { success: true, msg: '⚖️ 温和改良：给予女性基本权利，矛盾暂缓（24个月后概率翻倍再判）' };
    case 'nanshang':
      if (choiceKey === 'accept') {
        applyTransform(state, '父系', 0.80);
        return { success: true, msg: '⚔️ 《男性特权法案》通过！转型为父系（男比调整至80%）' };
      }
      state.army.morale = Math.max(0, state.army.morale - 10);
      return { success: true, msg: '🔒 法案否决：保守派不满，政变风险上升（士气-10）' };
    case 'pingdeng':
      if (choiceKey === 'accept') {
        applyTransform(state, '普通', 0.50);
        state.player.gold = Math.max(0, state.player.gold - 2000);
        return { success: true, msg: '✊ 革命成功！转型为普通国，女奴营解散（重建耗2000金）' };
      }
      state.player.gold = Math.max(0, state.player.gold - 1000);
      state.tribe.population = Math.floor(state.tribe.population * 0.9);
      return { success: true, msg: '🛡️ 镇压成功：秩序恢复，但人口-10%、耗金1000' };
    case 'fubi':
      if (choiceKey === 'accept') {
        applyTransform(state, '普通', 0.50);
        return { success: true, msg: '🔄 父权复辟：女王退位建立共治政府，转型为普通国' };
      }
      if (Math.random() < 0.6) {
        setMaleRatio(state, 0.25);
        return { success: true, msg: '🛡️ 平叛成功！母系制度守住（男比压回25%）' };
      }
      applyTransform(state, '普通', 0.50);
      return { success: true, msg: '💔 平叛失败：城邦独立倾向，被迫接受转型为普通国' };
    case 'nver':
      if (choiceKey === 'accept') {
        applyTransform(state, '全女', 0);
        state.player.gold = Math.max(0, state.player.gold - 3000);
        return { success: true, msg: '🔥 女儿当国！男性降奴/遣散，转型为全女国（耗3000金·圣水受孕全上限解锁）' };
      }
      setMaleRatio(state, 0.15);
      return { success: true, msg: '⚖️ 温和改良：女性特权加强，男性保留（男比压至15%）' };
    case 'fenggui':
      if (choiceKey === 'open') {
        applyTransform(state, '母系', 0.10);
        // story·男奴营释放≤50%：释放男奴转男公民
        const release = Math.floor((state.slaves.inventory.maleLaborer || 0) * 0.5);
        state.slaves.inventory.maleLaborer -= release;
        state.citizens.inventory.maleCitizen += release;
        state.citizens.total += release;
        return { success: true, msg: `💧 凤归母巢！开放转型为母系（释放${release}名男奴转公民，男比≈10%）` };
      }
      setMaleRatio(state, 0.06);
      state.transformProtectionUntil = state.turn + 24;
      return { success: true, msg: '⚖️ 外籍劳工制：男性可入境工作不入籍，24个月后需再抉择' };
    default:
      return { success: false, msg: '未知抉择' };
  }
}

// 执行转型本体（改类型·调比例·24月保护期）
function applyTransform(state, toType, targetRatio) {
  state.transformLastFrom = getSocialType(state); // 记录来源类型（保护期逆向判定依据）
  setMaleRatio(state, targetRatio);
  state.socialType = toType;
  state.transformLastTo = toType;
  state.transformProtectionUntil = state.turn + 24; // story·24个月保护期禁逆向
}

// 主动触发凤归母巢（全女国·需稳定≥70·story 模式C 特殊契机）
export function tryManualFenggui(state) {
  const def = TRANSFORM_DEFS.fenggui;
  if (getSocialType(state) !== '全女') return { success: false, msg: '仅全女国可触发凤归母巢' };
  if (state.army.morale < 70) return { success: false, msg: '稳定度不足70（当前' + state.army.morale + '），无法开放' };
  state.pendingTransform = {
    id: def.id, name: def.name, icon: def.icon, from: def.from, to: def.to,
    desc: def.desc + '（主动触发·模式C特殊契机）', ratio: 0,
    choices: def.choices.map(c => ({ key: c.key, label: c.label, desc: c.desc })),
  };
  return { success: true, msg: '💧 凤归母巢议案已提交朝堂，请前往【部落→社会转型】做出抉择' };
}

// 六大转型总览（供 UI 渲染）
export function getTransformOverview(state) {
  const social = getSocialType(state);
  const ratio = getMaleRatio(state);
  return Object.values(TRANSFORM_DEFS).map(d => ({
    id: d.id, name: d.name, icon: d.icon, from: d.from, to: d.to,
    desc: d.desc, available: d.from === social && !inProtection(state),
    requiresFaith: d.requiresFaith || null, faithOk: d.requiresFaith ? hasFaith(state, d.requiresFaith) : true,
  }));
}
