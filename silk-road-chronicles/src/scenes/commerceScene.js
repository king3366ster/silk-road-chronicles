/**
 * Commerce Scene v3 - 商贸管理
 * Fixed: replaced alert() with toast
 */
import { state } from '../core/gameState.js';
import { SLAVE_TYPES, SLAVE_MARKETS, SLAVE_ROLES, SLAVE_PREFERENCES, RESOURCE_TYPES } from '../data/worldData.js';
import { NATIONAL_SPECIALTIES, REGIONAL_SPECIALTIES } from '../data/specialties.js';
import { NATIONS } from '../data/nations.js';

let _tab = 'resources';

export function showCommerce(game) {
  game._clearUI();
  game.scene = 'commerce';
  _tab = 'resources';
  _renderCommerce(game);
}

function _renderCommerce(game) {
  game.ui.createPanel(20, 20, game.w - 40, game.h - 40, '💰 商贸管理');

  const tabs = ['resources|资源交易', 'special|国家特产', 'region|区域特产', 'slaves|奴隶市场'];
  let tx = 60;
  tabs.forEach(t => {
    const [id, label] = t.split('|');
    const active = _tab === id;
    game.ui.createButton(tx, 65, 100, 28, label, () => { _tab = id; _renderCommerce(game); },
      { color: active ? 0xD4A853 : 0x4A3728, textColor: active ? 0x000000 : 0xD4A853 });
    tx += 110;
  });

  const cx = 50, cy = 100, cw = game.w - 100, ch = game.h - 180;
  game.ui.createPanel(cx, cy, cw, ch, '', { bgColor: 0x1a1008 });

  if (_tab === 'resources') _renderResources(game, cx + 10, cy + 10, cw - 20, ch - 20);
  else if (_tab === 'special') _renderSpecialties(game, cx + 10, cy + 10, cw - 20, ch - 20);
  else if (_tab === 'region') _renderRegionSpecials(game, cx + 10, cy + 10, cw - 20, ch - 20);
  else if (_tab === 'slaves') _renderSlaveMarket(game, cx + 10, cy + 10, cw - 20, ch - 20);

  game.ui.createButton(game.w / 2 - 60, game.h - 60, 120, 40, '返回地图', () => game._showMap());
}

function _renderResources(game, x, y, w, h) {
  game.ui.createText(x, y,
    `金币: ${state.player.gold}  商业收入: ${state.tribe.commerce.income}/回合`, { fontSize: 16, fill: 0xFFD700, bold: true });
  y += 30;

  const prices = {
    jade: 50, silk: 30, spice: 25, horse: 40, iron: 20,
    cotton: 15, wine: 18, salt: 10, herb: 22, gem: 80,
    fur: 15, camel: 35, leather: 12, ore: 8, wood: 5,
  };

  Object.entries(prices).forEach(([res, price]) => {
    const rt = RESOURCE_TYPES[res];
    const icon = rt ? rt.icon : '';
    const name = rt ? rt.name : res;
    const amount = Math.floor(state.resources[res] || 0);

    game.ui.createText(x + 10, y, `${icon}${name}: ${amount} (单价${price}金)`, { fontSize: 12, fill: 0xF0E68C });
    game.ui.createButton(x + 280, y - 10, 50, 24, '卖出', () => {
      if (state.resources[res] > 0) { state.resources[res]--; state.addGold(price); game.ui.showToast(`卖出1${name}，+${price}金`); _renderCommerce(game); }
      else game.ui.showToast('库存不足！');
    }, { color: 0x8B0000 });
    game.ui.createButton(x + 340, y - 10, 50, 24, '买入', () => {
      if (state.player.gold >= price) { state.addGold(-price); state.resources[res]++; game.ui.showToast(`买入1${name}，-${price}金`); _renderCommerce(game); }
      else game.ui.showToast('金币不足！');
    }, { color: 0x2E4053 });
    y += 28;
  });
}

// ===== 国家特产（story·8种不可替代刚需·36席产国）=====
function _renderSpecialties(game, x, y, w, h) {
  const myNation = state.player.currentNation;
  game.ui.createText(x, y, `⭐ 国家特产（story·36席不可替代刚需）  金币: ${state.player.gold}`, { fontSize: 15, fill: 0xFFD700, bold: true });
  y += 22;
  game.ui.createText(x, y, '缺供惩罚自阶段四生效：战力编不成/联姻不成/转型不生效/附庸不成', { fontSize: 11, fill: 0x888888 });
  y += 26;

  const rows = Math.min(NATIONAL_SPECIALTIES.length, Math.floor((h - 60) / 56));
  NATIONAL_SPECIALTIES.slice(0, rows).forEach((sp) => {
    const isProducer = sp.producers.includes(myNation);
    const owned = state.specialties[sp.id] || 0;

    game.ui.createPanel(x, y, w - 20, 52, isProducer ? 0x14250f : 0x1a0a04);
    game.ui.createText(x + 10, y + 4, `${sp.icon} ${sp.name}  (${sp.price}金·月产${sp.monthly})`, { fontSize: 13, fill: 0xF0E68C, bold: true });
    const prodNames = sp.producers.map(p => NATIONS[p] ? NATIONS[p].name : p).slice(0, 4).join('/') + (sp.producers.length > 4 ? ` 等${sp.producers.length}国` : '');
    game.ui.createText(x + 10, y + 22, `产国: ${prodNames}  |  效果: ${sp.effect}`, { fontSize: 10, fill: 0x27AE60 });
    game.ui.createText(x + 10, y + 36, `断供: ${sp.penalty}  |  ${sp.note || ''}`, { fontSize: 10, fill: 0x999999 });

    game.ui.createText(x + w - 210, y + 4, isProducer ? '★ 本国特产' : '', { fontSize: 11, fill: 0x50C878, bold: true });
    game.ui.createText(x + w - 210, y + 22, `库存: ${owned}`, { fontSize: 12, fill: 0xFFD700 });

    if (isProducer && owned > 0) {
      game.ui.createButton(x + w - 130, y + 18, 55, 22, '卖出', () => {
        const r = state.sellSpecialty(sp.id, sp.price);
        game.ui.showToast(r.msg); _renderCommerce(game);
      }, { color: 0x8B0000 });
    } else {
      game.ui.createButton(x + w - 130, y + 18, 55, 22, '买入', () => {
        const r = state.buySpecialty(sp.id, sp.price);
        game.ui.showToast(r.msg); _renderCommerce(game);
      }, { color: 0x2E4053 });
    }
    y += 56;
  });
  game.ui.createText(x, y + 6, '💡 圣水=受孕媒介｜圣药=死亡率-20%｜神兵=克男兵｜丝绸=商路升级｜汉简=商权｜法典=转型生效｜军令=附庸', { fontSize: 11, fill: 0x888888 });
}

