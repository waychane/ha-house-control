/*!
House Control for Home Assistant · https://github.com/waychane/ha-house-control

Based on House Control · https://github.com/0xProbabillity/house-control

MIT License

Copyright (c) 2026 0xProbability
Copyright (c) 2026 waychane (Home Assistant adaptation)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Three.js · https://threejs.org/

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var Kh=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
:root,
:host,
.panel-root {
  --bg: #ece7df;
  --panel: rgba(252, 250, 246, 0.94);
  --surface: #f7f4ee;
  --border: rgba(65, 56, 46, 0.14);
  --text: #27231e;
  --muted: #655d54;
  --accent: #a86f3c;
  --accent-text: #ffffff;
  --danger: #b54d40;
  --ok: #2f6f4c;
  --radius: 16px;
  color-scheme: light;
}

body[data-theme="architectural"],
.panel-root[data-theme="architectural"] {
  --bg: #e9e8e5;
  --panel: rgba(252, 252, 251, 0.96);
  --surface: #f3f2ef;
  --border: rgba(35, 35, 35, 0.14);
  --text: #1c1c1b;
  --muted: #5d5c59;
  --accent: #3f5c78;
  --accent-text: #ffffff;
  color-scheme: light;
}

body[data-theme="night"],
.panel-root[data-theme="night"] {
  --bg: #17181c;
  --panel: rgba(28, 30, 35, 0.94);
  --surface: #25272e;
  --border: rgba(255, 255, 255, 0.13);
  --text: #f3f1ec;
  --muted: #b0ada7;
  --accent: #d9a76c;
  --accent-text: #181614;
  --danger: #e47c6e;
  --ok: #68b88a;
  color-scheme: dark;
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.app {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 332px;
  height: 100dvh;
  overflow: hidden;
}

.viewport {
  position: relative;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

canvas#stage {
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
}

.topbar {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;
  flex-wrap: wrap;
}

.pill-group {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  pointer-events: auto;
}

.brand {
  padding: 4px 8px;
  font-weight: 620;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.brand small {
  font-weight: 500;
  color: var(--muted);
  font-size: 11px;
}

button, select, input {
  font: inherit;
  color: var(--text);
}

select option {
  background: var(--surface);
  color: var(--text);
}

.btn {
  border: 0;
  background: transparent;
  color: var(--text);
  padding: 5px 8px;
  border-radius: 9px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 540;
  transition: background 140ms, color 140ms;
  white-space: nowrap;
}

.btn:hover:not(:disabled) { background: rgba(127, 127, 127, 0.15); }
.btn:disabled { opacity: 0.42; cursor: default; }
.btn.active { background: var(--accent); color: var(--accent-text); }
.btn.primary { background: var(--accent); color: var(--accent-text); }
.btn.danger { color: var(--danger); }

select.ctrl, input.ctrl {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 10px;
  padding: 6px 9px;
  font-size: 12.5px;
  min-width: 0;
}

.room-bar {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.room-chips {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  max-width: 100%;
  padding: 4px;
  border-radius: 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px);
  pointer-events: auto;
  scrollbar-width: none;
}
.room-chips::-webkit-scrollbar { display: none; }

.sidebar {
  border-left: 1px solid var(--border);
  background: var(--panel);
  backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
  gap: 14px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.card h3 {
  margin: 0;
  font-size: 12px;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
}
.field label { color: var(--muted); font-size: 12px; }

.row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }

.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 99px;
}
.badge.ok { background: rgba(62, 122, 87, 0.14); color: var(--ok); }
.badge.err { background: rgba(181, 77, 64, 0.15); color: var(--danger); }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.stat {
  padding: 8px;
  border-radius: 11px;
  border: 1px solid var(--border);
  text-align: center;
}
.stat b { display: block; font-size: 15px; font-weight: 640; }
.stat span { font-size: 11px; color: var(--muted); }

.issue-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 150px;
  overflow-y: auto;
  font-size: 12px;
}
.issue {
  padding: 6px 8px;
  border-radius: 9px;
  border: 1px solid var(--border);
}
.issue.error { border-color: rgba(181, 77, 64, 0.4); }
.issue small { display: block; color: var(--muted); margin-top: 2px; }

.fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  text-align: center;
  background: var(--bg);
}

@media (max-width: 860px) {
  .app {
    grid-template-columns: 1fr;
    grid-template-rows: 58dvh 42dvh;
  }
  .sidebar {
    border-left: 0;
    border-top: 1px solid var(--border);
    padding: 12px;
  }
  .topbar { top: 8px; left: 8px; right: 8px; }
  .room-bar { bottom: 8px; }
}
`;var dt={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},es=["natural","architectural","night"],Ul=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Ol=["exterior","interior","load_bearing","partition","railing","open"],Bl=["door","window","opening"],kl=["single","double","sliding","balcony_sliding","pocket","french"],zl=["standard","floor_to_ceiling","bay","casement","fixed"],Hl=["archway","open_passage","pass_through"],tr={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},Qh={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78}},ed={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},jh={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},td=new Set(["plant","vase","decor","book","artwork"]),Vl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Sn(n){return!n||typeof n!="string"?null:Object.hasOwn(ed,n)?n:Object.hasOwn(jh,n)?jh[n]:null}function Dn(n){let e=Sn(n);return e?ed[e]:null}function fe(n,e=4){let t=10**e;return Math.round(n*t)/t}function Jt(n,e){return Math.hypot(e[0]-n[0],e[1]-n[1])}function Fn(n,e,t=1e-4){return Math.abs(n[0]-e[0])<=t&&Math.abs(n[1]-e[1])<=t}function Gl(n){if(!Array.isArray(n)||n.length<3)return 0;let e=0;for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,o]=n[(t+1)%n.length];e+=i*o-s*r}return e/2}function po(n){return Math.abs(Gl(n))}function mo(n){let e=ts(n);return e.length<3?e:Gl(e)<0?[...e].reverse():e}function ts(n,e=1e-4){if(!Array.isArray(n))return[];let t=[];for(let i of n){if(!Array.isArray(i)||i.length!==2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let r=t[t.length-1];(!r||!Fn(r,i,e))&&t.push([fe(i[0]),fe(i[1])])}for(;t.length>1&&Fn(t[0],t[t.length-1],e);)t.pop();return t}function Un(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(let[s,o]of n)s<e&&(e=s),o<t&&(t=o),s>i&&(i=s),o>r&&(r=o);return{minX:e,minZ:t,maxX:i,maxZ:r,width:i-e,depth:r-t}}function Kn(n){let e=Gl(n)*2;if(Math.abs(e)<1e-8){let r=Un(n);return[(r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2]}let t=0,i=0;for(let r=0;r<n.length;r++){let[s,o]=n[r],[a,l]=n[(r+1)%n.length],c=s*l-a*o;t+=(s+a)*c,i+=(o+l)*c}return[fe(t/(3*e)),fe(i/(3*e))]}function Wp(n,e,t,i,r=1e-6){let s=(f,d,u)=>(d[0]-f[0])*(u[1]-f[1])-(d[1]-f[1])*(u[0]-f[0]),o=(f,d,u)=>u[0]>=Math.min(f[0],d[0])-r&&u[0]<=Math.max(f[0],d[0])+r&&u[1]>=Math.min(f[1],d[1])-r&&u[1]<=Math.max(f[1],d[1])+r,a=s(t,i,n),l=s(t,i,e),c=s(n,e,t),h=s(n,e,i);if((a>r&&l<-r||a<-r&&l>r)&&(c>r&&h<-r||c<-r&&h>r))return!0;if(Math.abs(a)<=r&&Math.abs(l)<=r&&Math.abs(c)<=r&&Math.abs(h)<=r){let f=e[0]-n[0],d=e[1]-n[1],u=f*f+d*d;if(u<r*r)return!1;let m=((t[0]-n[0])*f+(t[1]-n[1])*d)/u,_=((i[0]-n[0])*f+(i[1]-n[1])*d)/u,p=Math.max(0,Math.min(m,_));return Math.min(1,Math.max(m,_))-p>r}return Math.abs(a)<=r&&o(t,i,n)?!Fn(n,t,r)&&!Fn(n,i,r):Math.abs(l)<=r&&o(t,i,e)?!Fn(e,t,r)&&!Fn(e,i,r):Math.abs(c)<=r&&o(n,e,t)?!Fn(t,n,r)&&!Fn(t,e,r):Math.abs(h)<=r&&o(n,e,i)?!Fn(i,n,r)&&!Fn(i,e,r):!1}function nd(n){let e=n.length;if(e<4)return!1;for(let t=0;t<e;t++){let i=n[t],r=n[(t+1)%e];for(let s=t+2;s<e;s++){if(t===0&&s===e-1)continue;let o=n[s],a=n[(s+1)%e];if(Wp(i,r,o,a))return!0}}return!1}function id(n,e,t,i=.001){let r=gn(n,e,t);return r.distance<=i&&r.t>=-1e-4&&r.t<=1+1e-4}function Ft(n,e,t=!0,i=.001){if(!Array.isArray(e)||e.length<3)return!1;let[r,s]=n;if(t){for(let a=0;a<e.length;a++)if(id(n,e[a],e[(a+1)%e.length],i))return!0}let o=!1;for(let a=0,l=e.length-1;a<e.length;l=a++){let[c,h]=e[a],[f,d]=e[l];h>s!=d>s&&r<(f-c)*(s-h)/(d-h+1e-15)+c&&(o=!o)}return o}function rd(n,e,t=.01){let i=Un(n),r=Un(e);if(i.maxX<=r.minX+t||r.maxX<=i.minX+t||i.maxZ<=r.minZ+t||r.maxZ<=i.minZ+t)return!1;for(let a of n)if(Ft(a,e,!1)&&!nr(a,e,t))return!0;for(let a of e)if(Ft(a,n,!1)&&!nr(a,n,t))return!0;for(let a=0;a<n.length;a++){let l=n[a],c=n[(a+1)%n.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Ft(h,e,!1)&&!nr(h,e,t))return!0;for(let f=0;f<e.length;f++){let d=e[f],u=e[(f+1)%e.length];if($p(l,c,d,u,t))return!0}}for(let a=0;a<e.length;a++){let l=e[a],c=e[(a+1)%e.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Ft(h,n,!1)&&!nr(h,n,t))return!0}let s=Kn(n);if(Ft(s,e,!1)&&!nr(s,e,t))return!0;let o=Kn(e);return!!(Ft(o,n,!1)&&!nr(o,n,t))}function nr(n,e,t=.01){for(let i=0;i<e.length;i++)if(id(n,e[i],e[(i+1)%e.length],t))return!0;return!1}function $p(n,e,t,i,r=1e-4){let s=(h,f,d)=>(f[0]-h[0])*(d[1]-h[1])-(f[1]-h[1])*(d[0]-h[0]),o=s(t,i,n),a=s(t,i,e),l=s(n,e,t),c=s(n,e,i);return(o>r&&a<-r||o<-r&&a>r)&&(l>r&&c<-r||l<-r&&c>r)}function gn(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=i*i+r*r;if(s<1e-12)return{point:[e[0],e[1]],t:0,rawT:0,distance:Jt(n,e),along:0,length:0};let o=Math.sqrt(s),a=((n[0]-e[0])*i+(n[1]-e[1])*r)/s,l=Math.max(0,Math.min(1,a)),c=[e[0]+i*l,e[1]+r*l];return{point:c,t:l,rawT:a,distance:Jt(n,c),along:l*o,length:o}}function Wl(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=Math.hypot(t,i);if(r<1e-9)return null;let s=t/r,o=i/r;(s<-1e-7||Math.abs(s)<=1e-7&&o<0)&&(s=-s,o=-o);let a=-o,l=s,c=a*n[0]+l*n[1],h=s*n[0]+o*n[1],f=s*e[0]+o*e[1];return{ux:s,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,f),tMax:Math.max(h,f),angleDeg:Math.round(Math.atan2(o,s)*180/Math.PI*10)/10}}function $l(n,e){return[fe(n.nx*n.d+n.ux*e),fe(n.nz*n.d+n.uz*e)]}function sd(n,e,t,i=0){let r=i*Math.PI/180,s=Math.cos(r),o=Math.sin(r),a=e/2,l=t/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,f])=>[fe(n[0]+h*s+f*o),fe(n[1]-h*o+f*s)])}function od(n,e,t=.08){if(Ft(n,e,!1))return n;let i=Kn(e),r=Jt(n,i);for(let h=0;h<e.length;h++){let f=e[h],d=e[(h+1)%e.length],u=gn(n,f,d);u.distance<r&&(r=u.distance,i=u.point)}let s=Kn(e),o=s[0]-i[0],a=s[1]-i[1],l=Math.hypot(o,a)||1,c=[fe(i[0]+o/l*t),fe(i[1]+a/l*t)];return Ft(c,e,!0)?c:s}function fi(n,e,t=[0,0]){return[fe(t[0]+(n[0]-t[0])*e),fe(t[1]+(n[1]-t[1])*e)]}function Di([n,e,t,i]){return[[fe(n),fe(e)],[fe(n+t),fe(e)],[fe(n+t),fe(e+i)],[fe(n),fe(e+i)]]}function ad(n){return!!(n&&typeof n=="object"&&n.schemaVersion==="1.0"&&Array.isArray(n.floors))}function ld(n){return!!(n&&typeof n=="object"&&!n.schemaVersion&&Array.isArray(n.rooms))}var Xp={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function qp(n="",e=""){let t=`${n} ${e}`.toLowerCase();return/master|主卧|主人房/.test(t)?"master_bedroom":/kid|child|儿童/.test(t)?"kids_room":/bed|卧|sleep/.test(t)?"bedroom":/bath|toilet|wc|卫|浴/.test(t)?"bathroom":/kitchen|厨/.test(t)?"kitchen":/dining|餐/.test(t)?"dining_room":/balcony|terrace|阳/.test(t)?"balcony":/study|office|书房/.test(t)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(t)?"hallway":/living|main|studio|客|起居/.test(t)?"living_room":/storage|closet|储物|衣帽/.test(t)?"storage":/laundry|utility|洗衣/.test(t)?"laundry":"other"}function Yp(n,e={}){if(ad(n))return structuredClone(n);if(!ld(n))throw new Error("Unsupported floor plan format for migration");let t=Number.isFinite(n.wallHeight)?n.wallHeight:2.7,i=Array.isArray(n.levels)&&n.levels.length?n.levels:[{id:"floor_1",name:e.defaultFloorName||"\u4E00\u5C42",wallHeight:t}],r=i[0].id,s=i.map((o,a)=>{let l=Number.isFinite(o.wallHeight)?o.wallHeight:t,c=(n.rooms||[]).filter(m=>(m.level??r)===o.id).map(m=>({id:m.id,name:m.name||m.id,type:qp(m.id,m.name),polygon:Array.isArray(m.polygon)?m.polygon:Di(m.rect),floorMaterial:Xp[m.floor]||m.floor||"light_oak",wallMaterial:"warm_white"})),h=new Set(c.map(m=>m.id)),f=(n.openings||[]).filter(m=>(m.level??r)===o.id).map((m,_)=>{let p=m.type==="window"?"window":m.type==="open"?"opening":"door",g=p==="window"?m.sill??.85:0,S=m.head??2.1;return{id:m.id||`${o.id}_${p}_${_+1}`,kind:p,subtype:p==="door"?"single":p==="window"?"standard":"open_passage",from:m.from,to:m.to,sillHeight:fe(g),height:fe(Math.max(.4,S-g))}}),d=(n.furniture||[]).filter(m=>(m.level??r)===o.id&&m.type!=="plant").map((m,_)=>{let p=Sn(m.type)||m.type,g=Dn(p),S={width:m.width??m.size?.[0]??g?.dimensions.width??.8,depth:m.depth??m.size?.[1]??g?.dimensions.depth??.6,height:m.height??g?.dimensions.height??.75};return{id:m.id||`${o.id}_${p}_${_+1}`,type:p,subtype:m.upper?"with_upper":g?.subtypes?.[0]||"standard",position:m.pos||m.position||[0,0],elevation:m.y??0,rotation:m.rot??0,dimensions:S,...m.color?{color:m.color}:{}}}),u=(n.lights||[]).filter(m=>!m.seasonal&&h.has(m.room)).map(m=>({id:m.id,name:m.name||m.id,kind:"light",subtype:m.type||"ceiling",roomId:m.room,position:m.pos,elevation:m.y??Math.max(1.8,l-.12),rotation:m.rot??0,...m.length?{length:m.length}:{},capabilities:Array.isArray(m.capabilities)?[...m.capabilities]:["brightness"]}));return{id:o.id,name:o.name||o.id,levelIndex:a,height:l,...Number.isFinite(n.interiorWallHeight)?{interiorWallHeight:n.interiorWallHeight}:{},rooms:c,walls:[],openings:f,furniture:d,deviceAnchors:u}});return{schemaVersion:"1.0",id:(n.id||n.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:n.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:e.theme||"natural",camera:{azimuth:n.camera?.azimuth??30,elevation:n.camera?.elevation??48,mode:"isometric"},floors:s,metadata:{source:"migrated_legacy_v1",scaleCalibrated:!0,estimatedDimensions:!1,revision:1}}}function go(n,e={}){if(ad(n))return structuredClone(n);if(ld(n))return Yp(n,e);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var cd=.2,Jp=.12,Kp=.1,jp=.28,Qp=2.8,hd=.6,em=.03,tm=.12;function nm(n,e,t){let i=[];function r(a){for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=hd&&Math.abs(c.line.d-a.d)<=em)return c}let l={line:a,edges:[]};return i.push(l),l}for(let a of n){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let f=l[h],d=l[(h+1)%l.length],u=Jt(f,d);if(u<.02)continue;let m=Wl(f,d);if(!m)continue;let _=r(m),p=d[0]-f[0],S=(d[1]-f[1])/u,y=-p/u;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:m.tMin,tMax:m.tMax,outX:S,outZ:y,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||e})}}let s=[],o=1;for(let a of i){let l=[];for(let f of a.edges)l.push(f.tMin,f.tMax);l.sort((f,d)=>f-d);let c=[];for(let f of l)(!c.length||f-c[c.length-1]>.015)&&c.push(f);let h=[];for(let f=0;f<c.length-1;f++){let d=c[f],u=c[f+1];if(u-d<.02)continue;let m=(d+u)/2,_=a.edges.filter(M=>M.tMin<=m+1e-4&&M.tMax>=m-1e-4);if(!_.length)continue;let p=[...new Set(_.map(M=>M.roomId))].sort(),g=p.length>1,S=_.every(M=>M.open),y=!g&&_[0].roomType==="balcony",b=g?"interior":"exterior";S?b="open":y&&(b="railing");let w={t0:d,t1:u,rooms:p,kind:b,outwardNormal:g?null:[fe(_[0].outX,5),fe(_[0].outZ,5)],thickness:b==="exterior"?cd:b==="railing"?.1:Jp,height:b==="railing"?1.05:g?t??e:e,material:_[0].wallMaterial||"warm_white"},E=h[h.length-1];E&&Math.abs(E.t1-w.t0)<.015&&E.kind===w.kind&&E.rooms.join(",")===w.rooms.join(",")&&E.material===w.material?E.t1=w.t1:h.push(w)}for(let f of h){let d=$l(a.line,f.t0),u=$l(a.line,f.t1),_=`wall_${f.rooms.join("_")}_${o++}`;s.push({id:_,start:d,end:u,length:fe(Jt(d,u)),thickness:f.thickness,height:f.height,kind:f.kind,material:f.material,rooms:f.rooms,outwardNormal:f.outwardNormal,derived:!0,line:a.line,t0:f.t0,t1:f.t1})}}return s}function im(n,e,t){let i=n.map(s=>({...s})),r=new Map(i.map(s=>[s.id,s]));for(let s of e||[]){if(!s||!Array.isArray(s.start)||!Array.isArray(s.end))continue;let o=Jt(s.start,s.end);if(o<.02)continue;if(s.id&&r.has(s.id)){let c=r.get(s.id);s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0;continue}let a=Wl(s.start,s.end),l=!1;if(a&&s.kind!=="partition")for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>hd||Math.abs(c.line.d-a.d)>.05)continue;let f=Math.max(c.t0,a.tMin),u=Math.min(c.t1,a.tMax)-f;u>.15&&u>=Math.min(c.length,o)*.5&&(s.id&&!r.has(s.id)&&(r.delete(c.id),c.id=s.id,r.set(c.id,c)),s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0,l=!0)}if(!l){let c=s.id||`wall_custom_${i.length+1}`,h=s.kind||"partition",f={id:c,start:[fe(s.start[0]),fe(s.start[1])],end:[fe(s.end[0]),fe(s.end[1])],length:fe(o),thickness:s.thickness??(h==="exterior"?cd:h==="load_bearing"?.24:Kp),height:s.height??(h==="railing"?1.05:t),kind:h,material:s.material||"warm_white",rooms:Array.isArray(s.rooms)?[...s.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...s.confidence!=null?{confidence:s.confidence}:{},...s.estimated!=null?{estimated:s.estimated}:{},...s.uncertain!=null?{uncertain:s.uncertain}:{},...s.notes!=null?{notes:s.notes}:{}};i.push(f),r.set(c,f)}}return i}function rm(n,e,t){let i=new Map(e.map(s=>[s.id,s])),r=[];for(let s=0;s<(n||[]).length;s++){let o=n[s];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,t-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,t-.15):2.1:Math.min(2.35,t-.1),h=o.sillHeight??o.sill??l,f=o.height??(o.head!=null?Math.max(.3,o.head-h):c),d=o.wallId?i.get(o.wallId):null,u=o.offset,m=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let g=Jt(_,p),S=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!d){let y=null,b=1/0;for(let w of e){let E=gn(_,w.start,w.end),M=gn(p,w.start,w.end),x=gn(S,w.start,w.end),T=Math.max(E.distance,M.distance,x.distance),I=Math.abs(M.along-E.along);T<=tm&&I>=g*.5&&T<b&&(b=T,y=w)}d=y}if(d){let y=gn(_,d.start,d.end),b=gn(p,d.start,d.end),w=Math.min(y.along,b.along),E=Math.max(y.along,b.along);u=fe(w),m=fe(Math.max(.05,E-w)),_=[fe(d.start[0]+(d.end[0]-d.start[0])/d.length*w),fe(d.start[1]+(d.end[1]-d.start[1])/d.length*w)],p=[fe(d.start[0]+(d.end[0]-d.start[0])/d.length*E),fe(d.start[1]+(d.end[1]-d.start[1])/d.length*E)]}}else if(d&&Number.isFinite(u)&&Number.isFinite(m)&&d.length>1e-4){let g=Math.max(0,Math.min(d.length,u)),S=Math.max(g,Math.min(d.length,u+m)),y=(d.end[0]-d.start[0])/d.length,b=(d.end[1]-d.start[1])/d.length;_=[fe(d.start[0]+y*g),fe(d.start[1]+b*g)],p=[fe(d.start[0]+y*S),fe(d.start[1]+b*S)]}r.push({...o,id:o.id||`${a}_${s+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:d?d.id:o.wallId||null,offset:Number.isFinite(u)?fe(u):null,width:Number.isFinite(m)?fe(m):Array.isArray(_)&&Array.isArray(p)?fe(Jt(_,p)):.9,from:Array.isArray(_)?[fe(_[0]),fe(_[1])]:null,to:Array.isArray(p)?[fe(p[0]),fe(p[1])]:null,sillHeight:fe(h),height:fe(f),hostAttached:!!d})}return r}function On(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Floor plan must be a JSON object");let e=0,t=(n.floors||[]).map((s,o)=>{let a=Number.isFinite(s.height)&&s.height>0?s.height:Qp,l=Number.isFinite(s.slabThickness)&&s.slabThickness>0?s.slabThickness:jp,c=Number.isFinite(s.elevation)?s.elevation:e;e=c+a+l;let h=(s.rooms||[]).map(y=>{let b=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Di(y.rect):[],w=mo(b),E=w.length>=3?Un(w):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},M=fe(po(w),2),x=w.length>=3?Kn(w):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:w,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:E,area:M,centroid:x}}),f=nm(h,a,s.interiorWallHeight),d=im(f,s.walls,a),u=rm(s.openings,d,a),m=(s.furniture||[]).map((y,b)=>{let w=Sn(y.type)||y.type,E=Dn(w),M={width:y.dimensions?.width??E?.dimensions.width??.8,depth:y.dimensions?.depth??E?.dimensions.depth??.6,height:y.dimensions?.height??E?.dimensions.height??.75},x=y.roomId||null;if(!x&&Array.isArray(y.position)){let T=h.find(I=>Ft(y.position,I.polygon,!0,.02));T&&(x=T.id)}return{...y,id:y.id||`furn_${b+1}`,type:w,subtype:y.subtype||E?.subtypes?.[0]||"standard",name:y.name||E?.name||w,roomId:x,position:Array.isArray(y.position)?[fe(y.position[0]),fe(y.position[1])]:[0,0],elevation:y.elevation??E?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:M,color:y.color||E?.defaultColor||"#d6cab8"}}),_=(s.deviceAnchors||[]).map((y,b)=>({...y,id:y.id||`anchor_${b+1}`,name:y.name||y.id||`Device ${b+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[fe(y.position[0]),fe(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...h.flatMap(y=>y.polygon),...d.flatMap(y=>[y.start,y.end])],g=p.length?Un(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},S=fe(h.reduce((y,b)=>y+b.area,0),2);return{...s,id:s.id||`floor_${o+1}`,name:s.name||`Floor ${o+1}`,levelIndex:s.levelIndex??o,elevation:fe(c),height:fe(a),interiorWallHeight:s.interiorWallHeight??null,slabThickness:fe(l),rooms:h,walls:d,openings:u,furniture:m,deviceAnchors:_,bounds:g,totalArea:S}}),i=t.flatMap(s=>[[s.bounds.minX,s.bounds.minZ],[s.bounds.maxX,s.bounds.maxZ]]),r=i.length?Un(i):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:n.schemaVersion||"1.0",id:n.id||"home",name:n.name||"Home",units:n.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:n.coordinateSystem?.northAngle??0,...n.coordinateSystem||{}},theme:n.theme||"natural",camera:{azimuth:n.camera?.azimuth??32,elevation:n.camera?.elevation??48,zoom:n.camera?.zoom??1,mode:n.camera?.mode??"isometric",...n.camera?.target?{target:n.camera.target}:{}},materials:Array.isArray(n.materials)?[...n.materials]:[],floors:t,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...n.metadata||{}},bounds:r,totalArea:fe(t.reduce((s,o)=>s+o.totalArea,0),2)}}var dd=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,sm=/^#[0-9a-fA-F]{6}$/;function ud(n,e,t,i,r,s=null){return{severity:n,code:e,path:t,...s?{objectId:s}:{},message:i,suggestion:r}}function Fi(n){return Array.isArray(n)&&n.length===2&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Math.abs(n[0])<=dt.maxCoordinateAbs&&Math.abs(n[1])<=dt.maxCoordinateAbs}function ln(n){let e=[],t=(d,u,m,_,p)=>e.push(ud("error",d,u,m,_,p)),i=(d,u,m,_,p)=>e.push(ud("warning",d,u,m,_,p));if(!n||typeof n!="object"||Array.isArray(n))return t("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),_o(e,null);if(n.schemaVersion!=="1.0"&&t("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(n.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof n.id!="string"||!dd.test(n.id))&&t("INVALID_ID","$.id",`Invalid home id "${n.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),n.units!=="m"&&t("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(n.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),n.theme!=null&&!es.includes(n.theme)&&t("INVALID_THEME","$.theme",`Unknown theme "${n.theme}".`,`Use one of: ${es.join(", ")}.`),!Array.isArray(n.floors)||n.floors.length===0)return t("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),_o(e,null);n.floors.length>dt.maxFloors&&t("LIMIT_EXCEEDED","$.floors",`Too many floors (${n.floors.length} > ${dt.maxFloors}).`,`Keep floor count <= ${dt.maxFloors}.`);let r=new Map,s=(d,u,m)=>typeof d!="string"||!dd.test(d)?(t("INVALID_ID",u,`${m} has invalid id ${JSON.stringify(d)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):r.has(d)?(t("DUPLICATE_ID",u,`Duplicate id "${d}" (already used at ${r.get(d)}).`,"Rename one of the objects so every ID is unique across the plan.",d),!1):(r.set(d,u),!0),o=0,a=0,l=0,c=0,h=0;for(let d=0;d<n.floors.length;d++){let u=n.floors[d],m=`$.floors[${d}]`;if(!u||typeof u!="object"){t("INVALID_FLOOR",m,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}s(u.id,`${m}.id`,"Floor"),(typeof u.name!="string"||!u.name.trim())&&t("MISSING_NAME",`${m}.name`,`Floor "${u.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',u.id),(!Number.isFinite(u.height)||u.height<dt.minWallHeight||u.height>dt.maxWallHeight)&&t("INVALID_FLOOR_HEIGHT",`${m}.height`,`Floor "${u.id}" height (${u.height}m) is outside valid range [${dt.minWallHeight}, ${dt.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",u.id);let _=Array.isArray(u.rooms)?u.rooms:[],p=Array.isArray(u.walls)?u.walls:[],g=Array.isArray(u.openings)?u.openings:[],S=Array.isArray(u.furniture)?u.furniture:[],y=Array.isArray(u.deviceAnchors)?u.deviceAnchors:[];o+=_.length,a+=p.length,l+=g.length,c+=S.length,h+=y.length,_.length===0&&i("EMPTY_FLOOR",`${m}.rooms`,`Floor "${u.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",u.id);let b=new Set,w=[];for(let E=0;E<_.length;E++){let M=_[E],x=`${m}.rooms[${E}]`;if(!M||typeof M!="object"){t("INVALID_ROOM",x,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(s(M.id,`${x}.id`,"Room")&&b.add(M.id),(typeof M.name!="string"||!M.name.trim())&&t("MISSING_NAME",`${x}.name`,`Room "${M.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',M.id),M.type!=null&&!Ul.includes(M.type)&&i("UNKNOWN_ROOM_TYPE",`${x}.type`,`Room "${M.id}" has unrecognized type "${M.type}".`,`Use one of: ${Ul.join(", ")}.`,M.id),!Array.isArray(M.polygon)||M.polygon.length<3){t("INVALID_POLYGON",`${x}.polygon`,`Room "${M.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",M.id);continue}if(M.polygon.length>dt.maxPolygonVertices){t("LIMIT_EXCEEDED",`${x}.polygon`,`Room "${M.id}" polygon has ${M.polygon.length} vertices (max ${dt.maxPolygonVertices}).`,"Simplify the room polygon.",M.id);continue}let T=M.polygon.findIndex(U=>!Fi(U));if(T!==-1){t("INVALID_COORDINATE",`${x}.polygon[${T}]`,`Room "${M.id}" has invalid or out-of-range coordinate at vertex ${T}.`,`Use finite [x, z] meters within \xB1${dt.maxCoordinateAbs}m.`,M.id);continue}let I=ts(M.polygon);if(I.length<3){t("DEGENERATE_POLYGON",`${x}.polygon`,`Room "${M.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",M.id);continue}if(I.length<M.polygon.length&&i("DUPLICATE_VERTICES",`${x}.polygon`,`Room "${M.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",M.id),nd(I)){t("SELF_INTERSECTING_POLYGON",`${x}.polygon`,`Room "${M.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",M.id);continue}let N=po(I);if(N<.25){t("DEGENERATE_AREA",`${x}.polygon`,`Room "${M.id}" area is too small (${fe(N,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",M.id);continue}N>400&&i("UNUSUAL_ROOM_SIZE",`${x}.polygon`,`Room "${M.id}" area is unusually large (${fe(N,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",M.id),w.push({room:M,poly:I,path:x})}for(let E=0;E<w.length;E++)for(let M=E+1;M<w.length;M++)rd(w[E].poly,w[M].poly,.02)&&t("OVERLAPPING_ROOMS",w[M].path,`Rooms "${w[E].room.id}" and "${w[M].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",w[M].room.id);for(let E=0;E<p.length;E++){let M=p[E],x=`${m}.walls[${E}]`;if(!M||typeof M!="object"){t("INVALID_WALL",x,"Wall entry must be an object.","Provide id, start, and end.");continue}if(s(M.id,`${x}.id`,"Wall"),!Fi(M.start)||!Fi(M.end)){t("INVALID_COORDINATE",x,`Wall "${M.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",M.id);continue}let T=Jt(M.start,M.end);T<.05&&t("DEGENERATE_WALL",x,`Wall "${M.id}" is too short (${fe(T,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",M.id),M.thickness!=null&&(!Number.isFinite(M.thickness)||M.thickness<dt.minWallThickness||M.thickness>dt.maxWallThickness)&&t("INVALID_WALL_THICKNESS",`${x}.thickness`,`Wall "${M.id}" thickness ${M.thickness}m is outside [${dt.minWallThickness}, ${dt.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",M.id),M.kind!=null&&!Ol.includes(M.kind)&&t("INVALID_WALL_KIND",`${x}.kind`,`Wall "${M.id}" has unknown kind "${M.kind}".`,`Use one of: ${Ol.join(", ")}.`,M.id)}for(let E=0;E<g.length;E++){let M=g[E],x=`${m}.openings[${E}]`;if(!M||typeof M!="object"){t("INVALID_OPENING",x,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}s(M.id,`${x}.id`,"Opening"),Bl.includes(M.kind)||t("INVALID_OPENING_KIND",`${x}.kind`,`Opening "${M.id}" has invalid kind "${M.kind}".`,`Use one of: ${Bl.join(", ")}.`,M.id),M.kind==="door"&&M.subtype&&!kl.includes(M.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Door "${M.id}" has unknown subtype "${M.subtype}".`,`Use one of: ${kl.join(", ")}.`,M.id),M.kind==="window"&&M.subtype&&!zl.includes(M.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Window "${M.id}" has unknown subtype "${M.subtype}".`,`Use one of: ${zl.join(", ")}.`,M.id),M.kind==="opening"&&M.subtype&&!Hl.includes(M.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Opening "${M.id}" has unknown subtype "${M.subtype}".`,`Use one of: ${Hl.join(", ")}.`,M.id);let T=typeof M.wallId=="string"&&Number.isFinite(M.offset)&&Number.isFinite(M.width),I=Fi(M.from)&&Fi(M.to);!T&&!I&&t("OPENING_LOCATION_MISSING",x,`Opening "${M.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',M.id)}for(let E=0;E<S.length;E++){let M=S[E],x=`${m}.furniture[${E}]`;if(!M||typeof M!="object"){t("INVALID_FURNITURE",x,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(s(M.id,`${x}.id`,"Furniture"),Sn(M.type)||i("UNKNOWN_FURNITURE_TYPE",`${x}.type`,`Furniture "${M.id}" uses non-catalog type "${M.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",M.id),Fi(M.position)||t("INVALID_COORDINATE",`${x}.position`,`Furniture "${M.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",M.id),M.roomId&&!b.has(M.roomId)&&t("UNKNOWN_ROOM_REF",`${x}.roomId`,`Furniture "${M.id}" references unknown room "${M.roomId}" on floor "${u.id}".`,`Use an existing room ID on floor "${u.id}" or omit roomId for automatic detection.`,M.id),M.color&&!sm.test(M.color)&&t("INVALID_COLOR",`${x}.color`,`Furniture "${M.id}" color "${M.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',M.id),M.dimensions)for(let T of["width","depth","height"]){let I=M.dimensions[T];I!=null&&(!Number.isFinite(I)||I<=0||I>20)&&t("INVALID_DIMENSIONS",`${x}.dimensions.${T}`,`Furniture "${M.id}" ${T} (${I}m) is invalid.`,"Specify positive dimensions in meters.",M.id)}}for(let E=0;E<y.length;E++){let M=y[E],x=`${m}.deviceAnchors[${E}]`;if(!M||typeof M!="object"){t("INVALID_ANCHOR",x,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}s(M.id,`${x}.id`,"DeviceAnchor"),Vl.includes(M.kind)||t("INVALID_ANCHOR_KIND",`${x}.kind`,`DeviceAnchor "${M.id}" has invalid kind "${M.kind}".`,`Use one of: ${Vl.join(", ")}.`,M.id),b.has(M.roomId)||t("UNKNOWN_ROOM_REF",`${x}.roomId`,`DeviceAnchor "${M.id}" references unknown room "${M.roomId}".`,"Set roomId to a valid room on this floor.",M.id),Fi(M.position)||t("INVALID_COORDINATE",`${x}.position`,`DeviceAnchor "${M.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",M.id)}}o>dt.maxRooms&&t("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${dt.maxRooms}.`,"Reduce room count."),a>dt.maxWalls&&t("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${dt.maxWalls}.`,"Reduce explicit wall count."),l>dt.maxOpenings&&t("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${dt.maxOpenings}.`,"Reduce opening count."),c>dt.maxFurniture&&t("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${dt.maxFurniture}.`,"Reduce furniture count."),h>dt.maxDeviceAnchors&&t("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${dt.maxDeviceAnchors}.`,"Reduce anchor count.");let f=null;try{f=On(n)}catch(d){return t("NORMALIZATION_FAILED","$",`Could not build geometric model: ${d.message}`,"Fix structural errors above first."),_o(e,null)}for(let d=0;d<f.floors.length;d++){let u=f.floors[d],m=`$.floors[${d}]`,_=new Map(u.walls.map(S=>[S.id,S])),p=new Map(u.rooms.map(S=>[S.id,S])),g=new Map;for(let S=0;S<u.openings.length;S++){let y=u.openings[S],b=`${m}.openings[${S}]`;if(!y.hostAttached||!y.wallId||!_.has(y.wallId)){t("OPENING_ORPHANED",b,`Opening "${y.id}" does not lie on any wall on floor "${u.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let w=_.get(y.wallId);y.width<.3&&t("OPENING_TOO_NARROW",b,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>w.length+.02)&&t("OPENING_OUT_OF_WALL",b,`Opening "${y.id}" ([${y.offset}, ${fe(y.offset+y.width)}]m) extends past host wall "${w.id}" (length ${w.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${w.length}.`,y.id);let E=y.sillHeight+y.height;E>w.height+.05&&t("OPENING_EXCEEDS_WALL_HEIGHT",b,`Opening "${y.id}" top (${fe(E)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${w.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${w.height}m.`,y.id),g.has(w.id)||g.set(w.id,[]),g.get(w.id).push({o:y,oPath:b})}for(let[S,y]of g){y.sort((b,w)=>b.o.offset-w.o.offset);for(let b=0;b<y.length-1;b++){let w=y[b],E=y[b+1];w.o.offset+w.o.width>E.o.offset+.02&&t("OVERLAPPING_OPENINGS",E.oPath,`Openings "${w.o.id}" and "${E.o.id}" overlap on wall "${S}".`,"Separate their positions or adjust their widths so they do not intersect.",E.o.id)}}for(let S=0;S<u.furniture.length;S++){let y=u.furniture[S],b=`${m}.furniture[${S}]`,w=Dn(y.type),E=y.roomId?p.get(y.roomId):u.rooms.find(I=>Ft(y.position,I.polygon,!0,.05));if(!E){t("FURNITURE_OUT_OF_BOUNDS",b,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${u.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let M=w?.mount==="wall"||w?.mount==="wall_or_surface"?.16:.08;if(!Ft(y.position,E.polygon,!0,M)){t("FURNITURE_OUTSIDE_ASSIGNED_ROOM",b,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${E.id}".`,`Move "${y.id}" inside room "${E.id}" or update its roomId.`,y.id);continue}let T=sd(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(I=>!Ft(I,E.polygon,!0,.12)).length;T>0&&i("FURNITURE_PROTRUDES_WALL",b,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${E.id}" boundary (${T}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let S=0;S<u.deviceAnchors.length;S++){let y=u.deviceAnchors[S],b=p.get(y.roomId);b&&!Ft(y.position,b.polygon,!0,.15)&&i("ANCHOR_OUTSIDE_ROOM",`${m}.deviceAnchors[${S}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${b.id}".`,`Move anchor inside room "${b.id}" or update roomId.`,y.id)}}return _o(e,f)}function _o(n,e){let t=n.filter(r=>r.severity==="error"),i=n.filter(r=>r.severity==="warning");return{valid:t.length===0,errorCount:t.length,warningCount:i.length,errors:t,warnings:i,issues:n,stats:e?{floors:e.floors.length,rooms:e.floors.reduce((r,s)=>r+s.rooms.length,0),walls:e.floors.reduce((r,s)=>r+s.walls.length,0),sharedWalls:e.floors.reduce((r,s)=>r+s.walls.filter(o=>o.rooms.length>1).length,0),openings:e.floors.reduce((r,s)=>r+s.openings.length,0),furniture:e.floors.reduce((r,s)=>r+s.furniture.length,0),deviceAnchors:e.floors.reduce((r,s)=>r+s.deviceAnchors.length,0),totalAreaM2:e.totalArea}:null,normalized:e}}var om=new Set(["__proto__","constructor","prototype"]);function ns(n,e=0){if(e>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(n===null||typeof n!="object")return n;if(Array.isArray(n))return n.map(i=>ns(i,e+1));let t={};for(let[i,r]of Object.entries(n))om.has(i)||i==="link"||i==="tuya"||i==="stream"||i==="bindings"||(t[i]=ns(r,e+1));return t}function fd(n,{indent:e=2}={}){return JSON.stringify(n,null,e)+`
`}function Id(n){return typeof n>"u"||n===null}function am(n){return typeof n=="object"&&n!==null}function lm(n){return Array.isArray(n)?n:Id(n)?[]:[n]}function cm(n,e){var t,i,r,s;if(e)for(s=Object.keys(e),t=0,i=s.length;t<i;t+=1)r=s[t],n[r]=e[r];return n}function hm(n,e){var t="",i;for(i=0;i<e;i+=1)t+=n;return t}function dm(n){return n===0&&Number.NEGATIVE_INFINITY===1/n}var um=Id,fm=am,pm=lm,mm=hm,gm=dm,_m=cm,Lt={isNothing:um,isObject:fm,toArray:pm,repeat:mm,isNegativeZero:gm,extend:_m};function Rd(n,e){var t="",i=n.reason||"(unknown reason)";return n.mark?(n.mark.name&&(t+='in "'+n.mark.name+'" '),t+="("+(n.mark.line+1)+":"+(n.mark.column+1)+")",!e&&n.mark.snippet&&(t+=`

`+n.mark.snippet),i+" "+t):i}function rs(n,e){Error.call(this),this.name="YAMLException",this.reason=n,this.mark=e,this.message=Rd(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}rs.prototype=Object.create(Error.prototype);rs.prototype.constructor=rs;rs.prototype.toString=function(e){return this.name+": "+Rd(this,e)};var Kt=rs;function Xl(n,e,t,i,r){var s="",o="",a=Math.floor(r/2)-1;return i-e>a&&(s=" ... ",e=i-a+s.length),t-i>a&&(o=" ...",t=i+a-o.length),{str:s+n.slice(e,t).replace(/\t/g,"\u2192")+o,pos:i-e+s.length}}function ql(n,e){return Lt.repeat(" ",e-n.length)+n}function xm(n,e){if(e=Object.create(e||null),!n.buffer)return null;e.maxLength||(e.maxLength=79),typeof e.indent!="number"&&(e.indent=1),typeof e.linesBefore!="number"&&(e.linesBefore=3),typeof e.linesAfter!="number"&&(e.linesAfter=2);for(var t=/\r?\n|\r|\0/g,i=[0],r=[],s,o=-1;s=t.exec(n.buffer);)r.push(s.index),i.push(s.index+s[0].length),n.position<=s.index&&o<0&&(o=i.length-2);o<0&&(o=i.length-1);var a="",l,c,h=Math.min(n.line+e.linesAfter,r.length).toString().length,f=e.maxLength-(e.indent+h+3);for(l=1;l<=e.linesBefore&&!(o-l<0);l++)c=Xl(n.buffer,i[o-l],r[o-l],n.position-(i[o]-i[o-l]),f),a=Lt.repeat(" ",e.indent)+ql((n.line-l+1).toString(),h)+" | "+c.str+`
`+a;for(c=Xl(n.buffer,i[o],r[o],n.position,f),a+=Lt.repeat(" ",e.indent)+ql((n.line+1).toString(),h)+" | "+c.str+`
`,a+=Lt.repeat("-",e.indent+h+3+c.pos)+`^
`,l=1;l<=e.linesAfter&&!(o+l>=r.length);l++)c=Xl(n.buffer,i[o+l],r[o+l],n.position-(i[o]-i[o+l]),f),a+=Lt.repeat(" ",e.indent)+ql((n.line+l+1).toString(),h)+" | "+c.str+`
`;return a.replace(/\n$/,"")}var ym=xm,vm=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],bm=["scalar","sequence","mapping"];function Mm(n){var e={};return n!==null&&Object.keys(n).forEach(function(t){n[t].forEach(function(i){e[String(i)]=t})}),e}function Sm(n,e){if(e=e||{},Object.keys(e).forEach(function(t){if(vm.indexOf(t)===-1)throw new Kt('Unknown option "'+t+'" is met in definition of "'+n+'" YAML type.')}),this.options=e,this.tag=n,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=Mm(e.styleAliases||null),bm.indexOf(this.kind)===-1)throw new Kt('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}var zt=Sm;function pd(n,e){var t=[];return n[e].forEach(function(i){var r=t.length;t.forEach(function(s,o){s.tag===i.tag&&s.kind===i.kind&&s.multi===i.multi&&(r=o)}),t[r]=i}),t}function wm(){var n={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},e,t;function i(r){r.multi?(n.multi[r.kind].push(r),n.multi.fallback.push(r)):n[r.kind][r.tag]=n.fallback[r.tag]=r}for(e=0,t=arguments.length;e<t;e+=1)arguments[e].forEach(i);return n}function Zl(n){return this.extend(n)}Zl.prototype.extend=function(e){var t=[],i=[];if(e instanceof zt)i.push(e);else if(Array.isArray(e))i=i.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(i=i.concat(e.explicit));else throw new Kt("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(s){if(!(s instanceof zt))throw new Kt("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(s.loadKind&&s.loadKind!=="scalar")throw new Kt("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(s.multi)throw new Kt("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),i.forEach(function(s){if(!(s instanceof zt))throw new Kt("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(Zl.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(i),r.compiledImplicit=pd(r,"implicit"),r.compiledExplicit=pd(r,"explicit"),r.compiledTypeMap=wm(r.compiledImplicit,r.compiledExplicit),r};var Pd=Zl,Ld=new zt("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),Nd=new zt("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),Dd=new zt("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),Fd=new Pd({explicit:[Ld,Nd,Dd]});function Em(n){if(n===null)return!0;var e=n.length;return e===1&&n==="~"||e===4&&(n==="null"||n==="Null"||n==="NULL")}function Am(){return null}function Tm(n){return n===null}var Ud=new zt("tag:yaml.org,2002:null",{kind:"scalar",resolve:Em,construct:Am,predicate:Tm,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Cm(n){if(n===null)return!1;var e=n.length;return e===4&&(n==="true"||n==="True"||n==="TRUE")||e===5&&(n==="false"||n==="False"||n==="FALSE")}function Im(n){return n==="true"||n==="True"||n==="TRUE"}function Rm(n){return Object.prototype.toString.call(n)==="[object Boolean]"}var Od=new zt("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Cm,construct:Im,predicate:Rm,represent:{lowercase:function(n){return n?"true":"false"},uppercase:function(n){return n?"TRUE":"FALSE"},camelcase:function(n){return n?"True":"False"}},defaultStyle:"lowercase"});function Pm(n){return 48<=n&&n<=57||65<=n&&n<=70||97<=n&&n<=102}function Lm(n){return 48<=n&&n<=55}function Nm(n){return 48<=n&&n<=57}function Dm(n){if(n===null)return!1;var e=n.length,t=0,i=!1,r;if(!e)return!1;if(r=n[t],(r==="-"||r==="+")&&(r=n[++t]),r==="0"){if(t+1===e)return!0;if(r=n[++t],r==="b"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(r!=="0"&&r!=="1")return!1;i=!0}return i&&r!=="_"}if(r==="x"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Pm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}if(r==="o"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Lm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}}if(r==="_")return!1;for(;t<e;t++)if(r=n[t],r!=="_"){if(!Nm(n.charCodeAt(t)))return!1;i=!0}return!(!i||r==="_")}function Fm(n){var e=n,t=1,i;if(e.indexOf("_")!==-1&&(e=e.replace(/_/g,"")),i=e[0],(i==="-"||i==="+")&&(i==="-"&&(t=-1),e=e.slice(1),i=e[0]),e==="0")return 0;if(i==="0"){if(e[1]==="b")return t*parseInt(e.slice(2),2);if(e[1]==="x")return t*parseInt(e.slice(2),16);if(e[1]==="o")return t*parseInt(e.slice(2),8)}return t*parseInt(e,10)}function Um(n){return Object.prototype.toString.call(n)==="[object Number]"&&n%1===0&&!Lt.isNegativeZero(n)}var Bd=new zt("tag:yaml.org,2002:int",{kind:"scalar",resolve:Dm,construct:Fm,predicate:Um,represent:{binary:function(n){return n>=0?"0b"+n.toString(2):"-0b"+n.toString(2).slice(1)},octal:function(n){return n>=0?"0o"+n.toString(8):"-0o"+n.toString(8).slice(1)},decimal:function(n){return n.toString(10)},hexadecimal:function(n){return n>=0?"0x"+n.toString(16).toUpperCase():"-0x"+n.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Om=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Bm(n){return!(n===null||!Om.test(n)||n[n.length-1]==="_")}function km(n){var e,t;return e=n.replace(/_/g,"").toLowerCase(),t=e[0]==="-"?-1:1,"+-".indexOf(e[0])>=0&&(e=e.slice(1)),e===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:e===".nan"?NaN:t*parseFloat(e,10)}var zm=/^[-+]?[0-9]+e/;function Hm(n,e){var t;if(isNaN(n))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Lt.isNegativeZero(n))return"-0.0";return t=n.toString(10),zm.test(t)?t.replace("e",".e"):t}function Vm(n){return Object.prototype.toString.call(n)==="[object Number]"&&(n%1!==0||Lt.isNegativeZero(n))}var kd=new zt("tag:yaml.org,2002:float",{kind:"scalar",resolve:Bm,construct:km,predicate:Vm,represent:Hm,defaultStyle:"lowercase"}),zd=Fd.extend({implicit:[Ud,Od,Bd,kd]}),Hd=zd,Vd=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Gd=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Gm(n){return n===null?!1:Vd.exec(n)!==null||Gd.exec(n)!==null}function Wm(n){var e,t,i,r,s,o,a,l=0,c=null,h,f,d;if(e=Vd.exec(n),e===null&&(e=Gd.exec(n)),e===null)throw new Error("Date resolve error");if(t=+e[1],i=+e[2]-1,r=+e[3],!e[4])return new Date(Date.UTC(t,i,r));if(s=+e[4],o=+e[5],a=+e[6],e[7]){for(l=e[7].slice(0,3);l.length<3;)l+="0";l=+l}return e[9]&&(h=+e[10],f=+(e[11]||0),c=(h*60+f)*6e4,e[9]==="-"&&(c=-c)),d=new Date(Date.UTC(t,i,r,s,o,a,l)),c&&d.setTime(d.getTime()-c),d}function $m(n){return n.toISOString()}var Wd=new zt("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Gm,construct:Wm,instanceOf:Date,represent:$m});function Xm(n){return n==="<<"||n===null}var $d=new zt("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Xm}),ec=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function qm(n){if(n===null)return!1;var e,t,i=0,r=n.length,s=ec;for(t=0;t<r;t++)if(e=s.indexOf(n.charAt(t)),!(e>64)){if(e<0)return!1;i+=6}return i%8===0}function Ym(n){var e,t,i=n.replace(/[\r\n=]/g,""),r=i.length,s=ec,o=0,a=[];for(e=0;e<r;e++)e%4===0&&e&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|s.indexOf(i.charAt(e));return t=r%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),new Uint8Array(a)}function Zm(n){var e="",t=0,i,r,s=n.length,o=ec;for(i=0;i<s;i++)i%3===0&&i&&(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]),t=(t<<8)+n[i];return r=s%3,r===0?(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]):r===2?(e+=o[t>>10&63],e+=o[t>>4&63],e+=o[t<<2&63],e+=o[64]):r===1&&(e+=o[t>>2&63],e+=o[t<<4&63],e+=o[64],e+=o[64]),e}function Jm(n){return Object.prototype.toString.call(n)==="[object Uint8Array]"}var Xd=new zt("tag:yaml.org,2002:binary",{kind:"scalar",resolve:qm,construct:Ym,predicate:Jm,represent:Zm}),Km=Object.prototype.hasOwnProperty,jm=Object.prototype.toString;function Qm(n){if(n===null)return!0;var e=[],t,i,r,s,o,a=n;for(t=0,i=a.length;t<i;t+=1){if(r=a[t],o=!1,jm.call(r)!=="[object Object]")return!1;for(s in r)if(Km.call(r,s))if(!o)o=!0;else return!1;if(!o)return!1;if(e.indexOf(s)===-1)e.push(s);else return!1}return!0}function eg(n){return n!==null?n:[]}var qd=new zt("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Qm,construct:eg}),tg=Object.prototype.toString;function ng(n){if(n===null)return!0;var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1){if(i=o[e],tg.call(i)!=="[object Object]"||(r=Object.keys(i),r.length!==1))return!1;s[e]=[r[0],i[r[0]]]}return!0}function ig(n){if(n===null)return[];var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1)i=o[e],r=Object.keys(i),s[e]=[r[0],i[r[0]]];return s}var Yd=new zt("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:ng,construct:ig}),rg=Object.prototype.hasOwnProperty;function sg(n){if(n===null)return!0;var e,t=n;for(e in t)if(rg.call(t,e)&&t[e]!==null)return!1;return!0}function og(n){return n!==null?n:{}}var Zd=new zt("tag:yaml.org,2002:set",{kind:"mapping",resolve:sg,construct:og}),tc=Hd.extend({implicit:[Wd,$d],explicit:[Xd,qd,Yd,Zd]}),mi=Object.prototype.hasOwnProperty,xo=1,Jd=2,Kd=3,yo=4,Yl=1,ag=2,md=3,lg=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,cg=/[\x85\u2028\u2029]/,hg=/[,\[\]\{\}]/,jd=/^(?:!|!!|![a-z\-]+!)$/i,Qd=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function gd(n){return Object.prototype.toString.call(n)}function Bn(n){return n===10||n===13}function Oi(n){return n===9||n===32}function rn(n){return n===9||n===32||n===10||n===13}function rr(n){return n===44||n===91||n===93||n===123||n===125}function dg(n){var e;return 48<=n&&n<=57?n-48:(e=n|32,97<=e&&e<=102?e-97+10:-1)}function ug(n){return n===120?2:n===117?4:n===85?8:0}function fg(n){return 48<=n&&n<=57?n-48:-1}function _d(n){return n===48?"\0":n===97?"\x07":n===98?"\b":n===116||n===9?"	":n===110?`
`:n===118?"\v":n===102?"\f":n===114?"\r":n===101?"\x1B":n===32?" ":n===34?'"':n===47?"/":n===92?"\\":n===78?"\x85":n===95?"\xA0":n===76?"\u2028":n===80?"\u2029":""}function pg(n){return n<=65535?String.fromCharCode(n):String.fromCharCode((n-65536>>10)+55296,(n-65536&1023)+56320)}function eu(n,e,t){e==="__proto__"?Object.defineProperty(n,e,{configurable:!0,enumerable:!0,writable:!0,value:t}):n[e]=t}var tu=new Array(256),nu=new Array(256);for(Ui=0;Ui<256;Ui++)tu[Ui]=_d(Ui)?1:0,nu[Ui]=_d(Ui);var Ui;function mg(n,e){this.input=n,this.filename=e.filename||null,this.schema=e.schema||tc,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=n.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function iu(n,e){var t={name:n.filename,buffer:n.input.slice(0,-1),position:n.position,line:n.line,column:n.position-n.lineStart};return t.snippet=ym(t),new Kt(e,t)}function He(n,e){throw iu(n,e)}function vo(n,e){n.onWarning&&n.onWarning.call(null,iu(n,e))}var xd={YAML:function(e,t,i){var r,s,o;e.version!==null&&He(e,"duplication of %YAML directive"),i.length!==1&&He(e,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(i[0]),r===null&&He(e,"ill-formed argument of the YAML directive"),s=parseInt(r[1],10),o=parseInt(r[2],10),s!==1&&He(e,"unacceptable YAML version of the document"),e.version=i[0],e.checkLineBreaks=o<2,o!==1&&o!==2&&vo(e,"unsupported YAML version of the document")},TAG:function(e,t,i){var r,s;i.length!==2&&He(e,"TAG directive accepts exactly two arguments"),r=i[0],s=i[1],jd.test(r)||He(e,"ill-formed tag handle (first argument) of the TAG directive"),mi.call(e.tagMap,r)&&He(e,'there is a previously declared suffix for "'+r+'" tag handle'),Qd.test(s)||He(e,"ill-formed tag prefix (second argument) of the TAG directive");try{s=decodeURIComponent(s)}catch{He(e,"tag prefix is malformed: "+s)}e.tagMap[r]=s}};function pi(n,e,t,i){var r,s,o,a;if(e<t){if(a=n.input.slice(e,t),i)for(r=0,s=a.length;r<s;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||He(n,"expected valid JSON character");else lg.test(a)&&He(n,"the stream contains non-printable characters");n.result+=a}}function yd(n,e,t,i){var r,s,o,a;for(Lt.isObject(t)||He(n,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(t),o=0,a=r.length;o<a;o+=1)s=r[o],mi.call(e,s)||(eu(e,s,t[s]),i[s]=!0)}function sr(n,e,t,i,r,s,o,a,l){var c,h;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),c=0,h=r.length;c<h;c+=1)Array.isArray(r[c])&&He(n,"nested arrays are not supported inside keys"),typeof r=="object"&&gd(r[c])==="[object Object]"&&(r[c]="[object Object]");if(typeof r=="object"&&gd(r)==="[object Object]"&&(r="[object Object]"),r=String(r),e===null&&(e={}),i==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(c=0,h=s.length;c<h;c+=1)yd(n,e,s[c],t);else yd(n,e,s,t);else!n.json&&!mi.call(t,r)&&mi.call(e,r)&&(n.line=o||n.line,n.lineStart=a||n.lineStart,n.position=l||n.position,He(n,"duplicated mapping key")),eu(e,r,s),delete t[r];return e}function nc(n){var e;e=n.input.charCodeAt(n.position),e===10?n.position++:e===13?(n.position++,n.input.charCodeAt(n.position)===10&&n.position++):He(n,"a line break is expected"),n.line+=1,n.lineStart=n.position,n.firstTabInLine=-1}function Rt(n,e,t){for(var i=0,r=n.input.charCodeAt(n.position);r!==0;){for(;Oi(r);)r===9&&n.firstTabInLine===-1&&(n.firstTabInLine=n.position),r=n.input.charCodeAt(++n.position);if(e&&r===35)do r=n.input.charCodeAt(++n.position);while(r!==10&&r!==13&&r!==0);if(Bn(r))for(nc(n),r=n.input.charCodeAt(n.position),i++,n.lineIndent=0;r===32;)n.lineIndent++,r=n.input.charCodeAt(++n.position);else break}return t!==-1&&i!==0&&n.lineIndent<t&&vo(n,"deficient indentation"),i}function So(n){var e=n.position,t;return t=n.input.charCodeAt(e),!!((t===45||t===46)&&t===n.input.charCodeAt(e+1)&&t===n.input.charCodeAt(e+2)&&(e+=3,t=n.input.charCodeAt(e),t===0||rn(t)))}function ic(n,e){e===1?n.result+=" ":e>1&&(n.result+=Lt.repeat(`
`,e-1))}function gg(n,e,t){var i,r,s,o,a,l,c,h,f=n.kind,d=n.result,u;if(u=n.input.charCodeAt(n.position),rn(u)||rr(u)||u===35||u===38||u===42||u===33||u===124||u===62||u===39||u===34||u===37||u===64||u===96||(u===63||u===45)&&(r=n.input.charCodeAt(n.position+1),rn(r)||t&&rr(r)))return!1;for(n.kind="scalar",n.result="",s=o=n.position,a=!1;u!==0;){if(u===58){if(r=n.input.charCodeAt(n.position+1),rn(r)||t&&rr(r))break}else if(u===35){if(i=n.input.charCodeAt(n.position-1),rn(i))break}else{if(n.position===n.lineStart&&So(n)||t&&rr(u))break;if(Bn(u))if(l=n.line,c=n.lineStart,h=n.lineIndent,Rt(n,!1,-1),n.lineIndent>=e){a=!0,u=n.input.charCodeAt(n.position);continue}else{n.position=o,n.line=l,n.lineStart=c,n.lineIndent=h;break}}a&&(pi(n,s,o,!1),ic(n,n.line-l),s=o=n.position,a=!1),Oi(u)||(o=n.position+1),u=n.input.charCodeAt(++n.position)}return pi(n,s,o,!1),n.result?!0:(n.kind=f,n.result=d,!1)}function _g(n,e){var t,i,r;if(t=n.input.charCodeAt(n.position),t!==39)return!1;for(n.kind="scalar",n.result="",n.position++,i=r=n.position;(t=n.input.charCodeAt(n.position))!==0;)if(t===39)if(pi(n,i,n.position,!0),t=n.input.charCodeAt(++n.position),t===39)i=n.position,n.position++,r=n.position;else return!0;else Bn(t)?(pi(n,i,r,!0),ic(n,Rt(n,!1,e)),i=r=n.position):n.position===n.lineStart&&So(n)?He(n,"unexpected end of the document within a single quoted scalar"):(n.position++,r=n.position);He(n,"unexpected end of the stream within a single quoted scalar")}function xg(n,e){var t,i,r,s,o,a;if(a=n.input.charCodeAt(n.position),a!==34)return!1;for(n.kind="scalar",n.result="",n.position++,t=i=n.position;(a=n.input.charCodeAt(n.position))!==0;){if(a===34)return pi(n,t,n.position,!0),n.position++,!0;if(a===92){if(pi(n,t,n.position,!0),a=n.input.charCodeAt(++n.position),Bn(a))Rt(n,!1,e);else if(a<256&&tu[a])n.result+=nu[a],n.position++;else if((o=ug(a))>0){for(r=o,s=0;r>0;r--)a=n.input.charCodeAt(++n.position),(o=dg(a))>=0?s=(s<<4)+o:He(n,"expected hexadecimal character");n.result+=pg(s),n.position++}else He(n,"unknown escape sequence");t=i=n.position}else Bn(a)?(pi(n,t,i,!0),ic(n,Rt(n,!1,e)),t=i=n.position):n.position===n.lineStart&&So(n)?He(n,"unexpected end of the document within a double quoted scalar"):(n.position++,i=n.position)}He(n,"unexpected end of the stream within a double quoted scalar")}function yg(n,e){var t=!0,i,r,s,o=n.tag,a,l=n.anchor,c,h,f,d,u,m=Object.create(null),_,p,g,S;if(S=n.input.charCodeAt(n.position),S===91)h=93,u=!1,a=[];else if(S===123)h=125,u=!0,a={};else return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=a),S=n.input.charCodeAt(++n.position);S!==0;){if(Rt(n,!0,e),S=n.input.charCodeAt(n.position),S===h)return n.position++,n.tag=o,n.anchor=l,n.kind=u?"mapping":"sequence",n.result=a,!0;t?S===44&&He(n,"expected the node content, but found ','"):He(n,"missed comma between flow collection entries"),p=_=g=null,f=d=!1,S===63&&(c=n.input.charCodeAt(n.position+1),rn(c)&&(f=d=!0,n.position++,Rt(n,!0,e))),i=n.line,r=n.lineStart,s=n.position,or(n,e,xo,!1,!0),p=n.tag,_=n.result,Rt(n,!0,e),S=n.input.charCodeAt(n.position),(d||n.line===i)&&S===58&&(f=!0,S=n.input.charCodeAt(++n.position),Rt(n,!0,e),or(n,e,xo,!1,!0),g=n.result),u?sr(n,a,m,p,_,g,i,r,s):f?a.push(sr(n,null,m,p,_,g,i,r,s)):a.push(_),Rt(n,!0,e),S=n.input.charCodeAt(n.position),S===44?(t=!0,S=n.input.charCodeAt(++n.position)):t=!1}He(n,"unexpected end of the stream within a flow collection")}function vg(n,e){var t,i,r=Yl,s=!1,o=!1,a=e,l=0,c=!1,h,f;if(f=n.input.charCodeAt(n.position),f===124)i=!1;else if(f===62)i=!0;else return!1;for(n.kind="scalar",n.result="";f!==0;)if(f=n.input.charCodeAt(++n.position),f===43||f===45)Yl===r?r=f===43?md:ag:He(n,"repeat of a chomping mode identifier");else if((h=fg(f))>=0)h===0?He(n,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?He(n,"repeat of an indentation width identifier"):(a=e+h-1,o=!0);else break;if(Oi(f)){do f=n.input.charCodeAt(++n.position);while(Oi(f));if(f===35)do f=n.input.charCodeAt(++n.position);while(!Bn(f)&&f!==0)}for(;f!==0;){for(nc(n),n.lineIndent=0,f=n.input.charCodeAt(n.position);(!o||n.lineIndent<a)&&f===32;)n.lineIndent++,f=n.input.charCodeAt(++n.position);if(!o&&n.lineIndent>a&&(a=n.lineIndent),Bn(f)){l++;continue}if(n.lineIndent<a){r===md?n.result+=Lt.repeat(`
`,s?1+l:l):r===Yl&&s&&(n.result+=`
`);break}for(i?Oi(f)?(c=!0,n.result+=Lt.repeat(`
`,s?1+l:l)):c?(c=!1,n.result+=Lt.repeat(`
`,l+1)):l===0?s&&(n.result+=" "):n.result+=Lt.repeat(`
`,l):n.result+=Lt.repeat(`
`,s?1+l:l),s=!0,o=!0,l=0,t=n.position;!Bn(f)&&f!==0;)f=n.input.charCodeAt(++n.position);pi(n,t,n.position,!1)}return!0}function vd(n,e){var t,i=n.tag,r=n.anchor,s=[],o,a=!1,l;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=s),l=n.input.charCodeAt(n.position);l!==0&&(n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,He(n,"tab characters must not be used in indentation")),!(l!==45||(o=n.input.charCodeAt(n.position+1),!rn(o))));){if(a=!0,n.position++,Rt(n,!0,-1)&&n.lineIndent<=e){s.push(null),l=n.input.charCodeAt(n.position);continue}if(t=n.line,or(n,e,Kd,!1,!0),s.push(n.result),Rt(n,!0,-1),l=n.input.charCodeAt(n.position),(n.line===t||n.lineIndent>e)&&l!==0)He(n,"bad indentation of a sequence entry");else if(n.lineIndent<e)break}return a?(n.tag=i,n.anchor=r,n.kind="sequence",n.result=s,!0):!1}function bg(n,e,t){var i,r,s,o,a,l,c=n.tag,h=n.anchor,f={},d=Object.create(null),u=null,m=null,_=null,p=!1,g=!1,S;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=f),S=n.input.charCodeAt(n.position);S!==0;){if(!p&&n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,He(n,"tab characters must not be used in indentation")),i=n.input.charCodeAt(n.position+1),s=n.line,(S===63||S===58)&&rn(i))S===63?(p&&(sr(n,f,d,u,m,null,o,a,l),u=m=_=null),g=!0,p=!0,r=!0):p?(p=!1,r=!0):He(n,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),n.position+=1,S=i;else{if(o=n.line,a=n.lineStart,l=n.position,!or(n,t,Jd,!1,!0))break;if(n.line===s){for(S=n.input.charCodeAt(n.position);Oi(S);)S=n.input.charCodeAt(++n.position);if(S===58)S=n.input.charCodeAt(++n.position),rn(S)||He(n,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(sr(n,f,d,u,m,null,o,a,l),u=m=_=null),g=!0,p=!1,r=!1,u=n.tag,m=n.result;else if(g)He(n,"can not read an implicit mapping pair; a colon is missed");else return n.tag=c,n.anchor=h,!0}else if(g)He(n,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.tag=c,n.anchor=h,!0}if((n.line===s||n.lineIndent>e)&&(p&&(o=n.line,a=n.lineStart,l=n.position),or(n,e,yo,!0,r)&&(p?m=n.result:_=n.result),p||(sr(n,f,d,u,m,_,o,a,l),u=m=_=null),Rt(n,!0,-1),S=n.input.charCodeAt(n.position)),(n.line===s||n.lineIndent>e)&&S!==0)He(n,"bad indentation of a mapping entry");else if(n.lineIndent<e)break}return p&&sr(n,f,d,u,m,null,o,a,l),g&&(n.tag=c,n.anchor=h,n.kind="mapping",n.result=f),g}function Mg(n){var e,t=!1,i=!1,r,s,o;if(o=n.input.charCodeAt(n.position),o!==33)return!1;if(n.tag!==null&&He(n,"duplication of a tag property"),o=n.input.charCodeAt(++n.position),o===60?(t=!0,o=n.input.charCodeAt(++n.position)):o===33?(i=!0,r="!!",o=n.input.charCodeAt(++n.position)):r="!",e=n.position,t){do o=n.input.charCodeAt(++n.position);while(o!==0&&o!==62);n.position<n.length?(s=n.input.slice(e,n.position),o=n.input.charCodeAt(++n.position)):He(n,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!rn(o);)o===33&&(i?He(n,"tag suffix cannot contain exclamation marks"):(r=n.input.slice(e-1,n.position+1),jd.test(r)||He(n,"named tag handle cannot contain such characters"),i=!0,e=n.position+1)),o=n.input.charCodeAt(++n.position);s=n.input.slice(e,n.position),hg.test(s)&&He(n,"tag suffix cannot contain flow indicator characters")}s&&!Qd.test(s)&&He(n,"tag name cannot contain such characters: "+s);try{s=decodeURIComponent(s)}catch{He(n,"tag name is malformed: "+s)}return t?n.tag=s:mi.call(n.tagMap,r)?n.tag=n.tagMap[r]+s:r==="!"?n.tag="!"+s:r==="!!"?n.tag="tag:yaml.org,2002:"+s:He(n,'undeclared tag handle "'+r+'"'),!0}function Sg(n){var e,t;if(t=n.input.charCodeAt(n.position),t!==38)return!1;for(n.anchor!==null&&He(n,"duplication of an anchor property"),t=n.input.charCodeAt(++n.position),e=n.position;t!==0&&!rn(t)&&!rr(t);)t=n.input.charCodeAt(++n.position);return n.position===e&&He(n,"name of an anchor node must contain at least one character"),n.anchor=n.input.slice(e,n.position),!0}function wg(n){var e,t,i;if(i=n.input.charCodeAt(n.position),i!==42)return!1;for(i=n.input.charCodeAt(++n.position),e=n.position;i!==0&&!rn(i)&&!rr(i);)i=n.input.charCodeAt(++n.position);return n.position===e&&He(n,"name of an alias node must contain at least one character"),t=n.input.slice(e,n.position),mi.call(n.anchorMap,t)||He(n,'unidentified alias "'+t+'"'),n.result=n.anchorMap[t],Rt(n,!0,-1),!0}function or(n,e,t,i,r){var s,o,a,l=1,c=!1,h=!1,f,d,u,m,_,p;if(n.listener!==null&&n.listener("open",n),n.tag=null,n.anchor=null,n.kind=null,n.result=null,s=o=a=yo===t||Kd===t,i&&Rt(n,!0,-1)&&(c=!0,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)),l===1)for(;Mg(n)||Sg(n);)Rt(n,!0,-1)?(c=!0,a=s,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)):a=!1;if(a&&(a=c||r),(l===1||yo===t)&&(xo===t||Jd===t?_=e:_=e+1,p=n.position-n.lineStart,l===1?a&&(vd(n,p)||bg(n,p,_))||yg(n,_)?h=!0:(o&&vg(n,_)||_g(n,_)||xg(n,_)?h=!0:wg(n)?(h=!0,(n.tag!==null||n.anchor!==null)&&He(n,"alias node should not have any properties")):gg(n,_,xo===t)&&(h=!0,n.tag===null&&(n.tag="?")),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):l===0&&(h=a&&vd(n,p))),n.tag===null)n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);else if(n.tag==="?"){for(n.result!==null&&n.kind!=="scalar"&&He(n,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+n.kind+'"'),f=0,d=n.implicitTypes.length;f<d;f+=1)if(m=n.implicitTypes[f],m.resolve(n.result)){n.result=m.construct(n.result),n.tag=m.tag,n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);break}}else if(n.tag!=="!"){if(mi.call(n.typeMap[n.kind||"fallback"],n.tag))m=n.typeMap[n.kind||"fallback"][n.tag];else for(m=null,u=n.typeMap.multi[n.kind||"fallback"],f=0,d=u.length;f<d;f+=1)if(n.tag.slice(0,u[f].tag.length)===u[f].tag){m=u[f];break}m||He(n,"unknown tag !<"+n.tag+">"),n.result!==null&&m.kind!==n.kind&&He(n,"unacceptable node kind for !<"+n.tag+'> tag; it should be "'+m.kind+'", not "'+n.kind+'"'),m.resolve(n.result,n.tag)?(n.result=m.construct(n.result,n.tag),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):He(n,"cannot resolve a node with !<"+n.tag+"> explicit tag")}return n.listener!==null&&n.listener("close",n),n.tag!==null||n.anchor!==null||h}function Eg(n){var e=n.position,t,i,r,s=!1,o;for(n.version=null,n.checkLineBreaks=n.legacy,n.tagMap=Object.create(null),n.anchorMap=Object.create(null);(o=n.input.charCodeAt(n.position))!==0&&(Rt(n,!0,-1),o=n.input.charCodeAt(n.position),!(n.lineIndent>0||o!==37));){for(s=!0,o=n.input.charCodeAt(++n.position),t=n.position;o!==0&&!rn(o);)o=n.input.charCodeAt(++n.position);for(i=n.input.slice(t,n.position),r=[],i.length<1&&He(n,"directive name must not be less than one character in length");o!==0;){for(;Oi(o);)o=n.input.charCodeAt(++n.position);if(o===35){do o=n.input.charCodeAt(++n.position);while(o!==0&&!Bn(o));break}if(Bn(o))break;for(t=n.position;o!==0&&!rn(o);)o=n.input.charCodeAt(++n.position);r.push(n.input.slice(t,n.position))}o!==0&&nc(n),mi.call(xd,i)?xd[i](n,i,r):vo(n,'unknown document directive "'+i+'"')}if(Rt(n,!0,-1),n.lineIndent===0&&n.input.charCodeAt(n.position)===45&&n.input.charCodeAt(n.position+1)===45&&n.input.charCodeAt(n.position+2)===45?(n.position+=3,Rt(n,!0,-1)):s&&He(n,"directives end mark is expected"),or(n,n.lineIndent-1,yo,!1,!0),Rt(n,!0,-1),n.checkLineBreaks&&cg.test(n.input.slice(e,n.position))&&vo(n,"non-ASCII line breaks are interpreted as content"),n.documents.push(n.result),n.position===n.lineStart&&So(n)){n.input.charCodeAt(n.position)===46&&(n.position+=3,Rt(n,!0,-1));return}if(n.position<n.length-1)He(n,"end of the stream or a document separator is expected");else return}function ru(n,e){n=String(n),e=e||{},n.length!==0&&(n.charCodeAt(n.length-1)!==10&&n.charCodeAt(n.length-1)!==13&&(n+=`
`),n.charCodeAt(0)===65279&&(n=n.slice(1)));var t=new mg(n,e),i=n.indexOf("\0");for(i!==-1&&(t.position=i,He(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)Eg(t);return t.documents}function Ag(n,e,t){e!==null&&typeof e=="object"&&typeof t>"u"&&(t=e,e=null);var i=ru(n,t);if(typeof e!="function")return i;for(var r=0,s=i.length;r<s;r+=1)e(i[r])}function Tg(n,e){var t=ru(n,e);if(t.length!==0){if(t.length===1)return t[0];throw new Kt("expected a single document in the stream, but found more")}}var Cg=Ag,Ig=Tg,su={loadAll:Cg,load:Ig},ou=Object.prototype.toString,au=Object.prototype.hasOwnProperty,rc=65279,Rg=9,ss=10,Pg=13,Lg=32,Ng=33,Dg=34,Jl=35,Fg=37,Ug=38,Og=39,Bg=42,lu=44,kg=45,bo=58,zg=61,Hg=62,Vg=63,Gg=64,cu=91,hu=93,Wg=96,du=123,$g=124,uu=125,$t={};$t[0]="\\0";$t[7]="\\a";$t[8]="\\b";$t[9]="\\t";$t[10]="\\n";$t[11]="\\v";$t[12]="\\f";$t[13]="\\r";$t[27]="\\e";$t[34]='\\"';$t[92]="\\\\";$t[133]="\\N";$t[160]="\\_";$t[8232]="\\L";$t[8233]="\\P";var Xg=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],qg=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function Yg(n,e){var t,i,r,s,o,a,l;if(e===null)return{};for(t={},i=Object.keys(e),r=0,s=i.length;r<s;r+=1)o=i[r],a=String(e[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),l=n.compiledTypeMap.fallback[o],l&&au.call(l.styleAliases,a)&&(a=l.styleAliases[a]),t[o]=a;return t}function Zg(n){var e,t,i;if(e=n.toString(16).toUpperCase(),n<=255)t="x",i=2;else if(n<=65535)t="u",i=4;else if(n<=4294967295)t="U",i=8;else throw new Kt("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Lt.repeat("0",i-e.length)+e}var Jg=1,os=2;function Kg(n){this.schema=n.schema||tc,this.indent=Math.max(1,n.indent||2),this.noArrayIndent=n.noArrayIndent||!1,this.skipInvalid=n.skipInvalid||!1,this.flowLevel=Lt.isNothing(n.flowLevel)?-1:n.flowLevel,this.styleMap=Yg(this.schema,n.styles||null),this.sortKeys=n.sortKeys||!1,this.lineWidth=n.lineWidth||80,this.noRefs=n.noRefs||!1,this.noCompatMode=n.noCompatMode||!1,this.condenseFlow=n.condenseFlow||!1,this.quotingType=n.quotingType==='"'?os:Jg,this.forceQuotes=n.forceQuotes||!1,this.replacer=typeof n.replacer=="function"?n.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function bd(n,e){for(var t=Lt.repeat(" ",e),i=0,r=-1,s="",o,a=n.length;i<a;)r=n.indexOf(`
`,i),r===-1?(o=n.slice(i),i=a):(o=n.slice(i,r+1),i=r+1),o.length&&o!==`
`&&(s+=t),s+=o;return s}function Kl(n,e){return`
`+Lt.repeat(" ",n.indent*e)}function jg(n,e){var t,i,r;for(t=0,i=n.implicitTypes.length;t<i;t+=1)if(r=n.implicitTypes[t],r.resolve(e))return!0;return!1}function Mo(n){return n===Lg||n===Rg}function as(n){return 32<=n&&n<=126||161<=n&&n<=55295&&n!==8232&&n!==8233||57344<=n&&n<=65533&&n!==rc||65536<=n&&n<=1114111}function Md(n){return as(n)&&n!==rc&&n!==Pg&&n!==ss}function Sd(n,e,t){var i=Md(n),r=i&&!Mo(n);return(t?i:i&&n!==lu&&n!==cu&&n!==hu&&n!==du&&n!==uu)&&n!==Jl&&!(e===bo&&!r)||Md(e)&&!Mo(e)&&n===Jl||e===bo&&r}function Qg(n){return as(n)&&n!==rc&&!Mo(n)&&n!==kg&&n!==Vg&&n!==bo&&n!==lu&&n!==cu&&n!==hu&&n!==du&&n!==uu&&n!==Jl&&n!==Ug&&n!==Bg&&n!==Ng&&n!==$g&&n!==zg&&n!==Hg&&n!==Og&&n!==Dg&&n!==Fg&&n!==Gg&&n!==Wg}function e0(n){return!Mo(n)&&n!==bo}function is(n,e){var t=n.charCodeAt(e),i;return t>=55296&&t<=56319&&e+1<n.length&&(i=n.charCodeAt(e+1),i>=56320&&i<=57343)?(t-55296)*1024+i-56320+65536:t}function fu(n){var e=/^\n* /;return e.test(n)}var pu=1,jl=2,mu=3,gu=4,ir=5;function t0(n,e,t,i,r,s,o,a){var l,c=0,h=null,f=!1,d=!1,u=i!==-1,m=-1,_=Qg(is(n,0))&&e0(is(n,n.length-1));if(e||o)for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=is(n,l),!as(c))return ir;_=_&&Sd(c,h,a),h=c}else{for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=is(n,l),c===ss)f=!0,u&&(d=d||l-m-1>i&&n[m+1]!==" ",m=l);else if(!as(c))return ir;_=_&&Sd(c,h,a),h=c}d=d||u&&l-m-1>i&&n[m+1]!==" "}return!f&&!d?_&&!o&&!r(n)?pu:s===os?ir:jl:t>9&&fu(n)?ir:o?s===os?ir:jl:d?gu:mu}function n0(n,e,t,i,r){n.dump=(function(){if(e.length===0)return n.quotingType===os?'""':"''";if(!n.noCompatMode&&(Xg.indexOf(e)!==-1||qg.test(e)))return n.quotingType===os?'"'+e+'"':"'"+e+"'";var s=n.indent*Math.max(1,t),o=n.lineWidth===-1?-1:Math.max(Math.min(n.lineWidth,40),n.lineWidth-s),a=i||n.flowLevel>-1&&t>=n.flowLevel;function l(c){return jg(n,c)}switch(t0(e,a,n.indent,o,l,n.quotingType,n.forceQuotes&&!i,r)){case pu:return e;case jl:return"'"+e.replace(/'/g,"''")+"'";case mu:return"|"+wd(e,n.indent)+Ed(bd(e,s));case gu:return">"+wd(e,n.indent)+Ed(bd(i0(e,o),s));case ir:return'"'+r0(e)+'"';default:throw new Kt("impossible error: invalid scalar style")}})()}function wd(n,e){var t=fu(n)?String(e):"",i=n[n.length-1]===`
`,r=i&&(n[n.length-2]===`
`||n===`
`),s=r?"+":i?"":"-";return t+s+`
`}function Ed(n){return n[n.length-1]===`
`?n.slice(0,-1):n}function i0(n,e){for(var t=/(\n+)([^\n]*)/g,i=(function(){var c=n.indexOf(`
`);return c=c!==-1?c:n.length,t.lastIndex=c,Ad(n.slice(0,c),e)})(),r=n[0]===`
`||n[0]===" ",s,o;o=t.exec(n);){var a=o[1],l=o[2];s=l[0]===" ",i+=a+(!r&&!s&&l!==""?`
`:"")+Ad(l,e),r=s}return i}function Ad(n,e){if(n===""||n[0]===" ")return n;for(var t=/ [^ ]/g,i,r=0,s,o=0,a=0,l="";i=t.exec(n);)a=i.index,a-r>e&&(s=o>r?o:a,l+=`
`+n.slice(r,s),r=s+1),o=a;return l+=`
`,n.length-r>e&&o>r?l+=n.slice(r,o)+`
`+n.slice(o+1):l+=n.slice(r),l.slice(1)}function r0(n){for(var e="",t=0,i,r=0;r<n.length;t>=65536?r+=2:r++)t=is(n,r),i=$t[t],!i&&as(t)?(e+=n[r],t>=65536&&(e+=n[r+1])):e+=i||Zg(t);return e}function s0(n,e,t){var i="",r=n.tag,s,o,a;for(s=0,o=t.length;s<o;s+=1)a=t[s],n.replacer&&(a=n.replacer.call(t,String(s),a)),(jn(n,e,a,!1,!1)||typeof a>"u"&&jn(n,e,null,!1,!1))&&(i!==""&&(i+=","+(n.condenseFlow?"":" ")),i+=n.dump);n.tag=r,n.dump="["+i+"]"}function Td(n,e,t,i){var r="",s=n.tag,o,a,l;for(o=0,a=t.length;o<a;o+=1)l=t[o],n.replacer&&(l=n.replacer.call(t,String(o),l)),(jn(n,e+1,l,!0,!0,!1,!0)||typeof l>"u"&&jn(n,e+1,null,!0,!0,!1,!0))&&((!i||r!=="")&&(r+=Kl(n,e)),n.dump&&ss===n.dump.charCodeAt(0)?r+="-":r+="- ",r+=n.dump);n.tag=s,n.dump=r||"[]"}function o0(n,e,t){var i="",r=n.tag,s=Object.keys(t),o,a,l,c,h;for(o=0,a=s.length;o<a;o+=1)h="",i!==""&&(h+=", "),n.condenseFlow&&(h+='"'),l=s[o],c=t[l],n.replacer&&(c=n.replacer.call(t,l,c)),jn(n,e,l,!1,!1)&&(n.dump.length>1024&&(h+="? "),h+=n.dump+(n.condenseFlow?'"':"")+":"+(n.condenseFlow?"":" "),jn(n,e,c,!1,!1)&&(h+=n.dump,i+=h));n.tag=r,n.dump="{"+i+"}"}function a0(n,e,t,i){var r="",s=n.tag,o=Object.keys(t),a,l,c,h,f,d;if(n.sortKeys===!0)o.sort();else if(typeof n.sortKeys=="function")o.sort(n.sortKeys);else if(n.sortKeys)throw new Kt("sortKeys must be a boolean or a function");for(a=0,l=o.length;a<l;a+=1)d="",(!i||r!=="")&&(d+=Kl(n,e)),c=o[a],h=t[c],n.replacer&&(h=n.replacer.call(t,c,h)),jn(n,e+1,c,!0,!0,!0)&&(f=n.tag!==null&&n.tag!=="?"||n.dump&&n.dump.length>1024,f&&(n.dump&&ss===n.dump.charCodeAt(0)?d+="?":d+="? "),d+=n.dump,f&&(d+=Kl(n,e)),jn(n,e+1,h,!0,f)&&(n.dump&&ss===n.dump.charCodeAt(0)?d+=":":d+=": ",d+=n.dump,r+=d));n.tag=s,n.dump=r||"{}"}function Cd(n,e,t){var i,r,s,o,a,l;for(r=t?n.explicitTypes:n.implicitTypes,s=0,o=r.length;s<o;s+=1)if(a=r[s],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof e=="object"&&e instanceof a.instanceOf)&&(!a.predicate||a.predicate(e))){if(t?a.multi&&a.representName?n.tag=a.representName(e):n.tag=a.tag:n.tag="?",a.represent){if(l=n.styleMap[a.tag]||a.defaultStyle,ou.call(a.represent)==="[object Function]")i=a.represent(e,l);else if(au.call(a.represent,l))i=a.represent[l](e,l);else throw new Kt("!<"+a.tag+'> tag resolver accepts not "'+l+'" style');n.dump=i}return!0}return!1}function jn(n,e,t,i,r,s,o){n.tag=null,n.dump=t,Cd(n,t,!1)||Cd(n,t,!0);var a=ou.call(n.dump),l=i,c;i&&(i=n.flowLevel<0||n.flowLevel>e);var h=a==="[object Object]"||a==="[object Array]",f,d;if(h&&(f=n.duplicates.indexOf(t),d=f!==-1),(n.tag!==null&&n.tag!=="?"||d||n.indent!==2&&e>0)&&(r=!1),d&&n.usedDuplicates[f])n.dump="*ref_"+f;else{if(h&&d&&!n.usedDuplicates[f]&&(n.usedDuplicates[f]=!0),a==="[object Object]")i&&Object.keys(n.dump).length!==0?(a0(n,e,n.dump,r),d&&(n.dump="&ref_"+f+n.dump)):(o0(n,e,n.dump),d&&(n.dump="&ref_"+f+" "+n.dump));else if(a==="[object Array]")i&&n.dump.length!==0?(n.noArrayIndent&&!o&&e>0?Td(n,e-1,n.dump,r):Td(n,e,n.dump,r),d&&(n.dump="&ref_"+f+n.dump)):(s0(n,e,n.dump),d&&(n.dump="&ref_"+f+" "+n.dump));else if(a==="[object String]")n.tag!=="?"&&n0(n,n.dump,e,s,l);else{if(a==="[object Undefined]")return!1;if(n.skipInvalid)return!1;throw new Kt("unacceptable kind of an object to dump "+a)}n.tag!==null&&n.tag!=="?"&&(c=encodeURI(n.tag[0]==="!"?n.tag.slice(1):n.tag).replace(/!/g,"%21"),n.tag[0]==="!"?c="!"+c:c.slice(0,18)==="tag:yaml.org,2002:"?c="!!"+c.slice(18):c="!<"+c+">",n.dump=c+" "+n.dump)}return!0}function l0(n,e){var t=[],i=[],r,s;for(Ql(n,t,i),r=0,s=i.length;r<s;r+=1)e.duplicates.push(t[i[r]]);e.usedDuplicates=new Array(s)}function Ql(n,e,t){var i,r,s;if(n!==null&&typeof n=="object")if(r=e.indexOf(n),r!==-1)t.indexOf(r)===-1&&t.push(r);else if(e.push(n),Array.isArray(n))for(r=0,s=n.length;r<s;r+=1)Ql(n[r],e,t);else for(i=Object.keys(n),r=0,s=i.length;r<s;r+=1)Ql(n[i[r]],e,t)}function c0(n,e){e=e||{};var t=new Kg(e);t.noRefs||l0(n,t);var i=n;return t.replacer&&(i=t.replacer.call({"":i},"",i)),jn(t,0,i,!0,!0)?t.dump+`
`:""}var h0=c0,d0={dump:h0};function sc(n,e){return function(){throw new Error("Function yaml."+n+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var u0=zt,f0=Pd,p0=Fd,m0=zd,g0=Hd,_0=tc,x0=su.load,y0=su.loadAll,v0=d0.dump,b0=Kt,M0={binary:Xd,float:kd,map:Dd,null:Ud,pairs:Yd,set:Zd,timestamp:Wd,bool:Od,int:Bd,merge:$d,omap:qd,seq:Nd,str:Ld},S0=sc("safeLoad","load"),w0=sc("safeLoadAll","loadAll"),E0=sc("safeDump","dump"),ls={Type:u0,Schema:f0,FAILSAFE_SCHEMA:p0,JSON_SCHEMA:m0,CORE_SCHEMA:g0,DEFAULT_SCHEMA:_0,load:x0,loadAll:y0,dump:v0,YAMLException:b0,types:M0,safeLoad:S0,safeLoadAll:w0,safeDump:E0};function A0(n,e={}){if(typeof n!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??dt.maxFileBytes;if(t>i)throw new Error(`YAML file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=ls.load(n,{schema:ls.JSON_SCHEMA})}catch(l){throw new Error(`Invalid YAML syntax: ${l.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let s=ns(r),o=e.migrateLegacy!==!1?go(s):s,a=ln(o);return{plan:o,validation:a}}function _u(n){return ls.dump(n,{schema:ls.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function xu(n,e={}){if(typeof n!="string")throw new Error("Plan input must be a string.");let t=n.trim();if(t.startsWith("{"))try{let r=JSON.parse(t),s=ns(r),o=e.migrateLegacy!==!1?go(s):s;return{format:"json",plan:o,validation:ln(o)}}catch{}return{format:"yaml",...A0(n,e)}}var Qu=0,$c=1,ef=2;var qs=1,Fa=2,Hr=3,Xn=0,tn=1,qn=2,Yn=0,Vr=1,Xc=2,qc=3,Yc=4,tf=5;var Xi=100,nf=101,rf=102,sf=103,of=104,af=200,lf=201,cf=202,hf=203,Zc=204,Jc=205,df=206,uf=207,ff=208,pf=209,mf=210,gf=211,_f=212,xf=213,yf=214,jo=0,Qo=1,ea=2,Sr=3,ta=4,na=5,ia=6,ra=7,Kc=0,vf=1,bf=2,Cn=0,jc=1,Qc=2,eh=3,Ys=4,th=5,nh=6,ih=7;var rh=300,Ti=301,qi=302,Ua=303,Oa=304,Zs=306,wr=1e3,zn=1001,sa=1002,Ot=1003,Mf=1004;var Js=1005;var Vt=1006,Ba=1007;var Ci=1008;var an=1009,sh=1010,oh=1011,Gr=1012,ka=1013,In=1014,Rn=1015,Pn=1016,za=1017,Ha=1018,Wr=1020,ah=35902,lh=35899,ch=1021,hh=1022,vn=1023,Vn=1026,Ii=1027,dh=1028,Va=1029,Ri=1030,Ga=1031;var Wa=1033,Ks=33776,js=33777,Qs=33778,eo=33779,$a=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,Ka=37496,ja=37488,Qa=37489,to=37490,el=37491,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,dl=37818,ul=37819,fl=37820,pl=37821,ml=36492,gl=36494,_l=36495,xl=36283,yl=36284,no=36285,vl=36286;var xs=2300,oa=2301,Jo=2302,Lc=2303,Nc=2400,Dc=2401,Fc=2402;var Sf=3200;var bl=0,wf=1,ci="",Qt="srgb",ys="srgb-linear",vs="linear",ut="srgb";var Ko=7680;var Ef=519,Af=512,Tf=513,Cf=514,Ml=515,If=516,Rf=517,Sl=518,Pf=519,Lf=35044;var uh="300 es",Tn=2e3,Er=2001;function T0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function C0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=bs("canvas");return n.style.display="block",n}var yu={},Ar=null;function fh(...n){let e="THREE."+n.shift();Ar?Ar("log",e,...n):console.log(e,...n)}function Df(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Df(n);let e="THREE."+n.shift();if(Ar)Ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Df(n);let e="THREE."+n.shift();if(Ar)Ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vi(...n){let e=n.join(" ");e in yu||(yu[e]=!0,We(...n))}function Ff(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Uf={[jo]:Qo,[ea]:ia,[ta]:ra,[Sr]:na,[Qo]:jo,[ia]:ea,[ra]:ta,[na]:Sr},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,br=Math.PI/180,Tr=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function I0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function R0(n,e,t){return n!==e?(t-n)/(e-n):0}function ms(n,e,t){return(1-t)*n+t*e}function P0(n,e,t,i){return ms(n,e,1-Math.exp(-t*i))}function L0(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function N0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function D0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function F0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function U0(n,e){return n+Math.random()*(e-n)}function O0(n){return n*(.5-Math.random())}function B0(n){n!==void 0&&(vu=n);let e=vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k0(n){return n*br}function z0(n){return n*Tr}function H0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function V0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function W0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),u=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Pi={DEG2RAD:br,RAD2DEG:Tr,generateUUID:Yi,clamp:nt,euclideanModulo:ph,mapLinear:I0,inverseLerp:R0,lerp:ms,damp:P0,pingpong:L0,smoothstep:N0,smootherstep:D0,randInt:F0,randFloat:U0,randFloatSpread:O0,seededRandom:B0,degToRad:k0,radToDeg:z0,isPowerOfTwo:H0,ceilPowerOfTwo:V0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:W0,normalize:jt,denormalize:vr},ye=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],u=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*_;p<0&&(d=-d,u=-u,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let S=Math.acos(p),y=Math.sin(S);g=Math.sin(g*S)/y,a=Math.sin(a*S)/y,l=l*g+d*a,c=c*g+u*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+m*a,f=f*g+_*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*u-c*d,e[t+1]=l*m+h*d+c*f-a*u,e[t+2]=c*m+h*u+a*d-l*f,e[t+3]=h*m-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),u=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new D,bu=new Wn,Ye=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],_=r[0],p=r[3],g=r[6],S=r[1],y=r[4],b=r[7],w=r[2],E=r[5],M=r[8];return s[0]=o*_+a*S+l*w,s[3]=o*p+a*y+l*E,s[6]=o*g+a*b+l*M,s[1]=c*_+h*S+f*w,s[4]=c*p+h*y+f*E,s[7]=c*g+h*b+f*M,s[2]=d*_+u*S+m*w,s[5]=d*p+u*y+m*E,s[8]=d*g+u*b+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,u=c*s-o*l,m=t*f+i*d+r*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Ye,Mu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){let n={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?vs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ys]:{primaries:e,whitePoint:i,transfer:vs,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var st=$0();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=bs("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=si(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lc(r[o].image)):s.push(lc(r[o]))}else s=lc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var q0=0,cc=new D,en=class n extends Gn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zn,r=zn,s=Vt,o=Ci,a=vn,l=an,c=n.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Yi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=rh;en.DEFAULT_ANISOTROPY=1;var At=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(u+1)/2,w=(g+1)/2,E=(h+d)/4,M=(f+_)/4,x=(m+p)/4;return y>b&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=M/i):b>w?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=E/r,s=x/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=M/s,r=x/s),this.set(i,r,s,t),this}let S=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(f-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends Gn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new en(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends la{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ms=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,h,f,d,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,d,u,m,_,p)}set(e,t,i,r,s,o,a,l,c,h,f,d,u,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,u=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,m=c*h,_=c*f;t[0]=d+_*a,t[4]=m*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,m=c*h,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-u,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=u*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*f,t[8]=m*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+m,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*l,u=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=o*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,i){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(i,cn),gi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(i,cn)),gi.normalize(),wo.crossVectors(cn,gi),r[0]=gi.x,r[4]=wo.x,r[8]=cn.x,r[1]=gi.y,r[5]=wo.y,r[9]=cn.y,r[2]=gi.z,r[6]=wo.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],_=i[6],p=i[10],g=i[14],S=i[3],y=i[7],b=i[11],w=i[15],E=r[0],M=r[4],x=r[8],T=r[12],I=r[1],N=r[5],U=r[9],R=r[13],L=r[2],B=r[6],W=r[10],$=r[14],se=r[3],X=r[7],Q=r[11],ie=r[15];return s[0]=o*E+a*I+l*L+c*se,s[4]=o*M+a*N+l*B+c*X,s[8]=o*x+a*U+l*W+c*Q,s[12]=o*T+a*R+l*$+c*ie,s[1]=h*E+f*I+d*L+u*se,s[5]=h*M+f*N+d*B+u*X,s[9]=h*x+f*U+d*W+u*Q,s[13]=h*T+f*R+d*$+u*ie,s[2]=m*E+_*I+p*L+g*se,s[6]=m*M+_*N+p*B+g*X,s[10]=m*x+_*U+p*W+g*Q,s[14]=m*T+_*R+p*$+g*ie,s[3]=S*E+y*I+b*L+w*se,s[7]=S*M+y*N+b*B+w*X,s[11]=S*x+y*U+b*W+w*Q,s[15]=S*T+y*R+b*$+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],_=e[7],p=e[11],g=e[15],S=l*u-c*d,y=a*u-c*f,b=a*d-l*f,w=o*u-c*h,E=o*d-l*h,M=o*f-a*h;return t*(_*S-p*y+g*b)-i*(m*S-p*w+g*E)+r*(m*y-_*w+g*M)-s*(m*b-_*E+p*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],_=e[13],p=e[14],g=e[15],S=t*a-i*o,y=t*l-r*o,b=t*c-s*o,w=i*l-r*a,E=i*c-s*a,M=r*c-s*l,x=h*_-f*m,T=h*p-d*m,I=h*g-u*m,N=f*p-d*_,U=f*g-u*_,R=d*g-u*p,L=S*R-y*U+b*N+w*I-E*T+M*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(a*R-l*U+c*N)*B,e[1]=(r*U-i*R-s*N)*B,e[2]=(_*M-p*E+g*w)*B,e[3]=(d*E-f*M-u*w)*B,e[4]=(l*I-o*R-c*T)*B,e[5]=(t*R-r*I+s*T)*B,e[6]=(p*b-m*M-g*y)*B,e[7]=(h*M-d*b+u*y)*B,e[8]=(o*U-a*I+c*x)*B,e[9]=(i*I-t*U-s*x)*B,e[10]=(m*E-_*b+g*S)*B,e[11]=(f*b-h*E-u*S)*B,e[12]=(a*T-o*N-l*x)*B,e[13]=(t*N-i*T+r*x)*B,e[14]=(_*y-m*w-p*S)*B,e[15]=(h*w-f*y+d*S)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,d=s*c,u=s*h,m=s*f,_=o*h,p=o*f,g=a*f,S=l*c,y=l*h,b=l*f,w=i.x,E=i.y,M=i.z;return r[0]=(1-(_+g))*w,r[1]=(u+b)*w,r[2]=(m-y)*w,r[3]=0,r[4]=(u-b)*E,r[5]=(1-(d+g))*E,r[6]=(p+S)*E,r[7]=0,r[8]=(m+y)*M,r[9]=(p-S)*M,r[10]=(1-(d+_))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),l=lr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),wn.copy(this);let c=1/o,h=1/a,f=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,t.setFromRotationMatrix(wn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Tn,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Tn)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Er)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),u=-(i+r)/(i-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Tn)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Er)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new D,wn=new vt,Y0=new D(0,0,0),Z0=new D(1,1,1),gi=new D,wo=new D,cn=new D,wu=new vt,Eu=new Wn,oi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,Au=new D,cr=new Wn,Qn=new vt,Eo=new D,cs=new D,K0=new D,j0=new Wn,Tu=new D(1,0,0),Cu=new D(0,1,0),Iu=new D(0,0,1),Ru={type:"added"},Q0={type:"removed"},hr={type:"childadded",child:null},hc={type:"childremoved",child:null},Gt=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new oi,i=new Wn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ye}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(cs,Eo,this.up):Qn.lookAt(Eo,cs,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(Qn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),hr.child=e,this.dispatchEvent(hr),hr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,j0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new D(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e_={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=ph(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=dc(o,s,e+1/3),this.g=dc(o,s,e),this.b=dc(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return st.workingToColorSpace(qt.copy(this),e),Math.round(nt(qt.r*255,0,255))*65536+Math.round(nt(qt.g*255,0,255))*256+Math.round(nt(qt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,s=qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Qt){st.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Ao);let i=ms(_i.h,Ao.h,t),r=ms(_i.s,Ao.s,t),s=ms(_i.l,Ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ze;Ze.NAMES=Of;var Ss=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new D,ei=new D,uc=new D,ti=new D,dr=new D,ur=new D,Pu=new D,fc=new D,pc=new D,mc=new D,gc=new At,_c=new At,xc=new At,ri=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),En.subVectors(e,t),r.cross(En);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){En.subVectors(r,t),ei.subVectors(i,t),uc.subVectors(e,t);let o=En.dot(En),a=En.dot(ei),l=En.dot(uc),c=ei.dot(ei),h=ei.dot(uc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gc,s.x),o.addScaledVector(_c,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(e,t,i,r){return En.subVectors(i,t),ei.subVectors(e,t),En.cross(ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),En.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;dr.subVectors(r,i),ur.subVectors(s,i),fc.subVectors(e,i);let l=dr.dot(fc),c=ur.dot(fc);if(l<=0&&c<=0)return t.copy(i);pc.subVectors(e,r);let h=dr.dot(pc),f=ur.dot(pc);if(h>=0&&f<=h)return t.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(dr,o);mc.subVectors(e,s);let u=dr.dot(mc),m=ur.dot(mc);if(m>=0&&u<=m)return t.copy(s);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ur,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return Pu.subVectors(s,r),a=(f-h)/(f-h+(u-m)),t.copy(r).addScaledVector(Pu,a);let g=1/(p+_+d);return o=_*g,a=d*g,t.copy(i).addScaledVector(dr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(s,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),Co.subVectors(this.max,hs),fr.subVectors(e.a,hs),pr.subVectors(e.b,hs),mr.subVectors(e.c,hs),xi.subVectors(pr,fr),yi.subVectors(mr,pr),Bi.subVectors(fr,mr);let t=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!yc(t,fr,pr,mr,Co)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,fr,pr,mr,Co))?!1:(Io.crossVectors(xi,yi),t=[Io.x,Io.y,Io.z],yc(t,fr,pr,mr,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new D,new D,new D,new D,new D,new D,new D,new D],An=new D,To=new $n,fr=new D,pr=new D,mr=new D,xi=new D,yi=new D,Bi=new D,hs=new D,Co=new D,Io=new D,ki=new D;function yc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ki.fromArray(n,s);let a=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pt=new D,Ro=new ye,t_=0,yn=class extends Gn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Es=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},n_=new $n,ds=new D,vc=new D,Gi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):n_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ds,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(vc)),this.expandByPoint(ds.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i_=0,xn=new vt,bc=new Gt,gr=new D,hn=new $n,us=new $n,Ut=new D,Bt=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T0(e)?Es:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(hn.min,us.min),hn.expandByPoint(Ut),Ut.addVectors(hn.max,us.max),hn.expandByPoint(Ut)):(hn.expandByPoint(us.min),hn.expandByPoint(us.max))}hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(e,c),Ut.add(gr)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new D,l[x]=new D;let c=new D,h=new D,f=new D,d=new ye,u=new ye,m=new ye,_=new D,p=new D;function g(x,T,I){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),d.fromBufferAttribute(s,x),u.fromBufferAttribute(s,T),m.fromBufferAttribute(s,I),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let N=1/(u.x*m.y-m.x*u.y);isFinite(N)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(N),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(N),a[x].add(_),a[T].add(_),a[I].add(_),l[x].add(p),l[T].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,T=S.length;x<T;++x){let I=S[x],N=I.start,U=I.count;for(let R=N,L=N+U;R<L;R+=3)g(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new D,b=new D,w=new D,E=new D;function M(x){w.fromBufferAttribute(r,x),E.copy(w);let T=a[x];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(E,T);let N=b.dot(l[x])<0?-1:1;o.setXYZW(x,y.x,y.y,y.z,N)}for(let x=0,T=S.length;x<T;++x){let I=S[x],N=I.start,U=I.count;for(let R=N,L=N+U;R<L;R+=3)M(e.getX(R+0)),M(e.getX(R+1)),M(e.getX(R+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new yn(d,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new D,r_=new D,s_=new Ye,dn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mc.subVectors(i,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Mc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||s_.getNormalMatrix(e),r=this.coplanarPoint(Mc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o_=0,ai=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Vr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new D,Sc=new D,Po=new D,Lo=new D,Pr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sc.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(Sc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=Lo.dot(this.direction),l=-Lo.dot(Po),c=Lo.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=s*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Sc).addScaledVector(Po,d),u}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),r=ii.dot(ii)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,d=e.y-o.y,u=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=i.x-o.x,S=i.y-o.y,y=i.z-o.z,b=Math.abs(l),w=Math.abs(c),E=Math.abs(h),M,x,T,I,N,U,R,L,B,W,$,se;if(b>=w&&b>=E?(T=l,U=f,B=m,se=g,l>=0?(M=c,x=h,I=d,N=u,R=_,L=p,W=S,$=y):(M=h,x=c,I=u,N=d,R=p,L=_,W=y,$=S)):w>=E?(T=c,U=d,B=_,se=S,c>=0?(M=h,x=l,I=u,N=f,R=p,L=m,W=y,$=g):(M=l,x=h,I=f,N=u,R=m,L=p,W=g,$=y)):(T=h,U=u,B=p,se=y,h>=0?(M=l,x=c,I=f,N=d,R=m,L=_,W=g,$=S):(M=c,x=l,I=d,N=f,R=_,L=m,W=S,$=g)),T===0)return null;let X=M/T,Q=x/T,ie=1/T,Le=I-X*U,Ce=N-Q*U,at=R-X*B,Je=L-Q*B,tt=W-X*se,j=$-Q*se,re=tt*Je-j*at,ve=Le*j-Ce*tt,$e=at*Ce-Je*Le;if(r){if(re<0||ve<0||$e<0)return null}else if((re<0||ve<0||$e<0)&&(re>0||ve>0||$e>0))return null;let be=re+ve+$e;if(be===0)return null;let Ve=ie*(re*U+ve*B+$e*se);return(be>0?Ve<0:Ve>0)?null:this.at(Ve/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lu=new vt,zi=new Pr,No=new Gi,Nu=new D,Do=new D,Fo=new D,Uo=new D,wc=new D,Oo=new D,Du=new D,Bo=new D,ft=class extends Gt{constructor(e=new Bt,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Oo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(wc.fromBufferAttribute(f,e),o?Oo.addScaledVector(wc,h):Oo.addScaledVector(wc.sub(t),h))}t.add(Oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(No.containsPoint(zi.origin)===!1&&(zi.intersectSphere(No,Nu)===null||zi.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Lu.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let b=S,w=y;b<w;b+=3){let E=a.getX(b),M=a.getX(b+1),x=a.getX(b+2);r=ko(this,g,e,i,c,h,f,E,M,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let S=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);r=ko(this,o,e,i,c,h,f,S,y,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let b=S,w=y;b<w;b+=3){let E=b,M=b+1,x=b+2;r=ko(this,g,e,i,c,h,f,E,M,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let S=p,y=p+1,b=p+2;r=ko(this,o,e,i,c,h,f,S,y,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function a_(n,e,t,i,r,s,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xn,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:n}}function ko(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Do),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Uo);let h=a_(n,e,t,i,Do,Fo,Uo,Du);if(h){let f=new D;ri.getBarycoord(Du,Do,Fo,Uo,f),r&&(h.uv=ri.getInterpolatedAttribute(r,a,l,c,f,new ye)),s&&(h.uv1=ri.getInterpolatedAttribute(s,a,l,c,f,new ye)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};ri.getNormal(Do,Fo,Uo,d.normal),h.face=d,h.barycoord=f}return h}var ha=class extends en{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Ot,h=Ot,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=new Gi,l_=new ye(.5,.5),zo=new D,Lr=class{constructor(e=new dn,t=new dn,i=new dn,r=new dn,s=new dn,o=new dn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],m=s[8],_=s[9],p=s[10],g=s[11],S=s[12],y=s[13],b=s[14],w=s[15];if(r[0].setComponents(c-o,u-h,g-m,w-S).normalize(),r[1].setComponents(c+o,u+h,g+m,w+S).normalize(),r[2].setComponents(c+a,u+f,g+_,w+y).normalize(),r[3].setComponents(c-a,u-f,g-_,w-y).normalize(),i)r[4].setComponents(l,d,p,b).normalize(),r[5].setComponents(c-l,u-d,g-p,w-b).normalize();else if(r[4].setComponents(c-l,u-d,g-p,w-b).normalize(),t===Tn)r[5].setComponents(c+l,u+d,g+p,w+b).normalize();else if(t===Er)r[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=l_.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new D,ua=new D,Fu=new vt,fs=new Pr,Ho=new Gi,Ec=new D,Uu=new D,Dr=class extends Gt{constructor(e=new Bt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)da.fromBufferAttribute(t,r-1),ua.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=da.distanceTo(ua);e.setAttribute("lineDistance",new bt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),Ho.radius+=s,e.ray.intersectsSphere(Ho)===!1)return;Fu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Fu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,p=m-1;_<p;_+=c){let g=h.getX(_),S=h.getX(_+1),y=Vo(this,e,fs,l,g,S,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(u),g=Vo(this,e,fs,l,_,p,m-1);g&&t.push(g)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=u,p=m-1;_<p;_+=c){let g=Vo(this,e,fs,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Vo(this,e,fs,l,m-1,u,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(da.fromBufferAttribute(a,r),ua.fromBufferAttribute(a,s),t.distanceSqToSegment(da,ua,Ec,Uu)>i)return;Ec.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Uu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ou=new D,Bu=new D,As=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ou.fromBufferAttribute(t,r),Bu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ou.distanceTo(Bu);e.setAttribute("lineDistance",new bt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ts=class extends en{constructor(e=[],t=Ti,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends en{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends en{constructor(e,t,i=In,r,s,o,a=Ot,l=Ot,c,h=Vn,f=1){if(h!==Vn&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends bi{constructor(e,t=In,i=Ti,r,s,o=Ot,a=Ot,l,c=Vn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Is=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class n extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function m(_,p,g,S,y,b,w,E,M,x,T){let I=b/M,N=w/x,U=b/2,R=w/2,L=E/2,B=M+1,W=x+1,$=0,se=0,X=new D;for(let Q=0;Q<W;Q++){let ie=Q*N-R;for(let Le=0;Le<B;Le++){let Ce=Le*I-U;X[_]=Ce*S,X[p]=ie*y,X[g]=L,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),f.push(Le/M),f.push(1-Q/x),$+=1}}for(let Q=0;Q<x;Q++)for(let ie=0;ie<M;ie++){let Le=d+ie+B*Q,Ce=d+ie+B*(Q+1),at=d+(ie+1)+B*(Q+1),Je=d+(ie+1)+B*Q;l.push(Le,Ce,Je),l.push(Ce,at,Je),se+=6}a.addGroup(u,se,T),u+=se,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class n extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],m=0,_=[],p=i/2,g=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function S(){let b=new D,w=new D,E=0,M=(t-e)/i;for(let x=0;x<=s;x++){let T=[],I=x/s,N=I*(t-e)+e;for(let U=0;U<=r;U++){let R=U/r,L=R*l+a,B=Math.sin(L),W=Math.cos(L);w.x=N*B,w.y=-I*i+p,w.z=N*W,f.push(w.x,w.y,w.z),b.set(B,M,W).normalize(),d.push(b.x,b.y,b.z),u.push(R,1-I),T.push(m++)}_.push(T)}for(let x=0;x<r;x++)for(let T=0;T<s;T++){let I=_[T][x],N=_[T+1][x],U=_[T+1][x+1],R=_[T][x+1];(e>0||T!==0)&&(h.push(I,N,R),E+=3),(t>0||T!==s-1)&&(h.push(N,U,R),E+=3)}c.addGroup(g,E,0),g+=E}function y(b){let w=m,E=new ye,M=new D,x=0,T=b===!0?e:t,I=b===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,p*I,0),d.push(0,I,0),u.push(.5,.5),m++;let N=m;for(let U=0;U<=r;U++){let L=U/r*l+a,B=Math.cos(L),W=Math.sin(L);M.x=T*W,M.y=p*I,M.z=T*B,f.push(M.x,M.y,M.z),d.push(0,I,0),E.x=B*.5+.5,E.y=W*.5*I+.5,u.push(E.x,E.y),m++}for(let U=0;U<r;U++){let R=w+U,L=N+U;b===!0?h.push(L,L+1,R):h.push(L+1,L,R),x+=3}c.addGroup(g,x,b===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Go=new D,Wo=new D,Ac=new D,$o=new ri,Rs=class extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(br*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:p,c:g}=$o;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),$o.getNormal(Ac),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let y=(S+1)%3,b=f[S],w=f[y],E=$o[h[S]],M=$o[h[y]],x=`${b}_${w}`,T=`${w}_${b}`;T in d&&d[T]?(Ac.dot(d[T].normal)<=s&&(u.push(E.x,E.y,E.z),u.push(M.x,M.y,M.z)),d[T]=null):x in d||(d[x]={index0:c[S],index1:c[y],normal:Ac.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:p}=d[m];Go.fromBufferAttribute(a,_),Wo.fromBufferAttribute(a,p),u.push(Go.x,Go.y,Go.z),u.push(Wo.x,Wo.y,Wo.z)}this.setAttribute("position",new bt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(o-h)/d;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],s=[],o=[],a=new D,l=new vt;for(let u=0;u<=e;u++){let m=u/e;r[u]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nt(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(nt(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],u*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fr=class extends un{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pa=class extends Fr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,r(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var ku=new D,zu=new D,Tc=new mh,Cc=new mh,Ic=new mh,ma=class extends un{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(zu.subVectors(r[0],r[1]).add(r[0]),c=zu);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ku.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Tc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,p),Cc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,p),Ic.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Cc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Tc.calc(l),Cc.calc(l),Ic.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function c_(n,e){let t=1-n;return t*t*e}function h_(n,e){return 2*(1-n)*n*e}function d_(n,e){return n*n*e}function gs(n,e,t,i){return c_(n,e)+h_(n,t)+d_(n,i)}function u_(n,e){let t=1-n;return t*t*t*e}function f_(n,e){let t=1-n;return 3*t*t*n*e}function p_(n,e){return 3*(1-n)*n*n*e}function m_(n,e){return n*n*n*e}function _s(n,e,t,i,r){return u_(n,e)+f_(n,t)+p_(n,i)+m_(n,r)}var Ps=class extends un{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends un{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y),_s(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ls=class extends un{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends un{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends un{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y),gs(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Hu(a,l.x,c.x,h.x,f.x),Hu(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:Ps,CubicBezierCurve3:ga,EllipseCurve:Fr,LineCurve:Ls,LineCurve3:_a,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:xa,SplineCurve:Ds}),ya=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Uc[r.type]().fromJSON(r))}return this}},Fs=class extends ya{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ls(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ns(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ps(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ds(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Fr(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends Fs{constructor(e){super(e),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Fs().fromJSON(r))}return this}};function g_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Bf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=b_(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let d=t;d<r;d+=t){let u=n[d],m=n[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Us(s,o,t,a,l,c,0),o}function Bf(n,e,t,i,r){let s;if(r===L_(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Vu(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Vu(o/i|0,n[o],n[o+1],s);return s&&Ur(s,s.next)&&(Bs(s),s=s.next),s}function Wi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Bs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Us(n,e,t,i,r,s,o){if(!n)return;!o&&s&&A_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?x_(n,i,r,s):__(n)){e.push(l.i,n.i,c.i),Bs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=y_(Wi(n),e),Us(n,e,t,i,r,s,2)):o===2&&v_(n,e,t,i,r,s):Us(Wi(n),e,t,i,r,s,1);break}}}function __(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),u=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&ps(r,a,s,l,o,c,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function x_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Tt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),_=Math.max(a,l,c),p=Math.max(h,f,d),g=Oc(u,m,e,t,i),S=Oc(_,p,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=S;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&ps(a,h,l,f,c,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=u&&b.x<=_&&b.y>=m&&b.y<=p&&b!==r&&b!==o&&ps(a,h,l,f,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&ps(a,h,l,f,c,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=S;){if(b.x>=u&&b.x<=_&&b.y>=m&&b.y<=p&&b!==r&&b!==o&&ps(a,h,l,f,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function y_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ur(i,r)&&zf(i,t,t.next,r)&&Os(i,r)&&Os(r,i)&&(e.push(i.i,t.i,r.i),Bs(t),Bs(t.next),t=n=r),t=t.next}while(t!==n);return Wi(t)}function v_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I_(o,a)){let l=Hf(o,a);o=Wi(o,o.next),l=Wi(l,l.next),Us(o,e,t,i,r,s,0),Us(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function b_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Bf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(C_(c))}r.sort(M_);for(let s=0;s<r.length;s++)t=S_(r[s],t);return t}function M_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function S_(n,e){let t=w_(n,e);if(!t)return e;let i=Hf(t,n);return Wi(i,i.next),Wi(t,t.next)}function w_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Ur(n,t))return t;do{if(Ur(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&kf(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Os(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&E_(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function E_(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function A_(n,e,t,i){let r=n;do r.z===0&&(r.z=Oc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,T_(r)}function T_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Oc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function C_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function kf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ps(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&kf(n,e,t,i,r,s,o,a)}function I_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!R_(n,e)&&(Os(n,e)&&Os(e,n)&&P_(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||Ur(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ur(n,e){return n.x===e.x&&n.y===e.y}function zf(n,e,t,i){let r=qo(Tt(n,e,t)),s=qo(Tt(n,e,i)),o=qo(Tt(t,i,n)),a=qo(Tt(t,i,e));return!!(r!==s&&o!==a||r===0&&Xo(n,t,e)||s===0&&Xo(n,i,e)||o===0&&Xo(t,n,i)||a===0&&Xo(t,e,i))}function Xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qo(n){return n>0?1:n<0?-1:0}function R_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Os(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function P_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hf(n,e){let t=Bc(n.i,n.x,n.y),i=Bc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Vu(n,e,t,i){let r=Bc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L_(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var kc=class{static triangulate(e,t,i=2){return g_(e,t,i)}},Hn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Gu(e),Wu(i,e);let o=e.length;t.forEach(Gu);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Wu(i,t[l]);let a=kc.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Gu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ks=class n extends Bt{constructor(e=new Si([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(r,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:N_,y,b=!1,w,E,M,x;if(g){y=g.getSpacedPoints(h),b=!0,d=!1;let te=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,te),E=new D,M=new D,x=new D}d||(p=0,u=0,m=0,_=0);let T=a.extractPoints(c),I=T.shape,N=T.holes;if(!Hn.isClockWise(I)){I=I.reverse();for(let te=0,ce=N.length;te<ce;te++){let he=N[te];Hn.isClockWise(he)&&(N[te]=he.reverse())}}function R(te){let he=10000000000000001e-36,de=te[0];for(let xe=1;xe<=te.length;xe++){let Ge=xe%te.length,Fe=te[Ge],Pe=Fe.x-de.x,Be=Fe.y-de.y,P=Pe*Pe+Be*Be,rt=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(de.x),Math.abs(de.y)),Ke=he*rt*rt;if(P<=Ke){te.splice(Ge,1),xe--;continue}de=Fe}}R(I),N.forEach(R);let L=N.length,B=I;for(let te=0;te<L;te++){let ce=N[te];I=I.concat(ce)}function W(te,ce,he){return ce||Xe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ce,he)}let $=I.length;function se(te,ce,he){let de,xe,Ge,Fe=te.x-ce.x,Pe=te.y-ce.y,Be=he.x-te.x,P=he.y-te.y,rt=Fe*Fe+Pe*Pe,Ke=Fe*P-Pe*Be;if(Math.abs(Ke)>Number.EPSILON){let C=Math.sqrt(rt),v=Math.sqrt(Be*Be+P*P),k=ce.x-Pe/C,H=ce.y+Fe/C,Z=he.x-P/v,pe=he.y+Be/v,ge=((Z-k)*P-(pe-H)*Be)/(Fe*P-Pe*Be);de=k+Fe*ge-te.x,xe=H+Pe*ge-te.y;let K=de*de+xe*xe;if(K<=2)return new ye(de,xe);Ge=Math.sqrt(K/2)}else{let C=!1;Fe>Number.EPSILON?Be>Number.EPSILON&&(C=!0):Fe<-Number.EPSILON?Be<-Number.EPSILON&&(C=!0):Math.sign(Pe)===Math.sign(P)&&(C=!0),C?(de=-Pe,xe=Fe,Ge=Math.sqrt(rt)):(de=Fe,xe=Pe,Ge=Math.sqrt(rt/2))}return new ye(de/Ge,xe/Ge)}let X=[];for(let te=0,ce=B.length,he=ce-1,de=te+1;te<ce;te++,he++,de++)he===ce&&(he=0),de===ce&&(de=0),X[te]=se(B[te],B[he],B[de]);let Q=[],ie,Le=X.concat();for(let te=0,ce=L;te<ce;te++){let he=N[te];ie=[];for(let de=0,xe=he.length,Ge=xe-1,Fe=de+1;de<xe;de++,Ge++,Fe++)Ge===xe&&(Ge=0),Fe===xe&&(Fe=0),ie[de]=se(he[de],he[Ge],he[Fe]);Q.push(ie),Le=Le.concat(ie)}let Ce;if(p===0)Ce=Hn.triangulateShape(B,N);else{let te=[],ce=[];for(let he=0;he<p;he++){let de=he/p,xe=u*Math.cos(de*Math.PI/2),Ge=m*Math.sin(de*Math.PI/2)+_;for(let Fe=0,Pe=B.length;Fe<Pe;Fe++){let Be=W(B[Fe],X[Fe],Ge);ve(Be.x,Be.y,-xe),de===0&&te.push(Be)}for(let Fe=0,Pe=L;Fe<Pe;Fe++){let Be=N[Fe];ie=Q[Fe];let P=[];for(let rt=0,Ke=Be.length;rt<Ke;rt++){let C=W(Be[rt],ie[rt],Ge);ve(C.x,C.y,-xe),de===0&&P.push(C)}de===0&&ce.push(P)}}Ce=Hn.triangulateShape(te,ce)}let at=Ce.length,Je=m+_;for(let te=0;te<$;te++){let ce=d?W(I[te],Le[te],Je):I[te];b?(M.copy(w.normals[0]).multiplyScalar(ce.x),E.copy(w.binormals[0]).multiplyScalar(ce.y),x.copy(y[0]).add(M).add(E),ve(x.x,x.y,x.z)):ve(ce.x,ce.y,0)}for(let te=1;te<=h;te++)for(let ce=0;ce<$;ce++){let he=d?W(I[ce],Le[ce],Je):I[ce];b?(M.copy(w.normals[te]).multiplyScalar(he.x),E.copy(w.binormals[te]).multiplyScalar(he.y),x.copy(y[te]).add(M).add(E),ve(x.x,x.y,x.z)):ve(he.x,he.y,f/h*te)}for(let te=p-1;te>=0;te--){let ce=te/p,he=u*Math.cos(ce*Math.PI/2),de=m*Math.sin(ce*Math.PI/2)+_;for(let xe=0,Ge=B.length;xe<Ge;xe++){let Fe=W(B[xe],X[xe],de);ve(Fe.x,Fe.y,f+he)}for(let xe=0,Ge=N.length;xe<Ge;xe++){let Fe=N[xe];ie=Q[xe];for(let Pe=0,Be=Fe.length;Pe<Be;Pe++){let P=W(Fe[Pe],ie[Pe],de);b?ve(P.x,P.y+y[h-1].y,y[h-1].x+he):ve(P.x,P.y,f+he)}}}tt(),j();function tt(){let te=r.length/3;if(d){let ce=0,he=$*ce;for(let de=0;de<at;de++){let xe=Ce[de];$e(xe[2]+he,xe[1]+he,xe[0]+he)}ce=h+p*2,he=$*ce;for(let de=0;de<at;de++){let xe=Ce[de];$e(xe[0]+he,xe[1]+he,xe[2]+he)}}else{for(let ce=0;ce<at;ce++){let he=Ce[ce];$e(he[2],he[1],he[0])}for(let ce=0;ce<at;ce++){let he=Ce[ce];$e(he[0]+$*h,he[1]+$*h,he[2]+$*h)}}i.addGroup(te,r.length/3-te,0)}function j(){let te=r.length/3,ce=0;re(B,ce),ce+=B.length;for(let he=0,de=N.length;he<de;he++){let xe=N[he];re(xe,ce),ce+=xe.length}i.addGroup(te,r.length/3-te,1)}function re(te,ce){let he=te.length;for(;--he>=0;){let de=he,xe=he-1;xe<0&&(xe=te.length-1);for(let Ge=0,Fe=h+p*2;Ge<Fe;Ge++){let Pe=$*Ge,Be=$*(Ge+1),P=ce+de+Pe,rt=ce+xe+Pe,Ke=ce+xe+Be,C=ce+de+Be;be(P,rt,Ke,C)}}}function ve(te,ce,he){l.push(te),l.push(ce),l.push(he)}function $e(te,ce,he){Ve(te),Ve(ce),Ve(he);let de=r.length/3,xe=S.generateTopUV(i,r,de-3,de-2,de-1);qe(xe[0]),qe(xe[1]),qe(xe[2])}function be(te,ce,he,de){Ve(te),Ve(ce),Ve(de),Ve(ce),Ve(he),Ve(de);let xe=r.length/3,Ge=S.generateSideWallUV(i,r,xe-6,xe-3,xe-2,xe-1);qe(Ge[0]),qe(Ge[1]),qe(Ge[3]),qe(Ge[1]),qe(Ge[2]),qe(Ge[3])}function Ve(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function qe(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return D_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Uc[r.type]().fromJSON(r)),new n(i,e.options)}},N_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],d=e[r*3],u=e[r*3+1],m=e[r*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-f),new ye(d,1-m),new ye(_,1-g)]:[new ye(a,1-l),new ye(h,1-f),new ye(u,1-m),new ye(p,1-g)]}};function D_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class n extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=t/l,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let S=g*d-o;for(let y=0;y<c;y++){let b=y*f-s;m.push(b,-S,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let y=S+c*g,b=S+c*(g+1),w=S+1+c*(g+1),E=S+1+c*g;u.push(y,b,E),u.push(b,w,E)}this.setIndex(u),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zs=class n extends Bt{constructor(e=new Si([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(s,3)),this.setAttribute("uv",new bt(o,2));function c(h){let f=r.length/3,d=h.extractPoints(t),u=d.shape,m=d.holes;Hn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let S=m[p];Hn.isClockWise(S)===!0&&(m[p]=S.reverse())}let _=Hn.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let S=m[p];u=u.concat(S)}for(let p=0,g=u.length;p<g;p++){let S=u[p];r.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let p=0,g=_.length;p<g;p++){let S=_[p],y=S[0]+f,b=S[1]+f,w=S[2]+f;i.push(y,b,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return F_(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function F_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Or=class n extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,d=new D,u=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let S=[],y=g/i,b=o+y*a,w=e*Math.cos(b),E=Math.sqrt(e*e-w*w),M=0;g===0&&o===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let x=0;x<=t;x++){let T=x/t,I=r+T*s;f.x=-E*Math.cos(I),f.y=w,f.z=E*Math.sin(I),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(T+M,1-y),S.push(c++)}h.push(S)}for(let g=0;g<i;g++)for(let S=0;S<t;S++){let y=h[g][S+1],b=h[g][S],w=h[g+1][S],E=h[g+1][S+1];(g!==0||o>0)&&u.push(y,b,E),(g!==i-1||l<Math.PI)&&u.push(b,w,E)}this.setIndex(u),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Zi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if($u(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if($u(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=Zi(n[t]);for(let r in i)e[r]=i[r]}return e}function $u(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Vf={clone:Zi,merge:Yt},O_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O_,this.fragmentShader=B_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=U_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},va=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ba=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends wi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dc:s=e,a=2*t-i;break;case Fc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:o=e,l=2*i-t;break;case Fc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-t)/(r-t),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,S=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-u)*p+(1.5+u)*_+.5*m,b=u*p-u*_;for(let w=0;w!==a;++w)s[w]=g*o[h+w]+S*o[c+w]+y*o[l+w]+b*o[f+w];return s}},wa=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},Ea=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Aa=class extends wi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(r-t),_=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*m;return s}let d=a*2,u=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=u*d+m*2,S=f[g],y=f[g+1],b=e*d+m*2,w=h[b],E=h[b+1],M=z_(i,t,S,w,r);s[m]=Gf(M,_,y,E,p)}return s}};function Gf(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function k_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function z_(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Gf(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=k_(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var pn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Rc(e.settings)&&(i.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Aa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case Lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Rc(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&C0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let _=t[f+m];if(_!==t[d+m]||_!==t[u+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Rc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Xu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=oa;var Ei=class extends pn{constructor(e,t,i){super(e,t,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=xs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};Ta.prototype.ValueTypeName="color";var Ca=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};Ca.prototype.ValueTypeName="number";var Ia=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Hs=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends pn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=xs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};Ra.prototype.ValueTypeName="vector";var Pa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new Pa,La=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pc=new vt,qu=new D,Yu=new D,Gs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yo=new D,Zo=new Wn,kn=new D,Ws=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yo,Zo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yo,Zo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new D,Zu=new ye,Ju=new ye,Ht=class extends Ws{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,Ju),t.subVectors(Ju,Zu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zc=class extends Gs{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Br{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends Ws{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends Gs{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,yr=1,Na=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(xr,yr,e,t);r.layers=this.layers,this.add(r);let s=new Ht(xr,yr,e,t);s.layers=this.layers,this.add(s);let o=new Ht(xr,yr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(xr,yr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(xr,yr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(xr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Da=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _h="\\[\\]\\.:\\/",H_=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",V_="[^"+_h.replace("\\.","")+"]",G_=/((?:WC+[\/:])*)/.source.replace("WC",xh),W_=/(WCOD+)?/.source.replace("WCOD",V_),$_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),q_=new RegExp("^"+G_+W_+$_+X_+"$"),Y_=["material","materials","bones","map"],Vc=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(e){let t=q_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Y_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Vc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);var Ku=new vt,Xs=class{constructor(e,t,i=0,r=1/0){this.ray=new Pr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ku.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(e,t=!0,i=[]){return Gc(e,this,i,t),i.sort(ju),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Gc(e[r],this,i,t);return i.sort(ju),i}};function ju(n,e){return n.distance-e.distance}function Gc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Gc(s[o],e,t,!0)}}var Wc=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function yh(n,e,t,i){let r=Z_(i);switch(t){case ch:return n*e;case dh:return n*e/r.components*r.byteLength;case Va:return n*e/r.components*r.byteLength;case Ri:return n*e*2/r.components*r.byteLength;case Ga:return n*e*2/r.components*r.byteLength;case hh:return n*e*3/r.components*r.byteLength;case vn:return n*e*4/r.components*r.byteLength;case Wa:return n*e*4/r.components*r.byteLength;case Ks:case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qs:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(e,8)/4;case $a:case qa:return Math.max(n,8)*Math.max(e,8)/2;case Za:case Ja:case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:case to:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case no:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z_(n){switch(n){case an:case sh:return{byteLength:1,components:1};case Gr:case oh:case Pn:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case In:case ka:case Rn:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function up(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function K_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ux=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ly=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Oy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ov=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_v=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:j_,alphahash_pars_fragment:Q_,alphamap_fragment:ex,alphamap_pars_fragment:tx,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:rx,aomap_pars_fragment:sx,batching_pars_vertex:ox,batching_vertex:ax,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:hx,iridescence_fragment:dx,bumpmap_pars_fragment:ux,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:_x,color_pars_fragment:xx,color_pars_vertex:yx,color_vertex:vx,common:bx,cube_uv_reflection_fragment:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ex,emissivemap_fragment:Ax,emissivemap_pars_fragment:Tx,colorspace_fragment:Cx,colorspace_pars_fragment:Ix,envmap_fragment:Rx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Wx,envmap_vertex:Dx,fog_vertex:Fx,fog_pars_vertex:Ux,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:zx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Gx,lights_toon_fragment:$x,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Kx,lights_fragment_maps:jx,lights_fragment_end:Qx,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:ry,map_fragment:sy,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:hy,morphinstance_vertex:dy,morphcolor_vertex:uy,morphnormal_vertex:fy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:_y,normal_pars_fragment:xy,normal_pars_vertex:yy,normal_vertex:vy,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ey,opaque_fragment:Ay,packing:Ty,premultiplied_alpha_fragment:Cy,project_vertex:Iy,dithering_fragment:Ry,dithering_pars_fragment:Py,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Fy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Oy,skinbase_vertex:By,skinning_pars_vertex:ky,skinning_vertex:zy,skinnormal_vertex:Hy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Wy,tonemapping_pars_fragment:$y,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:Ky,background_vert:jy,background_frag:Qy,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:rv,depth_frag:sv,distance_vert:ov,distance_frag:av,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:dv,meshbasic_vert:uv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:_v,meshnormal_vert:xv,meshnormal_frag:yv,meshphong_vert:vv,meshphong_frag:bv,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:Ev,points_vert:Av,points_frag:Tv,shadow_vert:Cv,shadow_frag:Iv,sprite_vert:Rv,sprite_frag:Pv},Ee={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Jn={basic:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Yt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Yt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Yt([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Yt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Yt([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Yt([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Yt([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Yt([Ee.lights,Ee.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Jn.physical={uniforms:Yt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var wl={r:0,b:0,g:0},Lv=new vt,fp=new Ye;fp.set(-1,0,0,0,1,0,0,0,1);function Nv(n,e,t,i,r,s){let o=new Ze(0),a=r===!0?0:1,l,c,h=null,f=0,d=null;function u(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let b=S.backgroundBlurriness>0;y=e.get(y,b)}return y}function m(S){let y=!1,b=u(S);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,y){let b=u(y);b&&(b.isCubeTexture||b.mapping===Zs)?(c===void 0&&(c=new ft(new kt(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Zi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new $i(2,2),new fn({name:"BackgroundMaterial",uniforms:Zi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(wl,gh(n)),t.buffers.color.setClear(wl.r,wl.g,wl.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Dv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(N,U,R,L,B){let W=!1,$=f(N,L,R,U);s!==$&&(s=$,c(s.object)),W=u(N,L,R,B),W&&m(N,L,R,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(N,U,R,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,U,R,L){let B=L.wireframe===!0,W=i[U.id];W===void 0&&(W={},i[U.id]=W);let $=N.isInstancedMesh===!0?N.id:0,se=W[$];se===void 0&&(se={},W[$]=se);let X=se[R.id];X===void 0&&(X={},se[R.id]=X);let Q=X[B];return Q===void 0&&(Q=d(l()),X[B]=Q),Q}function d(N){let U=[],R=[],L=[];for(let B=0;B<t;B++)U[B]=0,R[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:L,object:N,attributes:{},index:null}}function u(N,U,R,L){let B=s.attributes,W=U.attributes,$=0,se=R.getAttributes();for(let X in se)if(se[X].location>=0){let ie=B[X],Le=W[X];if(Le===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Le=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Le=N.instanceColor)),ie===void 0||ie.attribute!==Le||Le&&ie.data!==Le.data)return!0;$++}return s.attributesNum!==$||s.index!==L}function m(N,U,R,L){let B={},W=U.attributes,$=0,se=R.getAttributes();for(let X in se)if(se[X].location>=0){let ie=W[X];ie===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let Le={};Le.attribute=ie,ie&&ie.data&&(Le.data=ie.data),B[X]=Le,$++}s.attributes=B,s.attributesNum=$,s.index=L}function _(){let N=s.newAttributes;for(let U=0,R=N.length;U<R;U++)N[U]=0}function p(N){g(N,0)}function g(N,U){let R=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;R[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),B[N]!==U&&(n.vertexAttribDivisor(N,U),B[N]=U)}function S(){let N=s.newAttributes,U=s.enabledAttributes;for(let R=0,L=U.length;R<L;R++)U[R]!==N[R]&&(n.disableVertexAttribArray(R),U[R]=0)}function y(N,U,R,L,B,W,$){$===!0?n.vertexAttribIPointer(N,U,R,B,W):n.vertexAttribPointer(N,U,R,L,B,W)}function b(N,U,R,L){_();let B=L.attributes,W=R.getAttributes(),$=U.defaultAttributeValues;for(let se in W){let X=W[se];if(X.location>=0){let Q=B[se];if(Q===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ie=Q.normalized,Le=Q.itemSize,Ce=e.get(Q);if(Ce===void 0)continue;let at=Ce.buffer,Je=Ce.type,tt=Ce.bytesPerElement,j=Je===n.INT||Je===n.UNSIGNED_INT||Q.gpuType===ka;if(Q.isInterleavedBufferAttribute){let re=Q.data,ve=re.stride,$e=Q.offset;if(re.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)g(X.location+be,re.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let be=0;be<X.locationSize;be++)p(X.location+be);n.bindBuffer(n.ARRAY_BUFFER,at);for(let be=0;be<X.locationSize;be++)y(X.location+be,Le/X.locationSize,Je,ie,ve*tt,($e+Le/X.locationSize*be)*tt,j)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)g(X.location+re,Q.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<X.locationSize;re++)p(X.location+re);n.bindBuffer(n.ARRAY_BUFFER,at);for(let re=0;re<X.locationSize;re++)y(X.location+re,Le/X.locationSize,Je,ie,Le*tt,Le/X.locationSize*re*tt,j)}}else if($!==void 0){let ie=$[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}S()}function w(){T();for(let N in i){let U=i[N];for(let R in U){let L=U[R];for(let B in L){let W=L[B];for(let $ in W)h(W[$].object),delete W[$];delete L[B]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let R in U){let L=U[R];for(let B in L){let W=L[B];for(let $ in W)h(W[$].object),delete W[$];delete L[B]}}delete i[N.id]}function M(N){for(let U in i){let R=i[U];for(let L in R){let B=R[L];if(B[N.id]===void 0)continue;let W=B[N.id];for(let $ in W)h(W[$].object),delete W[$];delete B[N.id]}}}function x(N){for(let U in i){let R=i[U],L=N.isInstancedMesh===!0?N.id:0,B=R[L];if(B!==void 0){for(let W in B){let $=B[W];for(let se in $)h($[se].object),delete $[se];delete B[W]}delete R[L],Object.keys(R).length===0&&delete i[U]}}}function T(){I(),o=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Fv(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Uv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==vn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let x=M===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==an&&M!==Rn&&!x&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:b,maxSamples:w,samples:E}}function Ov(n){let e=this,t=null,i=0,r=!1,s=!1,o=new dn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!r||m===null||m.length===0||s&&!p)s?h(null):c();else{let S=s?0:i,y=S*4,b=g.clippingState||null;l.value=b,b=h(m,d,y,u);for(let w=0;w!==y;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=u+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,b=u;y!==_;++y,b+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Xr=4,Bv=6,kv=20,zv=256,io=new kr,$f=new Ze,vh=null,bh=0,Mh=0,Sh=!1,Hv=new D,Ji=new D,Al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Hv}=s;vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,bh,Mh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Pn,format:vn,colorSpace:ys,depthBuffer:!1},r=Xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vv(s)),this._blurMaterial=Wv(s,e,t),this._ggxMaterial=Gv(s,e,t)}return r}_compileMaterial(e){let t=new ft(new Bt,e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,i,r,s){let l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor($f),f.toneMapping=Cn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new kt,new li({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,g=!0):(p.color.copy($f),g=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let w=this._cubeSize;$r(r,b*w,y>2?w:0,w,w),f.setRenderTarget(r),g&&f.render(_,l),f.render(e,l)}f.toneMapping=u,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ti||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;$r(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,io)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),d=c*1.25,u=f*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Xr?i-m+Xr:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=m-t,$r(s,p,g,3*_,2*_),r.setRenderTarget(s),r.render(a,io),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-i,$r(e,p,g,3*_,2*_),r.setRenderTarget(e),r.render(a,io)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,o),this._blurPass(s,e,i,i,o)}_blurPass(e,t,i,r,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[r];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[r],f=3*h*(r>this._lodMax-Xr?r-this._lodMax+Xr:0),d=4*(this._cubeSize-h);$r(t,f,d,3*h,2*h),o.setRenderTarget(t),o.render(l,io)}};function Vv(n){let e=[],t=[],i=n,r=n-Xr+1+Bv;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,d=6,u=3,m=new Float32Array(u*d*f),_=new Float32Array(u*d*f);for(let g=0;g<f;g++){let S=g%3*2/3-1,y=g>2?0:-1,b=[S,y,0,S+2/3,y,0,S+2/3,y+1,0,S,y,0,S+2/3,y+1,0,S,y+1,0];m.set(b,u*d*g);for(let w=0;w<d;w++){let E=h[w*2]*2-1,M=h[w*2+1]*2-1;g===0?Ji.set(1,M,E):g===1?Ji.set(-E,1,-M):g===2?Ji.set(-E,M,1):g===3?Ji.set(-1,M,-E):g===4?Ji.set(-E,-1,M):Ji.set(E,M,-1),Ji.toArray(_,(g*d+w)*u)}}let p=new Bt;p.setAttribute("position",new yn(m,u)),p.setAttribute("outputDirection",new yn(_,u)),t.push(new ft(p,null)),i>Xr&&i--}return{lodMeshes:t,sizeLods:e}}function Xf(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=Zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Gv(n,e,t){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Wv(n,e,t){return new fn({name:"SphericalGaussianBlur",defines:{SAMPLES:kv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function qf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Yf(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Tl=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ts(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new kt(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Yn});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Vt),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function $v(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,u=!1){return d==null?null:u?o(d):s(d)}function s(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ua||u===Oa)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Tl(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let u=d.mapping,m=u===Ua||u===Oa,_=u===Ti||u===qi;if(m||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Al(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new Al(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===Ua?d.mapping=Ti:u===Oa&&(d.mapping=qi),d}function l(d){let u=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Xv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vi("WebGLRenderer: "+i+" extension not supported."),r}}}function qv(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(e.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)e.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,m=f.attributes.position,_=0;if(m===void 0)return;if(u!==null){let S=u.array;_=u.version;for(let y=0,b=S.length;y<b;y+=3){let w=S[y+0],E=S[y+1],M=S[y+2];d.push(w,E,E,M,M,w)}}else{let S=m.array;_=m.version;for(let y=0,b=S.length/3-1;y<b;y+=3){let w=y+0,E=y+1,M=y+2;d.push(w,E,E,M,M,w)}}let p=new(m.count>=65535?Es:ws)(d,1);p.version=_;let g=s.get(f);g&&e.remove(g),s.set(f,p)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Yv(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,s,f*o,u),t.update(d,i,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Jv(n,e,t){let i=new WeakMap,r=new At;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;u===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let b=a.attributes.position.count*y,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*w*4*f),M=new Ms(E,b,w,f);M.type=Rn,M.needsUpdate=!0;let x=y*4;for(let I=0;I<f;I++){let N=p[I],U=g[I],R=S[I],L=b*w*4*I;for(let B=0;B<N.count;B++){let W=B*x;u===!0&&(r.fromBufferAttribute(N,B),E[L+W+0]=r.x,E[L+W+1]=r.y,E[L+W+2]=r.z,E[L+W+3]=0),m===!0&&(r.fromBufferAttribute(U,B),E[L+W+4]=r.x,E[L+W+5]=r.y,E[L+W+6]=r.z,E[L+W+7]=0),_===!0&&(r.fromBufferAttribute(R,B),E[L+W+8]=r.x,E[L+W+9]=r.y,E[L+W+10]=r.z,E[L+W+11]=R.itemSize===4?r.w:1)}}d={count:f,texture:M,size:new ye(b,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Kv(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var jv={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[Ys]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function Qv(n,e,t,i,r,s){let o=new sn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Bt;c.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new bt([0,2,0,0,2,0],2));let h=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ft(c,h),d=new kr(-1,1,1,-1,0,1),u=null,m=null,_=!1,p,g=null,S=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let E=0;E<S.length;E++){let M=S[E];M.setSize&&M.setSize(b,w)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,E=o.height;S.length>0&&a===null&&(a=new sn(w,E,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(w,E,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));for(let M=0;M<S.length;M++){let x=S[M];x.setSize&&x.setSize(w,E)}},this.begin=function(b,w){if(_||b.toneMapping===Cn&&S.length===0)return!1;if(g=w,w!==null){let E=w.width,M=w.height;(o.width!==E||o.height!==M)&&this.setSize(E,M)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Cn,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=p,_=!0;let E=o,M=a;for(let x=0;x<S.length;x++){let T=S[x];T.enabled!==!1&&(T.render(b,M,E,w),T.needsSwap!==!1&&(E=M,M=M===a?l:a))}if(u!==b.outputColorSpace||m!==b.toneMapping){u=b.outputColorSpace,m=b.toneMapping,h.defines={},st.getTransfer(u)===ut&&(h.defines.SRGB_TRANSFER="");let x=jv[m];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(g),b.render(f,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var pp=new en,Ah=new bi(1,1),mp=new Ms,gp=new ca,_p=new Ts,Zf=[],Jf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Zf[r];if(s===void 0&&(s=new Float32Array(r),Zf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Dt(t,i)}}function sb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),Dt(t,i)}}function ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Dt(t,i)}}function ab(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function mb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=t.isReversedDepthBuffer()?Sl:Ml,s=Ah):s=pp,t.setTexture2D(e||s,r)}function gb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gp,r)}function _b(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_p,r)}function xb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mp,r)}function yb(n){switch(n){case 5126:return eb;case 35664:return tb;case 35665:return nb;case 35666:return ib;case 35674:return rb;case 35675:return sb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return hb;case 5125:return db;case 36294:return ub;case 36295:return fb;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return xb}}function vb(n,e){n.uniform1fv(this.addr,e)}function bb(n,e){let t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function Mb(n,e){let t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function Sb(n,e){let t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function wb(n,e){let t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Eb(n,e){let t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ab(n,e){let t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tb(n,e){n.uniform1iv(this.addr,e)}function Cb(n,e){n.uniform2iv(this.addr,e)}function Ib(n,e){n.uniform3iv(this.addr,e)}function Rb(n,e){n.uniform4iv(this.addr,e)}function Pb(n,e){n.uniform1uiv(this.addr,e)}function Lb(n,e){n.uniform2uiv(this.addr,e)}function Nb(n,e){n.uniform3uiv(this.addr,e)}function Db(n,e){n.uniform4uiv(this.addr,e)}function Fb(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah:o=pp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Ub(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gp,s[o])}function Ob(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_p,s[o])}function Bb(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||mp,s[o])}function kb(n){switch(n){case 5126:return vb;case 35664:return bb;case 35665:return Mb;case 35666:return Sb;case 35674:return wb;case 35675:return Eb;case 35676:return Ab;case 5124:case 35670:return Tb;case 35667:case 35671:return Cb;case 35668:case 35672:return Ib;case 35669:case 35673:return Rb;case 5125:return Pb;case 36294:return Lb;case 36295:return Nb;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return Bb}}var Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yb(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kb(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},wh=/(\w+)(\])?(\[|\.)?/g;function ep(n,e){n.seq.push(e),n.map[e.id]=e}function zb(n,e,t){let i=n.name,r=i.length;for(wh.lastIndex=0;;){let s=wh.exec(i),o=wh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ep(t,c===void 0?new Th(a,n,e):new Ch(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ih(a),ep(t,f)),t=f}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);zb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function tp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Hb=37297,Vb=0;function Gb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var np=new Ye;function Wb(n){st._getMatrix(np,st.workingColorSpace,n);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case vs:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ip(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Gb(n.getShaderSource(e),a)}else return s}function $b(n,e){let t=Wb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Xb={[jc]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[Ys]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function qb(n,e){let t=Xb[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new D;function Yb(){st.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Jb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function so(n){return n!==""}function rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(jb,eM)}var Qb=new Map;function eM(n,e){let t=et[e];if(t===void 0){let i=Qb.get(e);if(i!==void 0)t=et[i],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Rh(t)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(tM,nM)}function nM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ap(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iM={[qs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function rM(n){return iM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sM={[Ti]:"ENVMAP_TYPE_CUBE",[qi]:"ENVMAP_TYPE_CUBE",[Zs]:"ENVMAP_TYPE_CUBE_UV"};function oM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":sM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var aM={[qi]:"ENVMAP_MODE_REFRACTION"};function lM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":aM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cM={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function hM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cM[n.combine]||"ENVMAP_BLENDING_NONE"}function dM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rM(t),c=oM(t),h=lM(t),f=hM(t),d=dM(t),u=Zb(t),m=Jb(s),_=r.createProgram(),p,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(so).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(so).join(`
`),g.length>0&&(g+=`
`)):(p=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?et.tonemapping_pars_fragment:"",t.toneMapping!==Cn?qb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,$b("linearToOutputTexel",t.outputColorSpace),Yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Rh(o),o=rp(o,t),o=sp(o,t),a=Rh(a),a=rp(a,t),a=sp(a,t),o=op(o),a=op(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=S+p+o,b=S+g+a,w=tp(r,r.VERTEX_SHADER,y),E=tp(r,r.FRAGMENT_SHADER,b);r.attachShader(_,w),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function M(N){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(_)||"",R=r.getShaderInfoLog(w)||"",L=r.getShaderInfoLog(E)||"",B=U.trim(),W=R.trim(),$=L.trim(),se=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,E);else{let Q=ip(r,w,"vertex"),ie=ip(r,E,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+Q+`
`+ie)}else B!==""?We("WebGLProgram: Program Info Log:",B):(W===""||$==="")&&(X=!1);X&&(N.diagnostics={runnable:se,programLog:B,vertexShader:{log:W,prefix:p},fragmentShader:{log:$,prefix:g}})}r.deleteShader(w),r.deleteShader(E),x=new qr(r,_),T=Kb(r,_)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,Hb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var fM=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=fM++,this.code=e,this.usedTimes=0}};function pM(n){return n===Ri||n===to||n===no}function mM(n,e,t,i,r,s){let o=new Ir,a=new Ph,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d=i.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,T,I,N,U,R){let L=N.fog,B=U.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,se=e.get(x.envMap||W,$),X=se&&se.mapping===Zs?se.image.height:null,Q=u[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Le=ie!==void 0?ie.length:0,Ce=0;B.morphAttributes.position!==void 0&&(Ce=1),B.morphAttributes.normal!==void 0&&(Ce=2),B.morphAttributes.color!==void 0&&(Ce=3);let at,Je,tt,j;if(Q){let xt=Jn[Q];at=xt.vertexShader,Je=xt.fragmentShader}else{at=x.vertexShader,Je=x.fragmentShader;let xt=a.getVertexShaderStage(x),ct=a.getFragmentShaderStage(x);a.update(x,xt,ct),tt=xt.id,j=ct.id}let re=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),$e=U.isInstancedMesh===!0,be=U.isBatchedMesh===!0,Ve=!!x.map,qe=!!x.matcap,te=!!se,ce=!!x.aoMap,he=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Ge=!!x.displacementMap,Fe=!!x.emissiveMap,Pe=!!x.metalnessMap,Be=!!x.roughnessMap,P=x.anisotropy>0,rt=x.clearcoat>0,Ke=x.dispersion>0,C=x.retroreflectivity>0,v=x.iridescence>0,k=x.sheen>0,H=x.transmission>0,Z=P&&!!x.anisotropyMap,pe=rt&&!!x.clearcoatMap,ge=rt&&!!x.clearcoatNormalMap,K=rt&&!!x.clearcoatRoughnessMap,ne=v&&!!x.iridescenceMap,z=v&&!!x.iridescenceThicknessMap,oe=k&&!!x.sheenColorMap,J=k&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ue=!!x.specularColorMap,Me=!!x.specularIntensityMap,ke=H&&!!x.transmissionMap,F=H&&!!x.thicknessMap,_e=!!x.gradientMap,ee=!!x.alphaMap,me=x.alphaTest>0,we=!!x.alphaHash,ae=!!x.extensions,ze=Cn;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ze=n.toneMapping);let Ue={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:Je,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:be,batchingColor:be&&U._colorsTexture!==null,instancing:$e,instancingColor:$e&&U.instanceColor!==null,instancingMorph:$e&&U.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:qe,envMap:te,envMapMode:te&&se.mapping,envMapCubeUVHeight:X,aoMap:ce,lightMap:he,bumpMap:de,normalMap:xe,displacementMap:Ge,emissiveMap:Fe,normalMapObjectSpace:xe&&x.normalMapType===wf,normalMapTangentSpace:xe&&x.normalMapType===bl,packedNormalMap:xe&&x.normalMapType===bl&&pM(x.normalMap.format),metalnessMap:Pe,roughnessMap:Be,anisotropy:P,anisotropyMap:Z,clearcoat:rt,clearcoatMap:pe,clearcoatNormalMap:ge,clearcoatRoughnessMap:K,dispersion:Ke,retroreflection:C,iridescence:v,iridescenceMap:ne,iridescenceThicknessMap:z,sheen:k,sheenColorMap:oe,sheenRoughnessMap:J,specularMap:Y,specularColorMap:ue,specularIntensityMap:Me,transmission:H,transmissionMap:ke,thicknessMap:F,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Vr&&x.alphaToCoverage===!1,alphaMap:ee,alphaTest:me,alphaHash:we,combine:x.combine,mapUv:Ve&&m(x.map.channel),aoMapUv:ce&&m(x.aoMap.channel),lightMapUv:he&&m(x.lightMap.channel),bumpMapUv:de&&m(x.bumpMap.channel),normalMapUv:xe&&m(x.normalMap.channel),displacementMapUv:Ge&&m(x.displacementMap.channel),emissiveMapUv:Fe&&m(x.emissiveMap.channel),metalnessMapUv:Pe&&m(x.metalnessMap.channel),roughnessMapUv:Be&&m(x.roughnessMap.channel),anisotropyMapUv:Z&&m(x.anisotropyMap.channel),clearcoatMapUv:pe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:z&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(x.sheenRoughnessMap.channel),specularMapUv:Y&&m(x.specularMap.channel),specularColorMapUv:ue&&m(x.specularColorMap.channel),specularIntensityMapUv:Me&&m(x.specularIntensityMap.channel),transmissionMapUv:ke&&m(x.transmissionMap.channel),thicknessMapUv:F&&m(x.thicknessMap.channel),alphaMapUv:ee&&m(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xe||P),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ve||ee),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function p(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),S(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function S(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=u[x.type],I;if(T){let N=Jn[T];I=Vf.clone(N.uniforms)}else I=x.uniforms;return I}function b(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new uM(n,T,x,r),c.push(I),h.set(T,I)),I}function w(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function M(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:M}}function gM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _M(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,_,p,g){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[e]=S):(S.id=d.id,S.object=d,S.geometry=u,S.material=m,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=p,S.group=g),e++,S}function l(d,u,m,_,p,g,S){S.reversedDepth===!0&&(p=-p);let y=a(d,u,m,_,p,g);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(d,u,m,_,p,g){let S=a(d,u,m,_,p,g);m.transmission>0?i.unshift(S):m.transparent===!0?r.unshift(S):t.unshift(S)}function h(d,u){t.length>1&&t.sort(d||_M),i.length>1&&i.sort(u||lp),r.length>1&&r.sort(u||lp)}function f(){for(let d=e,u=n.length;d<u;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function xM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new cp,n.set(i,[o])):r>=s.length?(o=new cp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function yM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function vM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bM=0;function MM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SM(n){let e=new yM,t=vM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let r=new D,s=new vt,o=new vt;function a(c){let h=0,f=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,S=0,y=0,b=0,w=0,E=0,M=0,x=0,T=0,I=0;c.sort(MM);for(let U=0,R=c.length;U<R;U++){let L=c[U],B=L.color,W=L.intensity,$=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ri?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*W,f+=B.g*W,d+=B.b*W;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],W);I++}else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,ie=t.get(L);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=se;let Le=Q.getViewportCount();for(let Ce=0;Ce<Le;Ce++)i.sunShadowMatrix[_+Ce]=Q.getMatrix(Ce),i.sunShadowCascade[_+Ce]=Q._cascadeData[Ce];_+=Le,m++}i.sun[u]=X,u++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,ie=t.get(L);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=L.shadow.matrix,w++}i.directional[p]=X,p++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(W),X.distance=$,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[S]=X;let Q=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,Q.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[S]=Q.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=se,M++}S++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(B).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=X,y++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Q=L.shadow,ie=t.get(L);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,ie.shadowCameraNear=Q.camera.near,ie.shadowCameraFar=Q.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(W),X.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[b]=X,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let N=i.hash;(N.sunLength!==u||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==S||N.rectAreaLength!==y||N.hemiLength!==b||N.numSunShadows!==m||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==x||N.numLightProbes!==I)&&(i.sun.length=u,i.directional.length=p,i.spot.length=S,i.rectArea.length=y,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,N.sunLength=u,N.directionalLength=p,N.pointLength=g,N.spotLength=S,N.rectAreaLength=y,N.hemiLength=b,N.numSunShadows=m,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=x,N.numLightProbes=I,i.version=bM++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let S=0,y=c.length;S<y;S++){let b=c[S];if(b.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(b.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function hp(n){let e=new SM(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function l(d){r.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function wM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new hp(n),e.set(r,[a])):s>=o.length?(a=new hp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,TM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],CM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],dp=new vt,ro=new D,Eh=new D;function IM(n,e,t){let i=new Lr,r=new ye,s=new ye,o=new At,a=new ba,l=new Ma,c={},h=t.maxTextureSize,f={[Xn]:tn,[tn]:Xn,[qn]:qn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:EM,fragmentShader:AM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let g=this.type;this.render=function(E,M,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Fa&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let T=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Yn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=g!==this.type;R&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){let W=E[L],$=W.shadow;if($===void 0){We("WebGLShadowMap:",W,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let se=$.getFrameExtents();r.multiply(se),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,$.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=X,$.map===null||R===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Hr){if(W.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new sn(r.x,r.y,{format:Ri,type:Pn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),$.map.texture.name=W.name+".shadowMap",$.map.depthTexture=new bi(r.x,r.y,Rn),$.map.depthTexture.name=W.name+".shadowMapDepth",$.map.depthTexture.format=Vn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot}else W.isPointLight?($.map=new Tl(r.x),$.map.depthTexture=new fa(r.x,In)):($.map=new sn(r.x,r.y),$.map.depthTexture=new bi(r.x,r.y,In)),$.map.depthTexture.name=W.name+".shadowMap",$.map.depthTexture.format=Vn,this.type===qs?($.map.depthTexture.compareFunction=X?Sl:Ml,$.map.depthTexture.minFilter=Vt,$.map.depthTexture.magFilter=Vt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let Q=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();W.isPointLight!==!0&&$.updateMatrices(W,x);for(let ie=0;ie<Q;ie++){let Le=$.getCamera(ie);if(W.isPointLight){let Ce=$.camera,at=$.matrix,Je=W.distance||Ce.far;Je!==Ce.far&&(Ce.far=Je,Ce.updateProjectionMatrix()),ro.setFromMatrixPosition(W.matrixWorld),Ce.position.copy(ro),Eh.copy(Ce.position),Eh.add(TM[ie]),Ce.up.copy(CM[ie]),Ce.lookAt(Eh),Ce.updateMatrixWorld(),at.makeTranslation(-ro.x,-ro.y,-ro.z),dp.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),$._frustum.setFromProjectionMatrix(dp,Ce.coordinateSystem,Ce.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ie),n.clear();else{ie===0&&(n.setRenderTarget($.map),n.clear());let Ce=$.getViewport(ie);o.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),U.viewport(o)}i=$.getFrustum(ie),b(M,x,Le,W,this.type)}$.isPointLightShadow!==!0&&this.type===Hr&&S($,x),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(T,I,N)};function S(E,M){let x=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new sn(r.x,r.y,{format:Ri,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,x,d,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,x,u,_,null)}function y(E,M,x,T){let I=null,N=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)I=N;else if(I=x.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=I.uuid,R=M.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let B=L[R];B===void 0&&(B=I.clone(),L[R]=B,M.addEventListener("dispose",w)),I=B}if(I.visible=M.visible,I.wireframe=M.wireframe,T===Hr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:f[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=n.properties.get(I);U.light=x}return I}function b(E,M,x,T,I){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Hr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let R=e.update(E),L=E.material;if(Array.isArray(L)){let B=R.groups;for(let W=0,$=B.length;W<$;W++){let se=B[W],X=L[se.materialIndex];if(X&&X.visible){let Q=y(E,X,T,I);E.onBeforeShadow(n,E,M,x,R,Q,se),n.renderBufferDirect(x,null,R,Q,E,se),E.onAfterShadow(n,E,M,x,R,Q,se)}}}else if(L.visible){let B=y(E,L,T,I);E.onBeforeShadow(n,E,M,x,R,B,null),n.renderBufferDirect(x,null,R,B,E,null),E.onAfterShadow(n,E,M,x,R,B,null)}}let U=E.children;for(let R=0,L=U.length;R<L;R++)b(U[R],M,x,T,I)}function w(E){E.target.removeEventListener("dispose",w);for(let x in c){let T=c[x],I=E.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function RM(n,e){function t(){let F=!1,_e=new At,ee=null,me=new At(0,0,0,0);return{setMask:function(we){ee!==we&&!F&&(n.colorMask(we,we,we,we),ee=we)},setLocked:function(we){F=we},setClear:function(we,ae,ze,Ue,xt){xt===!0&&(we*=Ue,ae*=Ue,ze*=Ue),_e.set(we,ae,ze,Ue),me.equals(_e)===!1&&(n.clearColor(we,ae,ze,Ue),me.copy(_e))},reset:function(){F=!1,ee=null,me.set(-1,0,0,0)}}}function i(){let F=!1,_e=!1,ee=null,me=null,we=null;return{setReversed:function(ae){if(_e!==ae){let ze=e.get("EXT_clip_control");ae?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),_e=ae;let Ue=we;we=null,this.setClear(Ue)}},getReversed:function(){return _e},setTest:function(ae){ae?re(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ae){ee!==ae&&!F&&(n.depthMask(ae),ee=ae)},setFunc:function(ae){if(_e&&(ae=Uf[ae]),me!==ae){switch(ae){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case ta:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ae}},setLocked:function(ae){F=ae},setClear:function(ae){we!==ae&&(we=ae,_e&&(ae=1-ae),n.clearDepth(ae))},reset:function(){F=!1,ee=null,me=null,we=null,_e=!1}}}function r(){let F=!1,_e=null,ee=null,me=null,we=null,ae=null,ze=null,Ue=null,xt=null;return{setTest:function(ct){F||(ct?re(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ct){_e!==ct&&!F&&(n.stencilMask(ct),_e=ct)},setFunc:function(ct,Mn,Ln){(ee!==ct||me!==Mn||we!==Ln)&&(n.stencilFunc(ct,Mn,Ln),ee=ct,me=Mn,we=Ln)},setOp:function(ct,Mn,Ln){(ae!==ct||ze!==Mn||Ue!==Ln)&&(n.stencilOp(ct,Mn,Ln),ae=ct,ze=Mn,Ue=Ln)},setLocked:function(ct){F=ct},setClear:function(ct){xt!==ct&&(n.clearStencil(ct),xt=ct)},reset:function(){F=!1,_e=null,ee=null,me=null,we=null,ae=null,ze=null,Ue=null,xt=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,S=null,y=null,b=null,w=null,E=null,M=null,x=new Ze(0,0,0),T=0,I=!1,N=null,U=null,R=null,L=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,se=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=se>=2);let Q=null,ie={},Le=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),at=new At().fromArray(Le),Je=new At().fromArray(Ce);function tt(F,_e,ee,me){let we=new Uint8Array(4),ae=n.createTexture();n.bindTexture(F,ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ee;ze++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(_e+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return ae}let j={};j[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Sr),de(!1),xe($c),re(n.CULL_FACE),ce(Yn);function re(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function ve(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function $e(F,_e){return d[F]!==_e?(n.bindFramebuffer(F,_e),d[F]=_e,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function be(F,_e){let ee=m,me=!1;if(F){ee=u.get(_e),ee===void 0&&(ee=[],u.set(_e,ee));let we=F.textures;if(ee.length!==we.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ze=we.length;ae<ze;ae++)ee[ae]=n.COLOR_ATTACHMENT0+ae;ee.length=we.length,me=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,me=!0);me&&n.drawBuffers(ee)}function Ve(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let qe={[Xi]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[rf]:n.FUNC_REVERSE_SUBTRACT};qe[sf]=n.MIN,qe[of]=n.MAX;let te={[af]:n.ZERO,[lf]:n.ONE,[cf]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[df]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[pf]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(F,_e,ee,me,we,ae,ze,Ue,xt,ct){if(F===Yn){p===!0&&(ve(n.BLEND),p=!1);return}if(p===!1&&(re(n.BLEND),p=!0),F!==tf){if(F!==g||ct!==I){if((S!==Xi||w!==Xi)&&(n.blendEquation(n.FUNC_ADD),S=Xi,w=Xi),ct)switch(F){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",F);break}else switch(F){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",F);break}y=null,b=null,E=null,M=null,x.set(0,0,0),T=0,g=F,I=ct}return}we=we||_e,ae=ae||ee,ze=ze||me,(_e!==S||we!==w)&&(n.blendEquationSeparate(qe[_e],qe[we]),S=_e,w=we),(ee!==y||me!==b||ae!==E||ze!==M)&&(n.blendFuncSeparate(te[ee],te[me],te[ae],te[ze]),y=ee,b=me,E=ae,M=ze),(Ue.equals(x)===!1||xt!==T)&&(n.blendColor(Ue.r,Ue.g,Ue.b,xt),x.copy(Ue),T=xt),g=F,I=!1}function he(F,_e){F.side===qn?ve(n.CULL_FACE):re(n.CULL_FACE);let ee=F.side===tn;_e&&(ee=!ee),de(ee),F.blending===Vr&&F.transparent===!1?ce(Yn):ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let me=F.stencilWrite;a.setTest(me),me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function xe(F){F!==Qu?(re(n.CULL_FACE),F!==U&&(F===$c?n.cullFace(n.BACK):F===ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),U=F}function Ge(F){F!==R&&($&&n.lineWidth(F),R=F)}function Fe(F,_e,ee){F?(re(n.POLYGON_OFFSET_FILL),(L!==_e||B!==ee)&&(L=_e,B=ee,o.getReversed()&&(_e=-_e),n.polygonOffset(_e,ee))):ve(n.POLYGON_OFFSET_FILL)}function Pe(F){F?re(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Be(F){F===void 0&&(F=n.TEXTURE0+W-1),Q!==F&&(n.activeTexture(F),Q=F)}function P(F,_e,ee){ee===void 0&&(Q===null?ee=n.TEXTURE0+W-1:ee=Q);let me=ie[ee];me===void 0&&(me={type:void 0,texture:void 0},ie[ee]=me),(me.type!==F||me.texture!==_e)&&(Q!==ee&&(n.activeTexture(ee),Q=ee),n.bindTexture(F,_e||j[F]),me.type=F,me.texture=_e)}function rt(){let F=ie[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function v(){try{n.texSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function k(){try{n.texSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function pe(){try{n.texStorage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function ge(){try{n.texStorage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function K(){try{n.texImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function ne(){try{n.texImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function z(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function oe(F,_e){f[F]!==_e&&(n.pixelStorei(F,_e),f[F]=_e)}function J(F){at.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function Y(F){Je.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Je.copy(F))}function ue(F,_e){let ee=c.get(_e);ee===void 0&&(ee=new WeakMap,c.set(_e,ee));let me=ee.get(F);me===void 0&&(me=n.getUniformBlockIndex(_e,F.name),ee.set(F,me))}function Me(F,_e){let me=c.get(_e).get(F);l.get(_e)!==me&&(n.uniformBlockBinding(_e,me,F.__bindingPointIndex),l.set(_e,me))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,ie={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,S=null,y=null,b=null,w=null,E=null,M=null,x=new Ze(0,0,0),T=0,I=!1,N=null,U=null,R=null,L=null,B=null,at.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ve,bindFramebuffer:$e,drawBuffers:be,useProgram:Ve,setBlending:ce,setMaterial:he,setFlipSided:de,setCullFace:xe,setLineWidth:Ge,setPolygonOffset:Fe,setScissorTest:Pe,activeTexture:Be,bindTexture:P,unbindTexture:rt,compressedTexImage2D:Ke,compressedTexImage3D:C,texImage2D:K,texImage3D:ne,pixelStorei:oe,getParameter:z,updateUBOMapping:ue,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:ge,texSubImage2D:v,texSubImage3D:k,compressedTexSubImage2D:H,compressedTexSubImage3D:Z,scissor:J,viewport:Y,reset:ke}}function PM(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,f=new Set,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return m?new OffscreenCanvas(C,v):bs("canvas")}function p(C,v,k){let H=1,Z=Ke(C);if((Z.width>k||Z.height>k)&&(H=k/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(H*Z.width),ge=Math.floor(H*Z.height);d===void 0&&(d=_(pe,ge));let K=v?_(pe,ge):d;return K.width=pe,K.height=ge,K.getContext("2d").drawImage(C,0,0,pe,ge),We("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+pe+"x"+ge+")."),K}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function g(C){return C.generateMipmaps}function S(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,v,k,H,Z,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;H&&(ge=e.get("EXT_texture_norm16"),ge||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),k===n.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),v===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),k===n.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),k===n.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let ne=pe?vs:st.getTransfer(Z);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=ne===ut?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),k===n.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function w(C,v){let k;return C?v===null||v===In||v===Wr?k=n.DEPTH24_STENCIL8:v===Rn?k=n.DEPTH32F_STENCIL8:v===Gr&&(k=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===In||v===Wr?k=n.DEPTH_COMPONENT24:v===Rn?k=n.DEPTH_COMPONENT32F:v===Gr&&(k=n.DEPTH_COMPONENT16),k}function E(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function M(C){let v=C.target;v.removeEventListener("dispose",M),T(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function x(C){let v=C.target;v.removeEventListener("dispose",x),N(v)}function T(C){let v=i.get(C);if(v.__webglInit===void 0)return;let k=C.source,H=u.get(k);if(H){let Z=H[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&I(C),Object.keys(H).length===0&&u.delete(k)}i.remove(C)}function I(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let k=C.source,H=u.get(k);delete H[v.__cacheKey],o.memory.textures--}function N(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let Z=0;Z<v.__webglFramebuffer[H].length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[H][Z]);else n.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)n.deleteFramebuffer(v.__webglFramebuffer[H]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=C.textures;for(let H=0,Z=k.length;H<Z;H++){let pe=i.get(k[H]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(k[H])}i.remove(C)}let U=0;function R(){U=0}function L(){return U}function B(C){U=C}function W(){let C=U;return C>=r.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,C}function $(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function se(C,v){let k=i.get(C);if(C.isVideoTexture&&P(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let H=C.image;if(H===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(k,C,v);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function X(C,v){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ve(k,C,v);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function Q(C,v){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ve(k,C,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function ie(C,v){let k=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&k.__version!==C.version){$e(k,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let Le={[wr]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[sa]:n.MIRRORED_REPEAT},Ce={[Ot]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},at={[Af]:n.NEVER,[Pf]:n.ALWAYS,[Tf]:n.LESS,[Ml]:n.LEQUAL,[Cf]:n.EQUAL,[Sl]:n.GEQUAL,[If]:n.GREATER,[Rf]:n.NOTEQUAL};function Je(C,v){if(v.type===Rn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vt||v.magFilter===Ba||v.magFilter===Js||v.magFilter===Ci||v.minFilter===Vt||v.minFilter===Ba||v.minFilter===Js||v.minFilter===Ci)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Le[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Le[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Le[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ce[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ce[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ot||v.minFilter!==Js&&v.minFilter!==Ci||v.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function tt(C,v){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",M));let H=v.source,Z=u.get(H);Z===void 0&&(Z={},u.set(H,Z));let pe=$(v);if(pe!==C.__cacheKey){Z[pe]===void 0&&(Z[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[pe].usedTimes++;let ge=Z[C.__cacheKey];ge!==void 0&&(Z[C.__cacheKey].usedTimes--,ge.usedTimes===0&&I(v)),C.__cacheKey=pe,C.__webglTexture=Z[pe].texture}return k}function j(C,v,k){return Math.floor(Math.floor(C/k)/v)}function re(C,v,k,H){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,H,v.data);else{pe.sort((oe,J)=>oe.start-J.start);let ge=0;for(let oe=1;oe<pe.length;oe++){let J=pe[ge],Y=pe[oe],ue=J.start+J.count,Me=j(Y.start,v.width,4),ke=j(J.start,v.width,4);Y.start<=ue+1&&Me===ke&&j(Y.start+Y.count-1,v.width,4)===Me?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++ge,pe[ge]=Y)}pe.length=ge+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),z=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let oe=0,J=pe.length;oe<J;oe++){let Y=pe[oe],ue=Math.floor(Y.start/4),Me=Math.ceil(Y.count/4),ke=ue%v.width,F=Math.floor(ue/v.width),_e=Me,ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,ke,F,_e,ee,k,H,v.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,z)}}function ve(C,v,k){let H=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=n.TEXTURE_3D);let Z=tt(C,v),pe=v.source;t.bindTexture(H,C.__webglTexture,n.TEXTURE0+k);let ge=i.get(pe);if(pe.version!==ge.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ee=st.getPrimaries(st.workingColorSpace),me=v.colorSpace===ci?null:st.getPrimaries(v.colorSpace),we=v.colorSpace===ci||ee===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=p(v.image,!1,r.maxTextureSize);ne=rt(v,ne);let z=s.convert(v.format,v.colorSpace),oe=s.convert(v.type),J=b(v.internalFormat,z,oe,v.normalized,v.colorSpace,v.isVideoTexture);Je(H,v);let Y,ue=v.mipmaps,Me=v.isVideoTexture!==!0,ke=ge.__version===void 0||Z===!0,F=pe.dataReady,_e=E(v,ne);if(v.isDepthTexture)J=w(v.format===Ii,v.type),ke&&(Me?t.texStorage2D(n.TEXTURE_2D,1,J,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,J,ne.width,ne.height,0,z,oe,null));else if(v.isDataTexture)if(ue.length>0){Me&&ke&&t.texStorage2D(n.TEXTURE_2D,_e,J,ue[0].width,ue[0].height);for(let ee=0,me=ue.length;ee<me;ee++)Y=ue[ee],Me?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Y.width,Y.height,z,oe,Y.data):t.texImage2D(n.TEXTURE_2D,ee,J,Y.width,Y.height,0,z,oe,Y.data);v.generateMipmaps=!1}else Me?(ke&&t.texStorage2D(n.TEXTURE_2D,_e,J,ne.width,ne.height),F&&re(v,ne,z,oe)):t.texImage2D(n.TEXTURE_2D,0,J,ne.width,ne.height,0,z,oe,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Me&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,J,ue[0].width,ue[0].height,ne.depth);for(let ee=0,me=ue.length;ee<me;ee++)if(Y=ue[ee],v.format!==vn)if(z!==null)if(Me){if(F)if(v.layerUpdates.size>0){let we=yh(Y.width,Y.height,v.format,v.type);for(let ae of v.layerUpdates){let ze=Y.data.subarray(ae*we/Y.data.BYTES_PER_ELEMENT,(ae+1)*we/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,ae,Y.width,Y.height,1,z,ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Y.width,Y.height,ne.depth,z,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,J,Y.width,Y.height,ne.depth,0,Y.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Y.width,Y.height,ne.depth,z,oe,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,J,Y.width,Y.height,ne.depth,0,z,oe,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Me&&ke&&t.texStorage2D(n.TEXTURE_2D,_e,J,ue[0].width,ue[0].height);for(let ee=0,me=ue.length;ee<me;ee++)Y=ue[ee],v.format!==vn?z!==null?Me?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Y.width,Y.height,z,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,J,Y.width,Y.height,0,Y.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Y.width,Y.height,z,oe,Y.data):t.texImage2D(n.TEXTURE_2D,ee,J,Y.width,Y.height,0,z,oe,Y.data)}else if(v.isDataArrayTexture)if(Me){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,J,ne.width,ne.height,ne.depth),F)if(v.layerUpdates.size>0){let ee=yh(ne.width,ne.height,v.format,v.type);for(let me of v.layerUpdates){let we=ne.data.subarray(me*ee/ne.data.BYTES_PER_ELEMENT,(me+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,ne.width,ne.height,1,z,oe,we)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,z,oe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,ne.width,ne.height,ne.depth,0,z,oe,ne.data);else if(v.isData3DTexture)Me?(ke&&t.texStorage3D(n.TEXTURE_3D,_e,J,ne.width,ne.height,ne.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,z,oe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,J,ne.width,ne.height,ne.depth,0,z,oe,ne.data);else if(v.isFramebufferTexture){if(ke)if(Me)t.texStorage2D(n.TEXTURE_2D,_e,J,ne.width,ne.height);else{let ee=ne.width,me=ne.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,J,ee,me,0,z,oe,null),ee>>=1,me>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ee=n.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),ne.parentNode!==ee){ee.appendChild(ne),f.add(v),ee.onpaint=me=>{let we=me.changedElements;for(let ae of f)we.includes(ae.image)&&(ae.needsUpdate=!0)},ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let we=n.RGBA,ae=n.RGBA,ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,ae,ze,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(Me&&ke){let ee=Ke(ue[0]);t.texStorage2D(n.TEXTURE_2D,_e,J,ee.width,ee.height)}for(let ee=0,me=ue.length;ee<me;ee++)Y=ue[ee],Me?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,z,oe,Y):t.texImage2D(n.TEXTURE_2D,ee,J,z,oe,Y);v.generateMipmaps=!1}else if(Me){if(ke){let ee=Ke(ne);t.texStorage2D(n.TEXTURE_2D,_e,J,ee.width,ee.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z,oe,ne)}else t.texImage2D(n.TEXTURE_2D,0,J,z,oe,ne);g(v)&&S(H),ge.__version=pe.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function $e(C,v,k){if(v.image.length!==6)return;let H=tt(C,v),Z=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let pe=i.get(Z);if(Z.version!==pe.__version||H===!0){t.activeTexture(n.TEXTURE0+k);let ge=st.getPrimaries(st.workingColorSpace),K=v.colorSpace===ci?null:st.getPrimaries(v.colorSpace),ne=v.colorSpace===ci||ge===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let z=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,J=[];for(let ae=0;ae<6;ae++)!z&&!oe?J[ae]=p(v.image[ae],!0,r.maxCubemapSize):J[ae]=oe?v.image[ae].image:v.image[ae],J[ae]=rt(v,J[ae]);let Y=J[0],ue=s.convert(v.format,v.colorSpace),Me=s.convert(v.type),ke=b(v.internalFormat,ue,Me,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,_e=pe.__version===void 0||H===!0,ee=Z.dataReady,me=E(v,Y);Je(n.TEXTURE_CUBE_MAP,v);let we;if(z){F&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ke,Y.width,Y.height);for(let ae=0;ae<6;ae++){we=J[ae].mipmaps;for(let ze=0;ze<we.length;ze++){let Ue=we[ze];v.format!==vn?ue!==null?F?ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,Ue.width,Ue.height,ue,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,ke,Ue.width,Ue.height,0,Ue.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,Ue.width,Ue.height,ue,Me,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,ke,Ue.width,Ue.height,0,ue,Me,Ue.data)}}}else{if(we=v.mipmaps,F&&_e){we.length>0&&me++;let ae=Ke(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ke,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(oe){F?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,J[ae].width,J[ae].height,ue,Me,J[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,J[ae].width,J[ae].height,0,ue,Me,J[ae].data);for(let ze=0;ze<we.length;ze++){let xt=we[ze].image[ae].image;F?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,xt.width,xt.height,ue,Me,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,ke,xt.width,xt.height,0,ue,Me,xt.data)}}else{F?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ue,Me,J[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,ue,Me,J[ae]);for(let ze=0;ze<we.length;ze++){let Ue=we[ze];F?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,ue,Me,Ue.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,ke,ue,Me,Ue.image[ae])}}}g(v)&&S(n.TEXTURE_CUBE_MAP),pe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function be(C,v,k,H,Z,pe){let ge=s.convert(k.format,k.colorSpace),K=s.convert(k.type),ne=b(k.internalFormat,ge,K,k.normalized,k.colorSpace),z=i.get(v),oe=i.get(k);if(oe.__renderTarget=v,!z.__hasExternalTextures){let J=Math.max(1,v.width>>pe),Y=Math.max(1,v.height>>pe);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,pe,ne,J,Y,v.depth,0,ge,K,null):t.texImage2D(Z,pe,ne,J,Y,0,ge,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,Z,oe.__webglTexture,0,Pe(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,Z,oe.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(C,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let H=v.depthTexture,Z=H&&H.isDepthTexture?H.type:null,pe=w(v.stencilBuffer,Z),ge=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Be(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(v),pe,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(v),pe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,pe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,C)}else{let H=v.textures;for(let Z=0;Z<H.length;Z++){let pe=H[Z],ge=s.convert(pe.format,pe.colorSpace),K=s.convert(pe.type),ne=b(pe.internalFormat,ge,K,pe.normalized,pe.colorSpace);Be(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(v),ne,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(C,v,k){let H=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(v.depthTexture);if(Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,v.depthTexture.addEventListener("dispose",M)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Je(n.TEXTURE_CUBE_MAP,v.depthTexture);let z=s.convert(v.depthTexture.format),oe=s.convert(v.depthTexture.type),J;v.depthTexture.format===Vn?J=n.DEPTH_COMPONENT24:v.depthTexture.format===Ii&&(J=n.DEPTH24_STENCIL8);for(let Y=0;Y<6;Y++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,J,v.width,v.height,0,z,oe,null)}}else se(v.depthTexture,0);let pe=Z.__webglTexture,ge=Pe(v),K=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ne=v.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Vn)Be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,K,pe,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,ne,K,pe,0);else if(v.depthTexture.format===Ii)Be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,K,pe,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,ne,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(C){let v=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=H}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let H=0;H<6;H++)qe(v.__webglFramebuffer[H],C,H);else{let H=C.texture.mipmaps;H&&H.length>0?qe(v.__webglFramebuffer[0],C,0):qe(v.__webglFramebuffer,C,0)}else if(k){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=n.createRenderbuffer(),Ve(v.__webglDepthbuffer[H],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,pe)}}else{let H=C.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ve(v.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,v,k){let H=i.get(C);v!==void 0&&be(H.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&te(C)}function he(C){let v=C.texture,k=i.get(C),H=i.get(v);C.addEventListener("dispose",x);let Z=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ge=Z.length>1;if(ge||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=v.version,o.memory.textures++),pe){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let ne=0;ne<v.mipmaps.length;ne++)k.__webglFramebuffer[K][ne]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ge)for(let K=0,ne=Z.length;K<ne;K++){let z=i.get(Z[K]);z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Be(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let ne=Z[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let z=s.convert(ne.format,ne.colorSpace),oe=s.convert(ne.type),J=b(ne.internalFormat,z,oe,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),Y=Pe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,J,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Je(n.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)be(k.__webglFramebuffer[K][ne],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne);else be(k.__webglFramebuffer[K],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);g(v)&&S(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let K=0,ne=Z.length;K<ne;K++){let z=Z[K],oe=i.get(z),J=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),Je(J,z),be(k.__webglFramebuffer,C,z,n.COLOR_ATTACHMENT0+K,J,0),g(z)&&S(J)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,H.__webglTexture),Je(K,v),v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)be(k.__webglFramebuffer[ne],C,v,n.COLOR_ATTACHMENT0,K,ne);else be(k.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,K,0);g(v)&&S(K),t.unbindTexture()}C.depthBuffer&&te(C)}function de(C){let v=C.textures;for(let k=0,H=v.length;k<H;k++){let Z=v[k];if(g(Z)){let pe=y(C),ge=i.get(Z).__webglTexture;t.bindTexture(pe,ge),S(pe),t.unbindTexture()}}}let xe=[],Ge=[];function Fe(C){if(C.samples>0){if(Be(C)===!1){let v=C.textures,k=C.width,H=C.height,Z=n.COLOR_BUFFER_BIT,pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(C),K=v.length>1;if(K)for(let z=0;z<v.length;z++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let ne=C.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let z=0;z<v.length;z++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[z]);let oe=i.get(v[z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,k,H,0,0,k,H,Z,n.NEAREST),l===!0&&(xe.length=0,Ge.length=0,xe.push(n.COLOR_ATTACHMENT0+z),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(xe.push(pe),Ge.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let z=0;z<v.length;z++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,ge.__webglColorRenderbuffer[z]);let oe=i.get(v[z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Pe(C){return Math.min(r.maxSamples,C.samples)}function Be(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function P(C){let v=o.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function rt(C,v){let k=C.colorSpace,H=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ys&&k!==ci&&(st.getTransfer(k)===ut?(H!==vn||Z!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",k)),v}function Ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=R,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=se,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=ie,this.rebindTextures=ce,this.setupRenderTarget=he,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function LM(n,e){function t(i,r=ci){let s,o=st.getTransfer(r);if(i===an)return n.UNSIGNED_BYTE;if(i===za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===oh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===ka)return n.INT;if(i===In)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===hh)return n.RGB;if(i===vn)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Wa)return n.RGBA_INTEGER;if(i===Ks||i===js||i===Qs||i===eo)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ks)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ks)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Xa||i===qa||i===Ya)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ja||i===Ka||i===ja||i===Qa||i===to||i===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Za||i===Ja)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ja)return s.COMPRESSED_R11_EAC;if(i===Qa)return s.COMPRESSED_SIGNED_R11_EAC;if(i===to)return s.COMPRESSED_RG11_EAC;if(i===el)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===hl||i===dl||i===ul||i===fl||i===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===_l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ml)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===yl||i===no||i===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fn({vertexShader:NM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Gn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",p=new Nh,g={},S=t.getContextAttributes(),y=null,b=null,w=[],E=[],M=new ye,x=null,T=null,I=new Ht;I.viewport=new At;let N=new Ht;N.viewport=new At;let U=[I,N],R=new Da,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=w[j];return re===void 0&&(re=new Rr,w[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=w[j];return re===void 0&&(re=new Rr,w[j]=re),re.getGripSpace()},this.getHand=function(j){let re=w[j];return re===void 0&&(re=new Rr,w[j]=re),re.getHandSpace()};function W(j){let re=E.indexOf(j.inputSource);if(re===-1)return;let ve=w[re];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",se);for(let j=0;j<w.length;j++){let re=E[j];re!==null&&(E[j]=null,w[j].disconnect(re))}L=null,B=null,p.reset();for(let j in g)delete g[j];if(e.setRenderTarget(y),u=null,d=null,f=null,r=null,b=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(M.width,M.height,!1),T!==null){let j=T.camera;j.fov=T.fov,j.zoom=T.zoom,j.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",$),r.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,$e=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Ii:Vn,$e=S.stencil?Wr:In);let Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:vn,type:an,depthTexture:new bi(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new sn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(j){for(let re=0;re<j.removed.length;re++){let ve=j.removed[re],$e=E.indexOf(ve);$e>=0&&(E[$e]=null,w[$e].disconnect(ve))}for(let re=0;re<j.added.length;re++){let ve=j.added[re],$e=E.indexOf(ve);if($e===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=E.length){E.push(ve),$e=Ve;break}else if(E[Ve]===null){E[Ve]=ve,$e=Ve;break}if($e===-1)break}let be=w[$e];be&&be.connect(ve)}}let X=new D,Q=new D;function ie(j,re,ve){X.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);let $e=X.distanceTo(Q),be=re.projectionMatrix.elements,Ve=ve.projectionMatrix.elements,qe=be[14]/(be[10]-1),te=be[14]/(be[10]+1),ce=(be[9]+1)/be[5],he=(be[9]-1)/be[5],de=(be[8]-1)/be[0],xe=(Ve[8]+1)/Ve[0],Ge=qe*de,Fe=qe*xe,Pe=$e/(-de+xe),Be=Pe*-de;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Be),j.translateZ(Pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),be[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let P=qe+Pe,rt=te+Pe,Ke=Ge-Be,C=Fe+($e-Be),v=ce*te/rt*P,k=he*te/rt*P;j.projectionMatrix.makePerspective(Ke,C,v,k,P,rt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Le(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let re=j.near,ve=j.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),R.near=N.near=I.near=re,R.far=N.far=I.far=ve,(L!==R.near||B!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,B=R.far),R.layers.mask=j.layers.mask|6,I.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;let $e=j.parent,be=R.cameras;Le(R,$e);for(let Ve=0;Ve<be.length;Ve++)Le(be[Ve],$e);be.length===2?ie(R,I,N):R.projectionMatrix.copy(I.projectionMatrix),T===null&&j.isPerspectiveCamera&&(T={camera:j,fov:j.fov,zoom:j.zoom}),Ce(j,R,$e)};function Ce(j,re,ve){ve===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Tr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(j){return g[j]};let at=null;function Je(j,re){if(h=re.getViewerPose(c||o),m=re,h!==null){let ve=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let $e=!1;ve.length!==R.cameras.length&&(R.cameras.length=0,$e=!0);for(let te=0;te<ve.length;te++){let ce=ve[te],he=null;if(u!==null)he=u.getViewport(ce);else{let xe=f.getViewSubImage(d,ce);he=xe.viewport,te===0&&(e.setRenderTargetTextures(b,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(b))}let de=U[te];de===void 0&&(de=new Ht,de.layers.enable(te),de.viewport=new At,U[te]=de),de.matrix.fromArray(ce.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(ce.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(he.x,he.y,he.width,he.height),te===0&&(R.matrix.copy(de.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),$e===!0&&R.cameras.push(de)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let te=f.getDepthInformation(ve[0]);te&&te.isValid&&te.texture&&p.init(te,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let te=0;te<ve.length;te++){let ce=ve[te].camera;if(ce){let he=g[ce];he||(he=new Is,g[ce]=he);let de=f.getCameraImage(ce);he.sourceTexture=de}}}}for(let ve=0;ve<w.length;ve++){let $e=E[ve],be=w[ve];$e!==null&&be!==void 0&&be.update($e,re,c||o)}at&&at(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}let tt=new up;tt.setAnimationLoop(Je),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},FM=new vt,xp=new Ye;xp.set(-1,0,0,0,1,0,0,0,1);function UM(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,gh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,S,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,b)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),y=S.envMap,b=S.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function OM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let E=w.program;i.uniformBlockBinding(b,E)}function c(b,w){let E=r[b.id];E===void 0&&(p(b),E=h(b),r[b.id]=E,b.addEventListener("dispose",S));let M=w.program;i.updateUBOMapping(b,M);let x=e.render.frame;s[b.id]!==x&&(d(b),s[b.id]=x)}function h(b){let w=f();b.__bindingPointIndex=w;let E=n.createBuffer(),M=b.__size,x=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,E),E}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=r[b.id],E=b.uniforms,M=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let x=0,T=E.length;x<T;x++){let I=E[x];if(Array.isArray(I))for(let N=0,U=I.length;N<U;N++)u(I[N],x,N,M);else u(I,x,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,w,E,M){if(_(b,w,E,M)===!0){let x=b.__offset,T=b.value;if(Array.isArray(T)){let I=0;for(let N=0;N<T.length;N++){let U=T[N],R=g(U);m(U,b.__data,I),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(I+=R.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,b.__data)}}function m(b,w,E){typeof b=="number"||typeof b=="boolean"?w[0]=b:b.isMatrix3?(w[0]=b.elements[0],w[1]=b.elements[1],w[2]=b.elements[2],w[3]=0,w[4]=b.elements[3],w[5]=b.elements[4],w[6]=b.elements[5],w[7]=0,w[8]=b.elements[6],w[9]=b.elements[7],w[10]=b.elements[8],w[11]=0):ArrayBuffer.isView(b)?w.set(new b.constructor(b.buffer,b.byteOffset,w.length)):b.toArray(w,E)}function _(b,w,E,M){let x=b.value,T=w+"_"+E;if(M[T]===void 0)return typeof x=="number"||typeof x=="boolean"?M[T]=x:ArrayBuffer.isView(x)?M[T]=x.slice():M[T]=x.clone(),!0;{let I=M[T];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return M[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function p(b){let w=b.uniforms,E=0,M=16;for(let T=0,I=w.length;T<I;T++){let N=Array.isArray(w[T])?w[T]:[w[T]];for(let U=0,R=N.length;U<R;U++){let L=N[U],B=Array.isArray(L.value)?L.value:[L.value];for(let W=0,$=B.length;W<$;W++){let se=B[W],X=g(se),Q=E%M,ie=Q%X.boundary,Le=Q+ie;E+=ie,Le!==0&&M-Le<X.storage&&(E+=M-Le),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=E,E+=X.storage}}}let x=E%M;return x>0&&(E+=M-x),b.__size=E,b.__cache={},this}function g(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),w}function S(b){let w=b.target;w.removeEventListener("dispose",S);let E=o.indexOf(w.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function y(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:y}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function kM(){return Zn===null&&(Zn=new ha(BM,16,16,Ri,Pn),Zn.name="DFG_LUT",Zn.minFilter=Vt,Zn.magFilter=Vt,Zn.wrapS=zn,Zn.wrapT=zn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Cl=class{constructor(e={}){let{canvas:t=Nf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=an}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=u,p=new Set([Wa,Ga,Va]),g=new Set([an,In,Gr,Wr,za,Ha]),S=new Uint32Array(4),y=new Int32Array(4),b=new D,w=null,E=null,M=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,U=null,R=null,L=null,B=null;this._outputColorSpace=Qt;let W=0,$=0,se=null,X=-1,Q=null,ie=new At,Le=new At,Ce=null,at=new Ze(0),Je=0,tt=t.width,j=t.height,re=1,ve=null,$e=null,be=new At(0,0,tt,j),Ve=new At(0,0,tt,j),qe=!1,te=new Lr,ce=!1,he=!1,de=new vt,xe=new D,Ge=new At,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Be(){return se===null?re:1}let P=i;function rt(A,O){return t.getContext(A,O)}let Ke,C,v,k,H,Z,pe,ge,K,ne,z,oe,J,Y,ue,Me,ke,F,_e,ee,me,we,ae;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Mn,!1),P===null){let O="webgl2";if(P=rt(O,A),P===null)throw rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(A){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Xe("WebGLRenderer: "+A.message),A}function ze(){Ke=new Xv(P),Ke.init(),me=new LM(P,Ke),C=new Uv(P,Ke,e,me),v=new RM(P,Ke),C.reversedDepthBuffer&&d&&v.buffers.depth.setReversed(!0),R=P.createFramebuffer(),L=P.createFramebuffer(),B=P.createFramebuffer(),k=new Zv(P),H=new gM,Z=new PM(P,Ke,v,H,C,me,k),pe=new $v(I),ge=new K_(P),we=new Dv(P,ge),K=new qv(P,ge,k,we),ne=new Kv(P,K,ge,we,k),F=new Jv(P,C,Z),ue=new Ov(H),z=new mM(I,pe,Ke,C,we,ue),oe=new UM(I,H),J=new xM,Y=new wM(Ke),ke=new Nv(I,pe,v,ne,m,l),Me=new IM(I,ne,C),ae=new OM(P,k,C,v),_e=new Fv(P,Ke,k),ee=new Yv(P,Ke,k),k.programs=z.programs,I.capabilities=C,I.extensions=Ke,I.properties=H,I.renderLists=J,I.shadowMap=Me,I.state=v,I.info=k}_!==an&&(T=new Qv(_,t.width,t.height,a,r,s));let Ue=new Dh(I,P);this.xr=Ue,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A!==void 0&&(re=A,this.setSize(tt,j,!1))},this.getSize=function(A){return A.set(tt,j)},this.setSize=function(A,O,q=!0){if(Ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=A,j=O,t.width=Math.floor(A*re),t.height=Math.floor(O*re),q===!0&&(t.style.width=A+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(tt*re,j*re).floor()},this.setDrawingBufferSize=function(A,O,q){tt=A,j=O,re=q,t.width=Math.floor(A*q),t.height=Math.floor(O*q),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===an){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,O,q,V){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,O,q,V),v.viewport(ie.copy(be).multiplyScalar(re).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,O,q,V){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,O,q,V),v.scissor(Le.copy(Ve).multiplyScalar(re).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){v.setScissorTest(qe=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,q=!0){let V=0;if(A){let G=!1;if(se!==null){let Te=se.texture.format;G=p.has(Te)}if(G){let Te=se.texture.type,Re=g.has(Te),Ae=ke.getClearColor(),Ne=ke.getClearAlpha(),Oe=Ae.r,Qe=Ae.g,it=Ae.b;Re?(S[0]=Oe,S[1]=Qe,S[2]=it,S[3]=Ne,P.clearBufferuiv(P.COLOR,0,S)):(y[0]=Oe,y[1]=Qe,y[2]=it,y[3]=Ne,P.clearBufferiv(P.COLOR,0,y))}else V|=P.COLOR_BUFFER_BIT}O&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),ke.dispose(),J.dispose(),Y.dispose(),H.dispose(),pe.dispose(),ne.dispose(),we.dispose(),ae.dispose(),z.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Vh),Ue.removeEventListener("sessionend",Gh),Ni.stop()};function xt(A){A.preventDefault(),fh("WebGLRenderer: Context Lost."),N=!0}function ct(){fh("WebGLRenderer: Context Restored."),N=!1;let A=k.autoReset,O=Me.enabled,q=Me.autoUpdate,V=Me.needsUpdate,G=Me.type;ze(),k.autoReset=A,Me.enabled=O,Me.autoUpdate=q,Me.needsUpdate=V,Me.type=G}function Mn(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ln(A){let O=A.target;O.removeEventListener("dispose",Ln),Up(O)}function Up(A){Op(A),H.remove(A)}function Op(A){let O=H.get(A).programs;O!==void 0&&(O.forEach(function(q){z.releaseProgram(q)}),A.isShaderMaterial&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,V,G,Te){O===null&&(O=Fe);let Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,Ae=zp(A,O,q,V,G);v.setMaterial(V,Re);let Ne=q.index,Oe=1;if(V.wireframe===!0){if(Ne=K.getWireframeAttribute(q),Ne===void 0)return;Oe=2}let Qe=q.drawRange,it=q.attributes.position,De=Qe.start*Oe,ht=(Qe.start+Qe.count)*Oe;Te!==null&&(De=Math.max(De,Te.start*Oe),ht=Math.min(ht,(Te.start+Te.count)*Oe)),Ne!==null?(De=Math.max(De,0),ht=Math.min(ht,Ne.count)):it!=null&&(De=Math.max(De,0),ht=Math.min(ht,it.count));let It=ht-De;if(It<0||It===1/0)return;we.setup(G,V,Ae,q,Ne);let Mt,_t=_e;if(Ne!==null&&(Mt=ge.get(Ne),_t=ee,_t.setIndex(Mt)),G.isMesh)V.wireframe===!0?(v.setLineWidth(V.wireframeLinewidth*Be()),_t.setMode(P.LINES)):_t.setMode(P.TRIANGLES);else if(G.isLine){let Wt=V.linewidth;Wt===void 0&&(Wt=1),v.setLineWidth(Wt*Be()),G.isLineSegments?_t.setMode(P.LINES):G.isLineLoop?_t.setMode(P.LINE_LOOP):_t.setMode(P.LINE_STRIP)}else G.isPoints?_t.setMode(P.POINTS):G.isSprite&&_t.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Wt=G._multiDrawStarts,Ie=G._multiDrawCounts,Zt=G._multiDrawCount,lt=Ne?ge.get(Ne).bytesPerElement:1,mn=H.get(V).currentProgram.getUniforms();for(let Nn=0;Nn<Zt;Nn++)mn.setValue(P,"_gl_DrawID",Nn),_t.render(Wt[Nn]/lt,Ie[Nn])}else if(G.isInstancedMesh)_t.renderInstances(De,It,G.count);else if(q.isInstancedBufferGeometry){let Wt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,Wt);_t.renderInstances(De,It,Ie)}else _t.render(De,It)};function Hh(A,O,q,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),ce===!0&&ue.setState(A,q,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,fo(A,O,V),A.side=Xn,A.needsUpdate=!0,fo(A,O,V),A.side=qn):fo(A,O,V)}this.compile=function(A,O,q=null){q===null&&(q=A),U!==null&&U.renderStart(A,O,q),E=Y.get(q),E.init(O),x.push(E),q.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),he=this.localClippingEnabled,ce=ue.init(this.clippingPlanes,he),ce===!0&&ue.setGlobalState(this.clippingPlanes,O),U!==null&&Me.render(E.state.shadowsArray,q,O);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Te=G.material;if(Te)if(Array.isArray(Te))for(let Re=0;Re<Te.length;Re++){let Ae=Te[Re];Hh(Ae,q,O,G),V.add(Ae)}else Hh(Te,q,O,G),V.add(Te)}),E=x.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,O,q=null){let V=this.compile(A,O,q);return new Promise(G=>{function Te(){if(V.forEach(function(Re){let Ne=H.get(Re).currentProgram;(Ne===void 0||Ne.isReady())&&V.delete(Re)}),V.size===0){G(A);return}setTimeout(Te,10)}Ke.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Dl=null;function Bp(A){Dl&&Dl(A)}function Vh(){Ni.stop()}function Gh(){Ni.start()}let Ni=new up;Ni.setAnimationLoop(Bp),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){Dl=A,Ue.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},Ue.addEventListener("sessionstart",Vh),Ue.addEventListener("sessionend",Gh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,O);let q=Ue.enabled===!0&&Ue.isPresenting===!0,V=T!==null&&(se===null||q)&&T.begin(I,se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(O),O=Ue.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,O,se),E=Y.get(A,x.length),E.init(O),E.state.textureUnits=Z.getTextureUnits(),x.push(E),de.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),te.setFromProjectionMatrix(de,Tn,O.reversedDepth),he=this.localClippingEnabled,ce=ue.init(this.clippingPlanes,he),w=J.get(A,M.length),w.init(),M.push(w),Ue.enabled===!0&&Ue.isPresenting===!0){let Re=I.xr.getDepthSensingMesh();Re!==null&&Fl(Re,O,-1/0,I.sortObjects)}Fl(A,O,0,I.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(ve,$e),Pe=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,Pe&&ke.addToRenderList(w,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&ue.beginShadows();let G=E.state.shadowsArray;if(Me.render(G,A,O),ce===!0&&ue.endShadows(),(V&&T.hasRenderPass())===!1){let Re=w.opaque,Ae=w.transmissive;if(E.setupLights(),O.isArrayCamera){let Ne=O.cameras;if(Ae.length>0)for(let Oe=0,Qe=Ne.length;Oe<Qe;Oe++){let it=Ne[Oe];$h(Re,Ae,A,it)}Pe&&ke.render(A);for(let Oe=0,Qe=Ne.length;Oe<Qe;Oe++){let it=Ne[Oe];Wh(w,A,it,it.viewport)}}else Ae.length>0&&$h(Re,Ae,A,O),Pe&&ke.render(A),Wh(w,A,O)}se!==null&&$===0&&(Z.updateMultisampleRenderTarget(se),Z.updateRenderTargetMipmap(se)),V&&T.end(I),A.isScene===!0&&A.onAfterRender(I,A,O),we.resetDefaultState(),X=-1,Q=null,x.pop(),x.length>0?(E=x[x.length-1],Z.setTextureUnits(E.state.textureUnits),ce===!0&&ue.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,U!==null&&U.renderEnd()};function Fl(A,O,q,V){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLightProbeGrid)E.pushLightProbeGrid(A);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(te)){V&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let Re=ne.update(A),Ae=A.material;Ae.visible&&w.push(A,Re,Ae,q,Ge.z,null,O)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(te))){let Re=ne.update(A),Ae=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ge.copy(Re.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ae)){let Ne=Re.groups;for(let Oe=0,Qe=Ne.length;Oe<Qe;Oe++){let it=Ne[Oe],De=Ae[it.materialIndex];De&&De.visible&&w.push(A,Re,De,q,Ge.z,it,O)}}else Ae.visible&&w.push(A,Re,Ae,q,Ge.z,null,O)}}let Te=A.children;for(let Re=0,Ae=Te.length;Re<Ae;Re++)Fl(Te[Re],O,q,V)}function Wh(A,O,q,V){let{opaque:G,transmissive:Te,transparent:Re}=A;E.setupLightsView(q),ce===!0&&ue.setGlobalState(I.clippingPlanes,q),V&&v.viewport(ie.copy(V)),G.length>0&&uo(G,O,q),Te.length>0&&uo(Te,O,q),Re.length>0&&uo(Re,O,q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function $h(A,O,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let De=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:De?Pn:an,minFilter:Ci,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Te=E.state.transmissionRenderTarget[V.id],Re=V.viewport||ie;Te.setSize(Re.z*I.transmissionResolutionScale,Re.w*I.transmissionResolutionScale);let Ae=I.getRenderTarget(),Ne=I.getActiveCubeFace(),Oe=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(at),Je=I.getClearAlpha(),Je<1&&I.setClearColor(16777215,.5),I.clear(),Pe&&ke.render(q);let Qe=I.toneMapping;I.toneMapping=Cn;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),ce===!0&&ue.setGlobalState(I.clippingPlanes,V),uo(A,q,V),Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ht=0,It=O.length;ht<It;ht++){let Mt=O[ht],{object:_t,geometry:Wt,material:Ie,group:Zt}=Mt;if(Ie.side===qn&&_t.layers.test(V.layers)){let lt=Ie.side;Ie.side=tn,Ie.needsUpdate=!0,Xh(_t,q,V,Wt,Ie,Zt),Ie.side=lt,Ie.needsUpdate=!0,De=!0}}De===!0&&(Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te))}I.setRenderTarget(Ae,Ne,Oe),I.setClearColor(at,Je),it!==void 0&&(V.viewport=it),I.toneMapping=Qe}function uo(A,O,q){let V=O.isScene===!0?O.overrideMaterial:null;for(let G=0,Te=A.length;G<Te;G++){let Re=A[G],{object:Ae,geometry:Ne,group:Oe}=Re,Qe=Re.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),Ae.layers.test(q.layers)&&Xh(Ae,O,q,Ne,Qe,Oe)}}function Xh(A,O,q,V,G,Te){U!==null&&G.isNodeMaterial&&U.setObject(A,G),A.onBeforeRender(I,O,q,V,G,Te),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(I,O,q,V,A,Te),G.transparent===!0&&G.side===qn&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,I.renderBufferDirect(q,O,V,G,A,Te),G.side=Xn,G.needsUpdate=!0,I.renderBufferDirect(q,O,V,G,A,Te),G.side=qn):I.renderBufferDirect(q,O,V,G,A,Te),A.onAfterRender(I,O,q,V,G,Te)}function fo(A,O,q){O.isScene!==!0&&(O=Fe);let V=H.get(A),G=E.state.lights,Te=E.state.shadowsArray,Re=G.state.version,Ae=z.getParameters(A,G.state,Te,O,q,E.state.lightProbeGridArray),Ne=z.getProgramCacheKey(Ae),Oe=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=pe.get(A.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",Ln),Oe=new Map,V.programs=Oe);let it=Oe.get(Ne);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Re)return Yh(A,Ae),it}else Ae.uniforms=z.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,q,Ae),A.onBeforeCompile(Ae,I),it=z.acquireProgram(Ae,Ne),Oe.set(Ne,it),V.uniforms=Ae.uniforms;let De=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ue.uniform),Yh(A,Ae),V.needsLights=Vp(A),V.lightsStateVersion=Re,V.needsLights&&(De.ambientLightColor.value=G.state.ambient,De.lightProbe.value=G.state.probe,De.sunLights.value=G.state.sun,De.sunLightShadows.value=G.state.sunShadow,De.directionalLights.value=G.state.directional,De.directionalLightShadows.value=G.state.directionalShadow,De.spotLights.value=G.state.spot,De.spotLightShadows.value=G.state.spotShadow,De.rectAreaLights.value=G.state.rectArea,De.ltc_1.value=G.state.rectAreaLTC1,De.ltc_2.value=G.state.rectAreaLTC2,De.pointLights.value=G.state.point,De.pointLightShadows.value=G.state.pointShadow,De.hemisphereLights.value=G.state.hemi,De.sunShadowMatrix.value=G.state.sunShadowMatrix,De.sunShadowCascade.value=G.state.sunShadowCascade,De.directionalShadowMatrix.value=G.state.directionalShadowMatrix,De.spotLightMatrix.value=G.state.spotLightMatrix,De.spotLightMap.value=G.state.spotLightMap,De.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=E.state.lightProbeGridArray.length>0,V.currentProgram=it,V.uniformsList=null,it}function qh(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Yh(A,O){let q=H.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function kp(A,O){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(O.matrixWorld);for(let q=0,V=A.length;q<V;q++){let G=A[q];if(G.texture!==null&&G.boundingBox.containsPoint(b))return G}return null}function zp(A,O,q,V,G){O.isScene!==!0&&(O=Fe),Z.resetTextureUnits();let Te=O.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Ae=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=pe.get(V.envMap||Re,Ne),Qe=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,it=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!q.morphAttributes.position,ht=!!q.morphAttributes.normal,It=!!q.morphAttributes.color,Mt=Cn;V.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Wt=_t!==void 0?_t.length:0,Ie=H.get(V),Zt=E.state.lights;if(ce===!0&&(he===!0||A!==Q)){let yt=A===Q&&V.id===X;ue.setState(V,A,yt)}let lt=!1;V.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Zt.state.version||Ie.outputColorSpace!==Ae||G.isBatchedMesh&&Ie.batching===!1||!G.isBatchedMesh&&Ie.batching===!0||G.isBatchedMesh&&Ie.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ie.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ie.instancing===!1||!G.isInstancedMesh&&Ie.instancing===!0||G.isSkinnedMesh&&Ie.skinning===!1||!G.isSkinnedMesh&&Ie.skinning===!0||G.isInstancedMesh&&Ie.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ie.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ie.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ie.instancingMorph===!1&&G.morphTexture!==null||Ie.envMap!==Oe||V.fog===!0&&Ie.fog!==Te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ue.numPlanes||Ie.numIntersection!==ue.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==it||Ie.morphTargets!==De||Ie.morphNormals!==ht||Ie.morphColors!==It||Ie.toneMapping!==Mt||Ie.morphTargetsCount!==Wt||!!Ie.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,Ie.__version=V.version);let mn=Ie.currentProgram;lt===!0&&(mn=fo(V,O,G),U&&V.isNodeMaterial&&U.onUpdateProgram(V,mn,Ie));let Nn=!1,hi=!1,Qi=!1,pt=mn.getUniforms(),Ct=Ie.uniforms;if(v.useProgram(mn.program)&&(Nn=!0,hi=!0,Qi=!0),V.id!==X&&(X=V.id,hi=!0),Ie.needsLights){let yt=kp(E.state.lightProbeGridArray,G);Ie.lightProbeGrid!==yt&&(Ie.lightProbeGrid=yt,hi=!0)}if(Nn||Q!==A){v.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",A.projectionMatrix),pt.setValue(P,"viewMatrix",A.matrixWorldInverse);let ui=pt.map.cameraPosition;ui!==void 0&&ui.setValue(P,xe.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,hi=!0,Qi=!0)}if(Ie.needsLights&&(Zt.state.sunShadowMap.length>0&&pt.setValue(P,"sunShadowMap",Zt.state.sunShadowMap,Z),Zt.state.directionalShadowMap.length>0&&pt.setValue(P,"directionalShadowMap",Zt.state.directionalShadowMap,Z),Zt.state.spotShadowMap.length>0&&pt.setValue(P,"spotShadowMap",Zt.state.spotShadowMap,Z),Zt.state.pointShadowMap.length>0&&pt.setValue(P,"pointShadowMap",Zt.state.pointShadowMap,Z)),G.isSkinnedMesh){pt.setOptional(P,G,"bindMatrix"),pt.setOptional(P,G,"bindMatrixInverse");let yt=G.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),pt.setValue(P,"boneTexture",yt.boneTexture,Z))}G.isBatchedMesh&&(pt.setOptional(P,G,"batchingTexture"),pt.setValue(P,"batchingTexture",G._matricesTexture,Z),pt.setOptional(P,G,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",G._indirectTexture,Z),pt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",G._colorsTexture,Z));let di=q.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&F.update(G,q,mn),(hi||Ie.receiveShadow!==G.receiveShadow)&&(Ie.receiveShadow=G.receiveShadow,pt.setValue(P,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Ct.envMapIntensity.value=O.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=kM()),hi){if(pt.setValue(P,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&Hp(Ct,Qi),Te&&V.fog===!0&&oe.refreshFogUniforms(Ct,Te),oe.refreshMaterialUniforms(Ct,V,re,j,E.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.lightProbeGrid){let yt=Ie.lightProbeGrid;Ct.probesSH.value=yt.texture,Ct.probesMin.value.copy(yt.boundingBox.min),Ct.probesMax.value.copy(yt.boundingBox.max),Ct.probesResolution.value.copy(yt.resolution)}qr.upload(P,qh(Ie),Ct,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qr.upload(P,qh(Ie),Ct,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(P,"center",G.center),pt.setValue(P,"modelViewMatrix",G.modelViewMatrix),pt.setValue(P,"normalMatrix",G.normalMatrix),pt.setValue(P,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let yt=V.uniformsGroups;for(let ui=0,er=yt.length;ui<er;ui++){let Jh=yt[ui];ae.update(Jh,mn),ae.bind(Jh,mn)}}return mn}function Hp(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Vp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(A,O,q){let V=H.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),H.get(A.texture).__webglTexture=O,H.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let q=H.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,q=0){se=A,W=O,$=q;let V=null,G=!1,Te=!1;if(A){let Ae=H.get(A);if(Ae.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(P.FRAMEBUFFER,Ae.__webglFramebuffer),ie.copy(A.viewport),Le.copy(A.scissor),Ce=A.scissorTest,v.viewport(ie),v.scissor(Le),v.setScissorTest(Ce),X=-1;return}else if(Ae.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(Ae.__hasExternalTextures)Z.rebindTextures(A,H.get(A.texture).__webglTexture,H.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&H.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);let Oe=H.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?V=Oe[O][q]:V=Oe[O],G=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?V=H.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[q]:V=Oe,ie.copy(A.viewport),Le.copy(A.scissor),Ce=A.scissorTest}else ie.copy(be).multiplyScalar(re).floor(),Le.copy(Ve).multiplyScalar(re).floor(),Ce=qe;if(q!==0&&(V=R),v.bindFramebuffer(P.FRAMEBUFFER,V)&&v.drawBuffers(A,V),v.viewport(ie),v.scissor(Le),v.setScissorTest(Ce),G){let Ae=H.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,q)}else if(Te){let Ae=O;for(let Ne=0;Ne<A.textures.length;Ne++){let Oe=H.get(A.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,q,Ae)}}else if(A!==null&&q!==0){let Ae=H.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ae.__webglTexture,q)}X=-1};function Zh(A){let O=H.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=C.textureFormatReadable(A.format),O.__typeReadable=C.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,q,V,G,Te,Re,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){v.bindFramebuffer(P.FRAMEBUFFER,Ne);try{let Oe=A.textures[Ae],Qe=Oe.format,it=Oe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae);let De=Zh(Oe);if(De.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-V&&q>=0&&q<=A.height-G&&P.readPixels(O,q,V,G,me.convert(Qe),me.convert(it),Te)}finally{let Oe=se!==null?H.get(se).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,O,q,V,G,Te,Re,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(O>=0&&O<=A.width-V&&q>=0&&q<=A.height-G){v.bindFramebuffer(P.FRAMEBUFFER,Ne);let Oe=A.textures[Ae],Qe=Oe.format,it=Oe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae);let De=Zh(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,Te.byteLength,P.STREAM_READ),P.readPixels(O,q,V,G,me.convert(Qe),me.convert(it),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let It=se!==null?H.get(se).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,It);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ff(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Te),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ht),P.deleteSync(Mt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,q=0){let V=Math.pow(2,-q),G=Math.floor(A.image.width*V),Te=Math.floor(A.image.height*V),Re=O!==null?O.x:0,Ae=O!==null?O.y:0;Z.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Re,Ae,G,Te),v.unbindTexture()},this.copyTextureToTexture=function(A,O,q=null,V=null,G=0,Te=0){let Re,Ae,Ne,Oe,Qe,it,De,ht,It,Mt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(q!==null)Re=q.max.x-q.min.x,Ae=q.max.y-q.min.y,Ne=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,Qe=q.min.y,it=q.isBox3?q.min.z:0;else{let Ct=Math.pow(2,-G);Re=Math.floor(Mt.width*Ct),Ae=Math.floor(Mt.height*Ct),A.isDataArrayTexture?Ne=Mt.depth:A.isData3DTexture?Ne=Math.floor(Mt.depth*Ct):Ne=1,Oe=0,Qe=0,it=0}V!==null?(De=V.x,ht=V.y,It=V.z):(De=0,ht=0,It=0);let _t=me.convert(O.format),Wt=me.convert(O.type),Ie;O.isData3DTexture?(Z.setTexture3D(O,0),Ie=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Z.setTexture2DArray(O,0),Ie=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(O,0),Ie=P.TEXTURE_2D),v.activeTexture(P.TEXTURE0),v.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),v.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),v.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Zt=v.getParameter(P.UNPACK_ROW_LENGTH),lt=v.getParameter(P.UNPACK_IMAGE_HEIGHT),mn=v.getParameter(P.UNPACK_SKIP_PIXELS),Nn=v.getParameter(P.UNPACK_SKIP_ROWS),hi=v.getParameter(P.UNPACK_SKIP_IMAGES);v.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),v.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),v.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),v.pixelStorei(P.UNPACK_SKIP_IMAGES,it);let Qi=A.isDataArrayTexture||A.isData3DTexture,pt=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Ct=H.get(A),di=H.get(O),yt=H.get(Ct.__renderTarget),ui=H.get(di.__renderTarget);v.bindFramebuffer(P.READ_FRAMEBUFFER,yt.__webglFramebuffer),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let er=0;er<Ne;er++)Qi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(A).__webglTexture,G,it+er),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(O).__webglTexture,Te,It+er)),P.blitFramebuffer(Oe,Qe,Re,Ae,De,ht,Re,Ae,P.DEPTH_BUFFER_BIT,P.NEAREST);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||H.has(A)){let Ct=H.get(A),di=H.get(O);v.bindFramebuffer(P.READ_FRAMEBUFFER,L),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let yt=0;yt<Ne;yt++)Qi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.__webglTexture,G,it+yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ct.__webglTexture,G),pt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,di.__webglTexture,Te,It+yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,di.__webglTexture,Te),G!==0?P.blitFramebuffer(Oe,Qe,Re,Ae,De,ht,Re,Ae,P.COLOR_BUFFER_BIT,P.NEAREST):pt?P.copyTexSubImage3D(Ie,Te,De,ht,It+yt,Oe,Qe,Re,Ae):P.copyTexSubImage2D(Ie,Te,De,ht,Oe,Qe,Re,Ae);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ie,Te,De,ht,It,Re,Ae,Ne,_t,Wt,Mt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,Te,De,ht,It,Re,Ae,Ne,_t,Mt.data):P.texSubImage3D(Ie,Te,De,ht,It,Re,Ae,Ne,_t,Wt,Mt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Te,De,ht,Re,Ae,_t,Wt,Mt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Te,De,ht,Mt.width,Mt.height,_t,Mt.data):P.texSubImage2D(P.TEXTURE_2D,Te,De,ht,Re,Ae,_t,Wt,Mt);v.pixelStorei(P.UNPACK_ROW_LENGTH,Zt),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),v.pixelStorei(P.UNPACK_SKIP_PIXELS,mn),v.pixelStorei(P.UNPACK_SKIP_ROWS,Nn),v.pixelStorei(P.UNPACK_SKIP_IMAGES,hi),Te===0&&O.generateMipmaps&&P.generateMipmap(Ie),v.unbindTexture()},this.initRenderTarget=function(A){H.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),v.unbindTexture()},this.resetState=function(){W=0,$=0,se=null,v.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Li={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#ece7df",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.05,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.02,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function yp(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fh(n,e){let t=new Ze(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Uh(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)return null;e(i,n);let r=new Cs(t);return r.wrapS=r.wrapT=wr,r.colorSpace=Qt,r.anisotropy=4,r}function zM(n){return Uh(512,(e,t)=>{let i=yp(n.charCodeAt(1)*131+n.charCodeAt(3)*17),r=14,s=t/r;e.fillStyle=n,e.fillRect(0,0,t,t);for(let o=0;o<r;o++){let a=-i()*t*.45;for(;a<t;){let l=t*(.34+i()*.38);e.fillStyle=Fh(n,(i()-.5)*.06),e.fillRect(a,o*s,l,s),e.fillStyle="rgba(70,52,36,0.14)",e.fillRect(a,o*s,1.2,s),e.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<2;c++){let h=o*s+i()*s;e.beginPath(),e.moveTo(a,h),e.lineTo(a+l,h+(i()-.5)*2),e.stroke()}a+=l}e.fillStyle="rgba(70,52,36,0.16)",e.fillRect(0,o*s,t,1.2)}})}function HM(n,e=4){return Uh(512,(t,i)=>{let r=yp(n.charCodeAt(2)*97+e*31),s=Fh(n,-.09),o=i/e;t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<e;a++)for(let l=0;l<e;l++)t.fillStyle=Fh(n,(r()-.5)*.035),t.fillRect(a*o+2,l*o+2,o-4,o-4)})}var Pl=class{constructor(e="natural",t=[]){this.theme=Li[e]||Li.natural,this.customMap=new Map((t||[]).map(i=>[i.id,i])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(e,{roughness:t=.85,metalness:i=0,emissive:r=null,emissiveIntensity:s=1,opacity:o=1,side:a=Xn}={}){let l=e;if(this.theme.monochromeFurniture&&o>=.99&&!r){let f=new Ze(e),d={};f.getHSL(d);let u=.82+(d.l-.5)*.16;l=`#${new Ze().setHSL(.1,.04,Math.min(.95,Math.max(.72,u))).getHexString()}`}let c=`std|${l}|${t}|${i}|${r}|${s}|${o}|${a}`,h=this.cache.get(c);return h||(h=new on({color:l,roughness:t,metalness:i,side:a}),r&&(h.emissive=new Ze(r),h.emissiveIntensity=s),o<1&&(h.transparent=!0,h.opacity=o),this.cache.set(c,h)),h}floor(e="light_oak"){let t=`floor|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let a=new on({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(t,a),a}let r=this.customMap.get(e)||tr[e]||tr.light_oak,s=null;r.pattern==="planks"?s=zM(r.color):r.pattern==="tiles"&&(s=HM(r.color,e==="stone"?3:4)),s&&this.textures.push(s);let o=new on({color:s?"#ffffff":r.color,map:s,roughness:r.roughness??.78,metalness:r.metalness??0});return this.cache.set(t,o),o}wall(e="warm_white"){let t=`wall|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let c=new on({color:this.theme.wallColor,roughness:.94}),h=new on({color:this.theme.wallCapColor,roughness:.88}),f=[c,c,h,c,c,c];return this.cache.set(t,f),f}let r=this.customMap.get(e)||Qh[e]||null,s=r&&e!=="warm_white"?r.color:this.theme.wallColor,o=new on({color:s,roughness:r?.roughness??.94}),a=new on({color:this.theme.wallCapColor,roughness:.86}),l=[o,o,a,o,o,o];return this.cache.set(t,l),l}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Uh(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);i.addColorStop(0,"rgba(28,20,14,0.34)"),i.addColorStop(.65,"rgba(28,20,14,0.12)"),i.addColorStop(1,"rgba(28,20,14,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let e=new Set;for(let t of this.cache.values()){let i=Array.isArray(t)?t:[t];for(let r of i)r&&!e.has(r)&&(e.add(r),r.dispose?.())}for(let t of this.textures)t?.dispose?.();this.cache.clear(),this.textures.length=0,this.shadowTex=null}};var ao=new D;function bn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ao.copy(e),ao[i]=0,ao.normalize();let c=.5*o/(o+a),h=1-ao.angleTo(n)/l;return Math.sign(ao[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Zr=class n extends kt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,_=new D,p=.5/o;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*s,f[g+1]=h.y*Math.sign(l.y)+c.y*s,f[g+2]=h.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),u[S+0]=bn(_,c,"z","y",s,i),u[S+1]=1-bn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),u[S+0]=1-bn(_,c,"z","y",s,i),u[S+1]=1-bn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),u[S+0]=1-bn(_,c,"x","z",s,e),u[S+1]=bn(_,c,"z","x",s,i);break;case 3:_.set(0,-1,0),u[S+0]=1-bn(_,c,"x","z",s,e),u[S+1]=1-bn(_,c,"z","x",s,i);break;case 4:_.set(0,0,1),u[S+0]=1-bn(_,c,"x","y",s,e),u[S+1]=1-bn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),u[S+0]=bn(_,c,"x","y",s,e),u[S+1]=1-bn(_,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var lo=.14,vp=2.4,bp=.18,Mp=.06,VM=.26;function GM(n,e){let t=n.polygon;if(!Array.isArray(t)||t.length<3)return null;let i=new Si;i.moveTo(t[0][0],-t[0][1]);for(let l=1;l<t.length;l++)i.lineTo(t[l][0],-t[l][1]);i.closePath();let r=new zs(i);r.rotateX(-Math.PI/2);let s=r.attributes.position,o=r.attributes.uv;for(let l=0;l<s.count;l++)o.setXY(l,s.getX(l)/vp,s.getZ(l)/vp);let a=new ft(r,e);return a.receiveShadow=!0,a.userData={kind:"room",id:n.id,roomId:n.id,name:n.name},a}function WM(n,e,t){let i=n.polygon;if(!Array.isArray(i)||i.length<3)return null;let r=new Si;r.moveTo(i[0][0],-i[0][1]);for(let a=1;a<i.length;a++)r.lineTo(i[a][0],-i[a][1]);r.closePath();let s=new ks(r,{depth:e-.008,bevelEnabled:!1});s.rotateX(Math.PI/2);let o=new ft(s,t);return o.position.y=-.004,o.receiveShadow=!0,o}function mt(n,e,t,i,r,s,o=0,a=!0){let l=e-n,c=i-t;if(l<=.004||c<=.004||r<=.002)return null;let h=new kt(l,c,r),f=new ft(h,s);return f.position.set((n+e)/2,(t+i)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function $M(n,e,t,i,r,s,o,a=1){let l=t-e,c=n.sillHeight??0,h=Math.min(i,c+(n.height??2.1)),f=s.frame(),d=s.glass(),u=s.doorLeaf(),m=.045,_=Math.min(r+.02,.16);if(n.kind==="opening"){let p=mt(e,e+.03,c,h,r+.01,f,0,!0),g=mt(t-.03,t,c,h,r+.01,f,0,!0);p&&o.add(p),g&&o.add(g);return}if(n.kind==="door"){let p=mt(e,e+m,c,h,_,f),g=mt(t-m,t,c,h,_,f),S=mt(e,t,h-m,h,_,f);p&&o.add(p),g&&o.add(g),S&&o.add(S);let y=Math.max(.2,l-m*2),b=Math.max(.5,h-c-m);if(n.subtype==="balcony_sliding"||n.subtype==="sliding"){let I=l>=2.6?3:2,N=y/I;for(let U=0;U<I;U++){let R=e+m+U*N,L=R+N,B=U%2===0?-.022:.022,W=.036;for(let se of[mt(R,R+W,c,c+b,.04,f,B),mt(L-W,L,c,c+b,.04,f,B),mt(R,L,c,c+W,.04,f,B),mt(R,L,c+b-W,c+b,.04,f,B)])se&&o.add(se);let $=mt(R+W,L-W,c+W,c+b-W,.016,d,B,!1);$&&o.add($)}return}if(n.subtype==="double"||n.subtype==="french"){let I=y/2-.01;for(let N of[-1,1]){let U=new wt;U.position.set(N<0?e+m:t-m,c,0),U.rotation.y=N<0?-.35:.35;let R=new ft(new kt(I,b-.01,.04),u);R.position.set(N<0?I/2:-I/2,b/2,0),R.castShadow=R.receiveShadow=!0,U.add(R),o.add(U)}return}let w=n.swing==="inward_left"||n.swing==="outward_left",E=n.swing==="outward_left"||n.swing==="outward_right",M=new wt;M.position.set(w?e+m:t-m,c,0);let x=(w?-1:1)*(E?-.38:.38);M.rotation.y=x;let T=new ft(new kt(y-.01,b-.01,.042),u);T.position.set(w?y/2:-y/2,b/2,0),T.castShadow=T.receiveShadow=!0,M.add(T),o.add(M);return}if(n.kind==="window"){if(n.subtype==="bay"){let y=n.bayDepth??.55,b=a,w=b*(r/2+y/2),E=mt(e-.02,t+.02,0,Math.max(.42,c),y+r,s.wall("warm_white"),b*(y/2));E&&o.add(E);let M=mt(e-.02,t+.02,h,Math.min(i,h+.18),y+r,s.wall("warm_white"),b*(y/2));M&&o.add(M);let x=mt(e+m,t-m,Math.max(.42,c),h,.022,d,b*(r/2+y-.03),!1);x&&o.add(x);for(let T of[e+.02,t-.02]){let I=mt(T-.012,T+.012,Math.max(.42,c),h,y-.04,d,w,!1);I&&o.add(I)}for(let T of[e+.025,t-.025]){let I=mt(T-.025,T+.025,Math.max(.42,c),h,.05,f,b*(r/2+y-.03));I&&o.add(I)}return}let g=mt(e+m,t-m,c+m,h-m,.022,d,0,!1);g&&o.add(g);let S=[[e,e+m,c,h],[t-m,t,c,h],[e,t,c,c+m],[e,t,h-m,h]];if(l>=1.2){let y=l>=2.5?3:2;for(let b=1;b<y;b++){let w=e+l/y*b;S.push([w-m/2,w+m/2,c,h])}}for(let[y,b,w,E]of S){let M=mt(y,b,w,E,.065,f);M&&o.add(M)}}}function Sp(n,e,{isGroundFloor:t=!0,interiorCutHeight:i=null}={}){let r=new wt,s=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=n.bounds;if(t){let u=Math.max(1,c-a)+.72,m=Math.max(1,h-l)+.72,_=new Zr(u,.28,m,2,.08),p=new ft(_,e.standard(e.theme.plinthColor,{roughness:.92}));p.position.set((a+c)/2,-.145,(l+h)/2),p.receiveShadow=!0,r.add(p)}else{let u=e.standard(e.theme.slabColor,{roughness:.92});for(let m of n.rooms){let _=WM(m,n.slabThickness||.28,u);_&&r.add(_)}}for(let u of n.rooms){let m=GM(u,e.floor(u.floorMaterial));m&&(s.push(m),r.add(m))}let f=new Map;for(let u of n.openings||[])!u.wallId||!u.hostAttached||(f.has(u.wallId)||f.set(u.wallId,[]),f.get(u.wallId).push(u));for(let u of f.values())u.sort((m,_)=>(m.offset??0)-(_.offset??0));for(let u of n.walls||[]){if(u.kind==="open"||u.length<.02)continue;let m=u.end[0]-u.start[0],_=u.end[1]-u.start[1],p=u.length,g=Math.atan2(-_,m),S=e.wall(u.material),y=u.thickness||(u.kind==="exterior"?.2:.12),b=u.kind==="exterior"||u.kind==="railing",w=u.kind==="railing"?Math.min(u.height??1.05,1.2):!b&&i!=null?Math.min(u.height??n.height,i):u.height??n.height,E=new wt;E.position.set(u.start[0],0,u.start[1]),E.rotation.y=g,r.add(E);let M=new wt,x=new wt;E.add(M,x);let T=1;if(u.outwardNormal){let I=-_/p,N=m/p;T=I*u.outwardNormal[0]+N*u.outwardNormal[1]>=0?1:-1}if(u.kind==="railing"){let I=mt(-y/2,p+y/2,0,.16,y,S),N=mt(0,p,.16,w-.05,.02,e.glass(),0,!1),U=mt(-y/2,p+y/2,w-.05,w,.06,e.standard(e.theme.railingColor,{roughness:.55,metalness:.25}));I&&M.add(I),N&&M.add(N),U&&M.add(U);let R=mt(-y/2,p+y/2,0,lo,y,S);R&&x.add(R)}else{let I=f.get(u.id)||[],N=-y/2,U=p+y/2,R=N;for(let L of I){let B=Math.max(R,Math.max(0,L.offset??0)),W=Math.min(p,B+(L.width??.9));if(W<=B+.02)continue;if(B>R+.004){let X=mt(R,B,0,w,y,S);if(X&&M.add(X),b){let Q=mt(R,B,0,lo,y,S);Q&&x.add(Q)}}let $=L.sillHeight??0,se=Math.min(w,$+(L.height??2.1));if($>.02){let X=mt(B,W,0,Math.min($,w),y,S);if(X&&M.add(X),b){let Q=mt(B,W,0,Math.min(lo,$),y,S);Q&&x.add(Q)}}if(se<w-.02){let X=mt(B,W,se,w,y,S);X&&M.add(X)}$M(L,B,W,w,y,e,M,T),R=W}if(U>R+.004){let L=mt(R,U,0,w,y,S);if(L&&M.add(L),b){let B=mt(R,U,0,lo,y,S);B&&x.add(B)}}}x.visible=!1,b&&u.outwardNormal&&o.push({nx:u.outwardNormal[0],nz:u.outwardNormal[1],H:w,tall:M,curb:x,near:null,up:1})}function d(u){let m=u.up<=.001;u.curb.visible=m,u.tall.visible=!m;let _=Math.min(1,lo/Math.max(.2,u.H)),p=u.up*u.up*(3-2*u.up);u.tall.scale.y=_+(1-_)*p}return{group:r,roomMeshes:s,setViewDirection(u,m,_=!1){for(let p of o){let g=p.nx*u+p.nz*m;p.near===null||_?(p.near=g>bp,p.up=p.near?0:1,d(p)):p.near=g>bp+(p.near?-Mp:Mp)}},setCutawayEnabled(u){for(let m of o)u||(m.near=!1,m.up=1,d(m))},update(u){let m=!1,_=!1;for(let p of o){let g=p.near?0:1;if(p.up===g)continue;let S=u/VM;p.up=g>p.up?Math.min(g,p.up+S):Math.max(g,p.up-S),d(p),p.up===g?_=!0:m=!0}return m?"moving":_?"stopped":null}}}var je={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function Se(n,e,t,i,r=.015){let s=Math.max(.008,n),o=Math.max(.008,e),a=Math.max(.008,t),l=Math.max(0,Math.min(r,Math.min(s,o,a)/2-.001)),c=l>.003?new Zr(s,o,a,2,l):new kt(s,o,a);return c.translate(0,o/2,0),new ft(c,i)}function Et(n,e,t,i,r=24){let s=new Mi(Math.max(.005,n),Math.max(.005,e),Math.max(.008,t),r);return s.translate(0,Math.max(.008,t)/2,0),new ft(s,i)}function le(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function ot(...n){let e=new wt;for(let t of n.flat())t&&e.add(t);return e}function Ki(n,e,t,i,r=.06,s=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(le(Et(s,s*.85,t,i,10),a*(n/2-r),0,l*(e/2-r)));return o}function Jr(n,e,t,i,r,s){let o=[];for(let a=1;a<r;a++)o.push(le(Se(.007,e,.008,s,0),-n/2+n/r*a,t,i));return o}function XM(n,e,t){let i=t.contactShadowTexture();if(!i)return null;let r=new $i(n*1.28,e*1.28),s=new li({map:i,transparent:!0,opacity:t.theme.id==="night"?.52:.34,depthWrite:!1}),o=new ft(r,s);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function wp({width:n,depth:e,height:t},i,r){let s=r.standard(i.color||je.linen,{roughness:.96}),o=r.standard(je.cocoa,{roughness:.8}),a=Math.min(.22,n*.14),l=Math.min(.26,e*.3),c=Math.min(.42,t*.52),h=ot(le(Se(n-.16,.09,e-.16,o,.03),0,0,0),le(Se(n,c-.12,e,s,.08),0,.08,0),le(Se(n,t-.16,l,s,.09),0,.16,-e/2+l/2),le(Se(a,t*.68,e,s,.08),-n/2+a/2,.14,0),le(Se(a,t*.68,e,s,.08),n/2-a/2,.14,0)),f=Math.max(.4,n-a*2),d=n>2.2?3:n>1.35?2:1,u=f/d;for(let m=0;m<d;m++){let _=-f/2+u*(m+.5);h.add(le(Se(u-.015,.16,e-l-.04,s,.07),_,c-.14,l/2));let p=le(Se(u-.02,t-c+.04,.18,s,.075),_,c-.02,-e/2+l+.05);p.rotation.x=-.16,h.add(p)}if(i.subtype==="l_shaped"||i.subtype==="sectional"){let m=Math.min(.95,n*.36),_=Math.min(.85,e*.85);h.add(le(Se(m,.09,_,o,.03),n/2-m/2,0,e/2+_/2-.08),le(Se(m,c-.06,_,s,.08),n/2-m/2,.08,e/2+_/2-.08))}return h}function Ep({width:n,depth:e,height:t},i,r,s=!1){let o=r.standard(je.oak,{roughness:.78}),a=r.standard(je.cocoa,{roughness:.82}),l=r.standard(je.oat,{roughness:.92}),c=r.standard(je.ivory,{roughness:.95}),h=r.standard(i.color||je.oat,{roughness:.95}),f=r.standard("#fbf7f0",{roughness:.95}),d=ot(le(Se(n-.08,.12,e-.14,a,.02),0,0,0),le(Se(n+.08,.18,e+.04,o,.04),0,.1,0),le(Se(n+.1,t,.12,l,.05),0,0,-e/2+.04),le(Se(n,.22,e-.1,c,.08),0,.24,.04),le(Se(n+.04,.18,e*.64,h,.09),0,.34,e*.16)),u=s||n<1.35?1:2,m=u===1?Math.min(.62,n*.65):n*.42;for(let _=0;_<u;_++){let p=u===1?0:_===0?-n*.23:n*.23,g=le(Se(m,.16,.4,f,.07),p,.44,-e/2+.34);g.rotation.x=.16,d.add(g)}return d}function Oh({width:n,depth:e,height:t},i,r){let s=r.standard(i.color||je.oak,{roughness:.78}),o=t*.53,a=le(Se(n*.92,t-o,.045,s,.02),0,o,-e/2+.04);return a.rotation.x=-.1,ot(...Ki(n*.9,e*.9,o,s,.04,.015),le(Se(n*.95,.045,e*.92,s,.02),0,o-.02,0),a)}var Bh={sofa:(n,e,t)=>wp(n,e,t),armchair:(n,e,t)=>wp(n,e,t),coffee_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.72}),o=r.standard(je.walnut,{roughness:.76});if(i.subtype==="round"||Math.abs(n-e)<.12){let a=Math.min(n,e)/2;return ot(le(Et(a*.34,a*.42,t-.05,o,28),0,0,0),le(Et(a,a,.05,s,32),0,t-.05,0))}return ot(...Ki(n,e,t-.045,o,.07,.018),le(Se(n,.045,e,s,.018),0,t-.045,0),le(Se(n-.14,.02,e-.14,o,.008),0,t*.35,0))},tv:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(je.ink,{roughness:.45}),o=r.standard("#1a1d24",{roughness:.22,emissive:r.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=ot(le(Se(n,t,Math.max(.035,e),s,.01),0,.04,0),le(Se(n-.04,t-.04,.01,o,0),0,.06,Math.max(.035,e)/2+.002));return i.subtype!=="wall_mounted"&&a.add(le(Se(n*.36,.02,.22,s,.008),0,0,0),le(Se(.06,.06,.04,s,.008),0,.01,-.02)),a},tv_stand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.76}),o=r.standard(je.ivory,{roughness:.72}),a=r.standard(je.cocoa,{roughness:.78}),l=i.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(n/.55));return ot(...i.subtype==="floating"?[]:Ki(n,e,l,a,.08,.016),le(Se(n,t-l-.03,e,s,.015),0,l,0),le(Se(n+.02,.03,e+.02,o,.01),0,t-.03,0),...Jr(n,t-l-.08,l+.02,e/2+.002,c,a))},sideboard:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.76}),o=r.standard(je.ivory,{roughness:.7}),a=r.standard(je.cocoa,{roughness:.8}),l=Math.max(2,Math.round(n/.45));return ot(...Ki(n,e,.14,a,.07,.016),le(Se(n,t-.18,e,s,.015),0,.14,0),le(Se(n+.02,.04,e+.02,o,.01),0,t-.04,0),...Jr(n,t-.24,.17,e/2+.002,l,a))},rug:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dfd6c8",{roughness:.98});return i.subtype==="round"?ot(le(Et(Math.min(n,e)/2,Math.min(n,e)/2,Math.max(.012,t),s,36),0,0,0)):ot(le(Se(n,Math.max(.012,t),e,s,.006),0,0,0))},floor_lamp:({width:n,height:e},t,i)=>{let r=i.standard(je.brass,{roughness:.45,metalness:.4}),s=i.standard(t.color||je.ivory,{roughness:.88,emissive:i.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,n/2);return ot(le(Et(o*.75,o*.85,.025,r,24),0,0,0),le(Et(.014,.016,e-.34,r,12),0,.02,0),le(Et(o*.72,o,.34,s,24),0,e-.34,0))},bookshelf:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.78}),o=ot(le(Se(n,t,.025,s,.004),0,0,-e/2+.015),le(Se(.032,t,e,s,.006),-n/2+.016,0,0),le(Se(.032,t,e,s,.006),n/2-.016,0,0)),a=Math.max(3,Math.round(t/.38));for(let l=0;l<=a;l++)o.add(le(Se(n,.03,e,s,.005),0,(t-.03)*(l/a),0));return o},double_bed:(n,e,t)=>Ep(n,e,t,!1),single_bed:(n,e,t)=>Ep(n,e,t,!0),nightstand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.78}),o=r.standard(je.cocoa,{roughness:.8});if(i.subtype==="round"){let a=Math.min(n,e)/2;return ot(le(Et(a*.78,a*.78,t-.04,o,24),0,0,0),le(Et(a,a,.04,s,24),0,t-.04,0))}return ot(...Ki(n,e,.08,o,.05,.014),le(Se(n,t-.08,e,s,.015),0,.08,0),le(Se(n-.04,.007,.008,o,0),0,t*.55,e/2+.002))},wardrobe:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eee9e0",{roughness:.84}),o=r.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(n/.55));return ot(le(Se(n,t,e,s,.015),0,0,0),...Jr(n,t-.06,.03,e/2+.002,a,o))},desk:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.75}),o=r.standard(je.ink,{roughness:.65});return ot(le(Se(n,.045,e,s,.014),0,t-.045,0),le(Se(.36,t-.045,e-.08,s,.012),-n/2+.22,0,0),le(Se(.04,t-.045,e-.1,o,.008),n/2-.08,0,0))},chair:(n,e,t)=>Oh(n,e,t),dining_chair:(n,e,t)=>Oh(n,e,t),dresser:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=ot(...Ki(n,e,.09,r.standard(je.oak,{roughness:.78}),.06,.016),le(Se(n,t-.09,e,s,.015),0,.09,0));for(let l=1;l<3;l++)a.add(le(Se(n-.06,.008,.008,o,0),0,.09+(t-.09)/3*l,e/2+.002));return a},dining_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.72}),o=r.standard(je.walnut,{roughness:.76});if(i.subtype==="round"){let a=Math.min(n,e)/2;return ot(le(Et(a*.2,a*.32,t-.045,o,24),0,0,0),le(Et(a,a,.045,s,32),0,t-.045,0))}return ot(le(Se(n,.045,e,s,.018),0,t-.045,0),...Ki(n,e,t-.045,o,.09,.024))},dining_set:({width:n,depth:e,height:t},i,r)=>{let s=Math.min(1,e*.56),o=Bh.dining_table({width:n,depth:s,height:Math.min(.76,t)},i,r),a=ot(o),l=i.subtype==="6_seat"||n>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let f=h<c?1:-1,d=h<c?h:h-c,u=h<c?c:l-c,m=Oh({width:.44,depth:.44,height:.8},{color:je.oak},r);m.position.set(-n/2+n/u*(d+.5),0,f*(s/2+.16)),m.rotation.y=f>0?Math.PI:0,a.add(m)}return a},kitchen_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eae5dc",{roughness:.78}),o=r.standard("#f4f0e8",{roughness:.48}),a=r.standard(je.cocoa,{roughness:.85}),l=r.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(n/.6)),h=ot(le(Se(n-.06,.1,e-.08,a,.005),0,0,-.02),le(Se(n,t-.14,e,s,.01),0,.1,0),le(Se(n+.02,.04,e+.03,o,.008),0,t-.04,.005),...Jr(n,t-.18,.12,e/2+.002,c,l));return i.subtype==="with_upper"&&h.add(le(Se(n,.72,.34,s,.01),0,1.48,-e/2+.17),...Jr(n,.68,1.5,-e/2+.342,c,l)),h},fridge:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=r.standard("#9a9ca0",{roughness:.5}),a=ot(le(Se(n,t,e,s,.024),0,0,0));return i.subtype==="double_door"||n>=.82?a.add(le(Se(.008,t-.06,.008,o,0),0,.03,e/2+.002)):a.add(le(Se(n-.04,.008,.008,o,0),0,t*.62,e/2+.002)),a},dishwasher:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#e3e0da",{roughness:.48,metalness:.15}),o=r.standard("#a8a6a0",{roughness:.5});return ot(le(Se(n,t,e,s,.012),0,0,0),le(Se(n-.06,.08,.012,o,.004),0,t-.12,e/2+.002))},stove:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(je.ink,{roughness:.3}),a=r.standard("#5e6168",{roughness:.4});return ot(le(Se(n,t-.03,e,s,.01),0,0,0),le(Se(n-.04,.028,e-.06,o,.006),0,t-.028,0),le(Et(.11,.11,.008,a,20),-n*.22,t,-.05),le(Et(.11,.11,.008,a,20),n*.22,t,.05))},sink:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(je.steel,{roughness:.35,metalness:.45}),a=r.standard("#8b8e94",{roughness:.3,metalness:.6});return ot(le(Se(n,t-.03,e,s,.01),0,0,0),le(Se(n+.02,.03,e+.02,r.standard("#f4f0e8",{roughness:.5}),.006),0,t-.03,0),le(Se(n*.72,.02,e*.62,o,.006),0,t-.01,.03),le(Et(.015,.018,.24,a,12),0,t,-e*.32),le(Se(.028,.028,.16,a,.008),0,t+.22,-e*.24))},toilet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.ceramic,{roughness:.35}),o=le(Et(n*.46,n*.34,t*.52,s,24),0,0,e*.14);o.scale.z=1.2;let a=le(Et(n*.48,n*.48,.03,s,24),0,t*.52,e*.14);return a.scale.z=1.2,ot(le(Se(n*.94,t,e*.28,s,.03),0,0,-e*.34),o,a)},vanity:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.oak,{roughness:.76}),o=r.standard(je.ceramic,{roughness:.38}),a=r.standard(je.brass,{roughness:.35,metalness:.5}),l=le(Et(Math.min(.38,n*.36),Math.min(.38,n*.36),.02,r.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,t+.65,-e/2+.02);return l.rotation.x=Math.PI/2,ot(le(Se(n,t*.55,e,s,.014),0,t*.4,0),le(Se(n+.03,.04,e+.03,o,.01),0,t-.04,0),le(Et(.18,.14,.08,o,24),0,t,.02),le(Et(.014,.014,.2,a,12),0,t,-e*.32),l)},shower:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#e5e1d8",{roughness:.65}),o=r.glass(),a=r.frame(),l=r.standard(je.brass,{roughness:.35,metalness:.55});return ot(le(Se(n,.055,e,s,.012),0,0,0),le(Se(.016,t-.06,e,o,0),-n/2+.01,.055,0),le(Se(n,t-.06,.016,o,0),0,.055,e/2-.01),le(Se(.024,.024,e,a,0),-n/2+.01,t-.01,0),le(Se(n,.024,.024,a,0),0,t-.01,e/2-.01),le(Et(.014,.014,t*.62,l,12),0,t*.35,-e/2+.08),le(Et(.12,.12,.025,l,20),0,t*.96,-e/2+.28))},bathtub:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||je.ceramic,{roughness:.32}),o=r.standard("#dce8ea",{roughness:.18});return ot(le(Se(n,t,e,s,.1),0,0,0),le(Se(n-.18,.02,e-.18,o,.04),0,t-.015,0))},washing_machine:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f1efea",{roughness:.55}),o=r.standard("#4a4e56",{roughness:.3,metalness:.25}),a=le(Et(Math.min(n,t)*.28,Math.min(n,t)*.28,.04,o,24),0,t*.48,e/2+.005);return a.rotation.x=Math.PI/2,ot(le(Se(n,t,e,s,.02),0,0,0),a)},dryer:(n,e,t)=>Bh.washing_machine(n,{...e,color:e.color||"#eae7e0"},t),air_conditioner:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f5f3ef",{roughness:.55}),o=r.standard("#62656c",{roughness:.6});return i.subtype==="floor_standing"?ot(le(Se(Math.min(.45,n),Math.max(1.65,t),Math.min(.42,e),s,.06),0,0,0),le(Se(Math.min(.32,n*.7),.36,.015,o,.01),0,1.15,Math.min(.42,e)/2+.003)):ot(le(Se(n,t,e,s,.04),0,0,0),le(Se(n-.1,.03,.012,o,.004),0,.05,e/2+.002))},robot_vacuum:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f0eee9",{roughness:.5}),o=r.standard(je.ink,{roughness:.4});return ot(le(Se(n*.9,t,e*.42,s,.03),0,0,-e*.26),le(Et(n*.42,n*.42,.09,s,24),0,0,e*.14),le(Et(.05,.05,.02,o,16),0,.09,e*.14))},curtain:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(je.walnut,{roughness:.6}),o=r.standard(i.color||"#ebe3d5",{roughness:.95}),a=r.standard("#ddd3c2",{roughness:.95}),l=ot(le(Se(n+.24,.03,.035,s,.008),0,t-.03,0)),c=5;for(let h of[-1,1])for(let f=0;f<c;f++){let d=h*(n/2-f*.055);l.add(le(Et(.038,.046,t-.08,f%2?o:a,14),d,.04,f%2*.022))}return l},storage_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=Math.max(2,Math.round(n/.48));return ot(le(Se(n,t,e,s,.015),0,0,0),...Jr(n,t-.08,.04,e/2+.002,a,o))},stairs:({width:n,depth:e,height:t},i,r)=>{let s=Math.max(4,Math.round(t/.18)),o=t/s,a=e/s,l=r.standard("#ded8ce",{roughness:.9}),c=r.standard(je.oak,{roughness:.74}),h=new wt;for(let f=0;f<s;f++){let d=e/2-a*(f+.5);h.add(le(Se(n,o*(f+1)-.025,a,l,.002),0,0,d),le(Se(n+.02,.028,a+.02,c,.006),0,o*(f+1)-.028,d))}return h}};function qM(n,e){let t=Sn(n.type)||n.type,i=Dn(t),r={width:n.dimensions?.width??i?.dimensions.width??.8,depth:n.dimensions?.depth??i?.dimensions.depth??.6,height:n.dimensions?.height??i?.dimensions.height??.75},s=Bh[t],o=s?s(r,n,e):ot(le(Se(r.width,r.height,r.depth,e.standard(n.color||je.oat,{roughness:.88}),.02),0,0,0)),a=!!i?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t})});let l=new wt;if(l.add(o),!a&&(n.elevation??0)<.08){let c=XM(r.width,r.depth,e);c&&l.add(c)}return l.position.set(n.position[0],n.elevation??0,n.position[1]),l.rotation.y=Pi.degToRad(n.rotation??0),l.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t,dimensions:r},l}function Ap(n,e){let t=new wt,i=new Map;for(let r of n||[]){if(!Array.isArray(r.position))continue;let s=qM(r,e);t.add(s),i.set(r.id,s)}return{group:t,byId:i}}function YM(n=3e3){let e=Math.max(2e3,Math.min(6500,n));return e<=2700?"#ffc984":e<=3500?"#ffdfad":e<=4500?"#fff1d9":"#e6f0ff"}function Tp(n,e,t,{lowQuality:i=!1}={}){let r=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2,o=Math.max(6,t.maxX-t.minX,t.maxZ-t.minZ),a=new Vs(e.skyColor,e.groundColor,e.skyIntensity);n.add(a);let l=new zr(e.keyColor,e.keyIntensity);l.position.set(r+o*.65,o*1.15,s+o*.55),l.target.position.set(r,0,s),l.castShadow=!0;let c=i?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=i?2:4,n.add(l,l.target);let h=new zr(e.fillColor,e.fillIntensity);return h.position.set(r-o*.7,o*.75,s-o*.5),n.add(h),{sky:a,key:l,fill:h,applyTheme(f){a.color.set(f.skyColor),a.groundColor.set(f.groundColor),a.intensity=f.skyIntensity,l.color.set(f.keyColor),l.intensity=f.keyIntensity,h.color.set(f.fillColor),h.intensity=f.fillIntensity},followAzimuth(f,d=0){let u=o*.85;l.position.set(r+Math.sin(f+.55)*u,d+Math.max(9,o*1.05),s+Math.cos(f+.55)*u),l.target.position.set(r,d,s),l.target.updateMatrixWorld()}}}var Ll=class{constructor(e,t){this.anchor=e,this.group=new wt;let i=e.elevation??Math.max(1.85,t-.12);this.group.position.set(e.position[0],i,e.position[1]),this.group.rotation.y=Pi.degToRad(e.rotation??0),this.bulbMat=new on({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=e.subtype||"ceiling";if(r==="pendant"){let s=Math.max(.15,t-i),o=new ft(new Mi(.008,.008,s,8),new on({color:"#6b655d",roughness:.7}));o.position.y=s/2;let a=new ft(new Or(.18,20,14),this.bulbMat);a.scale.set(1.15,.78,1.15),this.group.add(o,a)}else if(r==="strip"){let s=e.length??1.2,o=new ft(new kt(s,.025,.03),this.bulbMat);this.group.add(o)}else{let s=new ft(new Mi(.17,.17,.035,24),this.bulbMat);this.group.add(s)}this.hit=new ft(new Or(.32,10,8),new li({visible:!1})),this.hit.userData={kind:"light",id:e.id,roomId:e.roomId,name:e.name},this.group.add(this.hit),this.pointLight=new $s("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(e={}){let t=!!e.on,i=Number.isFinite(e.brightness)?e.brightness:.8,r=e.color||YM(e.temp||3e3);this.bulbMat.emissive.set(r),this.bulbMat.emissiveIntensity=t?.55+i*1.15:0,this.pointLight.color.set(r),this.pointLight.intensity=t?.4+i*2.1:0}};var Kr=Pi.degToRad,co=Pi.clamp;function kh(n){let e=new Set,t=new Set;n.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let s of r)t.add(s)}});for(let i of e)i.dispose?.();for(let i of t)i.dispose?.()}function Cp(n,e,t={}){let{theme:i,lowQuality:r=!1,viewMode:s="isometric",preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:f=()=>{}}=t,d=new Cl({canvas:n,antialias:!r,alpha:!1,powerPreference:r?"low-power":"high-performance",preserveDrawingBuffer:o}),u=r;d.setPixelRatio(u?1:Math.min(window.devicePixelRatio||1,2)),d.toneMapping=Ys,d.shadowMap.enabled=!0,d.shadowMap.type=Fa,d.shadowMap.autoUpdate=!1;let m=new Ss,_=new Ht(26,1,.2,200),p=On(e),g=i||p.theme||"natural",S=s||p.camera?.mode||"isometric",y=p.floors[0]?.id,b=null,w=null,E=null,M=null,x=new wt;m.add(x);let T=new Map,I=new Map,N=new Map,U=null,R={az:p.camera?.azimuth??32,el:S==="top"?88.5:p.camera?.elevation??48,dist:24,zoom:p.camera?.zoom??1,target:new D,pan:new D,goal:{az:32,el:48,dist:24,target:new D}},L=Math.max(1,n.clientWidth||800),B=Math.max(1,n.clientHeight||500),W=!0,$=0,se=0,X=3,Q=!0,ie=!1;function Le(){return p.floors.find(z=>z.id===y)||p.floors[0]}function Ce({keepCamera:z=!1}={}){kh(x),x.clear(),E?.dispose(),M&&(m.remove(M.sky,M.key,M.key.target,M.fill),M=null);let oe=Li[g]||Li.natural;m.background=new Ze(oe.background),d.toneMappingExposure=oe.exposure,E=new Pl(g,p.materials),M=Tp(m,oe,p.bounds,{lowQuality:u}),T=new Map,I=new Map;for(let J=0;J<p.floors.length;J++){let Y=p.floors[J],ue=new wt;ue.position.y=Y.elevation;let Me=Sp(Y,E,{isGroundFloor:J===0,interiorCutHeight:Y.interiorWallHeight??null}),ke=Ap(Y.furniture,E);ue.add(Me.group,ke.group);let F=[];for(let _e of Y.deviceAnchors||[]){if(_e.kind!=="light")continue;let ee=new Ll(_e,Y.height),me=N.get(_e.id);me&&ee.applyState(me),ue.add(ee.group),I.set(_e.id,ee),F.push(ee)}x.add(ue),T.set(Y.id,{floor:Y,group:ue,arch:Me,furn:ke,floorLights:F})}T.has(y)||(y=p.floors[0]?.id),U=new wt,U.visible=!1,x.add(U),Je(),at(),z||(R.az=p.camera?.azimuth??32,R.el=S==="top"?88.5:p.camera?.elevation??48,R.zoom=p.camera?.zoom??1,R.pan.set(0,0,0),R.goal.az=R.az,R.goal.el=R.el),be(),Ve(1,!0),Q=!0,qe(3)}function at(){let z=Le();if(z){for(let[oe,J]of T){J.group.visible=J.floor.elevation<=z.elevation+.001;for(let Y of J.floorLights)Y.group.visible=oe===z.id;J.arch.setCutawayEnabled(S!=="top")}Q=!0}}function Je(){if(!U||(kh(U),U.clear(),U.visible=!1,!w))return;let z=T.get(y);if(!z)return;let oe=Li[g]||Li.natural,J=new Nr({color:oe.selectionColor});if(w.kind==="furniture"){let Y=z.furn.byId.get(w.id);if(!Y)return;let ue=Y.userData.dimensions||{width:.8,depth:.8,height:.7},Me=.08,ke=new Rs(new kt(ue.width+Me,.04,ue.depth+Me)),F=new As(ke,J);F.position.set(Y.position.x,z.floor.elevation+.03,Y.position.z),F.rotation.y=Y.rotation.y,U.add(F),U.visible=!0}else if(w.kind==="room"){let Y=z.floor.rooms.find(ke=>ke.id===w.id);if(!Y||Y.polygon.length<3)return;let ue=Y.polygon.map(([ke,F])=>new D(ke,z.floor.elevation+.03,F));ue.push(ue[0].clone());let Me=new Bt().setFromPoints(ue);U.add(new Dr(Me,J)),U.visible=!0}}let tt=new D,j=new D,re=new D,ve=new D;function $e(z,oe){let J=Kr(z),Y=Kr(oe);tt.set(-Math.sin(J)*Math.cos(Y),-Math.sin(Y),-Math.cos(J)*Math.cos(Y)),j.set(Math.cos(J),0,-Math.sin(J)),re.crossVectors(j,tt)}function be(){let z=Le();if(!z)return;let oe=z.elevation,J=z.height,Y=z.bounds,ue=.76;if(b){let me=z.rooms.find(we=>we.id===b);me&&(Y=me.bounds,ue=.78)}let Me=new $n(new D(Y.minX-.35,oe-.15,Y.minZ-.35),new D(Y.maxX+.35,oe+J*.9,Y.maxZ+.35)),ke=Me.getCenter(new D);$e(R.goal.az,R.goal.el);let F=Math.tan(Kr(_.fov/2))*ue,_e=F*Math.max(.4,_.aspect),ee=2;for(let me=0;me<8;me++){ve.set(me&1?Me.max.x:Me.min.x,me&2?Me.max.y:Me.min.y,me&4?Me.max.z:Me.min.z).sub(ke);let we=ve.dot(tt);ee=Math.max(ee,Math.abs(ve.dot(j))/_e-we,Math.abs(ve.dot(re))/F-we)}R.goal.dist=ee*R.zoom,R.goal.target.copy(ke).add(R.pan)}function Ve(z,oe=!1){let J=oe?1:1-Math.exp(-z*8),Y=R.goal,ue=Math.abs(Y.az-R.az)+Math.abs(Y.el-R.el)+Math.abs(Y.dist-R.dist)*2+R.target.distanceTo(Y.target)*4;R.az+=(Y.az-R.az)*J,R.el+=(Y.el-R.el)*J,R.dist+=(Y.dist-R.dist)*J,R.target.lerp(Y.target,J),$e(R.az,R.el),_.position.copy(R.target).addScaledVector(tt,-R.dist),_.up.set(0,1,0),_.lookAt(R.target);let Me=Kr(R.az);if(S!=="top")for(let{arch:F}of T.values())F.setViewDirection(Math.sin(Me),Math.cos(Me),oe);let ke=Le();return M?.followAzimuth(Me,ke?.elevation||0),ue>.002}function qe(z=2){ie||(X=Math.max(X,z),W&&!$&&(se=performance.now(),$=requestAnimationFrame(ce)))}function te(){ie||(Q&&(d.shadowMap.needsUpdate=!0,Q=!1),d.render(m,_))}function ce(z){if($=0,ie||!W)return;let oe=Math.min(.05,Math.max(.001,(z-se)/1e3));se=z;let J=Ve(oe,!1);for(let{arch:Y}of T.values()){let ue=Y.update(oe);ue&&(J=!0),ue==="stopped"&&(Q=!0)}(J||X>0||Q)&&(te(),X=Math.max(0,X-1)),W&&(J||X>0)&&($=requestAnimationFrame(ce))}function he(){if(ie)return;let z=n.getBoundingClientRect(),oe=Math.max(1,Math.round(z.width||n.width||800)),J=Math.max(1,Math.round(z.height||n.height||500));L=oe,B=J,d.setPixelRatio(u?1:Math.min(window.devicePixelRatio||1,2)),d.setSize(oe,J,!1),_.aspect=oe/J,_.updateProjectionMatrix(),be(),Ve(1,!0),te()}let de=new Xs,xe=new ye,Ge=new dn(new D(0,1,0),0),Fe=new D,Pe=null,Be=null,P=new Map,rt=null;function Ke(z){let oe=n.getBoundingClientRect();xe.set((z.clientX-oe.left)/oe.width*2-1,-((z.clientY-oe.top)/oe.height)*2+1),de.setFromCamera(xe,_)}function C(z){Ke(z);let oe=T.get(y);if(!oe)return null;let J=[...oe.floorLights.map(ue=>ue.hit),...oe.furn.group.children,...oe.arch.roomMeshes],Y=de.intersectObjects(J,!0);for(let ue of Y)if(!ue.object.userData?.isContactShadow&&ue.object.userData?.kind)return ue.object.userData;return null}let v=z=>{if(n.setPointerCapture?.(z.pointerId),P.set(z.pointerId,{x:z.clientX,y:z.clientY}),P.size===2){let[J,Y]=[...P.values()];rt={dist:Math.hypot(Y.x-J.x,Y.y-J.y)||1,zoom:R.zoom},Pe=null,Be=null;return}if(a&&w?.kind==="furniture"&&z.button===0&&!z.shiftKey){let J=C(z);if(J?.kind==="furniture"&&J.id===w.id){let Y=Le();if(Ge.constant=-(Y?.elevation||0),Ke(z),de.ray.intersectPlane(Ge,Fe)){let Me=T.get(y)?.furn.byId.get(w.id);if(Me){Be={id:w.id,node:Me,offsetX:Me.position.x-Fe.x,offsetZ:Me.position.z-Fe.z,moved:!1},n.style.cursor="move";return}}}}let oe=z.button===1||z.button===2||z.shiftKey;Pe={x:z.clientX,y:z.clientY,az:R.goal.az,el:R.goal.el,panX:R.pan.x,panZ:R.pan.z,isPan:oe,moved:!1}},k=z=>{if(P.has(z.pointerId)&&P.set(z.pointerId,{x:z.clientX,y:z.clientY}),rt&&P.size>=2){let[Y,ue]=[...P.values()],Me=Math.hypot(ue.x-Y.x,ue.y-Y.y)||1;R.zoom=co(rt.zoom*(rt.dist/Me),.35,2.2),be(),qe();return}if(Be){if(Ke(z),de.ray.intersectPlane(Ge,Fe)){let Y=Math.round((Fe.x+Be.offsetX)*20)/20,ue=Math.round((Fe.z+Be.offsetZ)*20)/20;Be.node.position.x=Y,Be.node.position.z=ue,Be.moved=!0,Je(),Q=!0,qe()}return}if(!Pe)return;let oe=z.clientX-Pe.x,J=z.clientY-Pe.y;if(!Pe.moved&&Math.hypot(oe,J)>4&&(Pe.moved=!0,n.style.cursor="grabbing"),!!Pe.moved){if(Pe.isPan||S==="top"){let Y=R.dist*Math.tan(Kr(_.fov/2))*2/Math.max(1,B),ue=Kr(R.az);R.pan.x=Pe.panX-(Math.cos(ue)*oe+Math.sin(ue)*J)*Y,R.pan.z=Pe.panZ-(-Math.sin(ue)*oe+Math.cos(ue)*J)*Y}else R.goal.az=Pe.az-oe*.38,R.goal.el=co(Pe.el+J*.3,10,88.5);be(),qe()}},H=z=>{if(P.delete(z.pointerId),P.size<2&&(rt=null),Be){let Y=Be;Be=null,n.style.cursor="grab",Y.moved&&c({id:Y.id,position:[Math.round(Y.node.position.x*100)/100,Math.round(Y.node.position.z*100)/100]});return}if(!Pe)return;let oe=Pe.moved;if(Pe=null,n.style.cursor="grab",oe)return;let J=C(z);if(J?.kind==="light"){h(J.id);return}J?.kind==="furniture"||J?.kind==="room"?w={kind:J.kind,id:J.id}:w=null,Je(),l(J),qe()},Z=z=>{z.preventDefault(),R.zoom=co(R.zoom*Math.exp(z.deltaY*.0012),.35,2.2),be(),qe()},pe=z=>z.preventDefault(),ge=()=>{W=!document.hidden,W&&qe(2)};n.style.cursor="grab",n.addEventListener("pointerdown",v),n.addEventListener("pointermove",k),n.addEventListener("pointerup",H),n.addEventListener("pointercancel",H),n.addEventListener("wheel",Z,{passive:!1}),n.addEventListener("contextmenu",pe),typeof document<"u"&&document.addEventListener("visibilitychange",ge);let K=null,ne=null;return typeof ResizeObserver<"u"&&(K=new ResizeObserver(()=>he()),K.observe(n)),typeof IntersectionObserver<"u"&&(ne=new IntersectionObserver(([z])=>{W=z.isIntersecting&&!document.hidden,W&&qe(2)}),ne.observe(n)),Ce({keepCamera:!1}),he(),{get plan(){return p},get theme(){return g},get viewMode(){return S},get floorId(){return y},get selected(){return w},setPlan(z,{keepCamera:oe=!0}={}){p=On(z),Ce({keepCamera:oe}),he()},setTheme(z){!Li[z]||z===g||(g=z,Ce({keepCamera:!0}))},setLowQuality(z){u=!!z,d.setPixelRatio(u?1:Math.min(window.devicePixelRatio||1,2)),Ce({keepCamera:!0})},setViewMode(z,{instant:oe=!1}={}){S=z==="top"?"top":"isometric",R.pan.set(0,0,0),S==="top"?(R.goal.az=0,R.goal.el=89,R.zoom=1.08):(R.goal.az=p.camera?.azimuth??32,R.goal.el=p.camera?.elevation??48,R.zoom=p.camera?.zoom??1),at(),he(),oe?(Ve(1,!0),te()):qe(4)},setFloor(z){!T.has(z)||z===y||(y=z,b=null,w=null,at(),Je(),be(),f(z),qe(4))},focusRoom(z){b=z||null,R.pan.set(0,0,0),be(),qe(4)},setSelected(z){w=z,Je(),qe(2)},setLightState(z,oe){N.set(z,oe);let J=I.get(z);J&&(J.applyState(oe),qe(2))},resetView(){b=null,R.pan.set(0,0,0),R.zoom=p.camera?.zoom??1,R.goal.az=S==="top"?0:p.camera?.azimuth??32,R.goal.el=S==="top"?89:p.camera?.elevation??48,be(),qe(4)},setCamera({azimuth:z,elevation:oe,zoom:J}={},Y=!0){Number.isFinite(z)&&(R.goal.az=z),Number.isFinite(oe)&&(R.goal.el=co(oe,8,89.2)),Number.isFinite(J)&&(R.zoom=co(J,.35,2.2)),be(),Y?(Ve(1,!0),te()):qe(4)},renderSnapshot(z="image/png"){return Ve(1,!0),Q=!0,te(),n.toDataURL(z)},resize:he,dispose(){ie||(ie=!0,W=!1,$&&cancelAnimationFrame($),K?.disconnect(),ne?.disconnect(),n.removeEventListener("pointerdown",v),n.removeEventListener("pointermove",k),n.removeEventListener("pointerup",H),n.removeEventListener("pointercancel",H),n.removeEventListener("wheel",Z),n.removeEventListener("contextmenu",pe),typeof document<"u"&&document.removeEventListener("visibilitychange",ge),kh(x),E?.dispose(),d.dispose())}}}function ji(n,e){if(!n.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!e)return n.floors[0];let t=n.floors.find(i=>i.id===e);if(!t)throw new Error(`Unknown floorId "${e}". Available floors: ${n.floors.map(i=>i.id).join(", ")}`);return t}function nn(n,e){for(let t=0;t<n.floors.length;t++){let i=n.floors[t];if(i.id===e)return{kind:"floor",floor:i,floorIndex:t,item:i};for(let[r,s]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=i[r]||[],a=o.findIndex(l=>l.id===e);if(a!==-1)return{kind:s,floor:i,floorIndex:t,list:o,index:a,item:o[a]}}}return null}function jr(n){return n.rooms||=[],n.walls||=[],n.openings||=[],n.furniture||=[],n.deviceAnchors||=[],n}function Qr(n,e){let t=new Set([n.id]);for(let r of n.floors||[]){t.add(r.id);for(let s of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of r[s]||[])t.add(o.id)}if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`}function ZM(n,e){if(!e||typeof e!="object"||typeof e.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(e.op){case"add_floor":{let t=e.id||Qr(n,`floor_${(n.floors?.length||0)+1}`);if(nn(n,t))throw new Error(`Floor id "${t}" already exists.`);let i={id:t,name:e.name||`Floor ${(n.floors?.length||0)+1}`,levelIndex:e.levelIndex??(n.floors?.length||0),height:e.height??2.8,...e.interiorWallHeight!=null?{interiorWallHeight:e.interiorWallHeight}:{},...e.haFloorId?{haFloorId:e.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return n.floors.push(i),{op:e.op,objectId:t}}case"add_room":{let t=jr(ji(n,e.floorId)),i=e.id||Qr(n,e.type||"room");if(nn(n,i))throw new Error(`Object id "${i}" already exists.`);let r=Array.isArray(e.polygon)?e.polygon:Array.isArray(e.rect)?Di(e.rect):null;if(!r||r.length<3)throw new Error(`add_room "${i}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let s={id:i,name:e.name||i,type:e.type||"other",polygon:r,floorMaterial:e.floorMaterial||"light_oak",wallMaterial:e.wallMaterial||"warm_white",...e.ceilingHeight!=null?{ceilingHeight:e.ceilingHeight}:{},...e.openSides?{openSides:e.openSides}:{},...e.haAreaId?{haAreaId:e.haAreaId}:{},...e.aliases?{aliases:e.aliases}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.rooms.push(s),{op:e.op,floorId:t.id,objectId:i}}case"update_room":{let t=nn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return Array.isArray(i.polygon)?r.polygon=i.polygon:Array.isArray(i.rect)&&(r.polygon=Di(i.rect)),{op:e.op,floorId:t.floor.id,objectId:r.id}}case"expand_room":{let t=nn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=t.item,r=e.direction,s=Number(e.delta??e.amount);if(!["east","west","north","south"].includes(r)||!Number.isFinite(s))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=Un(i.polygon),a=.04,l=r==="east"?o.maxX:r==="west"?o.minX:r==="south"?o.maxZ:o.minZ,c=r==="east"||r==="west"?0:1,f=fe(l+(r==="east"||r==="south"?1:-1)*s),d=u=>{if(Math.abs(u[c]-l)<=a){let m=[...u];return m[c]=f,m}return u};if(i.polygon=i.polygon.map(d),e.adjustAdjacent!==!1){for(let u of t.floor.rooms){if(u.id===i.id)continue;let m=Un(u.polygon);(c===0?Math.min(o.maxZ,m.maxZ)-Math.max(o.minZ,m.minZ)>.05:Math.min(o.maxX,m.maxX)-Math.max(o.minX,m.minX)>.05)&&(u.polygon=u.polygon.map(p=>{let g=p[1-c];if((c===0?g>=o.minZ-a&&g<=o.maxZ+a:g>=o.minX-a&&g<=o.maxX+a)&&Math.abs(p[c]-l)<=a){let y=[...p];return y[c]=f,y}return p}))}for(let u of t.floor.openings||[])Array.isArray(u.from)&&Array.isArray(u.to)&&Math.abs(u.from[c]-l)<=a&&Math.abs(u.to[c]-l)<=a&&(u.from=[...u.from],u.to=[...u.to],u.from[c]=f,u.to[c]=f,delete u.wallId,delete u.offset)}return{op:e.op,floorId:t.floor.id,objectId:i.id,direction:r,delta:s,newEdge:f}}case"add_wall":{let t=jr(ji(n,e.floorId)),i=e.id||Qr(n,"wall");if(nn(n,i))throw new Error(`Wall id "${i}" already exists.`);if(!Array.isArray(e.start)||!Array.isArray(e.end))throw new Error(`add_wall "${i}" requires start [x,z] and end [x,z].`);let r={id:i,start:e.start,end:e.end,thickness:e.thickness??(e.kind==="exterior"?.2:e.kind==="load_bearing"?.24:.12),...e.height!=null?{height:e.height}:{},kind:e.kind||"partition",material:e.material||"warm_white",...e.rooms?{rooms:e.rooms}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.walls.push(r),{op:e.op,floorId:t.id,objectId:i}}case"update_wall":{let t=nn(n,e.wallId||e.id),i=e.patch||e;if(t&&t.kind==="wall"){let s=t.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])i[o]!==void 0&&(s[o]=i[o]);return{op:e.op,floorId:t.floor.id,objectId:s.id}}let r=On(n);for(let s=0;s<r.floors.length;s++){let o=r.floors[s].walls.find(a=>a.id===(e.wallId||e.id));if(o){let a=jr(n.floors[s]),l={id:o.id,start:i.start||o.start,end:i.end||o.end,thickness:i.thickness??o.thickness,height:i.height??o.height,kind:i.kind??o.kind,material:i.material??o.material,rooms:o.rooms,...i.confidence!=null?{confidence:i.confidence}:{},...i.uncertain!=null?{uncertain:i.uncertain}:{},...i.notes!=null?{notes:i.notes}:{}};return a.walls.push(l),{op:e.op,floorId:a.id,objectId:l.id}}}throw new Error(`Wall "${e.wallId||e.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let t=jr(ji(n,e.floorId)),i=e.op==="add_door"?"door":e.op==="add_window"?"window":e.kind||"opening",r=e.id||Qr(n,i);if(nn(n,r))throw new Error(`Opening id "${r}" already exists.`);let s={id:r,kind:i,subtype:e.subtype||(i==="door"?"single":i==="window"?"standard":"open_passage"),...e.wallId?{wallId:e.wallId}:{},...e.offset!=null?{offset:e.offset}:{},...e.width!=null?{width:e.width}:{},...e.from?{from:e.from}:{},...e.to?{to:e.to}:{},...e.sillHeight!=null?{sillHeight:e.sillHeight}:{},...e.height!=null?{height:e.height}:{},...e.swing?{swing:e.swing}:{},...e.bayDepth!=null?{bayDepth:e.bayDepth}:{},...e.material?{material:e.material}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.openings.push(s),{op:e.op,floorId:t.id,objectId:r}}case"update_opening":{let t=nn(n,e.openingId||e.id);if(!t||t.kind!=="opening")throw new Error(`Opening "${e.openingId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return{op:e.op,floorId:t.floor.id,objectId:r.id}}case"add_furniture":{let t=jr(ji(n,e.floorId)),i=Sn(e.type)||e.type,r=Dn(i),s=e.id||Qr(n,i||"furniture");if(nn(n,s))throw new Error(`Furniture id "${s}" already exists.`);if(!Array.isArray(e.position)||e.position.length!==2)throw new Error(`add_furniture "${s}" requires position: [x, z].`);let o={id:s,type:i,...e.subtype?{subtype:e.subtype}:r?.subtypes?.[0]?{subtype:r.subtypes[0]}:{},...e.name?{name:e.name}:{},...e.roomId?{roomId:e.roomId}:{},position:[fe(e.position[0]),fe(e.position[1])],...e.elevation!=null?{elevation:e.elevation}:{},rotation:e.rotation??0,dimensions:{width:e.dimensions?.width??e.width??r?.dimensions.width??.8,depth:e.dimensions?.depth??e.depth??r?.dimensions.depth??.6,height:e.dimensions?.height??e.height??r?.dimensions.height??.75},...e.material?{material:e.material}:{},...e.color?{color:e.color}:{},...e.deviceAnchorId?{deviceAnchorId:e.deviceAnchorId}:{},...e.tags?{tags:e.tags}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.furniture.push(o),{op:e.op,floorId:t.id,objectId:s}}case"move_furniture":{let t=nn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Array.isArray(e.position)&&e.position.length===2)t.item.position=[fe(e.position[0]),fe(e.position[1])];else if(Array.isArray(e.delta)&&e.delta.length===2)t.item.position=[fe(t.item.position[0]+e.delta[0]),fe(t.item.position[1]+e.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return e.elevation!=null&&(t.item.elevation=e.elevation),e.roomId!==void 0&&(t.item.roomId=e.roomId),{op:e.op,floorId:t.floor.id,objectId:t.item.id,position:t.item.position}}case"resize_furniture":{let t=nn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);t.item.dimensions||={};let i=e.dimensions||e;for(let r of["width","depth","height"])Number.isFinite(i[r])&&(t.item.dimensions[r]=fe(i[r]));return{op:e.op,floorId:t.floor.id,objectId:t.item.id,dimensions:t.item.dimensions}}case"rotate_furniture":{let t=nn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Number.isFinite(e.rotation))t.item.rotation=(e.rotation%360+360)%360;else if(Number.isFinite(e.delta))t.item.rotation=(((t.item.rotation||0)+e.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:e.op,floorId:t.floor.id,objectId:t.item.id,rotation:t.item.rotation}}case"update_furniture":{let t=nn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);let i=e.patch||e;for(let r of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])i[r]!==void 0&&(t.item[r]=i[r]);return{op:e.op,floorId:t.floor.id,objectId:t.item.id}}case"clear_furniture":{let t=0,i=e.floorId?[ji(n,e.floorId)]:n.floors;for(let r of i){let s=(r.furniture||[]).length;r.furniture=(r.furniture||[]).filter(o=>e.roomId&&o.roomId!==e.roomId?!0:e.decorativeOnly?!(td.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(e.types)&&e.types.length&&!e.types.includes(o.type))),t+=s-r.furniture.length}return{op:e.op,removedCount:t}}case"add_device_anchor":{let t=jr(ji(n,e.floorId)),i=e.id||Qr(n,`${e.roomId||"dev"}_${e.kind||"light"}`);if(nn(n,i))throw new Error(`DeviceAnchor id "${i}" already exists.`);let r={id:i,name:e.name||i,kind:e.kind||"light",subtype:e.subtype||(e.kind==="light"?"ceiling":"standard"),roomId:e.roomId,position:e.position,...e.elevation!=null?{elevation:e.elevation}:{},...e.rotation!=null?{rotation:e.rotation}:{},...e.length!=null?{length:e.length}:{},...e.capabilities?{capabilities:e.capabilities}:{},...e.suggestedHaEntityId?{suggestedHaEntityId:e.suggestedHaEntityId}:{},...e.notes?{notes:e.notes}:{}};return t.deviceAnchors.push(r),{op:e.op,floorId:t.id,objectId:i}}case"set_floor_material":{if(!e.material)throw new Error("set_floor_material requires material id.");let t=0,i=e.floorId?[ji(n,e.floorId)]:n.floors;for(let r of i)for(let s of r.rooms||[])e.roomId&&s.id!==e.roomId||Array.isArray(e.roomTypes)&&e.roomTypes.length&&!e.roomTypes.includes(s.type)||(s.floorMaterial=e.material,t++);return{op:e.op,updatedRooms:t,material:e.material}}case"set_theme":return n.theme=e.theme,{op:e.op,theme:e.theme};case"calibrate_scale":{let t=Number(e.factor),i=e.description||"Manual scale calibration";if(!Number.isFinite(t)&&e.wallId&&Number.isFinite(e.realLengthMeters)){let s=On(n),o=null;for(let a of s.floors)if(o=a.walls.find(l=>l.id===e.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${e.wallId}" not found for calibration.`);t=e.realLengthMeters/o.length,i=`Wall ${e.wallId} calibrated to ${e.realLengthMeters}m`}else!Number.isFinite(t)&&Number.isFinite(e.currentLengthMeters)&&Number.isFinite(e.realLengthMeters)&&(t=e.realLengthMeters/e.currentLengthMeters);if(!Number.isFinite(t)||t<=.05||t>20)throw new Error(`Invalid scale calibration factor: ${t}.`);let r=[0,0];for(let s of n.floors){for(let o of s.rooms||[])o.polygon=o.polygon.map(a=>fi(a,t,r));for(let o of s.walls||[])o.start=fi(o.start,t,r),o.end=fi(o.end,t,r);for(let o of s.openings||[])Array.isArray(o.from)&&(o.from=fi(o.from,t,r)),Array.isArray(o.to)&&(o.to=fi(o.to,t,r)),Number.isFinite(o.offset)&&(o.offset=fe(o.offset*t)),Number.isFinite(o.width)&&(o.width=fe(o.width*t));for(let o of s.furniture||[])o.position=fi(o.position,t,r);for(let o of s.deviceAnchors||[])o.position=fi(o.position,t,r)}return n.metadata={...n.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:i,...e.wallId?{wallId:e.wallId}:{},...Number.isFinite(e.realLengthMeters)?{measuredMeters:e.realLengthMeters}:{}}},{op:e.op,factor:fe(t,5)}}case"remove_object":{let t=e.objectId||e.id,i=nn(n,t);if(!i)throw new Error(`Object "${t}" not found.`);if(i.kind==="floor"){if(n.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");n.floors.splice(i.floorIndex,1)}else i.list.splice(i.index,1);return{op:e.op,removedKind:i.kind,objectId:t}}default:throw new Error(`Unsupported operation "${e.op}".`)}}function Ip(n,e,t={}){let{dryRun:i=!1,expectedRevision:r=null,strictValidation:s=!1}=t,o=n?.metadata?.revision??0;if(r!=null&&o!==r)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${r}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(e)||e.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(n),l=[];try{for(let h=0;h<e.length;h++)l.push(ZM(a,e[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:l.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let c=ln(a);return s&&!c.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${c.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:c}:(i||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:i,revision:i?o:a.metadata.revision,appliedCount:l.length,results:l,plan:a,validation:c})}function Rp(n,e={}){let t=structuredClone(n),i=[],r=e.snapTolerance??.03;t.schemaVersion||(t.schemaVersion="1.0",i.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),t.units||(t.units="m",i.push({action:"set_units",detail:'Set units to "m".'})),t.id||(t.id="home",i.push({action:"set_id",detail:'Assigned default home id "home".'}));let s=new Set,o=(l,c)=>{let h=typeof l.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(l.id)?l.id:c;if(!s.has(h)){s.add(h),l.id!==h&&(i.push({action:"fix_id",from:l.id,to:h}),l.id=h);return}let f=2;for(;s.has(`${h}_${f}`);)f++;let d=`${h}_${f}`;s.add(d),i.push({action:"deduplicate_id",from:l.id,to:d}),l.id=d};for(let l=0;l<(t.floors||[]).length;l++){let c=t.floors[l];o(c,`floor_${l+1}`),(!Number.isFinite(c.height)||c.height<1.5||c.height>10)&&(c.height=2.8,i.push({action:"fix_floor_height",objectId:c.id,detail:"Reset invalid floor height to 2.8m."})),c.rooms=Array.isArray(c.rooms)?c.rooms:[],c.walls=Array.isArray(c.walls)?c.walls:[],c.openings=Array.isArray(c.openings)?c.openings:[],c.furniture=Array.isArray(c.furniture)?c.furniture:[],c.deviceAnchors=Array.isArray(c.deviceAnchors)?c.deviceAnchors:[];let h=[],f=[],d=(_,p)=>{for(let S of p)if(Math.abs(_-S)<=r)return S;let g=fe(_,3);return p.push(g),g};for(let _=0;_<c.rooms.length;_++){let p=c.rooms[_];if(o(p,`room_${_+1}`),p.name||(p.name=p.id,i.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let g=JSON.stringify(p.polygon),y=ts(p.polygon).map(([w,E])=>[d(w,h),d(E,f)]),b=mo(y);JSON.stringify(b)!==g&&(p.polygon=b,i.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let _=0;_<c.walls.length;_++)o(c.walls[_],`wall_${_+1}`);let u=On(t).floors[l];for(let _=0;_<c.openings.length;_++){let p=c.openings[_];o(p,`${p.kind||"opening"}_${_+1}`);let g=p.wallId?u.walls.find(S=>S.id===p.wallId):null;if(!g&&Array.isArray(p.from)&&Array.isArray(p.to)){let S=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],y=null,b=.35;for(let w of u.walls){let E=gn(S,w.start,w.end);E.distance<b&&(b=E.distance,y=w)}if(y){g=y;let w=gn(p.from,y.start,y.end),E=gn(p.to,y.start,y.end),M=Math.min(w.along,E.along),x=Math.max(w.along,E.along),T=(y.end[0]-y.start[0])/y.length,I=(y.end[1]-y.start[1])/y.length;p.wallId=y.id,p.offset=fe(Math.max(0,M)),p.width=fe(Math.max(.4,Math.min(y.length-p.offset,x-M||Jt(p.from,p.to)))),p.from=[fe(y.start[0]+T*p.offset),fe(y.start[1]+I*p.offset)],p.to=[fe(y.start[0]+T*(p.offset+p.width)),fe(y.start[1]+I*(p.offset+p.width))],i.push({action:"snap_opening_to_wall",objectId:p.id,wallId:y.id})}}if(g){let S=p.sillHeight??(p.kind==="window"?.85:0),y=p.height??(p.kind==="window"?1.4:2.1);if(S+y>g.height){let b=fe(Math.max(.4,g.height-S-.05));p.height=b,i.push({action:"clamp_opening_height",objectId:p.id,height:b})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>g.length){p.offset=fe(Math.max(0,Math.min(p.offset,g.length-.4))),p.width=fe(Math.max(.4,Math.min(p.width,g.length-p.offset)));let b=(g.end[0]-g.start[0])/g.length,w=(g.end[1]-g.start[1])/g.length;p.from=[fe(g.start[0]+b*p.offset),fe(g.start[1]+w*p.offset)],p.to=[fe(g.start[0]+b*(p.offset+p.width)),fe(g.start[1]+w*(p.offset+p.width))],i.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let m=new Map(c.rooms.map(_=>[_.id,_]));for(let _=0;_<c.furniture.length;_++){let p=c.furniture[_];if(o(p,`furn_${_+1}`),!Array.isArray(p.position))continue;let g=p.roomId?m.get(p.roomId):null;if(g||(g=c.rooms.find(S=>Ft(p.position,S.polygon,!0,.05)),g&&(p.roomId=g.id,i.push({action:"assign_furniture_room",objectId:p.id,roomId:g.id}))),!g&&c.rooms.length&&(g=c.rooms.reduce((S,y)=>Jt(p.position,Kn(y.polygon))<Jt(p.position,Kn(S.polygon))?y:S),p.roomId=g.id,i.push({action:"assign_nearest_room",objectId:p.id,roomId:g.id})),g&&!Ft(p.position,g.polygon,!0,.05)){let S=od(p.position,g.polygon,.25);i.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:S}),p.position=S}}for(let _=0;_<c.deviceAnchors.length;_++)o(c.deviceAnchors[_],`anchor_${_+1}`)}let a=ln(t);return{plan:t,repairs:i,repairCount:i.length,validation:a}}var Pp=50,Nl=class{constructor(e,{onChange:t=()=>{}}={}){this.plan=structuredClone(e),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=ln(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(e,{resetHistory:t=!0}={}){this.plan=structuredClone(e),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=ln(this.plan),this._emit("load")}select(e){this.selected=e?{kind:e.kind,id:e.id}:null,this._emit("select")}dispatch(e){let t=Array.isArray(e)?e:[e],i=Ip(this.plan,t,{strictValidation:!1});return i.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Pp&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}renameRoom(e,t){return this.dispatch({op:"update_room",roomId:e,name:t})}setRoomMaterial(e,t){return this.dispatch({op:"set_floor_material",roomId:e,material:t})}setAllFloorMaterial(e){return this.dispatch({op:"set_floor_material",material:e})}moveFurniture(e,t){return this.dispatch({op:"move_furniture",furnitureId:e,position:t})}resizeFurniture(e,t){return this.dispatch({op:"resize_furniture",furnitureId:e,dimensions:t})}rotateFurniture(e,{rotation:t,delta:i}){return this.dispatch({op:"rotate_furniture",furnitureId:e,...t!=null?{rotation:t}:{delta:i}})}deleteSelected(){if(!this.selected)return{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}};let e=this.selected.id,t=this.dispatch({op:"remove_object",objectId:e});return t.ok&&(this.selected=null),t}calibrateScale({wallId:e,realLengthMeters:t,factor:i}){return this.dispatch({op:"calibrate_scale",wallId:e,realLengthMeters:t,factor:i})}repair(){let e=structuredClone(this.plan),t=Rp(this.plan);return t.repairCount>0&&(this.undoStack.push(e),this.undoStack.length>Pp&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=ln(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=ln(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let e of this.plan.floors||[])if(this.selected.kind==="room"){let t=(e.rooms||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"room",floorId:e.id,object:t}}else if(this.selected.kind==="furniture"){let t=(e.furniture||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"furniture",floorId:e.id,object:t}}return null}_emit(e){this.onChange({reason:e,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};var Lp={schemaVersion:"1.0",id:"apt_50m2",name:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 Nordic 1BR Apartment",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:32,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.4,rooms:[{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[4.6,0],[4.6,4.8],[0,4.8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u8D77\u5C45\u5BA4"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,4.8],[4.6,4.8],[4.6,6],[0,6]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[4.6,0],[8.4,0],[8.4,3.4],[4.6,3.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u5367\u5BA4"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[4.6,3.4],[6.6,3.4],[6.6,6],[4.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"bathroom",name:"\u536B\u751F\u95F4",type:"bathroom",polygon:[[6.6,3.4],[8.4,3.4],[8.4,6],[6.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Bathroom"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.7,0],to:[1.65,0],height:2.15,swing:"inward_right"},{id:"door_bedroom",kind:"door",subtype:"single",from:[4.6,2.2],to:[4.6,3.05],height:2.1,swing:"inward_left"},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.6,3.65],to:[4.6,4.65],height:2.15},{id:"door_bathroom",kind:"door",subtype:"single",from:[6.6,3.7],to:[6.6,4.45],height:2.1,swing:"inward_right"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.8,4.8],to:[3.8,4.8],sillHeight:0,height:2.35},{id:"win_living_west",kind:"window",subtype:"standard",from:[0,1.4],to:[0,3.4],sillHeight:.85,height:1.45},{id:"win_bedroom_bay",kind:"window",subtype:"bay",from:[5.5,0],to:[7.5,0],sillHeight:.5,height:1.75,bayDepth:.5},{id:"win_bath_east",kind:"window",subtype:"fixed",from:[8.4,4.3],to:[8.4,5.1],sillHeight:1.35,height:.85}],furniture:[{id:"living_rug",type:"rug",roomId:"living_room",position:[2.2,3],rotation:0,dimensions:{width:2.5,depth:1.7,height:.018}},{id:"living_sofa",type:"sofa",roomId:"living_room",position:[.95,3],rotation:90,dimensions:{width:2.2,depth:.92,height:.82}},{id:"living_coffee_table",type:"coffee_table",subtype:"round",roomId:"living_room",position:[2.25,3],rotation:0,dimensions:{width:.88,depth:.88,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.22,3],rotation:-90,dimensions:{width:1.85,depth:.42,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.46,3],elevation:.95,rotation:-90,dimensions:{width:1.35,depth:.06,height:.78}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,1.55],rotation:0},{id:"living_dining",type:"dining_table",roomId:"living_room",position:[2.9,1],rotation:0,dimensions:{width:1.3,depth:.8,height:.75}},{id:"living_chair_1",type:"dining_chair",roomId:"living_room",position:[2.6,.45],rotation:0},{id:"living_chair_2",type:"dining_chair",roomId:"living_room",position:[3.2,1.55],rotation:180},{id:"living_ac",type:"air_conditioner",subtype:"wall_split",roomId:"living_room",position:[2.5,.16],elevation:2.2,rotation:0},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[4.15,5.4],rotation:-90},{id:"balcony_vacuum",type:"robot_vacuum",roomId:"balcony",position:[.48,5.4],rotation:90},{id:"bed_main",type:"double_bed",roomId:"master_bedroom",position:[6.5,1.65],rotation:0,dimensions:{width:1.65,depth:2.08,height:1}},{id:"bed_ns_l",type:"nightstand",roomId:"master_bedroom",position:[5.32,.85],rotation:0},{id:"bed_ns_r",type:"nightstand",roomId:"master_bedroom",position:[7.68,.85],rotation:0},{id:"bed_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[7.95,2.3],rotation:-90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"kitchen_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[6.18,4.7],rotation:-90,dimensions:{width:2,depth:.6,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[5.1,5.52],rotation:180,dimensions:{width:.68,depth:.66,height:1.88}},{id:"bath_vanity",type:"vanity",roomId:"bathroom",position:[7.45,3.72],rotation:0,dimensions:{width:.92,depth:.48,height:.84}},{id:"bath_toilet",type:"toilet",roomId:"bathroom",position:[7.96,4.65],rotation:-90},{id:"bath_shower",type:"shower",roomId:"bathroom",position:[7.82,5.42],rotation:180,dimensions:{width:.92,depth:.92,height:2.02}}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.3,2.5],elevation:2.25,capabilities:["brightness","temp"]},{id:"bedroom.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[6.5,1.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[5.6,4.7],elevation:2.65,capabilities:["brightness"]},{id:"bath.ceiling",name:"\u536B\u751F\u95F4\u706F",kind:"light",subtype:"ceiling",roomId:"bathroom",position:[7.5,4.7],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_50m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 50.4 m\xB2 Nordic minimalist 1-bedroom benchmark apartment."],revision:1}};var ho={schemaVersion:"1.0",id:"apt_100m2",name:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 Minimalist 3BR Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:30,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.45,rooms:[{id:"entryway",name:"\u7384\u5173",type:"entryway",polygon:[[0,0],[2,0],[2,2.2],[0,2.2]],floorMaterial:"stone",wallMaterial:"warm_white",aliases:["Entryway","\u5165\u6237"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[2,0],[4.8,0],[4.8,2.2],[2,2.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"dining_room",name:"\u9910\u5385",type:"dining_room",polygon:[[4.8,0],[8.2,0],[8.2,3],[4.8,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Dining Room"]},{id:"study",name:"\u4E66\u623F",type:"study",polygon:[[8.2,0],[11,0],[11,3],[8.2,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Study","Office"]},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[11,0],[12.5,0],[12.5,3],[11,3]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Guest Bathroom"]},{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,2.2],[4.8,2.2],[4.8,6.6],[0,6.6]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room"]},{id:"hallway",name:"\u8FC7\u9053",type:"hallway",polygon:[[4.8,3],[8.2,3],[8.2,4.2],[4.8,4.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Hallway"]},{id:"second_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[4.8,4.2],[8.2,4.2],[8.2,8],[4.8,8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Second Bedroom","Guest Bedroom"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[8.2,3],[12.5,3],[12.5,6.4],[8.2,6.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u4E3B\u4EBA\u623F"]},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[8.2,6.4],[12.5,6.4],[12.5,8],[8.2,8]],floorMaterial:"marble",wallMaterial:"ceramic_tile",aliases:["Master Bathroom"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,6.6],[4.8,6.6],[4.8,8],[0,8]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.55,0],to:[1.5,0],height:2.15,swing:"inward_right"},{id:"open_entry_living",kind:"opening",subtype:"open_passage",from:[.35,2.2],to:[1.75,2.2],height:2.35},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.8,.5],to:[4.8,1.8],height:2.15},{id:"open_living_dining",kind:"opening",subtype:"open_passage",from:[4.8,2.25],to:[4.8,2.95],height:2.35},{id:"open_living_hall",kind:"opening",subtype:"open_passage",from:[4.8,3.1],to:[4.8,4.1],height:2.35},{id:"open_dining_hall",kind:"opening",subtype:"open_passage",from:[5.4,3],to:[7.6,3],height:2.35},{id:"door_study",kind:"door",subtype:"single",from:[8.2,1.9],to:[8.2,2.75],height:2.1,swing:"inward_left"},{id:"door_guest_bath",kind:"door",subtype:"single",from:[11,2],to:[11,2.75],height:2.1,swing:"inward_right"},{id:"door_second_bed",kind:"door",subtype:"single",from:[6,4.2],to:[6.85,4.2],height:2.1,swing:"inward_left"},{id:"door_master_bed",kind:"door",subtype:"single",from:[8.2,3.15],to:[8.2,4.05],height:2.1,swing:"inward_right"},{id:"door_master_bath",kind:"door",subtype:"single",from:[9,6.4],to:[9.8,6.4],height:2.1,swing:"inward_left"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.7,6.6],to:[4.1,6.6],sillHeight:0,height:2.35},{id:"win_kitchen",kind:"window",subtype:"standard",from:[2.7,0],to:[4.1,0],sillHeight:.95,height:1.25},{id:"win_study",kind:"window",subtype:"standard",from:[8.9,0],to:[10.4,0],sillHeight:.85,height:1.45},{id:"win_second_bed",kind:"window",subtype:"standard",from:[5.6,8],to:[7.5,8],sillHeight:.8,height:1.5},{id:"win_master_bay",kind:"window",subtype:"bay",from:[12.5,3.8],to:[12.5,5.7],sillHeight:.5,height:1.75,bayDepth:.52},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,3.4],to:[0,5.6],sillHeight:.15,height:2.3}],furniture:[{id:"entry_cabinet",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.3,1.15],rotation:90,dimensions:{width:1.2,depth:.4,height:2.1}},{id:"kitchen_base",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[3.4,.38],rotation:0,dimensions:{width:2.4,depth:.6,height:.88}},{id:"kitchen_stove",type:"stove",roomId:"kitchen",position:[2.6,1.82],rotation:180,dimensions:{width:.78,depth:.56,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[4.3,1.78],rotation:180,dimensions:{width:.72,depth:.68,height:1.92}},{id:"dining_set_1",type:"dining_set",subtype:"6_seat",roomId:"dining_room",position:[6.5,1.45],rotation:0,dimensions:{width:1.75,depth:1.65,height:.82}},{id:"dining_sideboard",type:"sideboard",roomId:"dining_room",position:[6.5,.3],rotation:0,dimensions:{width:1.5,depth:.42,height:.8}},{id:"study_desk",type:"desk",roomId:"study",position:[9.6,.65],rotation:0,dimensions:{width:1.5,depth:.68,height:.75}},{id:"study_chair",type:"chair",roomId:"study",position:[9.6,1.25],rotation:180},{id:"study_bookshelf",type:"bookshelf",roomId:"study",position:[10.7,1.8],rotation:-90,dimensions:{width:1.4,depth:.34,height:1.95}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[11.75,.35],rotation:0,dimensions:{width:.9,depth:.46,height:.84}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[12.05,1.45],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[11.9,2.42],rotation:180,dimensions:{width:.9,depth:.9,height:2.02}},{id:"living_rug",type:"rug",roomId:"living_room",position:[2.4,4.6],rotation:0,dimensions:{width:2.8,depth:2,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[.95,4.65],rotation:90,dimensions:{width:2.6,depth:.95,height:.82}},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[2.45,4.65],rotation:90,dimensions:{width:1.2,depth:.65,height:.38}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.4,5.1],rotation:-90,dimensions:{width:2.1,depth:.44,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.66,5.1],elevation:.95,rotation:-90,dimensions:{width:1.5,depth:.07,height:.86}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,2.95],rotation:0},{id:"second_bed",type:"single_bed",roomId:"second_bedroom",position:[6.5,6.45],rotation:180,dimensions:{width:1.35,depth:2.05,height:.96}},{id:"second_ns",type:"nightstand",roomId:"second_bedroom",position:[7.55,7.25],rotation:180},{id:"second_wardrobe",type:"wardrobe",roomId:"second_bedroom",position:[5.22,6.1],rotation:90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"master_bed",type:"double_bed",roomId:"master_bedroom",position:[10.5,4.75],rotation:-90,dimensions:{width:1.85,depth:2.15,height:1.02}},{id:"master_ns_1",type:"nightstand",roomId:"master_bedroom",position:[11.35,3.45],rotation:-90},{id:"master_ns_2",type:"nightstand",roomId:"master_bedroom",position:[11.35,6],rotation:-90},{id:"master_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[9.65,3.38],rotation:0,dimensions:{width:2.2,depth:.6,height:2.28}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[8.42,5.1],elevation:2.2,rotation:90},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[10.65,6.72],rotation:0,dimensions:{width:1.3,depth:.48,height:.85}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[8.75,7.55],rotation:180},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[11.4,7.52],rotation:0,dimensions:{width:1.65,depth:.76,height:.58}},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[.45,7.3],rotation:90},{id:"balcony_dryer",type:"dryer",roomId:"balcony",position:[4.35,7.3],rotation:-90}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.4,4.6],elevation:2.25,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u5385\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining_room",position:[6.5,1.45],elevation:2.1,capabilities:["brightness","temp"]},{id:"master.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[10.3,4.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"study.ceiling",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"study",position:[9.6,1.5],elevation:2.65,capabilities:["brightness"]},{id:"second.ceiling",name:"\u6B21\u5367\u706F",kind:"light",subtype:"ceiling",roomId:"second_bedroom",position:[6.5,6.1],elevation:2.65,capabilities:["brightness"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[3.4,1.1],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_100m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 100.0 m\xB2 3-bedroom 2-living-area benchmark residence."],revision:1}};var Np={schemaVersion:"1.0",id:"apt_160m2",name:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u5E73\u5C42 \xB7 Irregular Luxury Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:34,elevation:46,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:3,interiorWallHeight:2.6,rooms:[{id:"entryway",name:"\u5165\u6237\u7384\u5173",type:"entryway",polygon:[[0,0],[3,0],[3,2.4],[0,2.4]],floorMaterial:"stone",wallMaterial:"warm_white"},{id:"open_kitchen",name:"\u5F00\u653E\u5F0F\u53A8\u623F",type:"open_kitchen",polygon:[[3,0],[7.4,0],[7.4,3.2],[3,3.2]],floorMaterial:"terrazzo",wallMaterial:"warm_white",openSides:[2]},{id:"laundry",name:"\u5BB6\u653F\u95F4",type:"laundry",polygon:[[7.4,0],[9.8,0],[9.8,3.2],[7.4,3.2]],floorMaterial:"tile",wallMaterial:"warm_white"},{id:"kids_room",name:"\u513F\u7AE5\u623F",type:"kids_room",polygon:[[9.8,0],[13.6,0],[13.6,4.2],[9.8,4.2]],floorMaterial:"pale_ash",wallMaterial:"warm_white"},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[13.6,0],[16,0],[16,4.2],[13.6,4.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile"},{id:"living_room",name:"L\u578B\u5BA2\u9910\u5385",type:"living_room",polygon:[[0,2.4],[3,2.4],[3,3.2],[9.8,3.2],[9.8,6.2],[7.4,6.2],[7.4,8.2],[0,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u5927\u5BA2\u5385"]},{id:"sunroom_study",name:"\u659C\u89D2\u9633\u5149\u4E66\u623F",type:"study",polygon:[[0,8.2],[3.8,8.2],[3.8,10.8],[1.4,10.8],[0,9.4]],floorMaterial:"oak",wallMaterial:"warm_white",notes:"Features a 45-degree non-orthogonal south-west chamfer window wall."},{id:"balcony",name:"\u89C2\u666F\u5927\u9633\u53F0",type:"balcony",polygon:[[3.8,8.2],[11.2,8.2],[11.2,10.2],[3.8,10.2]],floorMaterial:"decking",wallMaterial:"warm_white"},{id:"guest_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[7.4,6.2],[11.2,6.2],[11.2,8.2],[7.4,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white"},{id:"master_bedroom",name:"\u4E3B\u5367\u5957\u95F4",type:"master_bedroom",polygon:[[9.8,4.2],[16,4.2],[16,7.6],[11.2,7.6],[11.2,6.2],[9.8,6.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"cloakroom",name:"\u8863\u5E3D\u95F4",type:"cloakroom",polygon:[[11.2,7.6],[13.4,7.6],[13.4,10.2],[11.2,10.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[13.4,7.6],[16,7.6],[16,10.2],[13.4,10.2]],floorMaterial:"marble",wallMaterial:"ceramic_tile"}],walls:[{id:"wall_entry_screen",start:[2.2,2.4],end:[2.2,4.1],thickness:.12,height:2.4,kind:"partition",material:"oak_slat",notes:"Freestanding oak slat privacy partition between entryway and living zone."}],openings:[{id:"door_entry",kind:"door",subtype:"double",from:[.8,0],to:[2.2,0],height:2.25},{id:"open_entry",kind:"opening",subtype:"open_passage",from:[.4,2.4],to:[2,2.4],height:2.5},{id:"door_laundry",kind:"door",subtype:"sliding",from:[8.1,3.2],to:[9.1,3.2],height:2.15},{id:"door_kids",kind:"door",subtype:"single",from:[9.8,3.28],to:[9.8,4.12],height:2.15,swing:"inward_left"},{id:"door_gbath",kind:"door",subtype:"single",from:[13.6,2.9],to:[13.6,3.7],height:2.15,swing:"inward_right"},{id:"door_sunroom",kind:"door",subtype:"french",from:[1.1,8.2],to:[2.7,8.2],height:2.35},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[4.1,8.2],to:[7.1,8.2],sillHeight:0,height:2.5},{id:"door_guest_bed",kind:"door",subtype:"single",from:[8.2,6.2],to:[9.05,6.2],height:2.15,swing:"inward_left"},{id:"door_master",kind:"door",subtype:"single",from:[9.8,4.55],to:[9.8,5.45],height:2.2,swing:"inward_right"},{id:"open_cloak",kind:"opening",subtype:"open_passage",from:[11.8,7.6],to:[12.9,7.6],height:2.4},{id:"door_mbath",kind:"door",subtype:"sliding",from:[14.1,7.6],to:[15.1,7.6],height:2.2},{id:"win_kitchen",kind:"window",subtype:"standard",from:[4.2,0],to:[6.4,0],sillHeight:.95,height:1.35},{id:"win_kids",kind:"window",subtype:"bay",from:[10.8,0],to:[12.7,0],sillHeight:.5,height:1.8,bayDepth:.55},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,4],to:[0,7.2],sillHeight:.12,height:2.55},{id:"win_sunroom_angled",kind:"window",subtype:"floor_to_ceiling",from:[.2,9.6],to:[1.2,10.6],sillHeight:.2,height:2.4},{id:"win_master_east",kind:"window",subtype:"floor_to_ceiling",from:[16,4.6],to:[16,7],sillHeight:.15,height:2.5}],furniture:[{id:"entry_shoe",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.32,1.2],rotation:90,dimensions:{width:1.6,depth:.42,height:2.2}},{id:"k_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"open_kitchen",position:[5.2,.36],rotation:0,dimensions:{width:3.6,depth:.62,height:.88}},{id:"k_island",type:"kitchen_cabinet",subtype:"island",roomId:"open_kitchen",position:[5.2,2.25],rotation:0,dimensions:{width:2.4,depth:.85,height:.9}},{id:"k_fridge",type:"fridge",subtype:"double_door",roomId:"open_kitchen",position:[3.45,.45],rotation:0,dimensions:{width:.88,depth:.72,height:1.95}},{id:"k_dishwasher",type:"dishwasher",roomId:"open_kitchen",position:[6.95,1.4],rotation:-90},{id:"laundry_washer",type:"washing_machine",roomId:"laundry",position:[8.1,.42],rotation:0},{id:"laundry_dryer",type:"dryer",roomId:"laundry",position:[8.85,.42],rotation:0},{id:"laundry_vac",type:"robot_vacuum",roomId:"laundry",position:[9.45,2.75],rotation:-90},{id:"dining_table_main",type:"dining_set",subtype:"6_seat",roomId:"living_room",position:[7.2,4.6],rotation:0,dimensions:{width:2,depth:1.75,height:.82}},{id:"living_rug",type:"rug",roomId:"living_room",position:[3.5,5.75],rotation:0,dimensions:{width:3.4,depth:2.4,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[1.4,5.75],rotation:90,dimensions:{width:3,depth:1,height:.84}},{id:"living_armchair",type:"armchair",roomId:"living_room",position:[3.6,3.95],rotation:0},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[3.4,5.8],rotation:90,dimensions:{width:1.35,depth:.75,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[6.95,6.2],rotation:-90,dimensions:{width:2.4,depth:.45,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[7.24,6.2],elevation:1,rotation:-90,dimensions:{width:1.65,depth:.07,height:.94}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.7,3.85],rotation:0},{id:"sun_desk",type:"desk",roomId:"sunroom_study",position:[2.2,9.55],rotation:-45,dimensions:{width:1.5,depth:.7,height:.75}},{id:"sun_chair",type:"chair",roomId:"sunroom_study",position:[2.75,9.05],rotation:135},{id:"sun_shelf",type:"bookshelf",roomId:"sunroom_study",position:[3.48,9.45],rotation:-90,dimensions:{width:1.6,depth:.34,height:2}},{id:"kids_bed",type:"single_bed",roomId:"kids_room",position:[11.6,1.5],rotation:0,dimensions:{width:1.25,depth:2,height:.95}},{id:"kids_desk",type:"desk",roomId:"kids_room",position:[12.95,2.55],rotation:-90,dimensions:{width:1.2,depth:.6,height:.74}},{id:"kids_wardrobe",type:"wardrobe",roomId:"kids_room",position:[10.18,1.35],rotation:90,dimensions:{width:1.5,depth:.56,height:2.2}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[14.8,.36],rotation:0,dimensions:{width:1.1,depth:.48,height:.85}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[15.5,1.65],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[15.35,3.1],rotation:180,dimensions:{width:1,depth:1,height:2.05}},{id:"guest_bed",type:"single_bed",roomId:"guest_bedroom",position:[9.6,7.2],rotation:-90,dimensions:{width:1.35,depth:2,height:.96}},{id:"master_bed",type:"double_bed",subtype:"king",roomId:"master_bedroom",position:[13.5,5.55],rotation:0,dimensions:{width:2,depth:2.18,height:1.05}},{id:"master_ns_l",type:"nightstand",roomId:"master_bedroom",position:[12.15,4.72],rotation:0},{id:"master_ns_r",type:"nightstand",roomId:"master_bedroom",position:[14.85,4.72],rotation:0},{id:"master_dresser",type:"dresser",roomId:"master_bedroom",position:[10.45,5.1],rotation:90,dimensions:{width:1.3,depth:.45,height:.82}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[13.5,4.38],elevation:2.35,rotation:0},{id:"cloak_w1",type:"wardrobe",roomId:"cloakroom",position:[11.55,8.95],rotation:90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"cloak_w2",type:"wardrobe",roomId:"cloakroom",position:[13.05,8.95],rotation:-90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[13.78,8.95],rotation:90,dimensions:{width:1.5,depth:.5,height:.85}},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[15.35,8.95],rotation:-90,dimensions:{width:1.7,depth:.8,height:.58}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[14.7,9.78],rotation:180}],deviceAnchors:[{id:"living.main",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[3.5,5.75],elevation:2.35,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[7.2,4.6],elevation:2.2,capabilities:["brightness","temp"]},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"open_kitchen",position:[5.2,1.6],elevation:2.85,capabilities:["brightness"]},{id:"master.ceiling",name:"\u4E3B\u5367\u4E3B\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[13.5,5.6],elevation:2.85,capabilities:["brightness","temp"]},{id:"sunroom.pendant",name:"\u4E66\u623F\u540A\u706F",kind:"light",subtype:"pendant",roomId:"sunroom_study",position:[2.1,9.4],elevation:2.35,capabilities:["brightness","temp"]},{id:"kids.ceiling",name:"\u513F\u7AE5\u623F\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"kids_room",position:[11.7,1.9],elevation:2.85,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_160m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.97,uncertainItems:[{objectId:"wall_entry_screen",path:"$.floors[0].walls[0]",message:"\u7384\u5173\u9694\u65AD\u9AD8\u5EA6\u6309 2.4m \u4F30\u7B97\uFF0C\u53EF\u6309\u5B9E\u9645\u5B9A\u5236\u9AD8\u5EA6\u5FAE\u8C03\u3002",confidence:.85}],assumptions:["Fictional ~160 m\xB2 irregular multi-room residence with L-shaped living room, open kitchen, freestanding partition, and 45-degree chamfered sunroom."],revision:1}};var Dp={apt_50m2:{label:"\u793A\u4F8B\uFF1A50\u33A1 \u4E00\u5BA4\u4E00\u5385",plan:Lp},apt_100m2:{label:"\u793A\u4F8B\uFF1A100\u33A1 \u4E09\u5BA4\u4E24\u5385",plan:ho},apt_160m2:{label:"\u793A\u4F8B\uFF1A160\u33A1 \u4E0D\u89C4\u5219\u5927\u6237\u578B",plan:Np}},QM=`\u8BF7\u6839\u636E\u6211\u4E0A\u4F20\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\uFF0C\u4F7F\u7528 Home Assistant \u4E2D\u7684 House Control \u5DE5\u5177\uFF08house_control__*\uFF09\u5E2E\u6211\u5EFA\u7ACB 3D \u6237\u578B\u8349\u7A3F\uFF1A

1. \u5148\u8C03\u7528 house_control__get_guide \u83B7\u53D6\u5750\u6807\u89C4\u8303\u3001\u5BB6\u5177\u76EE\u5F55\u4EE5\u53CA\u6211 Home Assistant \u4E2D\u771F\u5B9E\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u5217\u8868\u3002
2. \u8BC6\u522B\u6237\u578B\u65B9\u5411\u4E0E\u6BD4\u4F8B\u5C3A\uFF08\u82E5\u65E0\u5C3A\u5BF8\u6807\u6CE8\uFF0C\u8BF7\u4FDD\u6301\u6B63\u786E\u6BD4\u4F8B\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\uFF0C\u4E0D\u8981\u628A\u4F30\u7B97\u5C3A\u5BF8\u6807\u4E3A\u5B9E\u6D4B\u503C\uFF09\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u591A\u8FB9\u5F62\uFF08\u76F8\u90BB\u623F\u95F4\u5171\u4EAB\u7CBE\u786E\u8FB9\u754C\u5750\u6807\uFF09\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\uFF08\u666E\u901A\u95E8/\u63A8\u62C9\u95E8/\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8/\u666E\u901A\u7A97/\u843D\u5730\u7A97/\u98D8\u7A97\uFF09\u548C\u4E3B\u8981\u7B80\u7EA6\u5BB6\u5177\uFF08\u4E0D\u8981\u6DFB\u52A0\u4E0D\u5B58\u5728\u7684\u623F\u95F4\u6216\u6742\u7269\uFF09\u3002
4. \u8C03\u7528 house_control__validate_plan\uFF08\u5FC5\u8981\u65F6\u8C03\u7528 house_control__repair_plan\uFF09\u4FEE\u590D\u6240\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5411\u6211\u6C47\u62A5\u623F\u95F4\u9762\u79EF\u4E0E\u5F85\u786E\u8BA4\u9879\uFF1B\u6211\u4F1A\u5728 Home Assistant \u5DE6\u4FA7\u8FB9\u680F\u7684 House Control \u5DE5\u4F5C\u5BA4\u91CC\u5B9E\u65F6\u67E5\u770B 3D \u6548\u679C\uFF0C\u5F85\u6211\u786E\u8BA4\u540E\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u6B63\u5F0F\u53D1\u5E03\u3002`,eS=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control sidebar Studio and confirm before you call house_control__publish_plan(confirm=true).`,tS=`
:host {
  display: block;
  height: 100%;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.panel-root {
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
}
.app {
  width: 100%;
  height: 100%;
  grid-template-columns: minmax(0, 1fr) clamp(312px, 26vw, 356px);
}
.sidebar {
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 14px;
}
.sidebar select.ctrl, .sidebar input.ctrl { width: 100%; }
.topbar select.ctrl { max-width: 190px; }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: var(--surface);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--border);
}
.tabs button {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 6px 3px;
  font-size: 11.5px;
  border-radius: 8px;
}
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 64px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
.bind-row { display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); }
.bind-row b { font-size: 12.5px; color: var(--text); }
.bind-row small { font-size: 11px; color: var(--muted); }
.rev-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); font-size: 12px; }
.draft-banner { background: rgba(168, 111, 60, 0.12); border: 1px solid rgba(168, 111, 60, 0.34); color: var(--text); border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; word-break: break-word; }
.menu-btn { display: none; }
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(16, 17, 20, 0.46);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: 16px;
}
.modal-card {
  width: min(580px, 100%);
  max-height: min(86dvh, 720px);
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 18px 12px;
  border-bottom: 1px solid var(--border);
}
.modal-head h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
  color: var(--text);
}
.modal-body {
  padding: 14px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 12px 18px 15px;
  border-top: 1px solid var(--border);
}
.guide-steps {
  margin: 0;
  padding: 10px 12px 10px 26px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--border);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text);
}
.guide-steps li + li { margin-top: 4px; }
.prompt-area {
  width: 100%;
  min-height: 210px;
  resize: vertical;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
.prompt-area:focus {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
.radio-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.radio-card {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  cursor: pointer;
  font-size: 12.5px;
}
.radio-card input { margin-top: 2px; accent-color: var(--accent); }
.radio-card small { display: block; color: var(--muted); font-size: 11px; margin-top: 2px; }
.btn.subtle {
  border: 1px solid var(--border);
  background: var(--panel);
  padding: 6px 12px;
}
.modal-foot .btn { padding: 7px 14px; font-size: 13px; }
@media (max-width: 900px) {
  .app { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .radio-cards { grid-template-columns: 1fr; }
}
`;function gt(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Fp(n,e){let t=new Blob([e],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}var zh=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._areaBindings={},this._suggestions=null,this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._toastTimer=null,this._initialized=!1}set hass(e){let t=!this._hass;this._hass=e,t&&this.isConnected&&this._boot()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._unsubEvent&&(this._unsubEvent(),this._unsubEvent=null),this._saveTimer&&clearTimeout(this._saveTimer),this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(e,t){return this._zh()?e:t}_toast(e){let t=this.shadowRoot.getElementById("toast");t&&(t.textContent=e,t.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{t.hidden=!0},2600))}async _boot(){this._initialized=!0;let e=this.shadowRoot;e.innerHTML=`<style>${Kh}
${tS}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="app">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu">\u2630</button>
              <div class="brand">House Control <small>Studio</small></div>
              <select class="ctrl" id="planSelect" aria-label="Plan"></select>
              <button class="btn" id="newPlanBtn" type="button">+ ${this._tr("\u65B0\u5EFA","New")}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button">${this._tr("3D \u659C\u4FEF\u89C6","3D")}</button>
              <button class="btn" id="viewTopBtn" type="button">${this._tr("\u4FEF\u89C6\u56FE","Top")}</button>
              <button class="btn" id="resetCamBtn" type="button">${this._tr("\u91CD\u7F6E","Reset")}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" data-theme-btn="natural" type="button">${this._tr("\u81EA\u7136","Natural")}</button>
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr("\u7EAF\u767D","White")}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr("\u591C\u95F4","Night")}</button>
              <button class="btn" id="lowQBtn" type="button">${this._tr("\u7701\u7535","Low-Q")}</button>
              <button class="btn primary" id="copyPromptBtn" type="button">${this._tr("\u590D\u5236 AI \u63D0\u793A\u8BCD","Copy AI Prompt")}</button>
              <span class="live-pill"><span class="live-dot"></span>${this._tr("\u5B9E\u65F6\u540C\u6B65","Live")}</span>
            </div>
          </div>

          <div class="underlay-layer" id="underlayLayer" hidden>
            <img id="underlayImg" alt="Floor plan underlay">
          </div>
          <canvas id="stage" aria-label="3D floor plan"></canvas>
          <div class="fallback" id="webglFallback" hidden>
            <div>
              <h2>${this._tr("WebGL 2 \u4E0D\u53EF\u7528","WebGL 2 Unavailable")}</h2>
              <p>${this._tr("\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668 WebGL 2 \u786C\u4EF6\u52A0\u901F\u3002\u53F3\u4FA7\u6821\u9A8C\u3001\u7ED1\u5B9A\u4E0E\u5BFC\u5165\u5BFC\u51FA\u4ECD\u53EF\u4F7F\u7528\u3002","Check WebGL 2 support. Right-side controls remain active.")}</p>
            </div>
          </div>
          <div class="toast" id="toast" hidden></div>

          <div class="room-bar">
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button">${this._tr("\u6821\u6B63","Edit")}</button>
            <button class="btn" data-tab="bindings" type="button">${this._tr("\u8BBE\u5907\u7ED1\u5B9A","Bindings")}</button>
            <button class="btn" data-tab="revisions" type="button">${this._tr("\u7248\u672C","History")}</button>
            <button class="btn" data-tab="tools" type="button">${this._tr("\u5E95\u56FE/\u5BFC\u5165","Tools")}</button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`,this._controller=new Nl(structuredClone(ho),{onChange:({reason:i,plan:r,selected:s})=>{this._scene&&(i==="mutate"||i==="undo"||i==="redo"||i==="load")&&this._scene.setPlan(r,{keepCamera:i!=="load"}),this._scene&&this._scene.setSelected(s),(i==="mutate"||i==="undo"||i==="redo")&&this._scheduleAutoSaveDraft(),this._renderSidebar(),this._renderRoomChips()}});let t=e.getElementById("stage");try{this._scene=Cp(t,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:!0,onPick:i=>{i?.kind==="room"||i?.kind==="furniture"?this._controller.select({kind:i.kind,id:i.id}):this._controller.select(null)},onMoveFurniture:({id:i,position:r})=>{this._controller.moveFurniture(i,r)}})}catch(i){console.warn("House Control Studio WebGL unavailable:",i),e.getElementById("webglFallback").hidden=!1}this._wireTopbar(),await this._refreshPlanList(!0),await this._subscribeEvents()}_wireTopbar(){let e=this.shadowRoot;e.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},e.getElementById("planSelect").onchange=async t=>{let i=t.target.value;if(i.startsWith("template:")){let r=i.slice(9),s=Dp[r];s&&(this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._controller.setPlan(structuredClone(s.plan)));return}await this._loadHAPlan(i)},e.getElementById("newPlanBtn").onclick=()=>this._openNewPlanModal(),e.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),e.getElementById("viewTopBtn").onclick=()=>this._setView("top"),e.getElementById("resetCamBtn").onclick=()=>this._scene?.resetView(),e.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),e.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},e.querySelectorAll("[data-theme-btn]").forEach(t=>{t.onclick=()=>this._setTheme(t.dataset.themeBtn)}),e.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),e.querySelectorAll("[data-tab]").forEach(t=>{t.onclick=()=>{this._tab=t.dataset.tab,e.querySelectorAll("[data-tab]").forEach(i=>i.classList.toggle("active",i.dataset.tab===this._tab)),this._renderSidebar()}})}_closeModal(){let e=this.shadowRoot.getElementById("modalBackdrop");e&&(e.hidden=!0,e.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(e){let t=this.shadowRoot.getElementById("modalBackdrop");if(!t)return null;t.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${e}</div>`,t.hidden=!1,t.onclick=r=>{r.target===t&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=r=>{r.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler);let i=t.querySelector("[data-modal-close]");return i&&(i.onclick=()=>this._closeModal()),t}async _copyText(e,t=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let i=t||document.createElement("textarea");t||(i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(i)),i.focus(),i.select(),i.setSelectionRange(0,i.value.length);let r=document.execCommand("copy");return t||i.remove(),!!r}catch{return!1}}_buildAiPrompt(){let e=this._zh()?QM:eS;if(!this._activePlanId)return e;let t=this._zh()?`

\u76EE\u6807\u6237\u578B ID\uFF1A${this._activePlanId}\uFF08\u8BF7\u76F4\u63A5\u66F4\u65B0\u6216\u5199\u5165\u6B64\u8349\u7A3F\uFF0C\u65E0\u9700\u65B0\u5EFA\u5176\u4ED6 ID\uFF09\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return e+t}async _openAiPromptModal(){let e=this._buildAiPrompt(),t=await this._copyText(e),i=t?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,r=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("AI \u6237\u578B\u5EFA\u6A21\u63D0\u793A\u8BCD","AI Floor Plan Modeling Prompt")}</h2>
        <div class="row">${i}<button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr("\u5728 HA\u300C\u8BBE\u7F6E \u2192 \u8BBE\u5907\u4E0E\u670D\u52A1\u300D\u542F\u7528\u5B98\u65B9 <b>Model Context Protocol Server</b>\uFF0C\u5E76\u52FE\u9009 <b>House Control 3D Floor Plan</b>\u3002","Enable HA built-in <b>Model Context Protocol Server</b> and allow <b>House Control 3D Floor Plan</b>.")}</li>
          <li>${this._tr("\u628A\u4E0B\u65B9\u63D0\u793A\u8BCD\u548C\u4F60\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\u4E00\u8D77\u53D1\u7ED9\u5DF2\u8FDE\u63A5 HA MCP \u7684\u89C6\u89C9 AI\uFF08\u5982 Claude / Cursor / Codex\uFF09\u3002","Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.")}</li>
          <li>${this._tr("\u4FDD\u6301\u5F53\u524D\u5DE5\u4F5C\u53F0\u6253\u5F00\u5373\u53EF\u5B9E\u65F6\u770B\u5230 3D \u6210\u578B\uFF1B\u6838\u5BF9\u65E0\u8BEF\u540E\u5728\u300C\u6821\u6B63\u300D\u70B9\u300C\u786E\u8BA4\u53D1\u5E03\u300D\uFF0C\u518D\u5230\u300C\u8BBE\u5907\u7ED1\u5B9A\u300D\u4E00\u952E\u7ED1\u706F\u3002","Keep this Studio open for live 3D sync; then Publish under Edit and bind lights under Bindings.")}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${gt(e)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")}</button>
      </div>
    `);if(!r)return;let s=r.querySelector("#aiPromptArea"),o=r.querySelector("#modalCopyBtn");t&&this._toast(this._tr("\u5DF2\u590D\u5236 AI \u5EFA\u6A21\u63D0\u793A\u8BCD\uFF01\u53BB\u53D1\u7ED9\u8FDE\u63A5 HA MCP \u7684 AI \u5427","Copied AI modeling prompt!")),o.onclick=async()=>{await this._copyText(s.value,s)?(o.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{o.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")},1800)):(s.focus(),s.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_openNewPlanModal(){let e=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("\u65B0\u5EFA 3D \u6237\u578B","Create New Floor Plan")}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="field"><label>${this._tr("\u6237\u578B\u540D\u79F0","Name")}</label><input class="ctrl" id="newPlanName" type="text" placeholder="${this._tr("\u4F8B\u5982\uFF1A\u6211\u7684\u5BB6 / \u676D\u5DDE\u6E7E","e.g. My Home")}" value="${this._tr("\u6211\u7684\u4F4F\u5B85","My Home")}"></div>
        <div class="field"><label>${this._tr("\u6237\u578B ID","Plan ID")}</label><input class="ctrl" id="newPlanId" type="text" placeholder="my_home" value="my_home"></div>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u521D\u59CB\u5185\u5BB9","Starting Content")}</div>
        <div class="radio-cards">
          <label class="radio-card">
            <input type="radio" name="planSeed" value="blank" checked>
            <div><b>${this._tr("\u7A7A\u767D\u8349\u7A3F\uFF08\u63A8\u8350\uFF09","Blank Draft (Recommended)")}</b><small>${this._tr("\u7B49\u5F85 AI \u6839\u636E\u4F60\u7684\u6237\u578B\u56FE\u76F4\u63A5\u5EFA\u6A21\uFF0C\u4E0D\u6DF7\u5165\u793A\u4F8B\u5BB6\u5177","Ready for AI modeling without sample rooms")}</small></div>
          </label>
          <label class="radio-card">
            <input type="radio" name="planSeed" value="sample">
            <div><b>${this._tr("100\u33A1 \u793A\u4F8B\u6A21\u677F","100\u33A1 Sample")}</b><small>${this._tr("\u5148\u4F53\u9A8C 3D \u7F16\u8F91\u3001\u4E3B\u9898\u5207\u6362\u4E0E\u706F\u5149\u7ED1\u5B9A\u6548\u679C","Explore 3D editing and light bindings")}</small></div>
          </label>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr("\u521B\u5EFA\u8349\u7A3F","Create Draft")}</button>
      </div>
    `);if(!e)return;let t=e.querySelector("#newPlanName"),i=e.querySelector("#newPlanId"),r=e.querySelector("#confirmNewPlanBtn");i.focus(),i.select(),r.onclick=async()=>{let s=i.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),o=t.value.trim()||s;if(!s){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}let a=e.querySelector('input[name="planSeed"]:checked')?.value||"blank";r.disabled=!0;try{a==="sample"?await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:s,plan:{...structuredClone(ho),id:s,name:o}}):await this._hass.callWS({type:"house_control/plans/create",plan_id:s,name:o,theme:this._theme}),this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${s}`,`Created draft ${s}`)),await this._refreshPlanList(!1),await this._loadHAPlan(s)}catch(l){r.disabled=!1,this._toast(l.message||"Create failed")}}}_openConfirmModal({title:e,message:t,confirmLabel:i,danger:r=!1,onConfirm:s}){let o=this._openModal(`
      <div class="modal-head">
        <h2>${gt(e)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${gt(t)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${r?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${gt(i)}</button>
      </div>
    `);o&&(o.querySelector("#modalConfirmOk").onclick=async()=>{this._closeModal(),await s()})}_setTheme(e){es.includes(e)&&(this._theme=e,this.shadowRoot.getElementById("panelRoot").dataset.theme=e,this._scene?.setTheme(e),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(t=>t.classList.toggle("active",t.dataset.themeBtn===e)))}_setView(e){this._viewMode=e,this._scene?.setViewMode(e),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",e==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",e==="top")}async _subscribeEvents(){if(this._hass?.connection?.subscribeEvents)try{this._unsubEvent=await this._hass.connection.subscribeEvents(async e=>{let t=e?.data?.plan_id,i=e?.data?.action;await this._refreshPlanList(!1),t&&(!this._activePlanId||this._activePlanId===t)&&(await this._loadHAPlan(t,{keepCamera:this._activePlanId===t}),this._toast(this._tr(`\u5B9E\u65F6\u540C\u6B65\uFF1A${t}\uFF08${i}\uFF09`,`Live update: ${t} (${i})`)))},"house_control_plan_updated")}catch{}}async _refreshPlanList(e=!1){try{let[i,r]=await Promise.all([this._hass.callWS({type:"house_control/plans/list"}),this._hass.callWS({type:"house_control/ha_context"})]);this._plans=i?.plans||[],this._haContext=r||{floors:[],areas:[],entities:[]}}catch{this._plans=[]}let t=this.shadowRoot.getElementById("planSelect");t.replaceChildren();for(let i of this._plans){let r=i.hasDraft?i.hasPublished?" [\u8349\u7A3F]":" [\u65B0\u8349\u7A3F]":"";t.add(new Option(`${i.name} (${i.id})${r}`,i.id))}for(let[i,r]of Object.entries(Dp))t.add(new Option(r.label,`template:${i}`));e&&this._plans.length>0?await this._loadHAPlan(this._plans[0].id):this._activePlanId&&this._plans.some(i=>i.id===this._activePlanId)?t.value=this._activePlanId:e&&(t.value="template:apt_100m2",this._controller.setPlan(structuredClone(ho))),this._renderSidebar(),this._renderRoomChips()}async _loadHAPlan(e,{keepCamera:t=!1}={}){try{let i=await this._hass.callWS({type:"house_control/plans/get",plan_id:e,target:"auto"});this._activePlanId=e,this._planSource=i.source,this._hasDraft=!!i.hasDraft,this._hasPublished=!!i.hasPublished,this._bindings=i.bindings||{},this._areaBindings=i.areaBindings||{},this._suggestions=null,this.shadowRoot.getElementById("planSelect").value=e,this._controller.setPlan(i.plan,{resetHistory:!t}),t&&this._scene&&this._scene.setPlan(i.plan,{keepCamera:!0});let r=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:e});this._revisions=r?.revisions||[],this._renderSidebar(),this._renderRoomChips()}catch(i){this._toast(i.message||`Failed to load ${e}`)}}_scheduleAutoSaveDraft(){this._activePlanId&&(this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(async()=>{try{await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:this._activePlanId,plan:this._controller.plan}),this._hasDraft=!0,this._planSource="draft",this._toast(this._tr("\u4FEE\u6539\u5DF2\u81EA\u52A8\u4FDD\u5B58\u81F3\u8349\u7A3F","Saved changes to draft"))}catch(e){this._toast(e.message||"Save failed")}},650))}_renderRoomChips(){let e=this.shadowRoot.getElementById("roomChips");if(!e||!this._controller)return;e.replaceChildren();let t=document.createElement("button");t.className="btn",t.textContent=this._tr("\u5168\u90E8","All"),t.onclick=()=>{this._scene?.focusRoom(null),this._controller.select(null)},e.append(t);let i=this._controller.plan.floors?.[0];for(let r of i?.rooms||[]){let s=document.createElement("button");s.className="btn"+(this._controller.selected?.kind==="room"&&this._controller.selected.id===r.id?" active":""),s.textContent=r.name,s.onclick=()=>{this._scene?.focusRoom(r.id),this._controller.select({kind:"room",id:r.id})},e.append(s)}}_renderSidebar(){let e=this.shadowRoot.getElementById("tabBody");!e||!this._controller||(this._tab==="edit"?this._renderEditTab(e):this._tab==="bindings"?this._renderBindingsTab(e):this._tab==="revisions"?this._renderRevisionsTab(e):this._renderToolsTab(e))}_renderEditTab(e){let t=this._controller.validation,i=t.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},r=this._controller.findSelectedObject(),s=this._controller.plan.metadata?.uncertainItems||[],o=this._activePlanId?this._hasDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u5F53\u524D\u6B63\u5728\u9884\u89C8\u8349\u7A3F \xB7 \u786E\u8BA4\u65E0\u8BEF\u540E\u53D1\u5E03\u5230\u4EEA\u8868\u76D8","Viewing Draft \xB7 Confirm to publish live")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u786E\u8BA4\u53D1\u5E03","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03\u7248\u672C Published","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${gt(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u5F53\u524D\u4E3A\u5185\u7F6E\u793A\u4F8B\u3002\u70B9\u51FB\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u6216\u76F4\u63A5\u8BA9\u8FDE\u63A5 HA MCP \u7684 AI \u6839\u636E\u6237\u578B\u56FE\u751F\u6210\u4F60\u7684\u4F4F\u5B85\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,a="";if(!r)a=`
        <h3>${this._tr("\u8F7B\u91CF\u6821\u6B63","Lightweight Correction")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u51FB 3D \u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(tr).map(h=>`<option value="${h.id}">${h.zh} (${h.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(r.kind==="room"){let h=r.object;a=`
        <h3>${this._tr("\u623F\u95F4","Room")} \xB7 ${gt(h.id)}</h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${gt(h.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(tr).map(f=>`<option value="${f.id}" ${f.id===h.floorMaterial?"selected":""}>${f.zh} (${f.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(r.kind==="furniture"){let h=r.object,f=h.dimensions||{width:1,depth:1,height:.8};a=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} \xB7 ${gt(h.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${h.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${h.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${f.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${f.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${f.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C","Rot")}</label><input class="ctrl" id="frot" type="number" step="15" value="${h.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let l=t.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${t.errorCount} Errors</span>`,c=[...t.issues.map(h=>`<div class="issue ${h.severity}"><b>${gt(h.code)}</b>: ${gt(h.message)}<small>${gt(h.suggestion||"")}</small></div>`),...s.map(h=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${gt(h.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF\u3002","No validation issues.")}</div>`;e.innerHTML=`
      ${o}
      <section class="card">
        <h3>${this._tr("\u6A21\u578B\u6982\u89C8","Summary")}</h3>
        <div class="stats">
          <div class="stat"><b>${i.totalAreaM2}\u33A1</b><span>${this._tr("\u603B\u9762\u79EF","Area")}</span></div>
          <div class="stat"><b>${i.rooms}</b><span>${this._tr("\u623F\u95F4","Rooms")}</span></div>
          <div class="stat"><b>${i.furniture}</b><span>${this._tr("\u5BB6\u5177","Items")}</span></div>
        </div>
        <div class="row">
          <button class="btn" id="undoBtn" ${this._controller.canUndo?"":"disabled"}>${this._tr("\u64A4\u9500","Undo")}</button>
          <button class="btn" id="redoBtn" ${this._controller.canRedo?"":"disabled"}>${this._tr("\u91CD\u505A","Redo")}</button>
        </div>
      </section>
      <section class="card">${a}</section>
      <section class="card"><h3>${this._tr("\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4","Validation")} ${l}</h3><div class="issue-list">${c}</div></section>
    `,e.querySelector("#undoBtn").onclick=()=>this._controller.undo(),e.querySelector("#redoBtn").onclick=()=>this._controller.redo(),e.querySelector("#publishBtn")&&(e.querySelector("#publishBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u786E\u8BA4\u53D1\u5E03\u6B63\u5F0F\u6237\u578B","Publish Floor Plan"),message:this._tr(`\u786E\u8BA4\u5C06\u8349\u7A3F\u300C${this._activePlanId}\u300D\u53D1\u5E03\u4E3A\u6B63\u5F0F\u6237\u578B\uFF1F\u53D1\u5E03\u540E\u6240\u6709\u5F15\u7528\u8BE5\u6237\u578B\u7684\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65\u66F4\u65B0\u3002`,`Publish draft "${this._activePlanId}" live? All dashboard cards using this plan will auto-refresh.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish Live"),onConfirm:async()=>{try{await this._hass.callWS({type:"house_control/plans/publish",plan_id:this._activePlanId,confirm:!0}),this._toast(this._tr("\u5DF2\u6B63\u5F0F\u53D1\u5E03\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5DF2\u540C\u6B65\u66F4\u65B0","Published live!")),await this._refreshPlanList(!1),await this._loadHAPlan(this._activePlanId,{keepCamera:!0})}catch(h){this._toast(h.message||"Publish failed")}}})}),e.querySelector("#repairBtn")&&(e.querySelector("#repairBtn").onclick=()=>{let h=this._controller.repair();this._toast(this._tr(`\u81EA\u52A8\u4FEE\u590D\u5B8C\u6210\uFF08${h.repairCount} \u9879\uFF09`,`Repaired ${h.repairCount} item(s)`))}),e.querySelector("#discardBtn")&&(e.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u786E\u8BA4\u653E\u5F03\u300C${this._activePlanId}\u300D\u5F53\u524D\u7684\u672A\u53D1\u5E03\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u6B63\u5F0F\u7248\u672C\u4E0D\u4F1A\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._hass.callWS({type:"house_control/plans/discard_draft",plan_id:this._activePlanId}),this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded")),await this._refreshPlanList(!0)}})}),e.querySelector("#applyAllFloorBtn")&&(e.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(e.querySelector("#allFloorMat").value),e.querySelector("#applyScaleBtn").onclick=()=>{let h=parseFloat(e.querySelector("#scaleFactorIn").value);Number.isFinite(h)&&h>0&&h!==1&&this._controller.calibrateScale({factor:h})}),e.querySelector("#saveRoomBtn")&&(e.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:r.object.id,name:e.querySelector("#roomNameIn").value.trim()||r.object.name,floorMaterial:e.querySelector("#roomMatIn").value})},e.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),e.querySelector("#applyFurnBtn")&&(e.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:-90}),e.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:90}),e.querySelector("#applyFurnBtn").onclick=()=>{this._controller.dispatch([{op:"move_furniture",furnitureId:r.object.id,position:[parseFloat(e.querySelector("#fx").value),parseFloat(e.querySelector("#fz").value)]},{op:"resize_furniture",furnitureId:r.object.id,dimensions:{width:parseFloat(e.querySelector("#fw").value),depth:parseFloat(e.querySelector("#fd").value),height:parseFloat(e.querySelector("#fh").value)}},{op:"rotate_furniture",furnitureId:r.object.id,rotation:parseFloat(e.querySelector("#frot").value)}])},e.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(e){if(!this._activePlanId){e.innerHTML=`<section class="card"><h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","HA Bindings")}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr("\u8BF7\u5148\u9009\u62E9\u6216\u521B\u5EFA\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684 HA \u6237\u578B\u540E\u518D\u7ED1\u5B9A Home Assistant \u533A\u57DF\u4E0E\u706F\u5177\u3002","Select or create a saved HA plan first.")}</p></section>`;return}let t=(this._haContext.entities||[]).filter(l=>l.domain==="light"||l.domain==="switch"),i=this._haContext.areas||[],r=(this._controller.plan.floors||[]).flatMap(l=>l.rooms||[]),s=(this._controller.plan.floors||[]).flatMap(l=>(l.deviceAnchors||[]).filter(c=>c.kind==="light")),o=r.map(l=>{let c=this._areaBindings[l.id]||this._suggestions?.roomMatches?.find(h=>h.roomId===l.id)?.suggestedHaAreaId||"";return`<div class="bind-row">
        <b>${gt(l.name)} <small>(${gt(l.id)})</small></b>
        <select class="ctrl" data-area-room="${gt(l.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u533A\u57DF","Unassigned")} \u2014</option>
          ${i.map(h=>`<option value="${gt(h.area_id)}" ${h.area_id===c?"selected":""}>${gt(h.name)} (${gt(h.area_id)})</option>`).join("")}
        </select>
      </div>`}).join(""),a=s.map(l=>{let c=this._bindings[l.id]||this._suggestions?.entitySuggestions?.find(h=>h.anchorId===l.id)?.entityId||"";return`<div class="bind-row">
        <b>${gt(l.name||l.id)} <small>(${gt(l.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${gt(l.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u706F\u5177\uFF08\u6F14\u793A\uFF09","Unbound")} \u2014</option>
          ${t.map(h=>`<option value="${gt(h.entity_id)}" ${h.entity_id===c?"selected":""}>${gt(h.name)} (${gt(h.entity_id)})</option>`).join("")}
        </select>
      </div>`}).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6B64\u6237\u578B\u6682\u65E0\u706F\u5177\u951A\u70B9\uFF08\u53EF\u5728 AI \u5BF9\u8BDD\u4E2D\u8BA9 AI \u6DFB\u52A0\u5404\u623F\u95F4\u706F\u5149\u951A\u70B9\uFF09\u3002","No light anchors yet.")}</div>`;e.innerHTML=`
      <section class="card">
        <h3>${this._tr("\u667A\u80FD\u5339\u914D\u5EFA\u8BAE","Auto-Match HA Registry")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u7ED1\u5B9A\u5173\u7CFB\u72EC\u7ACB\u4FDD\u5B58\uFF0CAI \u4E0D\u4F1A\u81EA\u52A8\u83B7\u53D6\u8BBE\u5907\u63A7\u5236\u6743\uFF0C\u9700\u4F60\u786E\u8BA4\u5E76\u4FDD\u5B58\u540E\u624D\u751F\u6548\u3002","Bindings are stored separately and only activate after you confirm and save.")}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr("\u81EA\u52A8\u5339\u914D HA \u533A\u57DF/\u706F\u5177","Suggest Matches")}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr("\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A","Confirm & Save")}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr("\u706F\u5177\u5B9E\u4F53\u7ED1\u5B9A","Light Entity Bindings")}</h3>${a}</section>
      <section class="card"><h3>${this._tr("\u623F\u95F4 \u2194 HA \u533A\u57DF\u6620\u5C04","Room \u2194 HA Area")}</h3>${o}</section>
    `,e.querySelector("#suggestBtn").onclick=async()=>{try{this._suggestions=await this._hass.callWS({type:"house_control/bindings/suggest",plan_id:this._activePlanId}),this._toast(this._tr("\u5DF2\u751F\u6210\u4E2D\u82F1\u6587\u5339\u914D\u5EFA\u8BAE\uFF0C\u8BF7\u6838\u5BF9\u540E\u70B9\u300C\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A\u300D","Suggestions generated! Review and click Confirm & Save.")),this._renderBindingsTab(e)}catch(l){this._toast(l.message||"Suggest failed")}},e.querySelector("#saveBindBtn").onclick=async()=>{let l={},c={};e.querySelectorAll("[data-area-room]").forEach(h=>{h.value&&(l[h.dataset.areaRoom]=h.value)}),e.querySelectorAll("[data-entity-anchor]").forEach(h=>{h.value&&(c[h.dataset.entityAnchor]=h.value)});try{await this._hass.callWS({type:"house_control/bindings/save",plan_id:this._activePlanId,area_bindings:l,entity_bindings:c}),this._areaBindings=l,this._bindings=c,this._toast(this._tr("\u7ED1\u5B9A\u5DF2\u4FDD\u5B58\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65","Bindings saved!"))}catch(h){this._toast(h.message||"Save bindings failed")}}}_renderRevisionsTab(e){if(!this._activePlanId){e.innerHTML=`<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let t=this._revisions.map(i=>`
      <div class="rev-row">
        <div><b>${gt(i.revisionId)}</b> \xB7 r${i.planRevision}<div style="font-size:11px;color:var(--muted)">${gt(i.reason)} \xB7 ${gt((i.createdAt||"").slice(0,19).replace("T"," "))}</div></div>
        <button class="btn" data-restore="${gt(i.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6682\u65E0\u5386\u53F2\u5FEB\u7167\u3002","No revisions yet.")}</div>`;e.innerHTML=`<section class="card"><h3>${this._tr("\u7248\u672C\u5386\u53F2\u4E0E\u56DE\u6EDA","Revision History")}</h3>${t}</section>`,e.querySelectorAll("[data-restore]").forEach(i=>{i.onclick=async()=>{let r=i.dataset.restore;await this._hass.callWS({type:"house_control/plans/restore",plan_id:this._activePlanId,revision_id:r}),this._toast(this._tr(`\u5DF2\u5C06 ${r} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${r} to draft`)),await this._loadHAPlan(this._activePlanId,{keepCamera:!0})}})}_renderToolsTab(e){e.innerHTML=`
      <section class="card">
        <h3>${this._tr("\u539F\u6237\u578B\u56FE\u53E0\u5C42\u6838\u5BF9\uFF08\u4EC5\u672C\u5730\uFF09","Local Floor Plan Underlay")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u5728\u4FEF\u89C6\u56FE\u4E0B\u53E0\u52A0\u4F60\u7684\u539F\u6237\u578B\u56FE\u7247\u6838\u5BF9\u5C3A\u5BF8\u4E0E\u5899\u4F53\u3002\u56FE\u7247\u4EC5\u4FDD\u7559\u5728\u6D4F\u89C8\u5668\u5185\u5B58\uFF0C\u7EDD\u4E0D\u4E0A\u4F20\u670D\u52A1\u5668\u3002","Overlay your original floor plan image in Top View to verify accuracy. Stays 100% local in browser memory.")}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr("\u9009\u62E9\u6237\u578B\u56FE\u7247","Pick Image")}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl?"":"disabled"}>${this._tr("\u6E05\u9664\u5E95\u56FE","Clear")}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr("\u900F\u660E\u5EA6","Opacity")}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr("\u7F29\u653E","Scale")}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr("JSON / YAML \u5BFC\u5165\u4E0E\u5BFC\u51FA","Import / Export")}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import")}</button>
          <button class="btn" id="exportJsonBtn">${this._tr("\u5BFC\u51FA JSON","Export JSON")}</button>
          <button class="btn" id="exportYamlBtn">${this._tr("\u5BFC\u51FA YAML","Export YAML")}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;let t=()=>{let s=this.shadowRoot.getElementById("underlayLayer"),o=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){s.hidden=!0;return}s.hidden=!1,o.src=this._underlayUrl,o.style.opacity=String(this._underlayOpacity),o.style.transform=`scale(${this._underlayScale})`},i=e.querySelector("#underlayInput");e.querySelector("#pickUnderlayBtn").onclick=()=>i.click(),i.onchange=()=>{let s=i.files?.[0];s&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(s),this._setView("top"),t(),this._renderToolsTab(e))},e.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,t(),this._renderToolsTab(e)},e.querySelector("#underlayOp").oninput=s=>{this._underlayOpacity=parseFloat(s.target.value),t()},e.querySelector("#underlaySc").oninput=s=>{this._underlayScale=parseFloat(s.target.value),t()};let r=e.querySelector("#planFileInput");e.querySelector("#importBtn").onclick=()=>r.click(),r.onchange=async()=>{let s=r.files?.[0];if(s){try{let{plan:o}=xu(await s.text()),a=this._activePlanId||o.id||"imported_home";await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:a,plan:{...o,id:a}}),this._toast(this._tr(`\u5DF2\u5B89\u5168\u5BFC\u5165\u5230\u8349\u7A3F ${a}`,`Imported draft ${a}`)),await this._refreshPlanList(!1),await this._loadHAPlan(a)}catch(o){this._toast(o.message||"Import failed")}r.value=""}},e.querySelector("#exportJsonBtn").onclick=()=>Fp(`${this._controller.plan.id}.json`,fd(this._controller.plan)),e.querySelector("#exportYamlBtn").onclick=()=>Fp(`${this._controller.plan.id}.yaml`,_u(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",zh);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
