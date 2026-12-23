/**
 * Bilingual (Chinese + English) Home Assistant Floor / Area / Entity matching engine (Section 11).
 *
 * Security invariant:
 *  - Matching ONLY produces human-reviewable suggestions.
 *  - AI-generated floor plans NEVER automatically acquire live HA control permissions.
 *  - Actual entity bindings are stored separately from floor plan documents.
 */

import { normalizeFloorPlan } from '../model/normalization.js';
import { polygonCentroid, roundM } from '../model/geometry.js';

/** Canonical bilingual synonym groups for residential rooms. */
export const ROOM_SYNONYMS = {
  living_room: ['living room', 'living', 'lounge', 'sitting room', 'family room', '客厅', '起居室', '大厅', '会客厅', '厅'],
  dining_room: ['dining room', 'dining', '餐厅', '饭厅', '餐区'],
  kitchen: ['kitchen', '厨房', '中厨', '西厨', '料理间'],
  open_kitchen: ['open kitchen', 'kitchenette', '开放式厨房', '餐厨'],
  master_bedroom: ['master bedroom', 'main bedroom', 'primary bedroom', '主卧', '主人房', '主卧室', '大卧'],
  bedroom: ['bedroom', 'guest bedroom', 'second bedroom', 'guest room', '卧室', '次卧', '客卧', '睡房', '房间'],
  kids_room: ['kids room', 'children room', 'nursery', 'baby room', '儿童房', '小孩房', '婴儿房'],
  study: ['study', 'office', 'home office', 'den', 'workspace', '书房', '工作室', '办公室', '办公间'],
  bathroom: ['bathroom', 'bath', 'restroom', 'washroom', 'toilet', 'wc', 'ensuite', 'master bath', 'guest bath', '卫生间', '浴室', '洗手间', '主卫', '客卫', '公卫', '厕所'],
  balcony: ['balcony', 'terrace', 'loggia', 'patio', '阳台', '露台', '生活阳台', '观景阳台'],
  hallway: ['hallway', 'corridor', 'hall', 'passage', '走廊', '过道', '门厅'],
  entryway: ['entryway', 'entry', 'foyer', 'mudroom', '玄关', '入户', '门廊'],
  storage: ['storage', 'closet', 'pantry', 'storeroom', '储物间', '储藏室', '杂物间'],
  cloakroom: ['cloakroom', 'walk-in closet', 'dressing room', '衣帽间', '更衣室'],
  laundry: ['laundry', 'utility room', '洗衣房', '家政间', '设备间'],
};

export const FLOOR_SYNONYMS = {
  0: ['ground floor', 'first floor', '1f', 'f1', 'gf', '一层', '一楼', '首层', '地面层'],
  1: ['second floor', 'upper floor', '2f', 'f2', '二层', '二楼'],
  2: ['third floor', '3f', 'f3', '三层', '三楼'],
  '-1': ['basement', 'b1', '地下室', '负一层', '负一楼'],
};

const SUPPORTED_DOMAINS = new Set([
  'light', 'switch', 'climate', 'cover', 'media_player', 'vacuum', 'camera', 'fan', 'sensor', 'binary_sensor',
]);