// ===== 区域特产（story·12种·每区域2种·阶段四刚需）=====
function _renderRegionSpecials(game, x, y, w, h) {
  game.ui.createText(x, y, `🗺️ 区域特产（每区域2种·阶段四军政刚需）  金币: ${state.player.gold}`, { fontSize: 15, fill: 0xFFD700, bold: true });
  y += 24;

  const rows = Math.min(REGIONAL_SPECIALTIES.length, Math.floor((h - 40) / 48));
  REGIONAL_SPECIALTIES.slice(0, rows).forEach((sp) => {
    const isProducer = sp.producers.includes(state.player.currentNation);
    const owned = state.specialties[sp.id] || 0;

    game.ui.createPanel(x, y, w - 20, 44, isProducer ? 0x14250f : 0x1a0a04);
    game.ui.createText(x + 10, y + 4, `${sp.icon} ${sp.name}  [${sp.region}]  (${sp.price}金)`, { fontSize: 13, fill: 0xF0E68C, bold: true });
    game.ui.createText(x + 10, y + 24, `效果: ${sp.effect}  |  断供: ${sp.penalty}`, { fontSize: 10, fill: 0x999999 });

    game.ui.createText(x + w - 240, y + 4, isProducer ? '★ 本国主产' : '', { fontSize: 11, fill: 0x50C878, bold: true });
    game.ui.createText(x + w - 240, y + 22, `库存: ${owned}`, { fontSize: 12, fill: 0xFFD700 });

    if (isProducer && owned > 0) {
      game.ui.createButton(x + w - 130, y + 12, 55, 22, '卖出', () => {
        const r = state.sellSpecialty(sp.id, sp.price);
        game.ui.showToast(r.msg); _renderCommerce(game);
      }, { color: 0x8B0000 });
    } else {
      game.ui.createButton(x + w - 130, y + 12, 55, 22, '买入', () => {
        const r = state.buySpecialty(sp.id, sp.price);
        game.ui.showToast(r.msg); _renderCommerce(game);
      }, { color: 0x2E4053 });
    }
    y += 48;
  });
}

function _renderSlaveMarket(game, x, y, w, h) {
  game.ui.createText(x, y, '💰 奴隶市场（六大类型）', { fontSize: 16, fill: 0xFFD700, bold: true });
  y += 15;
  game.ui.createText(x, y, `金币: ${state.player.gold}`, { fontSize: 12, fill: 0xD4A853 });
  y += 20;

  game.ui.createText(x, y, '【当前库存】', { fontSize: 13, fill: 0xD4A853, bold: true }); y += 20;
  Object.entries(SLAVE_TYPES).forEach(([id, st]) => {
    const count = state.slaves.inventory[id] || 0;
    if (count > 0) {
      game.ui.createText(x + 10, y, `${st.icon} ${st.name}: ${count} (单价${st.basePrice}金)`, { fontSize: 12, fill: st.color });
      y += 18;
    }
  });
  y += 10;

  game.ui.createText(x, y, '【各城邦奴隶市场】', { fontSize: 13, fill: 0xD4A853, bold: true }); y += 22;
  Object.entries(SLAVE_MARKETS).forEach(([marketId, market]) => {
    game.ui.createPanel(x, y, w - 20, 60, 0x1a0a04);
    game.ui.createText(x + 10, y + 5, market.name, { fontSize: 13, fill: 0xF0E68C, bold: true });

    const pref = SLAVE_PREFERENCES[marketId];
    if (pref) {
      const prefNames = pref.prefer.map(t => SLAVE_TYPES[t]?.name || t).join('、');
      game.ui.createText(x + 10, y + 22, `偏好: ${prefNames}`, { fontSize: 10, fill: 0x27AE60 });
    }

    let bx = x + 10;
    const available = Object.entries(market.supply).filter(([, v]) => v > 0).slice(0, 3);
    available.forEach(([type]) => {
      const st = SLAVE_TYPES[type];
      if (!st) return;
      game.ui.createButton(bx, y + 38, 80, 20, `${st.icon}买1(${st.basePrice}金)`, () => {
        if (state.player.gold >= st.basePrice) {
          state.buySlaves(type, 1, st.basePrice);
          game.ui.showToast(`购买1名${st.name}`);
          _renderCommerce(game);
        } else game.ui.showToast('金币不足！');
      }, { color: 0x8B0000 });
      bx += 85;
    });
    y += 65;
  });

  y += 10;
  game.ui.createText(x, y, '💡 高级奴隶(舞女/侍妾)价格更高，但外交赠礼效果更好', { fontSize: 11, fill: 0x888888 });
}