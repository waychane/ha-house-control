import * as T from 'three';
import { at, box, cyl, mat } from '../vendor/house-control/web/src/three/kit.js';
import { footprint } from '../vendor/house-control/web/src/three/furniture.js';

const ivory = '#f4ead6', oat = '#d3b99a', oak = '#b78960', cocoa = '#614231';
const ink = '#343430', brass = '#c59a5c';
const rad = T.MathUtils.degToRad;
const group = (...parts) => {
  const g = new T.Group();
  if (parts.length) g.add(...parts);
  return g;
};
const surface = c => typeof c === 'string' ? mat(c) : c;
const block = (c,w,h,d,x,y,z,r=0.012) => at(box(w,h,d,surface(c),{ r }),x,y,z);
const round = (c,r,h,x,y,z,b=r) => at(cyl(r,b,h,surface(c),32),x,y,z);
// Soft contact shadows stay under the furniture as the walls move.
let shadowMap;
function shade(w,d,y=0.009) {
  if (!shadowMap) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.filter = 'blur(10px)';
    ctx.fillStyle = '#fff';
    ctx.fillRect(20,20,88,88);
    shadowMap = new T.CanvasTexture(canvas);
  }
  const m = new T.Mesh(new T.PlaneGeometry(w*1.43,d*1.43),
    new T.MeshBasicMaterial({ map:shadowMap, color:0x2b190e, transparent:true, opacity:0.42, depthWrite:false }));
  m.rotation.x = -Math.PI/2;
  return at(m,0,y,0);
}

function pillow(c,w,h,d,x,y,z,angle=0) {
  const p = block(c,w,h,d,x,y,z,Math.min(h,d)*0.46);
  p.rotation.set(0.17,angle,-angle*0.46);
  return p;
}

function seating({width:w=2.35,color=ivory},chair=false) {
  const d=chair ? 0.81 : 0.95;
  const g=group(block(cocoa,w-0.2,0.12,d-0.23,0,0,0,0.04),
    block(color,w,0.26,d,0,0.08,0,0.12),
    block(color,w,0.58,0.28,0,0.19,-d/2+0.13,0.136));
  for(const s of [-1,1]) {
    g.add(block(color,0.235,0.45,d,s*(w/2-0.117),0.18,0,0.115));
  }
  const n=chair ? 1 : 2, part=(w-0.39)/n;
  for(let i=0;i<n;i++) {
    const x=(i-(n-1)/2)*part;
    g.add(block(color,part-0.008,0.22,d-0.25,x,0.245,0.116,0.104));
    const p=block(color,part,0.43,0.245,x,0.392,-d/2+0.276,0.118);
    p.rotation.x=-0.19;
    g.add(p);
  }
  return g;
}

