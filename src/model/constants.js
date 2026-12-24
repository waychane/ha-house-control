/**
 * Canonical constants, security limits, visual themes, materials, and parametric furniture catalog
 * for House Control AI-driven 3D floor plan modeling (schemaVersion 1.0).
 */

export const SCHEMA_VERSION = '1.0';

export const SECURITY_LIMITS = {
  maxFileBytes: 2 * 1024 * 1024, // 2 MiB
  maxFloors: 10,
  maxRooms: 200,
  maxWalls: 1200,
  maxOpenings: 500,
  maxFurniture: 1000,
  maxDeviceAnchors: 1000,
  maxPolygonVertices: 128,
  maxCoordinateAbs: 500, // meters
  minWallHeight: 1.5,
  maxWallHeight: 10.0,
  minWallThickness: 0.04,
  maxWallThickness: 1.2,
};

export const THEMES = ['natural', 'architectural', 'night'];

export const ROOM_TYPES = [
  'living_room',
  'dining_room',
  'kitchen',
  'open_kitchen',
  'bedroom',
  'master_bedroom',
  'kids_room',
  'study',
  'bathroom',
  'balcony',
  'hallway',
  'entryway',
  'storage',
  'laundry',
  'utility',
  'cloakroom',
  'other',
];

export const WALL_KINDS = [
  'exterior',
  'interior',
  'load_bearing',
  'partition',
  'railing',
  'open',
];

export const OPENING_KINDS = ['door', 'window', 'opening'];

export const DOOR_SUBTYPES = [
  'single',
  'double',
  'sliding',
  'balcony_sliding',
  'pocket',
  'french',
];

export const WINDOW_SUBTYPES = [
  'standard',
  'floor_to_ceiling',
  'bay',
  'casement',
  'fixed',
];

export const OPENING_SUBTYPES = ['archway', 'open_passage', 'pass_through'];

export const FLOOR_MATERIALS = {
  light_oak: { id: 'light_oak', name: 'Light Oak', zh: '浅橡木', category: 'floor', color: '#cfb28e', roughness: 0.78, pattern: 'planks' },
  oak: { id: 'oak', name: 'Natural Oak', zh: '自然橡木', category: 'floor', color: '#c49f76', roughness: 0.76, pattern: 'planks' },
  walnut: { id: 'walnut', name: 'Walnut', zh: '胡桃木', category: 'floor', color: '#8f6b53', roughness: 0.75, pattern: 'planks' },
  pale_ash: { id: 'pale_ash', name: 'Pale Ash', zh: '浅白蜡木', category: 'floor', color: '#ddd2c1', roughness: 0.8, pattern: 'planks' },
  tile: { id: 'tile', name: 'Matte Tile', zh: '哑光瓷砖', category: 'floor', color: '#d8d5ce', roughness: 0.62, pattern: 'tiles' },
  terrazzo: { id: 'terrazzo', name: 'Terrazzo', zh: '水磨石', category: 'floor', color: '#dbd6cd', roughness: 0.68, pattern: 'tiles' },
  stone: { id: 'stone', name: 'Warm Stone', zh: '暖灰石材', category: 'floor', color: '#b5b1a8', roughness: 0.72, pattern: 'tiles' },
  marble: { id: 'marble', name: 'Soft Marble', zh: '浅色大理石', category: 'floor', color: '#e9e6e0', roughness: 0.45, pattern: 'tiles' },
  concrete: { id: 'concrete', name: 'Microcement', zh: '微水泥', category: 'floor', color: '#c7c3bc', roughness: 0.85, pattern: 'solid' },
  carpet: { id: 'carpet', name: 'Warm Wool', zh: '浅色地毯', category: 'floor', color: '#d8d0c4', roughness: 0.95, pattern: 'solid' },
  decking: { id: 'decking', name: 'Balcony Wood', zh: '阳台防腐木', category: 'floor', color: '#b69574', roughness: 0.82, pattern: 'planks' },
};

export const WALL_MATERIALS = {
  warm_white: { id: 'warm_white', name: 'Warm White', zh: '暖白墙漆', category: 'wall', color: '#f2ede4', roughness: 0.94 },
  pure_white: { id: 'pure_white', name: 'Pure White', zh: '建筑纯白', category: 'wall', color: '#f6f5f2', roughness: 0.94 },
  soft_greige: { id: 'soft_greige', name: 'Soft Greige', zh: '浅暖灰', category: 'wall', color: '#e3ddd3', roughness: 0.94 },
  warm_plaster: { id: 'warm_plaster', name: 'Warm Plaster', zh: '艺术灰泥', category: 'wall', color: '#e8e0d4', roughness: 0.92 },
  ceramic_tile: { id: 'ceramic_tile', name: 'Wall Tile', zh: '卫生间墙砖', category: 'wall', color: '#ebe8e2', roughness: 0.65 },
  oak_slat: { id: 'oak_slat', name: 'Oak Slat Panel', zh: '橡木格栅', category: 'wall', color: '#c8ab88', roughness: 0.78 },
  charcoal: { id: 'charcoal', name: 'Warm Charcoal', zh: '深炭灰墙', category: 'wall', color: '#3b3d42', capColor: '#52555c', roughness: 0.90 },
  matte_black: { id: 'matte_black', name: 'Matte Black', zh: '哑光黑墙', category: 'wall', color: '#27292e', capColor: '#3d4047', roughness: 0.88 },
};

