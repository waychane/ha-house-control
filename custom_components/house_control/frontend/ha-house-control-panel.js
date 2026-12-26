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
function hd(n,e,t){return Math.max(0,e)+(n>0&&Math.abs(t-n)<=2?n:0)}function dd(n,e,t){let i=window.visualViewport,r=e.querySelector("#haMenuBtn"),s=e.querySelector(".rail-probe"),o,a,c,l=()=>{o=0;let m=n.getBoundingClientRect(),y=document.documentElement.clientWidth;if(!y||!m.width||i&&Math.abs(i.scale-1)>.01)return;let p=window.screen.width-y,g=s.offsetHeight,v=s.offsetWidth;e.classList.toggle("has-rail",!!(g||v)),e.style.setProperty("--hc-left",hd(g,m.left,p)+"px"),e.style.setProperty("--hc-right",hd(v,y-m.right,p)+"px");let b=i?.height||window.innerHeight;b>m.top&&n.style.setProperty("--hc-height",b-Math.max(0,m.top)+"px"),r.hidden=!n.narrow&&m.left>=44&&Math.abs(m.left-g)>2},h=()=>{o||(o=requestAnimationFrame(l))},d=()=>{h(),clearTimeout(a),clearTimeout(c),a=setTimeout(h,150),c=setTimeout(()=>{l(),t()},750)},u=new ResizeObserver(d);for(let m of[n,e,s])u.observe(m);let f=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[i,"resize"],[i,"scroll"]];for(let[m,y]of f)m?.addEventListener(y,d);return l(),d(),{settle:d,dispose(){u.disconnect();for(let[m,y]of f)m?.removeEventListener(y,d);cancelAnimationFrame(o),clearTimeout(a),clearTimeout(c)}}}var ud=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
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
`;var pt={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},ss=["natural","architectural","night"],Xl=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],ql=["exterior","interior","load_bearing","partition","railing","open"],Yl=["door","window","opening"],Zl=["single","double","sliding","balcony_sliding","pocket","french"],Jl=["standard","floor_to_ceiling","bay","casement","fixed"],Kl=["archway","open_passage","pass_through"],ar={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},xo={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},pd={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},fd={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},md=new Set(["plant","vase","decor","book","artwork"]),jl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Tn(n){return!n||typeof n!="string"?null:Object.hasOwn(pd,n)?n:Object.hasOwn(fd,n)?fd[n]:null}function zn(n){let e=Tn(n);return e?pd[e]:null}function ue(n,e=4){let t=10**e;return Math.round(n*t)/t}function Qt(n,e){return Math.hypot(e[0]-n[0],e[1]-n[1])}function Hn(n,e,t=1e-4){return Math.abs(n[0]-e[0])<=t&&Math.abs(n[1]-e[1])<=t}function Ql(n){if(!Array.isArray(n)||n.length<3)return 0;let e=0;for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,o]=n[(t+1)%n.length];e+=i*o-s*r}return e/2}function yo(n){return Math.abs(Ql(n))}function vo(n){let e=os(n);return e.length<3?e:Ql(e)<0?[...e].reverse():e}function os(n,e=1e-4){if(!Array.isArray(n))return[];let t=[];for(let i of n){if(!Array.isArray(i)||i.length!==2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let r=t[t.length-1];(!r||!Hn(r,i,e))&&t.push([ue(i[0]),ue(i[1])])}for(;t.length>1&&Hn(t[0],t[t.length-1],e);)t.pop();return t}function Vn(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(let[s,o]of n)s<e&&(e=s),o<t&&(t=o),s>i&&(i=s),o>r&&(r=o);return{minX:e,minZ:t,maxX:i,maxZ:r,width:i-e,depth:r-t}}function ni(n){let e=Ql(n)*2;if(Math.abs(e)<1e-8){let r=Vn(n);return[(r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2]}let t=0,i=0;for(let r=0;r<n.length;r++){let[s,o]=n[r],[a,c]=n[(r+1)%n.length],l=s*c-a*o;t+=(s+a)*l,i+=(o+c)*l}return[ue(t/(3*e)),ue(i/(3*e))]}function um(n,e,t,i,r=1e-6){let s=(d,u,f)=>(u[0]-d[0])*(f[1]-d[1])-(u[1]-d[1])*(f[0]-d[0]),o=(d,u,f)=>f[0]>=Math.min(d[0],u[0])-r&&f[0]<=Math.max(d[0],u[0])+r&&f[1]>=Math.min(d[1],u[1])-r&&f[1]<=Math.max(d[1],u[1])+r,a=s(t,i,n),c=s(t,i,e),l=s(n,e,t),h=s(n,e,i);if((a>r&&c<-r||a<-r&&c>r)&&(l>r&&h<-r||l<-r&&h>r))return!0;if(Math.abs(a)<=r&&Math.abs(c)<=r&&Math.abs(l)<=r&&Math.abs(h)<=r){let d=e[0]-n[0],u=e[1]-n[1],f=d*d+u*u;if(f<r*r)return!1;let m=((t[0]-n[0])*d+(t[1]-n[1])*u)/f,y=((i[0]-n[0])*d+(i[1]-n[1])*u)/f,p=Math.max(0,Math.min(m,y));return Math.min(1,Math.max(m,y))-p>r}return Math.abs(a)<=r&&o(t,i,n)?!Hn(n,t,r)&&!Hn(n,i,r):Math.abs(c)<=r&&o(t,i,e)?!Hn(e,t,r)&&!Hn(e,i,r):Math.abs(l)<=r&&o(n,e,t)?!Hn(t,n,r)&&!Hn(t,e,r):Math.abs(h)<=r&&o(n,e,i)?!Hn(i,n,r)&&!Hn(i,e,r):!1}function gd(n){let e=n.length;if(e<4)return!1;for(let t=0;t<e;t++){let i=n[t],r=n[(t+1)%e];for(let s=t+2;s<e;s++){if(t===0&&s===e-1)continue;let o=n[s],a=n[(s+1)%e];if(um(i,r,o,a))return!0}}return!1}function _d(n,e,t,i=.001){let r=yn(n,e,t);return r.distance<=i&&r.t>=-1e-4&&r.t<=1+1e-4}function Ot(n,e,t=!0,i=.001){if(!Array.isArray(e)||e.length<3)return!1;let[r,s]=n;if(t){for(let a=0;a<e.length;a++)if(_d(n,e[a],e[(a+1)%e.length],i))return!0}let o=!1;for(let a=0,c=e.length-1;a<e.length;c=a++){let[l,h]=e[a],[d,u]=e[c];h>s!=u>s&&r<(d-l)*(s-h)/(u-h+1e-15)+l&&(o=!o)}return o}function xd(n,e,t=.01){let i=Vn(n),r=Vn(e);if(i.maxX<=r.minX+t||r.maxX<=i.minX+t||i.maxZ<=r.minZ+t||r.maxZ<=i.minZ+t)return!1;for(let a of n)if(Ot(a,e,!1)&&!lr(a,e,t))return!0;for(let a of e)if(Ot(a,n,!1)&&!lr(a,n,t))return!0;for(let a=0;a<n.length;a++){let c=n[a],l=n[(a+1)%n.length],h=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Ot(h,e,!1)&&!lr(h,e,t))return!0;for(let d=0;d<e.length;d++){let u=e[d],f=e[(d+1)%e.length];if(fm(c,l,u,f,t))return!0}}for(let a=0;a<e.length;a++){let c=e[a],l=e[(a+1)%e.length],h=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Ot(h,n,!1)&&!lr(h,n,t))return!0}let s=ni(n);if(Ot(s,e,!1)&&!lr(s,e,t))return!0;let o=ni(e);return!!(Ot(o,n,!1)&&!lr(o,n,t))}function lr(n,e,t=.01){for(let i=0;i<e.length;i++)if(_d(n,e[i],e[(i+1)%e.length],t))return!0;return!1}function fm(n,e,t,i,r=1e-4){let s=(h,d,u)=>(d[0]-h[0])*(u[1]-h[1])-(d[1]-h[1])*(u[0]-h[0]),o=s(t,i,n),a=s(t,i,e),c=s(n,e,t),l=s(n,e,i);return(o>r&&a<-r||o<-r&&a>r)&&(c>r&&l<-r||c<-r&&l>r)}function yn(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=i*i+r*r;if(s<1e-12)return{point:[e[0],e[1]],t:0,rawT:0,distance:Qt(n,e),along:0,length:0};let o=Math.sqrt(s),a=((n[0]-e[0])*i+(n[1]-e[1])*r)/s,c=Math.max(0,Math.min(1,a)),l=[e[0]+i*c,e[1]+r*c];return{point:l,t:c,rawT:a,distance:Qt(n,l),along:c*o,length:o}}function ec(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=Math.hypot(t,i);if(r<1e-9)return null;let s=t/r,o=i/r;(s<-1e-7||Math.abs(s)<=1e-7&&o<0)&&(s=-s,o=-o);let a=-o,c=s,l=a*n[0]+c*n[1],h=s*n[0]+o*n[1],d=s*e[0]+o*e[1];return{ux:s,uz:o,nx:a,nz:c,d:l,tMin:Math.min(h,d),tMax:Math.max(h,d),angleDeg:Math.round(Math.atan2(o,s)*180/Math.PI*10)/10}}function tc(n,e){return[ue(n.nx*n.d+n.ux*e),ue(n.nz*n.d+n.uz*e)]}function yd(n,e,t,i=0){let r=i*Math.PI/180,s=Math.cos(r),o=Math.sin(r),a=e/2,c=t/2;return[[-a,-c],[a,-c],[a,c],[-a,c]].map(([h,d])=>[ue(n[0]+h*s+d*o),ue(n[1]-h*o+d*s)])}function vd(n,e,t=.08){if(Ot(n,e,!1))return n;let i=ni(e),r=Qt(n,i);for(let h=0;h<e.length;h++){let d=e[h],u=e[(h+1)%e.length],f=yn(n,d,u);f.distance<r&&(r=f.distance,i=f.point)}let s=ni(e),o=s[0]-i[0],a=s[1]-i[1],c=Math.hypot(o,a)||1,l=[ue(i[0]+o/c*t),ue(i[1]+a/c*t)];return Ot(l,e,!0)?l:s}function yi(n,e,t=[0,0]){return[ue(t[0]+(n[0]-t[0])*e),ue(t[1]+(n[1]-t[1])*e)]}function zi([n,e,t,i]){return[[ue(n),ue(e)],[ue(n+t),ue(e)],[ue(n+t),ue(e+i)],[ue(n),ue(e+i)]]}function bo(n){return!!(n&&typeof n=="object"&&n.schemaVersion==="1.0"&&Array.isArray(n.floors))}function bd(n){return!!(n&&typeof n=="object"&&!n.schemaVersion&&Array.isArray(n.rooms))}var pm={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function mm(n="",e=""){let t=`${n} ${e}`.toLowerCase();return/master|主卧|主人房/.test(t)?"master_bedroom":/kid|child|儿童/.test(t)?"kids_room":/bed|卧|sleep/.test(t)?"bedroom":/bath|toilet|wc|卫|浴/.test(t)?"bathroom":/kitchen|厨/.test(t)?"kitchen":/dining|餐/.test(t)?"dining_room":/balcony|terrace|阳/.test(t)?"balcony":/study|office|书房/.test(t)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(t)?"hallway":/living|main|studio|客|起居/.test(t)?"living_room":/storage|closet|储物|衣帽/.test(t)?"storage":/laundry|utility|洗衣/.test(t)?"laundry":"other"}function gm(n,e={}){if(bo(n))return structuredClone(n);if(!bd(n))throw new Error("Unsupported floor plan format for migration");let t=Number.isFinite(n.wallHeight)?n.wallHeight:2.7,i=Array.isArray(n.levels)&&n.levels.length?n.levels:[{id:"floor_1",name:e.defaultFloorName||"\u4E00\u5C42",wallHeight:t}],r=i[0].id,s=i.map((o,a)=>{let c=Number.isFinite(o.wallHeight)?o.wallHeight:t,l=(n.rooms||[]).filter(m=>(m.level??r)===o.id).map(m=>({id:m.id,name:m.name||m.id,type:mm(m.id,m.name),polygon:Array.isArray(m.polygon)?m.polygon:zi(m.rect),floorMaterial:pm[m.floor]||m.floor||"light_oak",wallMaterial:"warm_white"})),h=new Set(l.map(m=>m.id)),d=(n.openings||[]).filter(m=>(m.level??r)===o.id).map((m,y)=>{let p=m.type==="window"?"window":m.type==="open"?"opening":"door",g=p==="window"?m.sill??.85:0,v=m.head??2.1;return{id:m.id||`${o.id}_${p}_${y+1}`,kind:p,subtype:p==="door"?"single":p==="window"?"standard":"open_passage",from:m.from,to:m.to,sillHeight:ue(g),height:ue(Math.max(.4,v-g))}}),u=(n.furniture||[]).filter(m=>(m.level??r)===o.id&&m.type!=="plant").map((m,y)=>{let p=Tn(m.type)||m.type,g=zn(p),v={width:m.width??m.size?.[0]??g?.dimensions.width??.8,depth:m.depth??m.size?.[1]??g?.dimensions.depth??.6,height:m.height??g?.dimensions.height??.75};return{id:m.id||`${o.id}_${p}_${y+1}`,type:p,subtype:m.upper?"with_upper":g?.subtypes?.[0]||"standard",position:m.pos||m.position||[0,0],elevation:m.y??0,rotation:m.rot??0,dimensions:v,...m.color?{color:m.color}:{}}}),f=(n.lights||[]).filter(m=>!m.seasonal&&h.has(m.room)).map(m=>({id:m.id,name:m.name||m.id,kind:"light",subtype:m.type||"ceiling",roomId:m.room,position:m.pos,elevation:m.y??Math.max(1.8,c-.12),rotation:m.rot??0,...m.length?{length:m.length}:{},capabilities:Array.isArray(m.capabilities)?[...m.capabilities]:["brightness"]}));return{id:o.id,name:o.name||o.id,levelIndex:a,height:c,...Number.isFinite(n.interiorWallHeight)?{interiorWallHeight:n.interiorWallHeight}:{},rooms:l,walls:[],openings:d,furniture:u,deviceAnchors:f}});return{schemaVersion:"1.0",id:(n.id||n.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:n.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:e.theme||"natural",camera:{azimuth:n.camera?.azimuth??30,elevation:n.camera?.elevation??48,mode:"isometric"},floors:s,metadata:{source:"migrated_legacy_v1",scaleCalibrated:!0,estimatedDimensions:!1,revision:1}}}function Mo(n,e={}){if(bo(n))return structuredClone(n);if(bd(n))return gm(n,e);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var Md=.2,xm=.12,ym=.1,vm=.28,bm=2.8,Sd=.6,Mm=.03,Sm=.12;function wm(n,e,t){let i=[];function r(a){for(let l of i){let h=Math.abs(l.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=Sd&&Math.abs(l.line.d-a.d)<=Mm)return l}let c={line:a,edges:[]};return i.push(c),c}for(let a of n){let c=a.polygon;if(!Array.isArray(c)||c.length<3)continue;let l=new Set(a.openSides||[]);for(let h=0;h<c.length;h++){let d=c[h],u=c[(h+1)%c.length],f=Qt(d,u);if(f<.02)continue;let m=ec(d,u);if(!m)continue;let y=r(m),p=u[0]-d[0],v=(u[1]-d[1])/f,b=-p/f;y.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:m.tMin,tMax:m.tMax,outX:v,outZ:b,open:l.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||e})}}let s=[],o=1;for(let a of i){let c=[];for(let d of a.edges)c.push(d.tMin,d.tMax);c.sort((d,u)=>d-u);let l=[];for(let d of c)(!l.length||d-l[l.length-1]>.015)&&l.push(d);let h=[];for(let d=0;d<l.length-1;d++){let u=l[d],f=l[d+1];if(f-u<.02)continue;let m=(u+f)/2,y=a.edges.filter(_=>_.tMin<=m+1e-4&&_.tMax>=m-1e-4);if(!y.length)continue;let p=[...new Set(y.map(_=>_.roomId))].sort(),g=p.length>1,v=y.every(_=>_.open),b=!g&&y[0].roomType==="balcony",M=g?"interior":"exterior";v?M="open":b&&(M="railing");let E={t0:u,t1:f,rooms:p,kind:M,outwardNormal:g?null:[ue(y[0].outX,5),ue(y[0].outZ,5)],thickness:M==="exterior"?Md:M==="railing"?.1:xm,height:M==="railing"?1.05:g?t??e:e,material:y[0].wallMaterial||"warm_white"},w=h[h.length-1];w&&Math.abs(w.t1-E.t0)<.015&&w.kind===E.kind&&w.rooms.join(",")===E.rooms.join(",")&&w.material===E.material?w.t1=E.t1:h.push(E)}for(let d of h){let u=tc(a.line,d.t0),f=tc(a.line,d.t1),y=`wall_${d.rooms.join("_")}_${o++}`;s.push({id:y,start:u,end:f,length:ue(Qt(u,f)),thickness:d.thickness,height:d.height,kind:d.kind,material:d.material,rooms:d.rooms,outwardNormal:d.outwardNormal,derived:!0,line:a.line,t0:d.t0,t1:d.t1})}}return s}function Em(n,e,t){let i=n.map(s=>({...s})),r=new Map(i.map(s=>[s.id,s]));for(let s of e||[]){if(!s||!Array.isArray(s.start)||!Array.isArray(s.end))continue;let o=Qt(s.start,s.end);if(o<.02)continue;if(s.id&&r.has(s.id)){let l=r.get(s.id);s.thickness!=null&&(l.thickness=s.thickness),s.height!=null&&(l.height=s.height),s.kind!=null&&(l.kind=s.kind),s.material!=null&&(l.material=s.material),s.confidence!=null&&(l.confidence=s.confidence),s.estimated!=null&&(l.estimated=s.estimated),s.uncertain!=null&&(l.uncertain=s.uncertain),s.notes!=null&&(l.notes=s.notes),l.overridden=!0;continue}let a=ec(s.start,s.end),c=!1;if(a&&s.kind!=="partition")for(let l of i){let h=Math.abs(l.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>Sd||Math.abs(l.line.d-a.d)>.05)continue;let d=Math.max(l.t0,a.tMin),f=Math.min(l.t1,a.tMax)-d;f>.15&&f>=Math.min(l.length,o)*.5&&(s.id&&!r.has(s.id)&&(r.delete(l.id),l.id=s.id,r.set(l.id,l)),s.thickness!=null&&(l.thickness=s.thickness),s.height!=null&&(l.height=s.height),s.kind!=null&&(l.kind=s.kind),s.material!=null&&(l.material=s.material),s.confidence!=null&&(l.confidence=s.confidence),s.estimated!=null&&(l.estimated=s.estimated),s.uncertain!=null&&(l.uncertain=s.uncertain),s.notes!=null&&(l.notes=s.notes),l.overridden=!0,c=!0)}if(!c){let l=s.id||`wall_custom_${i.length+1}`,h=s.kind||"partition",d={id:l,start:[ue(s.start[0]),ue(s.start[1])],end:[ue(s.end[0]),ue(s.end[1])],length:ue(o),thickness:s.thickness??(h==="exterior"?Md:h==="load_bearing"?.24:ym),height:s.height??(h==="railing"?1.05:t),kind:h,material:s.material||"warm_white",rooms:Array.isArray(s.rooms)?[...s.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...s.confidence!=null?{confidence:s.confidence}:{},...s.estimated!=null?{estimated:s.estimated}:{},...s.uncertain!=null?{uncertain:s.uncertain}:{},...s.notes!=null?{notes:s.notes}:{}};i.push(d),r.set(l,d)}}return i}function Am(n,e,t){let i=new Map(e.map(s=>[s.id,s])),r=[];for(let s=0;s<(n||[]).length;s++){let o=n[s];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),c=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,l=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,t-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,t-.15):2.1:Math.min(2.35,t-.1),h=o.sillHeight??o.sill??c,d=o.height??(o.head!=null?Math.max(.3,o.head-h):l),u=o.wallId?i.get(o.wallId):null,f=o.offset,m=o.width,y=o.from,p=o.to;if(Array.isArray(y)&&Array.isArray(p)){let g=Qt(y,p),v=[(y[0]+p[0])/2,(y[1]+p[1])/2];if(!u){let b=null,M=1/0;for(let E of e){let w=yn(y,E.start,E.end),_=yn(p,E.start,E.end),x=yn(v,E.start,E.end),T=Math.max(w.distance,_.distance,x.distance),C=Math.abs(_.along-w.along);T<=Sm&&C>=g*.5&&T<M&&(M=T,b=E)}u=b}if(u){let b=yn(y,u.start,u.end),M=yn(p,u.start,u.end),E=Math.min(b.along,M.along),w=Math.max(b.along,M.along);f=ue(E),m=ue(Math.max(.05,w-E)),y=[ue(u.start[0]+(u.end[0]-u.start[0])/u.length*E),ue(u.start[1]+(u.end[1]-u.start[1])/u.length*E)],p=[ue(u.start[0]+(u.end[0]-u.start[0])/u.length*w),ue(u.start[1]+(u.end[1]-u.start[1])/u.length*w)]}}else if(u&&Number.isFinite(f)&&Number.isFinite(m)&&u.length>1e-4){let g=Math.max(0,Math.min(u.length,f)),v=Math.max(g,Math.min(u.length,f+m)),b=(u.end[0]-u.start[0])/u.length,M=(u.end[1]-u.start[1])/u.length;y=[ue(u.start[0]+b*g),ue(u.start[1]+M*g)],p=[ue(u.start[0]+b*v),ue(u.start[1]+M*v)]}r.push({...o,id:o.id||`${a}_${s+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(f)?ue(f):null,width:Number.isFinite(m)?ue(m):Array.isArray(y)&&Array.isArray(p)?ue(Qt(y,p)):.9,from:Array.isArray(y)?[ue(y[0]),ue(y[1])]:null,to:Array.isArray(p)?[ue(p[0]),ue(p[1])]:null,sillHeight:ue(h),height:ue(d),hostAttached:!!u})}return r}function bn(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Floor plan must be a JSON object");let e=0,t=(n.floors||[]).map((s,o)=>{let a=Number.isFinite(s.height)&&s.height>0?s.height:bm,c=Number.isFinite(s.slabThickness)&&s.slabThickness>0?s.slabThickness:vm,l=Number.isFinite(s.elevation)?s.elevation:e;e=l+a+c;let h=(s.rooms||[]).map(b=>{let M=Array.isArray(b.polygon)?b.polygon:Array.isArray(b.rect)?zi(b.rect):[],E=vo(M),w=E.length>=3?Vn(E):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},_=ue(yo(E),2),x=E.length>=3?ni(E):[0,0];return{...b,id:b.id,name:b.name||b.id,type:b.type||"other",polygon:E,floorMaterial:b.floorMaterial||"light_oak",wallMaterial:b.wallMaterial||"warm_white",ceilingHeight:b.ceilingHeight??a,bounds:w,area:_,centroid:x}}),d=wm(h,a,s.interiorWallHeight),u=Em(d,s.walls,a),f=Am(s.openings,u,a),m=(s.furniture||[]).map((b,M)=>{let E=Tn(b.type)||b.type,w=zn(E),_={width:b.dimensions?.width??w?.dimensions.width??.8,depth:b.dimensions?.depth??w?.dimensions.depth??.6,height:b.dimensions?.height??w?.dimensions.height??.75},x=b.roomId||null;if(!x&&Array.isArray(b.position)){let T=h.find(C=>Ot(b.position,C.polygon,!0,.02));T&&(x=T.id)}return{...b,id:b.id||`furn_${M+1}`,type:E,subtype:b.subtype||w?.subtypes?.[0]||"standard",name:b.name||w?.name||E,roomId:x,position:Array.isArray(b.position)?[ue(b.position[0]),ue(b.position[1])]:[0,0],elevation:b.elevation??w?.defaultElevation??0,rotation:Number.isFinite(b.rotation)?b.rotation:0,dimensions:_,color:b.color||w?.defaultColor||"#d6cab8"}}),y=(s.deviceAnchors||[]).map((b,M)=>({...b,id:b.id||`anchor_${M+1}`,name:b.name||b.id||`Device ${M+1}`,kind:b.kind||"light",subtype:b.subtype||(b.kind==="light"?"ceiling":"standard"),position:Array.isArray(b.position)?[ue(b.position[0]),ue(b.position[1])]:[0,0],elevation:b.elevation??(b.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(b.rotation)?b.rotation:0,capabilities:Array.isArray(b.capabilities)?[...b.capabilities]:[]})),p=[...h.flatMap(b=>b.polygon),...u.flatMap(b=>[b.start,b.end])],g=p.length?Vn(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},v=ue(h.reduce((b,M)=>b+M.area,0),2);return{...s,id:s.id||`floor_${o+1}`,name:s.name||`Floor ${o+1}`,levelIndex:s.levelIndex??o,elevation:ue(l),height:ue(a),interiorWallHeight:s.interiorWallHeight??null,slabThickness:ue(c),rooms:h,walls:u,openings:f,furniture:m,deviceAnchors:y,bounds:g,totalArea:v}}),i=t.flatMap(s=>[[s.bounds.minX,s.bounds.minZ],[s.bounds.maxX,s.bounds.maxZ]]),r=i.length?Vn(i):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:n.schemaVersion||"1.0",id:n.id||"home",name:n.name||"Home",units:n.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:n.coordinateSystem?.northAngle??0,...n.coordinateSystem||{}},theme:n.theme||"natural",camera:{azimuth:n.camera?.azimuth??32,elevation:n.camera?.elevation??48,zoom:n.camera?.zoom??1,mode:n.camera?.mode??"isometric",...n.camera?.target?{target:n.camera.target}:{}},materials:Array.isArray(n.materials)?[...n.materials]:[],floors:t,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...n.metadata||{}},bounds:r,totalArea:ue(t.reduce((s,o)=>s+o.totalArea,0),2)}}var wd=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,Tm=/^#[0-9a-fA-F]{6}$/;function Ed(n,e,t,i,r,s=null){return{severity:n,code:e,path:t,...s?{objectId:s}:{},message:i,suggestion:r}}function Hi(n){return Array.isArray(n)&&n.length===2&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Math.abs(n[0])<=pt.maxCoordinateAbs&&Math.abs(n[1])<=pt.maxCoordinateAbs}function en(n){let e=[],t=(u,f,m,y,p)=>e.push(Ed("error",u,f,m,y,p)),i=(u,f,m,y,p)=>e.push(Ed("warning",u,f,m,y,p));if(!n||typeof n!="object"||Array.isArray(n))return t("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),So(e,null);if(n.schemaVersion!=="1.0"&&t("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(n.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof n.id!="string"||!wd.test(n.id))&&t("INVALID_ID","$.id",`Invalid home id "${n.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),n.units!=="m"&&t("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(n.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),n.theme!=null&&!ss.includes(n.theme)&&t("INVALID_THEME","$.theme",`Unknown theme "${n.theme}".`,`Use one of: ${ss.join(", ")}.`),!Array.isArray(n.floors)||n.floors.length===0)return t("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),So(e,null);n.floors.length>pt.maxFloors&&t("LIMIT_EXCEEDED","$.floors",`Too many floors (${n.floors.length} > ${pt.maxFloors}).`,`Keep floor count <= ${pt.maxFloors}.`);let r=new Map,s=(u,f,m)=>typeof u!="string"||!wd.test(u)?(t("INVALID_ID",f,`${m} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):r.has(u)?(t("DUPLICATE_ID",f,`Duplicate id "${u}" (already used at ${r.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(r.set(u,f),!0),o=0,a=0,c=0,l=0,h=0;for(let u=0;u<n.floors.length;u++){let f=n.floors[u],m=`$.floors[${u}]`;if(!f||typeof f!="object"){t("INVALID_FLOOR",m,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}s(f.id,`${m}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&t("MISSING_NAME",`${m}.name`,`Floor "${f.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',f.id),(!Number.isFinite(f.height)||f.height<pt.minWallHeight||f.height>pt.maxWallHeight)&&t("INVALID_FLOOR_HEIGHT",`${m}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${pt.minWallHeight}, ${pt.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let y=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],g=Array.isArray(f.openings)?f.openings:[],v=Array.isArray(f.furniture)?f.furniture:[],b=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=y.length,a+=p.length,c+=g.length,l+=v.length,h+=b.length,y.length===0&&i("EMPTY_FLOOR",`${m}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let M=new Set,E=[];for(let w=0;w<y.length;w++){let _=y[w],x=`${m}.rooms[${w}]`;if(!_||typeof _!="object"){t("INVALID_ROOM",x,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(s(_.id,`${x}.id`,"Room")&&M.add(_.id),(typeof _.name!="string"||!_.name.trim())&&t("MISSING_NAME",`${x}.name`,`Room "${_.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',_.id),_.type!=null&&!Xl.includes(_.type)&&i("UNKNOWN_ROOM_TYPE",`${x}.type`,`Room "${_.id}" has unrecognized type "${_.type}".`,`Use one of: ${Xl.join(", ")}.`,_.id),!Array.isArray(_.polygon)||_.polygon.length<3){t("INVALID_POLYGON",`${x}.polygon`,`Room "${_.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",_.id);continue}if(_.polygon.length>pt.maxPolygonVertices){t("LIMIT_EXCEEDED",`${x}.polygon`,`Room "${_.id}" polygon has ${_.polygon.length} vertices (max ${pt.maxPolygonVertices}).`,"Simplify the room polygon.",_.id);continue}let T=_.polygon.findIndex(F=>!Hi(F));if(T!==-1){t("INVALID_COORDINATE",`${x}.polygon[${T}]`,`Room "${_.id}" has invalid or out-of-range coordinate at vertex ${T}.`,`Use finite [x, z] meters within \xB1${pt.maxCoordinateAbs}m.`,_.id);continue}let C=os(_.polygon);if(C.length<3){t("DEGENERATE_POLYGON",`${x}.polygon`,`Room "${_.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",_.id);continue}if(C.length<_.polygon.length&&i("DUPLICATE_VERTICES",`${x}.polygon`,`Room "${_.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",_.id),gd(C)){t("SELF_INTERSECTING_POLYGON",`${x}.polygon`,`Room "${_.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",_.id);continue}let N=yo(C);if(N<.25){t("DEGENERATE_AREA",`${x}.polygon`,`Room "${_.id}" area is too small (${ue(N,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",_.id);continue}N>400&&i("UNUSUAL_ROOM_SIZE",`${x}.polygon`,`Room "${_.id}" area is unusually large (${ue(N,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",_.id),E.push({room:_,poly:C,path:x})}for(let w=0;w<E.length;w++)for(let _=w+1;_<E.length;_++)xd(E[w].poly,E[_].poly,.02)&&t("OVERLAPPING_ROOMS",E[_].path,`Rooms "${E[w].room.id}" and "${E[_].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",E[_].room.id);for(let w=0;w<p.length;w++){let _=p[w],x=`${m}.walls[${w}]`;if(!_||typeof _!="object"){t("INVALID_WALL",x,"Wall entry must be an object.","Provide id, start, and end.");continue}if(s(_.id,`${x}.id`,"Wall"),!Hi(_.start)||!Hi(_.end)){t("INVALID_COORDINATE",x,`Wall "${_.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",_.id);continue}let T=Qt(_.start,_.end);T<.05&&t("DEGENERATE_WALL",x,`Wall "${_.id}" is too short (${ue(T,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",_.id),_.thickness!=null&&(!Number.isFinite(_.thickness)||_.thickness<pt.minWallThickness||_.thickness>pt.maxWallThickness)&&t("INVALID_WALL_THICKNESS",`${x}.thickness`,`Wall "${_.id}" thickness ${_.thickness}m is outside [${pt.minWallThickness}, ${pt.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",_.id),_.kind!=null&&!ql.includes(_.kind)&&t("INVALID_WALL_KIND",`${x}.kind`,`Wall "${_.id}" has unknown kind "${_.kind}".`,`Use one of: ${ql.join(", ")}.`,_.id)}for(let w=0;w<g.length;w++){let _=g[w],x=`${m}.openings[${w}]`;if(!_||typeof _!="object"){t("INVALID_OPENING",x,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}s(_.id,`${x}.id`,"Opening"),Yl.includes(_.kind)||t("INVALID_OPENING_KIND",`${x}.kind`,`Opening "${_.id}" has invalid kind "${_.kind}".`,`Use one of: ${Yl.join(", ")}.`,_.id),_.kind==="door"&&_.subtype&&!Zl.includes(_.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Door "${_.id}" has unknown subtype "${_.subtype}".`,`Use one of: ${Zl.join(", ")}.`,_.id),_.kind==="window"&&_.subtype&&!Jl.includes(_.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Window "${_.id}" has unknown subtype "${_.subtype}".`,`Use one of: ${Jl.join(", ")}.`,_.id),_.kind==="opening"&&_.subtype&&!Kl.includes(_.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Opening "${_.id}" has unknown subtype "${_.subtype}".`,`Use one of: ${Kl.join(", ")}.`,_.id);let T=typeof _.wallId=="string"&&Number.isFinite(_.offset)&&Number.isFinite(_.width),C=Hi(_.from)&&Hi(_.to);!T&&!C&&t("OPENING_LOCATION_MISSING",x,`Opening "${_.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',_.id)}for(let w=0;w<v.length;w++){let _=v[w],x=`${m}.furniture[${w}]`;if(!_||typeof _!="object"){t("INVALID_FURNITURE",x,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(s(_.id,`${x}.id`,"Furniture"),Tn(_.type)||i("UNKNOWN_FURNITURE_TYPE",`${x}.type`,`Furniture "${_.id}" uses non-catalog type "${_.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",_.id),Hi(_.position)||t("INVALID_COORDINATE",`${x}.position`,`Furniture "${_.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",_.id),_.roomId&&!M.has(_.roomId)&&t("UNKNOWN_ROOM_REF",`${x}.roomId`,`Furniture "${_.id}" references unknown room "${_.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,_.id),_.color&&!Tm.test(_.color)&&t("INVALID_COLOR",`${x}.color`,`Furniture "${_.id}" color "${_.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',_.id),_.dimensions)for(let T of["width","depth","height"]){let C=_.dimensions[T];C!=null&&(!Number.isFinite(C)||C<=0||C>20)&&t("INVALID_DIMENSIONS",`${x}.dimensions.${T}`,`Furniture "${_.id}" ${T} (${C}m) is invalid.`,"Specify positive dimensions in meters.",_.id)}}for(let w=0;w<b.length;w++){let _=b[w],x=`${m}.deviceAnchors[${w}]`;if(!_||typeof _!="object"){t("INVALID_ANCHOR",x,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}s(_.id,`${x}.id`,"DeviceAnchor"),jl.includes(_.kind)||t("INVALID_ANCHOR_KIND",`${x}.kind`,`DeviceAnchor "${_.id}" has invalid kind "${_.kind}".`,`Use one of: ${jl.join(", ")}.`,_.id),M.has(_.roomId)||t("UNKNOWN_ROOM_REF",`${x}.roomId`,`DeviceAnchor "${_.id}" references unknown room "${_.roomId}".`,"Set roomId to a valid room on this floor.",_.id),Hi(_.position)||t("INVALID_COORDINATE",`${x}.position`,`DeviceAnchor "${_.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",_.id)}}o>pt.maxRooms&&t("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${pt.maxRooms}.`,"Reduce room count."),a>pt.maxWalls&&t("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${pt.maxWalls}.`,"Reduce explicit wall count."),c>pt.maxOpenings&&t("LIMIT_EXCEEDED","$.floors",`Total openings (${c}) exceeds limit ${pt.maxOpenings}.`,"Reduce opening count."),l>pt.maxFurniture&&t("LIMIT_EXCEEDED","$.floors",`Total furniture (${l}) exceeds limit ${pt.maxFurniture}.`,"Reduce furniture count."),h>pt.maxDeviceAnchors&&t("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${pt.maxDeviceAnchors}.`,"Reduce anchor count.");let d=null;try{d=bn(n)}catch(u){return t("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),So(e,null)}for(let u=0;u<d.floors.length;u++){let f=d.floors[u],m=`$.floors[${u}]`,y=new Map(f.walls.map(v=>[v.id,v])),p=new Map(f.rooms.map(v=>[v.id,v])),g=new Map;for(let v=0;v<f.openings.length;v++){let b=f.openings[v],M=`${m}.openings[${v}]`;if(!b.hostAttached||!b.wallId||!y.has(b.wallId)){t("OPENING_ORPHANED",M,`Opening "${b.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',b.id);continue}let E=y.get(b.wallId);b.width<.3&&t("OPENING_TOO_NARROW",M,`Opening "${b.id}" width (${b.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",b.id),(b.offset<-.02||b.offset+b.width>E.length+.02)&&t("OPENING_OUT_OF_WALL",M,`Opening "${b.id}" ([${b.offset}, ${ue(b.offset+b.width)}]m) extends past host wall "${E.id}" (length ${E.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${E.length}.`,b.id);let w=b.sillHeight+b.height;w>E.height+.05&&t("OPENING_EXCEEDS_WALL_HEIGHT",M,`Opening "${b.id}" top (${ue(w)}m = sill ${b.sillHeight}m + height ${b.height}m) exceeds wall height (${E.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${E.height}m.`,b.id),g.has(E.id)||g.set(E.id,[]),g.get(E.id).push({o:b,oPath:M})}for(let[v,b]of g){b.sort((M,E)=>M.o.offset-E.o.offset);for(let M=0;M<b.length-1;M++){let E=b[M],w=b[M+1];E.o.offset+E.o.width>w.o.offset+.02&&t("OVERLAPPING_OPENINGS",w.oPath,`Openings "${E.o.id}" and "${w.o.id}" overlap on wall "${v}".`,"Separate their positions or adjust their widths so they do not intersect.",w.o.id)}}for(let v=0;v<f.furniture.length;v++){let b=f.furniture[v],M=`${m}.furniture[${v}]`,E=zn(b.type),w=b.roomId?p.get(b.roomId):f.rooms.find(C=>Ot(b.position,C.polygon,!0,.05));if(!w){t("FURNITURE_OUT_OF_BOUNDS",M,`Furniture "${b.id}" at [${b.position[0]}, ${b.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",b.id);continue}let _=E?.mount==="wall"||E?.mount==="wall_or_surface"?.16:.08;if(!Ot(b.position,w.polygon,!0,_)){t("FURNITURE_OUTSIDE_ASSIGNED_ROOM",M,`Furniture "${b.id}" center [${b.position[0]}, ${b.position[1]}] lies outside assigned room "${w.id}".`,`Move "${b.id}" inside room "${w.id}" or update its roomId.`,b.id);continue}let T=yd(b.position,b.dimensions.width,b.dimensions.depth,b.rotation).filter(C=>!Ot(C,w.polygon,!0,.12)).length;T>0&&i("FURNITURE_PROTRUDES_WALL",M,`Furniture "${b.id}" (${b.dimensions.width}\xD7${b.dimensions.depth}m) extends slightly beyond room "${w.id}" boundary (${T}/4 corners).`,`Nudge "${b.id}" inward from the wall or reduce its dimensions.`,b.id)}for(let v=0;v<f.deviceAnchors.length;v++){let b=f.deviceAnchors[v],M=p.get(b.roomId);M&&!Ot(b.position,M.polygon,!0,.15)&&i("ANCHOR_OUTSIDE_ROOM",`${m}.deviceAnchors[${v}]`,`DeviceAnchor "${b.id}" at [${b.position[0]}, ${b.position[1]}] is outside room "${M.id}".`,`Move anchor inside room "${M.id}" or update roomId.`,b.id)}}return So(e,d)}function So(n,e){let t=n.filter(r=>r.severity==="error"),i=n.filter(r=>r.severity==="warning");return{valid:t.length===0,errorCount:t.length,warningCount:i.length,errors:t,warnings:i,issues:n,stats:e?{floors:e.floors.length,rooms:e.floors.reduce((r,s)=>r+s.rooms.length,0),walls:e.floors.reduce((r,s)=>r+s.walls.length,0),sharedWalls:e.floors.reduce((r,s)=>r+s.walls.filter(o=>o.rooms.length>1).length,0),openings:e.floors.reduce((r,s)=>r+s.openings.length,0),furniture:e.floors.reduce((r,s)=>r+s.furniture.length,0),deviceAnchors:e.floors.reduce((r,s)=>r+s.deviceAnchors.length,0),totalAreaM2:e.totalArea}:null,normalized:e}}var Cm=new Set(["__proto__","constructor","prototype"]);function as(n,e=0){if(e>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(n===null||typeof n!="object")return n;if(Array.isArray(n))return n.map(i=>as(i,e+1));let t={};for(let[i,r]of Object.entries(n))Cm.has(i)||i==="link"||i==="tuya"||i==="stream"||i==="bindings"||(t[i]=as(r,e+1));return t}function Ad(n,{indent:e=2}={}){return JSON.stringify(n,null,e)+`
`}function Vd(n){return typeof n>"u"||n===null}function Im(n){return typeof n=="object"&&n!==null}function Rm(n){return Array.isArray(n)?n:Vd(n)?[]:[n]}function Pm(n,e){var t,i,r,s;if(e)for(s=Object.keys(e),t=0,i=s.length;t<i;t+=1)r=s[t],n[r]=e[r];return n}function Lm(n,e){var t="",i;for(i=0;i<e;i+=1)t+=n;return t}function Nm(n){return n===0&&Number.NEGATIVE_INFINITY===1/n}var Dm=Vd,Fm=Im,Um=Rm,Om=Lm,Bm=Nm,km=Pm,Dt={isNothing:Dm,isObject:Fm,toArray:Um,repeat:Om,isNegativeZero:Bm,extend:km};function Gd(n,e){var t="",i=n.reason||"(unknown reason)";return n.mark?(n.mark.name&&(t+='in "'+n.mark.name+'" '),t+="("+(n.mark.line+1)+":"+(n.mark.column+1)+")",!e&&n.mark.snippet&&(t+=`

`+n.mark.snippet),i+" "+t):i}function cs(n,e){Error.call(this),this.name="YAMLException",this.reason=n,this.mark=e,this.message=Gd(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}cs.prototype=Object.create(Error.prototype);cs.prototype.constructor=cs;cs.prototype.toString=function(e){return this.name+": "+Gd(this,e)};var tn=cs;function nc(n,e,t,i,r){var s="",o="",a=Math.floor(r/2)-1;return i-e>a&&(s=" ... ",e=i-a+s.length),t-i>a&&(o=" ...",t=i+a-o.length),{str:s+n.slice(e,t).replace(/\t/g,"\u2192")+o,pos:i-e+s.length}}function ic(n,e){return Dt.repeat(" ",e-n.length)+n}function zm(n,e){if(e=Object.create(e||null),!n.buffer)return null;e.maxLength||(e.maxLength=79),typeof e.indent!="number"&&(e.indent=1),typeof e.linesBefore!="number"&&(e.linesBefore=3),typeof e.linesAfter!="number"&&(e.linesAfter=2);for(var t=/\r?\n|\r|\0/g,i=[0],r=[],s,o=-1;s=t.exec(n.buffer);)r.push(s.index),i.push(s.index+s[0].length),n.position<=s.index&&o<0&&(o=i.length-2);o<0&&(o=i.length-1);var a="",c,l,h=Math.min(n.line+e.linesAfter,r.length).toString().length,d=e.maxLength-(e.indent+h+3);for(c=1;c<=e.linesBefore&&!(o-c<0);c++)l=nc(n.buffer,i[o-c],r[o-c],n.position-(i[o]-i[o-c]),d),a=Dt.repeat(" ",e.indent)+ic((n.line-c+1).toString(),h)+" | "+l.str+`
`+a;for(l=nc(n.buffer,i[o],r[o],n.position,d),a+=Dt.repeat(" ",e.indent)+ic((n.line+1).toString(),h)+" | "+l.str+`
`,a+=Dt.repeat("-",e.indent+h+3+l.pos)+`^
`,c=1;c<=e.linesAfter&&!(o+c>=r.length);c++)l=nc(n.buffer,i[o+c],r[o+c],n.position-(i[o]-i[o+c]),d),a+=Dt.repeat(" ",e.indent)+ic((n.line+c+1).toString(),h)+" | "+l.str+`
`;return a.replace(/\n$/,"")}var Hm=zm,Vm=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],Gm=["scalar","sequence","mapping"];function Wm(n){var e={};return n!==null&&Object.keys(n).forEach(function(t){n[t].forEach(function(i){e[String(i)]=t})}),e}function $m(n,e){if(e=e||{},Object.keys(e).forEach(function(t){if(Vm.indexOf(t)===-1)throw new tn('Unknown option "'+t+'" is met in definition of "'+n+'" YAML type.')}),this.options=e,this.tag=n,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=Wm(e.styleAliases||null),Gm.indexOf(this.kind)===-1)throw new tn('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}var Vt=$m;function Td(n,e){var t=[];return n[e].forEach(function(i){var r=t.length;t.forEach(function(s,o){s.tag===i.tag&&s.kind===i.kind&&s.multi===i.multi&&(r=o)}),t[r]=i}),t}function Xm(){var n={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},e,t;function i(r){r.multi?(n.multi[r.kind].push(r),n.multi.fallback.push(r)):n[r.kind][r.tag]=n.fallback[r.tag]=r}for(e=0,t=arguments.length;e<t;e+=1)arguments[e].forEach(i);return n}function sc(n){return this.extend(n)}sc.prototype.extend=function(e){var t=[],i=[];if(e instanceof Vt)i.push(e);else if(Array.isArray(e))i=i.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(i=i.concat(e.explicit));else throw new tn("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(s){if(!(s instanceof Vt))throw new tn("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(s.loadKind&&s.loadKind!=="scalar")throw new tn("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(s.multi)throw new tn("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),i.forEach(function(s){if(!(s instanceof Vt))throw new tn("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(sc.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(i),r.compiledImplicit=Td(r,"implicit"),r.compiledExplicit=Td(r,"explicit"),r.compiledTypeMap=Xm(r.compiledImplicit,r.compiledExplicit),r};var Wd=sc,$d=new Vt("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),Xd=new Vt("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),qd=new Vt("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),Yd=new Wd({explicit:[$d,Xd,qd]});function qm(n){if(n===null)return!0;var e=n.length;return e===1&&n==="~"||e===4&&(n==="null"||n==="Null"||n==="NULL")}function Ym(){return null}function Zm(n){return n===null}var Zd=new Vt("tag:yaml.org,2002:null",{kind:"scalar",resolve:qm,construct:Ym,predicate:Zm,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Jm(n){if(n===null)return!1;var e=n.length;return e===4&&(n==="true"||n==="True"||n==="TRUE")||e===5&&(n==="false"||n==="False"||n==="FALSE")}function Km(n){return n==="true"||n==="True"||n==="TRUE"}function jm(n){return Object.prototype.toString.call(n)==="[object Boolean]"}var Jd=new Vt("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Jm,construct:Km,predicate:jm,represent:{lowercase:function(n){return n?"true":"false"},uppercase:function(n){return n?"TRUE":"FALSE"},camelcase:function(n){return n?"True":"False"}},defaultStyle:"lowercase"});function Qm(n){return 48<=n&&n<=57||65<=n&&n<=70||97<=n&&n<=102}function eg(n){return 48<=n&&n<=55}function tg(n){return 48<=n&&n<=57}function ng(n){if(n===null)return!1;var e=n.length,t=0,i=!1,r;if(!e)return!1;if(r=n[t],(r==="-"||r==="+")&&(r=n[++t]),r==="0"){if(t+1===e)return!0;if(r=n[++t],r==="b"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(r!=="0"&&r!=="1")return!1;i=!0}return i&&r!=="_"}if(r==="x"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Qm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}if(r==="o"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!eg(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}}if(r==="_")return!1;for(;t<e;t++)if(r=n[t],r!=="_"){if(!tg(n.charCodeAt(t)))return!1;i=!0}return!(!i||r==="_")}function ig(n){var e=n,t=1,i;if(e.indexOf("_")!==-1&&(e=e.replace(/_/g,"")),i=e[0],(i==="-"||i==="+")&&(i==="-"&&(t=-1),e=e.slice(1),i=e[0]),e==="0")return 0;if(i==="0"){if(e[1]==="b")return t*parseInt(e.slice(2),2);if(e[1]==="x")return t*parseInt(e.slice(2),16);if(e[1]==="o")return t*parseInt(e.slice(2),8)}return t*parseInt(e,10)}function rg(n){return Object.prototype.toString.call(n)==="[object Number]"&&n%1===0&&!Dt.isNegativeZero(n)}var Kd=new Vt("tag:yaml.org,2002:int",{kind:"scalar",resolve:ng,construct:ig,predicate:rg,represent:{binary:function(n){return n>=0?"0b"+n.toString(2):"-0b"+n.toString(2).slice(1)},octal:function(n){return n>=0?"0o"+n.toString(8):"-0o"+n.toString(8).slice(1)},decimal:function(n){return n.toString(10)},hexadecimal:function(n){return n>=0?"0x"+n.toString(16).toUpperCase():"-0x"+n.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),sg=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function og(n){return!(n===null||!sg.test(n)||n[n.length-1]==="_")}function ag(n){var e,t;return e=n.replace(/_/g,"").toLowerCase(),t=e[0]==="-"?-1:1,"+-".indexOf(e[0])>=0&&(e=e.slice(1)),e===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:e===".nan"?NaN:t*parseFloat(e,10)}var lg=/^[-+]?[0-9]+e/;function cg(n,e){var t;if(isNaN(n))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Dt.isNegativeZero(n))return"-0.0";return t=n.toString(10),lg.test(t)?t.replace("e",".e"):t}function hg(n){return Object.prototype.toString.call(n)==="[object Number]"&&(n%1!==0||Dt.isNegativeZero(n))}var jd=new Vt("tag:yaml.org,2002:float",{kind:"scalar",resolve:og,construct:ag,predicate:hg,represent:cg,defaultStyle:"lowercase"}),Qd=Yd.extend({implicit:[Zd,Jd,Kd,jd]}),eu=Qd,tu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),nu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function dg(n){return n===null?!1:tu.exec(n)!==null||nu.exec(n)!==null}function ug(n){var e,t,i,r,s,o,a,c=0,l=null,h,d,u;if(e=tu.exec(n),e===null&&(e=nu.exec(n)),e===null)throw new Error("Date resolve error");if(t=+e[1],i=+e[2]-1,r=+e[3],!e[4])return new Date(Date.UTC(t,i,r));if(s=+e[4],o=+e[5],a=+e[6],e[7]){for(c=e[7].slice(0,3);c.length<3;)c+="0";c=+c}return e[9]&&(h=+e[10],d=+(e[11]||0),l=(h*60+d)*6e4,e[9]==="-"&&(l=-l)),u=new Date(Date.UTC(t,i,r,s,o,a,c)),l&&u.setTime(u.getTime()-l),u}function fg(n){return n.toISOString()}var iu=new Vt("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:dg,construct:ug,instanceOf:Date,represent:fg});function pg(n){return n==="<<"||n===null}var ru=new Vt("tag:yaml.org,2002:merge",{kind:"scalar",resolve:pg}),hc=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function mg(n){if(n===null)return!1;var e,t,i=0,r=n.length,s=hc;for(t=0;t<r;t++)if(e=s.indexOf(n.charAt(t)),!(e>64)){if(e<0)return!1;i+=6}return i%8===0}function gg(n){var e,t,i=n.replace(/[\r\n=]/g,""),r=i.length,s=hc,o=0,a=[];for(e=0;e<r;e++)e%4===0&&e&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|s.indexOf(i.charAt(e));return t=r%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),new Uint8Array(a)}function _g(n){var e="",t=0,i,r,s=n.length,o=hc;for(i=0;i<s;i++)i%3===0&&i&&(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]),t=(t<<8)+n[i];return r=s%3,r===0?(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]):r===2?(e+=o[t>>10&63],e+=o[t>>4&63],e+=o[t<<2&63],e+=o[64]):r===1&&(e+=o[t>>2&63],e+=o[t<<4&63],e+=o[64],e+=o[64]),e}function xg(n){return Object.prototype.toString.call(n)==="[object Uint8Array]"}var su=new Vt("tag:yaml.org,2002:binary",{kind:"scalar",resolve:mg,construct:gg,predicate:xg,represent:_g}),yg=Object.prototype.hasOwnProperty,vg=Object.prototype.toString;function bg(n){if(n===null)return!0;var e=[],t,i,r,s,o,a=n;for(t=0,i=a.length;t<i;t+=1){if(r=a[t],o=!1,vg.call(r)!=="[object Object]")return!1;for(s in r)if(yg.call(r,s))if(!o)o=!0;else return!1;if(!o)return!1;if(e.indexOf(s)===-1)e.push(s);else return!1}return!0}function Mg(n){return n!==null?n:[]}var ou=new Vt("tag:yaml.org,2002:omap",{kind:"sequence",resolve:bg,construct:Mg}),Sg=Object.prototype.toString;function wg(n){if(n===null)return!0;var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1){if(i=o[e],Sg.call(i)!=="[object Object]"||(r=Object.keys(i),r.length!==1))return!1;s[e]=[r[0],i[r[0]]]}return!0}function Eg(n){if(n===null)return[];var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1)i=o[e],r=Object.keys(i),s[e]=[r[0],i[r[0]]];return s}var au=new Vt("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:wg,construct:Eg}),Ag=Object.prototype.hasOwnProperty;function Tg(n){if(n===null)return!0;var e,t=n;for(e in t)if(Ag.call(t,e)&&t[e]!==null)return!1;return!0}function Cg(n){return n!==null?n:{}}var lu=new Vt("tag:yaml.org,2002:set",{kind:"mapping",resolve:Tg,construct:Cg}),dc=eu.extend({implicit:[iu,ru],explicit:[su,ou,au,lu]}),bi=Object.prototype.hasOwnProperty,wo=1,cu=2,hu=3,Eo=4,rc=1,Ig=2,Cd=3,Rg=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,Pg=/[\x85\u2028\u2029]/,Lg=/[,\[\]\{\}]/,du=/^(?:!|!!|![a-z\-]+!)$/i,uu=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Id(n){return Object.prototype.toString.call(n)}function Gn(n){return n===10||n===13}function Gi(n){return n===9||n===32}function ln(n){return n===9||n===32||n===10||n===13}function hr(n){return n===44||n===91||n===93||n===123||n===125}function Ng(n){var e;return 48<=n&&n<=57?n-48:(e=n|32,97<=e&&e<=102?e-97+10:-1)}function Dg(n){return n===120?2:n===117?4:n===85?8:0}function Fg(n){return 48<=n&&n<=57?n-48:-1}function Rd(n){return n===48?"\0":n===97?"\x07":n===98?"\b":n===116||n===9?"	":n===110?`
`:n===118?"\v":n===102?"\f":n===114?"\r":n===101?"\x1B":n===32?" ":n===34?'"':n===47?"/":n===92?"\\":n===78?"\x85":n===95?"\xA0":n===76?"\u2028":n===80?"\u2029":""}function Ug(n){return n<=65535?String.fromCharCode(n):String.fromCharCode((n-65536>>10)+55296,(n-65536&1023)+56320)}function fu(n,e,t){e==="__proto__"?Object.defineProperty(n,e,{configurable:!0,enumerable:!0,writable:!0,value:t}):n[e]=t}var pu=new Array(256),mu=new Array(256);for(Vi=0;Vi<256;Vi++)pu[Vi]=Rd(Vi)?1:0,mu[Vi]=Rd(Vi);var Vi;function Og(n,e){this.input=n,this.filename=e.filename||null,this.schema=e.schema||dc,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=n.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function gu(n,e){var t={name:n.filename,buffer:n.input.slice(0,-1),position:n.position,line:n.line,column:n.position-n.lineStart};return t.snippet=Hm(t),new tn(e,t)}function He(n,e){throw gu(n,e)}function Ao(n,e){n.onWarning&&n.onWarning.call(null,gu(n,e))}var Pd={YAML:function(e,t,i){var r,s,o;e.version!==null&&He(e,"duplication of %YAML directive"),i.length!==1&&He(e,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(i[0]),r===null&&He(e,"ill-formed argument of the YAML directive"),s=parseInt(r[1],10),o=parseInt(r[2],10),s!==1&&He(e,"unacceptable YAML version of the document"),e.version=i[0],e.checkLineBreaks=o<2,o!==1&&o!==2&&Ao(e,"unsupported YAML version of the document")},TAG:function(e,t,i){var r,s;i.length!==2&&He(e,"TAG directive accepts exactly two arguments"),r=i[0],s=i[1],du.test(r)||He(e,"ill-formed tag handle (first argument) of the TAG directive"),bi.call(e.tagMap,r)&&He(e,'there is a previously declared suffix for "'+r+'" tag handle'),uu.test(s)||He(e,"ill-formed tag prefix (second argument) of the TAG directive");try{s=decodeURIComponent(s)}catch{He(e,"tag prefix is malformed: "+s)}e.tagMap[r]=s}};function vi(n,e,t,i){var r,s,o,a;if(e<t){if(a=n.input.slice(e,t),i)for(r=0,s=a.length;r<s;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||He(n,"expected valid JSON character");else Rg.test(a)&&He(n,"the stream contains non-printable characters");n.result+=a}}function Ld(n,e,t,i){var r,s,o,a;for(Dt.isObject(t)||He(n,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(t),o=0,a=r.length;o<a;o+=1)s=r[o],bi.call(e,s)||(fu(e,s,t[s]),i[s]=!0)}function dr(n,e,t,i,r,s,o,a,c){var l,h;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),l=0,h=r.length;l<h;l+=1)Array.isArray(r[l])&&He(n,"nested arrays are not supported inside keys"),typeof r=="object"&&Id(r[l])==="[object Object]"&&(r[l]="[object Object]");if(typeof r=="object"&&Id(r)==="[object Object]"&&(r="[object Object]"),r=String(r),e===null&&(e={}),i==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(l=0,h=s.length;l<h;l+=1)Ld(n,e,s[l],t);else Ld(n,e,s,t);else!n.json&&!bi.call(t,r)&&bi.call(e,r)&&(n.line=o||n.line,n.lineStart=a||n.lineStart,n.position=c||n.position,He(n,"duplicated mapping key")),fu(e,r,s),delete t[r];return e}function uc(n){var e;e=n.input.charCodeAt(n.position),e===10?n.position++:e===13?(n.position++,n.input.charCodeAt(n.position)===10&&n.position++):He(n,"a line break is expected"),n.line+=1,n.lineStart=n.position,n.firstTabInLine=-1}function Lt(n,e,t){for(var i=0,r=n.input.charCodeAt(n.position);r!==0;){for(;Gi(r);)r===9&&n.firstTabInLine===-1&&(n.firstTabInLine=n.position),r=n.input.charCodeAt(++n.position);if(e&&r===35)do r=n.input.charCodeAt(++n.position);while(r!==10&&r!==13&&r!==0);if(Gn(r))for(uc(n),r=n.input.charCodeAt(n.position),i++,n.lineIndent=0;r===32;)n.lineIndent++,r=n.input.charCodeAt(++n.position);else break}return t!==-1&&i!==0&&n.lineIndent<t&&Ao(n,"deficient indentation"),i}function Io(n){var e=n.position,t;return t=n.input.charCodeAt(e),!!((t===45||t===46)&&t===n.input.charCodeAt(e+1)&&t===n.input.charCodeAt(e+2)&&(e+=3,t=n.input.charCodeAt(e),t===0||ln(t)))}function fc(n,e){e===1?n.result+=" ":e>1&&(n.result+=Dt.repeat(`
`,e-1))}function Bg(n,e,t){var i,r,s,o,a,c,l,h,d=n.kind,u=n.result,f;if(f=n.input.charCodeAt(n.position),ln(f)||hr(f)||f===35||f===38||f===42||f===33||f===124||f===62||f===39||f===34||f===37||f===64||f===96||(f===63||f===45)&&(r=n.input.charCodeAt(n.position+1),ln(r)||t&&hr(r)))return!1;for(n.kind="scalar",n.result="",s=o=n.position,a=!1;f!==0;){if(f===58){if(r=n.input.charCodeAt(n.position+1),ln(r)||t&&hr(r))break}else if(f===35){if(i=n.input.charCodeAt(n.position-1),ln(i))break}else{if(n.position===n.lineStart&&Io(n)||t&&hr(f))break;if(Gn(f))if(c=n.line,l=n.lineStart,h=n.lineIndent,Lt(n,!1,-1),n.lineIndent>=e){a=!0,f=n.input.charCodeAt(n.position);continue}else{n.position=o,n.line=c,n.lineStart=l,n.lineIndent=h;break}}a&&(vi(n,s,o,!1),fc(n,n.line-c),s=o=n.position,a=!1),Gi(f)||(o=n.position+1),f=n.input.charCodeAt(++n.position)}return vi(n,s,o,!1),n.result?!0:(n.kind=d,n.result=u,!1)}function kg(n,e){var t,i,r;if(t=n.input.charCodeAt(n.position),t!==39)return!1;for(n.kind="scalar",n.result="",n.position++,i=r=n.position;(t=n.input.charCodeAt(n.position))!==0;)if(t===39)if(vi(n,i,n.position,!0),t=n.input.charCodeAt(++n.position),t===39)i=n.position,n.position++,r=n.position;else return!0;else Gn(t)?(vi(n,i,r,!0),fc(n,Lt(n,!1,e)),i=r=n.position):n.position===n.lineStart&&Io(n)?He(n,"unexpected end of the document within a single quoted scalar"):(n.position++,r=n.position);He(n,"unexpected end of the stream within a single quoted scalar")}function zg(n,e){var t,i,r,s,o,a;if(a=n.input.charCodeAt(n.position),a!==34)return!1;for(n.kind="scalar",n.result="",n.position++,t=i=n.position;(a=n.input.charCodeAt(n.position))!==0;){if(a===34)return vi(n,t,n.position,!0),n.position++,!0;if(a===92){if(vi(n,t,n.position,!0),a=n.input.charCodeAt(++n.position),Gn(a))Lt(n,!1,e);else if(a<256&&pu[a])n.result+=mu[a],n.position++;else if((o=Dg(a))>0){for(r=o,s=0;r>0;r--)a=n.input.charCodeAt(++n.position),(o=Ng(a))>=0?s=(s<<4)+o:He(n,"expected hexadecimal character");n.result+=Ug(s),n.position++}else He(n,"unknown escape sequence");t=i=n.position}else Gn(a)?(vi(n,t,i,!0),fc(n,Lt(n,!1,e)),t=i=n.position):n.position===n.lineStart&&Io(n)?He(n,"unexpected end of the document within a double quoted scalar"):(n.position++,i=n.position)}He(n,"unexpected end of the stream within a double quoted scalar")}function Hg(n,e){var t=!0,i,r,s,o=n.tag,a,c=n.anchor,l,h,d,u,f,m=Object.create(null),y,p,g,v;if(v=n.input.charCodeAt(n.position),v===91)h=93,f=!1,a=[];else if(v===123)h=125,f=!0,a={};else return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=a),v=n.input.charCodeAt(++n.position);v!==0;){if(Lt(n,!0,e),v=n.input.charCodeAt(n.position),v===h)return n.position++,n.tag=o,n.anchor=c,n.kind=f?"mapping":"sequence",n.result=a,!0;t?v===44&&He(n,"expected the node content, but found ','"):He(n,"missed comma between flow collection entries"),p=y=g=null,d=u=!1,v===63&&(l=n.input.charCodeAt(n.position+1),ln(l)&&(d=u=!0,n.position++,Lt(n,!0,e))),i=n.line,r=n.lineStart,s=n.position,ur(n,e,wo,!1,!0),p=n.tag,y=n.result,Lt(n,!0,e),v=n.input.charCodeAt(n.position),(u||n.line===i)&&v===58&&(d=!0,v=n.input.charCodeAt(++n.position),Lt(n,!0,e),ur(n,e,wo,!1,!0),g=n.result),f?dr(n,a,m,p,y,g,i,r,s):d?a.push(dr(n,null,m,p,y,g,i,r,s)):a.push(y),Lt(n,!0,e),v=n.input.charCodeAt(n.position),v===44?(t=!0,v=n.input.charCodeAt(++n.position)):t=!1}He(n,"unexpected end of the stream within a flow collection")}function Vg(n,e){var t,i,r=rc,s=!1,o=!1,a=e,c=0,l=!1,h,d;if(d=n.input.charCodeAt(n.position),d===124)i=!1;else if(d===62)i=!0;else return!1;for(n.kind="scalar",n.result="";d!==0;)if(d=n.input.charCodeAt(++n.position),d===43||d===45)rc===r?r=d===43?Cd:Ig:He(n,"repeat of a chomping mode identifier");else if((h=Fg(d))>=0)h===0?He(n,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?He(n,"repeat of an indentation width identifier"):(a=e+h-1,o=!0);else break;if(Gi(d)){do d=n.input.charCodeAt(++n.position);while(Gi(d));if(d===35)do d=n.input.charCodeAt(++n.position);while(!Gn(d)&&d!==0)}for(;d!==0;){for(uc(n),n.lineIndent=0,d=n.input.charCodeAt(n.position);(!o||n.lineIndent<a)&&d===32;)n.lineIndent++,d=n.input.charCodeAt(++n.position);if(!o&&n.lineIndent>a&&(a=n.lineIndent),Gn(d)){c++;continue}if(n.lineIndent<a){r===Cd?n.result+=Dt.repeat(`
`,s?1+c:c):r===rc&&s&&(n.result+=`
`);break}for(i?Gi(d)?(l=!0,n.result+=Dt.repeat(`
`,s?1+c:c)):l?(l=!1,n.result+=Dt.repeat(`
`,c+1)):c===0?s&&(n.result+=" "):n.result+=Dt.repeat(`
`,c):n.result+=Dt.repeat(`
`,s?1+c:c),s=!0,o=!0,c=0,t=n.position;!Gn(d)&&d!==0;)d=n.input.charCodeAt(++n.position);vi(n,t,n.position,!1)}return!0}function Nd(n,e){var t,i=n.tag,r=n.anchor,s=[],o,a=!1,c;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=s),c=n.input.charCodeAt(n.position);c!==0&&(n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,He(n,"tab characters must not be used in indentation")),!(c!==45||(o=n.input.charCodeAt(n.position+1),!ln(o))));){if(a=!0,n.position++,Lt(n,!0,-1)&&n.lineIndent<=e){s.push(null),c=n.input.charCodeAt(n.position);continue}if(t=n.line,ur(n,e,hu,!1,!0),s.push(n.result),Lt(n,!0,-1),c=n.input.charCodeAt(n.position),(n.line===t||n.lineIndent>e)&&c!==0)He(n,"bad indentation of a sequence entry");else if(n.lineIndent<e)break}return a?(n.tag=i,n.anchor=r,n.kind="sequence",n.result=s,!0):!1}function Gg(n,e,t){var i,r,s,o,a,c,l=n.tag,h=n.anchor,d={},u=Object.create(null),f=null,m=null,y=null,p=!1,g=!1,v;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=d),v=n.input.charCodeAt(n.position);v!==0;){if(!p&&n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,He(n,"tab characters must not be used in indentation")),i=n.input.charCodeAt(n.position+1),s=n.line,(v===63||v===58)&&ln(i))v===63?(p&&(dr(n,d,u,f,m,null,o,a,c),f=m=y=null),g=!0,p=!0,r=!0):p?(p=!1,r=!0):He(n,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),n.position+=1,v=i;else{if(o=n.line,a=n.lineStart,c=n.position,!ur(n,t,cu,!1,!0))break;if(n.line===s){for(v=n.input.charCodeAt(n.position);Gi(v);)v=n.input.charCodeAt(++n.position);if(v===58)v=n.input.charCodeAt(++n.position),ln(v)||He(n,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(dr(n,d,u,f,m,null,o,a,c),f=m=y=null),g=!0,p=!1,r=!1,f=n.tag,m=n.result;else if(g)He(n,"can not read an implicit mapping pair; a colon is missed");else return n.tag=l,n.anchor=h,!0}else if(g)He(n,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.tag=l,n.anchor=h,!0}if((n.line===s||n.lineIndent>e)&&(p&&(o=n.line,a=n.lineStart,c=n.position),ur(n,e,Eo,!0,r)&&(p?m=n.result:y=n.result),p||(dr(n,d,u,f,m,y,o,a,c),f=m=y=null),Lt(n,!0,-1),v=n.input.charCodeAt(n.position)),(n.line===s||n.lineIndent>e)&&v!==0)He(n,"bad indentation of a mapping entry");else if(n.lineIndent<e)break}return p&&dr(n,d,u,f,m,null,o,a,c),g&&(n.tag=l,n.anchor=h,n.kind="mapping",n.result=d),g}function Wg(n){var e,t=!1,i=!1,r,s,o;if(o=n.input.charCodeAt(n.position),o!==33)return!1;if(n.tag!==null&&He(n,"duplication of a tag property"),o=n.input.charCodeAt(++n.position),o===60?(t=!0,o=n.input.charCodeAt(++n.position)):o===33?(i=!0,r="!!",o=n.input.charCodeAt(++n.position)):r="!",e=n.position,t){do o=n.input.charCodeAt(++n.position);while(o!==0&&o!==62);n.position<n.length?(s=n.input.slice(e,n.position),o=n.input.charCodeAt(++n.position)):He(n,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!ln(o);)o===33&&(i?He(n,"tag suffix cannot contain exclamation marks"):(r=n.input.slice(e-1,n.position+1),du.test(r)||He(n,"named tag handle cannot contain such characters"),i=!0,e=n.position+1)),o=n.input.charCodeAt(++n.position);s=n.input.slice(e,n.position),Lg.test(s)&&He(n,"tag suffix cannot contain flow indicator characters")}s&&!uu.test(s)&&He(n,"tag name cannot contain such characters: "+s);try{s=decodeURIComponent(s)}catch{He(n,"tag name is malformed: "+s)}return t?n.tag=s:bi.call(n.tagMap,r)?n.tag=n.tagMap[r]+s:r==="!"?n.tag="!"+s:r==="!!"?n.tag="tag:yaml.org,2002:"+s:He(n,'undeclared tag handle "'+r+'"'),!0}function $g(n){var e,t;if(t=n.input.charCodeAt(n.position),t!==38)return!1;for(n.anchor!==null&&He(n,"duplication of an anchor property"),t=n.input.charCodeAt(++n.position),e=n.position;t!==0&&!ln(t)&&!hr(t);)t=n.input.charCodeAt(++n.position);return n.position===e&&He(n,"name of an anchor node must contain at least one character"),n.anchor=n.input.slice(e,n.position),!0}function Xg(n){var e,t,i;if(i=n.input.charCodeAt(n.position),i!==42)return!1;for(i=n.input.charCodeAt(++n.position),e=n.position;i!==0&&!ln(i)&&!hr(i);)i=n.input.charCodeAt(++n.position);return n.position===e&&He(n,"name of an alias node must contain at least one character"),t=n.input.slice(e,n.position),bi.call(n.anchorMap,t)||He(n,'unidentified alias "'+t+'"'),n.result=n.anchorMap[t],Lt(n,!0,-1),!0}function ur(n,e,t,i,r){var s,o,a,c=1,l=!1,h=!1,d,u,f,m,y,p;if(n.listener!==null&&n.listener("open",n),n.tag=null,n.anchor=null,n.kind=null,n.result=null,s=o=a=Eo===t||hu===t,i&&Lt(n,!0,-1)&&(l=!0,n.lineIndent>e?c=1:n.lineIndent===e?c=0:n.lineIndent<e&&(c=-1)),c===1)for(;Wg(n)||$g(n);)Lt(n,!0,-1)?(l=!0,a=s,n.lineIndent>e?c=1:n.lineIndent===e?c=0:n.lineIndent<e&&(c=-1)):a=!1;if(a&&(a=l||r),(c===1||Eo===t)&&(wo===t||cu===t?y=e:y=e+1,p=n.position-n.lineStart,c===1?a&&(Nd(n,p)||Gg(n,p,y))||Hg(n,y)?h=!0:(o&&Vg(n,y)||kg(n,y)||zg(n,y)?h=!0:Xg(n)?(h=!0,(n.tag!==null||n.anchor!==null)&&He(n,"alias node should not have any properties")):Bg(n,y,wo===t)&&(h=!0,n.tag===null&&(n.tag="?")),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):c===0&&(h=a&&Nd(n,p))),n.tag===null)n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);else if(n.tag==="?"){for(n.result!==null&&n.kind!=="scalar"&&He(n,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+n.kind+'"'),d=0,u=n.implicitTypes.length;d<u;d+=1)if(m=n.implicitTypes[d],m.resolve(n.result)){n.result=m.construct(n.result),n.tag=m.tag,n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);break}}else if(n.tag!=="!"){if(bi.call(n.typeMap[n.kind||"fallback"],n.tag))m=n.typeMap[n.kind||"fallback"][n.tag];else for(m=null,f=n.typeMap.multi[n.kind||"fallback"],d=0,u=f.length;d<u;d+=1)if(n.tag.slice(0,f[d].tag.length)===f[d].tag){m=f[d];break}m||He(n,"unknown tag !<"+n.tag+">"),n.result!==null&&m.kind!==n.kind&&He(n,"unacceptable node kind for !<"+n.tag+'> tag; it should be "'+m.kind+'", not "'+n.kind+'"'),m.resolve(n.result,n.tag)?(n.result=m.construct(n.result,n.tag),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):He(n,"cannot resolve a node with !<"+n.tag+"> explicit tag")}return n.listener!==null&&n.listener("close",n),n.tag!==null||n.anchor!==null||h}function qg(n){var e=n.position,t,i,r,s=!1,o;for(n.version=null,n.checkLineBreaks=n.legacy,n.tagMap=Object.create(null),n.anchorMap=Object.create(null);(o=n.input.charCodeAt(n.position))!==0&&(Lt(n,!0,-1),o=n.input.charCodeAt(n.position),!(n.lineIndent>0||o!==37));){for(s=!0,o=n.input.charCodeAt(++n.position),t=n.position;o!==0&&!ln(o);)o=n.input.charCodeAt(++n.position);for(i=n.input.slice(t,n.position),r=[],i.length<1&&He(n,"directive name must not be less than one character in length");o!==0;){for(;Gi(o);)o=n.input.charCodeAt(++n.position);if(o===35){do o=n.input.charCodeAt(++n.position);while(o!==0&&!Gn(o));break}if(Gn(o))break;for(t=n.position;o!==0&&!ln(o);)o=n.input.charCodeAt(++n.position);r.push(n.input.slice(t,n.position))}o!==0&&uc(n),bi.call(Pd,i)?Pd[i](n,i,r):Ao(n,'unknown document directive "'+i+'"')}if(Lt(n,!0,-1),n.lineIndent===0&&n.input.charCodeAt(n.position)===45&&n.input.charCodeAt(n.position+1)===45&&n.input.charCodeAt(n.position+2)===45?(n.position+=3,Lt(n,!0,-1)):s&&He(n,"directives end mark is expected"),ur(n,n.lineIndent-1,Eo,!1,!0),Lt(n,!0,-1),n.checkLineBreaks&&Pg.test(n.input.slice(e,n.position))&&Ao(n,"non-ASCII line breaks are interpreted as content"),n.documents.push(n.result),n.position===n.lineStart&&Io(n)){n.input.charCodeAt(n.position)===46&&(n.position+=3,Lt(n,!0,-1));return}if(n.position<n.length-1)He(n,"end of the stream or a document separator is expected");else return}function _u(n,e){n=String(n),e=e||{},n.length!==0&&(n.charCodeAt(n.length-1)!==10&&n.charCodeAt(n.length-1)!==13&&(n+=`
`),n.charCodeAt(0)===65279&&(n=n.slice(1)));var t=new Og(n,e),i=n.indexOf("\0");for(i!==-1&&(t.position=i,He(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)qg(t);return t.documents}function Yg(n,e,t){e!==null&&typeof e=="object"&&typeof t>"u"&&(t=e,e=null);var i=_u(n,t);if(typeof e!="function")return i;for(var r=0,s=i.length;r<s;r+=1)e(i[r])}function Zg(n,e){var t=_u(n,e);if(t.length!==0){if(t.length===1)return t[0];throw new tn("expected a single document in the stream, but found more")}}var Jg=Yg,Kg=Zg,xu={loadAll:Jg,load:Kg},yu=Object.prototype.toString,vu=Object.prototype.hasOwnProperty,pc=65279,jg=9,hs=10,Qg=13,e0=32,t0=33,n0=34,oc=35,i0=37,r0=38,s0=39,o0=42,bu=44,a0=45,To=58,l0=61,c0=62,h0=63,d0=64,Mu=91,Su=93,u0=96,wu=123,f0=124,Eu=125,Yt={};Yt[0]="\\0";Yt[7]="\\a";Yt[8]="\\b";Yt[9]="\\t";Yt[10]="\\n";Yt[11]="\\v";Yt[12]="\\f";Yt[13]="\\r";Yt[27]="\\e";Yt[34]='\\"';Yt[92]="\\\\";Yt[133]="\\N";Yt[160]="\\_";Yt[8232]="\\L";Yt[8233]="\\P";var p0=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],m0=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function g0(n,e){var t,i,r,s,o,a,c;if(e===null)return{};for(t={},i=Object.keys(e),r=0,s=i.length;r<s;r+=1)o=i[r],a=String(e[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),c=n.compiledTypeMap.fallback[o],c&&vu.call(c.styleAliases,a)&&(a=c.styleAliases[a]),t[o]=a;return t}function _0(n){var e,t,i;if(e=n.toString(16).toUpperCase(),n<=255)t="x",i=2;else if(n<=65535)t="u",i=4;else if(n<=4294967295)t="U",i=8;else throw new tn("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Dt.repeat("0",i-e.length)+e}var x0=1,ds=2;function y0(n){this.schema=n.schema||dc,this.indent=Math.max(1,n.indent||2),this.noArrayIndent=n.noArrayIndent||!1,this.skipInvalid=n.skipInvalid||!1,this.flowLevel=Dt.isNothing(n.flowLevel)?-1:n.flowLevel,this.styleMap=g0(this.schema,n.styles||null),this.sortKeys=n.sortKeys||!1,this.lineWidth=n.lineWidth||80,this.noRefs=n.noRefs||!1,this.noCompatMode=n.noCompatMode||!1,this.condenseFlow=n.condenseFlow||!1,this.quotingType=n.quotingType==='"'?ds:x0,this.forceQuotes=n.forceQuotes||!1,this.replacer=typeof n.replacer=="function"?n.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Dd(n,e){for(var t=Dt.repeat(" ",e),i=0,r=-1,s="",o,a=n.length;i<a;)r=n.indexOf(`
`,i),r===-1?(o=n.slice(i),i=a):(o=n.slice(i,r+1),i=r+1),o.length&&o!==`
`&&(s+=t),s+=o;return s}function ac(n,e){return`
`+Dt.repeat(" ",n.indent*e)}function v0(n,e){var t,i,r;for(t=0,i=n.implicitTypes.length;t<i;t+=1)if(r=n.implicitTypes[t],r.resolve(e))return!0;return!1}function Co(n){return n===e0||n===jg}function us(n){return 32<=n&&n<=126||161<=n&&n<=55295&&n!==8232&&n!==8233||57344<=n&&n<=65533&&n!==pc||65536<=n&&n<=1114111}function Fd(n){return us(n)&&n!==pc&&n!==Qg&&n!==hs}function Ud(n,e,t){var i=Fd(n),r=i&&!Co(n);return(t?i:i&&n!==bu&&n!==Mu&&n!==Su&&n!==wu&&n!==Eu)&&n!==oc&&!(e===To&&!r)||Fd(e)&&!Co(e)&&n===oc||e===To&&r}function b0(n){return us(n)&&n!==pc&&!Co(n)&&n!==a0&&n!==h0&&n!==To&&n!==bu&&n!==Mu&&n!==Su&&n!==wu&&n!==Eu&&n!==oc&&n!==r0&&n!==o0&&n!==t0&&n!==f0&&n!==l0&&n!==c0&&n!==s0&&n!==n0&&n!==i0&&n!==d0&&n!==u0}function M0(n){return!Co(n)&&n!==To}function ls(n,e){var t=n.charCodeAt(e),i;return t>=55296&&t<=56319&&e+1<n.length&&(i=n.charCodeAt(e+1),i>=56320&&i<=57343)?(t-55296)*1024+i-56320+65536:t}function Au(n){var e=/^\n* /;return e.test(n)}var Tu=1,lc=2,Cu=3,Iu=4,cr=5;function S0(n,e,t,i,r,s,o,a){var c,l=0,h=null,d=!1,u=!1,f=i!==-1,m=-1,y=b0(ls(n,0))&&M0(ls(n,n.length-1));if(e||o)for(c=0;c<n.length;l>=65536?c+=2:c++){if(l=ls(n,c),!us(l))return cr;y=y&&Ud(l,h,a),h=l}else{for(c=0;c<n.length;l>=65536?c+=2:c++){if(l=ls(n,c),l===hs)d=!0,f&&(u=u||c-m-1>i&&n[m+1]!==" ",m=c);else if(!us(l))return cr;y=y&&Ud(l,h,a),h=l}u=u||f&&c-m-1>i&&n[m+1]!==" "}return!d&&!u?y&&!o&&!r(n)?Tu:s===ds?cr:lc:t>9&&Au(n)?cr:o?s===ds?cr:lc:u?Iu:Cu}function w0(n,e,t,i,r){n.dump=(function(){if(e.length===0)return n.quotingType===ds?'""':"''";if(!n.noCompatMode&&(p0.indexOf(e)!==-1||m0.test(e)))return n.quotingType===ds?'"'+e+'"':"'"+e+"'";var s=n.indent*Math.max(1,t),o=n.lineWidth===-1?-1:Math.max(Math.min(n.lineWidth,40),n.lineWidth-s),a=i||n.flowLevel>-1&&t>=n.flowLevel;function c(l){return v0(n,l)}switch(S0(e,a,n.indent,o,c,n.quotingType,n.forceQuotes&&!i,r)){case Tu:return e;case lc:return"'"+e.replace(/'/g,"''")+"'";case Cu:return"|"+Od(e,n.indent)+Bd(Dd(e,s));case Iu:return">"+Od(e,n.indent)+Bd(Dd(E0(e,o),s));case cr:return'"'+A0(e)+'"';default:throw new tn("impossible error: invalid scalar style")}})()}function Od(n,e){var t=Au(n)?String(e):"",i=n[n.length-1]===`
`,r=i&&(n[n.length-2]===`
`||n===`
`),s=r?"+":i?"":"-";return t+s+`
`}function Bd(n){return n[n.length-1]===`
`?n.slice(0,-1):n}function E0(n,e){for(var t=/(\n+)([^\n]*)/g,i=(function(){var l=n.indexOf(`
`);return l=l!==-1?l:n.length,t.lastIndex=l,kd(n.slice(0,l),e)})(),r=n[0]===`
`||n[0]===" ",s,o;o=t.exec(n);){var a=o[1],c=o[2];s=c[0]===" ",i+=a+(!r&&!s&&c!==""?`
`:"")+kd(c,e),r=s}return i}function kd(n,e){if(n===""||n[0]===" ")return n;for(var t=/ [^ ]/g,i,r=0,s,o=0,a=0,c="";i=t.exec(n);)a=i.index,a-r>e&&(s=o>r?o:a,c+=`
`+n.slice(r,s),r=s+1),o=a;return c+=`
`,n.length-r>e&&o>r?c+=n.slice(r,o)+`
`+n.slice(o+1):c+=n.slice(r),c.slice(1)}function A0(n){for(var e="",t=0,i,r=0;r<n.length;t>=65536?r+=2:r++)t=ls(n,r),i=Yt[t],!i&&us(t)?(e+=n[r],t>=65536&&(e+=n[r+1])):e+=i||_0(t);return e}function T0(n,e,t){var i="",r=n.tag,s,o,a;for(s=0,o=t.length;s<o;s+=1)a=t[s],n.replacer&&(a=n.replacer.call(t,String(s),a)),(ii(n,e,a,!1,!1)||typeof a>"u"&&ii(n,e,null,!1,!1))&&(i!==""&&(i+=","+(n.condenseFlow?"":" ")),i+=n.dump);n.tag=r,n.dump="["+i+"]"}function zd(n,e,t,i){var r="",s=n.tag,o,a,c;for(o=0,a=t.length;o<a;o+=1)c=t[o],n.replacer&&(c=n.replacer.call(t,String(o),c)),(ii(n,e+1,c,!0,!0,!1,!0)||typeof c>"u"&&ii(n,e+1,null,!0,!0,!1,!0))&&((!i||r!=="")&&(r+=ac(n,e)),n.dump&&hs===n.dump.charCodeAt(0)?r+="-":r+="- ",r+=n.dump);n.tag=s,n.dump=r||"[]"}function C0(n,e,t){var i="",r=n.tag,s=Object.keys(t),o,a,c,l,h;for(o=0,a=s.length;o<a;o+=1)h="",i!==""&&(h+=", "),n.condenseFlow&&(h+='"'),c=s[o],l=t[c],n.replacer&&(l=n.replacer.call(t,c,l)),ii(n,e,c,!1,!1)&&(n.dump.length>1024&&(h+="? "),h+=n.dump+(n.condenseFlow?'"':"")+":"+(n.condenseFlow?"":" "),ii(n,e,l,!1,!1)&&(h+=n.dump,i+=h));n.tag=r,n.dump="{"+i+"}"}function I0(n,e,t,i){var r="",s=n.tag,o=Object.keys(t),a,c,l,h,d,u;if(n.sortKeys===!0)o.sort();else if(typeof n.sortKeys=="function")o.sort(n.sortKeys);else if(n.sortKeys)throw new tn("sortKeys must be a boolean or a function");for(a=0,c=o.length;a<c;a+=1)u="",(!i||r!=="")&&(u+=ac(n,e)),l=o[a],h=t[l],n.replacer&&(h=n.replacer.call(t,l,h)),ii(n,e+1,l,!0,!0,!0)&&(d=n.tag!==null&&n.tag!=="?"||n.dump&&n.dump.length>1024,d&&(n.dump&&hs===n.dump.charCodeAt(0)?u+="?":u+="? "),u+=n.dump,d&&(u+=ac(n,e)),ii(n,e+1,h,!0,d)&&(n.dump&&hs===n.dump.charCodeAt(0)?u+=":":u+=": ",u+=n.dump,r+=u));n.tag=s,n.dump=r||"{}"}function Hd(n,e,t){var i,r,s,o,a,c;for(r=t?n.explicitTypes:n.implicitTypes,s=0,o=r.length;s<o;s+=1)if(a=r[s],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof e=="object"&&e instanceof a.instanceOf)&&(!a.predicate||a.predicate(e))){if(t?a.multi&&a.representName?n.tag=a.representName(e):n.tag=a.tag:n.tag="?",a.represent){if(c=n.styleMap[a.tag]||a.defaultStyle,yu.call(a.represent)==="[object Function]")i=a.represent(e,c);else if(vu.call(a.represent,c))i=a.represent[c](e,c);else throw new tn("!<"+a.tag+'> tag resolver accepts not "'+c+'" style');n.dump=i}return!0}return!1}function ii(n,e,t,i,r,s,o){n.tag=null,n.dump=t,Hd(n,t,!1)||Hd(n,t,!0);var a=yu.call(n.dump),c=i,l;i&&(i=n.flowLevel<0||n.flowLevel>e);var h=a==="[object Object]"||a==="[object Array]",d,u;if(h&&(d=n.duplicates.indexOf(t),u=d!==-1),(n.tag!==null&&n.tag!=="?"||u||n.indent!==2&&e>0)&&(r=!1),u&&n.usedDuplicates[d])n.dump="*ref_"+d;else{if(h&&u&&!n.usedDuplicates[d]&&(n.usedDuplicates[d]=!0),a==="[object Object]")i&&Object.keys(n.dump).length!==0?(I0(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(C0(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object Array]")i&&n.dump.length!==0?(n.noArrayIndent&&!o&&e>0?zd(n,e-1,n.dump,r):zd(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(T0(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object String]")n.tag!=="?"&&w0(n,n.dump,e,s,c);else{if(a==="[object Undefined]")return!1;if(n.skipInvalid)return!1;throw new tn("unacceptable kind of an object to dump "+a)}n.tag!==null&&n.tag!=="?"&&(l=encodeURI(n.tag[0]==="!"?n.tag.slice(1):n.tag).replace(/!/g,"%21"),n.tag[0]==="!"?l="!"+l:l.slice(0,18)==="tag:yaml.org,2002:"?l="!!"+l.slice(18):l="!<"+l+">",n.dump=l+" "+n.dump)}return!0}function R0(n,e){var t=[],i=[],r,s;for(cc(n,t,i),r=0,s=i.length;r<s;r+=1)e.duplicates.push(t[i[r]]);e.usedDuplicates=new Array(s)}function cc(n,e,t){var i,r,s;if(n!==null&&typeof n=="object")if(r=e.indexOf(n),r!==-1)t.indexOf(r)===-1&&t.push(r);else if(e.push(n),Array.isArray(n))for(r=0,s=n.length;r<s;r+=1)cc(n[r],e,t);else for(i=Object.keys(n),r=0,s=i.length;r<s;r+=1)cc(n[i[r]],e,t)}function P0(n,e){e=e||{};var t=new y0(e);t.noRefs||R0(n,t);var i=n;return t.replacer&&(i=t.replacer.call({"":i},"",i)),ii(t,0,i,!0,!0)?t.dump+`
`:""}var L0=P0,N0={dump:L0};function mc(n,e){return function(){throw new Error("Function yaml."+n+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var D0=Vt,F0=Wd,U0=Yd,O0=Qd,B0=eu,k0=dc,z0=xu.load,H0=xu.loadAll,V0=N0.dump,G0=tn,W0={binary:su,float:jd,map:qd,null:Zd,pairs:au,set:lu,timestamp:iu,bool:Jd,int:Kd,merge:ru,omap:ou,seq:Xd,str:$d},$0=mc("safeLoad","load"),X0=mc("safeLoadAll","loadAll"),q0=mc("safeDump","dump"),fs={Type:D0,Schema:F0,FAILSAFE_SCHEMA:U0,JSON_SCHEMA:O0,CORE_SCHEMA:B0,DEFAULT_SCHEMA:k0,load:z0,loadAll:H0,dump:V0,YAMLException:G0,types:W0,safeLoad:$0,safeLoadAll:X0,safeDump:q0};function Y0(n,e={}){if(typeof n!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??pt.maxFileBytes;if(t>i)throw new Error(`YAML file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=fs.load(n,{schema:fs.JSON_SCHEMA})}catch(c){throw new Error(`Invalid YAML syntax: ${c.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let s=as(r),o=e.migrateLegacy!==!1?Mo(s):s,a=en(o);return{plan:o,validation:a}}function Ru(n){return fs.dump(n,{schema:fs.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function Pu(n,e={}){if(typeof n!="string")throw new Error("Plan input must be a string.");let t=n.trim();if(t.startsWith("{"))try{let r=JSON.parse(t),s=as(r),o=e.migrateLegacy!==!1?Mo(s):s;return{format:"json",plan:o,validation:en(o)}}catch{}return{format:"yaml",...Y0(n,e)}}var ff=0,th=1,pf=2;var Ks=1,Ha=2,qr=3,Kn=0,on=1,jn=2,Qn=0,Yr=1,nh=2,ih=3,rh=4,mf=5;var Ki=100,gf=101,_f=102,xf=103,yf=104,vf=200,bf=201,Mf=202,Sf=203,sh=204,oh=205,wf=206,Ef=207,Af=208,Tf=209,Cf=210,If=211,Rf=212,Pf=213,Lf=214,ra=0,sa=1,oa=2,Ir=3,aa=4,la=5,ca=6,ha=7,ah=0,Nf=1,Df=2,Nn=0,lh=1,ch=2,hh=3,js=4,dh=5,uh=6,fh=7;var ph=300,Ni=301,ji=302,Va=303,Ga=304,Qs=306,Rr=1e3,$n=1001,da=1002,kt=1003,Ff=1004;var eo=1005;var $t=1006,Wa=1007;var Di=1008;var dn=1009,mh=1010,gh=1011,Zr=1012,$a=1013,Dn=1014,Fn=1015,Un=1016,Xa=1017,qa=1018,Jr=1020,_h=35902,xh=35899,yh=1021,vh=1022,wn=1023,Xn=1026,Fi=1027,bh=1028,Ya=1029,Ui=1030,Za=1031;var Ja=1033,to=33776,no=33777,io=33778,ro=33779,Ka=35840,ja=35841,Qa=35842,el=35843,tl=36196,nl=37492,il=37496,rl=37488,sl=37489,so=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,dl=37812,ul=37813,fl=37814,pl=37815,ml=37816,gl=37817,_l=37818,xl=37819,yl=37820,vl=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,El=36284,oo=36285,Al=36286;var Ss=2300,ua=2301,na=2302,Vc=2303,Gc=2400,Wc=2401,$c=2402;var Uf=3200;var Tl=0,Of=1,On="",Gt="srgb",ws="srgb-linear",Es="linear",mt="srgb";var ia=7680;var Bf=519,kf=512,zf=513,Hf=514,Cl=515,Vf=516,Gf=517,Il=518,Wf=519,$f=35044;var Mh="300 es",Pn=2e3,Pr=2001;function Z0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function J0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function As(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){let n=As("canvas");return n.style.display="block",n}var Lu={},Lr=null;function Sh(...n){let e="THREE."+n.shift();Lr?Lr("log",e,...n):console.log(e,...n)}function qf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=qf(n);let e="THREE."+n.shift();if(Lr)Lr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=qf(n);let e="THREE."+n.shift();if(Lr)Lr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yi(...n){let e=n.join(" ");e in Lu||(Lu[e]=!0,$e(...n))}function Yf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zf={[ra]:sa,[oa]:ca,[aa]:ha,[Ir]:la,[sa]:ra,[ca]:oa,[ha]:aa,[la]:Ir},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,Tr=Math.PI/180,Nr=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function wh(n,e){return(n%e+e)%e}function K0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function j0(n,e,t){return n!==e?(t-n)/(e-n):0}function vs(n,e,t){return(1-t)*n+t*e}function Q0(n,e,t,i){return vs(n,e,1-Math.exp(-t*i))}function e_(n,e=1){return e-Math.abs(wh(n,e*2)-e)}function t_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function n_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function i_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function r_(n,e){return n+Math.random()*(e-n)}function s_(n){return n*(.5-Math.random())}function o_(n){n!==void 0&&(Nu=n);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a_(n){return n*Tr}function l_(n){return n*Nr}function c_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function h_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function d_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function u_(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*h,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ar(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var pi={DEG2RAD:Tr,RAD2DEG:Nr,generateUUID:Qi,clamp:it,euclideanModulo:wh,mapLinear:K0,inverseLerp:j0,lerp:vs,damp:Q0,pingpong:e_,smoothstep:t_,smootherstep:n_,randInt:i_,randFloat:r_,randFloatSpread:s_,seededRandom:o_,degToRad:a_,radToDeg:l_,isPowerOfTwo:c_,ceilPowerOfTwo:h_,floorPowerOfTwo:d_,setQuaternionFromProperEuler:u_,normalize:nn,denormalize:Ar},xe=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(d!==y||c!==u||l!==f||h!==m){let p=c*u+l*f+h*m+d*y;p<0&&(u=-u,f=-f,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,c=c*g+u*a,l=l*g+f*a,h=h*g+m*a,d=d*g+y*a}else{c=c*g+u*a,l=l*g+f*a,h=h*g+m*a,d=d*g+y*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),d=a(s/2),u=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new D,Du=new Yn,Ze=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],y=r[0],p=r[3],g=r[6],v=r[1],b=r[4],M=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*y+a*v+c*E,s[3]=o*p+a*b+c*w,s[6]=o*g+a*M+c*_,s[1]=l*y+h*v+d*E,s[4]=l*p+h*b+d*w,s[7]=l*g+h*M+d*_,s[2]=u*y+f*v+m*E,s[5]=u*p+f*b+m*w,s[8]=u*g+f*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,m=t*d+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(r*l-h*i)*y,e[2]=(a*i-r*o)*y,e[3]=u*y,e[4]=(h*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new Ze,Fu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f_(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=hi(r.r),r.g=hi(r.g),r.b=hi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Es,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var at=f_();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=As("canvas")),fr.width=e.width,fr.height=e.height;let r=fr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p_=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xc(r[o].image)):s.push(xc(r[o]))}else s=xc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var m_=0,yc=new D,rn=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$n,r=$n,s=$t,o=Di,a=wn,c=dn,l=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Qi(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ph;rn.DEFAULT_ANISOTROPY=1;var Tt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],y=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(f+1)/2,E=(g+1)/2,w=(h+u)/4,_=(d+y)/4,x=(m+p)/4;return b>M&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=x/s),this.set(i,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new rn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ts=class extends rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,h,d,u,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,d,u,f,m,y,p)}set(e,t,i,r,s,o,a,c,l,h,d,u,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,m=l*h,y=l*d;t[0]=u+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,m=l*h,y=l*d;t[0]=u-y*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=y-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g_,e,__)}lookAt(e,t,i){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Mi.crossVectors(i,un),Mi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Mi.crossVectors(i,un)),Mi.normalize(),Ro.crossVectors(un,Mi),r[0]=Mi.x,r[4]=Ro.x,r[8]=un.x,r[1]=Mi.y,r[5]=Ro.y,r[9]=un.y,r[2]=Mi.z,r[6]=Ro.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],y=i[6],p=i[10],g=i[14],v=i[3],b=i[7],M=i[11],E=i[15],w=r[0],_=r[4],x=r[8],T=r[12],C=r[1],N=r[5],F=r[9],O=r[13],R=r[2],k=r[6],$=r[10],H=r[14],J=r[3],X=r[7],Y=r[11],ee=r[15];return s[0]=o*w+a*C+c*R+l*J,s[4]=o*_+a*N+c*k+l*X,s[8]=o*x+a*F+c*$+l*Y,s[12]=o*T+a*O+c*H+l*ee,s[1]=h*w+d*C+u*R+f*J,s[5]=h*_+d*N+u*k+f*X,s[9]=h*x+d*F+u*$+f*Y,s[13]=h*T+d*O+u*H+f*ee,s[2]=m*w+y*C+p*R+g*J,s[6]=m*_+y*N+p*k+g*X,s[10]=m*x+y*F+p*$+g*Y,s[14]=m*T+y*O+p*H+g*ee,s[3]=v*w+b*C+M*R+E*J,s[7]=v*_+b*N+M*k+E*X,s[11]=v*x+b*F+M*$+E*Y,s[15]=v*T+b*O+M*H+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15],v=c*f-l*u,b=a*f-l*d,M=a*u-c*d,E=o*f-l*h,w=o*u-c*h,_=o*d-a*h;return t*(y*v-p*b+g*M)-i*(m*v-p*E+g*w)+r*(m*b-y*E+g*_)-s*(m*M-y*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(s*h-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],v=t*a-i*o,b=t*c-r*o,M=t*l-s*o,E=i*c-r*a,w=i*l-s*a,_=r*l-s*c,x=h*y-d*m,T=h*p-u*m,C=h*g-f*m,N=d*p-u*y,F=d*g-f*y,O=u*g-f*p,R=v*O-b*F+M*N+E*C-w*T+_*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(a*O-c*F+l*N)*k,e[1]=(r*F-i*O-s*N)*k,e[2]=(y*_-p*w+g*E)*k,e[3]=(u*w-d*_-f*E)*k,e[4]=(c*C-o*O-l*T)*k,e[5]=(t*O-r*C+s*T)*k,e[6]=(p*M-m*_-g*b)*k,e[7]=(h*_-u*M+f*b)*k,e[8]=(o*F-a*C+l*x)*k,e[9]=(i*C-t*F-s*x)*k,e[10]=(m*w-y*M+g*v)*k,e[11]=(d*M-h*w-f*v)*k,e[12]=(a*T-o*N-c*x)*k,e[13]=(t*N-i*T+r*x)*k,e[14]=(y*b-m*E-p*v)*k,e[15]=(h*E-d*b+u*v)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,m=s*d,y=o*h,p=o*d,g=a*d,v=c*l,b=c*h,M=c*d,E=i.x,w=i.y,_=i.z;return r[0]=(1-(y+g))*E,r[1]=(f+M)*E,r[2]=(m-b)*E,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(u+g))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(m+b)*_,r[9]=(p-v)*_,r[10]=(1-(u+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=pr.set(r[0],r[1],r[2]).length(),a=pr.set(r[4],r[5],r[6]).length(),c=pr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Cn.copy(this);let l=1/o,h=1/a,d=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Pn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===Pn)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Pr)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pn,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===Pn)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Pr)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new D,Cn=new bt,g_=new D(0,0,0),__=new D(1,1,1),Mi=new D,Ro=new D,un=new D,Ou=new bt,Bu=new Yn,di=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x_=0,ku=new D,mr=new Yn,ri=new bt,Po=new D,ps=new D,y_=new D,v_=new Yn,zu=new D(1,0,0),Hu=new D(0,1,0),Vu=new D(0,0,1),Gu={type:"added"},b_={type:"removed"},gr={type:"childadded",child:null},vc={type:"childremoved",child:null},Xt=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new di,i=new Yn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Po.copy(e):Po.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ps,Po,this.up):ri.lookAt(Po,ps,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(ri),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),gr.child=e,this.dispatchEvent(gr),gr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b_),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,y_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new D(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(l,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=wh(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bc(o,s,e+1/3),this.g=bc(o,s,e),this.b=bc(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Jf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return at.workingToColorSpace(Jt.copy(this),e),Math.round(it(Jt.r*255,0,255))*65536+Math.round(it(Jt.g*255,0,255))*256+Math.round(it(Jt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Gt){at.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Lo);let i=vs(Si.h,Lo.h,t),r=vs(Si.s,Lo.s,t),s=vs(Si.l,Lo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ye;Ye.NAMES=Jf;var Cs=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new D,si=new D,Mc=new D,oi=new D,_r=new D,xr=new D,Wu=new D,Sc=new D,wc=new D,Ec=new D,Ac=new Tt,Tc=new Tt,Cc=new Tt,ci=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),In.subVectors(e,t),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){In.subVectors(r,t),si.subVectors(i,t),Mc.subVectors(e,t);let o=In.dot(In),a=In.dot(si),c=In.dot(Mc),l=si.dot(si),h=si.dot(Mc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ac.setScalar(0),Tc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ac,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,i,r){return In.subVectors(i,t),si.subVectors(e,t),In.cross(si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;_r.subVectors(r,i),xr.subVectors(s,i),Sc.subVectors(e,i);let c=_r.dot(Sc),l=xr.dot(Sc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,r);let h=_r.dot(wc),d=xr.dot(wc);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(_r,o);Ec.subVectors(e,s);let f=_r.dot(Ec),m=xr.dot(Ec);if(m>=0&&f<=m)return t.copy(s);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(xr,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Wu.subVectors(s,r),a=(d-h)/(d-h+(f-m)),t.copy(r).addScaledVector(Wu,a);let g=1/(p+y+u);return o=y*g,a=u*g,t.copy(i).addScaledVector(_r,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Do.subVectors(this.max,ms),yr.subVectors(e.a,ms),vr.subVectors(e.b,ms),br.subVectors(e.c,ms),wi.subVectors(vr,yr),Ei.subVectors(br,vr),Wi.subVectors(yr,br);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Ic(t,yr,vr,br,Do)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,yr,vr,br,Do))?!1:(Fo.crossVectors(wi,Ei),t=[Fo.x,Fo.y,Fo.z],Ic(t,yr,vr,br,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,No=new Zn,yr=new D,vr=new D,br=new D,wi=new D,Ei=new D,Wi=new D,ms=new D,Do=new D,Fo=new D,$i=new D;function Ic(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$i.fromArray(n,s);let a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=i.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nt=new D,Uo=new xe,S_=0,cn=class extends qn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$f,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ar(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Is=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rs=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},w_=new Zn,gs=new D,Rc=new D,Zi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(gs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Rc)),this.expandByPoint(gs.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E_=0,Mn=new bt,Pc=new Xt,Mr=new D,fn=new Zn,_s=new Zn,Bt=new D,zt=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?Rs:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,i){return Mn.makeTranslation(e,t,i),this.applyMatrix4(Mn),this}scale(e,t,i){return Mn.makeScale(e,t,i),this.applyMatrix4(Mn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(fn.min,_s.min),fn.expandByPoint(Bt),Bt.addVectors(fn.max,_s.max),fn.expandByPoint(Bt)):(fn.expandByPoint(_s.min),fn.expandByPoint(_s.max))}fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bt.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(e,l),Bt.add(Mr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let x=0;x<i.count;x++)a[x]=new D,c[x]=new D;let l=new D,h=new D,d=new D,u=new xe,f=new xe,m=new xe,y=new D,p=new D;function g(x,T,C){l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),u.fromBufferAttribute(s,x),f.fromBufferAttribute(s,T),m.fromBufferAttribute(s,C),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(N),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),a[x].add(y),a[T].add(y),a[C].add(y),c[x].add(p),c[T].add(p),c[C].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,T=v.length;x<T;++x){let C=v[x],N=C.start,F=C.count;for(let O=N,R=N+F;O<R;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new D,M=new D,E=new D,w=new D;function _(x){E.fromBufferAttribute(r,x),w.copy(E);let T=a[x];b.copy(T),b.sub(E.multiplyScalar(E.dot(T))).normalize(),M.crossVectors(w,T);let N=M.dot(c[x])<0?-1:1;o.setXYZW(x,b.x,b.y,b.z,N)}for(let x=0,T=v.length;x<T;++x){let C=v[x],N=C.start,F=C.count;for(let O=N,R=N+F;O<R;O+=3)_(e.getX(O+0)),_(e.getX(O+1)),_(e.getX(O+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new cn(u,h,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new D,A_=new D,T_=new Ze,pn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lc.subVectors(i,t).cross(A_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Lc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T_.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C_=0,ui=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Yr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=oh,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new D,Nc=new D,Oo=new D,Bo=new D,Or=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Bo.copy(this.origin).sub(Nc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Bo.dot(this.direction),c=-Bo.dot(Oo),l=Bo.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=s*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nc).addScaledVector(Oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let i=li.dot(this.direction),r=li.dot(li)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,g=i.x-o.x,v=i.y-o.y,b=i.z-o.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(h),_,x,T,C,N,F,O,R,k,$,H,J;if(M>=E&&M>=w?(T=c,F=d,k=m,J=g,c>=0?(_=l,x=h,C=u,N=f,O=y,R=p,$=v,H=b):(_=h,x=l,C=f,N=u,O=p,R=y,$=b,H=v)):E>=w?(T=l,F=u,k=y,J=v,l>=0?(_=h,x=c,C=f,N=d,O=p,R=m,$=b,H=g):(_=c,x=h,C=d,N=f,O=m,R=p,$=g,H=b)):(T=h,F=f,k=p,J=b,h>=0?(_=c,x=l,C=d,N=u,O=m,R=y,$=g,H=v):(_=l,x=c,C=u,N=d,O=y,R=m,$=v,H=g)),T===0)return null;let X=_/T,Y=x/T,ee=1/T,Ee=C-X*F,we=N-Y*F,je=O-X*k,Je=R-Y*k,qe=$-X*J,K=H-Y*J,se=qe*Je-K*je,Se=Ee*K-we*qe,Ge=je*we-Je*Ee;if(r){if(se<0||Se<0||Ge<0)return null}else if((se<0||Se<0||Ge<0)&&(se>0||Se>0||Ge>0))return null;let Ie=se+Se+Ge;if(Ie===0)return null;let ke=ee*(se*F+Se*k+Ge*J);return(Ie>0?ke<0:ke>0)?null:this.at(ke/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$u=new bt,Xi=new Or,ko=new Zi,Xu=new D,zo=new D,Ho=new D,Vo=new D,Dc=new D,Go=new D,qu=new D,Wo=new D,ht=class extends Xt{constructor(e=new zt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Go.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(Dc.fromBufferAttribute(d,e),o?Go.addScaledVector(Dc,h):Go.addScaledVector(Dc.sub(t),h))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),!(ko.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ko,Xu)===null||Xi.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&($u.copy(s).invert(),Xi.copy(e.ray).applyMatrix4($u),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let w=a.getX(M),_=a.getX(M+1),x=a.getX(M+2);r=$o(this,g,e,i,l,h,d,w,_,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);r=$o(this,o,e,i,l,h,d,v,b,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let w=M,_=M+1,x=M+2;r=$o(this,g,e,i,l,h,d,w,_,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let v=p,b=p+1,M=p+2;r=$o(this,o,e,i,l,h,d,v,b,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function I_(n,e,t,i,r,s,o,a){let c;if(e.side===on?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Kn,a),c===null)return null;Wo.copy(a),Wo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:n}}function $o(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,zo),n.getVertexPosition(c,Ho),n.getVertexPosition(l,Vo);let h=I_(n,e,t,i,zo,Ho,Vo,qu);if(h){let d=new D;ci.getBarycoord(qu,zo,Ho,Vo,d),r&&(h.uv=ci.getInterpolatedAttribute(r,a,c,l,d,new xe)),s&&(h.uv1=ci.getInterpolatedAttribute(s,a,c,l,d,new xe)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};ci.getNormal(zo,Ho,Vo,u.normal),h.face=u,h.barycoord=d}return h}var ga=class extends rn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=kt,h=kt,d,u){super(null,o,a,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=new Zi,R_=new xe(.5,.5),Xo=new D,Br=class{constructor(e=new pn,t=new pn,i=new pn,r=new pn,s=new pn,o=new pn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],y=s[9],p=s[10],g=s[11],v=s[12],b=s[13],M=s[14],E=s[15];if(r[0].setComponents(l-o,f-h,g-m,E-v).normalize(),r[1].setComponents(l+o,f+h,g+m,E+v).normalize(),r[2].setComponents(l+a,f+d,g+y,E+b).normalize(),r[3].setComponents(l-a,f-d,g-y,E-b).normalize(),i)r[4].setComponents(c,u,p,M).normalize(),r[5].setComponents(l-c,f-u,g-p,E-M).normalize();else if(r[4].setComponents(l-c,f-u,g-p,E-M).normalize(),t===Pn)r[5].setComponents(l+c,f+u,g+p,E+M).normalize();else if(t===Pr)r[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=R_.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kr=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new D,xa=new D,Yu=new bt,xs=new Or,qo=new Zi,Fc=new D,Zu=new D,zr=class extends Xt{constructor(e=new zt,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)_a.fromBufferAttribute(t,r-1),xa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=_a.distanceTo(xa);e.setAttribute("lineDistance",new Mt(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;Yu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Yu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,p=m-1;y<p;y+=l){let g=h.getX(y),v=h.getX(y+1),b=Yo(this,e,xs,c,g,v,y);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(m-1),p=h.getX(f),g=Yo(this,e,xs,c,y,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,p=m-1;y<p;y+=l){let g=Yo(this,e,xs,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Yo(this,e,xs,c,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(_a.fromBufferAttribute(a,r),xa.fromBufferAttribute(a,s),t.distanceSqToSegment(_a,xa,Fc,Zu)>i)return;Fc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Zu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ju=new D,Ku=new D,Ps=class extends zr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ju.fromBufferAttribute(t,r),Ku.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ju.distanceTo(Ku);e.setAttribute("lineDistance",new Mt(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends rn{constructor(e=[],t=Ni,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ti=class extends rn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends rn{constructor(e,t,i=Dn,r,s,o,a=kt,c=kt,l,h=Xn,d=1){if(h!==Xn&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends Ci{constructor(e,t=Dn,i=Ni,r,s,o=kt,a=kt,c,l=Xn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ns=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class n extends zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function m(y,p,g,v,b,M,E,w,_,x,T){let C=M/_,N=E/x,F=M/2,O=E/2,R=w/2,k=_+1,$=x+1,H=0,J=0,X=new D;for(let Y=0;Y<$;Y++){let ee=Y*N-O;for(let Ee=0;Ee<k;Ee++){let we=Ee*C-F;X[y]=we*v,X[p]=ee*b,X[g]=R,l.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(Ee/_),d.push(1-Y/x),H+=1}}for(let Y=0;Y<x;Y++)for(let ee=0;ee<_;ee++){let Ee=u+ee+k*Y,we=u+ee+k*(Y+1),je=u+(ee+1)+k*(Y+1),Je=u+(ee+1)+k*Y;c.push(Ee,we,Je),c.push(we,je,Je),J+=6}a.addGroup(f,J,T),f+=J,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jn=class n extends zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],m=0,y=[],p=i/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function v(){let M=new D,E=new D,w=0,_=(t-e)/i;for(let x=0;x<=s;x++){let T=[],C=x/s,N=C*(t-e)+e;for(let F=0;F<=r;F++){let O=F/r,R=O*c+a,k=Math.sin(R),$=Math.cos(R);E.x=N*k,E.y=-C*i+p,E.z=N*$,d.push(E.x,E.y,E.z),M.set(k,_,$).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-C),T.push(m++)}y.push(T)}for(let x=0;x<r;x++)for(let T=0;T<s;T++){let C=y[T][x],N=y[T+1][x],F=y[T+1][x+1],O=y[T][x+1];(e>0||T!==0)&&(h.push(C,N,O),w+=3),(t>0||T!==s-1)&&(h.push(N,F,O),w+=3)}l.addGroup(g,w,0),g+=w}function b(M){let E=m,w=new xe,_=new D,x=0,T=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let N=m;for(let F=0;F<=r;F++){let R=F/r*c+a,k=Math.cos(R),$=Math.sin(R);_.x=T*$,_.y=p*C,_.z=T*k,d.push(_.x,_.y,_.z),u.push(0,C,0),w.x=k*.5+.5,w.y=$*.5*C+.5,f.push(w.x,w.y),m++}for(let F=0;F<r;F++){let O=E+F,R=N+F;M===!0?h.push(R,R+1,O):h.push(R+1,R,O),x+=3}l.addGroup(g,x,M===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zo=new D,Jo=new D,Uc=new D,Ko=new ci,Ds=class extends zt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Tr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:p,c:g}=Ko;if(y.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),Ko.getNormal(Uc),d[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let b=(v+1)%3,M=d[v],E=d[b],w=Ko[h[v]],_=Ko[h[b]],x=`${M}_${E}`,T=`${E}_${M}`;T in u&&u[T]?(Uc.dot(u[T].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(_.x,_.y,_.z)),u[T]=null):x in u||(u[x]={index0:l[v],index1:l[b],normal:Uc.clone()})}}for(let m in u)if(u[m]){let{index0:y,index1:p}=u[m];Zo.fromBufferAttribute(a,y),Jo.fromBufferAttribute(a,p),f.push(Zo.x,Zo.y,Zo.z),f.push(Jo.x,Jo.y,Jo.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new xe:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],s=[],o=[],a=new D,c=new bt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(it(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends mn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends Hr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var ju=new D,Qu=new D,Oc=new Eh,Bc=new Eh,kc=new Eh,ba=class extends mn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Qu.subVectors(r[0],r[1]).add(r[0]),l=Qu);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ju.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Oc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,y,p),Bc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,y,p),kc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Bc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),kc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Oc.calc(c),Bc.calc(c),kc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ef(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function P_(n,e){let t=1-n;return t*t*e}function L_(n,e){return 2*(1-n)*n*e}function N_(n,e){return n*n*e}function bs(n,e,t,i){return P_(n,e)+L_(n,t)+N_(n,i)}function D_(n,e){let t=1-n;return t*t*t*e}function F_(n,e){let t=1-n;return 3*t*t*n*e}function U_(n,e){return 3*(1-n)*n*n*e}function O_(n,e){return n*n*n*e}function Ms(n,e,t,i,r){return D_(n,e)+F_(n,t)+U_(n,i)+O_(n,r)}var Fs=class extends mn{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(e,r.x,s.x,o.x,a.x),Ms(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends mn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(e,r.x,s.x,o.x,a.x),Ms(e,r.y,s.y,o.y,a.y),Ms(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Us=class extends mn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends mn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends mn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y),bs(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(ef(a,c.x,l.x,h.x,d.x),ef(a,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:ba,CubicBezierCurve:Fs,CubicBezierCurve3:Ma,EllipseCurve:Hr,LineCurve:Us,LineCurve3:Sa,QuadraticBezierCurve:Os,QuadraticBezierCurve3:wa,SplineCurve:Bs}),Ea=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Xc[r.type]().fromJSON(r))}return this}},ks=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Us(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Os(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Fs(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Hr(e,t,i,r,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends ks{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ks().fromJSON(r))}return this}};function B_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Kf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=G_(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let h=a,d=c;for(let u=t;u<r;u+=t){let f=n[u],m=n[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return zs(s,o,t,a,c,l,0),o}function Kf(n,e,t,i,r){let s;if(r===ex(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=tf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=tf(o/i|0,n[o],n[o+1],s);return s&&Vr(s,s.next)&&(Vs(s),s=s.next),s}function Ji(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vr(t,t.next)||It(t.prev,t,t.next)===0)){if(Vs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Y_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?z_(n,i,r,s):k_(n)){e.push(c.i,n.i,l.i),Vs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=H_(Ji(n),e),zs(n,e,t,i,r,s,2)):o===2&&V_(n,e,t,i,r,s):zs(Ji(n),e,t,i,r,s,1);break}}}function k_(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),d=Math.min(a,c,l),u=Math.max(r,s,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ys(r,a,s,c,o,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function z_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(It(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,d=s.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),y=Math.max(a,c,l),p=Math.max(h,d,u),g=qc(f,m,e,t,i),v=qc(y,p,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=p&&b!==r&&b!==o&&ys(a,h,c,d,l,u,b.x,b.y)&&It(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==r&&M!==o&&ys(a,h,c,d,l,u,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=p&&b!==r&&b!==o&&ys(a,h,c,d,l,u,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==r&&M!==o&&ys(a,h,c,d,l,u,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function H_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Vr(i,r)&&Qf(i,t,t.next,r)&&Hs(i,r)&&Hs(r,i)&&(e.push(i.i,t.i,r.i),Vs(t),Vs(t.next),t=n=r),t=t.next}while(t!==n);return Ji(t)}function V_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K_(o,a)){let c=ep(o,a);o=Ji(o,o.next),c=Ji(c,c.next),zs(o,e,t,i,r,s,0),zs(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function G_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Kf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(J_(l))}r.sort(W_);for(let s=0;s<r.length;s++)t=$_(r[s],t);return t}function W_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function $_(n,e){let t=X_(n,e);if(!t)return e;let i=ep(t,n);return Ji(i,i.next),Ji(t,t.next)}function X_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Vr(n,t))return t;do{if(Vr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&jf(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);Hs(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&q_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function q_(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function Y_(n,e,t,i){let r=n;do r.z===0&&(r.z=qc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Z_(r)}function Z_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function qc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function J_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ys(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&jf(n,e,t,i,r,s,o,a)}function K_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!j_(n,e)&&(Hs(n,e)&&Hs(e,n)&&Q_(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||Vr(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vr(n,e){return n.x===e.x&&n.y===e.y}function Qf(n,e,t,i){let r=Qo(It(n,e,t)),s=Qo(It(n,e,i)),o=Qo(It(t,i,n)),a=Qo(It(t,i,e));return!!(r!==s&&o!==a||r===0&&jo(n,t,e)||s===0&&jo(n,i,e)||o===0&&jo(t,n,i)||a===0&&jo(t,e,i))}function jo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qo(n){return n>0?1:n<0?-1:0}function j_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hs(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function Q_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ep(n,e){let t=Yc(n.i,n.x,n.y),i=Yc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function tf(n,e,t,i){let r=Yc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Vs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ex(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Zc=class{static triangulate(e,t,i=2){return B_(e,t,i)}},Sn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];nf(e),rf(i,e);let o=e.length;t.forEach(nf);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,rf(i,t[c]);let a=Zc.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gs=class n extends zt{constructor(e=new Ii([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Mt(r,3)),this.setAttribute("uv",new Mt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:tx,b,M=!1,E,w,_,x;if(g){b=g.getSpacedPoints(h),M=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,j),w=new D,_=new D,x=new D}u||(p=0,f=0,m=0,y=0);let T=a.extractPoints(l),C=T.shape,N=T.holes;if(!Sn.isClockWise(C)){C=C.reverse();for(let j=0,ce=N.length;j<ce;j++){let de=N[j];Sn.isClockWise(de)&&(N[j]=de.reverse())}}function O(j){let de=10000000000000001e-36,he=j[0];for(let me=1;me<=j.length;me++){let We=me%j.length,ze=j[We],Ve=ze.x-he.x,Ne=ze.y-he.y,P=Ve*Ve+Ne*Ne,Qe=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(he.x),Math.abs(he.y)),Ke=de*Qe*Qe;if(P<=Ke){j.splice(We,1),me--;continue}he=ze}}O(C),N.forEach(O);let R=N.length,k=C;for(let j=0;j<R;j++){let ce=N[j];C=C.concat(ce)}function $(j,ce,de){return ce||Xe("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,de)}let H=C.length;function J(j,ce,de){let he,me,We,ze=j.x-ce.x,Ve=j.y-ce.y,Ne=de.x-j.x,P=de.y-j.y,Qe=ze*ze+Ve*Ve,Ke=ze*P-Ve*Ne;if(Math.abs(Ke)>Number.EPSILON){let I=Math.sqrt(Qe),S=Math.sqrt(Ne*Ne+P*P),B=ce.x-Ve/I,W=ce.y+ze/I,Z=de.x-P/S,pe=de.y+Ne/S,_e=((Z-B)*P-(pe-W)*Ne)/(ze*P-Ve*Ne);he=B+ze*_e-j.x,me=W+Ve*_e-j.y;let te=he*he+me*me;if(te<=2)return new xe(he,me);We=Math.sqrt(te/2)}else{let I=!1;ze>Number.EPSILON?Ne>Number.EPSILON&&(I=!0):ze<-Number.EPSILON?Ne<-Number.EPSILON&&(I=!0):Math.sign(Ve)===Math.sign(P)&&(I=!0),I?(he=-Ve,me=ze,We=Math.sqrt(Qe)):(he=ze,me=Ve,We=Math.sqrt(Qe/2))}return new xe(he/We,me/We)}let X=[];for(let j=0,ce=k.length,de=ce-1,he=j+1;j<ce;j++,de++,he++)de===ce&&(de=0),he===ce&&(he=0),X[j]=J(k[j],k[de],k[he]);let Y=[],ee,Ee=X.concat();for(let j=0,ce=R;j<ce;j++){let de=N[j];ee=[];for(let he=0,me=de.length,We=me-1,ze=he+1;he<me;he++,We++,ze++)We===me&&(We=0),ze===me&&(ze=0),ee[he]=J(de[he],de[We],de[ze]);Y.push(ee),Ee=Ee.concat(ee)}let we;if(p===0)we=Sn.triangulateShape(k,N);else{let j=[],ce=[];for(let de=0;de<p;de++){let he=de/p,me=f*Math.cos(he*Math.PI/2),We=m*Math.sin(he*Math.PI/2)+y;for(let ze=0,Ve=k.length;ze<Ve;ze++){let Ne=$(k[ze],X[ze],We);Se(Ne.x,Ne.y,-me),he===0&&j.push(Ne)}for(let ze=0,Ve=R;ze<Ve;ze++){let Ne=N[ze];ee=Y[ze];let P=[];for(let Qe=0,Ke=Ne.length;Qe<Ke;Qe++){let I=$(Ne[Qe],ee[Qe],We);Se(I.x,I.y,-me),he===0&&P.push(I)}he===0&&ce.push(P)}}we=Sn.triangulateShape(j,ce)}let je=we.length,Je=m+y;for(let j=0;j<H;j++){let ce=u?$(C[j],Ee[j],Je):C[j];M?(_.copy(E.normals[0]).multiplyScalar(ce.x),w.copy(E.binormals[0]).multiplyScalar(ce.y),x.copy(b[0]).add(_).add(w),Se(x.x,x.y,x.z)):Se(ce.x,ce.y,0)}for(let j=1;j<=h;j++)for(let ce=0;ce<H;ce++){let de=u?$(C[ce],Ee[ce],Je):C[ce];M?(_.copy(E.normals[j]).multiplyScalar(de.x),w.copy(E.binormals[j]).multiplyScalar(de.y),x.copy(b[j]).add(_).add(w),Se(x.x,x.y,x.z)):Se(de.x,de.y,d/h*j)}for(let j=p-1;j>=0;j--){let ce=j/p,de=f*Math.cos(ce*Math.PI/2),he=m*Math.sin(ce*Math.PI/2)+y;for(let me=0,We=k.length;me<We;me++){let ze=$(k[me],X[me],he);Se(ze.x,ze.y,d+de)}for(let me=0,We=N.length;me<We;me++){let ze=N[me];ee=Y[me];for(let Ve=0,Ne=ze.length;Ve<Ne;Ve++){let P=$(ze[Ve],ee[Ve],he);M?Se(P.x,P.y+b[h-1].y,b[h-1].x+de):Se(P.x,P.y,d+de)}}}qe(),K();function qe(){let j=r.length/3;if(u){let ce=0,de=H*ce;for(let he=0;he<je;he++){let me=we[he];Ge(me[2]+de,me[1]+de,me[0]+de)}ce=h+p*2,de=H*ce;for(let he=0;he<je;he++){let me=we[he];Ge(me[0]+de,me[1]+de,me[2]+de)}}else{for(let ce=0;ce<je;ce++){let de=we[ce];Ge(de[2],de[1],de[0])}for(let ce=0;ce<je;ce++){let de=we[ce];Ge(de[0]+H*h,de[1]+H*h,de[2]+H*h)}}i.addGroup(j,r.length/3-j,0)}function K(){let j=r.length/3,ce=0;se(k,ce),ce+=k.length;for(let de=0,he=N.length;de<he;de++){let me=N[de];se(me,ce),ce+=me.length}i.addGroup(j,r.length/3-j,1)}function se(j,ce){let de=j.length;for(;--de>=0;){let he=de,me=de-1;me<0&&(me=j.length-1);for(let We=0,ze=h+p*2;We<ze;We++){let Ve=H*We,Ne=H*(We+1),P=ce+he+Ve,Qe=ce+me+Ve,Ke=ce+me+Ne,I=ce+he+Ne;Ie(P,Qe,Ke,I)}}}function Se(j,ce,de){c.push(j),c.push(ce),c.push(de)}function Ge(j,ce,de){ke(j),ke(ce),ke(de);let he=r.length/3,me=v.generateTopUV(i,r,he-3,he-2,he-1);ot(me[0]),ot(me[1]),ot(me[2])}function Ie(j,ce,de,he){ke(j),ke(ce),ke(he),ke(ce),ke(de),ke(he);let me=r.length/3,We=v.generateSideWallUV(i,r,me-6,me-3,me-2,me-1);ot(We[0]),ot(We[1]),ot(We[3]),ot(We[1]),ot(We[2]),ot(We[3])}function ke(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function ot(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return nx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xc[r.type]().fromJSON(r)),new n(i,e.options)}},tx={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new xe(s,o),new xe(a,c),new xe(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],y=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-d),new xe(u,1-m),new xe(y,1-g)]:[new xe(a,1-c),new xe(h,1-d),new xe(f,1-m),new xe(p,1-g)]}};function nx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fi=class n extends zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<l;b++){let M=b*d-s;m.push(M,-v,0),y.push(0,0,1),p.push(b/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let b=v+l*g,M=v+l*(g+1),E=v+1+l*(g+1),w=v+1+l*g;f.push(b,M,w),f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ws=class n extends zt{constructor(e=new Ii([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(s,3)),this.setAttribute("uv",new Mt(o,2));function l(h){let d=r.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;Sn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Sn.isClockWise(v)===!0&&(m[p]=v.reverse())}let y=Sn.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){let v=f[p];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=y.length;p<g;p++){let v=y[p],b=v[0]+d,M=v[1]+d,E=v[2]+d;i.push(b,M,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ix(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function ix(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Gr=class n extends zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let v=[],b=g/i,M=o+b*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E),_=0;g===0&&o===0?_=.5/t:g===i&&c===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let T=x/t,C=r+T*s;d.x=-w*Math.cos(C),d.y=E,d.z=w*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(T+_,1-b),v.push(l++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let b=h[g][v+1],M=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&f.push(b,M,w),(g!==i-1||c<Math.PI)&&f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(sf(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let r in i)e[r]=i[r]}return e}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var tp={clone:er,merge:Kt},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Aa=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ta=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ri=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Ri{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,a=2*t-i;break;case $c:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,c=2*i-t;break;case $c:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),y=m*m,p=y*m,g=-u*p+2*u*y-u*m,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+v*o[l+E]+b*o[c+E]+M*o[d+E];return s}},Ra=class extends Ri{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Pa=class extends Ri{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Ri{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(r-t),y=1-m;for(let p=0;p!==a;++p)s[p]=o[l+p]*y+o[c+p]*m;return s}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[l+m],p=o[c+m],g=f*u+m*2,v=d[g],b=d[g+1],M=e*u+m*2,E=h[M],w=h[M+1],_=lx(i,t,v,E,r);s[m]=np(_,y,b,w,p)}return s}};function np(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function ax(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function lx(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=np(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=ax(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var _n=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),zc(e.settings)&&(i.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;zc(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&J0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,zc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function of(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ua;var Pi=class extends _n{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ss;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Na.prototype.ValueTypeName="color";var Da=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Da.prototype.ValueTypeName="number";var Fa=class extends Ri{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Yn.slerpFlat(s,0,o,l-a,o,l,c);return s}},$s=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends _n{constructor(e,t,i){super(e,t,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ss;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Ua.prototype.ValueTypeName="vector";var Oa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new Oa,Ba=class{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xs=class extends Wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hc=new bt,af=new D,lf=new D,qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ea=new D,ta=new Yn,Wn=new D,Ys=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ea,ta,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new D,cf=new xe,hf=new xe,Wt=class extends Ys{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,cf,hf),t.subVectors(hf,cf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jc=class extends qs{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Zs=class extends Wr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends Ys{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends qs{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Er=1,ka=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(wr,Er,e,t);r.layers=this.layers,this.add(r);let s=new Wt(wr,Er,e,t);s.layers=this.layers,this.add(s);let o=new Wt(wr,Er,e,t);o.layers=this.layers,this.add(o);let a=new Wt(wr,Er,e,t);a.layers=this.layers,this.add(a);let c=new Wt(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new Wt(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},za=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Th="\\[\\]\\.:\\/",cx=new RegExp("["+Th+"]","g"),Ch="[^"+Th+"]",hx="[^"+Th.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",Ch),ux=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),mx=new RegExp("^"+dx+ux+fx+px+"$"),gx=["material","materials","bones","map"],jc=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);gx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=jc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);var df=new bt,Js=class{constructor(e,t,i=0,r=1/0){this.ray=new Or(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,i=[]){return Qc(e,this,i,t),i.sort(uf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Qc(e[r],this,i,t);return i.sort(uf),i}};function uf(n,e){return n.distance-e.distance}function Qc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Qc(s[o],e,t,!0)}}var eh=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function Ih(n,e,t,i){let r=_x(i);switch(t){case yh:return n*e;case bh:return n*e/r.components*r.byteLength;case Ya:return n*e/r.components*r.byteLength;case Ui:return n*e*2/r.components*r.byteLength;case Za:return n*e*2/r.components*r.byteLength;case vh:return n*e*3/r.components*r.byteLength;case wn:return n*e*4/r.components*r.byteLength;case Ja:return n*e*4/r.components*r.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case el:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(n,8)*Math.max(e,8)/2;case tl:case nl:case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:case so:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case El:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(n){switch(n){case dn:case mh:return{byteLength:1,components:1};case Zr:case gh:case Un:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Dn:case $a:case Fn:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ep(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],y=d[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let y=d[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,xy=`uniform sampler2D dfgLUT;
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
}`,yy=`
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Kv=`uniform vec3 color;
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
}`,jv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:vx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Ax,aomap_pars_fragment:Tx,batching_pars_vertex:Cx,batching_vertex:Ix,begin_vertex:Rx,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Nx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:zx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:Jx,colorspace_pars_fragment:Kx,envmap_fragment:jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:uy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:ry,fog_fragment:sy,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:hy,lights_pars_begin:dy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:_y,lights_physical_pars_fragment:xy,lights_fragment_begin:yy,lights_fragment_maps:vy,lights_fragment_end:by,lightprobes_pars_fragment:My,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ay,map_fragment:Ty,map_pars_fragment:Cy,map_particle_fragment:Iy,map_particle_pars_fragment:Ry,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Ny,morphcolor_vertex:Dy,morphnormal_vertex:Fy,morphtarget_pars_vertex:Uy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:ky,normal_pars_fragment:zy,normal_pars_vertex:Hy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:Zy,premultiplied_alpha_fragment:Jy,project_vertex:Ky,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:ev,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:rv,shadowmask_pars_fragment:sv,skinbase_vertex:ov,skinning_pars_vertex:av,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:dv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:_v,uv_vertex:xv,worldpos_vertex:yv,background_vert:vv,background_frag:bv,backgroundCube_vert:Mv,backgroundCube_frag:Sv,cube_vert:wv,cube_frag:Ev,depth_vert:Av,depth_frag:Tv,distance_vert:Cv,distance_frag:Iv,equirect_vert:Rv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Dv,meshbasic_frag:Fv,meshlambert_vert:Uv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:kv,meshnormal_vert:zv,meshnormal_frag:Hv,meshphong_vert:Vv,meshphong_frag:Gv,meshphysical_vert:Wv,meshphysical_frag:$v,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:Jv,shadow_frag:Kv,sprite_vert:jv,sprite_frag:Qv},Ae={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ti={basic:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Kt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Kt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Kt([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Kt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Kt([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Kt([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Kt([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Kt([Ae.lights,Ae.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ti.physical={uniforms:Kt([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Rl={r:0,b:0,g:0},eb=new bt,Ap=new Ze;Ap.set(-1,0,0,0,1,0,0,0,1);function tb(n,e,t,i,r,s){let o=new Ye(0),a=r===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=e.get(b,M)}return b}function m(v){let b=!1,M=f(v);M===null?p(o,a):M&&M.isColor&&(p(M,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,b){let M=f(b);M&&(M.isCubeTexture||M.mapping===Qs)?(l===void 0&&(l=new ht(new Ht(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:er(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eb.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ap),l.material.toneMapped=at.getTransfer(M.colorSpace)!==mt,(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ht(new fi(2,2),new gn({name:"BackgroundMaterial",uniforms:er(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=at.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,b){v.getRGB(Rl,Ah(n)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,b,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:y,dispose:g}}function nb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(N,F,O,R,k){let $=!1,H=d(N,R,O,F);s!==H&&(s=H,l(s.object)),$=f(N,R,O,k),$&&m(N,R,O,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(N,F,O,R),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,F,O,R){let k=R.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let H=N.isInstancedMesh===!0?N.id:0,J=$[H];J===void 0&&(J={},$[H]=J);let X=J[O.id];X===void 0&&(X={},J[O.id]=X);let Y=X[k];return Y===void 0&&(Y=u(c()),X[k]=Y),Y}function u(N){let F=[],O=[],R=[];for(let k=0;k<t;k++)F[k]=0,O[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:R,object:N,attributes:{},index:null}}function f(N,F,O,R){let k=s.attributes,$=F.attributes,H=0,J=O.getAttributes();for(let X in J)if(J[X].location>=0){let ee=k[X],Ee=$[X];if(Ee===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),ee===void 0||ee.attribute!==Ee||Ee&&ee.data!==Ee.data)return!0;H++}return s.attributesNum!==H||s.index!==R}function m(N,F,O,R){let k={},$=F.attributes,H=0,J=O.getAttributes();for(let X in J)if(J[X].location>=0){let ee=$[X];ee===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));let Ee={};Ee.attribute=ee,ee&&ee.data&&(Ee.data=ee.data),k[X]=Ee,H++}s.attributes=k,s.attributesNum=H,s.index=R}function y(){let N=s.newAttributes;for(let F=0,O=N.length;F<O;F++)N[F]=0}function p(N){g(N,0)}function g(N,F){let O=s.newAttributes,R=s.enabledAttributes,k=s.attributeDivisors;O[N]=1,R[N]===0&&(n.enableVertexAttribArray(N),R[N]=1),k[N]!==F&&(n.vertexAttribDivisor(N,F),k[N]=F)}function v(){let N=s.newAttributes,F=s.enabledAttributes;for(let O=0,R=F.length;O<R;O++)F[O]!==N[O]&&(n.disableVertexAttribArray(O),F[O]=0)}function b(N,F,O,R,k,$,H){H===!0?n.vertexAttribIPointer(N,F,O,k,$):n.vertexAttribPointer(N,F,O,R,k,$)}function M(N,F,O,R){y();let k=R.attributes,$=O.getAttributes(),H=F.defaultAttributeValues;for(let J in $){let X=$[J];if(X.location>=0){let Y=k[J];if(Y===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let ee=Y.normalized,Ee=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let je=we.buffer,Je=we.type,qe=we.bytesPerElement,K=Je===n.INT||Je===n.UNSIGNED_INT||Y.gpuType===$a;if(Y.isInterleavedBufferAttribute){let se=Y.data,Se=se.stride,Ge=Y.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<X.locationSize;Ie++)g(X.location+Ie,se.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)p(X.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Ie=0;Ie<X.locationSize;Ie++)b(X.location+Ie,Ee/X.locationSize,Je,ee,Se*qe,(Ge+Ee/X.locationSize*Ie)*qe,K)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)g(X.location+se,Y.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<X.locationSize;se++)p(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,je);for(let se=0;se<X.locationSize;se++)b(X.location+se,Ee/X.locationSize,Je,ee,Ee*qe,Ee/X.locationSize*se*qe,K)}}else if(H!==void 0){let ee=H[J];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(X.location,ee);break;case 3:n.vertexAttrib3fv(X.location,ee);break;case 4:n.vertexAttrib4fv(X.location,ee);break;default:n.vertexAttrib1fv(X.location,ee)}}}}v()}function E(){T();for(let N in i){let F=i[N];for(let O in F){let R=F[O];for(let k in R){let $=R[k];for(let H in $)h($[H].object),delete $[H];delete R[k]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let O in F){let R=F[O];for(let k in R){let $=R[k];for(let H in $)h($[H].object),delete $[H];delete R[k]}}delete i[N.id]}function _(N){for(let F in i){let O=i[F];for(let R in O){let k=O[R];if(k[N.id]===void 0)continue;let $=k[N.id];for(let H in $)h($[H].object),delete $[H];delete k[N.id]}}}function x(N){for(let F in i){let O=i[F],R=N.isInstancedMesh===!0?N.id:0,k=O[R];if(k!==void 0){for(let $ in k){let H=k[$];for(let J in H)h(H[J].object),delete H[J];delete k[$]}delete O[R],Object.keys(O).length===0&&delete i[F]}}}function T(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function ib(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function rb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==wn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let x=_===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Fn&&!x&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&($e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:w}}function sb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new pn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!r||m===null||m.length===0||s&&!p)s?h(null):l();else{let v=s?0:i,b=v*4,M=g.clippingState||null;c.value=M,M=h(m,u,b,f);for(let E=0;E!==b;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=c.value,m!==!0||p===null){let g=f+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,M=f;b!==y;++b,M+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var jr=4,ob=6,ab=20,lb=256,ao=new $r,rp=new Ye,Rh=null,Ph=0,Lh=0,Nh=!1,cb=new D,tr=new D,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=cb}=s;Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ph,Lh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Un,format:wn,colorSpace:ws,depthBuffer:!1},r=sp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hb(s)),this._blurMaterial=ub(s,e,t),this._ggxMaterial=db(s,e,t)}return r}_compileMaterial(e){let t=new ht(new zt,e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,i,r,s){let c=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(rp),d.toneMapping=Nn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Ht,new Ln({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,p=y.material,g=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(rp),g=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let E=this._cubeSize;Kr(r,M*E,b>2?E:0,E,E),d.setRenderTarget(r),g&&d.render(y,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ni||e.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Kr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ao)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:m}=this,y=this._sizeLods[i],p=3*y*(i>m-jr?i-m+jr:0),g=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,Kr(s,p,g,3*y,2*y),r.setRenderTarget(s),r.render(a,ao),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Kr(e,p,g,3*y,2*y),r.setRenderTarget(e),r.render(a,ao)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,o),this._blurPass(s,e,i,i,o)}_blurPass(e,t,i,r,s){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[r];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[r],d=3*h*(r>this._lodMax-jr?r-this._lodMax+jr:0),u=4*(this._cubeSize-h);Kr(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(c,ao)}};function hb(n){let e=[],t=[],i=n,r=n-jr+1+ob;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,m=new Float32Array(f*u*d),y=new Float32Array(f*u*d);for(let g=0;g<d;g++){let v=g%3*2/3-1,b=g>2?0:-1,M=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];m.set(M,f*u*g);for(let E=0;E<u;E++){let w=h[E*2]*2-1,_=h[E*2+1]*2-1;g===0?tr.set(1,_,w):g===1?tr.set(-w,1,-_):g===2?tr.set(-w,_,1):g===3?tr.set(-1,_,-w):g===4?tr.set(-w,-1,_):tr.set(w,_,-1),tr.toArray(y,(g*u+E)*f)}}let p=new zt;p.setAttribute("position",new cn(m,f)),p.setAttribute("outputDirection",new cn(y,f)),t.push(new ht(p,null)),i>jr&&i--}return{lodMeshes:t,sizeLods:e}}function sp(n,e,t){let i=new hn(n,e,t);return i.texture.mapping=Qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function db(n,e,t){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ub(n,e,t){return new gn({name:"SphericalGaussianBlur",defines:{SAMPLES:ab,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function op(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ap(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Fl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Nl=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ls(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Qn});s.uniforms.tEquirect.value=t;let o=new ht(r,s),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=$t),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function fb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Va||f===Ga)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Nl(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,m=f===Va||f===Ga,y=f===Ni||f===ji;if(m||y){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ll(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new Ll(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Va?u.mapping=Ni:f===Ga&&(u.mapping=ji),u}function c(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function pb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Yi("WebGLRenderer: "+i+" extension not supported."),r}}}function mb(n,e,t,i){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,m=d.attributes.position,y=0;if(m===void 0)return;if(f!==null){let v=f.array;y=f.version;for(let b=0,M=v.length;b<M;b+=3){let E=v[b+0],w=v[b+1],_=v[b+2];u.push(E,w,w,_,_,E)}}else{let v=m.array;y=m.version;for(let b=0,M=v.length/3-1;b<M;b+=3){let E=b+0,w=b+1,_=b+2;u.push(E,w,w,_,_,E)}}let p=new(m.count>=65535?Rs:Is)(u,1);p.version=y;let g=s.get(d);g&&e.remove(g),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function gb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function _b(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function xb(n,e,t){let i=new WeakMap,r=new Tt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let T=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*E*4*d),_=new Ts(w,M,E,d);_.type=Fn,_.needsUpdate=!0;let x=b*4;for(let C=0;C<d;C++){let N=p[C],F=g[C],O=v[C],R=M*E*4*C;for(let k=0;k<N.count;k++){let $=k*x;f===!0&&(r.fromBufferAttribute(N,k),w[R+$+0]=r.x,w[R+$+1]=r.y,w[R+$+2]=r.z,w[R+$+3]=0),m===!0&&(r.fromBufferAttribute(F,k),w[R+$+4]=r.x,w[R+$+5]=r.y,w[R+$+6]=r.z,w[R+$+7]=0),y===!0&&(r.fromBufferAttribute(O,k),w[R+$+8]=r.x,w[R+$+9]=r.y,w[R+$+10]=r.z,w[R+$+11]=O.itemSize===4?r.w:1)}}u={count:d,texture:_,size:new xe(M,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function yb(n,e,t,i,r){let s=new WeakMap;function o(l){let h=r.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var vb={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[js]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function bb(n,e,t,i,r,s){let o=new hn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new zt;l.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let h=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(l,h),u=new $r(-1,1,1,-1,0,1),f=null,m=null,y=!1,p,g=null,v=[],b=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let w=0;w<v.length;w++){let _=v[w];_.setSize&&_.setSize(M,E)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let E=o.width,w=o.height;v.length>0&&a===null&&(a=new hn(E,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new hn(E,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let _=0;_<v.length;_++){let x=v[_];x.setSize&&x.setSize(E,w)}},this.begin=function(M,E){if(y||M.toneMapping===Nn&&v.length===0)return!1;if(g=E,E!==null){let w=E.width,_=E.height;(o.width!==w||o.height!==_)&&this.setSize(w,_)}return b===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Nn,!0},this.hasRenderPass=function(){return b},this.end=function(M,E){M.toneMapping=p,y=!0;let w=o,_=a;for(let x=0;x<v.length;x++){let T=v[x];T.enabled!==!1&&(T.render(M,_,w,E),T.needsSwap!==!1&&(w=_,_=_===a?c:a))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,h.defines={},at.getTransfer(f)===mt&&(h.defines.SRGB_TRANSFER="");let x=vb[m];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(g),M.render(d,u),g=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Tp=new rn,Uh=new Ci(1,1),Cp=new Ts,Ip=new ma,Rp=new Ls,lp=[],cp=[],hp=new Float32Array(16),dp=new Float32Array(9),up=new Float32Array(4);function es(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=lp[r];if(s===void 0&&(s=new Float32Array(r),lp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=cp[e];t===void 0&&(t=new Int32Array(e),cp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),Ut(t,i)}}function Tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,i))return;dp.set(i),n.uniformMatrix3fv(this.addr,!1,dp),Ut(t,i)}}function Cb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),Ut(t,i)}}function Ib(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Nb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Ob(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Uh.compareFunction=t.isReversedDepthBuffer()?Il:Cl,s=Uh):s=Tp,t.setTexture2D(e||s,r)}function Bb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ip,r)}function kb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Rp,r)}function zb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Cp,r)}function Hb(n){switch(n){case 5126:return Mb;case 35664:return Sb;case 35665:return wb;case 35666:return Eb;case 35674:return Ab;case 35675:return Tb;case 35676:return Cb;case 5124:case 35670:return Ib;case 35667:case 35671:return Rb;case 35668:case 35672:return Pb;case 35669:case 35673:return Lb;case 5125:return Nb;case 36294:return Db;case 36295:return Fb;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return zb}}function Vb(n,e){n.uniform1fv(this.addr,e)}function Gb(n,e){let t=es(e,this.size,2);n.uniform2fv(this.addr,t)}function Wb(n,e){let t=es(e,this.size,3);n.uniform3fv(this.addr,t)}function $b(n,e){let t=es(e,this.size,4);n.uniform4fv(this.addr,t)}function Xb(n,e){let t=es(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qb(n,e){let t=es(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yb(n,e){let t=es(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zb(n,e){n.uniform1iv(this.addr,e)}function Jb(n,e){n.uniform2iv(this.addr,e)}function Kb(n,e){n.uniform3iv(this.addr,e)}function jb(n,e){n.uniform4iv(this.addr,e)}function Qb(n,e){n.uniform1uiv(this.addr,e)}function eM(n,e){n.uniform2uiv(this.addr,e)}function tM(n,e){n.uniform3uiv(this.addr,e)}function nM(n,e){n.uniform4uiv(this.addr,e)}function iM(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uh:o=Tp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function rM(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ip,s[o])}function sM(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Rp,s[o])}function oM(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Cp,s[o])}function aM(n){switch(n){case 5126:return Vb;case 35664:return Gb;case 35665:return Wb;case 35666:return $b;case 35674:return Xb;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Kb;case 35669:case 35673:return jb;case 5125:return Qb;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return oM}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}},Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function fp(n,e){n.seq.push(e),n.map[e.id]=e}function lM(n,e,t){let i=n.name,r=i.length;for(Dh.lastIndex=0;;){let s=Dh.exec(i),o=Dh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){fp(t,l===void 0?new Oh(a,n,e):new Bh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new kh(a),fp(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);lM(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cM=37297,hM=0;function dM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var mp=new Ze;function uM(n){at._getMatrix(mp,at.workingColorSpace,n);let e=`mat3( ${mp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Es:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+dM(n.getShaderSource(e),a)}else return s}function fM(n,e){let t=uM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var pM={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[js]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[dh]:"Custom"};function mM(n,e){let t=pM[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new D;function gM(){at.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function xM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function co(n){return n!==""}function _p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(n){return n.replace(vM,MM)}var bM=new Map;function MM(n,e){let t=nt[e];if(t===void 0){let i=bM.get(e);if(i!==void 0)t=nt[i],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return zh(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(n){return n.replace(SM,wM)}function wM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var EM={[Ks]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function AM(n){return EM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[Ni]:"ENVMAP_TYPE_CUBE",[ji]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE_UV"};function CM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":TM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var IM={[ji]:"ENVMAP_MODE_REFRACTION"};function RM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function LM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":PM[n.combine]||"ENVMAP_BLENDING_NONE"}function NM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function DM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=AM(t),l=CM(t),h=RM(t),d=LM(t),u=NM(t),f=_M(t),m=xM(s),y=r.createProgram(),p,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`)):(p=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Nn?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,fM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=zh(o),o=_p(o,t),o=xp(o,t),a=zh(a),a=_p(a,t),a=xp(a,t),o=yp(o),a=yp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+p+o,M=v+g+a,E=pp(r,r.VERTEX_SHADER,b),w=pp(r,r.FRAGMENT_SHADER,M);r.attachShader(y,E),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function _(N){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(y)||"",O=r.getShaderInfoLog(E)||"",R=r.getShaderInfoLog(w)||"",k=F.trim(),$=O.trim(),H=R.trim(),J=!0,X=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,E,w);else{let Y=gp(r,E,"vertex"),ee=gp(r,w,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+Y+`
`+ee)}else k!==""?$e("WebGLProgram: Program Info Log:",k):($===""||H==="")&&(X=!1);X&&(N.diagnostics={runnable:J,programLog:k,vertexShader:{log:$,prefix:p},fragmentShader:{log:H,prefix:g}})}r.deleteShader(E),r.deleteShader(w),x=new Qr(r,y),T=yM(r,y)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(y,cM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=w,this}var FM=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function UM(n){return n===Ui||n===so||n===oo}function OM(n,e,t,i,r,s){let o=new Fr,a=new Hh,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function y(x,T,C,N,F,O){let R=N.fog,k=F.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||$,H),X=J&&J.mapping===Qs?J.image.height:null,Y=f[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ee=ee!==void 0?ee.length:0,we=0;k.morphAttributes.position!==void 0&&(we=1),k.morphAttributes.normal!==void 0&&(we=2),k.morphAttributes.color!==void 0&&(we=3);let je,Je,qe,K;if(Y){let yt=ti[Y];je=yt.vertexShader,Je=yt.fragmentShader}else{je=x.vertexShader,Je=x.fragmentShader;let yt=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,yt,ut),qe=yt.id,K=ut.id}let se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ge=F.isInstancedMesh===!0,Ie=F.isBatchedMesh===!0,ke=!!x.map,ot=!!x.matcap,j=!!J,ce=!!x.aoMap,de=!!x.lightMap,he=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,We=!!x.displacementMap,ze=!!x.emissiveMap,Ve=!!x.metalnessMap,Ne=!!x.roughnessMap,P=x.anisotropy>0,Qe=x.clearcoat>0,Ke=x.dispersion>0,I=x.retroreflectivity>0,S=x.iridescence>0,B=x.sheen>0,W=x.transmission>0,Z=P&&!!x.anisotropyMap,pe=Qe&&!!x.clearcoatMap,_e=Qe&&!!x.clearcoatNormalMap,te=Qe&&!!x.clearcoatRoughnessMap,ie=S&&!!x.iridescenceMap,ye=S&&!!x.iridescenceThicknessMap,Ue=B&&!!x.sheenColorMap,z=B&&!!x.sheenRoughnessMap,ne=!!x.specularMap,re=!!x.specularColorMap,ae=!!x.specularIntensityMap,be=W&&!!x.transmissionMap,L=W&&!!x.thicknessMap,fe=!!x.gradientMap,Q=!!x.alphaMap,ge=x.alphaTest>0,Me=!!x.alphaHash,oe=!!x.extensions,Le=Nn;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Le=n.toneMapping);let Oe={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:Je,defines:x.defines,customVertexShaderID:qe,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ie,batchingColor:Ie&&F._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&F.instanceColor!==null,instancingMorph:Ge&&F.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ot,envMap:j,envMapMode:j&&J.mapping,envMapCubeUVHeight:X,aoMap:ce,lightMap:de,bumpMap:he,normalMap:me,displacementMap:We,emissiveMap:ze,normalMapObjectSpace:me&&x.normalMapType===Of,normalMapTangentSpace:me&&x.normalMapType===Tl,packedNormalMap:me&&x.normalMapType===Tl&&UM(x.normalMap.format),metalnessMap:Ve,roughnessMap:Ne,anisotropy:P,anisotropyMap:Z,clearcoat:Qe,clearcoatMap:pe,clearcoatNormalMap:_e,clearcoatRoughnessMap:te,dispersion:Ke,retroreflection:I,iridescence:S,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:B,sheenColorMap:Ue,sheenRoughnessMap:z,specularMap:ne,specularColorMap:re,specularIntensityMap:ae,transmission:W,transmissionMap:be,thicknessMap:L,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:Me,combine:x.combine,mapUv:ke&&m(x.map.channel),aoMapUv:ce&&m(x.aoMap.channel),lightMapUv:de&&m(x.lightMap.channel),bumpMapUv:he&&m(x.bumpMap.channel),normalMapUv:me&&m(x.normalMap.channel),displacementMapUv:We&&m(x.displacementMap.channel),emissiveMapUv:ze&&m(x.emissiveMap.channel),metalnessMapUv:Ve&&m(x.metalnessMap.channel),roughnessMapUv:Ne&&m(x.roughnessMap.channel),anisotropyMapUv:Z&&m(x.anisotropyMap.channel),clearcoatMapUv:pe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&m(x.sheenRoughnessMap.channel),specularMapUv:ne&&m(x.specularMap.channel),specularColorMapUv:re&&m(x.specularColorMap.channel),specularIntensityMapUv:ae&&m(x.specularIntensityMap.channel),transmissionMapUv:be&&m(x.transmissionMap.channel),thicknessMapUv:L&&m(x.thicknessMap.channel),alphaMapUv:Q&&m(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||P),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(ke||Q),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jn,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(T,x),v(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function v(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let T=f[x.type],C;if(T){let N=ti[T];C=tp.clone(N.uniforms)}else C=x.uniforms;return C}function M(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new DM(n,T,x,r),l.push(C),h.set(T,C)),C}function E(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function _(){a.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:_}}function BM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function kM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,y,p,g){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function c(u,f,m,y,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(u,f,m,y,p,g);m.transmission>0?i.push(b):m.transparent===!0?r.push(b):t.push(b)}function l(u,f,m,y,p,g){let v=a(u,f,m,y,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||kM),i.length>1&&i.sort(f||bp),r.length>1&&r.sort(f||bp)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function zM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Mp,n.set(i,[o])):r>=s.length?(o=new Mp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function HM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function VM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var GM=0;function WM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $M(n){let e=new HM,t=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let r=new D,s=new bt,o=new bt;function a(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,v=0,b=0,M=0,E=0,w=0,_=0,x=0,T=0,C=0;l.sort(WM);for(let F=0,O=l.length;F<O;F++){let R=l[F],k=R.color,$=R.intensity,H=R.distance,J=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ui?J=R.shadow.map.texture:J=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*$,d+=k.g*$,u+=k.b*$;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],$);C++}else if(R.isSunLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ee=t.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=ee,i.sunShadowMap[m]=J;let Ee=Y.getViewportCount();for(let we=0;we<Ee;we++)i.sunShadowMatrix[y+we]=Y.getMatrix(we),i.sunShadowCascade[y+we]=Y._cascadeData[we];y+=Ee,m++}i.sun[f]=X,f++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ee=t.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=R.shadow.matrix,E++}i.directional[p]=X,p++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(k).multiplyScalar($),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[v]=X;let Y=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,Y.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Y.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=J,_++}v++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(k).multiplyScalar($),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=X,b++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let Y=R.shadow,ee=t.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=X,g++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar($),X.groundColor.copy(R.groundColor).multiplyScalar($),i.hemi[M]=X,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==b||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==x||N.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=b,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=x,N.numLightProbes=C,i.version=GM++)}function c(l,h){let d=0,u=0,f=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let M=l[v];if(M.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),u++}else if(M.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function Sp(n){let e=new $M(n),t=[],i=[],r=[];function s(u){d.camera=u,t.length=0,i.length=0,r.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function c(u){r.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function XM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sp(n),e.set(r,[a])):s>=o.length?(a=new Sp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],JM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],wp=new bt,lo=new D,Fh=new D;function KM(n,e,t){let i=new Br,r=new xe,s=new xe,o=new Tt,a=new Ta,c=new Ca,l={},h=t.maxTextureSize,d={[Kn]:on,[on]:Kn,[jn]:jn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:qM,fragmentShader:YM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(w,_,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ha&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=w.length;R<k;R++){let $=w[R],H=$.shadow;if(H===void 0){$e("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let J=H.getFrameExtents();r.multiply(J),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,H.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===qr){if($.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new hn(r.x,r.y,{format:Ui,type:Un,minFilter:$t,magFilter:$t,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Ci(r.x,r.y,Fn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Xn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt}else $.isPointLight?(H.map=new Nl(r.x),H.map.depthTexture=new ya(r.x,Dn)):(H.map=new hn(r.x,r.y),H.map.depthTexture=new Ci(r.x,r.y,Dn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Xn,this.type===Ks?(H.map.depthTexture.compareFunction=X?Il:Cl,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,x);for(let ee=0;ee<Y;ee++){let Ee=H.getCamera(ee);if($.isPointLight){let we=H.camera,je=H.matrix,Je=$.distance||we.far;Je!==we.far&&(we.far=Je,we.updateProjectionMatrix()),lo.setFromMatrixPosition($.matrixWorld),we.position.copy(lo),Fh.copy(we.position),Fh.add(ZM[ee]),we.up.copy(JM[ee]),we.lookAt(Fh),we.updateMatrixWorld(),je.makeTranslation(-lo.x,-lo.y,-lo.z),wp.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),H._frustum.setFromProjectionMatrix(wp,we.coordinateSystem,we.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(H.map),n.clear());let we=H.getViewport(ee);o.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),F.viewport(o)}i=H.getFrustum(ee),M(_,x,Ee,$,this.type)}H.isPointLightShadow!==!0&&this.type===qr&&v(H,x),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,N)};function v(w,_){let x=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new hn(r.x,r.y,{format:Ui,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,x,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,x,f,y,null)}function b(w,_,x,T){let C=null,N=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=x.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,O=_.uuid,R=l[F];R===void 0&&(R={},l[F]=R);let k=R[O];k===void 0&&(k=C.clone(),R[O]=k,_.addEventListener("dispose",E)),C=k}if(C.visible=_.visible,C.wireframe=_.wireframe,T===qr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=x}return C}function M(w,_,x,T,C){if(w.visible===!1)return;if(w.layers.test(_.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===qr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let O=e.update(w),R=w.material;if(Array.isArray(R)){let k=O.groups;for(let $=0,H=k.length;$<H;$++){let J=k[$],X=R[J.materialIndex];if(X&&X.visible){let Y=b(w,X,T,C);w.onBeforeShadow(n,w,_,x,O,Y,J),n.renderBufferDirect(x,null,O,Y,w,J),w.onAfterShadow(n,w,_,x,O,Y,J)}}}else if(R.visible){let k=b(w,R,T,C);w.onBeforeShadow(n,w,_,x,O,k,null),n.renderBufferDirect(x,null,O,k,w,null),w.onAfterShadow(n,w,_,x,O,k,null)}}let F=w.children;for(let O=0,R=F.length;O<R;O++)M(F[O],_,x,T,C)}function E(w){w.target.removeEventListener("dispose",E);for(let x in l){let T=l[x],C=w.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function jM(n,e){function t(){let L=!1,fe=new Tt,Q=null,ge=new Tt(0,0,0,0);return{setMask:function(Me){Q!==Me&&!L&&(n.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){L=Me},setClear:function(Me,oe,Le,Oe,yt){yt===!0&&(Me*=Oe,oe*=Oe,Le*=Oe),fe.set(Me,oe,Le,Oe),ge.equals(fe)===!1&&(n.clearColor(Me,oe,Le,Oe),ge.copy(fe))},reset:function(){L=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let L=!1,fe=!1,Q=null,ge=null,Me=null;return{setReversed:function(oe){if(fe!==oe){let Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),fe=oe;let Oe=Me;Me=null,this.setClear(Oe)}},getReversed:function(){return fe},setTest:function(oe){oe?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(oe){Q!==oe&&!L&&(n.depthMask(oe),Q=oe)},setFunc:function(oe){if(fe&&(oe=Zf[oe]),ge!==oe){switch(oe){case ra:n.depthFunc(n.NEVER);break;case sa:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case la:n.depthFunc(n.GEQUAL);break;case ca:n.depthFunc(n.GREATER);break;case ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=oe}},setLocked:function(oe){L=oe},setClear:function(oe){Me!==oe&&(Me=oe,fe&&(oe=1-oe),n.clearDepth(oe))},reset:function(){L=!1,Q=null,ge=null,Me=null,fe=!1}}}function r(){let L=!1,fe=null,Q=null,ge=null,Me=null,oe=null,Le=null,Oe=null,yt=null;return{setTest:function(ut){L||(ut?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(ut){fe!==ut&&!L&&(n.stencilMask(ut),fe=ut)},setFunc:function(ut,An,Bn){(Q!==ut||ge!==An||Me!==Bn)&&(n.stencilFunc(ut,An,Bn),Q=ut,ge=An,Me=Bn)},setOp:function(ut,An,Bn){(oe!==ut||Le!==An||Oe!==Bn)&&(n.stencilOp(ut,An,Bn),oe=ut,Le=An,Oe=Bn)},setLocked:function(ut){L=ut},setClear:function(ut){yt!==ut&&(n.clearStencil(ut),yt=ut)},reset:function(){L=!1,fe=null,Q=null,ge=null,Me=null,oe=null,Le=null,Oe=null,yt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,p=!1,g=null,v=null,b=null,M=null,E=null,w=null,_=null,x=new Ye(0,0,0),T=0,C=!1,N=null,F=null,O=null,R=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=J>=2);let Y=null,ee={},Ee=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),je=new Tt().fromArray(Ee),Je=new Tt().fromArray(we);function qe(L,fe,Q,ge){let Me=new Uint8Array(4),oe=n.createTexture();n.bindTexture(L,oe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Q;Le++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(fe+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return oe}let K={};K[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ir),he(!1),me(th),se(n.CULL_FACE),ce(Qn);function se(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Se(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ge(L,fe){return u[L]!==fe?(n.bindFramebuffer(L,fe),u[L]=fe,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ie(L,fe){let Q=m,ge=!1;if(L){Q=f.get(fe),Q===void 0&&(Q=[],f.set(fe,Q));let Me=L.textures;if(Q.length!==Me.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Le=Me.length;oe<Le;oe++)Q[oe]=n.COLOR_ATTACHMENT0+oe;Q.length=Me.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function ke(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let ot={[Ki]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ot[xf]=n.MIN,ot[yf]=n.MAX;let j={[vf]:n.ZERO,[bf]:n.ONE,[Mf]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[wf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[oh]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Rf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(L,fe,Q,ge,Me,oe,Le,Oe,yt,ut){if(L===Qn){p===!0&&(Se(n.BLEND),p=!1);return}if(p===!1&&(se(n.BLEND),p=!0),L!==mf){if(L!==g||ut!==C){if((v!==Ki||E!==Ki)&&(n.blendEquation(n.FUNC_ADD),v=Ki,E=Ki),ut)switch(L){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ih:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}b=null,M=null,w=null,_=null,x.set(0,0,0),T=0,g=L,C=ut}return}Me=Me||fe,oe=oe||Q,Le=Le||ge,(fe!==v||Me!==E)&&(n.blendEquationSeparate(ot[fe],ot[Me]),v=fe,E=Me),(Q!==b||ge!==M||oe!==w||Le!==_)&&(n.blendFuncSeparate(j[Q],j[ge],j[oe],j[Le]),b=Q,M=ge,w=oe,_=Le),(Oe.equals(x)===!1||yt!==T)&&(n.blendColor(Oe.r,Oe.g,Oe.b,yt),x.copy(Oe),T=yt),g=L,C=!1}function de(L,fe){L.side===jn?Se(n.CULL_FACE):se(n.CULL_FACE);let Q=L.side===on;fe&&(Q=!Q),he(Q),L.blending===Yr&&L.transparent===!1?ce(Qn):ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let ge=L.stencilWrite;a.setTest(ge),ge&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function me(L){L!==ff?(se(n.CULL_FACE),L!==F&&(L===th?n.cullFace(n.BACK):L===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),F=L}function We(L){L!==O&&(H&&n.lineWidth(L),O=L)}function ze(L,fe,Q){L?(se(n.POLYGON_OFFSET_FILL),(R!==fe||k!==Q)&&(R=fe,k=Q,o.getReversed()&&(fe=-fe),n.polygonOffset(fe,Q))):Se(n.POLYGON_OFFSET_FILL)}function Ve(L){L?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Ne(L){L===void 0&&(L=n.TEXTURE0+$-1),Y!==L&&(n.activeTexture(L),Y=L)}function P(L,fe,Q){Q===void 0&&(Y===null?Q=n.TEXTURE0+$-1:Q=Y);let ge=ee[Q];ge===void 0&&(ge={type:void 0,texture:void 0},ee[Q]=ge),(ge.type!==L||ge.texture!==fe)&&(Y!==Q&&(n.activeTexture(Q),Y=Q),n.bindTexture(L,fe||K[L]),ge.type=L,ge.texture=fe)}function Qe(){let L=ee[Y];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function S(){try{n.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function B(){try{n.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function pe(){try{n.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function _e(){try{n.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function te(){try{n.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ie(){try{n.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ye(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function Ue(L,fe){d[L]!==fe&&(n.pixelStorei(L,fe),d[L]=fe)}function z(L){je.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),je.copy(L))}function ne(L){Je.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Je.copy(L))}function re(L,fe){let Q=l.get(fe);Q===void 0&&(Q=new WeakMap,l.set(fe,Q));let ge=Q.get(L);ge===void 0&&(ge=n.getUniformBlockIndex(fe,L.name),Q.set(L,ge))}function ae(L,fe){let ge=l.get(fe).get(L);c.get(fe)!==ge&&(n.uniformBlockBinding(fe,ge,L.__bindingPointIndex),c.set(fe,ge))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,ee={},u={},f=new WeakMap,m=[],y=null,p=!1,g=null,v=null,b=null,M=null,E=null,w=null,_=null,x=new Ye(0,0,0),T=0,C=!1,N=null,F=null,O=null,R=null,k=null,je.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ge,drawBuffers:Ie,useProgram:ke,setBlending:ce,setMaterial:de,setFlipSided:he,setCullFace:me,setLineWidth:We,setPolygonOffset:ze,setScissorTest:Ve,activeTexture:Ne,bindTexture:P,unbindTexture:Qe,compressedTexImage2D:Ke,compressedTexImage3D:I,texImage2D:te,texImage3D:ie,pixelStorei:Ue,getParameter:ye,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:pe,texStorage3D:_e,texSubImage2D:S,texSubImage3D:B,compressedTexSubImage2D:W,compressedTexSubImage3D:Z,scissor:z,viewport:ne,reset:be}}function QM(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,S){return m?new OffscreenCanvas(I,S):As("canvas")}function p(I,S,B){let W=1,Z=Ke(I);if((Z.width>B||Z.height>B)&&(W=B/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(W*Z.width),_e=Math.floor(W*Z.height);u===void 0&&(u=y(pe,_e));let te=S?y(pe,_e):u;return te.width=pe,te.height=_e,te.getContext("2d").drawImage(I,0,0,pe,_e),$e("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+pe+"x"+_e+")."),te}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function g(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,B,W,Z,pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _e;W&&(_e=e.get("EXT_texture_norm16"),_e||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===n.RED&&(B===n.FLOAT&&(te=n.R32F),B===n.HALF_FLOAT&&(te=n.R16F),B===n.UNSIGNED_BYTE&&(te=n.R8),B===n.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),B===n.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.R8UI),B===n.UNSIGNED_SHORT&&(te=n.R16UI),B===n.UNSIGNED_INT&&(te=n.R32UI),B===n.BYTE&&(te=n.R8I),B===n.SHORT&&(te=n.R16I),B===n.INT&&(te=n.R32I)),S===n.RG&&(B===n.FLOAT&&(te=n.RG32F),B===n.HALF_FLOAT&&(te=n.RG16F),B===n.UNSIGNED_BYTE&&(te=n.RG8),B===n.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),B===n.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RG8UI),B===n.UNSIGNED_SHORT&&(te=n.RG16UI),B===n.UNSIGNED_INT&&(te=n.RG32UI),B===n.BYTE&&(te=n.RG8I),B===n.SHORT&&(te=n.RG16I),B===n.INT&&(te=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGB8UI),B===n.UNSIGNED_SHORT&&(te=n.RGB16UI),B===n.UNSIGNED_INT&&(te=n.RGB32UI),B===n.BYTE&&(te=n.RGB8I),B===n.SHORT&&(te=n.RGB16I),B===n.INT&&(te=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),B===n.UNSIGNED_INT&&(te=n.RGBA32UI),B===n.BYTE&&(te=n.RGBA8I),B===n.SHORT&&(te=n.RGBA16I),B===n.INT&&(te=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),B===n.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),S===n.RGBA){let ie=pe?Es:at.getTransfer(Z);B===n.FLOAT&&(te=n.RGBA32F),B===n.HALF_FLOAT&&(te=n.RGBA16F),B===n.UNSIGNED_BYTE&&(te=ie===mt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),B===n.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(I,S){let B;return I?S===null||S===Dn||S===Jr?B=n.DEPTH24_STENCIL8:S===Fn?B=n.DEPTH32F_STENCIL8:S===Zr&&(B=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Dn||S===Jr?B=n.DEPTH_COMPONENT24:S===Fn?B=n.DEPTH_COMPONENT32F:S===Zr&&(B=n.DEPTH_COMPONENT16),B}function w(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function _(I){let S=I.target;S.removeEventListener("dispose",_),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function x(I){let S=I.target;S.removeEventListener("dispose",x),N(S)}function T(I){let S=i.get(I);if(S.__webglInit===void 0)return;let B=I.source,W=f.get(B);if(W){let Z=W[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&C(I),Object.keys(W).length===0&&f.delete(B)}i.remove(I)}function C(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let B=I.source,W=f.get(B);delete W[S.__cacheKey],o.memory.textures--}function N(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(S.__webglFramebuffer[W]))for(let Z=0;Z<S.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(S.__webglFramebuffer[W]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[W])}else{if(Array.isArray(S.__webglFramebuffer))for(let W=0;W<S.__webglFramebuffer.length;W++)n.deleteFramebuffer(S.__webglFramebuffer[W]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let W=0;W<S.__webglColorRenderbuffer.length;W++)S.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[W]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=I.textures;for(let W=0,Z=B.length;W<Z;W++){let pe=i.get(B[W]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(B[W])}i.remove(I)}let F=0;function O(){F=0}function R(){return F}function k(I){F=I}function $(){let I=F;return I>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,I}function H(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function J(I,S){let B=i.get(I);if(I.isVideoTexture&&P(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let W=I.image;if(W===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(B,I,S);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function X(I,S){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Se(B,I,S);return}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function Y(I,S){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Se(B,I,S);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function ee(I,S){let B=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&B.__version!==I.version){Ge(B,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let Ee={[Rr]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},we={[kt]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},je={[kf]:n.NEVER,[Wf]:n.ALWAYS,[zf]:n.LESS,[Cl]:n.LEQUAL,[Hf]:n.EQUAL,[Il]:n.GEQUAL,[Vf]:n.GREATER,[Gf]:n.NOTEQUAL};function Je(I,S){if(S.type===Fn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===Wa||S.magFilter===eo||S.magFilter===Di||S.minFilter===$t||S.minFilter===Wa||S.minFilter===eo||S.minFilter===Di)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ee[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ee[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ee[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,we[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,we[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===kt||S.minFilter!==eo&&S.minFilter!==Di||S.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(I,S){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",_));let W=S.source,Z=f.get(W);Z===void 0&&(Z={},f.set(W,Z));let pe=H(S);if(pe!==I.__cacheKey){Z[pe]===void 0&&(Z[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[pe].usedTimes++;let _e=Z[I.__cacheKey];_e!==void 0&&(Z[I.__cacheKey].usedTimes--,_e.usedTimes===0&&C(S)),I.__cacheKey=pe,I.__webglTexture=Z[pe].texture}return B}function K(I,S,B){return Math.floor(Math.floor(I/B)/S)}function se(I,S,B,W){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,W,S.data);else{pe.sort((Ue,z)=>Ue.start-z.start);let _e=0;for(let Ue=1;Ue<pe.length;Ue++){let z=pe[_e],ne=pe[Ue],re=z.start+z.count,ae=K(ne.start,S.width,4),be=K(z.start,S.width,4);ne.start<=re+1&&ae===be&&K(ne.start+ne.count-1,S.width,4)===ae?z.count=Math.max(z.count,ne.start+ne.count-z.start):(++_e,pe[_e]=ne)}pe.length=_e+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ue=0,z=pe.length;Ue<z;Ue++){let ne=pe[Ue],re=Math.floor(ne.start/4),ae=Math.ceil(ne.count/4),be=re%S.width,L=Math.floor(re/S.width),fe=ae,Q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,be,L,fe,Q,B,W,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Se(I,S,B){let W=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(W=n.TEXTURE_3D);let Z=qe(I,S),pe=S.source;t.bindTexture(W,I.__webglTexture,n.TEXTURE0+B);let _e=i.get(pe);if(pe.version!==_e.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Q=at.getPrimaries(at.workingColorSpace),ge=S.colorSpace===On?null:at.getPrimaries(S.colorSpace),Me=S.colorSpace===On||Q===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=p(S.image,!1,r.maxTextureSize);ie=Qe(S,ie);let ye=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),z=M(S.internalFormat,ye,Ue,S.normalized,S.colorSpace,S.isVideoTexture);Je(W,S);let ne,re=S.mipmaps,ae=S.isVideoTexture!==!0,be=_e.__version===void 0||Z===!0,L=pe.dataReady,fe=w(S,ie);if(S.isDepthTexture)z=E(S.format===Fi,S.type),be&&(ae?t.texStorage2D(n.TEXTURE_2D,1,z,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,z,ie.width,ie.height,0,ye,Ue,null));else if(S.isDataTexture)if(re.length>0){ae&&be&&t.texStorage2D(n.TEXTURE_2D,fe,z,re[0].width,re[0].height);for(let Q=0,ge=re.length;Q<ge;Q++)ne=re[Q],ae?L&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ne.width,ne.height,ye,Ue,ne.data):t.texImage2D(n.TEXTURE_2D,Q,z,ne.width,ne.height,0,ye,Ue,ne.data);S.generateMipmaps=!1}else ae?(be&&t.texStorage2D(n.TEXTURE_2D,fe,z,ie.width,ie.height),L&&se(S,ie,ye,Ue)):t.texImage2D(n.TEXTURE_2D,0,z,ie.width,ie.height,0,ye,Ue,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,z,re[0].width,re[0].height,ie.depth);for(let Q=0,ge=re.length;Q<ge;Q++)if(ne=re[Q],S.format!==wn)if(ye!==null)if(ae){if(L)if(S.layerUpdates.size>0){let Me=Ih(ne.width,ne.height,S.format,S.type);for(let oe of S.layerUpdates){let Le=ne.data.subarray(oe*Me/ne.data.BYTES_PER_ELEMENT,(oe+1)*Me/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,oe,ne.width,ne.height,1,ye,Le)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ne.width,ne.height,ie.depth,ye,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,z,ne.width,ne.height,ie.depth,0,ne.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ne.width,ne.height,ie.depth,ye,Ue,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,z,ne.width,ne.height,ie.depth,0,ye,Ue,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ae&&be&&t.texStorage2D(n.TEXTURE_2D,fe,z,re[0].width,re[0].height);for(let Q=0,ge=re.length;Q<ge;Q++)ne=re[Q],S.format!==wn?ye!==null?ae?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,z,ne.width,ne.height,0,ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?L&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ne.width,ne.height,ye,Ue,ne.data):t.texImage2D(n.TEXTURE_2D,Q,z,ne.width,ne.height,0,ye,Ue,ne.data)}else if(S.isDataArrayTexture)if(ae){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,z,ie.width,ie.height,ie.depth),L)if(S.layerUpdates.size>0){let Q=Ih(ie.width,ie.height,S.format,S.type);for(let ge of S.layerUpdates){let Me=ie.data.subarray(ge*Q/ie.data.BYTES_PER_ELEMENT,(ge+1)*Q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ie.width,ie.height,1,ye,Ue,Me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ue,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ie.width,ie.height,ie.depth,0,ye,Ue,ie.data);else if(S.isData3DTexture)ae?(be&&t.texStorage3D(n.TEXTURE_3D,fe,z,ie.width,ie.height,ie.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ue,ie.data)):t.texImage3D(n.TEXTURE_3D,0,z,ie.width,ie.height,ie.depth,0,ye,Ue,ie.data);else if(S.isFramebufferTexture){if(be)if(ae)t.texStorage2D(n.TEXTURE_2D,fe,z,ie.width,ie.height);else{let Q=ie.width,ge=ie.height;for(let Me=0;Me<fe;Me++)t.texImage2D(n.TEXTURE_2D,Me,z,Q,ge,0,ye,Ue,null),Q>>=1,ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let Q=n.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ie.parentNode!==Q){Q.appendChild(ie),d.add(S),Q.onpaint=ge=>{let Me=ge.changedElements;for(let oe of d)Me.includes(oe.image)&&(oe.needsUpdate=!0)},Q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let Me=n.RGBA,oe=n.RGBA,Le=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,oe,Le,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(ae&&be){let Q=Ke(re[0]);t.texStorage2D(n.TEXTURE_2D,fe,z,Q.width,Q.height)}for(let Q=0,ge=re.length;Q<ge;Q++)ne=re[Q],ae?L&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ye,Ue,ne):t.texImage2D(n.TEXTURE_2D,Q,z,ye,Ue,ne);S.generateMipmaps=!1}else if(ae){if(be){let Q=Ke(ie);t.texStorage2D(n.TEXTURE_2D,fe,z,Q.width,Q.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,ie)}else t.texImage2D(n.TEXTURE_2D,0,z,ye,Ue,ie);g(S)&&v(W),_e.__version=pe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ge(I,S,B){if(S.image.length!==6)return;let W=qe(I,S),Z=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+B);let pe=i.get(Z);if(Z.version!==pe.__version||W===!0){t.activeTexture(n.TEXTURE0+B);let _e=at.getPrimaries(at.workingColorSpace),te=S.colorSpace===On?null:at.getPrimaries(S.colorSpace),ie=S.colorSpace===On||_e===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ye=S.isCompressedTexture||S.image[0].isCompressedTexture,Ue=S.image[0]&&S.image[0].isDataTexture,z=[];for(let oe=0;oe<6;oe++)!ye&&!Ue?z[oe]=p(S.image[oe],!0,r.maxCubemapSize):z[oe]=Ue?S.image[oe].image:S.image[oe],z[oe]=Qe(S,z[oe]);let ne=z[0],re=s.convert(S.format,S.colorSpace),ae=s.convert(S.type),be=M(S.internalFormat,re,ae,S.normalized,S.colorSpace),L=S.isVideoTexture!==!0,fe=pe.__version===void 0||W===!0,Q=Z.dataReady,ge=w(S,ne);Je(n.TEXTURE_CUBE_MAP,S);let Me;if(ye){L&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,be,ne.width,ne.height);for(let oe=0;oe<6;oe++){Me=z[oe].mipmaps;for(let Le=0;Le<Me.length;Le++){let Oe=Me[Le];S.format!==wn?re!==null?L?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Oe.width,Oe.height,re,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,be,Oe.width,Oe.height,0,Oe.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Oe.width,Oe.height,re,ae,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,be,Oe.width,Oe.height,0,re,ae,Oe.data)}}}else{if(Me=S.mipmaps,L&&fe){Me.length>0&&ge++;let oe=Ke(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,be,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Ue){L?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,z[oe].width,z[oe].height,re,ae,z[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,be,z[oe].width,z[oe].height,0,re,ae,z[oe].data);for(let Le=0;Le<Me.length;Le++){let yt=Me[Le].image[oe].image;L?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,yt.width,yt.height,re,ae,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,be,yt.width,yt.height,0,re,ae,yt.data)}}else{L?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,re,ae,z[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,be,re,ae,z[oe]);for(let Le=0;Le<Me.length;Le++){let Oe=Me[Le];L?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,re,ae,Oe.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,be,re,ae,Oe.image[oe])}}}g(S)&&v(n.TEXTURE_CUBE_MAP),pe.__version=Z.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ie(I,S,B,W,Z,pe){let _e=s.convert(B.format,B.colorSpace),te=s.convert(B.type),ie=M(B.internalFormat,_e,te,B.normalized,B.colorSpace),ye=i.get(S),Ue=i.get(B);if(Ue.__renderTarget=S,!ye.__hasExternalTextures){let z=Math.max(1,S.width>>pe),ne=Math.max(1,S.height>>pe);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,pe,ie,z,ne,S.depth,0,_e,te,null):t.texImage2D(Z,pe,ie,z,ne,0,_e,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,Ue.__webglTexture,0,Ve(S)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,Ue.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let W=S.depthTexture,Z=W&&W.isDepthTexture?W.type:null,pe=E(S.stencilBuffer,Z),_e=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ne(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(S),pe,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(S),pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,I)}else{let W=S.textures;for(let Z=0;Z<W.length;Z++){let pe=W[Z],_e=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),ie=M(pe.internalFormat,_e,te,pe.normalized,pe.colorSpace);Ne(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(S),ie,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(S),ie,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ie,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(I,S,B){let W=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(S.depthTexture);if(Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,S.depthTexture.addEventListener("dispose",_)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Je(n.TEXTURE_CUBE_MAP,S.depthTexture);let ye=s.convert(S.depthTexture.format),Ue=s.convert(S.depthTexture.type),z;S.depthTexture.format===Xn?z=n.DEPTH_COMPONENT24:S.depthTexture.format===Fi&&(z=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,z,S.width,S.height,0,ye,Ue,null)}}else J(S.depthTexture,0);let pe=Z.__webglTexture,_e=Ve(S),te=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ie=S.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xn)Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,pe,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,pe,0);else if(S.depthTexture.format===Fi)Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,pe,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(I){let S=i.get(I),B=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let W=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),W){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=W}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let W=0;W<6;W++)ot(S.__webglFramebuffer[W],I,W);else{let W=I.texture.mipmaps;W&&W.length>0?ot(S.__webglFramebuffer[0],I,0):ot(S.__webglFramebuffer,I,0)}else if(B){S.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[W]),S.__webglDepthbuffer[W]===void 0)S.__webglDepthbuffer[W]=n.createRenderbuffer(),ke(S.__webglDepthbuffer[W],I,!1);else{let Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,pe)}}else{let W=I.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ke(S.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(I,S,B){let W=i.get(I);S!==void 0&&Ie(W.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&j(I)}function de(I){let S=I.texture,B=i.get(I),W=i.get(S);I.addEventListener("dispose",x);let Z=I.textures,pe=I.isWebGLCubeRenderTarget===!0,_e=Z.length>1;if(_e||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=S.version,o.memory.textures++),pe){B.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[te]=[];for(let ie=0;ie<S.mipmaps.length;ie++)B.__webglFramebuffer[te][ie]=n.createFramebuffer()}else B.__webglFramebuffer[te]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)B.__webglFramebuffer[te]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(_e)for(let te=0,ie=Z.length;te<ie;te++){let ye=i.get(Z[te]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ne(I)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let te=0;te<Z.length;te++){let ie=Z[te];B.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[te]);let ye=s.convert(ie.format,ie.colorSpace),Ue=s.convert(ie.type),z=M(ie.internalFormat,ye,Ue,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),ne=Ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,B.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Je(n.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Ie(B.__webglFramebuffer[te][ie],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Ie(B.__webglFramebuffer[te],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(S)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let te=0,ie=Z.length;te<ie;te++){let ye=Z[te],Ue=i.get(ye),z=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,Ue.__webglTexture),Je(z,ye),Ie(B.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+te,z,0),g(ye)&&v(z)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,W.__webglTexture),Je(te,S),S.mipmaps&&S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Ie(B.__webglFramebuffer[ie],I,S,n.COLOR_ATTACHMENT0,te,ie);else Ie(B.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,te,0);g(S)&&v(te),t.unbindTexture()}I.depthBuffer&&j(I)}function he(I){let S=I.textures;for(let B=0,W=S.length;B<W;B++){let Z=S[B];if(g(Z)){let pe=b(I),_e=i.get(Z).__webglTexture;t.bindTexture(pe,_e),v(pe),t.unbindTexture()}}}let me=[],We=[];function ze(I){if(I.samples>0){if(Ne(I)===!1){let S=I.textures,B=I.width,W=I.height,Z=n.COLOR_BUFFER_BIT,pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(I),te=S.length>1;if(te)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ie=I.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Ue=i.get(S[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,B,W,0,0,B,W,Z,n.NEAREST),c===!0&&(me.length=0,We.length=0,me.push(n.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(me.push(pe),We.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,We)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Ue=i.get(S[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ve(I){return Math.min(r.maxSamples,I.samples)}function Ne(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function P(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Qe(I,S){let B=I.colorSpace,W=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==ws&&B!==On&&(at.getTransfer(B)===mt?(W!==wn||Z!==dn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",B)),S}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=O,this.getTextureUnits=R,this.setTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=ee,this.rebindTextures=ce,this.setupRenderTarget=de,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function eS(n,e){function t(i,r=On){let s,o=at.getTransfer(r);if(i===dn)return n.UNSIGNED_BYTE;if(i===Xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===$a)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===wn)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===Ya)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===Za)return n.RG_INTEGER;if(i===Ja)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===ro)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===ja||i===Qa||i===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===so||i===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tl||i===nl)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===il)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return s.COMPRESSED_R11_EAC;if(i===sl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===so)return s.COMPRESSED_RG11_EAC;if(i===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===al||i===ll||i===cl||i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===al)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bl)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===El||i===oo||i===Al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gn({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends qn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new Gh,g={},v=t.getContextAttributes(),b=null,M=null,E=[],w=[],_=new xe,x=null,T=null,C=new Wt;C.viewport=new Tt;let N=new Wt;N.viewport=new Tt;let F=[C,N],O=new za,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=E[K];return se===void 0&&(se=new Ur,E[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=E[K];return se===void 0&&(se=new Ur,E[K]=se),se.getGripSpace()},this.getHand=function(K){let se=E[K];return se===void 0&&(se=new Ur,E[K]=se),se.getHandSpace()};function $(K){let se=w.indexOf(K.inputSource);if(se===-1)return;let Se=E[se];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",J);for(let K=0;K<E.length;K++){let se=w[K];se!==null&&(w[K]=null,E[K].disconnect(se))}R=null,k=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),f=null,u=null,d=null,r=null,M=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",H),r.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ge=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Fi:Xn,Ge=v.stencil?Jr:Dn);let ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new hn(u.textureWidth,u.textureHeight,{format:wn,type:dn,depthTexture:new Ci(u.textureWidth,u.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(K){for(let se=0;se<K.removed.length;se++){let Se=K.removed[se],Ge=w.indexOf(Se);Ge>=0&&(w[Ge]=null,E[Ge].disconnect(Se))}for(let se=0;se<K.added.length;se++){let Se=K.added[se],Ge=w.indexOf(Se);if(Ge===-1){for(let ke=0;ke<E.length;ke++)if(ke>=w.length){w.push(Se),Ge=ke;break}else if(w[ke]===null){w[ke]=Se,Ge=ke;break}if(Ge===-1)break}let Ie=E[Ge];Ie&&Ie.connect(Se)}}let X=new D,Y=new D;function ee(K,se,Se){X.setFromMatrixPosition(se.matrixWorld),Y.setFromMatrixPosition(Se.matrixWorld);let Ge=X.distanceTo(Y),Ie=se.projectionMatrix.elements,ke=Se.projectionMatrix.elements,ot=Ie[14]/(Ie[10]-1),j=Ie[14]/(Ie[10]+1),ce=(Ie[9]+1)/Ie[5],de=(Ie[9]-1)/Ie[5],he=(Ie[8]-1)/Ie[0],me=(ke[8]+1)/ke[0],We=ot*he,ze=ot*me,Ve=Ge/(-he+me),Ne=Ve*-he;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let P=ot+Ve,Qe=j+Ve,Ke=We-Ne,I=ze+(Ge-Ne),S=ce*j/Qe*P,B=de*j/Qe*P;K.projectionMatrix.makePerspective(Ke,I,S,B,P,Qe),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ee(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let se=K.near,Se=K.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),O.near=N.near=C.near=se,O.far=N.far=C.far=Se,(R!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,k=O.far),O.layers.mask=K.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Ge=K.parent,Ie=O.cameras;Ee(O,Ge);for(let ke=0;ke<Ie.length;ke++)Ee(Ie[ke],Ge);Ie.length===2?ee(O,C,N):O.projectionMatrix.copy(C.projectionMatrix),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),we(K,O,Ge)};function we(K,se,Se){Se===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let je=null;function Je(K,se){if(h=se.getViewerPose(l||o),m=se,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ge=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Ge=!0);for(let j=0;j<Se.length;j++){let ce=Se[j],de=null;if(f!==null)de=f.getViewport(ce);else{let me=d.getViewSubImage(u,ce);de=me.viewport,j===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let he=F[j];he===void 0&&(he=new Wt,he.layers.enable(j),he.viewport=new Tt,F[j]=he),he.matrix.fromArray(ce.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ce.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(de.x,de.y,de.width,de.height),j===0&&(O.matrix.copy(he.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ge===!0&&O.cameras.push(he)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let j=d.getDepthInformation(Se[0]);j&&j.isValid&&j.texture&&p.init(j,r.renderState)}if(Ie&&Ie.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let j=0;j<Se.length;j++){let ce=Se[j].camera;if(ce){let de=g[ce];de||(de=new Ns,g[ce]=de);let he=d.getCameraImage(ce);de.sourceTexture=he}}}}for(let Se=0;Se<E.length;Se++){let Ge=w[Se],Ie=E[Se];Ge!==null&&Ie!==void 0&&Ie.update(Ge,se,l||o)}je&&je(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let qe=new Ep;qe.setAnimationLoop(Je),this.setAnimationLoop=function(K){je=K},this.dispose=function(){}}},iS=new bt,Pp=new Ze;Pp.set(-1,0,0,0,1,0,0,0,1);function rS(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Ah(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),y(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,b):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===on&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===on&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(iS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let w=E.program;i.uniformBlockBinding(M,w)}function l(M,E){let w=r[M.id];w===void 0&&(p(M),w=h(M),r[M.id]=w,M.addEventListener("dispose",v));let _=E.program;i.updateUBOMapping(M,_);let x=e.render.frame;s[M.id]!==x&&(u(M),s[M.id]=x)}function h(M){let E=d();M.__bindingPointIndex=E;let w=n.createBuffer(),_=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,w),w}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let E=r[M.id],w=M.uniforms,_=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let x=0,T=w.length;x<T;x++){let C=w[x];if(Array.isArray(C))for(let N=0,F=C.length;N<F;N++)f(C[N],x,N,_);else f(C,x,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,E,w,_){if(y(M,E,w,_)===!0){let x=M.__offset,T=M.value;if(Array.isArray(T)){let C=0;for(let N=0;N<T.length;N++){let F=T[N],O=g(F);m(F,M.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,M.__data)}}function m(M,E,w){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,w)}function y(M,E,w,_){let x=M.value,T=E+"_"+w;if(_[T]===void 0)return typeof x=="number"||typeof x=="boolean"?_[T]=x:ArrayBuffer.isView(x)?_[T]=x.slice():_[T]=x.clone(),!0;{let C=_[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return _[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(M){let E=M.uniforms,w=0,_=16;for(let T=0,C=E.length;T<C;T++){let N=Array.isArray(E[T])?E[T]:[E[T]];for(let F=0,O=N.length;F<O;F++){let R=N[F],k=Array.isArray(R.value)?R.value:[R.value];for(let $=0,H=k.length;$<H;$++){let J=k[$],X=g(J),Y=w%_,ee=Y%X.boundary,Ee=Y+ee;w+=ee,Ee!==0&&_-Ee<X.storage&&(w+=_-Ee),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=w,w+=X.storage}}}let x=w%_;return x>0&&(w+=_-x),M.__size=w,M.__cache={},this}function g(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",M),E}function v(M){let E=M.target;E.removeEventListener("dispose",v);let w=o.indexOf(E.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function b(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:b}}var oS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function aS(){return ei===null&&(ei=new ga(oS,16,16,Ui,Un),ei.name="DFG_LUT",ei.minFilter=$t,ei.magFilter=$t,ei.wrapS=$n,ei.wrapT=$n,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Dl=class{constructor(e={}){let{canvas:t=Xf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,p=new Set([Ja,Za,Ya]),g=new Set([dn,Dn,Zr,Jr,Xa,qa]),v=new Uint32Array(4),b=new Int32Array(4),M=new D,E=null,w=null,_=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,O=null,R=null,k=null;this._outputColorSpace=Gt;let $=0,H=0,J=null,X=-1,Y=null,ee=new Tt,Ee=new Tt,we=null,je=new Ye(0),Je=0,qe=t.width,K=t.height,se=1,Se=null,Ge=null,Ie=new Tt(0,0,qe,K),ke=new Tt(0,0,qe,K),ot=!1,j=new Br,ce=!1,de=!1,he=new bt,me=new D,We=new Tt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ne(){return J===null?se:1}let P=i;function Qe(A,U){return t.getContext(A,U)}let Ke,I,S,B,W,Z,pe,_e,te,ie,ye,Ue,z,ne,re,ae,be,L,fe,Q,ge,Me,oe;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",An,!1),P===null){let U="webgl2";if(P=Qe(U,A),P===null)throw Qe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(A){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Xe("WebGLRenderer: "+A.message),A}function Le(){Ke=new pb(P),Ke.init(),ge=new eS(P,Ke),I=new rb(P,Ke,e,ge),S=new jM(P,Ke),I.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),O=P.createFramebuffer(),R=P.createFramebuffer(),k=P.createFramebuffer(),B=new _b(P),W=new BM,Z=new QM(P,Ke,S,W,I,ge,B),pe=new fb(C),_e=new yx(P),Me=new nb(P,_e),te=new mb(P,_e,B,Me),ie=new yb(P,te,_e,Me,B),L=new xb(P,I,Z),re=new sb(W),ye=new OM(C,pe,Ke,I,Me,re),Ue=new rS(C,W),z=new zM,ne=new XM(Ke),be=new tb(C,pe,S,ie,m,c),ae=new KM(C,ie,I),oe=new sS(P,B,I,S),fe=new ib(P,Ke,B),Q=new gb(P,Ke,B),B.programs=ye.programs,C.capabilities=I,C.extensions=Ke,C.properties=W,C.renderLists=z,C.shadowMap=ae,C.state=S,C.info=B}y!==dn&&(T=new bb(y,t.width,t.height,a,r,s));let Oe=new Wh(C,P);this.xr=Oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(qe,K,!1))},this.getSize=function(A){return A.set(qe,K)},this.setSize=function(A,U,q=!0){if(Oe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=A,K=U,t.width=Math.floor(A*se),t.height=Math.floor(U*se),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(qe*se,K*se).floor()},this.setDrawingBufferSize=function(A,U,q){qe=A,K=U,se=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===dn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,U,q,V){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,U,q,V),S.viewport(ee.copy(Ie).multiplyScalar(se).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,U,q,V){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,U,q,V),S.scissor(Ee.copy(ke).multiplyScalar(se).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){S.setScissorTest(ot=A)},this.setOpaqueSort=function(A){Se=A},this.setTransparentSort=function(A){Ge=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let V=0;if(A){let G=!1;if(J!==null){let Ce=J.texture.format;G=p.has(Ce)}if(G){let Ce=J.texture.type,Pe=g.has(Ce),Te=be.getClearColor(),De=be.getClearAlpha(),Be=Te.r,tt=Te.g,st=Te.b;Pe?(v[0]=Be,v[1]=tt,v[2]=st,v[3]=De,P.clearBufferuiv(P.COLOR,0,v)):(b[0]=Be,b[1]=tt,b[2]=st,b[3]=De,P.clearBufferiv(P.COLOR,0,b))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",An,!1),be.dispose(),z.dispose(),ne.dispose(),W.dispose(),pe.dispose(),ie.dispose(),Me.dispose(),oe.dispose(),ye.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",td),Oe.removeEventListener("sessionend",nd),ki.stop()};function yt(A){A.preventDefault(),Sh("WebGLRenderer: Context Lost."),N=!0}function ut(){Sh("WebGLRenderer: Context Restored."),N=!1;let A=B.autoReset,U=ae.enabled,q=ae.autoUpdate,V=ae.needsUpdate,G=ae.type;Le(),B.autoReset=A,ae.enabled=U,ae.autoUpdate=q,ae.needsUpdate=V,ae.type=G}function An(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Bn(A){let U=A.target;U.removeEventListener("dispose",Bn),rm(U)}function rm(A){sm(A),W.remove(A)}function sm(A){let U=W.get(A).programs;U!==void 0&&(U.forEach(function(q){ye.releaseProgram(q)}),A.isShaderMaterial&&ye.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,V,G,Ce){U===null&&(U=ze);let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,Te=lm(A,U,q,V,G);S.setMaterial(V,Pe);let De=q.index,Be=1;if(V.wireframe===!0){if(De=te.getWireframeAttribute(q),De===void 0)return;Be=2}let tt=q.drawRange,st=q.attributes.position,Fe=tt.start*Be,ft=(tt.start+tt.count)*Be;Ce!==null&&(Fe=Math.max(Fe,Ce.start*Be),ft=Math.min(ft,(Ce.start+Ce.count)*Be)),De!==null?(Fe=Math.max(Fe,0),ft=Math.min(ft,De.count)):st!=null&&(Fe=Math.max(Fe,0),ft=Math.min(ft,st.count));let Pt=ft-Fe;if(Pt<0||Pt===1/0)return;Me.setup(G,V,Te,q,De);let St,xt=fe;if(De!==null&&(St=_e.get(De),xt=Q,xt.setIndex(St)),G.isMesh)V.wireframe===!0?(S.setLineWidth(V.wireframeLinewidth*Ne()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(G.isLine){let qt=V.linewidth;qt===void 0&&(qt=1),S.setLineWidth(qt*Ne()),G.isLineSegments?xt.setMode(P.LINES):G.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else G.isPoints?xt.setMode(P.POINTS):G.isSprite&&xt.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))xt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,Re=G._multiDrawCounts,jt=G._multiDrawCount,ct=De?_e.get(De).bytesPerElement:1,xn=W.get(V).currentProgram.getUniforms();for(let kn=0;kn<jt;kn++)xn.setValue(P,"_gl_DrawID",kn),xt.render(qt[kn]/ct,Re[kn])}else if(G.isInstancedMesh)xt.renderInstances(Fe,Pt,G.count);else if(q.isInstancedBufferGeometry){let qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Re=Math.min(q.instanceCount,qt);xt.renderInstances(Fe,Pt,Re)}else xt.render(Fe,Pt)};function ed(A,U,q,V){F!==null&&A.isNodeMaterial&&F.setObject(V,A),ce===!0&&re.setState(A,q,!1),A.transparent===!0&&A.side===jn&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,_o(A,U,V),A.side=Kn,A.needsUpdate=!0,_o(A,U,V),A.side=jn):_o(A,U,V)}this.compile=function(A,U,q=null){q===null&&(q=A),F!==null&&F.renderStart(A,U,q),w=ne.get(q),w.init(U),x.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),de=this.localClippingEnabled,ce=re.init(this.clippingPlanes,de),ce===!0&&re.setGlobalState(this.clippingPlanes,U),F!==null&&ae.render(w.state.shadowsArray,q,U);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ce=G.material;if(Ce)if(Array.isArray(Ce))for(let Pe=0;Pe<Ce.length;Pe++){let Te=Ce[Pe];ed(Te,q,U,G),V.add(Te)}else ed(Ce,q,U,G),V.add(Ce)}),w=x.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(A,U,q=null){let V=this.compile(A,U,q);return new Promise(G=>{function Ce(){if(V.forEach(function(Pe){let De=W.get(Pe).currentProgram;(De===void 0||De.isReady())&&V.delete(Pe)}),V.size===0){G(A);return}setTimeout(Ce,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Wl=null;function om(A){Wl&&Wl(A)}function td(){ki.stop()}function nd(){ki.start()}let ki=new Ep;ki.setAnimationLoop(om),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(A){Wl=A,Oe.setAnimationLoop(A),A===null?ki.stop():ki.start()},Oe.addEventListener("sessionstart",td),Oe.addEventListener("sessionend",nd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(A,U);let q=Oe.enabled===!0&&Oe.isPresenting===!0,V=T!==null&&(J===null||q)&&T.begin(C,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(U),U=Oe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,J),w=ne.get(A,x.length),w.init(U),w.state.textureUnits=Z.getTextureUnits(),x.push(w),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(he,Pn,U.reversedDepth),de=this.localClippingEnabled,ce=re.init(this.clippingPlanes,de),E=z.get(A,_.length),E.init(),_.push(E),Oe.enabled===!0&&Oe.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&$l(Pe,U,-1/0,C.sortObjects)}$l(A,U,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(Se,Ge),Ve=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ve&&be.addToRenderList(E,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&re.beginShadows();let G=w.state.shadowsArray;if(ae.render(G,A,U),ce===!0&&re.endShadows(),(V&&T.hasRenderPass())===!1){let Pe=E.opaque,Te=E.transmissive;if(w.setupLights(),U.isArrayCamera){let De=U.cameras;if(Te.length>0)for(let Be=0,tt=De.length;Be<tt;Be++){let st=De[Be];rd(Pe,Te,A,st)}Ve&&be.render(A);for(let Be=0,tt=De.length;Be<tt;Be++){let st=De[Be];id(E,A,st,st.viewport)}}else Te.length>0&&rd(Pe,Te,A,U),Ve&&be.render(A),id(E,A,U)}J!==null&&H===0&&(Z.updateMultisampleRenderTarget(J),Z.updateRenderTargetMipmap(J)),V&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),Me.resetDefaultState(),X=-1,Y=null,x.pop(),x.length>0?(w=x[x.length-1],Z.setTextureUnits(w.state.textureUnits),ce===!0&&re.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function $l(A,U,q,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(j)){V&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let Pe=ie.update(A),Te=A.material;Te.visible&&E.push(A,Pe,Te,q,We.z,null,U)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(j))){let Pe=ie.update(A),Te=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),We.copy(Pe.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Te)){let De=Pe.groups;for(let Be=0,tt=De.length;Be<tt;Be++){let st=De[Be],Fe=Te[st.materialIndex];Fe&&Fe.visible&&E.push(A,Pe,Fe,q,We.z,st,U)}}else Te.visible&&E.push(A,Pe,Te,q,We.z,null,U)}}let Ce=A.children;for(let Pe=0,Te=Ce.length;Pe<Te;Pe++)$l(Ce[Pe],U,q,V)}function id(A,U,q,V){let{opaque:G,transmissive:Ce,transparent:Pe}=A;w.setupLightsView(q),ce===!0&&re.setGlobalState(C.clippingPlanes,q),V&&S.viewport(ee.copy(V)),G.length>0&&go(G,U,q),Ce.length>0&&go(Ce,U,q),Pe.length>0&&go(Pe,U,q),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function rd(A,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Fe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Fe?Un:dn,minFilter:Di,samples:Math.max(4,I.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Ce=w.state.transmissionRenderTarget[V.id],Pe=V.viewport||ee;Ce.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let Te=C.getRenderTarget(),De=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(je),Je=C.getClearAlpha(),Je<1&&C.setClearColor(16777215,.5),C.clear(),Ve&&be.render(q);let tt=C.toneMapping;C.toneMapping=Nn;let st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ce===!0&&re.setGlobalState(C.clippingPlanes,V),go(A,q,V),Z.updateMultisampleRenderTarget(Ce),Z.updateRenderTargetMipmap(Ce),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ft=0,Pt=U.length;ft<Pt;ft++){let St=U[ft],{object:xt,geometry:qt,material:Re,group:jt}=St;if(Re.side===jn&&xt.layers.test(V.layers)){let ct=Re.side;Re.side=on,Re.needsUpdate=!0,sd(xt,q,V,qt,Re,jt),Re.side=ct,Re.needsUpdate=!0,Fe=!0}}Fe===!0&&(Z.updateMultisampleRenderTarget(Ce),Z.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Te,De,Be),C.setClearColor(je,Je),st!==void 0&&(V.viewport=st),C.toneMapping=tt}function go(A,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,Ce=A.length;G<Ce;G++){let Pe=A[G],{object:Te,geometry:De,group:Be}=Pe,tt=Pe.material;tt.allowOverride===!0&&V!==null&&(tt=V),Te.layers.test(q.layers)&&sd(Te,U,q,De,tt,Be)}}function sd(A,U,q,V,G,Ce){F!==null&&G.isNodeMaterial&&F.setObject(A,G),A.onBeforeRender(C,U,q,V,G,Ce),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(C,U,q,V,A,Ce),G.transparent===!0&&G.side===jn&&G.forceSinglePass===!1?(G.side=on,G.needsUpdate=!0,C.renderBufferDirect(q,U,V,G,A,Ce),G.side=Kn,G.needsUpdate=!0,C.renderBufferDirect(q,U,V,G,A,Ce),G.side=jn):C.renderBufferDirect(q,U,V,G,A,Ce),A.onAfterRender(C,U,q,V,G,Ce)}function _o(A,U,q){U.isScene!==!0&&(U=ze);let V=W.get(A),G=w.state.lights,Ce=w.state.shadowsArray,Pe=G.state.version,Te=ye.getParameters(A,G.state,Ce,U,q,w.state.lightProbeGridArray),De=ye.getProgramCacheKey(Te),Be=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=pe.get(A.envMap||V.environment,tt),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Bn),Be=new Map,V.programs=Be);let st=Be.get(De);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===Pe)return ad(A,Te),st}else Te.uniforms=ye.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,q,Te),A.onBeforeCompile(Te,C),st=ye.acquireProgram(Te,De),Be.set(De,st),V.uniforms=Te.uniforms;let Fe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=re.uniform),ad(A,Te),V.needsLights=hm(A),V.lightsStateVersion=Pe,V.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=st,V.uniformsList=null,st}function od(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function ad(A,U){let q=W.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function am(A,U){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let q=0,V=A.length;q<V;q++){let G=A[q];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function lm(A,U,q,V,G){U.isScene!==!0&&(U=ze),Z.resetTextureUnits();let Ce=U.fog,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Te=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:at.workingColorSpace,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=pe.get(V.envMap||Pe,De),tt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!q.morphAttributes.position,ft=!!q.morphAttributes.normal,Pt=!!q.morphAttributes.color,St=Nn;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=C.toneMapping);let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qt=xt!==void 0?xt.length:0,Re=W.get(V),jt=w.state.lights;if(ce===!0&&(de===!0||A!==Y)){let vt=A===Y&&V.id===X;re.setState(V,A,vt)}let ct=!1;V.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==jt.state.version||Re.outputColorSpace!==Te||G.isBatchedMesh&&Re.batching===!1||!G.isBatchedMesh&&Re.batching===!0||G.isBatchedMesh&&Re.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Re.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Re.instancing===!1||!G.isInstancedMesh&&Re.instancing===!0||G.isSkinnedMesh&&Re.skinning===!1||!G.isSkinnedMesh&&Re.skinning===!0||G.isInstancedMesh&&Re.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Re.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Re.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Re.instancingMorph===!1&&G.morphTexture!==null||Re.envMap!==Be||V.fog===!0&&Re.fog!==Ce||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==tt||Re.vertexTangents!==st||Re.morphTargets!==Fe||Re.morphNormals!==ft||Re.morphColors!==Pt||Re.toneMapping!==St||Re.morphTargetsCount!==qt||!!Re.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ct=!0):(ct=!0,Re.__version=V.version);let xn=Re.currentProgram;ct===!0&&(xn=_o(V,U,G),F&&V.isNodeMaterial&&F.onUpdateProgram(V,xn,Re));let kn=!1,gi=!1,sr=!1,_t=xn.getUniforms(),Rt=Re.uniforms;if(S.useProgram(xn.program)&&(kn=!0,gi=!0,sr=!0),V.id!==X&&(X=V.id,gi=!0),Re.needsLights){let vt=am(w.state.lightProbeGridArray,G);Re.lightProbeGrid!==vt&&(Re.lightProbeGrid=vt,gi=!0)}if(kn||Y!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(P,"projectionMatrix",A.projectionMatrix),_t.setValue(P,"viewMatrix",A.matrixWorldInverse);let xi=_t.map.cameraPosition;xi!==void 0&&xi.setValue(P,me.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&_t.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,gi=!0,sr=!0)}if(Re.needsLights&&(jt.state.sunShadowMap.length>0&&_t.setValue(P,"sunShadowMap",jt.state.sunShadowMap,Z),jt.state.directionalShadowMap.length>0&&_t.setValue(P,"directionalShadowMap",jt.state.directionalShadowMap,Z),jt.state.spotShadowMap.length>0&&_t.setValue(P,"spotShadowMap",jt.state.spotShadowMap,Z),jt.state.pointShadowMap.length>0&&_t.setValue(P,"pointShadowMap",jt.state.pointShadowMap,Z)),G.isSkinnedMesh){_t.setOptional(P,G,"bindMatrix"),_t.setOptional(P,G,"bindMatrixInverse");let vt=G.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),_t.setValue(P,"boneTexture",vt.boneTexture,Z))}G.isBatchedMesh&&(_t.setOptional(P,G,"batchingTexture"),_t.setValue(P,"batchingTexture",G._matricesTexture,Z),_t.setOptional(P,G,"batchingIdTexture"),_t.setValue(P,"batchingIdTexture",G._indirectTexture,Z),_t.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&_t.setValue(P,"batchingColorTexture",G._colorsTexture,Z));let _i=q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&L.update(G,q,xn),(gi||Re.receiveShadow!==G.receiveShadow)&&(Re.receiveShadow=G.receiveShadow,_t.setValue(P,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=aS()),gi){if(_t.setValue(P,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&cm(Rt,sr),Ce&&V.fog===!0&&Ue.refreshFogUniforms(Rt,Ce),Ue.refreshMaterialUniforms(Rt,V,se,K,w.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.lightProbeGrid){let vt=Re.lightProbeGrid;Rt.probesSH.value=vt.texture,Rt.probesMin.value.copy(vt.boundingBox.min),Rt.probesMax.value.copy(vt.boundingBox.max),Rt.probesResolution.value.copy(vt.resolution)}Qr.upload(P,od(Re),Rt,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qr.upload(P,od(Re),Rt,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(P,"center",G.center),_t.setValue(P,"modelViewMatrix",G.modelViewMatrix),_t.setValue(P,"normalMatrix",G.normalMatrix),_t.setValue(P,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let vt=V.uniformsGroups;for(let xi=0,or=vt.length;xi<or;xi++){let cd=vt[xi];oe.update(cd,xn),oe.bind(cd,xn)}}return xn}function cm(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function hm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,U,q){let V=W.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=U,W.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=W.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){J=A,$=U,H=q;let V=null,G=!1,Ce=!1;if(A){let Te=W.get(A);if(Te.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(P.FRAMEBUFFER,Te.__webglFramebuffer),ee.copy(A.viewport),Ee.copy(A.scissor),we=A.scissorTest,S.viewport(ee),S.scissor(Ee),S.setScissorTest(we),X=-1;return}else if(Te.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(Te.__hasExternalTextures)Z.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&W.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);let Be=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?V=Be[U][q]:V=Be[U],G=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?V=W.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[q]:V=Be,ee.copy(A.viewport),Ee.copy(A.scissor),we=A.scissorTest}else ee.copy(Ie).multiplyScalar(se).floor(),Ee.copy(ke).multiplyScalar(se).floor(),we=ot;if(q!==0&&(V=O),S.bindFramebuffer(P.FRAMEBUFFER,V)&&S.drawBuffers(A,V),S.viewport(ee),S.scissor(Ee),S.setScissorTest(we),G){let Te=W.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,q)}else if(Ce){let Te=U;for(let De=0;De<A.textures.length;De++){let Be=W.get(A.textures[De]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+De,Be.__webglTexture,q,Te)}}else if(A!==null&&q!==0){let Te=W.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,q)}X=-1};function ld(A){let U=W.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=I.textureFormatReadable(A.format),U.__typeReadable=I.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,V,G,Ce,Pe,Te=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De){S.bindFramebuffer(P.FRAMEBUFFER,De);try{let Be=A.textures[Te],tt=Be.format,st=Be.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let Fe=ld(Be);if(Fe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&q>=0&&q<=A.height-G&&P.readPixels(U,q,V,G,ge.convert(tt),ge.convert(st),Ce)}finally{let Be=J!==null?W.get(J).__webglFramebuffer:null;S.bindFramebuffer(P.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,V,G,Ce,Pe,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De)if(U>=0&&U<=A.width-V&&q>=0&&q<=A.height-G){S.bindFramebuffer(P.FRAMEBUFFER,De);let Be=A.textures[Te],tt=Be.format,st=Be.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let Fe=ld(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ft),P.bufferData(P.PIXEL_PACK_BUFFER,Ce.byteLength,P.STREAM_READ),P.readPixels(U,q,V,G,ge.convert(tt),ge.convert(st),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Pt=J!==null?W.get(J).__webglFramebuffer:null;S.bindFramebuffer(P.FRAMEBUFFER,Pt);let St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Yf(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ce),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ft),P.deleteSync(St),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let V=Math.pow(2,-q),G=Math.floor(A.image.width*V),Ce=Math.floor(A.image.height*V),Pe=U!==null?U.x:0,Te=U!==null?U.y:0;Z.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Pe,Te,G,Ce),S.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,V=null,G=0,Ce=0){let Pe,Te,De,Be,tt,st,Fe,ft,Pt,St=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(q!==null)Pe=q.max.x-q.min.x,Te=q.max.y-q.min.y,De=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,tt=q.min.y,st=q.isBox3?q.min.z:0;else{let Rt=Math.pow(2,-G);Pe=Math.floor(St.width*Rt),Te=Math.floor(St.height*Rt),A.isDataArrayTexture?De=St.depth:A.isData3DTexture?De=Math.floor(St.depth*Rt):De=1,Be=0,tt=0,st=0}V!==null?(Fe=V.x,ft=V.y,Pt=V.z):(Fe=0,ft=0,Pt=0);let xt=ge.convert(U.format),qt=ge.convert(U.type),Re;U.isData3DTexture?(Z.setTexture3D(U,0),Re=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),Re=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),Re=P.TEXTURE_2D),S.activeTexture(P.TEXTURE0),S.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),S.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),S.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let jt=S.getParameter(P.UNPACK_ROW_LENGTH),ct=S.getParameter(P.UNPACK_IMAGE_HEIGHT),xn=S.getParameter(P.UNPACK_SKIP_PIXELS),kn=S.getParameter(P.UNPACK_SKIP_ROWS),gi=S.getParameter(P.UNPACK_SKIP_IMAGES);S.pixelStorei(P.UNPACK_ROW_LENGTH,St.width),S.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St.height),S.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),S.pixelStorei(P.UNPACK_SKIP_ROWS,tt),S.pixelStorei(P.UNPACK_SKIP_IMAGES,st);let sr=A.isDataArrayTexture||A.isData3DTexture,_t=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Rt=W.get(A),_i=W.get(U),vt=W.get(Rt.__renderTarget),xi=W.get(_i.__renderTarget);S.bindFramebuffer(P.READ_FRAMEBUFFER,vt.__webglFramebuffer),S.bindFramebuffer(P.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let or=0;or<De;or++)sr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(A).__webglTexture,G,st+or),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(U).__webglTexture,Ce,Pt+or)),P.blitFramebuffer(Be,tt,Pe,Te,Fe,ft,Pe,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);S.bindFramebuffer(P.READ_FRAMEBUFFER,null),S.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||W.has(A)){let Rt=W.get(A),_i=W.get(U);S.bindFramebuffer(P.READ_FRAMEBUFFER,R),S.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let vt=0;vt<De;vt++)sr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,G,st+vt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,G),_t?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_i.__webglTexture,Ce,Pt+vt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_i.__webglTexture,Ce),G!==0?P.blitFramebuffer(Be,tt,Pe,Te,Fe,ft,Pe,Te,P.COLOR_BUFFER_BIT,P.NEAREST):_t?P.copyTexSubImage3D(Re,Ce,Fe,ft,Pt+vt,Be,tt,Pe,Te):P.copyTexSubImage2D(Re,Ce,Fe,ft,Be,tt,Pe,Te);S.bindFramebuffer(P.READ_FRAMEBUFFER,null),S.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _t?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Re,Ce,Fe,ft,Pt,Pe,Te,De,xt,qt,St.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Re,Ce,Fe,ft,Pt,Pe,Te,De,xt,St.data):P.texSubImage3D(Re,Ce,Fe,ft,Pt,Pe,Te,De,xt,qt,St):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ce,Fe,ft,Pe,Te,xt,qt,St.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ce,Fe,ft,St.width,St.height,xt,St.data):P.texSubImage2D(P.TEXTURE_2D,Ce,Fe,ft,Pe,Te,xt,qt,St);S.pixelStorei(P.UNPACK_ROW_LENGTH,jt),S.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ct),S.pixelStorei(P.UNPACK_SKIP_PIXELS,xn),S.pixelStorei(P.UNPACK_SKIP_ROWS,kn),S.pixelStorei(P.UNPACK_SKIP_IMAGES,gi),Ce===0&&U.generateMipmaps&&P.generateMipmap(Re),S.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){$=0,H=0,J=null,S.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Oi={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Xh(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $h(n,e){let t=new Ye(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Ol(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)return null;e(i,n);let r=new Ti(t);return r.wrapS=r.wrapT=Rr,r.colorSpace=Gt,r.anisotropy=4,r}function lS(n){return Ol(512,(e,t)=>{let i=Xh(n.charCodeAt(1)*131+n.charCodeAt(3)*17),r=14,s=t/r;e.fillStyle=n,e.fillRect(0,0,t,t);for(let o=0;o<r;o++){let a=-i()*t*.45;for(;a<t;){let c=t*(.34+i()*.38);e.fillStyle=$h(n,(i()-.5)*.06),e.fillRect(a,o*s,c,s),e.fillStyle="rgba(70,52,36,0.14)",e.fillRect(a,o*s,1.2,s),e.strokeStyle="rgba(80,60,40,0.04)";for(let l=0;l<17;l++){let h=o*s+i()*s;e.beginPath(),e.moveTo(a,h),e.bezierCurveTo(a+c*.3,h-i()*4,a+c*.7,h+i()*4,a+c,h),e.stroke()}a+=c}e.fillStyle="rgba(70,52,36,0.16)",e.fillRect(0,o*s,t,1.2)}})}function cS(n,e=4){return Ol(512,(t,i)=>{let r=Xh(n.charCodeAt(2)*97+e*31),s=$h(n,-.09),o=i/e;t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<e;a++)for(let c=0;c<e;c++){t.fillStyle=$h(n,(r()-.5)*.035),t.fillRect(a*o+.65,c*o+.65,o-1.3,o-1.3);for(let l=0;l<700;l++)t.fillStyle=r()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",t.fillRect(a*o+r()*o,c*o+r()*o,1.5,1)}})}var Bl=class{constructor(e="natural",t=[],i=!1){this.lowQuality=i,this.finishes=new Map,this.theme=Oi[e]||Oi.natural,this.customMap=new Map((t||[]).map(r=>[r.id,r])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(e,{roughness:t=.85,metalness:i=0,emissive:r=null,emissiveIntensity:s=1,opacity:o=1,side:a=Kn}={}){let c=e;if(this.theme.monochromeFurniture&&o>=.99&&!r){let d=new Ye(e),u={};d.getHSL(u);let f=.82+(u.l-.5)*.16;c=`#${new Ye().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let l=`std|${c}|${t}|${i}|${r}|${s}|${o}|${a}`,h=this.cache.get(l);return h||(h=new sn({color:c,roughness:t,metalness:i,side:a}),r&&(h.emissive=new Ye(r),h.emissiveIntensity=s),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(l,h)),h}finish(e,t){let i=t==="wood"?.65:.95,r=this.standard(e,{roughness:i});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return r;let s="finish|"+t+"|"+e;if(this.cache.has(s))return this.cache.get(s);if(!this.finishes.has(t)){let a=Ol(256,(c,l)=>{let h=Xh(7153),d=c.createImageData(l,l);for(let u=0;u<l;u++)for(let f=0;f<l;f++){let m=f*2*Math.PI/l,y=u*2*Math.PI/l,p=m*32+2*Math.sin(y+3*Math.sin(m))+Math.sin(7*m+y*2),g=t==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*m)*Math.cos(64*y)+h()*62,v=(u*l+f)*4;d.data[v]=d.data[v+1]=d.data[v+2]=g,d.data[v+3]=255}c.putImageData(d,0,0)});if(!a)return r;a.colorSpace=On,a.repeat.set(t==="wood"?1:3,t==="wood"?1:3),this.textures.push(a),this.finishes.set(t,a)}let o=r.clone();return o.bumpMap=this.finishes.get(t),o.bumpScale=t==="wood"?.002:.004,this.cache.set(s,o),o}floor(e="light_oak"){let t=`floor|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let a=new sn({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(t,a),a}let r=this.customMap.get(e)||ar[e]||ar.light_oak,s=null;r.pattern==="planks"?s=lS(r.color):r.pattern==="tiles"&&(s=cS(r.color,e==="stone"?3:4)),s&&this.textures.push(s);let o=new sn({color:s?"#ffffff":r.color,map:s,roughness:r.roughness??.78,metalness:r.metalness??0});return this.cache.set(t,o),o}wall(e="warm_white"){let t=`wall|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);let i=this.customMap.get(e),r=i||xo[e]||null,s=!!i||["matte_black","charcoal","oak_slat"].includes(e);if(this.theme.id==="architectural"&&!s){let d=new sn({color:this.theme.wallColor,roughness:.94}),u=new sn({color:this.theme.wallCapColor,roughness:.88}),f=[d,d,u,d,d,d];return this.cache.set(t,f),f}let o=r&&e!=="warm_white"?r.color:this.theme.wallColor,a=r?.capColor||this.theme.wallCapColor,c=new sn({color:o,roughness:r?.roughness??.94}),l=new sn({color:a,roughness:.86}),h=[c,c,l,c,c,c];return this.cache.set(t,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Ol(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);i.addColorStop(0,"rgba(28,20,14,0.34)"),i.addColorStop(.65,"rgba(28,20,14,0.12)"),i.addColorStop(1,"rgba(28,20,14,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let e=new Set;for(let t of this.cache.values()){let i=Array.isArray(t)?t:[t];for(let r of i)r&&!e.has(r)&&(e.add(r),r.dispose?.())}for(let t of this.textures)t?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};var qh=.14,Lp=2.4,hS=.18,dS=.06,uS=.26;function fS(n,e){let t=n.polygon;if(!Array.isArray(t)||t.length<3)return null;let i=new Ii;i.moveTo(t[0][0],-t[0][1]);for(let c=1;c<t.length;c++)i.lineTo(t[c][0],-t[c][1]);i.closePath();let r=new Ws(i);r.rotateX(-Math.PI/2);let s=r.attributes.position,o=r.attributes.uv;for(let c=0;c<s.count;c++)o.setXY(c,s.getX(c)/Lp,s.getZ(c)/Lp);let a=new ht(r,e);return a.receiveShadow=!0,a.userData={kind:"room",id:n.id,roomId:n.id,name:n.name},a}function pS(n,e,t){let i=n.polygon;if(!Array.isArray(i)||i.length<3)return null;let r=new Ii;r.moveTo(i[0][0],-i[0][1]);for(let a=1;a<i.length;a++)r.lineTo(i[a][0],-i[a][1]);r.closePath();let s=new Gs(r,{depth:e-.008,bevelEnabled:!1});s.rotateX(-Math.PI/2),s.translate(0,-e+.008,0);let o=new ht(s,t);return o.position.y=-.004,o.receiveShadow=!0,o}function dt(n,e,t,i,r,s,o=0,a=!0){let c=e-n,l=i-t;if(c<=.004||l<=.004||r<=.002)return null;let h=new Ht(c,l,r);Array.isArray(s)&&s.length===6&&s.every((u,f)=>f===2||u===s[0])&&(h.clearGroups(),h.addGroup(0,12,0),h.addGroup(12,6,2),h.addGroup(18,18,0));let d=new ht(h,s);return d.position.set((n+e)/2,(t+i)/2,o),d.castShadow=a,d.receiveShadow=!0,d}function mS(n,e,t,i,r,s,o,a=1){let c=t-e,l=n.sillHeight??0,h=Math.min(i,l+(n.height??2.1)),d=s.frame(),u=s.glass(),f=s.doorLeaf(),m=.045,y=Math.min(r+.02,.16);if(n.kind==="opening"){let p=dt(e,e+.03,l,h,r+.01,d,0,!0),g=dt(t-.03,t,l,h,r+.01,d,0,!0);p&&o.add(p),g&&o.add(g);return}if(n.kind==="door"){let p=dt(e,e+m,l,h,y,d),g=dt(t-m,t,l,h,y,d),v=dt(e,t,h-m,h,y,d);p&&o.add(p),g&&o.add(g),v&&o.add(v);let b=Math.max(.2,c-m*2),M=Math.max(.5,h-l-m);if(n.subtype==="balcony_sliding"||n.subtype==="sliding"){let C=c>=2.6?3:2,N=b/C;for(let F=0;F<C;F++){let O=e+m+F*N,R=O+N,k=F%2===0?-.022:.022,$=.036;for(let J of[dt(O,O+$,l,l+M,.04,d,k),dt(R-$,R,l,l+M,.04,d,k),dt(O,R,l,l+$,.04,d,k),dt(O,R,l+M-$,l+M,.04,d,k)])J&&o.add(J);let H=dt(O+$,R-$,l+$,l+M-$,.016,u,k,!1);H&&o.add(H)}return}if(n.subtype==="double"||n.subtype==="french"){let C=b/2-.01;for(let N of[-1,1]){let F=new Et;F.position.set(N<0?e+m:t-m,l,0),F.rotation.y=N<0?-.35:.35;let O=new ht(new Ht(C,M-.01,.04),f);O.position.set(N<0?C/2:-C/2,M/2,0),O.castShadow=O.receiveShadow=!0,F.add(O),o.add(F)}return}let E=n.swing==="inward_left"||n.swing==="outward_left",w=n.swing==="outward_left"||n.swing==="outward_right",_=new Et;_.position.set(E?e+m:t-m,l,0);let x=(E?-1:1)*(w?-.38:.38);_.rotation.y=x;let T=new ht(new Ht(b-.01,M-.01,.042),f);T.position.set(E?b/2:-b/2,M/2,0),T.castShadow=T.receiveShadow=!0,_.add(T),o.add(_);return}if(n.kind==="window"){if(n.subtype==="bay"){let b=n.bayDepth??.55,M=a,E=M*(r/2+b/2),w=dt(e-.02,t+.02,0,Math.max(.42,l),b+r,s.wall("warm_white"),M*(b/2));w&&o.add(w);let _=dt(e-.02,t+.02,h,Math.min(i,h+.18),b+r,s.wall("warm_white"),M*(b/2));_&&o.add(_);let x=dt(e+m,t-m,Math.max(.42,l),h,.022,u,M*(r/2+b-.03),!1);x&&o.add(x);for(let T of[e+.02,t-.02]){let C=dt(T-.012,T+.012,Math.max(.42,l),h,b-.04,u,E,!1);C&&o.add(C)}for(let T of[e+.025,t-.025]){let C=dt(T-.025,T+.025,Math.max(.42,l),h,.05,d,M*(r/2+b-.03));C&&o.add(C)}return}let g=dt(e+m,t-m,l+m,h-m,.022,u,0,!1);g&&o.add(g);let v=[[e,e+m,l,h],[t-m,t,l,h],[e,t,l,l+m],[e,t,h-m,h]];if(c>=1.2){let b=c>=2.5?3:2;for(let M=1;M<b;M++){let E=e+c/b*M;v.push([E-m/2,E+m/2,l,h])}}for(let[b,M,E,w]of v){let _=dt(b,M,E,w,.065,d);_&&o.add(_)}}}function gS(n,e){if(e.lowQuality||typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");if(!i)return null;let{minX:r,minZ:s,maxX:o,maxZ:a}=n.bounds;i.fillStyle="#fff",i.fillRect(0,0,512,512),i.scale(512/Math.max(.01,o-r),512/Math.max(.01,a-s)),i.translate(-r,-s),i.lineCap="round";for(let l of n.walls){if(l.kind==="open"||l.kind==="railing"||l.length<.02)continue;i.save(),i.translate(...l.start),i.rotate(Math.atan2(l.end[1]-l.start[1],l.end[0]-l.start[0]));let h=(n.openings||[]).filter(u=>u.hostAttached&&u.wallId===l.id&&u.kind==="door").sort((u,f)=>u.offset-f.offset);i.beginPath();let d=0;for(let u of h){let f=u.offset;f>d&&(i.moveTo(d,0),i.lineTo(f,0)),d=Math.max(d,f+u.width)}d<l.length&&(i.moveTo(d,0),i.lineTo(l.length,0));for(let u of[.04,.08,.14,.22,.34,.5])i.lineWidth=(l.thickness||.12)+u,i.strokeStyle="rgba(0,0,0,.09)",i.stroke();i.restore()}let c=new Ti(t);return c.flipY=!1,c.channel=1,e.textures.push(c),c}function _S(n,e,t){if(e.lowQuality||typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=512;let r=i.getContext("2d");if(!r)return null;let{minX:s,minZ:o,maxX:a,maxZ:c}=n.bounds,l=Math.max(1,a-s,c-o)*1.25,h=(s+a)/2,d=(o+c)/2;r.translate(256,256),r.scale(512/l,512/l),r.translate(-h,-d),r.beginPath();for(let{polygon:m}of n.rooms)(Sn.isClockWise(m.map(([p,g])=>new xe(p,g)))?m:[...m].reverse()).forEach(([p,g],v)=>v?r.lineTo(p,g):r.moveTo(p,g)),r.closePath();r.fillStyle="#302a26",r.shadowColor="rgba(40,32,26,.7)",r.shadowBlur=22,r.shadowOffsetY=5,r.fill(),r.shadowBlur=7,r.shadowOffsetY=1,r.fill();let u=new Ti(i);u.colorSpace=Gt,e.textures.push(u);let f=new ht(new fi(l,l),new Ln({map:u,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-t-.01,d),f.userData.isContactShadow=!0,f}function Np(n,e,{isGroundFloor:t=!0,interiorCutHeight:i=null}={}){let r=new Et,s=[],o=[],{minX:a,minZ:c,maxX:l,maxZ:h}=n.bounds,d=e.standard(t?e.theme.plinthColor:e.theme.slabColor,{roughness:.92}),u=t?.22:Math.max(.02,n.slabThickness||.28),f=t&&_S(n,e,u);f&&r.add(f);let m=gS(n,e),y=new Map;for(let v of n.rooms){let b=pS(v,u,d);b&&r.add(b);let M=e.floor(v.floorMaterial);if(m&&!y.has(M)){let w=M.clone();w.aoMap=m,y.set(M,w)}let E=fS(v,y.get(M)||M);if(E){if(m){let w=E.geometry.attributes.position,_=new cn(new Float32Array(w.count*2),2);for(let x=0;x<w.count;x++)_.setXY(x,(w.getX(x)-a)/Math.max(.01,l-a),(w.getZ(x)-c)/Math.max(.01,h-c));E.geometry.setAttribute("uv1",_)}s.push(E),r.add(E)}}let p=new Map;for(let v of n.openings||[])!v.wallId||!v.hostAttached||(p.has(v.wallId)||p.set(v.wallId,[]),p.get(v.wallId).push(v));for(let v of p.values())v.sort((b,M)=>(b.offset??0)-(M.offset??0));for(let v of n.walls||[]){let $=function(H,J,X=k){let Y=dt(H,J,0,Math.min(X,k),x,_);Y&&O.add(Y)};if(v.kind==="open"||v.length<.02)continue;let b=v.end[0]-v.start[0],M=v.end[1]-v.start[1],E=v.length,w=Math.atan2(-M,b),_=e.wall(v.material),x=v.thickness||(v.kind==="exterior"?.2:.12),T=v.kind==="exterior"||v.kind==="railing",C=v.kind==="railing"?Math.min(v.height??1.05,1.2):!T&&i!=null?Math.min(v.height??n.height,i):v.height??n.height,N=new Et;N.position.set(v.start[0],0,v.start[1]),N.rotation.y=w,r.add(N);let F=new Et,O=new Et;N.add(F,O);let R=1;if(v.outwardNormal){let H=-M/E,J=b/E;R=H*v.outwardNormal[0]+J*v.outwardNormal[1]>=0?1:-1}let k=T?qh:Math.min(.48,C);if(v.kind==="partition"&&(v.material==="glass"||e.customMap.get(v.material)?.category==="glass")&&!p.has(v.id)&&E>.1&&C>.1){let H=e.frame(),J=.024;F.add(dt(J,E-J,J,C-J,.012,e.glass(),0,!1),dt(0,J,0,C,.035,H),dt(E-J,E,0,C,.035,H),dt(J,E-J,0,J,.035,H),dt(J,E-J,C-J,C,.035,H))}else if(v.kind==="railing"){let H=dt(-x/2,E+x/2,0,.16,x,_),J=dt(0,E,.16,C-.05,.02,e.glass(),0,!1),X=dt(-x/2,E+x/2,C-.05,C,.06,e.standard(e.theme.railingColor,{roughness:.55,metalness:.25}));H&&F.add(H),J&&F.add(J),X&&F.add(X);let Y=dt(-x/2,E+x/2,0,qh,x,_);Y&&O.add(Y)}else{let H=p.get(v.id)||[],J=-x/2,X=E+x/2,Y=J;for(let ee of H){let Ee=Math.max(Y,Math.max(0,ee.offset??0)),we=Math.min(E,Ee+(ee.width??.9));if(we<=Ee+.02)continue;if(Ee>Y+.004){let qe=dt(Y,Ee,0,C,x,_);qe&&F.add(qe),$(Y,Ee)}let je=ee.sillHeight??0,Je=Math.min(C,je+(ee.height??2.1));if(je>.02){let qe=dt(Ee,we,0,Math.min(je,C),x,_);qe&&F.add(qe),$(Ee,we,je)}if(Je<C-.02){let qe=dt(Ee,we,Je,C,x,_);qe&&F.add(qe)}mS(ee,Ee,we,C,x,e,F,R),Y=we}if(X>Y+.004){let ee=dt(Y,X,0,C,x,_);ee&&F.add(ee),$(Y,X)}}O.visible=!1,!T&&O.children.length&&C>k?o.push({interior:!0,H:C,tall:F,curb:O,near:null,up:1,x:(v.start[0]+v.end[0]-a-l)/2,z:(v.start[1]+v.end[1]-c-h)/2}):T&&v.outwardNormal&&o.push({nx:v.outwardNormal[0],nz:v.outwardNormal[1],H:C,tall:F,curb:O,near:null,up:1})}function g(v){let b=v.up<=.001;v.curb.visible=b,v.tall.visible=!b;let M=Math.min(1,(v.interior?.48:qh)/Math.max(.2,v.H)),E=v.up*v.up*(3-2*v.up);v.tall.scale.y=M+(1-M)*E}return{group:r,roomMeshes:s,setViewDirection(v,b,M=!1,E=90){for(let w of o){let _=w.near===null||M,x=_?0:w.near?-1:1;w.near=w.interior?E<33-x*2&&w.x*v+w.z*b>-.5+x*.15:w.nx*v+w.nz*b>hS+x*dS,_&&(w.up=w.near?0:1,g(w))}},setCutawayEnabled(v){for(let b of o)v||(b.near=!1,b.up=1,g(b))},update(v){let b=!1,M=!1;for(let E of o){let w=E.near?0:1;if(E.up===w)continue;let _=v/uS;E.up=w>E.up?Math.min(w,E.up+_):Math.max(w,E.up-_),g(E),E.up===w?M=!0:b=!0}return b?"moving":M?"stopped":null}}}var uo=new D;function En(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;uo.copy(e),uo[i]=0,uo.normalize();let l=.5*o/(o+a),h=1-uo.angleTo(n)/c;return Math.sign(uo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var kl=class n extends Ht{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,y=new D,p=.5/o;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[g+0]=h.x*Math.sign(c.x)+l.x*s,d[g+1]=h.y*Math.sign(c.y)+l.y*s,d[g+2]=h.z*Math.sign(c.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/m)){case 0:y.set(1,0,0),f[v+0]=En(y,l,"z","y",s,i),f[v+1]=1-En(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),f[v+0]=1-En(y,l,"z","y",s,i),f[v+1]=1-En(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),f[v+0]=1-En(y,l,"x","z",s,e),f[v+1]=En(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),f[v+0]=1-En(y,l,"x","z",s,e),f[v+1]=1-En(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),f[v+0]=1-En(y,l,"x","y",s,e),f[v+1]=1-En(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),f[v+0]=En(y,l,"x","y",s,e),f[v+1]=1-En(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var et={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function ve(n,e,t,i,r=.015){let s=Math.max(.008,n),o=Math.max(.008,e),a=Math.max(.008,t),c=Math.max(0,Math.min(r,Math.min(s,o,a)/2-.001)),l=c>.003?new kl(s,o,a,2,c):new Ht(s,o,a);return l.translate(0,o/2,0),new ht(l,i)}function At(n,e,t,i,r=24){let s=new Jn(Math.max(.005,n),Math.max(.005,e),Math.max(.008,t),r);return s.translate(0,Math.max(.008,t)/2,0),new ht(s,i)}function le(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function rt(...n){let e=new Et;for(let t of n.flat())t&&e.add(t);return e}function nr(n,e,t,i,r=.06,s=.018){let o=[];for(let a of[-1,1])for(let c of[-1,1])o.push(le(At(s,s*.85,t,i,10),a*(n/2-r),0,c*(e/2-r)));return o}function ts(n,e,t,i,r,s){let o=[];for(let a=1;a<r;a++)o.push(le(ve(.007,e,.008,s,0),-n/2+n/r*a,t,i));return o}function xS(n,e,t){let i=t.contactShadowTexture();if(!i)return null;let r=new fi(n*1.28,e*1.28),s=new Ln({map:i,transparent:!0,opacity:t.theme.id==="night"?.52:.34,depthWrite:!1}),o=new ht(r,s);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function Up(n,e,t,i,r){let s=ve(n,e,t,i,Math.min(.085,e*.46));if(r||n<.1||t<.1)return s;let o=s.geometry,a=o.attributes.position;for(let c=0;c<a.count;c++){let l=2*a.getX(c)/n,h=2*a.getZ(c)/t,d=a.getY(c)/e,u=(1-l*l)*(1-h*h);a.setY(c,e*d+e*.17*u*d)}return o.computeBoundingSphere(),s}function Dp({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||et.linen,"fabric"),o=r.standard(et.cocoa,{roughness:.8}),a=Math.min(.22,n*.14),c=Math.min(.26,e*.3),l=Math.min(.42,t*.52),h=rt(le(ve(n-.16,.09,e-.16,o,.03),0,0,0),le(ve(n,l-.12,e,s,.08),0,.08,0),le(ve(n,t-.16,c,s,.09),0,.16,-e/2+c/2),le(ve(a,t*.68,e,s,.08),-n/2+a/2,.14,0),le(ve(a,t*.68,e,s,.08),n/2-a/2,.14,0)),d=Math.max(.4,n-a*2),u=n>2.4?3:n>1.35?2:1,f=d/u;for(let m=0;m<u;m++){let y=-d/2+f*(m+.5);h.add(le(Up(f-.015,.16,e-c-.04,s,r.lowQuality),y,l-.14,c/2));let p=le(ve(f-.02,t-l+.04,.18,s,.075),y,l-.02,-e/2+c+.05);p.rotation.x=-.16,h.add(p)}if(i.subtype==="l_shaped"||i.subtype==="sectional"){let m=Math.min(.95,n*.36),y=Math.min(.85,e*.85);h.add(le(ve(m,.09,y,o,.03),n/2-m/2,0,e/2+y/2-.08),le(ve(m,l-.06,y,s,.08),n/2-m/2,.08,e/2+y/2-.08))}return h}function Fp({width:n,depth:e,height:t},i,r,s=!1){let o=r.standard(et.oak,{roughness:.78}),a=r.standard(et.cocoa,{roughness:.82}),c=r.standard(et.oat,{roughness:.92}),l=r.finish(et.ivory,"fabric"),h=r.finish(i.color||et.oat,"fabric"),d=r.finish("#fbf7f0","fabric"),u=rt(le(ve(n-.08,.12,e-.14,a,.02),0,0,0),le(ve(n+.08,.18,e+.04,o,.04),0,.1,0),le(ve(n+.1,t,.12,c,.05),0,0,-e/2+.04),le(ve(n,.22,e-.1,l,.08),0,.24,.04),le(ve(n+.04,.18,e*.64,h,.09),0,.34,e*.16));if(!r.lowQuality){let y=le(ve(n+.045,.075,e*.13,l,.035),0,.485,-e*.12);y.rotation.x=-.04,u.add(y)}let f=s||n<1.35?1:2,m=f===1?Math.min(.62,n*.65):n*.42;for(let y=0;y<f;y++){let p=f===1?0:y===0?-n*.23:n*.23,g=le(Up(m,.16,.4,d,r.lowQuality),p,.44,-e/2+.34);g.rotation.x=.16,u.add(g)}return u}function Yh({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||et.oak,"wood"),o=t*.53,a=le(ve(n*.92,t-o,.045,s,.02),0,o,-e/2+.04);return a.rotation.x=-.1,rt(...nr(n*.9,e*.9,o,s,.04,.015),le(ve(n*.95,.045,e*.92,s,.02),0,o-.02,0),a)}var Zh={sofa:(n,e,t)=>Dp(n,e,t),armchair:(n,e,t)=>Dp(n,e,t),coffee_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.72}),o=r.standard(et.walnut,{roughness:.76});if(i.subtype==="round"||Math.abs(n-e)<.12){let a=Math.min(n,e)/2;return rt(le(At(a*.34,a*.42,t-.05,o,28),0,0,0),le(At(a,a,.05,s,32),0,t-.05,0))}return rt(...nr(n,e,t-.045,o,.07,.018),le(ve(n,.045,e,s,.018),0,t-.045,0),le(ve(n-.14,.02,e-.14,o,.008),0,t*.35,0))},tv:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(et.ink,{roughness:.45}),o=r.standard("#1a1d24",{roughness:.22,emissive:r.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=rt(le(ve(n,t,Math.max(.035,e),s,.01),0,.04,0),le(ve(n-.04,t-.04,.01,o,0),0,.06,Math.max(.035,e)/2+.002));return i.subtype!=="wall_mounted"&&a.add(le(ve(n*.36,.02,.22,s,.008),0,0,0),le(ve(.06,.06,.04,s,.008),0,.01,-.02)),a},tv_stand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.76}),o=r.standard(et.ivory,{roughness:.72}),a=r.standard(et.cocoa,{roughness:.78}),c=i.subtype==="floating"?.12:.1,l=Math.max(2,Math.round(n/.55));return rt(...i.subtype==="floating"?[]:nr(n,e,c,a,.08,.016),le(ve(n,t-c-.03,e,s,.015),0,c,0),le(ve(n+.02,.03,e+.02,o,.01),0,t-.03,0),...ts(n,t-c-.08,c+.02,e/2+.002,l,a))},sideboard:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.76}),o=r.standard(et.ivory,{roughness:.7}),a=r.standard(et.cocoa,{roughness:.8}),c=Math.max(2,Math.round(n/.45));return rt(...nr(n,e,.14,a,.07,.016),le(ve(n,t-.18,e,s,.015),0,.14,0),le(ve(n+.02,.04,e+.02,o,.01),0,t-.04,0),...ts(n,t-.24,.17,e/2+.002,c,a))},rug:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||"#dfd6c8","fabric");return i.subtype==="round"?rt(le(At(Math.min(n,e)/2,Math.min(n,e)/2,Math.max(.012,t),s,36),0,0,0)):rt(le(ve(n,Math.max(.012,t),e,s,.006),0,0,0))},floor_lamp:({width:n,height:e},t,i)=>{let r=i.standard(et.brass,{roughness:.45,metalness:.4}),s=i.standard(t.color||et.ivory,{roughness:.88,emissive:i.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,n/2);return rt(le(At(o*.75,o*.85,.025,r,24),0,0,0),le(At(.014,.016,e-.34,r,12),0,.02,0),le(At(o*.72,o,.34,s,24),0,e-.34,0))},bookshelf:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||et.oak,"wood"),o=rt(le(ve(n,t,.025,s,.004),0,0,-e/2+.015),le(ve(.032,t,e,s,.006),-n/2+.016,0,0),le(ve(.032,t,e,s,.006),n/2-.016,0,0)),a=Math.max(3,Math.round(t/.38));for(let c=0;c<=a;c++)o.add(le(ve(n,.03,e,s,.005),0,(t-.03)*(c/a),0));return o},double_bed:(n,e,t)=>Fp(n,e,t,!1),single_bed:(n,e,t)=>Fp(n,e,t,!0),nightstand:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||et.oak,"wood"),o=r.standard(et.cocoa,{roughness:.8});if(i.subtype==="round"){let a=Math.min(n,e)/2;return rt(le(At(a*.78,a*.78,t-.04,o,24),0,0,0),le(At(a,a,.04,s,24),0,t-.04,0))}return rt(...nr(n,e,.08,o,.05,.014),le(ve(n,t-.08,e,s,.015),0,.08,0),le(ve(n-.04,.007,.008,o,0),0,t*.55,e/2+.002))},wardrobe:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eee9e0",{roughness:.84}),o=r.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(n/.55));return rt(le(ve(n,t,e,s,.015),0,0,0),...ts(n,t-.06,.03,e/2+.002,a,o))},desk:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.75}),o=r.standard(et.ink,{roughness:.65});return rt(le(ve(n,.045,e,s,.014),0,t-.045,0),le(ve(.36,t-.045,e-.08,s,.012),-n/2+.22,0,0),le(ve(.04,t-.045,e-.1,o,.008),n/2-.08,0,0))},chair:(n,e,t)=>Yh(n,e,t),dining_chair:(n,e,t)=>Yh(n,e,t),dresser:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=rt(...nr(n,e,.09,r.standard(et.oak,{roughness:.78}),.06,.016),le(ve(n,t-.09,e,s,.015),0,.09,0));for(let c=1;c<3;c++)a.add(le(ve(n-.06,.008,.008,o,0),0,.09+(t-.09)/3*c,e/2+.002));return a},dining_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.72}),o=r.standard(et.walnut,{roughness:.76});if(i.subtype==="round"){let a=Math.min(n,e)/2;return rt(le(At(a*.2,a*.32,t-.045,o,24),0,0,0),le(At(a,a,.045,s,32),0,t-.045,0))}return rt(le(ve(n,.045,e,s,.018),0,t-.045,0),...nr(n,e,t-.045,o,.09,.024))},dining_set:({width:n,depth:e,height:t},i,r)=>{let s=Math.min(1,e*.56),o=Zh.dining_table({width:n,depth:s,height:Math.min(.76,t)},i,r),a=rt(o),c=i.subtype==="6_seat"||n>=1.75?6:4,l=Math.ceil(c/2);for(let h=0;h<c;h++){let d=h<l?1:-1,u=h<l?h:h-l,f=h<l?l:c-l,m=Yh({width:.44,depth:.44,height:.8},{color:et.oak},r);m.position.set(-n/2+n/f*(u+.5),0,d*(s/2+.16)),m.rotation.y=d>0?Math.PI:0,a.add(m)}return a},kitchen_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eae5dc",{roughness:.78}),o=r.standard("#f4f0e8",{roughness:.48}),a=r.standard(et.cocoa,{roughness:.85}),c=r.standard("#c8c1b6",{roughness:.85}),l=Math.max(2,Math.round(n/.6)),h=rt(le(ve(n-.06,.1,e-.08,a,.005),0,0,-.02),le(ve(n,t-.14,e,s,.01),0,.1,0),le(ve(n+.02,.04,e+.03,o,.008),0,t-.04,.005),...ts(n,t-.18,.12,e/2+.002,l,c));return i.subtype==="with_upper"&&h.add(le(ve(n,.72,.34,s,.01),0,1.48,-e/2+.17),...ts(n,.68,1.5,-e/2+.342,l,c)),h},fridge:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=r.standard("#9a9ca0",{roughness:.5}),a=rt(le(ve(n,t,e,s,.024),0,0,0));return i.subtype==="double_door"||n>=.82?a.add(le(ve(.008,t-.06,.008,o,0),0,.03,e/2+.002)):a.add(le(ve(n-.04,.008,.008,o,0),0,t*.62,e/2+.002)),a},dishwasher:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#e3e0da",{roughness:.48,metalness:.15}),o=r.standard("#a8a6a0",{roughness:.5});return rt(le(ve(n,t,e,s,.012),0,0,0),le(ve(n-.06,.08,.012,o,.004),0,t-.12,e/2+.002))},stove:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(et.ink,{roughness:.3}),a=r.standard("#5e6168",{roughness:.4});return rt(le(ve(n,t-.03,e,s,.01),0,0,0),le(ve(n-.04,.028,e-.06,o,.006),0,t-.028,0),le(At(.11,.11,.008,a,20),-n*.22,t,-.05),le(At(.11,.11,.008,a,20),n*.22,t,.05))},sink:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(et.steel,{roughness:.35,metalness:.45}),a=r.standard("#8b8e94",{roughness:.3,metalness:.6});return rt(le(ve(n,t-.03,e,s,.01),0,0,0),le(ve(n+.02,.03,e+.02,r.standard("#f4f0e8",{roughness:.5}),.006),0,t-.03,0),le(ve(n*.72,.02,e*.62,o,.006),0,t-.01,.03),le(At(.015,.018,.24,a,12),0,t,-e*.32),le(ve(.028,.028,.16,a,.008),0,t+.22,-e*.24))},toilet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.ceramic,{roughness:.35}),o=le(At(n*.46,n*.34,t*.52,s,24),0,0,e*.14);o.scale.z=1.2;let a=le(At(n*.48,n*.48,.03,s,24),0,t*.52,e*.14);return a.scale.z=1.2,rt(le(ve(n*.94,t,e*.28,s,.03),0,0,-e*.34),o,a)},vanity:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.oak,{roughness:.76}),o=r.standard(et.ceramic,{roughness:.38}),a=r.standard(et.brass,{roughness:.35,metalness:.5}),c=le(At(Math.min(.38,n*.36),Math.min(.38,n*.36),.02,r.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,t+.65,-e/2+.02);return c.rotation.x=Math.PI/2,rt(le(ve(n,t*.55,e,s,.014),0,t*.4,0),le(ve(n+.03,.04,e+.03,o,.01),0,t-.04,0),le(At(.18,.14,.08,o,24),0,t,.02),le(At(.014,.014,.2,a,12),0,t,-e*.32),c)},shower:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#e5e1d8",{roughness:.65}),o=r.glass(),a=r.frame(),c=r.standard(et.brass,{roughness:.35,metalness:.55});return rt(le(ve(n,.055,e,s,.012),0,0,0),le(ve(.016,t-.06,e,o,0),-n/2+.01,.055,0),le(ve(n,t-.06,.016,o,0),0,.055,e/2-.01),le(ve(.024,.024,e,a,0),-n/2+.01,t-.01,0),le(ve(n,.024,.024,a,0),0,t-.01,e/2-.01),le(At(.014,.014,t*.62,c,12),0,t*.35,-e/2+.08),le(At(.12,.12,.025,c,20),0,t*.96,-e/2+.28))},bathtub:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||et.ceramic,{roughness:.32}),o=r.standard("#dce8ea",{roughness:.18});return rt(le(ve(n,t,e,s,.1),0,0,0),le(ve(n-.18,.02,e-.18,o,.04),0,t-.015,0))},washing_machine:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f1efea",{roughness:.55}),o=r.standard("#4a4e56",{roughness:.3,metalness:.25}),a=le(At(Math.min(n,t)*.28,Math.min(n,t)*.28,.04,o,24),0,t*.48,e/2+.005);return a.rotation.x=Math.PI/2,rt(le(ve(n,t,e,s,.02),0,0,0),a)},dryer:(n,e,t)=>Zh.washing_machine(n,{...e,color:e.color||"#eae7e0"},t),air_conditioner:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f5f3ef",{roughness:.55}),o=r.standard("#62656c",{roughness:.6});return i.subtype==="floor_standing"?rt(le(ve(Math.min(.45,n),Math.max(1.65,t),Math.min(.42,e),s,.06),0,0,0),le(ve(Math.min(.32,n*.7),.36,.015,o,.01),0,1.15,Math.min(.42,e)/2+.003)):rt(le(ve(n,t,e,s,.04),0,0,0),le(ve(n-.1,.03,.012,o,.004),0,.05,e/2+.002))},robot_vacuum:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f0eee9",{roughness:.5}),o=r.standard(et.ink,{roughness:.4});return rt(le(ve(n*.9,t,e*.42,s,.03),0,0,-e*.26),le(At(n*.42,n*.42,.09,s,24),0,0,e*.14),le(At(.05,.05,.02,o,16),0,.09,e*.14))},curtain:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(et.walnut,{roughness:.6}),o=r.standard(i.color||"#ebe3d5",{roughness:.95}),a=r.standard("#ddd3c2",{roughness:.95}),c=rt(le(ve(n+.24,.03,.035,s,.008),0,t-.03,0)),l=5;for(let h of[-1,1])for(let d=0;d<l;d++){let u=h*(n/2-d*.055);c.add(le(At(.038,.046,t-.08,d%2?o:a,14),u,.04,d%2*.022))}return c},storage_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=i.color||"#ede8df",o=Math.min(t,e)<=.1||i.subtype==="panel",a=o||i.material==="wood"?r.finish(s,"wood"):r.standard(s,{roughness:.72});if(o)return rt(ve(n,t,e,a,.005));let c=Math.min(16,Math.max(1,Math.round(n/.51))),l=new Ye(s).multiplyScalar(.38).getHexString(),h=r.standard("#"+l,{roughness:.88});if(r.lowQuality||c===1)return rt(ve(n,t,e,a,.008),...ts(n,t-.035,.015,e/2,c,h));let d=rt(le(ve(n,t,e-.023,h,.005),0,0,-.0115));for(let u=0;u<c;u++)d.add(le(ve(n/c-.006,t-.008,.023,a,.004),n*((u+.5)/c-.5),.004,e/2-.0115));return d},stairs:({width:n,depth:e,height:t},i,r)=>{let s=Math.max(4,Math.round(t/.18)),o=t/s,a=e/s,c=r.standard("#ded8ce",{roughness:.9}),l=r.standard(et.oak,{roughness:.74}),h=new Et;for(let d=0;d<s;d++){let u=e/2-a*(d+.5);h.add(le(ve(n,o*(d+1)-.025,a,c,.002),0,0,u),le(ve(n+.02,.028,a+.02,l,.006),0,o*(d+1)-.028,u))}return h}};function yS(n,e){let t=Tn(n.type)||n.type,i=zn(t),r={width:n.dimensions?.width??i?.dimensions.width??.8,depth:n.dimensions?.depth??i?.dimensions.depth??.6,height:n.dimensions?.height??i?.dimensions.height??.75},s=Zh[t],o=s?s(r,n,e):rt(le(ve(r.width,r.height,r.depth,e.standard(n.color||et.oat,{roughness:.88}),.02),0,0,0)),a=!!i?.flat;o.traverse(l=>{l.isMesh&&(l.castShadow=!a&&!l.material.transparent,l.receiveShadow=!0,l.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t})});let c=new Et;if(c.add(o),!a&&(n.elevation??0)<.08){let l=xS(r.width,r.depth,e);l&&c.add(l)}return c.position.set(n.position[0],n.elevation??0,n.position[1]),c.rotation.y=pi.degToRad(n.rotation??0),c.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t,dimensions:r},c}function Op(n,e){let t=new Et,i=new Map;for(let r of n||[]){if(!Array.isArray(r.position))continue;let s=yS(r,e);t.add(s),i.set(r.id,s)}return{group:t,byId:i}}function vS(n=3e3){let e=Math.max(2e3,Math.min(6500,n));return e<=2700?"#ffc984":e<=3500?"#ffdfad":e<=4500?"#fff1d9":"#e6f0ff"}function Bp(n,e,t,{lowQuality:i=!1}={}){let r=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2,o=Math.max(6,t.maxX-t.minX,t.maxZ-t.minZ),a=new Xs(e.skyColor,e.groundColor,e.skyIntensity);n.add(a);let c=new Xr(e.keyColor,e.keyIntensity);c.position.set(r+o*.65,o*1.15,s+o*.55),c.target.position.set(r,0,s),c.castShadow=!0;let l=i?1024:2048;c.shadow.mapSize.set(l,l),c.shadow.camera.left=-o*.85,c.shadow.camera.right=o*.85,c.shadow.camera.top=o*.85,c.shadow.camera.bottom=-o*.85,c.shadow.camera.near=.5,c.shadow.camera.far=o*4,c.shadow.bias=-6e-4,c.shadow.normalBias=.035,c.shadow.radius=i?2:4,n.add(c,c.target);let h=new Xr(e.fillColor,e.fillIntensity);return h.position.set(r-o*.7,o*.75,s-o*.5),n.add(h),{sky:a,key:c,fill:h,applyTheme(d){a.color.set(d.skyColor),a.groundColor.set(d.groundColor),a.intensity=d.skyIntensity,c.color.set(d.keyColor),c.intensity=d.keyIntensity,h.color.set(d.fillColor),h.intensity=d.fillIntensity},followAzimuth(d,u=0){let f=o*.85;c.position.set(r+Math.sin(d+.55)*f,u+Math.max(9,o*1.05),s+Math.cos(d+.55)*f),c.target.position.set(r,u,s),c.target.updateMatrixWorld()}}}function bS(n,e){let t=pi.degToRad(n.rotation||0),i=Math.cos(t),r=-Math.sin(t),s=.6;for(let o=0;o<(e?.length||0);o++){let[a,c]=e[o],[l,h]=e[(o+1)%e.length],d=a-n.position[0],u=c-n.position[1],f=l-a,m=h-c,y=i*m-r*f;if(Math.abs(y)<1e-8)continue;let p=(d*r-u*i)/y;p>=0&&p<=1&&(s=Math.min(s,Math.abs((d*m-u*f)/y)-.1))}return Math.max(.1,s*2)}var zl=class{constructor(e,t,i){this.anchor=e,this.group=new Et;let r=e.elevation??Math.max(1.85,t-.12);this.group.position.set(e.position[0],r,e.position[1]),this.group.rotation.y=pi.degToRad(e.rotation??0),this.bulbMat=new sn({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let s=e.subtype||"ceiling";if(s==="pendant"){let o=Math.max(.15,t-r),a=new ht(new Jn(.008,.008,o,8),new sn({color:"#6b655d",roughness:.7}));a.position.y=o/2;let c=new ht(new Gr(.18,20,14),this.bulbMat);c.scale.set(1.15,.78,1.15),this.group.add(a,c)}else if(s==="spots"||s==="spot"){let o=new ht(new Jn(.065,.065,.055,16),new sn({color:"#393838",roughness:.52})),a=new ht(new Jn(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(s==="strip"){let o=e.length??bS(e,i?.polygon),a=new ht(new Ht(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new ht(new Jn(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new ht(new Gr(.32,10,8),new Ln({visible:!1})),this.hit.userData={kind:"light",id:e.id,roomId:e.roomId,name:e.name},this.group.add(this.hit),this.pointLight=new Zs("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(e={}){let t=!!e.on,i=Number.isFinite(e.brightness)?e.brightness:.8,r=e.color||vS(e.temp||3e3);this.bulbMat.color.set(t?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(r),this.bulbMat.emissiveIntensity=t?.55+i*1.15:0,this.pointLight.color.set(r),this.pointLight.intensity=t?.4+i*2.1:0}};var ns=pi.degToRad,fo=pi.clamp;function Jh(n){let e=new Set,t=new Set;n.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let s of r)t.add(s)}});for(let i of e)i.dispose?.();for(let i of t)i.dispose?.()}function kp(n,e,t={}){let{theme:i,lowQuality:r=!1,viewMode:s="isometric",preserveDrawingBuffer:o=!1,editable:a=!1,onPick:c=()=>{},onMoveFurniture:l=()=>{},onLightToggle:h=()=>{},onFloorChange:d=()=>{}}=t,u=new Dl({canvas:n,antialias:!r,alpha:!1,powerPreference:r?"low-power":"high-performance",preserveDrawingBuffer:o}),f=r,m=!!a;u.setPixelRatio(f?1:Math.min(window.devicePixelRatio||1,2)),u.toneMapping=js,u.shadowMap.enabled=!0,u.shadowMap.type=Ha,u.shadowMap.autoUpdate=!1;let y=new Cs,p=new Wt(26,1,.2,200),g=bn(e),v=i||g.theme||"natural",b=s||g.camera?.mode||"isometric",M=g.floors[0]?.id,E=null,w=null,_=null,x=null,T=new Et;y.add(T);let C=new Map,N=new Map,F=new Map,O=null,R={az:g.camera?.azimuth??32,el:b==="top"?88.5:g.camera?.elevation??48,dist:24,zoom:g.camera?.zoom??1,target:new D,pan:new D,goal:{az:32,el:48,dist:24,target:new D}},k=Math.max(1,n.clientWidth||800),$=Math.max(1,n.clientHeight||500),H=!0,J=0,X=0,Y=3,ee=!0,Ee=!1;function we(){return g.floors.find(z=>z.id===M)||g.floors[0]}function je({keepCamera:z=!1}={}){Jh(T),T.clear(),_?.dispose(),x&&(x.key.shadow.dispose(),y.remove(x.sky,x.key,x.key.target,x.fill),x=null);let ne=Oi[v]||Oi.natural;y.background=new Ye(ne.background),u.toneMappingExposure=ne.exposure,_=new Bl(v,g.materials,f),x=Bp(y,ne,g.bounds,{lowQuality:f}),C=new Map,N=new Map;for(let re=0;re<g.floors.length;re++){let ae=g.floors[re],be=new Et;be.position.y=ae.elevation;let L=Np(ae,_,{isGroundFloor:re===0,interiorCutHeight:ae.interiorWallHeight??null}),fe=Op(ae.furniture,_);be.add(L.group,fe.group);let Q=[];for(let ge of ae.deviceAnchors||[]){if(ge.kind!=="light")continue;let Me=new zl(ge,ae.height,ae.rooms.find(Le=>Le.id===ge.roomId)),oe=F.get(ge.id);oe&&Me.applyState(oe),be.add(Me.group),N.set(ge.id,Me),Q.push(Me)}T.add(be),C.set(ae.id,{floor:ae,group:be,arch:L,furn:fe,floorLights:Q})}C.has(M)||(M=g.floors[0]?.id),O=new Et,O.visible=!1,T.add(O),qe(),Je(),z||(R.az=g.camera?.azimuth??32,R.el=b==="top"?88.5:g.camera?.elevation??48,R.zoom=g.camera?.zoom??1,R.pan.set(0,0,0),R.goal.az=R.az,R.goal.el=R.el),ke(),ot(1,!0),ee=!0,j(3)}function Je(){let z=we();if(z){for(let[ne,re]of C){re.group.visible=re.floor.elevation<=z.elevation+.001;for(let ae of re.floorLights)ae.group.visible=ne===z.id;re.arch.setCutawayEnabled(b!=="top")}ee=!0}}function qe(){if(!O||(Jh(O),O.clear(),O.visible=!1,!w))return;let z=C.get(M);if(!z)return;let ne=Oi[v]||Oi.natural,re=new kr({color:ne.selectionColor});if(w.kind==="furniture"){let ae=z.furn.byId.get(w.id);if(!ae)return;let be=ae.userData.dimensions||{width:.8,depth:.8,height:.7},L=.08,fe=new Ds(new Ht(be.width+L,.04,be.depth+L)),Q=new Ps(fe,re);Q.position.set(ae.position.x,z.floor.elevation+.03,ae.position.z),Q.rotation.y=ae.rotation.y,O.add(Q),O.visible=!0}else if(w.kind==="room"){let ae=z.floor.rooms.find(fe=>fe.id===w.id);if(!ae||ae.polygon.length<3)return;let be=ae.polygon.map(([fe,Q])=>new D(fe,z.floor.elevation+.03,Q));be.push(be[0].clone());let L=new zt().setFromPoints(be);O.add(new zr(L,re)),O.visible=!0}}let K=new D,se=new D,Se=new D,Ge=new D;function Ie(z,ne){let re=ns(z),ae=ns(ne);K.set(-Math.sin(re)*Math.cos(ae),-Math.sin(ae),-Math.cos(re)*Math.cos(ae)),se.set(Math.cos(re),0,-Math.sin(re)),Se.crossVectors(se,K)}function ke(){let z=we();if(!z)return;let ne=z.elevation,re=z.height,ae=z.bounds,be=.76;if(E){let oe=z.rooms.find(Le=>Le.id===E);oe&&(ae=oe.bounds,be=.78)}let L=new Zn(new D(ae.minX-.35,ne-.15,ae.minZ-.35),new D(ae.maxX+.35,ne+re*.9,ae.maxZ+.35)),fe=L.getCenter(new D);Ie(R.goal.az,R.goal.el);let Q=Math.tan(ns(p.fov/2))*be,ge=Q*p.aspect,Me=2;for(let oe=0;oe<8;oe++){Ge.set(oe&1?L.max.x:L.min.x,oe&2?L.max.y:L.min.y,oe&4?L.max.z:L.min.z).sub(fe);let Le=Ge.dot(K);Me=Math.max(Me,Math.abs(Ge.dot(se))/ge-Le,Math.abs(Ge.dot(Se))/Q-Le)}R.goal.dist=Me*R.zoom,R.goal.target.copy(fe).add(R.pan)}function ot(z,ne=!1){let re=ne?1:1-Math.exp(-z*8),ae=R.goal,be=Math.abs(ae.az-R.az)+Math.abs(ae.el-R.el)+Math.abs(ae.dist-R.dist)*2+R.target.distanceTo(ae.target)*4;R.az+=(ae.az-R.az)*re,R.el+=(ae.el-R.el)*re,R.dist+=(ae.dist-R.dist)*re,R.target.lerp(ae.target,re),Ie(R.az,R.el),p.position.copy(R.target).addScaledVector(K,-R.dist),p.up.set(0,1,0),p.lookAt(R.target);let L=ns(R.az);if(b!=="top")for(let{arch:Q}of C.values())Q.setViewDirection(Math.sin(L),Math.cos(L),ne,m?90:R.el);let fe=we();return x?.followAzimuth(L,fe?.elevation||0),be>.002}function j(z=2){Ee||(Y=Math.max(Y,z),H&&!J&&(X=performance.now(),J=requestAnimationFrame(de)))}function ce(){Ee||(ee&&(u.shadowMap.needsUpdate=!0,ee=!1),u.render(y,p))}function de(z){if(J=0,Ee||!H)return;let ne=Math.min(.05,Math.max(.001,(z-X)/1e3));X=z;let re=ot(ne,!1);for(let{arch:ae}of C.values()){let be=ae.update(ne);be&&(re=!0),be==="stopped"&&(ee=!0)}(re||Y>0||ee)&&(ce(),Y=Math.max(0,Y-1)),H&&(re||Y>0)&&(J=requestAnimationFrame(de))}function he(){if(Ee)return;let z=n.getBoundingClientRect(),ne=Math.round(z.width),re=Math.round(z.height);(!ne||!re||ne!==k||re!==$)&&I(),!(!ne||!re)&&(ee=!0,k=ne,$=re,u.setPixelRatio(f?1:Math.min(window.devicePixelRatio||1,2)),u.setSize(ne,re,!1),p.aspect=ne/re,p.updateProjectionMatrix(),ke(),ot(1,!0),ce())}let me=new Js,We=new xe,ze=new pn(new D(0,1,0),0),Ve=new D,Ne=null,P=null,Qe=new Map,Ke=null;function I(){Qe.clear(),Ke=Ne=null,P&&(P.node.position.copy(P.original),P=null,ee=!0,j(2)),n.style.cursor="grab"}function S(z){let ne=n.getBoundingClientRect();We.set((z.clientX-ne.left)/ne.width*2-1,-((z.clientY-ne.top)/ne.height)*2+1),me.setFromCamera(We,p)}function B(z){S(z);let ne=C.get(M);if(!ne)return null;let re=[...ne.floorLights.map(be=>be.hit),...ne.furn.group.children,...ne.arch.roomMeshes],ae=me.intersectObjects(re,!0);for(let be of ae)if(!be.object.userData?.isContactShadow&&be.object.userData?.kind)return be.object.userData;return null}let W=z=>{if(n.setPointerCapture?.(z.pointerId),Qe.set(z.pointerId,{x:z.clientX,y:z.clientY}),Qe.size===2){let[re,ae]=[...Qe.values()];Ke={dist:Math.hypot(ae.x-re.x,ae.y-re.y)||1,zoom:R.zoom},Ne=null,P=null;return}if(m&&w?.kind==="furniture"&&z.button===0&&!z.shiftKey){let re=B(z);if(re?.kind==="furniture"&&re.id===w.id){let ae=we();if(ze.constant=-(ae?.elevation||0),S(z),me.ray.intersectPlane(ze,Ve)){let L=C.get(M)?.furn.byId.get(w.id);if(L){P={id:w.id,node:L,original:L.position.clone(),offsetX:L.position.x-Ve.x,offsetZ:L.position.z-Ve.z,moved:!1},n.style.cursor="move";return}}}}let ne=z.button===1||z.button===2||z.shiftKey;Ne={x:z.clientX,y:z.clientY,az:R.goal.az,el:R.goal.el,panX:R.pan.x,panZ:R.pan.z,isPan:ne,moved:!1}},Z=z=>{if(Qe.has(z.pointerId)&&Qe.set(z.pointerId,{x:z.clientX,y:z.clientY}),Ke&&Qe.size>=2){let[ae,be]=[...Qe.values()],L=Math.hypot(be.x-ae.x,be.y-ae.y)||1;R.zoom=fo(Ke.zoom*(Ke.dist/L),.35,2.2),ke(),j();return}if(P){if(S(z),me.ray.intersectPlane(ze,Ve)){let ae=Math.round((Ve.x+P.offsetX)*20)/20,be=Math.round((Ve.z+P.offsetZ)*20)/20;P.node.position.x=ae,P.node.position.z=be,P.moved=!0,qe(),ee=!0,j()}return}if(!Ne)return;let ne=z.clientX-Ne.x,re=z.clientY-Ne.y;if(!Ne.moved&&Math.hypot(ne,re)>4&&(Ne.moved=!0,n.style.cursor="grabbing"),!!Ne.moved){if(Ne.isPan||b==="top"){let ae=R.dist*Math.tan(ns(p.fov/2))*2/Math.max(1,$),be=ns(R.az);R.pan.x=Ne.panX-(Math.cos(be)*ne+Math.sin(be)*re)*ae,R.pan.z=Ne.panZ-(-Math.sin(be)*ne+Math.cos(be)*re)*ae}else R.goal.az=Ne.az-ne*.38,R.goal.el=fo(Ne.el+re*.3,10,88.5);ke(),j()}},pe=z=>{if(Qe.delete(z.pointerId),Qe.size<2&&(Ke=null),P){let ae=P;P=null,n.style.cursor="grab",ae.moved&&l({id:ae.id,position:[Math.round(ae.node.position.x*100)/100,Math.round(ae.node.position.z*100)/100]});return}if(!Ne)return;let ne=Ne.moved;if(Ne=null,n.style.cursor="grab",ne)return;let re=B(z);if(re?.kind==="light"){h(re.id);return}re?.kind==="furniture"||re?.kind==="room"?w={kind:re.kind,id:re.id}:w=null,qe(),c(re),j()},_e=z=>{z.preventDefault(),R.zoom=fo(R.zoom*Math.exp(z.deltaY*.0012),.35,2.2),ke(),j()},te=z=>z.preventDefault(),ie=()=>{H=!document.hidden,H&&j(2)};n.style.cursor="grab",n.addEventListener("pointerdown",W),n.addEventListener("pointermove",Z),n.addEventListener("pointerup",pe),n.addEventListener("pointercancel",I),n.addEventListener("wheel",_e,{passive:!1}),n.addEventListener("contextmenu",te),typeof document<"u"&&document.addEventListener("visibilitychange",ie);let ye=null,Ue=null;return typeof ResizeObserver<"u"&&(ye=new ResizeObserver(()=>he()),ye.observe(n)),typeof IntersectionObserver<"u"&&(Ue=new IntersectionObserver(([z])=>{H=z.isIntersecting&&!document.hidden,H&&j(2)}),Ue.observe(n)),je({keepCamera:!1}),he(),{get plan(){return g},get theme(){return v},get viewMode(){return b},get floorId(){return M},get selected(){return w},setPlan(z,{keepCamera:ne=!0}={}){g=bn(z),je({keepCamera:ne}),he()},setTheme(z){!Oi[z]||z===v||(v=z,je({keepCamera:!0}))},setLowQuality(z){f=!!z,u.setPixelRatio(f?1:Math.min(window.devicePixelRatio||1,2)),je({keepCamera:!0})},setViewMode(z,{instant:ne=!1}={}){b=z==="top"?"top":"isometric",R.pan.set(0,0,0),b==="top"?(R.goal.az=0,R.goal.el=89,R.zoom=1.08):(R.goal.az=g.camera?.azimuth??32,R.goal.el=g.camera?.elevation??48,R.zoom=g.camera?.zoom??1),Je(),he(),ne?(ot(1,!0),ce()):j(4)},setFloor(z){!C.has(z)||z===M||(M=z,E=null,w=null,Je(),qe(),ke(),d(z),j(4))},focusRoom(z){E=z||null,R.pan.set(0,0,0),ke(),j(4)},setSelected(z){w=z,qe(),j(2)},setEditable(z){m=!!z,j(2),!m&&w?.kind==="furniture"&&(w=null,qe(),j(2))},setLightState(z,ne){F.set(z,ne);let re=N.get(z);re&&(re.applyState(ne),j(2))},resetView(){E=null,R.pan.set(0,0,0),R.zoom=g.camera?.zoom??1,R.goal.az=b==="top"?0:g.camera?.azimuth??32,R.goal.el=b==="top"?89:g.camera?.elevation??48,ke(),j(4)},setCamera({azimuth:z,elevation:ne,zoom:re}={},ae=!0){Number.isFinite(z)&&(R.goal.az=z),Number.isFinite(ne)&&(R.goal.el=fo(ne,8,89.2)),Number.isFinite(re)&&(R.zoom=fo(re,.35,2.2)),ke(),ae?(ot(1,!0),ce()):j(4)},renderSnapshot(z="image/png"){return ot(1,!0),ee=!0,ce(),n.toDataURL(z)},resize:he,dispose(){Ee||(Ee=!0,H=!1,J&&cancelAnimationFrame(J),ye?.disconnect(),Ue?.disconnect(),n.removeEventListener("pointerdown",W),n.removeEventListener("pointermove",Z),n.removeEventListener("pointerup",pe),n.removeEventListener("pointercancel",I),n.removeEventListener("wheel",_e),n.removeEventListener("contextmenu",te),typeof document<"u"&&document.removeEventListener("visibilitychange",ie),Jh(T),_?.dispose(),x?.key.shadow.dispose(),u.dispose())}}}function lt(n,e={}){return n.replace(/\{(\w+)\}/g,(t,i)=>e[i]??t)}var zp=["ceiling","pendant","spots","floor","table","strip"],Hl=["north","south","east","west"],Kh=class extends Error{};var GA={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:lt("TVs"),short:lt("TV")}};var MS=["classic","slim","full","spiral"],SS=["green","blue","frosted","white","silver","gold"],wS=["classic","silver","candy","rainbow","none"],ES=["star","snowflake","none"],AS=["swag","straight","curtain"],Hp=["multi","warm","cool","blue","icy","red","green","purple"],Vp=["steady","twinkle","chase","fade"],TS={classic:.6,slim:.36,full:.78,spiral:.5},mi=(n,e,t)=>e.includes(n)?n:t;function CS(n=new Date){let e=n.getMonth(),t=n.getDate();return e===10&&t>=15||e===11||e===0&&t<=20}function IS(n,e){if(n.tree&&typeof n.tree=="object"){let t=n.tree,i=mi(t.style,MS,"classic"),r=Bi(t.height,.4,Math.max(.6,e-.1),Math.min(1.8,e-.3));return{kind:"tree",style:i,height:r,width:Bi(t.width,.25,3,Math.round(r*TS[i]*100)/100),color:mi(t.color,SS,"green"),ornaments:mi(t.ornaments,wS,i==="spiral"?"none":"classic"),topper:mi(t.topper,ES,"star"),gifts:t.gifts!==!1,lights:mi(t.lights,Hp,"multi"),effect:mi(t.effect,Vp,"twinkle")}}if(n.garland&&typeof n.garland=="object"){let t=n.garland;return{kind:"garland",style:mi(t.style,AS,"swag"),length:Bi(n.length,.4,20,2.4),drop:Bi(t.drop,.2,Math.max(.3,e-.4),Math.min(1.1,e*.45)),lights:mi(t.lights,Hp,"warm"),effect:mi(t.effect,Vp,"steady")}}return null}function Gp(n,e,[t,i]){let s=[{d:i-n.z,pos:[t,n.z],rot:0,n:[0,1]},{d:n.z+n.d-i,pos:[t,n.z+n.d],rot:180,n:[0,-1]},{d:t-n.x,pos:[n.x,i],rot:90,n:[1,0]},{d:n.x+n.w-t,pos:[n.x+n.w,i],rot:-90,n:[-1,0]}].reduce((f,m)=>m.d<f.d?m:f),o=s.n[0]?1:0,a=o?n.z:n.x,c=o?n.z+n.d:n.x+n.w,l=[...s.pos];l[o]=Math.min(c-.15,Math.max(a+.15,l[o]));let h=[l[0]-s.n[0]*.1,l[1]-s.n[1]*.1],d=e.some(f=>f!==n&&f.level===n.level&&h[0]>f.x&&h[0]<f.x+f.w&&h[1]>f.z&&h[1]<f.z+f.d),u=(d?.05:.1)+.002;return{pos:[l[0]+s.n[0]*u,l[1]+s.n[1]*u],rot:s.rot,interior:d,out:[-s.n[0],-s.n[1]]}}var Wp=.3;function RS(n){let e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:lt("Ground floor")}]}function Ct(n,e){if(!n)throw new Kh(e)}var Bi=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i,ir=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function $p(n){Ct(n&&typeof n=="object",lt("Plan must be a JSON object")),Ct(Array.isArray(n.rooms)&&n.rooms.length>0,lt('Plan needs at least one room in "rooms"'));let e=new Set,t=(_,x)=>{Ct(typeof _=="string"&&_,x),Ct(!e.has(_),lt('Duplicate id "{id}"',{id:_})),e.add(_)},i=n.wallHeight??2.6,r=new Set,s=0,o=RS(n).map(_=>{Ct(!r.has(_.id),lt('Duplicate floor id "{id}"',{id:_.id})),r.add(_.id);let x=Number.isFinite(_.wallHeight)&&_.wallHeight>0?_.wallHeight:i,T={id:_.id,name:_.name||_.id,wallHeight:x,elevation:s};return s+=x+Wp,T}),a=o[0].id,c=(_,x)=>_.level==null?a:(Ct(r.has(_.level),x(_.level)),_.level),l=n.rooms.map(_=>{t(_.id,lt('A room is missing an "id"')),Ct(Array.isArray(_.rect)&&_.rect.length===4&&_.rect.every(Number.isFinite),lt('Room "{id}" needs "rect": [x, z, width, depth]',{id:_.id}));let[x,T,C,N]=_.rect;Ct(C>0&&N>0,lt('Room "{id}" has an empty rect',{id:_.id}));let F=c(_,O=>lt('Room "{id}" is on unknown floor "{floor}"',{id:_.id,floor:O}));return{id:_.id,name:_.name||_.id,x,z:T,w:C,d:N,floor:_.floor||"oak",level:F}}),h=new Set(l.map(_=>_.id)),d=new Map(l.map(_=>[_.id,_.level])),u=(n.openings||[]).map((_,x)=>{Ct(ir(_.from)&&ir(_.to),lt('Opening #{n} needs "from" and "to" points',{n:x+1})),Ct(_.from[0]===_.to[0]||_.from[1]===_.to[1],lt("Opening #{n} must be axis-aligned",{n:x+1}));let T=c(_,C=>lt('Opening #{n} is on unknown floor "{floor}"',{n:x+1,floor:C}));return{type:_.type||"door",from:_.from,to:_.to,sill:_.sill??.85,head:_.head??2.1,level:T}}),f=(n.lights||[]).filter(_=>_.seasonal!==!0||CS()).map(_=>{t(_.id,lt('A light is missing an "id"')),Ct(h.has(_.room),lt('Light "{id}" refers to unknown room "{room}"',{id:_.id,room:_.room})),Ct(zp.includes(_.type),lt('Light "{id}" has unknown type "{type}" (use {types})',{id:_.id,type:_.type,types:zp.join(", ")})),Ct(ir(_.pos),lt('Light "{id}" needs "pos": [x, z]',{id:_.id}));let x=l.find(F=>F.id===_.room),T=IS(_,o.find(F=>F.id===x.level).wallHeight),C=_.outlet===!0&&!T,N=C||T?.kind==="garland";return{..._,name:_.name||_.id,rot:_.rot||0,outlet:C,festive:T,capabilities:C?[]:_.capabilities||[],level:d.get(_.room),...N?{mount:Gp(x,l,_.pos)}:{}}}),m=(n.acs||[]).map(_=>(t(_.id,lt('An AC is missing an "id"')),Ct(h.has(_.room),lt('AC "{id}" refers to unknown room "{room}"',{id:_.id,room:_.room})),Ct(ir(_.pos),lt('AC "{id}" needs "pos": [x, z]',{id:_.id})),Ct(Hl.includes(_.wall),lt('AC "{id}" needs "wall": one of {walls}',{id:_.id,walls:Hl.join(", ")})),{..._,name:_.name||_.id,y:_.y??2.2,min:_.min??16,max:_.max??30,level:d.get(_.room)})),y=(n.cameras||[]).map(_=>{t(_.id,lt('A camera is missing an "id"')),Ct(h.has(_.room),lt('Camera "{id}" refers to unknown room "{room}"',{id:_.id,room:_.room})),Ct(ir(_.pos),lt('Camera "{id}" needs "pos": [x, z]',{id:_.id})),Ct(Hl.includes(_.wall),lt('Camera "{id}" needs "wall": one of {walls}',{id:_.id,walls:Hl.join(", ")}));let x=d.get(_.room),T=o.find(C=>C.id===x).wallHeight;return{..._,name:_.name||_.id,y:Math.min(_.y??T-.25,T-.08),aim:Bi(_.aim,-80,80,0),tilt:Bi(_.tilt,5,75,28),fov:Bi(_.fov,40,110,78),level:x}}),p=(n.vacuums||[]).map(_=>{t(_.id,lt('A vacuum is missing an "id"')),Ct(h.has(_.room),lt('Vacuum "{id}" refers to unknown room "{room}"',{id:_.id,room:_.room})),Ct(ir(_.pos),lt('Vacuum "{id}" needs "pos": [x, z]',{id:_.id}));let x=l.find(T=>T.id===_.room);return{..._,name:_.name||_.id,level:x.level,mount:Gp(x,l,_.pos)}}),g=(n.tvs||[]).map(_=>(t(_.id,lt('A TV is missing an "id"')),Ct(h.has(_.room),lt('TV "{id}" refers to unknown room "{room}"',{id:_.id,room:_.room})),Ct(ir(_.pos),lt('TV "{id}" needs "pos": [x, z]',{id:_.id})),{..._,name:_.name||_.id,rot:Number(_.rot)||0,width:Bi(_.width,.5,3,1.22),wall:_.wall===!0,level:d.get(_.room)})),v=(n.scenes||[]).map(_=>(Ct(typeof _.id=="string"&&_.id,lt('A scene is missing an "id"')),{id:_.id,name:_.name||_.id,icon:_.icon||"sun",lights:_.lights||{},acs:_.acs||{},tvs:_.tvs||{},toggle:_.toggle===!0})),b=new Set(g.map(_=>_.id)),M=(n.furniture||[]).filter(_=>!(_.type==="tv"&&b.has(_.device))).map((_,x)=>{let T=c(_,N=>lt('Furniture #{n} is on unknown floor "{floor}"',{n:x+1,floor:N})),C=o.find(N=>N.id===T).wallHeight;return _.type==="stairs"&&_.height==null?{..._,level:T,height:C+Wp}:{..._,level:T}}),E=_=>({minX:Math.min(..._.map(x=>x.x)),minZ:Math.min(..._.map(x=>x.z)),maxX:Math.max(..._.map(x=>x.x+x.w)),maxZ:Math.max(..._.map(x=>x.z+x.d))}),w=E(l);for(let _ of o){let x=l.filter(T=>T.level===_.id);_.bounds=x.length?E(x):w}return{name:n.name||lt("Home"),wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,levels:o,rooms:l,openings:u,furniture:M,lights:f,acs:m,cameras:y,vacuums:p,tvs:g,scenes:v,bounds:w}}var po={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};var LS={...po,camera:{azimuth:27,elevation:49},rooms:po.rooms.map(n=>n.id==="main"?{...n,floor:"oak"}:n),openings:po.openings.map(n=>n.type==="window"?{...n,sill:.38,head:2.43}:n),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:po.lights.filter(n=>!n.seasonal).map(n=>n.id==="main.shelf"?{...n,color:"#ffad70",intensity:.52}:{...n,capabilities:["brightness"]})};function NS(n){let e=en(n);if(!e.valid)throw Error("Invalid v1 floor plan: "+e.errors.map(o=>o.message).join("; "));let t=e.normalized||bn(n),i=t.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),r=t.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),s=t.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:a.capabilities?.length?[...a.capabilities]:["brightness"]})));return{name:t.name,levels:i,rooms:r,lights:s,furniture:t.floors.flatMap(o=>o.furniture),bounds:t.bounds,v1:t}}function Xp(n){let{plan:e=LS,bindings:t={}}=n;if(!e||typeof e!="object"||Array.isArray(e))throw Error("Expected a floor plan object");if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a bindings map");let i=bo(e),r=i?NS(structuredClone(e)):$p(structuredClone({...e,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]}));for(let a of r.lights)!a.outlet&&!a.capabilities.includes("brightness")&&(a.capabilities=[...a.capabilities,"brightness"]);let s=new Map(Object.entries(t)),o=new Set(r.lights.map(a=>a.id));for(let[a,c]of s){if(!o.has(a))throw Error("Unknown lamp in bindings: "+a);if(typeof c!="string"||!/^(light|switch)\.[a-z0-9_]+$/.test(c))throw Error("Expected a light or switch entity for "+a)}return{model:r,links:s,demo:s.size===0,builtin:!n.plan,isV1:i}}function Vl(n){let e=n?.attributes??{},t=e.rgb_color,i=e.color_mode!=="color_temp"&&Array.isArray(t)&&t.length===3&&t.every(r=>Number.isInteger(r)&&r>=0&&r<=255)?"#"+t.map(r=>r.toString(16).padStart(2,"0")).join(""):null;return{available:n?.state==="on"||n?.state==="off",on:n?.state==="on",brightness:Number.isFinite(e.brightness)?Math.max(0,Math.min(1,e.brightness/255)):1,temp:Number.isFinite(e.color_temp_kelvin)?e.color_temp_kelvin:3e3,color:i,dimmable:Array.isArray(e.supported_color_modes)&&e.supported_color_modes.some(r=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(r))}}async function qp(n,e,t,i){let r=e.get(t),s=Vl(n?.states?.[r]);if(!r||!s.available||n.connected===!1||n.connection?.connected===!1)return;let o=r.split(".")[0];return i!==void 0?o!=="light"||!s.dimmable||!Number.isInteger(i)||i<1||i>100?void 0:n.callService("light","turn_on",{entity_id:r,brightness_pct:i}):n.callService(o,s.on?"turn_off":"turn_on",{entity_id:r})}function Yp({model:n,demo:e}){let t=new Set,i=Object.create(null);for(let r of n.lights)i[r.id]={...Vl(null),available:e,on:e&&["main.ceiling","main.shelf","main.bed","hall.ceiling"].includes(r.id),color:r.color??null,brightness:e?{"main.ceiling":.85,"main.bed":.48,"main.shelf":.65,"hall.ceiling":.72}[r.id]??.8:.8,dimmable:e};return{state:{lights:i,festive:!1},on(r){return t.add(r),()=>t.delete(r)},update(r,s){Object.assign(i[r],s);for(let o of t)o({type:"light",id:r})}}}function Zp({model:n,links:e,demo:t},i,r){let s=new Set;return n.lights.filter(o=>{if(i&&o.level&&o.level!==i||r&&o.room!==r)return!1;if(t)return!0;let a=e.get(o.id);return!a||s.has(a)?!1:(s.add(a),!0)})}var jh={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Jp(n){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(jh,n)?jh[n]:jh.bulb}</svg>`}function rr(n,e){if(!n.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!e)return n.floors[0];let t=n.floors.find(i=>i.id===e);if(!t)throw new Error(`Unknown floorId "${e}". Available floors: ${n.floors.map(i=>i.id).join(", ")}`);return t}function an(n,e){for(let t=0;t<n.floors.length;t++){let i=n.floors[t];if(i.id===e)return{kind:"floor",floor:i,floorIndex:t,item:i};for(let[r,s]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=i[r]||[],a=o.findIndex(c=>c.id===e);if(a!==-1)return{kind:s,floor:i,floorIndex:t,list:o,index:a,item:o[a]}}}return null}function is(n){return n.rooms||=[],n.walls||=[],n.openings||=[],n.furniture||=[],n.deviceAnchors||=[],n}function rs(n,e){let t=new Set([n.id]);for(let r of n.floors||[]){t.add(r.id);for(let s of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of r[s]||[])t.add(o.id)}if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`}function DS(n,e){if(!e||typeof e!="object"||typeof e.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(e.op){case"add_floor":{let t=e.id||rs(n,`floor_${(n.floors?.length||0)+1}`);if(an(n,t))throw new Error(`Floor id "${t}" already exists.`);let i={id:t,name:e.name||`Floor ${(n.floors?.length||0)+1}`,levelIndex:e.levelIndex??(n.floors?.length||0),height:e.height??2.8,...e.interiorWallHeight!=null?{interiorWallHeight:e.interiorWallHeight}:{},...e.haFloorId?{haFloorId:e.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return n.floors.push(i),{op:e.op,objectId:t}}case"add_room":{let t=is(rr(n,e.floorId)),i=e.id||rs(n,e.type||"room");if(an(n,i))throw new Error(`Object id "${i}" already exists.`);let r=Array.isArray(e.polygon)?e.polygon:Array.isArray(e.rect)?zi(e.rect):null;if(!r||r.length<3)throw new Error(`add_room "${i}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let s={id:i,name:e.name||i,type:e.type||"other",polygon:r,floorMaterial:e.floorMaterial||"light_oak",wallMaterial:e.wallMaterial||"warm_white",...e.ceilingHeight!=null?{ceilingHeight:e.ceilingHeight}:{},...e.openSides?{openSides:e.openSides}:{},...e.haAreaId?{haAreaId:e.haAreaId}:{},...e.aliases?{aliases:e.aliases}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.rooms.push(s),{op:e.op,floorId:t.id,objectId:i}}case"update_room":{let t=an(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return Array.isArray(i.polygon)?r.polygon=i.polygon:Array.isArray(i.rect)&&(r.polygon=zi(i.rect)),{op:e.op,floorId:t.floor.id,objectId:r.id}}case"expand_room":{let t=an(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=t.item,r=e.direction,s=Number(e.delta??e.amount);if(!["east","west","north","south"].includes(r)||!Number.isFinite(s))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=Vn(i.polygon),a=.04,c=r==="east"?o.maxX:r==="west"?o.minX:r==="south"?o.maxZ:o.minZ,l=r==="east"||r==="west"?0:1,d=ue(c+(r==="east"||r==="south"?1:-1)*s),u=f=>{if(Math.abs(f[l]-c)<=a){let m=[...f];return m[l]=d,m}return f};if(i.polygon=i.polygon.map(u),e.adjustAdjacent!==!1){for(let f of t.floor.rooms){if(f.id===i.id)continue;let m=Vn(f.polygon);(l===0?Math.min(o.maxZ,m.maxZ)-Math.max(o.minZ,m.minZ)>.05:Math.min(o.maxX,m.maxX)-Math.max(o.minX,m.minX)>.05)&&(f.polygon=f.polygon.map(p=>{let g=p[1-l];if((l===0?g>=o.minZ-a&&g<=o.maxZ+a:g>=o.minX-a&&g<=o.maxX+a)&&Math.abs(p[l]-c)<=a){let b=[...p];return b[l]=d,b}return p}))}for(let f of t.floor.openings||[])Array.isArray(f.from)&&Array.isArray(f.to)&&Math.abs(f.from[l]-c)<=a&&Math.abs(f.to[l]-c)<=a&&(f.from=[...f.from],f.to=[...f.to],f.from[l]=d,f.to[l]=d,delete f.wallId,delete f.offset)}return{op:e.op,floorId:t.floor.id,objectId:i.id,direction:r,delta:s,newEdge:d}}case"add_wall":{let t=is(rr(n,e.floorId)),i=e.id||rs(n,"wall");if(an(n,i))throw new Error(`Wall id "${i}" already exists.`);if(!Array.isArray(e.start)||!Array.isArray(e.end))throw new Error(`add_wall "${i}" requires start [x,z] and end [x,z].`);let r={id:i,start:e.start,end:e.end,thickness:e.thickness??(e.kind==="exterior"?.2:e.kind==="load_bearing"?.24:.12),...e.height!=null?{height:e.height}:{},kind:e.kind||"partition",material:e.material||"warm_white",...e.rooms?{rooms:e.rooms}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.walls.push(r),{op:e.op,floorId:t.id,objectId:i}}case"update_wall":{let t=an(n,e.wallId||e.id),i=e.patch||e;if(t&&t.kind==="wall"){let s=t.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])i[o]!==void 0&&(s[o]=i[o]);return{op:e.op,floorId:t.floor.id,objectId:s.id}}let r=bn(n);for(let s=0;s<r.floors.length;s++){let o=r.floors[s].walls.find(a=>a.id===(e.wallId||e.id));if(o){let a=is(n.floors[s]),c={id:o.id,start:i.start||o.start,end:i.end||o.end,thickness:i.thickness??o.thickness,height:i.height??o.height,kind:i.kind??o.kind,material:i.material??o.material,rooms:o.rooms,...i.confidence!=null?{confidence:i.confidence}:{},...i.uncertain!=null?{uncertain:i.uncertain}:{},...i.notes!=null?{notes:i.notes}:{}};return a.walls.push(c),{op:e.op,floorId:a.id,objectId:c.id}}}throw new Error(`Wall "${e.wallId||e.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let t=is(rr(n,e.floorId)),i=e.op==="add_door"?"door":e.op==="add_window"?"window":e.kind||"opening",r=e.id||rs(n,i);if(an(n,r))throw new Error(`Opening id "${r}" already exists.`);let s={id:r,kind:i,subtype:e.subtype||(i==="door"?"single":i==="window"?"standard":"open_passage"),...e.wallId?{wallId:e.wallId}:{},...e.offset!=null?{offset:e.offset}:{},...e.width!=null?{width:e.width}:{},...e.from?{from:e.from}:{},...e.to?{to:e.to}:{},...e.sillHeight!=null?{sillHeight:e.sillHeight}:{},...e.height!=null?{height:e.height}:{},...e.swing?{swing:e.swing}:{},...e.bayDepth!=null?{bayDepth:e.bayDepth}:{},...e.material?{material:e.material}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.openings.push(s),{op:e.op,floorId:t.id,objectId:r}}case"update_opening":{let t=an(n,e.openingId||e.id);if(!t||t.kind!=="opening")throw new Error(`Opening "${e.openingId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return{op:e.op,floorId:t.floor.id,objectId:r.id}}case"add_furniture":{let t=is(rr(n,e.floorId)),i=Tn(e.type)||e.type,r=zn(i),s=e.id||rs(n,i||"furniture");if(an(n,s))throw new Error(`Furniture id "${s}" already exists.`);if(!Array.isArray(e.position)||e.position.length!==2)throw new Error(`add_furniture "${s}" requires position: [x, z].`);let o={id:s,type:i,...e.subtype?{subtype:e.subtype}:r?.subtypes?.[0]?{subtype:r.subtypes[0]}:{},...e.name?{name:e.name}:{},...e.roomId?{roomId:e.roomId}:{},position:[ue(e.position[0]),ue(e.position[1])],...e.elevation!=null?{elevation:e.elevation}:{},rotation:e.rotation??0,dimensions:{width:e.dimensions?.width??e.width??r?.dimensions.width??.8,depth:e.dimensions?.depth??e.depth??r?.dimensions.depth??.6,height:e.dimensions?.height??e.height??r?.dimensions.height??.75},...e.material?{material:e.material}:{},...e.color?{color:e.color}:{},...e.deviceAnchorId?{deviceAnchorId:e.deviceAnchorId}:{},...e.tags?{tags:e.tags}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.furniture.push(o),{op:e.op,floorId:t.id,objectId:s}}case"move_furniture":{let t=an(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Array.isArray(e.position)&&e.position.length===2)t.item.position=[ue(e.position[0]),ue(e.position[1])];else if(Array.isArray(e.delta)&&e.delta.length===2)t.item.position=[ue(t.item.position[0]+e.delta[0]),ue(t.item.position[1]+e.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return e.elevation!=null&&(t.item.elevation=e.elevation),e.roomId!==void 0&&(t.item.roomId=e.roomId),{op:e.op,floorId:t.floor.id,objectId:t.item.id,position:t.item.position}}case"resize_furniture":{let t=an(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);t.item.dimensions||={};let i=e.dimensions||e;for(let r of["width","depth","height"])Number.isFinite(i[r])&&(t.item.dimensions[r]=ue(i[r]));return{op:e.op,floorId:t.floor.id,objectId:t.item.id,dimensions:t.item.dimensions}}case"rotate_furniture":{let t=an(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Number.isFinite(e.rotation))t.item.rotation=(e.rotation%360+360)%360;else if(Number.isFinite(e.delta))t.item.rotation=(((t.item.rotation||0)+e.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:e.op,floorId:t.floor.id,objectId:t.item.id,rotation:t.item.rotation}}case"update_furniture":{let t=an(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);let i=e.patch||e;for(let r of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])i[r]!==void 0&&(t.item[r]=i[r]);return{op:e.op,floorId:t.floor.id,objectId:t.item.id}}case"clear_furniture":{let t=0,i=e.floorId?[rr(n,e.floorId)]:n.floors;for(let r of i){let s=(r.furniture||[]).length;r.furniture=(r.furniture||[]).filter(o=>e.roomId&&o.roomId!==e.roomId?!0:e.decorativeOnly?!(md.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(e.types)&&e.types.length&&!e.types.includes(o.type))),t+=s-r.furniture.length}return{op:e.op,removedCount:t}}case"add_device_anchor":{let t=is(rr(n,e.floorId)),i=e.id||rs(n,`${e.roomId||"dev"}_${e.kind||"light"}`);if(an(n,i))throw new Error(`DeviceAnchor id "${i}" already exists.`);let r={id:i,name:e.name||i,kind:e.kind||"light",subtype:e.subtype||(e.kind==="light"?"ceiling":"standard"),roomId:e.roomId,position:e.position,...e.elevation!=null?{elevation:e.elevation}:{},...e.rotation!=null?{rotation:e.rotation}:{},...e.length!=null?{length:e.length}:{},...e.capabilities?{capabilities:e.capabilities}:{},...e.suggestedHaEntityId?{suggestedHaEntityId:e.suggestedHaEntityId}:{},...e.notes?{notes:e.notes}:{}};return t.deviceAnchors.push(r),{op:e.op,floorId:t.id,objectId:i}}case"set_floor_material":{if(!e.material)throw new Error("set_floor_material requires material id.");let t=0,i=e.floorId?[rr(n,e.floorId)]:n.floors;for(let r of i)for(let s of r.rooms||[])e.roomId&&s.id!==e.roomId||Array.isArray(e.roomTypes)&&e.roomTypes.length&&!e.roomTypes.includes(s.type)||(s.floorMaterial=e.material,t++);return{op:e.op,updatedRooms:t,material:e.material}}case"set_theme":return n.theme=e.theme,{op:e.op,theme:e.theme};case"calibrate_scale":{let t=Number(e.factor),i=e.description||"Manual scale calibration";if(!Number.isFinite(t)&&e.wallId&&Number.isFinite(e.realLengthMeters)){let s=bn(n),o=null;for(let a of s.floors)if(o=a.walls.find(c=>c.id===e.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${e.wallId}" not found for calibration.`);t=e.realLengthMeters/o.length,i=`Wall ${e.wallId} calibrated to ${e.realLengthMeters}m`}else!Number.isFinite(t)&&Number.isFinite(e.currentLengthMeters)&&Number.isFinite(e.realLengthMeters)&&(t=e.realLengthMeters/e.currentLengthMeters);if(!Number.isFinite(t)||t<=.05||t>20)throw new Error(`Invalid scale calibration factor: ${t}.`);let r=[0,0];for(let s of n.floors){for(let o of s.rooms||[])o.polygon=o.polygon.map(a=>yi(a,t,r));for(let o of s.walls||[])o.start=yi(o.start,t,r),o.end=yi(o.end,t,r);for(let o of s.openings||[])Array.isArray(o.from)&&(o.from=yi(o.from,t,r)),Array.isArray(o.to)&&(o.to=yi(o.to,t,r)),Number.isFinite(o.offset)&&(o.offset=ue(o.offset*t)),Number.isFinite(o.width)&&(o.width=ue(o.width*t));for(let o of s.furniture||[])o.position=yi(o.position,t,r);for(let o of s.deviceAnchors||[])o.position=yi(o.position,t,r)}return n.metadata={...n.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:i,...e.wallId?{wallId:e.wallId}:{},...Number.isFinite(e.realLengthMeters)?{measuredMeters:e.realLengthMeters}:{}}},{op:e.op,factor:ue(t,5)}}case"remove_object":{let t=e.objectId||e.id,i=an(n,t);if(!i)throw new Error(`Object "${t}" not found.`);if(i.kind==="floor"){if(n.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");n.floors.splice(i.floorIndex,1)}else i.list.splice(i.index,1);return{op:e.op,removedKind:i.kind,objectId:t}}default:throw new Error(`Unsupported operation "${e.op}".`)}}function Kp(n,e,t={}){let{dryRun:i=!1,expectedRevision:r=null,strictValidation:s=!1}=t,o=n?.metadata?.revision??0;if(r!=null&&o!==r)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${r}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(e)||e.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(n),c=[];try{for(let h=0;h<e.length;h++)c.push(DS(a,e[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:c.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let l=en(a);return s&&!l.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${l.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:l}:(i||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:i,revision:i?o:a.metadata.revision,appliedCount:c.length,results:c,plan:a,validation:l})}function jp(n,e={}){let t=structuredClone(n),i=[],r=e.snapTolerance??.03;t.schemaVersion||(t.schemaVersion="1.0",i.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),t.units||(t.units="m",i.push({action:"set_units",detail:'Set units to "m".'})),t.id||(t.id="home",i.push({action:"set_id",detail:'Assigned default home id "home".'}));let s=new Set,o=(c,l)=>{let h=typeof c.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(c.id)?c.id:l;if(!s.has(h)){s.add(h),c.id!==h&&(i.push({action:"fix_id",from:c.id,to:h}),c.id=h);return}let d=2;for(;s.has(`${h}_${d}`);)d++;let u=`${h}_${d}`;s.add(u),i.push({action:"deduplicate_id",from:c.id,to:u}),c.id=u};for(let c=0;c<(t.floors||[]).length;c++){let l=t.floors[c];o(l,`floor_${c+1}`),(!Number.isFinite(l.height)||l.height<1.5||l.height>10)&&(l.height=2.8,i.push({action:"fix_floor_height",objectId:l.id,detail:"Reset invalid floor height to 2.8m."})),l.rooms=Array.isArray(l.rooms)?l.rooms:[],l.walls=Array.isArray(l.walls)?l.walls:[],l.openings=Array.isArray(l.openings)?l.openings:[],l.furniture=Array.isArray(l.furniture)?l.furniture:[],l.deviceAnchors=Array.isArray(l.deviceAnchors)?l.deviceAnchors:[];let h=[],d=[],u=(y,p)=>{for(let v of p)if(Math.abs(y-v)<=r)return v;let g=ue(y,3);return p.push(g),g};for(let y=0;y<l.rooms.length;y++){let p=l.rooms[y];if(o(p,`room_${y+1}`),p.name||(p.name=p.id,i.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let g=JSON.stringify(p.polygon),b=os(p.polygon).map(([E,w])=>[u(E,h),u(w,d)]),M=vo(b);JSON.stringify(M)!==g&&(p.polygon=M,i.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let y=0;y<l.walls.length;y++)o(l.walls[y],`wall_${y+1}`);let f=bn(t).floors[c];for(let y=0;y<l.openings.length;y++){let p=l.openings[y];o(p,`${p.kind||"opening"}_${y+1}`);let g=p.wallId?f.walls.find(v=>v.id===p.wallId):null;if(!g&&Array.isArray(p.from)&&Array.isArray(p.to)){let v=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],b=null,M=.35;for(let E of f.walls){let w=yn(v,E.start,E.end);w.distance<M&&(M=w.distance,b=E)}if(b){g=b;let E=yn(p.from,b.start,b.end),w=yn(p.to,b.start,b.end),_=Math.min(E.along,w.along),x=Math.max(E.along,w.along),T=(b.end[0]-b.start[0])/b.length,C=(b.end[1]-b.start[1])/b.length;p.wallId=b.id,p.offset=ue(Math.max(0,_)),p.width=ue(Math.max(.4,Math.min(b.length-p.offset,x-_||Qt(p.from,p.to)))),p.from=[ue(b.start[0]+T*p.offset),ue(b.start[1]+C*p.offset)],p.to=[ue(b.start[0]+T*(p.offset+p.width)),ue(b.start[1]+C*(p.offset+p.width))],i.push({action:"snap_opening_to_wall",objectId:p.id,wallId:b.id})}}if(g){let v=p.sillHeight??(p.kind==="window"?.85:0),b=p.height??(p.kind==="window"?1.4:2.1);if(v+b>g.height){let M=ue(Math.max(.4,g.height-v-.05));p.height=M,i.push({action:"clamp_opening_height",objectId:p.id,height:M})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>g.length){p.offset=ue(Math.max(0,Math.min(p.offset,g.length-.4))),p.width=ue(Math.max(.4,Math.min(p.width,g.length-p.offset)));let M=(g.end[0]-g.start[0])/g.length,E=(g.end[1]-g.start[1])/g.length;p.from=[ue(g.start[0]+M*p.offset),ue(g.start[1]+E*p.offset)],p.to=[ue(g.start[0]+M*(p.offset+p.width)),ue(g.start[1]+E*(p.offset+p.width))],i.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let m=new Map(l.rooms.map(y=>[y.id,y]));for(let y=0;y<l.furniture.length;y++){let p=l.furniture[y];if(o(p,`furn_${y+1}`),!Array.isArray(p.position))continue;let g=p.roomId?m.get(p.roomId):null;if(g||(g=l.rooms.find(v=>Ot(p.position,v.polygon,!0,.05)),g&&(p.roomId=g.id,i.push({action:"assign_furniture_room",objectId:p.id,roomId:g.id}))),!g&&l.rooms.length&&(g=l.rooms.reduce((v,b)=>Qt(p.position,ni(b.polygon))<Qt(p.position,ni(v.polygon))?b:v),p.roomId=g.id,i.push({action:"assign_nearest_room",objectId:p.id,roomId:g.id})),g&&!Ot(p.position,g.polygon,!0,.05)){let v=vd(p.position,g.polygon,.25);i.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:v}),p.position=v}}for(let y=0;y<l.deviceAnchors.length;y++)o(l.deviceAnchors[y],`anchor_${y+1}`)}let a=en(t);return{plan:t,repairs:i,repairCount:i.length,validation:a}}var Qp=50,Gl=class{constructor(e,{onChange:t=()=>{}}={}){this.plan=structuredClone(e),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=en(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(e,{resetHistory:t=!0}={}){this.plan=structuredClone(e),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=en(this.plan),this._emit("load")}select(e){this.selected=e?{kind:e.kind,id:e.id}:null,this._emit("select")}dispatch(e){let t=Array.isArray(e)?e:[e],i=Kp(this.plan,t,{strictValidation:!1});return i.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Qp&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}renameRoom(e,t){return this.dispatch({op:"update_room",roomId:e,name:t})}setRoomMaterial(e,t){return this.dispatch({op:"set_floor_material",roomId:e,material:t})}setAllFloorMaterial(e){return this.dispatch({op:"set_floor_material",material:e})}moveFurniture(e,t){return this.dispatch({op:"move_furniture",furnitureId:e,position:t})}resizeFurniture(e,t){return this.dispatch({op:"resize_furniture",furnitureId:e,dimensions:t})}rotateFurniture(e,{rotation:t,delta:i}){return this.dispatch({op:"rotate_furniture",furnitureId:e,...t!=null?{rotation:t}:{delta:i}})}deleteSelected(){if(!this.selected)return{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}};let e=this.selected.id,t=this.dispatch({op:"remove_object",objectId:e});return t.ok&&(this.selected=null),t}calibrateScale({wallId:e,realLengthMeters:t,factor:i}){return this.dispatch({op:"calibrate_scale",wallId:e,realLengthMeters:t,factor:i})}repair(){let e=structuredClone(this.plan),t=jp(this.plan);return t.repairCount>0&&(this.undoStack.push(e),this.undoStack.length>Qp&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=en(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=en(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let e of this.plan.floors||[])if(this.selected.kind==="room"){let t=(e.rooms||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"room",floorId:e.id,object:t}}else if(this.selected.kind==="furniture"){let t=(e.furniture||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"furniture",floorId:e.id,object:t}}return null}_emit(e){this.onChange({reason:e,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};var em={schemaVersion:"1.0",id:"apt_50m2",name:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 Nordic 1BR Apartment",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:32,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.4,rooms:[{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[4.6,0],[4.6,4.8],[0,4.8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u8D77\u5C45\u5BA4"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,4.8],[4.6,4.8],[4.6,6],[0,6]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[4.6,0],[8.4,0],[8.4,3.4],[4.6,3.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u5367\u5BA4"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[4.6,3.4],[6.6,3.4],[6.6,6],[4.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"bathroom",name:"\u536B\u751F\u95F4",type:"bathroom",polygon:[[6.6,3.4],[8.4,3.4],[8.4,6],[6.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Bathroom"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.7,0],to:[1.65,0],height:2.15,swing:"inward_right"},{id:"door_bedroom",kind:"door",subtype:"single",from:[4.6,2.2],to:[4.6,3.05],height:2.1,swing:"inward_left"},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.6,3.65],to:[4.6,4.65],height:2.15},{id:"door_bathroom",kind:"door",subtype:"single",from:[6.6,3.7],to:[6.6,4.45],height:2.1,swing:"inward_right"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.8,4.8],to:[3.8,4.8],sillHeight:0,height:2.35},{id:"win_living_west",kind:"window",subtype:"standard",from:[0,1.4],to:[0,3.4],sillHeight:.85,height:1.45},{id:"win_bedroom_bay",kind:"window",subtype:"bay",from:[5.5,0],to:[7.5,0],sillHeight:.5,height:1.75,bayDepth:.5},{id:"win_bath_east",kind:"window",subtype:"fixed",from:[8.4,4.3],to:[8.4,5.1],sillHeight:1.35,height:.85}],furniture:[{id:"living_rug",type:"rug",roomId:"living_room",position:[2.2,3],rotation:0,dimensions:{width:2.5,depth:1.7,height:.018}},{id:"living_sofa",type:"sofa",roomId:"living_room",position:[.95,3],rotation:90,dimensions:{width:2.2,depth:.92,height:.82}},{id:"living_coffee_table",type:"coffee_table",subtype:"round",roomId:"living_room",position:[2.25,3],rotation:0,dimensions:{width:.88,depth:.88,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.22,3],rotation:-90,dimensions:{width:1.85,depth:.42,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.46,3],elevation:.95,rotation:-90,dimensions:{width:1.35,depth:.06,height:.78}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,1.55],rotation:0},{id:"living_dining",type:"dining_table",roomId:"living_room",position:[2.9,1],rotation:0,dimensions:{width:1.3,depth:.8,height:.75}},{id:"living_chair_1",type:"dining_chair",roomId:"living_room",position:[2.6,.45],rotation:0},{id:"living_chair_2",type:"dining_chair",roomId:"living_room",position:[3.2,1.55],rotation:180},{id:"living_ac",type:"air_conditioner",subtype:"wall_split",roomId:"living_room",position:[2.5,.16],elevation:2.2,rotation:0},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[4.15,5.4],rotation:-90},{id:"balcony_vacuum",type:"robot_vacuum",roomId:"balcony",position:[.48,5.4],rotation:90},{id:"bed_main",type:"double_bed",roomId:"master_bedroom",position:[6.5,1.65],rotation:0,dimensions:{width:1.65,depth:2.08,height:1}},{id:"bed_ns_l",type:"nightstand",roomId:"master_bedroom",position:[5.32,.85],rotation:0},{id:"bed_ns_r",type:"nightstand",roomId:"master_bedroom",position:[7.68,.85],rotation:0},{id:"bed_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[7.95,2.3],rotation:-90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"kitchen_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[6.18,4.7],rotation:-90,dimensions:{width:2,depth:.6,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[5.1,5.52],rotation:180,dimensions:{width:.68,depth:.66,height:1.88}},{id:"bath_vanity",type:"vanity",roomId:"bathroom",position:[7.45,3.72],rotation:0,dimensions:{width:.92,depth:.48,height:.84}},{id:"bath_toilet",type:"toilet",roomId:"bathroom",position:[7.96,4.65],rotation:-90},{id:"bath_shower",type:"shower",roomId:"bathroom",position:[7.82,5.42],rotation:180,dimensions:{width:.92,depth:.92,height:2.02}}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.3,2.5],elevation:2.25,capabilities:["brightness","temp"]},{id:"bedroom.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[6.5,1.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[5.6,4.7],elevation:2.65,capabilities:["brightness"]},{id:"bath.ceiling",name:"\u536B\u751F\u95F4\u706F",kind:"light",subtype:"ceiling",roomId:"bathroom",position:[7.5,4.7],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_50m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 50.4 m\xB2 Nordic minimalist 1-bedroom benchmark apartment."],revision:1}};var mo={schemaVersion:"1.0",id:"apt_100m2",name:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 Minimalist 3BR Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:30,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.45,rooms:[{id:"entryway",name:"\u7384\u5173",type:"entryway",polygon:[[0,0],[2,0],[2,2.2],[0,2.2]],floorMaterial:"stone",wallMaterial:"warm_white",aliases:["Entryway","\u5165\u6237"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[2,0],[4.8,0],[4.8,2.2],[2,2.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"dining_room",name:"\u9910\u5385",type:"dining_room",polygon:[[4.8,0],[8.2,0],[8.2,3],[4.8,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Dining Room"]},{id:"study",name:"\u4E66\u623F",type:"study",polygon:[[8.2,0],[11,0],[11,3],[8.2,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Study","Office"]},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[11,0],[12.5,0],[12.5,3],[11,3]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Guest Bathroom"]},{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,2.2],[4.8,2.2],[4.8,6.6],[0,6.6]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room"]},{id:"hallway",name:"\u8FC7\u9053",type:"hallway",polygon:[[4.8,3],[8.2,3],[8.2,4.2],[4.8,4.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Hallway"]},{id:"second_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[4.8,4.2],[8.2,4.2],[8.2,8],[4.8,8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Second Bedroom","Guest Bedroom"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[8.2,3],[12.5,3],[12.5,6.4],[8.2,6.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u4E3B\u4EBA\u623F"]},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[8.2,6.4],[12.5,6.4],[12.5,8],[8.2,8]],floorMaterial:"marble",wallMaterial:"ceramic_tile",aliases:["Master Bathroom"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,6.6],[4.8,6.6],[4.8,8],[0,8]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.55,0],to:[1.5,0],height:2.15,swing:"inward_right"},{id:"open_entry_living",kind:"opening",subtype:"open_passage",from:[.35,2.2],to:[1.75,2.2],height:2.35},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.8,.5],to:[4.8,1.8],height:2.15},{id:"open_living_dining",kind:"opening",subtype:"open_passage",from:[4.8,2.25],to:[4.8,2.95],height:2.35},{id:"open_living_hall",kind:"opening",subtype:"open_passage",from:[4.8,3.1],to:[4.8,4.1],height:2.35},{id:"open_dining_hall",kind:"opening",subtype:"open_passage",from:[5.4,3],to:[7.6,3],height:2.35},{id:"door_study",kind:"door",subtype:"single",from:[8.2,1.9],to:[8.2,2.75],height:2.1,swing:"inward_left"},{id:"door_guest_bath",kind:"door",subtype:"single",from:[11,2],to:[11,2.75],height:2.1,swing:"inward_right"},{id:"door_second_bed",kind:"door",subtype:"single",from:[6,4.2],to:[6.85,4.2],height:2.1,swing:"inward_left"},{id:"door_master_bed",kind:"door",subtype:"single",from:[8.2,3.15],to:[8.2,4.05],height:2.1,swing:"inward_right"},{id:"door_master_bath",kind:"door",subtype:"single",from:[9,6.4],to:[9.8,6.4],height:2.1,swing:"inward_left"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.7,6.6],to:[4.1,6.6],sillHeight:0,height:2.35},{id:"win_kitchen",kind:"window",subtype:"standard",from:[2.7,0],to:[4.1,0],sillHeight:.95,height:1.25},{id:"win_study",kind:"window",subtype:"standard",from:[8.9,0],to:[10.4,0],sillHeight:.85,height:1.45},{id:"win_second_bed",kind:"window",subtype:"standard",from:[5.6,8],to:[7.5,8],sillHeight:.8,height:1.5},{id:"win_master_bay",kind:"window",subtype:"bay",from:[12.5,3.8],to:[12.5,5.7],sillHeight:.5,height:1.75,bayDepth:.52},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,3.4],to:[0,5.6],sillHeight:.15,height:2.3}],furniture:[{id:"entry_cabinet",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.3,1.15],rotation:90,dimensions:{width:1.2,depth:.4,height:2.1}},{id:"kitchen_base",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[3.4,.38],rotation:0,dimensions:{width:2.4,depth:.6,height:.88}},{id:"kitchen_stove",type:"stove",roomId:"kitchen",position:[2.6,1.82],rotation:180,dimensions:{width:.78,depth:.56,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[4.3,1.78],rotation:180,dimensions:{width:.72,depth:.68,height:1.92}},{id:"dining_set_1",type:"dining_set",subtype:"6_seat",roomId:"dining_room",position:[6.5,1.45],rotation:0,dimensions:{width:1.75,depth:1.65,height:.82}},{id:"dining_sideboard",type:"sideboard",roomId:"dining_room",position:[6.5,.3],rotation:0,dimensions:{width:1.5,depth:.42,height:.8}},{id:"study_desk",type:"desk",roomId:"study",position:[9.6,.65],rotation:0,dimensions:{width:1.5,depth:.68,height:.75}},{id:"study_chair",type:"chair",roomId:"study",position:[9.6,1.25],rotation:180},{id:"study_bookshelf",type:"bookshelf",roomId:"study",position:[10.7,1.8],rotation:-90,dimensions:{width:1.4,depth:.34,height:1.95}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[11.75,.35],rotation:0,dimensions:{width:.9,depth:.46,height:.84}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[12.05,1.45],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[11.9,2.42],rotation:180,dimensions:{width:.9,depth:.9,height:2.02}},{id:"living_rug",type:"rug",roomId:"living_room",position:[2.4,4.6],rotation:0,dimensions:{width:2.8,depth:2,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[.95,4.65],rotation:90,dimensions:{width:2.6,depth:.95,height:.82}},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[2.45,4.65],rotation:90,dimensions:{width:1.2,depth:.65,height:.38}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.4,5.1],rotation:-90,dimensions:{width:2.1,depth:.44,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.66,5.1],elevation:.95,rotation:-90,dimensions:{width:1.5,depth:.07,height:.86}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,2.95],rotation:0},{id:"second_bed",type:"single_bed",roomId:"second_bedroom",position:[6.5,6.45],rotation:180,dimensions:{width:1.35,depth:2.05,height:.96}},{id:"second_ns",type:"nightstand",roomId:"second_bedroom",position:[7.55,7.25],rotation:180},{id:"second_wardrobe",type:"wardrobe",roomId:"second_bedroom",position:[5.22,6.1],rotation:90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"master_bed",type:"double_bed",roomId:"master_bedroom",position:[10.5,4.75],rotation:-90,dimensions:{width:1.85,depth:2.15,height:1.02}},{id:"master_ns_1",type:"nightstand",roomId:"master_bedroom",position:[11.35,3.45],rotation:-90},{id:"master_ns_2",type:"nightstand",roomId:"master_bedroom",position:[11.35,6],rotation:-90},{id:"master_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[9.65,3.38],rotation:0,dimensions:{width:2.2,depth:.6,height:2.28}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[8.42,5.1],elevation:2.2,rotation:90},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[10.65,6.72],rotation:0,dimensions:{width:1.3,depth:.48,height:.85}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[8.75,7.55],rotation:180},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[11.4,7.52],rotation:0,dimensions:{width:1.65,depth:.76,height:.58}},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[.45,7.3],rotation:90},{id:"balcony_dryer",type:"dryer",roomId:"balcony",position:[4.35,7.3],rotation:-90}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.4,4.6],elevation:2.25,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u5385\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining_room",position:[6.5,1.45],elevation:2.1,capabilities:["brightness","temp"]},{id:"master.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[10.3,4.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"study.ceiling",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"study",position:[9.6,1.5],elevation:2.65,capabilities:["brightness"]},{id:"second.ceiling",name:"\u6B21\u5367\u706F",kind:"light",subtype:"ceiling",roomId:"second_bedroom",position:[6.5,6.1],elevation:2.65,capabilities:["brightness"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[3.4,1.1],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_100m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 100.0 m\xB2 3-bedroom 2-living-area benchmark residence."],revision:1}};var tm={schemaVersion:"1.0",id:"apt_160m2",name:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u5E73\u5C42 \xB7 Irregular Luxury Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:34,elevation:46,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:3,interiorWallHeight:2.6,rooms:[{id:"entryway",name:"\u5165\u6237\u7384\u5173",type:"entryway",polygon:[[0,0],[3,0],[3,2.4],[0,2.4]],floorMaterial:"stone",wallMaterial:"warm_white"},{id:"open_kitchen",name:"\u5F00\u653E\u5F0F\u53A8\u623F",type:"open_kitchen",polygon:[[3,0],[7.4,0],[7.4,3.2],[3,3.2]],floorMaterial:"terrazzo",wallMaterial:"warm_white",openSides:[2]},{id:"laundry",name:"\u5BB6\u653F\u95F4",type:"laundry",polygon:[[7.4,0],[9.8,0],[9.8,3.2],[7.4,3.2]],floorMaterial:"tile",wallMaterial:"warm_white"},{id:"kids_room",name:"\u513F\u7AE5\u623F",type:"kids_room",polygon:[[9.8,0],[13.6,0],[13.6,4.2],[9.8,4.2]],floorMaterial:"pale_ash",wallMaterial:"warm_white"},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[13.6,0],[16,0],[16,4.2],[13.6,4.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile"},{id:"living_room",name:"L\u578B\u5BA2\u9910\u5385",type:"living_room",polygon:[[0,2.4],[3,2.4],[3,3.2],[9.8,3.2],[9.8,6.2],[7.4,6.2],[7.4,8.2],[0,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u5927\u5BA2\u5385"]},{id:"sunroom_study",name:"\u659C\u89D2\u9633\u5149\u4E66\u623F",type:"study",polygon:[[0,8.2],[3.8,8.2],[3.8,10.8],[1.4,10.8],[0,9.4]],floorMaterial:"oak",wallMaterial:"warm_white",notes:"Features a 45-degree non-orthogonal south-west chamfer window wall."},{id:"balcony",name:"\u89C2\u666F\u5927\u9633\u53F0",type:"balcony",polygon:[[3.8,8.2],[11.2,8.2],[11.2,10.2],[3.8,10.2]],floorMaterial:"decking",wallMaterial:"warm_white"},{id:"guest_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[7.4,6.2],[11.2,6.2],[11.2,8.2],[7.4,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white"},{id:"master_bedroom",name:"\u4E3B\u5367\u5957\u95F4",type:"master_bedroom",polygon:[[9.8,4.2],[16,4.2],[16,7.6],[11.2,7.6],[11.2,6.2],[9.8,6.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"cloakroom",name:"\u8863\u5E3D\u95F4",type:"cloakroom",polygon:[[11.2,7.6],[13.4,7.6],[13.4,10.2],[11.2,10.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[13.4,7.6],[16,7.6],[16,10.2],[13.4,10.2]],floorMaterial:"marble",wallMaterial:"ceramic_tile"}],walls:[{id:"wall_entry_screen",start:[2.2,2.4],end:[2.2,4.1],thickness:.12,height:2.4,kind:"partition",material:"oak_slat",notes:"Freestanding oak slat privacy partition between entryway and living zone."}],openings:[{id:"door_entry",kind:"door",subtype:"double",from:[.8,0],to:[2.2,0],height:2.25},{id:"open_entry",kind:"opening",subtype:"open_passage",from:[.4,2.4],to:[2,2.4],height:2.5},{id:"door_laundry",kind:"door",subtype:"sliding",from:[8.1,3.2],to:[9.1,3.2],height:2.15},{id:"door_kids",kind:"door",subtype:"single",from:[9.8,3.28],to:[9.8,4.12],height:2.15,swing:"inward_left"},{id:"door_gbath",kind:"door",subtype:"single",from:[13.6,2.9],to:[13.6,3.7],height:2.15,swing:"inward_right"},{id:"door_sunroom",kind:"door",subtype:"french",from:[1.1,8.2],to:[2.7,8.2],height:2.35},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[4.1,8.2],to:[7.1,8.2],sillHeight:0,height:2.5},{id:"door_guest_bed",kind:"door",subtype:"single",from:[8.2,6.2],to:[9.05,6.2],height:2.15,swing:"inward_left"},{id:"door_master",kind:"door",subtype:"single",from:[9.8,4.55],to:[9.8,5.45],height:2.2,swing:"inward_right"},{id:"open_cloak",kind:"opening",subtype:"open_passage",from:[11.8,7.6],to:[12.9,7.6],height:2.4},{id:"door_mbath",kind:"door",subtype:"sliding",from:[14.1,7.6],to:[15.1,7.6],height:2.2},{id:"win_kitchen",kind:"window",subtype:"standard",from:[4.2,0],to:[6.4,0],sillHeight:.95,height:1.35},{id:"win_kids",kind:"window",subtype:"bay",from:[10.8,0],to:[12.7,0],sillHeight:.5,height:1.8,bayDepth:.55},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,4],to:[0,7.2],sillHeight:.12,height:2.55},{id:"win_sunroom_angled",kind:"window",subtype:"floor_to_ceiling",from:[.2,9.6],to:[1.2,10.6],sillHeight:.2,height:2.4},{id:"win_master_east",kind:"window",subtype:"floor_to_ceiling",from:[16,4.6],to:[16,7],sillHeight:.15,height:2.5}],furniture:[{id:"entry_shoe",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.32,1.2],rotation:90,dimensions:{width:1.6,depth:.42,height:2.2}},{id:"k_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"open_kitchen",position:[5.2,.36],rotation:0,dimensions:{width:3.6,depth:.62,height:.88}},{id:"k_island",type:"kitchen_cabinet",subtype:"island",roomId:"open_kitchen",position:[5.2,2.25],rotation:0,dimensions:{width:2.4,depth:.85,height:.9}},{id:"k_fridge",type:"fridge",subtype:"double_door",roomId:"open_kitchen",position:[3.45,.45],rotation:0,dimensions:{width:.88,depth:.72,height:1.95}},{id:"k_dishwasher",type:"dishwasher",roomId:"open_kitchen",position:[6.95,1.4],rotation:-90},{id:"laundry_washer",type:"washing_machine",roomId:"laundry",position:[8.1,.42],rotation:0},{id:"laundry_dryer",type:"dryer",roomId:"laundry",position:[8.85,.42],rotation:0},{id:"laundry_vac",type:"robot_vacuum",roomId:"laundry",position:[9.45,2.75],rotation:-90},{id:"dining_table_main",type:"dining_set",subtype:"6_seat",roomId:"living_room",position:[7.2,4.6],rotation:0,dimensions:{width:2,depth:1.75,height:.82}},{id:"living_rug",type:"rug",roomId:"living_room",position:[3.5,5.75],rotation:0,dimensions:{width:3.4,depth:2.4,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[1.4,5.75],rotation:90,dimensions:{width:3,depth:1,height:.84}},{id:"living_armchair",type:"armchair",roomId:"living_room",position:[3.6,3.95],rotation:0},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[3.4,5.8],rotation:90,dimensions:{width:1.35,depth:.75,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[6.95,6.2],rotation:-90,dimensions:{width:2.4,depth:.45,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[7.24,6.2],elevation:1,rotation:-90,dimensions:{width:1.65,depth:.07,height:.94}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.7,3.85],rotation:0},{id:"sun_desk",type:"desk",roomId:"sunroom_study",position:[2.2,9.55],rotation:-45,dimensions:{width:1.5,depth:.7,height:.75}},{id:"sun_chair",type:"chair",roomId:"sunroom_study",position:[2.75,9.05],rotation:135},{id:"sun_shelf",type:"bookshelf",roomId:"sunroom_study",position:[3.48,9.45],rotation:-90,dimensions:{width:1.6,depth:.34,height:2}},{id:"kids_bed",type:"single_bed",roomId:"kids_room",position:[11.6,1.5],rotation:0,dimensions:{width:1.25,depth:2,height:.95}},{id:"kids_desk",type:"desk",roomId:"kids_room",position:[12.95,2.55],rotation:-90,dimensions:{width:1.2,depth:.6,height:.74}},{id:"kids_wardrobe",type:"wardrobe",roomId:"kids_room",position:[10.18,1.35],rotation:90,dimensions:{width:1.5,depth:.56,height:2.2}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[14.8,.36],rotation:0,dimensions:{width:1.1,depth:.48,height:.85}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[15.5,1.65],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[15.35,3.1],rotation:180,dimensions:{width:1,depth:1,height:2.05}},{id:"guest_bed",type:"single_bed",roomId:"guest_bedroom",position:[9.6,7.2],rotation:-90,dimensions:{width:1.35,depth:2,height:.96}},{id:"master_bed",type:"double_bed",subtype:"king",roomId:"master_bedroom",position:[13.5,5.55],rotation:0,dimensions:{width:2,depth:2.18,height:1.05}},{id:"master_ns_l",type:"nightstand",roomId:"master_bedroom",position:[12.15,4.72],rotation:0},{id:"master_ns_r",type:"nightstand",roomId:"master_bedroom",position:[14.85,4.72],rotation:0},{id:"master_dresser",type:"dresser",roomId:"master_bedroom",position:[10.45,5.1],rotation:90,dimensions:{width:1.3,depth:.45,height:.82}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[13.5,4.38],elevation:2.35,rotation:0},{id:"cloak_w1",type:"wardrobe",roomId:"cloakroom",position:[11.55,8.95],rotation:90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"cloak_w2",type:"wardrobe",roomId:"cloakroom",position:[13.05,8.95],rotation:-90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[13.78,8.95],rotation:90,dimensions:{width:1.5,depth:.5,height:.85}},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[15.35,8.95],rotation:-90,dimensions:{width:1.7,depth:.8,height:.58}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[14.7,9.78],rotation:180}],deviceAnchors:[{id:"living.main",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[3.5,5.75],elevation:2.35,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[7.2,4.6],elevation:2.2,capabilities:["brightness","temp"]},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"open_kitchen",position:[5.2,1.6],elevation:2.85,capabilities:["brightness"]},{id:"master.ceiling",name:"\u4E3B\u5367\u4E3B\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[13.5,5.6],elevation:2.85,capabilities:["brightness","temp"]},{id:"sunroom.pendant",name:"\u4E66\u623F\u540A\u706F",kind:"light",subtype:"pendant",roomId:"sunroom_study",position:[2.1,9.4],elevation:2.35,capabilities:["brightness","temp"]},{id:"kids.ceiling",name:"\u513F\u7AE5\u623F\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"kids_room",position:[11.7,1.9],elevation:2.85,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_160m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.97,uncertainItems:[{objectId:"wall_entry_screen",path:"$.floors[0].walls[0]",message:"\u7384\u5173\u9694\u65AD\u9AD8\u5EA6\u6309 2.4m \u4F30\u7B97\uFF0C\u53EF\u6309\u5B9E\u9645\u5B9A\u5236\u9AD8\u5EA6\u5FAE\u8C03\u3002",confidence:.85}],assumptions:["Fictional ~160 m\xB2 irregular multi-room residence with L-shaped living room, open kitchen, freestanding partition, and 45-degree chamfered sunroom."],revision:1}};var nm={apt_50m2:{label:"\u793A\u4F8B\uFF1A50\u33A1 \u4E00\u5BA4\u4E00\u5385",plan:em},apt_100m2:{label:"\u793A\u4F8B\uFF1A100\u33A1 \u4E09\u5BA4\u4E24\u5385",plan:mo},apt_160m2:{label:"\u793A\u4F8B\uFF1A160\u33A1 \u4E0D\u89C4\u5219\u5927\u6237\u578B",plan:tm}},BS=`\u8BF7\u6839\u636E\u6211\u4E0A\u4F20\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\uFF0C\u4F7F\u7528 Home Assistant \u4E2D\u7684 House Control \u5DE5\u5177\uFF08house_control__*\uFF09\u5E2E\u6211\u5EFA\u7ACB 3D \u6237\u578B\u8349\u7A3F\uFF1A

1. \u5148\u8C03\u7528 house_control__get_guide \u83B7\u53D6\u5750\u6807\u89C4\u8303\u3001\u5BB6\u5177\u76EE\u5F55\u4EE5\u53CA\u6211 Home Assistant \u4E2D\u771F\u5B9E\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u5217\u8868\u3002
2. \u8BC6\u522B\u6237\u578B\u65B9\u5411\u4E0E\u6BD4\u4F8B\u5C3A\uFF08\u82E5\u65E0\u5C3A\u5BF8\u6807\u6CE8\uFF0C\u8BF7\u4FDD\u6301\u6B63\u786E\u6BD4\u4F8B\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\uFF0C\u4E0D\u8981\u628A\u4F30\u7B97\u5C3A\u5BF8\u6807\u4E3A\u5B9E\u6D4B\u503C\uFF09\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u591A\u8FB9\u5F62\uFF08\u76F8\u90BB\u623F\u95F4\u5171\u4EAB\u7CBE\u786E\u8FB9\u754C\u5750\u6807\uFF09\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\uFF08\u666E\u901A\u95E8/\u63A8\u62C9\u95E8/\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8/\u666E\u901A\u7A97/\u843D\u5730\u7A97/\u98D8\u7A97\uFF09\u548C\u4E3B\u8981\u7B80\u7EA6\u5BB6\u5177\uFF08\u4E0D\u8981\u6DFB\u52A0\u4E0D\u5B58\u5728\u7684\u623F\u95F4\u6216\u6742\u7269\uFF09\u3002
4. \u8C03\u7528 house_control__validate_plan\uFF08\u5FC5\u8981\u65F6\u8C03\u7528 house_control__repair_plan\uFF09\u4FEE\u590D\u6240\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5411\u6211\u6C47\u62A5\u623F\u95F4\u9762\u79EF\u4E0E\u5F85\u786E\u8BA4\u9879\uFF1B\u6211\u4F1A\u5728 Home Assistant \u5DE6\u4FA7\u8FB9\u680F\u7684 House Control \u4E2D\u5B9E\u65F6\u67E5\u770B 3D \u6548\u679C\uFF0C\u5F85\u6211\u786E\u8BA4\u540E\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u6B63\u5F0F\u53D1\u5E03\u3002`,kS=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control panel and confirm before you call house_control__publish_plan(confirm=true).`,zS=`
:host {
  display: block;
  height: 100vh;
  height: var(--hc-height, 100dvh);
  min-height: 0;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.rail-probe { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; width: var(--rail-right); height: var(--rail-left); }
.panel-root {
  container: panel / size;
  --rail-left: env(safe-area-inset-left, 0px);
  --rail-right: env(safe-area-inset-right, 0px);
  /* Apply only the part of a system rail that still overlaps HA. */
  padding-left: max(0px, calc(var(--rail-left) - var(--hc-left, 0px)));
  padding-right: max(0px, calc(var(--rail-right) - var(--hc-right, 0px)));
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
}
.app.mode-control {
  grid-template-columns: minmax(0, 1fr);
}
.app.mode-control .sidebar {
  display: none;
}
.app.mode-edit {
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
.tab-intro {
  font-size: 12px;
  line-height: 1.45;
  color: var(--muted);
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.draft-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(168, 111, 60, 0.14);
  border: 1px solid rgba(168, 111, 60, 0.34);
  border-radius: 99px;
  padding: 4px 10px;
  cursor: pointer;
  white-space: nowrap;
}
.draft-pill:hover {
  background: rgba(168, 111, 60, 0.22);
}
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 86px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
.bottom-dock {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.light-dock {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  overflow-x: auto;
  padding: 6px 8px;
  border-radius: 16px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
  pointer-events: auto;
  scrollbar-width: none;
}
.light-dock::-webkit-scrollbar { display: none; }
.light-summary {
  font-size: 11.5px;
  color: var(--muted);
  padding: 0 6px;
  white-space: nowrap;
  flex-shrink: 0;
}
.light-pill {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 132px;
  max-width: 180px;
  padding: 7px 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  transition: border-color 140ms, background 140ms;
  flex-shrink: 0;
}
.light-pill.on {
  border-color: rgba(168, 111, 60, 0.48);
  background: color-mix(in srgb, var(--accent) 13%, var(--surface));
}
.light-pill.unavailable { opacity: 0.52; }
.light-pill-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  color: inherit;
}
.light-pill-btn:disabled { cursor: default; }
.light-pill-icon {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(127, 127, 127, 0.12);
  color: var(--muted);
  flex-shrink: 0;
}
.light-pill.on .light-pill-icon {
  background: var(--accent);
  color: var(--accent-text);
}
.light-pill-icon svg { width: 15px; height: 15px; display: block; }
.light-pill-meta { min-width: 0; flex: 1; display: flex; flex-direction: column; }
.light-pill-meta b {
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.light-pill-meta small {
  font-size: 11px;
  color: var(--muted);
}
.light-pill.on .light-pill-meta small { color: var(--accent); font-weight: 560; }
.light-pill input[type="range"] {
  width: 100%;
  height: 4px;
  accent-color: var(--accent);
  cursor: ew-resize;
}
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
  .app.mode-control { grid-template-columns: 1fr; grid-template-rows: 1fr; }
  .app.mode-edit { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .radio-cards { grid-template-columns: 1fr; }
  .bottom-dock { bottom: 8px; left: 8px; right: 8px; }
}
/* The HA content column can be much narrower than the browser window. */
.viewport { min-height: 0; container: scene / size; }
#lightsToggle { display: none; }
@container panel (max-width: 900px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr); grid-template-rows: 55% 45%; }
  .app.mode-control { grid-template-rows: minmax(0, 1fr); }
  .sidebar { min-height: 0; }
}
@container panel (max-height: 440px) and (min-width: 600px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr) 290px; grid-template-rows: 100%; }
}
@container scene (max-width: 1200px) or (max-height: 620px) {
  .topbar, .bottom-dock {
    position: static;
    flex: none;
    min-width: 0;
    padding: 5px 6px;
  }
  .topbar {
    padding-top: max(5px, env(safe-area-inset-top));
    flex-wrap: nowrap;
    overflow-x: auto;
    pointer-events: auto;
    scrollbar-width: none;
    gap: 5px;
  }
  .topbar::-webkit-scrollbar { display: none; }
  .topbar .pill-group { flex: none; white-space: nowrap; padding: 2px; }
  .topbar .brand { display: none; }
  .topbar select.ctrl { width: clamp(108px, 34cqw, 176px); min-width: 0; }
  .menu-btn { display: inline-flex; }
  .topbar button, .room-chips button {
    display: inline-flex; align-items: center; justify-content: center;
    height: 36px; line-height: 1.2; padding: 0 9px; flex: none; margin: 0;
  }
  .topbar select.ctrl { height: 36px; margin: 0; padding-block: 0; }
  .topbar svg { flex: none; pointer-events: none; }
  .light-dock, .room-chips { width: 100%; }
  .room-chips > button { flex-grow: 1; }
  .light-dock { align-items: stretch; }
  .light-pill { flex: 1 0 132px; max-width: none; }
  .light-summary { align-self: center; }
  .light-pill-btn { min-height: 36px; }
  .light-dock:not(:has(input)) .light-pill-btn { flex: 1; }
  canvas#stage { min-height: 0; height: 0; flex: 1 1 0; }
  .bottom-dock { gap: 5px; padding-bottom: max(5px, env(safe-area-inset-bottom)); }
  .bottom-dock > div { min-width: 0; }
  .room-chips { padding: 2px; }
}
@container scene (max-height: 460px) {
  .bottom-dock { flex-direction: row; }
  .bottom-dock:has(.light-dock:not([hidden])) #lightsToggle {
    display: inline-flex; align-items: center; justify-content: center; pointer-events: auto; flex: none; height: 36px;
  }
  .bottom-dock:not(.show-lights) .light-dock,
  .bottom-dock.show-lights:has(.light-dock:not([hidden])) .room-chips { display: none; }
  .light-summary { display: none; }
  .light-dock, .light-pill { padding: 3px; }
  .topbar { padding-bottom: 2px; }
  .bottom-dock { padding-top: 2px; }
}

.panel-root.host-inset { padding-inline: 0; }
#railMode { display: none; }
@container scene (max-width: 1200px) {
  .has-rail #railMode { display: inline-flex; }
}
#moreTools, .short-label { display: none; }
@container scene (max-width: 1050px) {
  .topbar { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; overflow: visible; gap: 4px; }
  .topbar .pill-group { min-width: 0; gap: 2px; }
  .topbar button { padding-inline: 7px; min-width: 34px; }
  .topbar select.ctrl { flex: 1; width: 0; padding-inline: 4px; max-width: none; }
  .topbar .long-label { display: none; }
  .topbar .short-label { display: inline; }
  #moreTools { display: inline-flex; background: var(--panel); font-size: 15px; height: 42px; width: 42px; border: 1px solid var(--border); border-radius: 14px; }
  #extraTools {
    display: none; position: absolute; top: 100%; right: 6px;
    padding: 6px; width: min(290px, 96%); flex-wrap: wrap;
    max-height: 65cqh; overflow-y: auto;
  }
  #moreTools[aria-expanded="true"] + #extraTools { display: flex; }
  .topbar { position: relative; inset: auto; z-index: 11; }
}
@container scene (max-width: 700px) {
  .light-pill { min-width: 0; flex: 0 0 max(96px, calc((100% - 82px) / 2)); }
  .light-summary { width: 66px; text-align: center; padding: 0; }
  .light-dock .light-pill:last-child:nth-child(2) { flex-grow: 1; }
}
@container scene (max-width: 350px) {
  .topbar button { padding-inline: 4px; min-width: 30px; }
  #moreTools { width: 34px; }
  .topbar, .bottom-dock { padding-inline: 3px; }
  .topbar { gap: 2px; }
  .light-summary { width: 54px; font-size: 10px; }
  .light-pill { padding-inline: 5px; flex-basis: calc((100% - 70px) / 2); }
  .light-pill-btn { gap: 4px; }
}

`;function gt(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function im(n,e){let t=new Blob([e],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}var Qh=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._areaBindings={},this._suggestions=null,this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lightLastStates=new Map,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(e){let t=!this._hass;this._hass=e,t&&this.isConnected?this._boot():this._initialized&&this._syncLights()}get narrow(){return this._narrow}set narrow(e){this._narrow=e,this._viewportWatch?.settle()}set route(e){this._route=e,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubEvent&&(this._unsubEvent(),this._unsubEvent=null),this._saveTimer&&clearTimeout(this._saveTimer),this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(e,t){return this._zh()?e:t}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let e=new URLSearchParams(window.location.search||"");return{planId:e.get("plan_id")||null,mode:e.get("mode")==="edit"?"edit":e.get("mode")==="control"?"control":null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){let{planId:e,mode:t}=this._readUrlIntent();e&&e!==this._activePlanId&&this._plans.some(i=>i.id===e)&&await this._loadHAPlan(e),t==="edit"&&this._isAdmin()?this._setMode("edit"):t==="control"&&this._setMode("control")}_toast(e){let t=this.shadowRoot.getElementById("toast");t&&(t.textContent=e,t.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{t.hidden=!0},2600))}async _boot(){this._initialized=!0;let e=this._readUrlIntent();this._mode=e.mode==="edit"&&this._isAdmin()?"edit":"control";let t=this.shadowRoot;t.innerHTML=`<style>${ud}
${zS}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">House Control <small id="brandMode"></small></div>
              <select class="ctrl" id="planSelect" aria-label="Plan"></select>
              <button class="draft-pill" id="draftIndicator" type="button" hidden><span class="long-label">${this._tr("\u6709\u672A\u53D1\u5E03\u8349\u7A3F","Unpublished Draft")}</span><span class="short-label">${this._tr("\u8349\u7A3F","Draft")}</span></button>
              <button class="btn" id="newPlanBtn" type="button" hidden>+ ${this._tr("\u65B0\u5EFA","New")}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button"><span class="long-label">${this._tr("3D \u659C\u4FEF\u89C6","3D")}</span><span class="short-label">3D</span></button>
              <button class="btn" id="viewTopBtn" type="button"><span class="long-label">${this._tr("\u4FEF\u89C6\u56FE","Top")}</span><span class="short-label">${this._tr("\u4FEF\u89C6","Top")}</span></button>
              <button class="btn" id="resetCamBtn" type="button">${this._tr("\u91CD\u7F6E","Reset")}</button>
            </div>
            <button class="btn" id="moreTools" type="button" aria-controls="extraTools" aria-expanded="false" aria-label="${this._tr("\u66F4\u591A\u5DE5\u5177","More tools")}"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>
            <div class="pill-group" id="extraTools">
              <button class="btn active" data-theme-btn="natural" type="button">${this._tr("\u81EA\u7136","Natural")}</button>
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr("\u7EAF\u767D","White")}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr("\u591C\u95F4","Night")}</button>
              <button class="btn" id="railMode" type="button"></button>
              <button class="btn" id="lowQBtn" type="button" hidden>${this._tr("\u7701\u7535","Low-Q")}</button>
              <button class="btn" id="copyPromptBtn" type="button" hidden>${this._tr("\u590D\u5236 AI \u63D0\u793A\u8BCD","Copy AI Prompt")}</button>
              <button class="btn primary" id="enterEditBtn" type="button">${this._tr("\u270E \u7F16\u8F91\u6237\u578B","\u270E Edit")}</button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden>${this._tr("\u2713 \u5B8C\u6210\u5E76\u53D1\u5E03","\u2713 Publish")}</button>
              <button class="btn" id="exitEditBtn" type="button" hidden>${this._tr("\u5B8C\u6210\u7F16\u8F91","Done")}</button>
              <span class="live-pill" id="livePill" hidden><span class="live-dot"></span>${this._tr("\u5B9E\u65F6\u540C\u6B65","Live")}</span>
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

          <div class="bottom-dock">
            <button class="btn" id="lightsToggle" type="button" aria-controls="lightDock" aria-expanded="false">${this._tr("\u706F\u5149","Lights")}</button>
            <div class="light-dock" id="lightDock" hidden></div>
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button">${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</button>
            <button class="btn" data-tab="bindings" type="button">${this._tr("\u8BBE\u5907\u7ED1\u5B9A","Bindings")}</button>
            <button class="btn" data-tab="revisions" type="button">${this._tr("\u7248\u672C","History")}</button>
            <button class="btn" data-tab="tools" type="button">${this._tr("\u5BF9\u7167\u6237\u578B\u56FE","Floor Plan")}</button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`,this._controller=new Gl(structuredClone(mo),{onChange:({reason:l,plan:h,selected:d})=>{this._scene&&(l==="mutate"||l==="undo"||l==="redo"||l==="load")&&(this._scene.setPlan(h,{keepCamera:l!=="load"}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?d:null),(l==="mutate"||l==="undo"||l==="redo")&&this._scheduleAutoSaveDraft(),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let i=t.getElementById("stage");try{this._scene=kp(i,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:l=>{if(this._mode==="control"){l?.kind==="room"?this._focusRoom(l.id):l||this._focusRoom(null);return}l?.kind==="room"||l?.kind==="furniture"?this._controller.select({kind:l.kind,id:l.id}):this._controller.select(null)},onLightToggle:l=>{this._toggleLight(l)},onMoveFurniture:({id:l,position:h})=>{this._mode==="edit"&&this._controller.moveFurniture(l,h)}})}catch(l){console.warn("House Control Studio WebGL unavailable:",l),t.getElementById("webglFallback").hidden=!1}let r=t.getElementById("panelRoot"),s=t.getElementById("railMode"),o="house-control:host-inset",a=l=>{r.classList.toggle("host-inset",l),s.setAttribute("aria-pressed",String(l)),s.textContent=l?this._tr("\u4FA7\u680F\uFF1A\u7531\u7CFB\u7EDF\u9884\u7559","Rail: system"):this._tr("\u4FA7\u680F\uFF1A\u81EA\u52A8","Rail: auto")},c=!1;try{c=localStorage.getItem(o)==="true"}catch{}a(c),s.onclick=()=>{c=!c,a(c);try{localStorage.setItem(o,String(c))}catch{}},this._viewportWatch=dd(this,r,()=>this._scene?.resize()),this._wireTopbar(),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),await this._refreshPlanList(!0,e.planId),await this._subscribeEvents()}_setMode(e){let t=e==="edit"&&this._isAdmin()?"edit":"control";if(this._mode===t&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${t}`)){this._updateTopbarState();return}this._mode=t;let i=this.shadowRoot.getElementById("appShell");i&&(i.classList.toggle("mode-control",t==="control"),i.classList.toggle("mode-edit",t==="edit")),this._scene?.setEditable(t==="edit"),t==="control"?(this._controller?.select(null),this._scene?.setSelected(null)):this._renderSidebar(),this._updateTopbarState(),this._renderLightDock(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let e=this.shadowRoot;if(!e)return;let t=this._mode==="edit",i=this._isAdmin(),r=!!(this._activePlanId&&this._hasDraft),s=e.getElementById("brandMode");s&&(s.textContent=t?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let o=e.getElementById("draftIndicator");o&&(o.hidden=t||!r||!i);let a=e.getElementById("newPlanBtn");a&&(a.hidden=!t);let c=e.getElementById("lowQBtn");c&&(c.hidden=!t);let l=e.getElementById("copyPromptBtn");l&&(l.hidden=!t);let h=e.getElementById("livePill");h&&(h.hidden=!t);let d=e.getElementById("enterEditBtn");d&&(d.hidden=t||!i);let u=e.getElementById("donePublishBtn");u&&(u.hidden=!(t&&r));let f=e.getElementById("exitEditBtn");f&&(f.hidden=!t,f.textContent=r?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),f.classList.toggle("primary",!r))}_wireTopbar(){let e=this.shadowRoot,t=e.getElementById("moreTools"),i=()=>t.setAttribute("aria-expanded","false");t.onclick=()=>t.setAttribute("aria-expanded",String(t.getAttribute("aria-expanded")!=="true")),e.getElementById("appShell").addEventListener("click",s=>{t.contains(s.target)||i()}),t.closest(".topbar").onkeydown=s=>{s.key==="Escape"&&(i(),t.focus())};let r=e.getElementById("lightsToggle");r.onclick=()=>{let s=r.parentElement.classList.toggle("show-lights");r.setAttribute("aria-expanded",String(s)),r.textContent=s?this._tr("\u623F\u95F4","Rooms"):this._tr("\u706F\u5149","Lights")},e.getElementById("extraTools").prepend(e.getElementById("newPlanBtn")),e.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},e.getElementById("planSelect").onchange=async s=>{let o=s.target.value;if(o.startsWith("template:")){let a=o.slice(9),c=nm[a];c&&(this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._areaBindings={},this._focusedRoomId=null,this._controller.setPlan(structuredClone(c.plan)));return}await this._loadHAPlan(o)},e.getElementById("draftIndicator").onclick=()=>this._setMode("edit"),e.getElementById("enterEditBtn").onclick=()=>this._setMode("edit"),e.getElementById("exitEditBtn").onclick=()=>this._setMode("control"),e.getElementById("donePublishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!0}),e.getElementById("newPlanBtn").onclick=()=>this._openNewPlanModal(),e.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),e.getElementById("viewTopBtn").onclick=()=>this._setView("top"),e.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._renderLightDock(),this._renderRoomChips()},e.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),e.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},e.querySelectorAll("[data-theme-btn]").forEach(s=>{s.onclick=()=>this._setTheme(s.dataset.themeBtn)}),e.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),e.querySelectorAll("[data-tab]").forEach(s=>{s.onclick=()=>{this._tab=s.dataset.tab,e.querySelectorAll("[data-tab]").forEach(o=>o.classList.toggle("active",o.dataset.tab===this._tab)),this._renderSidebar()}})}_focusRoom(e){this._focusedRoomId=e||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._renderLightDock()}_rebuildLightState(){this._controller?.plan&&(this._lightPlan=Xp({plan:this._controller.plan,bindings:this._bindings||{}}),this._lightStore=Yp(this._lightPlan),this._lightLastStates.clear(),this._syncLights(!0))}_syncLights(e=!1){if(!this._lightPlan||!this._lightStore)return;let{links:t,demo:i,model:r}=this._lightPlan,s=!!(this._hass&&this._hass.connected!==!1&&this._hass.connection?.connected!==!1),o=e;for(let a of r.lights){if(i){let l=this._lightStore.state.lights[a.id];l&&e&&this._scene?.setLightState(a.id,l);continue}if(!t.has(a.id))continue;let c=s?this._hass?.states?.[t.get(a.id)]:void 0;if(e||this._lightLastStates.get(a.id)!==c){this._lightLastStates.set(a.id,c);let l=Vl(c);this._lightStore.update(a.id,l),this._scene?.setLightState(a.id,this._lightStore.state.lights[a.id]),o=!0}}o&&this._renderLightDock()}async _toggleLight(e,t){if(!(!this._lightPlan||!this._lightStore)){if(this._lightPlan.demo||!this._lightPlan.links.has(e)){let i=this._lightStore.state.lights[e];if(!i)return;this._lightStore.update(e,t===void 0?{on:!i.on}:{brightness:t/100}),this._scene?.setLightState(e,this._lightStore.state.lights[e]),this._renderLightDock();return}try{await qp(this._hass,this._lightPlan.links,e,t)}catch(i){this._toast(i?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}}}_renderLightDock(){let e=this.shadowRoot.getElementById("lightDock");if(!e)return;if(this._mode!=="control"||!this._lightPlan||!this._lightStore){e.hidden=!0;return}let{model:t,links:i,demo:r}=this._lightPlan,s=this._scene?.floorId||t.levels[0]?.id,o=Zp(this._lightPlan,s,this._focusedRoomId);if(!o.length){e.hidden=!0;return}e.hidden=!1,e.replaceChildren();let a=o.filter(l=>this._lightStore.state.lights[l.id]?.on).length,c=document.createElement("span");c.className="light-summary",c.textContent=a>0?this._tr(`${a} \u76CF\u706F\u4EAE\u7740`,`${a} on`):this._tr("\u672A\u5F00\u706F","All off"),e.append(c);for(let l of o){let h=this._lightStore.state.lights[l.id];if(!h)continue;let d=h.dimmable&&(r||i.get(l.id)?.startsWith("light.")),u=Math.max(1,Math.round((h.brightness??1)*100)),f=document.createElement("div");f.className=`light-pill${h.on?" on":""}${h.available?"":" unavailable"}`;let m=h.available?h.on?d?`${u}%`:this._tr("\u5DF2\u6253\u5F00","On"):this._tr("\u5DF2\u5173\u95ED","Off"):this._tr("\u4E0D\u53EF\u7528","Unavailable"),y=document.createElement("button");if(y.type="button",y.className="light-pill-btn",y.disabled=!h.available,y.innerHTML=`<span class="light-pill-icon">${Jp(l.type||"bulb")}</span>
        <span class="light-pill-meta"><b>${gt(l.name||l.id)}</b><small>${gt(m)}</small></span>`,y.onclick=()=>this._toggleLight(l.id),f.append(y),d&&h.on&&h.available){let p=document.createElement("input");p.type="range",p.min="1",p.max="100",p.value=String(u),p.setAttribute("aria-label",`${l.name||l.id} ${this._tr("\u4EAE\u5EA6","brightness")}`);let g=y.querySelector("small");p.oninput=()=>{g&&(g.textContent=`${p.value}%`)},p.onchange=()=>this._toggleLight(l.id,p.valueAsNumber),f.append(p)}e.append(f)}}_closeModal(){let e=this.shadowRoot.getElementById("modalBackdrop");e&&(e.hidden=!0,e.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(e){let t=this.shadowRoot.getElementById("modalBackdrop");if(!t)return null;t.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${e}</div>`,t.hidden=!1,t.onclick=r=>{r.target===t&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=r=>{r.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler);let i=t.querySelector("[data-modal-close]");return i&&(i.onclick=()=>this._closeModal()),t}async _copyText(e,t=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let i=t||document.createElement("textarea");t||(i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(i)),i.focus(),i.select(),i.setSelectionRange(0,i.value.length);let r=document.execCommand("copy");return t||i.remove(),!!r}catch{return!1}}_buildAiPrompt(){let e=this._zh()?BS:kS;if(!this._activePlanId)return e;let t=this._zh()?`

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
          <li>${this._tr("\u4FDD\u6301\u5F53\u524D\u9875\u9762\u6253\u5F00\u5373\u53EF\u5B9E\u65F6\u770B\u5230 3D \u6210\u578B\uFF1B\u6838\u5BF9\u65E0\u8BEF\u540E\u70B9\u51FB\u300C\u5B8C\u6210\u5E76\u53D1\u5E03\u300D\uFF0C\u518D\u5230\u300C\u8BBE\u5907\u7ED1\u5B9A\u300D\u4E00\u952E\u7ED1\u706F\u3002","Keep this view open for live 3D sync; then click Publish and bind lights under Bindings.")}</li>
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
    `);if(!e)return;let t=e.querySelector("#newPlanName"),i=e.querySelector("#newPlanId"),r=e.querySelector("#confirmNewPlanBtn");i.focus(),i.select(),r.onclick=async()=>{let s=i.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),o=t.value.trim()||s;if(!s){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}let a=e.querySelector('input[name="planSeed"]:checked')?.value||"blank";r.disabled=!0;try{a==="sample"?await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:s,plan:{...structuredClone(mo),id:s,name:o}}):await this._hass.callWS({type:"house_control/plans/create",plan_id:s,name:o,theme:this._theme}),this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${s}`,`Created draft ${s}`)),await this._refreshPlanList(!1),await this._loadHAPlan(s),this._setMode("edit")}catch(c){r.disabled=!1,this._toast(c.message||"Create failed")}}}_openConfirmModal({title:e,message:t,confirmLabel:i,danger:r=!1,onConfirm:s}){let o=this._openModal(`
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
    `);o&&(o.querySelector("#modalConfirmOk").onclick=async()=>{this._closeModal(),await s()})}_confirmPublish({exitAfterPublish:e=!1}={}){!this._activePlanId||!this._hasDraft||this._openConfirmModal({title:this._tr("\u786E\u8BA4\u53D1\u5E03\u6B63\u5F0F\u6237\u578B","Publish Floor Plan"),message:this._tr(`\u786E\u8BA4\u5C06\u8349\u7A3F\u300C${this._activePlanId}\u300D\u53D1\u5E03\u4E3A\u6B63\u5F0F\u6237\u578B\uFF1F\u53D1\u5E03\u540E\u6240\u6709\u5F15\u7528\u8BE5\u6237\u578B\u7684\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65\u66F4\u65B0\u3002`,`Publish draft "${this._activePlanId}" live? All dashboard cards using this plan will auto-refresh.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish Live"),onConfirm:async()=>{try{await this._hass.callWS({type:"house_control/plans/publish",plan_id:this._activePlanId,confirm:!0}),this._toast(this._tr("\u5DF2\u6B63\u5F0F\u53D1\u5E03\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5DF2\u540C\u6B65\u66F4\u65B0","Published live!")),await this._refreshPlanList(!1),await this._loadHAPlan(this._activePlanId,{keepCamera:!0}),e&&this._setMode("control")}catch(t){this._toast(t.message||"Publish failed")}}})}_setTheme(e){ss.includes(e)&&(this._theme=e,this.shadowRoot.getElementById("panelRoot").dataset.theme=e,this._scene?.setTheme(e),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(t=>t.classList.toggle("active",t.dataset.themeBtn===e)))}_setView(e){this._viewMode=e,this._scene?.setViewMode(e),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",e==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",e==="top")}async _subscribeEvents(){if(this._hass?.connection?.subscribeEvents)try{this._unsubEvent=await this._hass.connection.subscribeEvents(async e=>{let t=e?.data?.plan_id,i=e?.data?.action;await this._refreshPlanList(!1),t&&(!this._activePlanId||this._activePlanId===t)&&(await this._loadHAPlan(t,{keepCamera:this._activePlanId===t}),this._toast(this._tr(`\u5B9E\u65F6\u540C\u6B65\uFF1A${t}\uFF08${i}\uFF09`,`Live update: ${t} (${i})`)))},"house_control_plan_updated")}catch{}}async _refreshPlanList(e=!1,t=null){try{let[r,s]=await Promise.all([this._hass.callWS({type:"house_control/plans/list"}),this._hass.callWS({type:"house_control/ha_context"})]);this._plans=r?.plans||[],this._haContext=s||{floors:[],areas:[],entities:[]}}catch{this._plans=[]}let i=this.shadowRoot.getElementById("planSelect");i.replaceChildren();for(let r of this._plans){let s=r.hasDraft?r.hasPublished?" [\u8349\u7A3F]":" [\u65B0\u8349\u7A3F]":"",o=`${r.name} (${r.id})${s}`,a=new Option(this._plans.length===1?r.name||r.id:o,r.id);a.title=o,i.add(a)}for(let[r,s]of Object.entries(nm))i.add(new Option(s.label,`template:${r}`));e&&t&&this._plans.some(r=>r.id===t)?await this._loadHAPlan(t):e&&this._plans.length>0?await this._loadHAPlan(this._plans[0].id):this._activePlanId&&this._plans.some(r=>r.id===this._activePlanId)?i.value=this._activePlanId:e&&(i.value="template:apt_100m2",this._controller.setPlan(structuredClone(mo))),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}async _loadHAPlan(e,{keepCamera:t=!1}={}){try{let i=await this._hass.callWS({type:"house_control/plans/get",plan_id:e,target:"auto"});this._activePlanId=e,this._planSource=i.source,this._hasDraft=!!i.hasDraft,this._hasPublished=!!i.hasPublished,this._bindings=i.bindings||{},this._areaBindings=i.areaBindings||{},this._suggestions=null,this._focusedRoomId=null,this.shadowRoot.getElementById("planSelect").value=e,this._controller.setPlan(i.plan,{resetHistory:!t}),t&&this._scene&&this._scene.setPlan(i.plan,{keepCamera:!0});let r=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:e});this._revisions=r?.revisions||[],this._rebuildLightState(),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}catch(i){this._toast(i.message||`Failed to load ${e}`)}}_scheduleAutoSaveDraft(){this._activePlanId&&(this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(async()=>{try{await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:this._activePlanId,plan:this._controller.plan}),this._hasDraft=!0,this._planSource="draft",this._updateTopbarState(),this._renderSidebar(),this._toast(this._tr("\u4FEE\u6539\u5DF2\u81EA\u52A8\u4FDD\u5B58\u81F3\u8349\u7A3F","Saved changes to draft"))}catch(e){this._toast(e.message||"Save failed")}},650))}_renderRoomChips(){let e=this.shadowRoot.getElementById("roomChips");if(!e||!this._controller)return;e.replaceChildren();let t=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,i=document.createElement("button");i.className="btn"+(t?" active":""),i.textContent=this._tr("\u5168\u90E8","All"),i.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._renderLightDock())},e.append(i);let r=this._controller.plan.floors?.[0];for(let s of r?.rooms||[]){let o=this._mode==="control"?this._focusedRoomId===s.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===s.id,a=document.createElement("button");a.className="btn"+(o?" active":""),a.textContent=s.name,a.onclick=()=>{this._mode==="control"?this._focusRoom(s.id):(this._scene?.focusRoom(s.id),this._controller.select({kind:"room",id:s.id}))},e.append(a)}}_renderSidebar(){let e=this.shadowRoot.getElementById("tabBody");!e||!this._controller||(this._tab==="edit"?this._renderEditTab(e):this._tab==="bindings"?this._renderBindingsTab(e):this._tab==="revisions"?this._renderRevisionsTab(e):this._renderToolsTab(e))}_renderEditTab(e){let t=this._controller.validation,i=t.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},r=this._controller.findSelectedObject(),s=this._controller.plan.metadata?.uncertainItems||[],o=`<div class="tab-intro">${this._tr("\u8C03\u6574\u623F\u95F4\u540D\u79F0\u3001\u5730\u677F\u6750\u8D28\u3001\u5BB6\u5177\u4F4D\u7F6E\u5C3A\u5BF8\u4E0E\u6BD4\u4F8B\uFF0C\u5E76\u67E5\u770B\u6821\u9A8C\u7ED3\u679C\u3002","Edit room names, floor materials, furniture placement/size, scale, and validation.")}</div>`,a=this._activePlanId?this._hasDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u5F53\u524D\u6B63\u5728\u9884\u89C8\u8349\u7A3F \xB7 \u786E\u8BA4\u65E0\u8BEF\u540E\u53D1\u5E03\u5230\u4EEA\u8868\u76D8","Viewing Draft \xB7 Confirm to publish live")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u5B8C\u6210\u5E76\u53D1\u5E03","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03\u7248\u672C Published","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${gt(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u5F53\u524D\u4E3A\u5185\u7F6E\u793A\u4F8B\u3002\u70B9\u51FB\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u6216\u76F4\u63A5\u8BA9\u8FDE\u63A5 HA MCP \u7684 AI \u6839\u636E\u6237\u578B\u56FE\u751F\u6210\u4F60\u7684\u4F4F\u5B85\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,c="";if(!r)c=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u51FB 3D \u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(ar).map(d=>`<option value="${d.id}">${d.zh} (${d.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(r.kind==="room"){let d=r.object;c=`
        <h3>${this._tr("\u623F\u95F4","Room")} \xB7 ${gt(d.id)}</h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${gt(d.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(ar).map(u=>`<option value="${u.id}" ${u.id===d.floorMaterial?"selected":""}>${u.zh} (${u.name})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(xo).map(u=>`<option value="${u.id}" ${u.id===(d.wallMaterial||"warm_white")?"selected":""}>${u.zh} (${u.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(r.kind==="furniture"){let d=r.object,u=d.dimensions||{width:1,depth:1,height:.8};c=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} \xB7 ${gt(d.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${d.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${d.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${u.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${u.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${u.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C","Rot")}</label><input class="ctrl" id="frot" type="number" step="15" value="${d.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let l=t.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${t.errorCount} Errors</span>`,h=[...t.issues.map(d=>`<div class="issue ${d.severity}"><b>${gt(d.code)}</b>: ${gt(d.message)}<small>${gt(d.suggestion||"")}</small></div>`),...s.map(d=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${gt(d.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF\u3002","No validation issues.")}</div>`;e.innerHTML=`
      ${o}
      ${a}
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
      <section class="card">${c}</section>
      <section class="card"><h3>${this._tr("\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4","Validation")} ${l}</h3><div class="issue-list">${h}</div></section>
    `,e.querySelector("#undoBtn").onclick=()=>this._controller.undo(),e.querySelector("#redoBtn").onclick=()=>this._controller.redo(),e.querySelector("#publishBtn")&&(e.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),e.querySelector("#repairBtn")&&(e.querySelector("#repairBtn").onclick=()=>{let d=this._controller.repair();this._toast(this._tr(`\u81EA\u52A8\u4FEE\u590D\u5B8C\u6210\uFF08${d.repairCount} \u9879\uFF09`,`Repaired ${d.repairCount} item(s)`))}),e.querySelector("#discardBtn")&&(e.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u786E\u8BA4\u653E\u5F03\u300C${this._activePlanId}\u300D\u5F53\u524D\u7684\u672A\u53D1\u5E03\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u6B63\u5F0F\u7248\u672C\u4E0D\u4F1A\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._hass.callWS({type:"house_control/plans/discard_draft",plan_id:this._activePlanId}),this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded")),await this._refreshPlanList(!0)}})}),e.querySelector("#applyAllFloorBtn")&&(e.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(e.querySelector("#allFloorMat").value),e.querySelector("#applyScaleBtn").onclick=()=>{let d=parseFloat(e.querySelector("#scaleFactorIn").value);Number.isFinite(d)&&d>0&&d!==1&&this._controller.calibrateScale({factor:d})}),e.querySelector("#saveRoomBtn")&&(e.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:r.object.id,name:e.querySelector("#roomNameIn").value.trim()||r.object.name,floorMaterial:e.querySelector("#roomMatIn").value,wallMaterial:e.querySelector("#roomWallMatIn").value})},e.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),e.querySelector("#applyFurnBtn")&&(e.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:-90}),e.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:90}),e.querySelector("#applyFurnBtn").onclick=()=>{this._controller.dispatch([{op:"move_furniture",furnitureId:r.object.id,position:[parseFloat(e.querySelector("#fx").value),parseFloat(e.querySelector("#fz").value)]},{op:"resize_furniture",furnitureId:r.object.id,dimensions:{width:parseFloat(e.querySelector("#fw").value),depth:parseFloat(e.querySelector("#fd").value),height:parseFloat(e.querySelector("#fh").value)}},{op:"rotate_furniture",furnitureId:r.object.id,rotation:parseFloat(e.querySelector("#frot").value)}])},e.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(e){let t=`<div class="tab-intro">${this._tr("\u5C06\u6237\u578B\u4E2D\u7684\u623F\u95F4\u4E0E\u706F\u5177\u951A\u70B9\u7ED1\u5B9A\u5230 Home Assistant \u533A\u57DF\u4E0E\u771F\u5B9E\u706F\u5149\u5B9E\u4F53\u3002","Link rooms and light anchors in your plan to real Home Assistant areas and light entities.")}</div>`;if(!this._activePlanId){e.innerHTML=`${t}<section class="card"><h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","HA Bindings")}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr("\u8BF7\u5148\u9009\u62E9\u6216\u521B\u5EFA\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684 HA \u6237\u578B\u540E\u518D\u7ED1\u5B9A Home Assistant \u533A\u57DF\u4E0E\u706F\u5177\u3002","Select or create a saved HA plan first.")}</p></section>`;return}let i=(this._haContext.entities||[]).filter(l=>l.domain==="light"||l.domain==="switch"),r=this._haContext.areas||[],s=(this._controller.plan.floors||[]).flatMap(l=>l.rooms||[]),o=(this._controller.plan.floors||[]).flatMap(l=>(l.deviceAnchors||[]).filter(h=>h.kind==="light")),a=s.map(l=>{let h=this._areaBindings[l.id]||this._suggestions?.roomMatches?.find(d=>d.roomId===l.id)?.suggestedHaAreaId||"";return`<div class="bind-row">
        <b>${gt(l.name)} <small>(${gt(l.id)})</small></b>
        <select class="ctrl" data-area-room="${gt(l.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u533A\u57DF","Unassigned")} \u2014</option>
          ${r.map(d=>`<option value="${gt(d.area_id)}" ${d.area_id===h?"selected":""}>${gt(d.name)} (${gt(d.area_id)})</option>`).join("")}
        </select>
      </div>`}).join(""),c=o.map(l=>{let h=this._bindings[l.id]||this._suggestions?.entitySuggestions?.find(d=>d.anchorId===l.id)?.entityId||"";return`<div class="bind-row">
        <b>${gt(l.name||l.id)} <small>(${gt(l.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${gt(l.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u706F\u5177\uFF08\u6F14\u793A\uFF09","Unbound")} \u2014</option>
          ${i.map(d=>`<option value="${gt(d.entity_id)}" ${d.entity_id===h?"selected":""}>${gt(d.name)} (${gt(d.entity_id)})</option>`).join("")}
        </select>
      </div>`}).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6B64\u6237\u578B\u6682\u65E0\u706F\u5177\u951A\u70B9\uFF08\u53EF\u5728 AI \u5BF9\u8BDD\u4E2D\u8BA9 AI \u6DFB\u52A0\u5404\u623F\u95F4\u706F\u5149\u951A\u70B9\uFF09\u3002","No light anchors yet.")}</div>`;e.innerHTML=`
      ${t}
      <section class="card">
        <h3>${this._tr("\u667A\u80FD\u5339\u914D\u5EFA\u8BAE","Auto-Match HA Registry")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u7ED1\u5B9A\u5173\u7CFB\u72EC\u7ACB\u4FDD\u5B58\uFF0CAI \u4E0D\u4F1A\u81EA\u52A8\u83B7\u53D6\u8BBE\u5907\u63A7\u5236\u6743\uFF0C\u9700\u4F60\u786E\u8BA4\u5E76\u4FDD\u5B58\u540E\u624D\u751F\u6548\u3002","Bindings are stored separately and only activate after you confirm and save.")}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr("\u81EA\u52A8\u5339\u914D HA \u533A\u57DF/\u706F\u5177","Suggest Matches")}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr("\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A","Confirm & Save")}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr("\u706F\u5177\u5B9E\u4F53\u7ED1\u5B9A","Light Entity Bindings")}</h3>${c}</section>
      <section class="card"><h3>${this._tr("\u623F\u95F4 \u2194 HA \u533A\u57DF\u6620\u5C04","Room \u2194 HA Area")}</h3>${a}</section>
    `,e.querySelector("#suggestBtn").onclick=async()=>{try{this._suggestions=await this._hass.callWS({type:"house_control/bindings/suggest",plan_id:this._activePlanId}),this._toast(this._tr("\u5DF2\u751F\u6210\u4E2D\u82F1\u6587\u5339\u914D\u5EFA\u8BAE\uFF0C\u8BF7\u6838\u5BF9\u540E\u70B9\u300C\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A\u300D","Suggestions generated! Review and click Confirm & Save.")),this._renderBindingsTab(e)}catch(l){this._toast(l.message||"Suggest failed")}},e.querySelector("#saveBindBtn").onclick=async()=>{let l={},h={};e.querySelectorAll("[data-area-room]").forEach(d=>{d.value&&(l[d.dataset.areaRoom]=d.value)}),e.querySelectorAll("[data-entity-anchor]").forEach(d=>{d.value&&(h[d.dataset.entityAnchor]=d.value)});try{await this._hass.callWS({type:"house_control/bindings/save",plan_id:this._activePlanId,area_bindings:l,entity_bindings:h}),this._areaBindings=l,this._bindings=h,this._rebuildLightState(),this._toast(this._tr("\u7ED1\u5B9A\u5DF2\u4FDD\u5B58\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65","Bindings saved!"))}catch(d){this._toast(d.message||"Save bindings failed")}}}_renderRevisionsTab(e){let t=`<div class="tab-intro">${this._tr("\u67E5\u770B\u5DF2\u53D1\u5E03\u7684\u5386\u53F2\u5FEB\u7167\uFF0C\u53EF\u968F\u65F6\u5C06\u4EFB\u610F\u65E7\u7248\u672C\u6062\u590D\u5230\u8349\u7A3F\u91CD\u65B0\u7F16\u8F91\u3002","Browse saved snapshots and restore any previous revision back to draft.")}</div>`;if(!this._activePlanId){e.innerHTML=`${t}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let i=this._revisions.map(r=>`
      <div class="rev-row">
        <div><b>${gt(r.revisionId)}</b> \xB7 r${r.planRevision}<div style="font-size:11px;color:var(--muted)">${gt(r.reason)} \xB7 ${gt((r.createdAt||"").slice(0,19).replace("T"," "))}</div></div>
        <button class="btn" data-restore="${gt(r.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6682\u65E0\u5386\u53F2\u5FEB\u7167\u3002","No revisions yet.")}</div>`;e.innerHTML=`${t}<section class="card"><h3>${this._tr("\u7248\u672C\u5386\u53F2\u4E0E\u56DE\u6EDA","Revision History")}</h3>${i}</section>`,e.querySelectorAll("[data-restore]").forEach(r=>{r.onclick=async()=>{let s=r.dataset.restore;await this._hass.callWS({type:"house_control/plans/restore",plan_id:this._activePlanId,revision_id:s}),this._toast(this._tr(`\u5DF2\u5C06 ${s} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${s} to draft`)),await this._loadHAPlan(this._activePlanId,{keepCamera:!0})}})}_renderToolsTab(e){let t=`<div class="tab-intro">${this._tr("\u5728\u672C\u5730\u53E0\u52A0\u539F\u6237\u578B\u56FE\u6838\u5BF9\u5C3A\u5BF8\u6BD4\u4F8B\uFF0C\u6216\u5BFC\u5165\u5BFC\u51FA JSON / YAML \u6237\u578B\u6587\u4EF6\u3002","Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.")}</div>`;e.innerHTML=`
      ${t}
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
    `;let i=()=>{let o=this.shadowRoot.getElementById("underlayLayer"),a=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){o.hidden=!0;return}o.hidden=!1,a.src=this._underlayUrl,a.style.opacity=String(this._underlayOpacity),a.style.transform=`scale(${this._underlayScale})`},r=e.querySelector("#underlayInput");e.querySelector("#pickUnderlayBtn").onclick=()=>r.click(),r.onchange=()=>{let o=r.files?.[0];o&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(o),this._setView("top"),i(),this._renderToolsTab(e))},e.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,i(),this._renderToolsTab(e)},e.querySelector("#underlayOp").oninput=o=>{this._underlayOpacity=parseFloat(o.target.value),i()},e.querySelector("#underlaySc").oninput=o=>{this._underlayScale=parseFloat(o.target.value),i()};let s=e.querySelector("#planFileInput");e.querySelector("#importBtn").onclick=()=>s.click(),s.onchange=async()=>{let o=s.files?.[0];if(o){try{let{plan:a}=Pu(await o.text()),c=this._activePlanId||a.id||"imported_home";await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:c,plan:{...a,id:c}}),this._toast(this._tr(`\u5DF2\u5B89\u5168\u5BFC\u5165\u5230\u8349\u7A3F ${c}`,`Imported draft ${c}`)),await this._refreshPlanList(!1),await this._loadHAPlan(c)}catch(a){this._toast(a.message||"Import failed")}s.value=""}},e.querySelector("#exportJsonBtn").onclick=()=>im(`${this._controller.plan.id}.json`,Ad(this._controller.plan)),e.querySelector("#exportYamlBtn").onclick=()=>im(`${this._controller.plan.id}.yaml`,Ru(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",Qh);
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