const pieces = {
  sofa: seating,
  armchair: ({color='#cabaa4'})=>seating({width:0.94,color},true),
  bed({width:w=1.6,color='#c4b098'}) {
    const g = group(
      block(cocoa,w,0.16,2.05,0,0,0),
      block(oak,w+0.14,0.17,2.17,0,0.12,0,0.05),
      block(oat,w+0.15,0.93,0.145,0,0,-1.04,0.068),
      block(ivory,w,0.25,2,0,0.25,0.029,0.108),
      block('#f3e5cc',w+0.08,0.27,1.49,0,0.35,0.307,0.13),
      block('#fff7ec',w+0.07,0.132,0.28,0,0.547,-0.299,0.065),
      block(color,w+0.12,0.085,0.55,0,0.59,0.645,0.04)
    );
    for(const side of [-1,1]) {
      g.add(block(color,0.065,0.32,0.55,side*(w/2+0.033),0.312,0.645,0.031));
      g.add(pillow('#fff9ee',w*0.44,0.22,0.435,side*w*0.236,0.502,-0.702,side*0.05));
    }
    return g;
  },
  nightstand:()=>group(round(cocoa,0.18,0.46,0,0,0),round(oak,0.231,0.04,0,0.46,0)),
  coffeeTable({width=0.86}) {
    return group(round('#987659',width*0.255,0.302,0,0,0,width*0.295),
      round('#ede1cd',width/2,0.057,0,0.302,0));
  },
  rug({size:[w,d]=[2,1.4],color='#d2c4af'}) {
    return group(block(color,w,0.018,d,0,0,0,0.008));
  },
  desk({width:w=1.4}) {
    const g=group(block(oak,w,0.055,0.68,0,0.705,0),block(oak,0.34,0.68,0.58,-w/2+0.22,0.022,-0.014),
      block(ink,0.05,0.708,0.58,w/2-0.09,0,0),block(ink,0.38,0.02,0.24,-0.09,0.76,0.11),
      block('#abaaa5',0.74,0.425,0.048,-0.09,0.846,-0.15),
      block(ink,0.709,0.385,0.01,-0.09,0.87,-0.123),
      round(ink,0.025,0.125,-0.09,0.76,-0.15),round(ink,0.11,0.018,-0.09,0.76,-0.15),
      round(oak,0.25,0.055,-0.05,0.412,0.65),round(ink,0.04,0.42,-0.05,0.015,0.65),
      round(ink,0.212,0.04,-0.05,0.009,0.65),block(oak,0.47,0.37,0.079,-0.05,0.427,0.857,0.038));
    return g;
  },
  sideboard({width:w=1.5}){
    const g=group(block(cocoa,w-0.11,0.14,0.32,0,0,0),block(oak,w,0.641,0.391,0,0.114,0),
      block(ivory,w+0.02,0.04,0.417,0,0.755,0));
    for(let i=0;i<4;i++)g.add(block('#bea080',w/4-0.012,0.584,0.04,w*((i+0.5)/4-0.5),0.15,0.205));
    return g;
  },
  bookshelf({width:w=1}){
    // The light strip sits directly above the upper shelf.
    const g=group(block(oak,w,1.89,0.036,0,0,-0.127),
      block('#c3a581',w,0.715,0.305,0,0.06,0),
      block(cocoa,w-0.08,0.06,0.25,0,0,0));
    for(const x of [-1,1])g.add(block(oak,0.035,1.157,0.305,x*(w-0.035)/2,0.775,0));
    for(const y of [0.775,1.326,1.895])g.add(block(oak,w,0.038,0.305,0,y,0));
    return g;
  },
  kitchen({width:w=2.5,upper=false}){
    const g=group(block(cocoa,w-0.1,0.12,0.51,0,0,0),
      block('#b28a63',w,0.74,0.61,0,0.1,0),
      block('#f1e9d9',w+0.036,0.062,0.656,0,0.84,0),
      block(ink,0.506,0.018,0.42,-w*0.28,0.904,0),
      block('#d1c9bb',0.48,0.02,0.35,w*0.235,0.902,0),
      block('#827e75',0.408,0.016,0.29,w*0.235,0.92,0),
      round(ink,0.018,0.25,w*0.235,0.902,-0.208),
      block(ink,0.038,0.038,0.21,w*0.235,1.142,-0.128));
    for(const s of [-1,1])g.add(round('#5e5a54',0.09,0.005,-w*0.28+0.113*s,0.922,0));
    for(let i=0;i<5;i++)g.add(block('#bda489',w/5-0.015,0.705,0.027,w*((i+0.5)/5-0.5),0.11,0.31));
    if(upper)g.add(block(ivory,w,0.745,0.32,0,1.46,-0.117));
    return g;
  },
  shower(){
    const glass = mat('#c0e2db',{opacity:0.22,rough:0.1});
    return group(block('#d4cec0',0.84,0.05,1.1,0,0,0),
      block(glass,0.015,1.94,1.1,-0.408,0.05,0),block(glass,0.82,1.94,0.015,0,0.05,0.54),
      block(ink,0.022,0.022,1.1,-0.41,1.98,0),block(ink,0.82,0.022,0.022,0,1.98,0.54),
      round(ink,0.014,1.99,-0.409,0,0.54),round(brass,0.016,1.24,0,0.83,-0.43),
      block(brass,0.04,0.035,0.382,0,2.06,-0.252),round(brass,0.15,0.034,0,2.04,-0.06));
  },
  vanity({width:w=1.14, wallMirror=true}){
    const mirror = round('#aac1c1',0.397,0.024,0,1.633,-0.242);
    mirror.rotation.x=Math.PI/2;
    const rim = round(brass,0.425,0.026,0,1.633,-0.268);
    rim.rotation.x=Math.PI/2;
    return group(block(oak,w,0.454,0.485,0,0.359,0),
      block(ivory,w+0.04,0.05,0.525,0,0.817,0), round('#fff9f1',0.192,0.099,0,0.868,0.042,0.134),
      round('#d1c8b9',0.157,0.01,0,0.965,0.042),round(brass,0.018,0.252,0,0.86,-0.182),...(wallMirror ? [rim,mirror] : []));
  },
};