/**
 * Parametric furniture catalog.
 * Dimensions are in meters: { width (local X), depth (local Z), height (Y) }.
 * Local orientation: rotation = 0 means furniture front faces +Z (South).
 */
export const FURNITURE_CATALOG = {
  // Living Room
  sofa: {
    type: 'sofa', category: 'living_room', name: 'Sofa', zh: '沙发',
    dimensions: { width: 2.3, depth: 0.95, height: 0.82 },
    subtypes: ['standard', 'l_shaped', 'sectional', 'loveseat'],
    defaultColor: '#f0e7d8', mount: 'floor',
  },
  armchair: {
    type: 'armchair', category: 'living_room', name: 'Armchair', zh: '单人沙发',
    dimensions: { width: 0.92, depth: 0.88, height: 0.80 },
    subtypes: ['standard', 'lounge'],
    defaultColor: '#d8cbb8', mount: 'floor',
  },
  coffee_table: {
    type: 'coffee_table', category: 'living_room', name: 'Coffee Table', zh: '茶几',
    dimensions: { width: 1.15, depth: 0.65, height: 0.38 },
    subtypes: ['rectangular', 'round', 'oval'],
    defaultColor: '#c9a985', mount: 'floor',
  },
  tv: {
    type: 'tv', category: 'living_room', name: 'TV', zh: '电视',
    dimensions: { width: 1.45, depth: 0.08, height: 0.84 },
    subtypes: ['wall_mounted', 'stand'],
    defaultColor: '#2a2c30', mount: 'wall_or_surface', defaultElevation: 0.55,
  },
  tv_stand: {
    type: 'tv_stand', category: 'living_room', name: 'TV Stand', zh: '电视柜',
    dimensions: { width: 2.0, depth: 0.44, height: 0.48 },
    subtypes: ['standard', 'floating'],
    defaultColor: '#c4a27d', mount: 'floor',
  },
  sideboard: {
    type: 'sideboard', category: 'living_room', name: 'Sideboard', zh: '边柜',
    dimensions: { width: 1.5, depth: 0.42, height: 0.78 },
    subtypes: ['standard', 'console'],
    defaultColor: '#c4a27d', mount: 'floor',
  },
  rug: {
    type: 'rug', category: 'living_room', name: 'Rug', zh: '地毯',
    dimensions: { width: 2.4, depth: 1.7, height: 0.018 },
    subtypes: ['rectangular', 'round'],
    defaultColor: '#dfd6c8', mount: 'floor', flat: true,
  },
  floor_lamp: {
    type: 'floor_lamp', category: 'living_room', name: 'Floor Lamp', zh: '落地灯',
    dimensions: { width: 0.38, depth: 0.38, height: 1.62 },
    subtypes: ['standard', 'arc'],
    defaultColor: '#f5efe4', mount: 'floor',
  },
  bookshelf: {
    type: 'bookshelf', category: 'living_room', name: 'Bookshelf', zh: '书架',
    dimensions: { width: 1.0, depth: 0.34, height: 1.9 },
    subtypes: ['standard', 'low'],
    defaultColor: '#c29f78', mount: 'floor',
  },

  // Bedroom
  double_bed: {
    type: 'double_bed', category: 'bedroom', name: 'Double Bed', zh: '双人床',
    dimensions: { width: 1.8, depth: 2.12, height: 1.02 },
    subtypes: ['queen', 'king', 'platform'],
    defaultColor: '#d7cab9', mount: 'floor',
  },
  single_bed: {
    type: 'single_bed', category: 'bedroom', name: 'Single Bed', zh: '单人床',
    dimensions: { width: 1.2, depth: 2.05, height: 0.96 },
    subtypes: ['standard', 'kids'],
    defaultColor: '#d5cbbd', mount: 'floor',
  },
  nightstand: {
    type: 'nightstand', category: 'bedroom', name: 'Nightstand', zh: '床头柜',
    dimensions: { width: 0.48, depth: 0.42, height: 0.50 },
    subtypes: ['standard', 'round'],
    defaultColor: '#c3a27d', mount: 'floor',
  },
  wardrobe: {
    type: 'wardrobe', category: 'bedroom', name: 'Wardrobe', zh: '衣柜',
    dimensions: { width: 1.8, depth: 0.60, height: 2.25 },
    subtypes: ['hinged', 'sliding', 'walk_in'],
    defaultColor: '#eee9e0', mount: 'floor',
  },
  desk: {
    type: 'desk', category: 'bedroom', name: 'Desk', zh: '书桌',
    dimensions: { width: 1.4, depth: 0.68, height: 0.75 },
    subtypes: ['standard', 'l_shaped', 'vanity_desk'],
    defaultColor: '#c7a682', mount: 'floor',
  },
  chair: {
    type: 'chair', category: 'bedroom', name: 'Chair', zh: '椅子',
    dimensions: { width: 0.50, depth: 0.52, height: 0.84 },
    subtypes: ['desk', 'accent', 'stool'],
    defaultColor: '#b79776', mount: 'floor',
  },
  dresser: {
    type: 'dresser', category: 'bedroom', name: 'Dresser', zh: '斗柜',
    dimensions: { width: 1.2, depth: 0.46, height: 0.82 },
    subtypes: ['standard'],
    defaultColor: '#ede8df', mount: 'floor',
  },

  // Dining & Kitchen
  dining_table: {
    type: 'dining_table', category: 'dining_kitchen', name: 'Dining Table', zh: '餐桌',
    dimensions: { width: 1.6, depth: 0.90, height: 0.75 },
    subtypes: ['rectangular', 'round'],
    defaultColor: '#c39f78', mount: 'floor',
  },
  dining_chair: {
    type: 'dining_chair', category: 'dining_kitchen', name: 'Dining Chair', zh: '餐椅',
    dimensions: { width: 0.46, depth: 0.48, height: 0.82 },
    subtypes: ['standard'],
    defaultColor: '#b59472', mount: 'floor',
  },
  dining_set: {
    type: 'dining_set', category: 'dining_kitchen', name: 'Dining Set', zh: '餐桌椅组合',
    dimensions: { width: 1.6, depth: 1.7, height: 0.82 },
    subtypes: ['4_seat', '6_seat', 'round_4'],
    defaultColor: '#c39f78', mount: 'floor',
  },
  kitchen_cabinet: {
    type: 'kitchen_cabinet', category: 'dining_kitchen', name: 'Kitchen Cabinet', zh: '橱柜',
    dimensions: { width: 2.2, depth: 0.62, height: 0.88 },
    subtypes: ['base', 'with_upper', 'tall', 'island'],
    defaultColor: '#eae5dc', mount: 'floor',
  },
  fridge: {
    type: 'fridge', category: 'dining_kitchen', name: 'Refrigerator', zh: '冰箱',
    dimensions: { width: 0.72, depth: 0.70, height: 1.92 },
    subtypes: ['standard', 'double_door', 'built_in'],
    defaultColor: '#d9d8d4', mount: 'floor',
  },
  dishwasher: {
    type: 'dishwasher', category: 'dining_kitchen', name: 'Dishwasher', zh: '洗碗机',
    dimensions: { width: 0.60, depth: 0.60, height: 0.85 },
    subtypes: ['built_in', 'freestanding'],
    defaultColor: '#dedcd6', mount: 'floor',
  },
  stove: {
    type: 'stove', category: 'dining_kitchen', name: 'Stove / Cooktop', zh: '灶台',
    dimensions: { width: 0.75, depth: 0.58, height: 0.88 },
    subtypes: ['cooktop_unit', 'range', 'induction'],
    defaultColor: '#2d2f33', mount: 'floor',
  },
  sink: {
    type: 'sink', category: 'dining_kitchen', name: 'Kitchen Sink', zh: '水槽',
    dimensions: { width: 0.80, depth: 0.60, height: 0.88 },
    subtypes: ['single', 'double'],
    defaultColor: '#e6e3dc', mount: 'floor',
  },

  // Bathroom
  toilet: {
    type: 'toilet', category: 'bathroom', name: 'Toilet', zh: '马桶',
    dimensions: { width: 0.40, depth: 0.66, height: 0.78 },
    subtypes: ['standard', 'wall_hung', 'smart'],
    defaultColor: '#f5f3ef', mount: 'floor',
  },
  vanity: {
    type: 'vanity', category: 'bathroom', name: 'Bathroom Vanity', zh: '洗手台',
    dimensions: { width: 1.0, depth: 0.50, height: 0.85 },
    subtypes: ['single', 'double'],
    defaultColor: '#c4a27d', mount: 'floor',
  },
  shower: {
    type: 'shower', category: 'bathroom', name: 'Shower Enclosure', zh: '淋浴房',
    dimensions: { width: 0.95, depth: 0.95, height: 2.05 },
    subtypes: ['corner', 'walk_in', 'alcove'],
    defaultColor: '#d8e3e1', mount: 'floor',
  },
  bathtub: {
    type: 'bathtub', category: 'bathroom', name: 'Bathtub', zh: '浴缸',
    dimensions: { width: 1.68, depth: 0.78, height: 0.58 },
    subtypes: ['freestanding', 'built_in'],
    defaultColor: '#f6f4f0', mount: 'floor',
  },

  // Other / Utility / Appliances
  washing_machine: {
    type: 'washing_machine', category: 'other', name: 'Washing Machine', zh: '洗衣机',
    dimensions: { width: 0.60, depth: 0.60, height: 0.85 },
    subtypes: ['front_load', 'stacked'],
    defaultColor: '#f1efea', mount: 'floor',
  },
  dryer: {
    type: 'dryer', category: 'other', name: 'Dryer', zh: '烘干机',
    dimensions: { width: 0.60, depth: 0.60, height: 0.85 },
    subtypes: ['front_load'],
    defaultColor: '#eceae4', mount: 'floor',
  },
  air_conditioner: {
    type: 'air_conditioner', category: 'other', name: 'Air Conditioner', zh: '空调',
    dimensions: { width: 0.92, depth: 0.24, height: 0.30 },
    subtypes: ['wall_split', 'floor_standing', 'ceiling_cassette'],
    defaultColor: '#f4f2ee', mount: 'wall', defaultElevation: 2.15,
  },
  robot_vacuum: {
    type: 'robot_vacuum', category: 'other', name: 'Robot Vacuum', zh: '扫地机器人',
    dimensions: { width: 0.40, depth: 0.44, height: 0.46 },
    subtypes: ['dock', 'compact'],
    defaultColor: '#eeece7', mount: 'floor',
  },
  curtain: {
    type: 'curtain', category: 'other', name: 'Curtain', zh: '窗帘',
    dimensions: { width: 2.0, depth: 0.14, height: 2.45 },
    subtypes: ['drapes', 'sheer', 'blinds'],
    defaultColor: '#ebe3d5', mount: 'wall',
  },
  storage_cabinet: {
    type: 'storage_cabinet', category: 'other', name: 'Storage Cabinet', zh: '储物柜',
    dimensions: { width: 1.0, depth: 0.45, height: 2.1 },
    subtypes: ['tall', 'shoe_cabinet', 'utility'],
    defaultColor: '#ece7de', mount: 'floor',
  },
  stairs: {
    type: 'stairs', category: 'other', name: 'Stairs', zh: '楼梯',
    dimensions: { width: 1.0, depth: 2.8, height: 2.8 },
    subtypes: ['straight', 'l_shaped'],
    defaultColor: '#d6cfc4', mount: 'floor',
  },
};