function normalizeText(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[_\-./]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function synonymGroupOf(text, roomType) {
  const norm = normalizeText(text);
  const groups = new Set();
  if (roomType && Object.hasOwn(ROOM_SYNONYMS, roomType)) groups.add(roomType);
  for (const [key, terms] of Object.entries(ROOM_SYNONYMS)) {
    for (const term of terms) {
      if (norm === term || norm.includes(term) || term.includes(norm)) {
        if (norm.length >= 2) groups.add(key);
      }
    }
  }
  return groups;
}

/**
 * Compute similarity score [0..1] between a floor plan room and a Home Assistant Area.
 */
export function scoreRoomAreaMatch(room, haArea) {
  if (!room || !haArea) return 0;
  if (room.haAreaId && room.haAreaId === haArea.area_id) return 1.0;

  const roomNames = [room.name, room.id, ...(room.aliases || [])].map(normalizeText).filter(Boolean);
  const areaNames = [haArea.name, haArea.area_id, ...(haArea.aliases || [])].map(normalizeText).filter(Boolean);

  // Exact match
  for (const rn of roomNames) {
    for (const an of areaNames) {
      if (rn === an) return 0.98;
    }
  }

  // Substring containment
  for (const rn of roomNames) {
    for (const an of areaNames) {
      if (rn.length >= 2 && an.length >= 2 && (rn.includes(an) || an.includes(rn))) {
        return 0.86;
      }
    }
  }

  // Bilingual synonym group overlap
  const rGroups = new Set();
  for (const rn of roomNames) for (const g of synonymGroupOf(rn, room.type)) rGroups.add(g);
  const aGroups = new Set();
  for (const an of areaNames) for (const g of synonymGroupOf(an, null)) aGroups.add(g);

  // Specific match (e.g. master_bedroom === master_bedroom)
  for (const g of rGroups) {
    if (aGroups.has(g)) {
      // Distinguish 主卫 vs 客卫 / 主卧 vs 次卧 when qualifiers differ
      const rMaster = /主|master|primary/.test(roomNames.join(' '));
      const aMaster = /主|master|primary/.test(areaNames.join(' '));
      const rGuest = /客|次|guest|second/.test(roomNames.join(' '));
      const aGuest = /客|次|guest|second/.test(areaNames.join(' '));
      if ((rMaster && aGuest) || (rGuest && aMaster)) return 0.45;
      return 0.82;
    }
  }

  // Soft family match (e.g. master_bedroom ~ bedroom, open_kitchen ~ kitchen)
  if ((rGroups.has('master_bedroom') && aGroups.has('bedroom')) ||
      (rGroups.has('bedroom') && aGroups.has('master_bedroom')) ||
      (rGroups.has('open_kitchen') && aGroups.has('kitchen')) ||
      (rGroups.has('kitchen') && aGroups.has('open_kitchen'))) {
    return 0.65;
  }

  return 0;
}

/**
 * Default spatial placement inside a room when an entity does not yet have a modeled DeviceAnchor.
 */
export function defaultPositionForEntity(room, domain, floorHeight = 2.8) {
  const centroid = room.centroid || polygonCentroid(room.polygon);
  const b = room.bounds;
  switch (domain) {
    case 'light':
      return { position: centroid, elevation: roundM(Math.max(2.0, floorHeight - 0.15)), subtype: 'ceiling' };
    case 'climate':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.12)], elevation: roundM(Math.min(2.3, floorHeight - 0.35)), subtype: 'wall_split' };
    case 'cover':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.08)], elevation: roundM(Math.min(2.35, floorHeight - 0.25)), subtype: 'curtain' };
    case 'vacuum':
      return { position: [roundM(b.minX + 0.35), roundM(b.maxZ - 0.35)], elevation: 0, subtype: 'dock' };
    case 'media_player':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.35)], elevation: 0.9, subtype: 'tv' };
    default:
      return { position: centroid, elevation: 1.2, subtype: 'standard' };
  }
}

/**
 * Match floor plan rooms and anchors against Home Assistant floors, areas, and entities.
 * Returns structured suggestions requiring explicit user confirmation before binding.
 */