function curtains(width) {
  const g=group(block('#795e4b',width+0.54,0.033,0.044,0,2.492,0));
  for(const side of [-1,1]) {
    for(let i=0;i<6;i++)g.add(round(i%2 ? '#eee1c8':'#dbccb5',0.045,2.39,
      (width/2+0.18-i*0.063)*side,0.10,i%2*0.034,0.054));
  }
  return g;
}

function studioTrim(house) {
  const north=house.decor.find(side=>side.nx===0 && side.nz===-1).parent;
  const south=house.decor.find(side=>side.nx===0 && side.nz===1).parent;
  const mirror=round('#b9cfcc',0.41,0.018,6.95,1.646,0.145);
  const rim=round(brass,0.439,0.021,6.95,1.646,0.119);
  mirror.rotation.x=rim.rotation.x=Math.PI/2;
  north.add(mirror,rim);
  for(let i=0;i<4;i++)south.add(block('#ddc7a7',0.607,0.724,0.324,3.80+i*0.622,1.51,4.519));
  const west=house.decor.find(side=>side.nx===-1 && side.nz===0).parent;
  north.add(at(curtains(1.6),3.4,0,0.178));
  const drape=at(curtains(1.88),0.184,0,2.4);
  drape.rotation.y=Math.PI/2;
  west.add(drape);
  // Flush oak panels follow the wall when the camera turns.
  for (const x of [4.76,5.63]) north.add(block('#c8aa85',0.862,2.68,0.044,x,0,0.126,0.004));
}

function furnish(items,fallback) {
  const root=group();
  for(const item of items) {
    if(!Array.isArray(item.pos))continue;
    const custom = Object.hasOwn(pieces,item.type) && pieces[item.type];
    const [x,z] = item.pos;
    const prop=custom ? custom(item) : fallback([{...item,pos:[0,0],rot:0,y:0}]);
    const flat = item.type==='rug';
    prop.traverse(child=>{
      if(!child.isMesh)return;
      child.castShadow=!flat&&!child.material.transparent;
      child.receiveShadow=true;
    });
    const [w,d]=footprint(item);
    const base=at(group(prop),x,item.y??0,z);
    if(!flat)base.add(shade(w,d,0.025));
    base.rotation.y=rad(item.rot??0);
    root.add(base);
  }
  return root;
}

export function interior(builtin) {
  return {
    furnish,
    finish(house) {
      house.group.traverse(obj=>{
        if(!obj.isMesh)return;
        if(Array.isArray(obj.material)) {
          const materials=obj.material.slice();
          materials[2]=mat('#fff5df');
          obj.material=materials;
        } else if(obj.material.color.getHexString()==='141927'){
          obj.material=mat('#b2a495');
        } else if(obj.material.color.getHexString()==='9cc0ff'){
          obj.material=mat('#bedadc',{emissive:'#d9e5e5',emissiveIntensity:0.83,opacity:0.79});
        }
      });
      if(builtin)studioTrim(house);
    },
    lighting({ sky,moon,bloom }) {
      sky.color.set('#fffaf4');
      sky.groundColor.set('#d7bca7');
      sky.intensity=0.91;
      moon.color.set('#e1eaff');
      moon.intensity=1.1;
      bloom.strength=0.197;
    },
    fixture(unit) {
      if(unit.cfg.type!=='pendant'||unit.cfg.festive||unit.cfg.outlet)return;
      // A ribbed rice-paper lantern, driven by the same bulb and pick target.
      const globe=unit.model.children.find(m=>unit.glow.includes(m.material));
      if(!globe)return;
      globe.scale.set(1.66,1.12,1.66);
      for(let i=-4;i<=4;i++) {
        const ring=new T.Mesh(new T.TorusGeometry(0.282*Math.sqrt(1-(i/5)**2),0.003,5,36),mat('#bb946b'));
        ring.rotation.x=Math.PI/2;
        unit.model.add(at(ring,0,i*0.038,0));
      }
    },
  };
}