/** Legacy furniture type aliases for backward compatibility with ha-house-control v1. */
export const FURNITURE_ALIASES = {
  bed: 'double_bed',
  coffeeTable: 'coffee_table',
  diningSet: 'dining_set',
  kitchen: 'kitchen_cabinet',
  island: 'kitchen_cabinet',
  tvStand: 'tv_stand',
  tv_cabinet: 'tv_stand',
  floorLamp: 'floor_lamp',
  diningTable: 'dining_table',
  diningChair: 'dining_chair',
  washingMachine: 'washing_machine',
  airConditioner: 'air_conditioner',
  robotVacuum: 'robot_vacuum',
  storageCabinet: 'storage_cabinet',
  refrigerator: 'fridge',
};

export const DECORATIVE_TYPES = new Set(['plant', 'vase', 'decor', 'book', 'artwork']);

export const DEVICE_ANCHOR_KINDS = [
  'light',
  'switch',
  'climate',
  'cover',
  'sensor',
  'binary_sensor',
  'media_player',
  'vacuum',
  'camera',
  'fan',
];

export const LIGHT_ANCHOR_SUBTYPES = ['ceiling', 'pendant', 'spots', 'floor', 'table', 'strip'];

export function resolveFurnitureType(type) {
  if (!type || typeof type !== 'string') return null;
  if (Object.hasOwn(FURNITURE_CATALOG, type)) return type;
  if (Object.hasOwn(FURNITURE_ALIASES, type)) return FURNITURE_ALIASES[type];
  return null;
}

export function getFurnitureSpec(type) {
  const canonical = resolveFurnitureType(type);
  return canonical ? FURNITURE_CATALOG[canonical] : null;
}