export function suggestEntityBindings(plan, haContext = {}) {
  const norm = normalizeFloorPlan(plan);
  const haFloors = Array.isArray(haContext.floors) ? haContext.floors : [];
  const haAreas = Array.isArray(haContext.areas) ? haContext.areas : [];
  const haEntities = Array.isArray(haContext.entities) ? haContext.entities : [];

  // Match floors
  const floorMatches = norm.floors.map((floor) => {
    let best = null;
    let bestScore = 0;
    const fNorm = normalizeText(floor.name);
    for (const hf of haFloors) {
      let score = 0;
      if (floor.haFloorId && floor.haFloorId === hf.floor_id) score = 1.0;
      else if (normalizeText(hf.name) === fNorm || normalizeText(hf.floor_id) === normalizeText(floor.id)) score = 0.95;
      else if (hf.level != null && hf.level === floor.levelIndex) score = 0.8;
      else {
        const syns = FLOOR_SYNONYMS[floor.levelIndex] || [];
        if (syns.some((s) => normalizeText(hf.name).includes(s))) score = 0.78;
      }
      if (score > bestScore) {
        bestScore = score;
        best = hf;
      }
    }
    return {
      floorId: floor.id,
      floorName: floor.name,
      suggestedHaFloorId: bestScore >= 0.6 ? best.floor_id : null,
      suggestedHaFloorName: bestScore >= 0.6 ? best.name : null,
      confidence: roundM(bestScore, 2),
    };
  });

  // Match rooms to HA areas
  const roomMatches = [];
  const roomToArea = new Map();

  for (const floor of norm.floors) {
    for (const room of floor.rooms) {
      const scored = haAreas
        .map((area) => ({ area, score: scoreRoomAreaMatch(room, area) }))
        .filter((x) => x.score >= 0.45)
        .sort((a, b) => b.score - a.score);
      const top = scored[0] || null;
      if (top && top.score >= 0.6) roomToArea.set(room.id, top.area);
      roomMatches.push({
        floorId: floor.id,
        roomId: room.id,
        roomName: room.name,
        suggestedHaAreaId: top && top.score >= 0.6 ? top.area.area_id : null,
        suggestedHaAreaName: top && top.score >= 0.6 ? top.area.name : null,
        confidence: top ? roundM(top.score, 2) : 0,
        alternatives: scored.slice(1, 4).map((x) => ({
          areaId: x.area.area_id,
          areaName: x.area.name,
          confidence: roundM(x.score, 2),
        })),
      });
    }
  }

  // Suggest entity-to-anchor bindings
  const entitySuggestions = [];
  const entitiesByArea = new Map();
  for (const e of haEntities) {
    const domain = e.domain || String(e.entity_id || '').split('.')[0];
    if (!SUPPORTED_DOMAINS.has(domain)) continue;
    const areaId = e.area_id || '__unassigned__';
    if (!entitiesByArea.has(areaId)) entitiesByArea.set(areaId, []);
    entitiesByArea.get(areaId).push({ ...e, domain });
  }

  for (const floor of norm.floors) {
    for (const room of floor.rooms) {
      const matchedArea = roomToArea.get(room.id);
      if (!matchedArea) continue;
      const areaEntities = entitiesByArea.get(matchedArea.area_id) || [];
      const roomAnchors = (floor.deviceAnchors || []).filter((a) => a.roomId === room.id);
      const usedAnchors = new Set();

      for (const ent of areaEntities) {
        // Try matching an existing anchor in this room of compatible kind
        const compatibleKind = (anchor) =>
          anchor.kind === ent.domain ||
          (anchor.kind === 'light' && ent.domain === 'switch' && /light|lamp|灯/.test(normalizeText(ent.name || ent.entity_id)));

        let bestAnchor = null;
        let bestAnchorScore = 0;
        for (const a of roomAnchors) {
          if (usedAnchors.has(a.id) || !compatibleKind(a)) continue;
          let s = 0.65;
          if (a.suggestedHaEntityId === ent.entity_id) s = 0.99;
          else if (normalizeText(ent.name || '').includes(normalizeText(a.name || ''))) s = 0.88;
          if (s > bestAnchorScore) {
            bestAnchorScore = s;
            bestAnchor = a;
          }
        }

        if (bestAnchor) {
          usedAnchors.add(bestAnchor.id);
          entitySuggestions.push({
            anchorId: bestAnchor.id,
            anchorName: bestAnchor.name,
            roomId: room.id,
            haAreaId: matchedArea.area_id,
            entityId: ent.entity_id,
            entityName: ent.name || ent.entity_id,
            domain: ent.domain,
            confidence: roundM(bestAnchorScore, 2),
            requiresConfirmation: true,
            status: 'matched_existing_anchor',
          });
        } else {
          const defPos = defaultPositionForEntity(room, ent.domain, floor.height);
          entitySuggestions.push({
            anchorId: null,
            suggestedNewAnchorId: `${room.id}.${ent.domain}_${ent.entity_id.split('.')[1]}`,
            roomId: room.id,
            haAreaId: matchedArea.area_id,
            entityId: ent.entity_id,
            entityName: ent.name || ent.entity_id,
            domain: ent.domain,
            suggestedPosition: defPos.position,
            suggestedElevation: defPos.elevation,
            suggestedSubtype: defPos.subtype,
            confidence: 0.6,
            requiresConfirmation: true,
            status: 'suggested_default_position',
          });
        }
      }
    }
  }

  return {
    floorMatches,
    roomMatches,
    entitySuggestions,
    note: 'Suggestions only. User confirmation is required before saving active Home Assistant bindings.',
  };
}
