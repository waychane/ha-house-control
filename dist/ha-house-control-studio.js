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
var ct={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},ts=["natural","architectural","night"],Ul=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Ol=["exterior","interior","load_bearing","partition","railing","open"],Bl=["door","window","opening"],kl=["single","double","sliding","balcony_sliding","pocket","french"],zl=["standard","floor_to_ceiling","bay","casement","fixed"],Vl=["archway","open_passage","pass_through"],er={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},jh={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},Qh={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},Kh={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},eu=new Set(["plant","vase","decor","book","artwork"]),Hl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Sn(n){return!n||typeof n!="string"?null:Object.hasOwn(Qh,n)?n:Object.hasOwn(Kh,n)?Kh[n]:null}function Nn(n){let e=Sn(n);return e?Qh[e]:null}function de(n,e=4){let t=10**e;return Math.round(n*t)/t}function Zt(n,e){return Math.hypot(e[0]-n[0],e[1]-n[1])}function Dn(n,e,t=1e-4){return Math.abs(n[0]-e[0])<=t&&Math.abs(n[1]-e[1])<=t}function Gl(n){if(!Array.isArray(n)||n.length<3)return 0;let e=0;for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,o]=n[(t+1)%n.length];e+=i*o-s*r}return e/2}function po(n){return Math.abs(Gl(n))}function mo(n){let e=ns(n);return e.length<3?e:Gl(e)<0?[...e].reverse():e}function ns(n,e=1e-4){if(!Array.isArray(n))return[];let t=[];for(let i of n){if(!Array.isArray(i)||i.length!==2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let r=t[t.length-1];(!r||!Dn(r,i,e))&&t.push([de(i[0]),de(i[1])])}for(;t.length>1&&Dn(t[0],t[t.length-1],e);)t.pop();return t}function Fn(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(let[s,o]of n)s<e&&(e=s),o<t&&(t=o),s>i&&(i=s),o>r&&(r=o);return{minX:e,minZ:t,maxX:i,maxZ:r,width:i-e,depth:r-t}}function Jn(n){let e=Gl(n)*2;if(Math.abs(e)<1e-8){let r=Fn(n);return[(r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2]}let t=0,i=0;for(let r=0;r<n.length;r++){let[s,o]=n[r],[a,l]=n[(r+1)%n.length],c=s*l-a*o;t+=(s+a)*c,i+=(o+l)*c}return[de(t/(3*e)),de(i/(3*e))]}function Vp(n,e,t,i,r=1e-6){let s=(f,u,d)=>(u[0]-f[0])*(d[1]-f[1])-(u[1]-f[1])*(d[0]-f[0]),o=(f,u,d)=>d[0]>=Math.min(f[0],u[0])-r&&d[0]<=Math.max(f[0],u[0])+r&&d[1]>=Math.min(f[1],u[1])-r&&d[1]<=Math.max(f[1],u[1])+r,a=s(t,i,n),l=s(t,i,e),c=s(n,e,t),h=s(n,e,i);if((a>r&&l<-r||a<-r&&l>r)&&(c>r&&h<-r||c<-r&&h>r))return!0;if(Math.abs(a)<=r&&Math.abs(l)<=r&&Math.abs(c)<=r&&Math.abs(h)<=r){let f=e[0]-n[0],u=e[1]-n[1],d=f*f+u*u;if(d<r*r)return!1;let m=((t[0]-n[0])*f+(t[1]-n[1])*u)/d,_=((i[0]-n[0])*f+(i[1]-n[1])*u)/d,p=Math.max(0,Math.min(m,_));return Math.min(1,Math.max(m,_))-p>r}return Math.abs(a)<=r&&o(t,i,n)?!Dn(n,t,r)&&!Dn(n,i,r):Math.abs(l)<=r&&o(t,i,e)?!Dn(e,t,r)&&!Dn(e,i,r):Math.abs(c)<=r&&o(n,e,t)?!Dn(t,n,r)&&!Dn(t,e,r):Math.abs(h)<=r&&o(n,e,i)?!Dn(i,n,r)&&!Dn(i,e,r):!1}function tu(n){let e=n.length;if(e<4)return!1;for(let t=0;t<e;t++){let i=n[t],r=n[(t+1)%e];for(let s=t+2;s<e;s++){if(t===0&&s===e-1)continue;let o=n[s],a=n[(s+1)%e];if(Vp(i,r,o,a))return!0}}return!1}function nu(n,e,t,i=.001){let r=mn(n,e,t);return r.distance<=i&&r.t>=-1e-4&&r.t<=1+1e-4}function Dt(n,e,t=!0,i=.001){if(!Array.isArray(e)||e.length<3)return!1;let[r,s]=n;if(t){for(let a=0;a<e.length;a++)if(nu(n,e[a],e[(a+1)%e.length],i))return!0}let o=!1;for(let a=0,l=e.length-1;a<e.length;l=a++){let[c,h]=e[a],[f,u]=e[l];h>s!=u>s&&r<(f-c)*(s-h)/(u-h+1e-15)+c&&(o=!o)}return o}function iu(n,e,t=.01){let i=Fn(n),r=Fn(e);if(i.maxX<=r.minX+t||r.maxX<=i.minX+t||i.maxZ<=r.minZ+t||r.maxZ<=i.minZ+t)return!1;for(let a of n)if(Dt(a,e,!1)&&!tr(a,e,t))return!0;for(let a of e)if(Dt(a,n,!1)&&!tr(a,n,t))return!0;for(let a=0;a<n.length;a++){let l=n[a],c=n[(a+1)%n.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Dt(h,e,!1)&&!tr(h,e,t))return!0;for(let f=0;f<e.length;f++){let u=e[f],d=e[(f+1)%e.length];if(Hp(l,c,u,d,t))return!0}}for(let a=0;a<e.length;a++){let l=e[a],c=e[(a+1)%e.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Dt(h,n,!1)&&!tr(h,n,t))return!0}let s=Jn(n);if(Dt(s,e,!1)&&!tr(s,e,t))return!0;let o=Jn(e);return!!(Dt(o,n,!1)&&!tr(o,n,t))}function tr(n,e,t=.01){for(let i=0;i<e.length;i++)if(nu(n,e[i],e[(i+1)%e.length],t))return!0;return!1}function Hp(n,e,t,i,r=1e-4){let s=(h,f,u)=>(f[0]-h[0])*(u[1]-h[1])-(f[1]-h[1])*(u[0]-h[0]),o=s(t,i,n),a=s(t,i,e),l=s(n,e,t),c=s(n,e,i);return(o>r&&a<-r||o<-r&&a>r)&&(l>r&&c<-r||l<-r&&c>r)}function mn(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=i*i+r*r;if(s<1e-12)return{point:[e[0],e[1]],t:0,rawT:0,distance:Zt(n,e),along:0,length:0};let o=Math.sqrt(s),a=((n[0]-e[0])*i+(n[1]-e[1])*r)/s,l=Math.max(0,Math.min(1,a)),c=[e[0]+i*l,e[1]+r*l];return{point:c,t:l,rawT:a,distance:Zt(n,c),along:l*o,length:o}}function Wl(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=Math.hypot(t,i);if(r<1e-9)return null;let s=t/r,o=i/r;(s<-1e-7||Math.abs(s)<=1e-7&&o<0)&&(s=-s,o=-o);let a=-o,l=s,c=a*n[0]+l*n[1],h=s*n[0]+o*n[1],f=s*e[0]+o*e[1];return{ux:s,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,f),tMax:Math.max(h,f),angleDeg:Math.round(Math.atan2(o,s)*180/Math.PI*10)/10}}function Xl(n,e){return[de(n.nx*n.d+n.ux*e),de(n.nz*n.d+n.uz*e)]}function ru(n,e,t,i=0){let r=i*Math.PI/180,s=Math.cos(r),o=Math.sin(r),a=e/2,l=t/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,f])=>[de(n[0]+h*s+f*o),de(n[1]-h*o+f*s)])}function su(n,e,t=.08){if(Dt(n,e,!1))return n;let i=Jn(e),r=Zt(n,i);for(let h=0;h<e.length;h++){let f=e[h],u=e[(h+1)%e.length],d=mn(n,f,u);d.distance<r&&(r=d.distance,i=d.point)}let s=Jn(e),o=s[0]-i[0],a=s[1]-i[1],l=Math.hypot(o,a)||1,c=[de(i[0]+o/l*t),de(i[1]+a/l*t)];return Dt(c,e,!0)?c:s}function di(n,e,t=[0,0]){return[de(t[0]+(n[0]-t[0])*e),de(t[1]+(n[1]-t[1])*e)]}function Ni([n,e,t,i]){return[[de(n),de(e)],[de(n+t),de(e)],[de(n+t),de(e+i)],[de(n),de(e+i)]]}function ou(n){return!!(n&&typeof n=="object"&&n.schemaVersion==="1.0"&&Array.isArray(n.floors))}function au(n){return!!(n&&typeof n=="object"&&!n.schemaVersion&&Array.isArray(n.rooms))}var Gp={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function Wp(n="",e=""){let t=`${n} ${e}`.toLowerCase();return/master|主卧|主人房/.test(t)?"master_bedroom":/kid|child|儿童/.test(t)?"kids_room":/bed|卧|sleep/.test(t)?"bedroom":/bath|toilet|wc|卫|浴/.test(t)?"bathroom":/kitchen|厨/.test(t)?"kitchen":/dining|餐/.test(t)?"dining_room":/balcony|terrace|阳/.test(t)?"balcony":/study|office|书房/.test(t)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(t)?"hallway":/living|main|studio|客|起居/.test(t)?"living_room":/storage|closet|储物|衣帽/.test(t)?"storage":/laundry|utility|洗衣/.test(t)?"laundry":"other"}function Xp(n,e={}){if(ou(n))return structuredClone(n);if(!au(n))throw new Error("Unsupported floor plan format for migration");let t=Number.isFinite(n.wallHeight)?n.wallHeight:2.7,i=Array.isArray(n.levels)&&n.levels.length?n.levels:[{id:"floor_1",name:e.defaultFloorName||"\u4E00\u5C42",wallHeight:t}],r=i[0].id,s=i.map((o,a)=>{let l=Number.isFinite(o.wallHeight)?o.wallHeight:t,c=(n.rooms||[]).filter(m=>(m.level??r)===o.id).map(m=>({id:m.id,name:m.name||m.id,type:Wp(m.id,m.name),polygon:Array.isArray(m.polygon)?m.polygon:Ni(m.rect),floorMaterial:Gp[m.floor]||m.floor||"light_oak",wallMaterial:"warm_white"})),h=new Set(c.map(m=>m.id)),f=(n.openings||[]).filter(m=>(m.level??r)===o.id).map((m,_)=>{let p=m.type==="window"?"window":m.type==="open"?"opening":"door",g=p==="window"?m.sill??.85:0,w=m.head??2.1;return{id:m.id||`${o.id}_${p}_${_+1}`,kind:p,subtype:p==="door"?"single":p==="window"?"standard":"open_passage",from:m.from,to:m.to,sillHeight:de(g),height:de(Math.max(.4,w-g))}}),u=(n.furniture||[]).filter(m=>(m.level??r)===o.id&&m.type!=="plant").map((m,_)=>{let p=Sn(m.type)||m.type,g=Nn(p),w={width:m.width??m.size?.[0]??g?.dimensions.width??.8,depth:m.depth??m.size?.[1]??g?.dimensions.depth??.6,height:m.height??g?.dimensions.height??.75};return{id:m.id||`${o.id}_${p}_${_+1}`,type:p,subtype:m.upper?"with_upper":g?.subtypes?.[0]||"standard",position:m.pos||m.position||[0,0],elevation:m.y??0,rotation:m.rot??0,dimensions:w,...m.color?{color:m.color}:{}}}),d=(n.lights||[]).filter(m=>!m.seasonal&&h.has(m.room)).map(m=>({id:m.id,name:m.name||m.id,kind:"light",subtype:m.type||"ceiling",roomId:m.room,position:m.pos,elevation:m.y??Math.max(1.8,l-.12),rotation:m.rot??0,...m.length?{length:m.length}:{},capabilities:Array.isArray(m.capabilities)?[...m.capabilities]:["brightness"]}));return{id:o.id,name:o.name||o.id,levelIndex:a,height:l,...Number.isFinite(n.interiorWallHeight)?{interiorWallHeight:n.interiorWallHeight}:{},rooms:c,walls:[],openings:f,furniture:u,deviceAnchors:d}});return{schemaVersion:"1.0",id:(n.id||n.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:n.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:e.theme||"natural",camera:{azimuth:n.camera?.azimuth??30,elevation:n.camera?.elevation??48,mode:"isometric"},floors:s,metadata:{source:"migrated_legacy_v1",scaleCalibrated:!0,estimatedDimensions:!1,revision:1}}}function is(n,e={}){if(ou(n))return structuredClone(n);if(au(n))return Xp(n,e);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var lu=.2,qp=.12,Yp=.1,Zp=.28,Jp=2.8,cu=.6,Kp=.03,jp=.12;function Qp(n,e,t){let i=[];function r(a){for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=cu&&Math.abs(c.line.d-a.d)<=Kp)return c}let l={line:a,edges:[]};return i.push(l),l}for(let a of n){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let f=l[h],u=l[(h+1)%l.length],d=Zt(f,u);if(d<.02)continue;let m=Wl(f,u);if(!m)continue;let _=r(m),p=u[0]-f[0],w=(u[1]-f[1])/d,y=-p/d;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:m.tMin,tMax:m.tMax,outX:w,outZ:y,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||e})}}let s=[],o=1;for(let a of i){let l=[];for(let f of a.edges)l.push(f.tMin,f.tMax);l.sort((f,u)=>f-u);let c=[];for(let f of l)(!c.length||f-c[c.length-1]>.015)&&c.push(f);let h=[];for(let f=0;f<c.length-1;f++){let u=c[f],d=c[f+1];if(d-u<.02)continue;let m=(u+d)/2,_=a.edges.filter(S=>S.tMin<=m+1e-4&&S.tMax>=m-1e-4);if(!_.length)continue;let p=[...new Set(_.map(S=>S.roomId))].sort(),g=p.length>1,w=_.every(S=>S.open),y=!g&&_[0].roomType==="balcony",v=g?"interior":"exterior";w?v="open":y&&(v="railing");let E={t0:u,t1:d,rooms:p,kind:v,outwardNormal:g?null:[de(_[0].outX,5),de(_[0].outZ,5)],thickness:v==="exterior"?lu:v==="railing"?.1:qp,height:v==="railing"?1.05:g?t??e:e,material:_[0].wallMaterial||"warm_white"},b=h[h.length-1];b&&Math.abs(b.t1-E.t0)<.015&&b.kind===E.kind&&b.rooms.join(",")===E.rooms.join(",")&&b.material===E.material?b.t1=E.t1:h.push(E)}for(let f of h){let u=Xl(a.line,f.t0),d=Xl(a.line,f.t1),_=`wall_${f.rooms.join("_")}_${o++}`;s.push({id:_,start:u,end:d,length:de(Zt(u,d)),thickness:f.thickness,height:f.height,kind:f.kind,material:f.material,rooms:f.rooms,outwardNormal:f.outwardNormal,derived:!0,line:a.line,t0:f.t0,t1:f.t1})}}return s}function em(n,e,t){let i=n.map(s=>({...s})),r=new Map(i.map(s=>[s.id,s]));for(let s of e||[]){if(!s||!Array.isArray(s.start)||!Array.isArray(s.end))continue;let o=Zt(s.start,s.end);if(o<.02)continue;if(s.id&&r.has(s.id)){let c=r.get(s.id);s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0;continue}let a=Wl(s.start,s.end),l=!1;if(a&&s.kind!=="partition")for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>cu||Math.abs(c.line.d-a.d)>.05)continue;let f=Math.max(c.t0,a.tMin),d=Math.min(c.t1,a.tMax)-f;d>.15&&d>=Math.min(c.length,o)*.5&&(s.id&&!r.has(s.id)&&(r.delete(c.id),c.id=s.id,r.set(c.id,c)),s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0,l=!0)}if(!l){let c=s.id||`wall_custom_${i.length+1}`,h=s.kind||"partition",f={id:c,start:[de(s.start[0]),de(s.start[1])],end:[de(s.end[0]),de(s.end[1])],length:de(o),thickness:s.thickness??(h==="exterior"?lu:h==="load_bearing"?.24:Yp),height:s.height??(h==="railing"?1.05:t),kind:h,material:s.material||"warm_white",rooms:Array.isArray(s.rooms)?[...s.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...s.confidence!=null?{confidence:s.confidence}:{},...s.estimated!=null?{estimated:s.estimated}:{},...s.uncertain!=null?{uncertain:s.uncertain}:{},...s.notes!=null?{notes:s.notes}:{}};i.push(f),r.set(c,f)}}return i}function tm(n,e,t){let i=new Map(e.map(s=>[s.id,s])),r=[];for(let s=0;s<(n||[]).length;s++){let o=n[s];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,t-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,t-.15):2.1:Math.min(2.35,t-.1),h=o.sillHeight??o.sill??l,f=o.height??(o.head!=null?Math.max(.3,o.head-h):c),u=o.wallId?i.get(o.wallId):null,d=o.offset,m=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let g=Zt(_,p),w=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!u){let y=null,v=1/0;for(let E of e){let b=mn(_,E.start,E.end),S=mn(p,E.start,E.end),x=mn(w,E.start,E.end),C=Math.max(b.distance,S.distance,x.distance),R=Math.abs(S.along-b.along);C<=jp&&R>=g*.5&&C<v&&(v=C,y=E)}u=y}if(u){let y=mn(_,u.start,u.end),v=mn(p,u.start,u.end),E=Math.min(y.along,v.along),b=Math.max(y.along,v.along);d=de(E),m=de(Math.max(.05,b-E)),_=[de(u.start[0]+(u.end[0]-u.start[0])/u.length*E),de(u.start[1]+(u.end[1]-u.start[1])/u.length*E)],p=[de(u.start[0]+(u.end[0]-u.start[0])/u.length*b),de(u.start[1]+(u.end[1]-u.start[1])/u.length*b)]}}else if(u&&Number.isFinite(d)&&Number.isFinite(m)&&u.length>1e-4){let g=Math.max(0,Math.min(u.length,d)),w=Math.max(g,Math.min(u.length,d+m)),y=(u.end[0]-u.start[0])/u.length,v=(u.end[1]-u.start[1])/u.length;_=[de(u.start[0]+y*g),de(u.start[1]+v*g)],p=[de(u.start[0]+y*w),de(u.start[1]+v*w)]}r.push({...o,id:o.id||`${a}_${s+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(d)?de(d):null,width:Number.isFinite(m)?de(m):Array.isArray(_)&&Array.isArray(p)?de(Zt(_,p)):.9,from:Array.isArray(_)?[de(_[0]),de(_[1])]:null,to:Array.isArray(p)?[de(p[0]),de(p[1])]:null,sillHeight:de(h),height:de(f),hostAttached:!!u})}return r}function Un(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Floor plan must be a JSON object");let e=0,t=(n.floors||[]).map((s,o)=>{let a=Number.isFinite(s.height)&&s.height>0?s.height:Jp,l=Number.isFinite(s.slabThickness)&&s.slabThickness>0?s.slabThickness:Zp,c=Number.isFinite(s.elevation)?s.elevation:e;e=c+a+l;let h=(s.rooms||[]).map(y=>{let v=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Ni(y.rect):[],E=mo(v),b=E.length>=3?Fn(E):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},S=de(po(E),2),x=E.length>=3?Jn(E):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:E,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:b,area:S,centroid:x}}),f=Qp(h,a,s.interiorWallHeight),u=em(f,s.walls,a),d=tm(s.openings,u,a),m=(s.furniture||[]).map((y,v)=>{let E=Sn(y.type)||y.type,b=Nn(E),S={width:y.dimensions?.width??b?.dimensions.width??.8,depth:y.dimensions?.depth??b?.dimensions.depth??.6,height:y.dimensions?.height??b?.dimensions.height??.75},x=y.roomId||null;if(!x&&Array.isArray(y.position)){let C=h.find(R=>Dt(y.position,R.polygon,!0,.02));C&&(x=C.id)}return{...y,id:y.id||`furn_${v+1}`,type:E,subtype:y.subtype||b?.subtypes?.[0]||"standard",name:y.name||b?.name||E,roomId:x,position:Array.isArray(y.position)?[de(y.position[0]),de(y.position[1])]:[0,0],elevation:y.elevation??b?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:S,color:y.color||b?.defaultColor||"#d6cab8"}}),_=(s.deviceAnchors||[]).map((y,v)=>({...y,id:y.id||`anchor_${v+1}`,name:y.name||y.id||`Device ${v+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[de(y.position[0]),de(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...h.flatMap(y=>y.polygon),...u.flatMap(y=>[y.start,y.end])],g=p.length?Fn(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},w=de(h.reduce((y,v)=>y+v.area,0),2);return{...s,id:s.id||`floor_${o+1}`,name:s.name||`Floor ${o+1}`,levelIndex:s.levelIndex??o,elevation:de(c),height:de(a),interiorWallHeight:s.interiorWallHeight??null,slabThickness:de(l),rooms:h,walls:u,openings:d,furniture:m,deviceAnchors:_,bounds:g,totalArea:w}}),i=t.flatMap(s=>[[s.bounds.minX,s.bounds.minZ],[s.bounds.maxX,s.bounds.maxZ]]),r=i.length?Fn(i):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:n.schemaVersion||"1.0",id:n.id||"home",name:n.name||"Home",units:n.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:n.coordinateSystem?.northAngle??0,...n.coordinateSystem||{}},theme:n.theme||"natural",camera:{azimuth:n.camera?.azimuth??32,elevation:n.camera?.elevation??48,zoom:n.camera?.zoom??1,mode:n.camera?.mode??"isometric",...n.camera?.target?{target:n.camera.target}:{}},materials:Array.isArray(n.materials)?[...n.materials]:[],floors:t,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...n.metadata||{}},bounds:r,totalArea:de(t.reduce((s,o)=>s+o.totalArea,0),2)}}var hu=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,nm=/^#[0-9a-fA-F]{6}$/;function uu(n,e,t,i,r,s=null){return{severity:n,code:e,path:t,...s?{objectId:s}:{},message:i,suggestion:r}}function Di(n){return Array.isArray(n)&&n.length===2&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Math.abs(n[0])<=ct.maxCoordinateAbs&&Math.abs(n[1])<=ct.maxCoordinateAbs}function nn(n){let e=[],t=(u,d,m,_,p)=>e.push(uu("error",u,d,m,_,p)),i=(u,d,m,_,p)=>e.push(uu("warning",u,d,m,_,p));if(!n||typeof n!="object"||Array.isArray(n))return t("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),go(e,null);if(n.schemaVersion!=="1.0"&&t("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(n.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof n.id!="string"||!hu.test(n.id))&&t("INVALID_ID","$.id",`Invalid home id "${n.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),n.units!=="m"&&t("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(n.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),n.theme!=null&&!ts.includes(n.theme)&&t("INVALID_THEME","$.theme",`Unknown theme "${n.theme}".`,`Use one of: ${ts.join(", ")}.`),!Array.isArray(n.floors)||n.floors.length===0)return t("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),go(e,null);n.floors.length>ct.maxFloors&&t("LIMIT_EXCEEDED","$.floors",`Too many floors (${n.floors.length} > ${ct.maxFloors}).`,`Keep floor count <= ${ct.maxFloors}.`);let r=new Map,s=(u,d,m)=>typeof u!="string"||!hu.test(u)?(t("INVALID_ID",d,`${m} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):r.has(u)?(t("DUPLICATE_ID",d,`Duplicate id "${u}" (already used at ${r.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(r.set(u,d),!0),o=0,a=0,l=0,c=0,h=0;for(let u=0;u<n.floors.length;u++){let d=n.floors[u],m=`$.floors[${u}]`;if(!d||typeof d!="object"){t("INVALID_FLOOR",m,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}s(d.id,`${m}.id`,"Floor"),(typeof d.name!="string"||!d.name.trim())&&t("MISSING_NAME",`${m}.name`,`Floor "${d.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',d.id),(!Number.isFinite(d.height)||d.height<ct.minWallHeight||d.height>ct.maxWallHeight)&&t("INVALID_FLOOR_HEIGHT",`${m}.height`,`Floor "${d.id}" height (${d.height}m) is outside valid range [${ct.minWallHeight}, ${ct.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",d.id);let _=Array.isArray(d.rooms)?d.rooms:[],p=Array.isArray(d.walls)?d.walls:[],g=Array.isArray(d.openings)?d.openings:[],w=Array.isArray(d.furniture)?d.furniture:[],y=Array.isArray(d.deviceAnchors)?d.deviceAnchors:[];o+=_.length,a+=p.length,l+=g.length,c+=w.length,h+=y.length,_.length===0&&i("EMPTY_FLOOR",`${m}.rooms`,`Floor "${d.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",d.id);let v=new Set,E=[];for(let b=0;b<_.length;b++){let S=_[b],x=`${m}.rooms[${b}]`;if(!S||typeof S!="object"){t("INVALID_ROOM",x,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(s(S.id,`${x}.id`,"Room")&&v.add(S.id),(typeof S.name!="string"||!S.name.trim())&&t("MISSING_NAME",`${x}.name`,`Room "${S.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',S.id),S.type!=null&&!Ul.includes(S.type)&&i("UNKNOWN_ROOM_TYPE",`${x}.type`,`Room "${S.id}" has unrecognized type "${S.type}".`,`Use one of: ${Ul.join(", ")}.`,S.id),!Array.isArray(S.polygon)||S.polygon.length<3){t("INVALID_POLYGON",`${x}.polygon`,`Room "${S.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",S.id);continue}if(S.polygon.length>ct.maxPolygonVertices){t("LIMIT_EXCEEDED",`${x}.polygon`,`Room "${S.id}" polygon has ${S.polygon.length} vertices (max ${ct.maxPolygonVertices}).`,"Simplify the room polygon.",S.id);continue}let C=S.polygon.findIndex(O=>!Di(O));if(C!==-1){t("INVALID_COORDINATE",`${x}.polygon[${C}]`,`Room "${S.id}" has invalid or out-of-range coordinate at vertex ${C}.`,`Use finite [x, z] meters within \xB1${ct.maxCoordinateAbs}m.`,S.id);continue}let R=ns(S.polygon);if(R.length<3){t("DEGENERATE_POLYGON",`${x}.polygon`,`Room "${S.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",S.id);continue}if(R.length<S.polygon.length&&i("DUPLICATE_VERTICES",`${x}.polygon`,`Room "${S.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",S.id),tu(R)){t("SELF_INTERSECTING_POLYGON",`${x}.polygon`,`Room "${S.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",S.id);continue}let L=po(R);if(L<.25){t("DEGENERATE_AREA",`${x}.polygon`,`Room "${S.id}" area is too small (${de(L,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",S.id);continue}L>400&&i("UNUSUAL_ROOM_SIZE",`${x}.polygon`,`Room "${S.id}" area is unusually large (${de(L,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",S.id),E.push({room:S,poly:R,path:x})}for(let b=0;b<E.length;b++)for(let S=b+1;S<E.length;S++)iu(E[b].poly,E[S].poly,.02)&&t("OVERLAPPING_ROOMS",E[S].path,`Rooms "${E[b].room.id}" and "${E[S].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",E[S].room.id);for(let b=0;b<p.length;b++){let S=p[b],x=`${m}.walls[${b}]`;if(!S||typeof S!="object"){t("INVALID_WALL",x,"Wall entry must be an object.","Provide id, start, and end.");continue}if(s(S.id,`${x}.id`,"Wall"),!Di(S.start)||!Di(S.end)){t("INVALID_COORDINATE",x,`Wall "${S.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",S.id);continue}let C=Zt(S.start,S.end);C<.05&&t("DEGENERATE_WALL",x,`Wall "${S.id}" is too short (${de(C,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",S.id),S.thickness!=null&&(!Number.isFinite(S.thickness)||S.thickness<ct.minWallThickness||S.thickness>ct.maxWallThickness)&&t("INVALID_WALL_THICKNESS",`${x}.thickness`,`Wall "${S.id}" thickness ${S.thickness}m is outside [${ct.minWallThickness}, ${ct.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",S.id),S.kind!=null&&!Ol.includes(S.kind)&&t("INVALID_WALL_KIND",`${x}.kind`,`Wall "${S.id}" has unknown kind "${S.kind}".`,`Use one of: ${Ol.join(", ")}.`,S.id)}for(let b=0;b<g.length;b++){let S=g[b],x=`${m}.openings[${b}]`;if(!S||typeof S!="object"){t("INVALID_OPENING",x,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}s(S.id,`${x}.id`,"Opening"),Bl.includes(S.kind)||t("INVALID_OPENING_KIND",`${x}.kind`,`Opening "${S.id}" has invalid kind "${S.kind}".`,`Use one of: ${Bl.join(", ")}.`,S.id),S.kind==="door"&&S.subtype&&!kl.includes(S.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Door "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${kl.join(", ")}.`,S.id),S.kind==="window"&&S.subtype&&!zl.includes(S.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Window "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${zl.join(", ")}.`,S.id),S.kind==="opening"&&S.subtype&&!Vl.includes(S.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Opening "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${Vl.join(", ")}.`,S.id);let C=typeof S.wallId=="string"&&Number.isFinite(S.offset)&&Number.isFinite(S.width),R=Di(S.from)&&Di(S.to);!C&&!R&&t("OPENING_LOCATION_MISSING",x,`Opening "${S.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',S.id)}for(let b=0;b<w.length;b++){let S=w[b],x=`${m}.furniture[${b}]`;if(!S||typeof S!="object"){t("INVALID_FURNITURE",x,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(s(S.id,`${x}.id`,"Furniture"),Sn(S.type)||i("UNKNOWN_FURNITURE_TYPE",`${x}.type`,`Furniture "${S.id}" uses non-catalog type "${S.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",S.id),Di(S.position)||t("INVALID_COORDINATE",`${x}.position`,`Furniture "${S.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",S.id),S.roomId&&!v.has(S.roomId)&&t("UNKNOWN_ROOM_REF",`${x}.roomId`,`Furniture "${S.id}" references unknown room "${S.roomId}" on floor "${d.id}".`,`Use an existing room ID on floor "${d.id}" or omit roomId for automatic detection.`,S.id),S.color&&!nm.test(S.color)&&t("INVALID_COLOR",`${x}.color`,`Furniture "${S.id}" color "${S.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',S.id),S.dimensions)for(let C of["width","depth","height"]){let R=S.dimensions[C];R!=null&&(!Number.isFinite(R)||R<=0||R>20)&&t("INVALID_DIMENSIONS",`${x}.dimensions.${C}`,`Furniture "${S.id}" ${C} (${R}m) is invalid.`,"Specify positive dimensions in meters.",S.id)}}for(let b=0;b<y.length;b++){let S=y[b],x=`${m}.deviceAnchors[${b}]`;if(!S||typeof S!="object"){t("INVALID_ANCHOR",x,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}s(S.id,`${x}.id`,"DeviceAnchor"),Hl.includes(S.kind)||t("INVALID_ANCHOR_KIND",`${x}.kind`,`DeviceAnchor "${S.id}" has invalid kind "${S.kind}".`,`Use one of: ${Hl.join(", ")}.`,S.id),v.has(S.roomId)||t("UNKNOWN_ROOM_REF",`${x}.roomId`,`DeviceAnchor "${S.id}" references unknown room "${S.roomId}".`,"Set roomId to a valid room on this floor.",S.id),Di(S.position)||t("INVALID_COORDINATE",`${x}.position`,`DeviceAnchor "${S.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",S.id)}}o>ct.maxRooms&&t("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${ct.maxRooms}.`,"Reduce room count."),a>ct.maxWalls&&t("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${ct.maxWalls}.`,"Reduce explicit wall count."),l>ct.maxOpenings&&t("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${ct.maxOpenings}.`,"Reduce opening count."),c>ct.maxFurniture&&t("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${ct.maxFurniture}.`,"Reduce furniture count."),h>ct.maxDeviceAnchors&&t("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${ct.maxDeviceAnchors}.`,"Reduce anchor count.");let f=null;try{f=Un(n)}catch(u){return t("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),go(e,null)}for(let u=0;u<f.floors.length;u++){let d=f.floors[u],m=`$.floors[${u}]`,_=new Map(d.walls.map(w=>[w.id,w])),p=new Map(d.rooms.map(w=>[w.id,w])),g=new Map;for(let w=0;w<d.openings.length;w++){let y=d.openings[w],v=`${m}.openings[${w}]`;if(!y.hostAttached||!y.wallId||!_.has(y.wallId)){t("OPENING_ORPHANED",v,`Opening "${y.id}" does not lie on any wall on floor "${d.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let E=_.get(y.wallId);y.width<.3&&t("OPENING_TOO_NARROW",v,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>E.length+.02)&&t("OPENING_OUT_OF_WALL",v,`Opening "${y.id}" ([${y.offset}, ${de(y.offset+y.width)}]m) extends past host wall "${E.id}" (length ${E.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${E.length}.`,y.id);let b=y.sillHeight+y.height;b>E.height+.05&&t("OPENING_EXCEEDS_WALL_HEIGHT",v,`Opening "${y.id}" top (${de(b)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${E.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${E.height}m.`,y.id),g.has(E.id)||g.set(E.id,[]),g.get(E.id).push({o:y,oPath:v})}for(let[w,y]of g){y.sort((v,E)=>v.o.offset-E.o.offset);for(let v=0;v<y.length-1;v++){let E=y[v],b=y[v+1];E.o.offset+E.o.width>b.o.offset+.02&&t("OVERLAPPING_OPENINGS",b.oPath,`Openings "${E.o.id}" and "${b.o.id}" overlap on wall "${w}".`,"Separate their positions or adjust their widths so they do not intersect.",b.o.id)}}for(let w=0;w<d.furniture.length;w++){let y=d.furniture[w],v=`${m}.furniture[${w}]`,E=Nn(y.type),b=y.roomId?p.get(y.roomId):d.rooms.find(R=>Dt(y.position,R.polygon,!0,.05));if(!b){t("FURNITURE_OUT_OF_BOUNDS",v,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${d.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let S=E?.mount==="wall"||E?.mount==="wall_or_surface"?.16:.08;if(!Dt(y.position,b.polygon,!0,S)){t("FURNITURE_OUTSIDE_ASSIGNED_ROOM",v,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${b.id}".`,`Move "${y.id}" inside room "${b.id}" or update its roomId.`,y.id);continue}let C=ru(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(R=>!Dt(R,b.polygon,!0,.12)).length;C>0&&i("FURNITURE_PROTRUDES_WALL",v,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${b.id}" boundary (${C}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let w=0;w<d.deviceAnchors.length;w++){let y=d.deviceAnchors[w],v=p.get(y.roomId);v&&!Dt(y.position,v.polygon,!0,.15)&&i("ANCHOR_OUTSIDE_ROOM",`${m}.deviceAnchors[${w}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${v.id}".`,`Move anchor inside room "${v.id}" or update roomId.`,y.id)}}return go(e,f)}function go(n,e){let t=n.filter(r=>r.severity==="error"),i=n.filter(r=>r.severity==="warning");return{valid:t.length===0,errorCount:t.length,warningCount:i.length,errors:t,warnings:i,issues:n,stats:e?{floors:e.floors.length,rooms:e.floors.reduce((r,s)=>r+s.rooms.length,0),walls:e.floors.reduce((r,s)=>r+s.walls.length,0),sharedWalls:e.floors.reduce((r,s)=>r+s.walls.filter(o=>o.rooms.length>1).length,0),openings:e.floors.reduce((r,s)=>r+s.openings.length,0),furniture:e.floors.reduce((r,s)=>r+s.furniture.length,0),deviceAnchors:e.floors.reduce((r,s)=>r+s.deviceAnchors.length,0),totalAreaM2:e.totalArea}:null,normalized:e}}var im=new Set(["__proto__","constructor","prototype"]);function nr(n,e=0){if(e>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(n===null||typeof n!="object")return n;if(Array.isArray(n))return n.map(i=>nr(i,e+1));let t={};for(let[i,r]of Object.entries(n))im.has(i)||i==="link"||i==="tuya"||i==="stream"||i==="bindings"||(t[i]=nr(r,e+1));return t}function du(n,e={}){if(typeof n!="string")throw new Error("JSON input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??ct.maxFileBytes;if(t>i)throw new Error(`JSON file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=JSON.parse(n)}catch(l){throw new Error(`Invalid JSON syntax: ${l.message}`)}let s=nr(r),o=e.migrateLegacy!==!1?is(s):s,a=nn(o);return{plan:o,validation:a}}function fu(n,{indent:e=2}={}){return JSON.stringify(n,null,e)+`
`}function Ru(n){return typeof n>"u"||n===null}function rm(n){return typeof n=="object"&&n!==null}function sm(n){return Array.isArray(n)?n:Ru(n)?[]:[n]}function om(n,e){var t,i,r,s;if(e)for(s=Object.keys(e),t=0,i=s.length;t<i;t+=1)r=s[t],n[r]=e[r];return n}function am(n,e){var t="",i;for(i=0;i<e;i+=1)t+=n;return t}function lm(n){return n===0&&Number.NEGATIVE_INFINITY===1/n}var cm=Ru,hm=rm,um=sm,dm=am,fm=lm,pm=om,Pt={isNothing:cm,isObject:hm,toArray:um,repeat:dm,isNegativeZero:fm,extend:pm};function Iu(n,e){var t="",i=n.reason||"(unknown reason)";return n.mark?(n.mark.name&&(t+='in "'+n.mark.name+'" '),t+="("+(n.mark.line+1)+":"+(n.mark.column+1)+")",!e&&n.mark.snippet&&(t+=`

`+n.mark.snippet),i+" "+t):i}function ss(n,e){Error.call(this),this.name="YAMLException",this.reason=n,this.mark=e,this.message=Iu(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}ss.prototype=Object.create(Error.prototype);ss.prototype.constructor=ss;ss.prototype.toString=function(e){return this.name+": "+Iu(this,e)};var Jt=ss;function $l(n,e,t,i,r){var s="",o="",a=Math.floor(r/2)-1;return i-e>a&&(s=" ... ",e=i-a+s.length),t-i>a&&(o=" ...",t=i+a-o.length),{str:s+n.slice(e,t).replace(/\t/g,"\u2192")+o,pos:i-e+s.length}}function ql(n,e){return Pt.repeat(" ",e-n.length)+n}function mm(n,e){if(e=Object.create(e||null),!n.buffer)return null;e.maxLength||(e.maxLength=79),typeof e.indent!="number"&&(e.indent=1),typeof e.linesBefore!="number"&&(e.linesBefore=3),typeof e.linesAfter!="number"&&(e.linesAfter=2);for(var t=/\r?\n|\r|\0/g,i=[0],r=[],s,o=-1;s=t.exec(n.buffer);)r.push(s.index),i.push(s.index+s[0].length),n.position<=s.index&&o<0&&(o=i.length-2);o<0&&(o=i.length-1);var a="",l,c,h=Math.min(n.line+e.linesAfter,r.length).toString().length,f=e.maxLength-(e.indent+h+3);for(l=1;l<=e.linesBefore&&!(o-l<0);l++)c=$l(n.buffer,i[o-l],r[o-l],n.position-(i[o]-i[o-l]),f),a=Pt.repeat(" ",e.indent)+ql((n.line-l+1).toString(),h)+" | "+c.str+`
`+a;for(c=$l(n.buffer,i[o],r[o],n.position,f),a+=Pt.repeat(" ",e.indent)+ql((n.line+1).toString(),h)+" | "+c.str+`
`,a+=Pt.repeat("-",e.indent+h+3+c.pos)+`^
`,l=1;l<=e.linesAfter&&!(o+l>=r.length);l++)c=$l(n.buffer,i[o+l],r[o+l],n.position-(i[o]-i[o+l]),f),a+=Pt.repeat(" ",e.indent)+ql((n.line+l+1).toString(),h)+" | "+c.str+`
`;return a.replace(/\n$/,"")}var gm=mm,_m=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],xm=["scalar","sequence","mapping"];function ym(n){var e={};return n!==null&&Object.keys(n).forEach(function(t){n[t].forEach(function(i){e[String(i)]=t})}),e}function vm(n,e){if(e=e||{},Object.keys(e).forEach(function(t){if(_m.indexOf(t)===-1)throw new Jt('Unknown option "'+t+'" is met in definition of "'+n+'" YAML type.')}),this.options=e,this.tag=n,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=ym(e.styleAliases||null),xm.indexOf(this.kind)===-1)throw new Jt('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}var kt=vm;function pu(n,e){var t=[];return n[e].forEach(function(i){var r=t.length;t.forEach(function(s,o){s.tag===i.tag&&s.kind===i.kind&&s.multi===i.multi&&(r=o)}),t[r]=i}),t}function Mm(){var n={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},e,t;function i(r){r.multi?(n.multi[r.kind].push(r),n.multi.fallback.push(r)):n[r.kind][r.tag]=n.fallback[r.tag]=r}for(e=0,t=arguments.length;e<t;e+=1)arguments[e].forEach(i);return n}function Zl(n){return this.extend(n)}Zl.prototype.extend=function(e){var t=[],i=[];if(e instanceof kt)i.push(e);else if(Array.isArray(e))i=i.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(i=i.concat(e.explicit));else throw new Jt("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(s){if(!(s instanceof kt))throw new Jt("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(s.loadKind&&s.loadKind!=="scalar")throw new Jt("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(s.multi)throw new Jt("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),i.forEach(function(s){if(!(s instanceof kt))throw new Jt("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(Zl.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(i),r.compiledImplicit=pu(r,"implicit"),r.compiledExplicit=pu(r,"explicit"),r.compiledTypeMap=Mm(r.compiledImplicit,r.compiledExplicit),r};var Pu=Zl,Lu=new kt("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),Nu=new kt("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),Du=new kt("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),Fu=new Pu({explicit:[Lu,Nu,Du]});function Sm(n){if(n===null)return!0;var e=n.length;return e===1&&n==="~"||e===4&&(n==="null"||n==="Null"||n==="NULL")}function bm(){return null}function wm(n){return n===null}var Uu=new kt("tag:yaml.org,2002:null",{kind:"scalar",resolve:Sm,construct:bm,predicate:wm,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Em(n){if(n===null)return!1;var e=n.length;return e===4&&(n==="true"||n==="True"||n==="TRUE")||e===5&&(n==="false"||n==="False"||n==="FALSE")}function Am(n){return n==="true"||n==="True"||n==="TRUE"}function Tm(n){return Object.prototype.toString.call(n)==="[object Boolean]"}var Ou=new kt("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Em,construct:Am,predicate:Tm,represent:{lowercase:function(n){return n?"true":"false"},uppercase:function(n){return n?"TRUE":"FALSE"},camelcase:function(n){return n?"True":"False"}},defaultStyle:"lowercase"});function Cm(n){return 48<=n&&n<=57||65<=n&&n<=70||97<=n&&n<=102}function Rm(n){return 48<=n&&n<=55}function Im(n){return 48<=n&&n<=57}function Pm(n){if(n===null)return!1;var e=n.length,t=0,i=!1,r;if(!e)return!1;if(r=n[t],(r==="-"||r==="+")&&(r=n[++t]),r==="0"){if(t+1===e)return!0;if(r=n[++t],r==="b"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(r!=="0"&&r!=="1")return!1;i=!0}return i&&r!=="_"}if(r==="x"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Cm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}if(r==="o"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Rm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}}if(r==="_")return!1;for(;t<e;t++)if(r=n[t],r!=="_"){if(!Im(n.charCodeAt(t)))return!1;i=!0}return!(!i||r==="_")}function Lm(n){var e=n,t=1,i;if(e.indexOf("_")!==-1&&(e=e.replace(/_/g,"")),i=e[0],(i==="-"||i==="+")&&(i==="-"&&(t=-1),e=e.slice(1),i=e[0]),e==="0")return 0;if(i==="0"){if(e[1]==="b")return t*parseInt(e.slice(2),2);if(e[1]==="x")return t*parseInt(e.slice(2),16);if(e[1]==="o")return t*parseInt(e.slice(2),8)}return t*parseInt(e,10)}function Nm(n){return Object.prototype.toString.call(n)==="[object Number]"&&n%1===0&&!Pt.isNegativeZero(n)}var Bu=new kt("tag:yaml.org,2002:int",{kind:"scalar",resolve:Pm,construct:Lm,predicate:Nm,represent:{binary:function(n){return n>=0?"0b"+n.toString(2):"-0b"+n.toString(2).slice(1)},octal:function(n){return n>=0?"0o"+n.toString(8):"-0o"+n.toString(8).slice(1)},decimal:function(n){return n.toString(10)},hexadecimal:function(n){return n>=0?"0x"+n.toString(16).toUpperCase():"-0x"+n.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Dm=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Fm(n){return!(n===null||!Dm.test(n)||n[n.length-1]==="_")}function Um(n){var e,t;return e=n.replace(/_/g,"").toLowerCase(),t=e[0]==="-"?-1:1,"+-".indexOf(e[0])>=0&&(e=e.slice(1)),e===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:e===".nan"?NaN:t*parseFloat(e,10)}var Om=/^[-+]?[0-9]+e/;function Bm(n,e){var t;if(isNaN(n))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Pt.isNegativeZero(n))return"-0.0";return t=n.toString(10),Om.test(t)?t.replace("e",".e"):t}function km(n){return Object.prototype.toString.call(n)==="[object Number]"&&(n%1!==0||Pt.isNegativeZero(n))}var ku=new kt("tag:yaml.org,2002:float",{kind:"scalar",resolve:Fm,construct:Um,predicate:km,represent:Bm,defaultStyle:"lowercase"}),zu=Fu.extend({implicit:[Uu,Ou,Bu,ku]}),Vu=zu,Hu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Gu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function zm(n){return n===null?!1:Hu.exec(n)!==null||Gu.exec(n)!==null}function Vm(n){var e,t,i,r,s,o,a,l=0,c=null,h,f,u;if(e=Hu.exec(n),e===null&&(e=Gu.exec(n)),e===null)throw new Error("Date resolve error");if(t=+e[1],i=+e[2]-1,r=+e[3],!e[4])return new Date(Date.UTC(t,i,r));if(s=+e[4],o=+e[5],a=+e[6],e[7]){for(l=e[7].slice(0,3);l.length<3;)l+="0";l=+l}return e[9]&&(h=+e[10],f=+(e[11]||0),c=(h*60+f)*6e4,e[9]==="-"&&(c=-c)),u=new Date(Date.UTC(t,i,r,s,o,a,l)),c&&u.setTime(u.getTime()-c),u}function Hm(n){return n.toISOString()}var Wu=new kt("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:zm,construct:Vm,instanceOf:Date,represent:Hm});function Gm(n){return n==="<<"||n===null}var Xu=new kt("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Gm}),ec=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Wm(n){if(n===null)return!1;var e,t,i=0,r=n.length,s=ec;for(t=0;t<r;t++)if(e=s.indexOf(n.charAt(t)),!(e>64)){if(e<0)return!1;i+=6}return i%8===0}function Xm(n){var e,t,i=n.replace(/[\r\n=]/g,""),r=i.length,s=ec,o=0,a=[];for(e=0;e<r;e++)e%4===0&&e&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|s.indexOf(i.charAt(e));return t=r%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),new Uint8Array(a)}function $m(n){var e="",t=0,i,r,s=n.length,o=ec;for(i=0;i<s;i++)i%3===0&&i&&(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]),t=(t<<8)+n[i];return r=s%3,r===0?(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]):r===2?(e+=o[t>>10&63],e+=o[t>>4&63],e+=o[t<<2&63],e+=o[64]):r===1&&(e+=o[t>>2&63],e+=o[t<<4&63],e+=o[64],e+=o[64]),e}function qm(n){return Object.prototype.toString.call(n)==="[object Uint8Array]"}var $u=new kt("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Wm,construct:Xm,predicate:qm,represent:$m}),Ym=Object.prototype.hasOwnProperty,Zm=Object.prototype.toString;function Jm(n){if(n===null)return!0;var e=[],t,i,r,s,o,a=n;for(t=0,i=a.length;t<i;t+=1){if(r=a[t],o=!1,Zm.call(r)!=="[object Object]")return!1;for(s in r)if(Ym.call(r,s))if(!o)o=!0;else return!1;if(!o)return!1;if(e.indexOf(s)===-1)e.push(s);else return!1}return!0}function Km(n){return n!==null?n:[]}var qu=new kt("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Jm,construct:Km}),jm=Object.prototype.toString;function Qm(n){if(n===null)return!0;var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1){if(i=o[e],jm.call(i)!=="[object Object]"||(r=Object.keys(i),r.length!==1))return!1;s[e]=[r[0],i[r[0]]]}return!0}function e0(n){if(n===null)return[];var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1)i=o[e],r=Object.keys(i),s[e]=[r[0],i[r[0]]];return s}var Yu=new kt("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Qm,construct:e0}),t0=Object.prototype.hasOwnProperty;function n0(n){if(n===null)return!0;var e,t=n;for(e in t)if(t0.call(t,e)&&t[e]!==null)return!1;return!0}function i0(n){return n!==null?n:{}}var Zu=new kt("tag:yaml.org,2002:set",{kind:"mapping",resolve:n0,construct:i0}),tc=Vu.extend({implicit:[Wu,Xu],explicit:[$u,qu,Yu,Zu]}),pi=Object.prototype.hasOwnProperty,_o=1,Ju=2,Ku=3,xo=4,Yl=1,r0=2,mu=3,s0=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,o0=/[\x85\u2028\u2029]/,a0=/[,\[\]\{\}]/,ju=/^(?:!|!!|![a-z\-]+!)$/i,Qu=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function gu(n){return Object.prototype.toString.call(n)}function On(n){return n===10||n===13}function Ui(n){return n===9||n===32}function rn(n){return n===9||n===32||n===10||n===13}function rr(n){return n===44||n===91||n===93||n===123||n===125}function l0(n){var e;return 48<=n&&n<=57?n-48:(e=n|32,97<=e&&e<=102?e-97+10:-1)}function c0(n){return n===120?2:n===117?4:n===85?8:0}function h0(n){return 48<=n&&n<=57?n-48:-1}function _u(n){return n===48?"\0":n===97?"\x07":n===98?"\b":n===116||n===9?"	":n===110?`
`:n===118?"\v":n===102?"\f":n===114?"\r":n===101?"\x1B":n===32?" ":n===34?'"':n===47?"/":n===92?"\\":n===78?"\x85":n===95?"\xA0":n===76?"\u2028":n===80?"\u2029":""}function u0(n){return n<=65535?String.fromCharCode(n):String.fromCharCode((n-65536>>10)+55296,(n-65536&1023)+56320)}function ed(n,e,t){e==="__proto__"?Object.defineProperty(n,e,{configurable:!0,enumerable:!0,writable:!0,value:t}):n[e]=t}var td=new Array(256),nd=new Array(256);for(Fi=0;Fi<256;Fi++)td[Fi]=_u(Fi)?1:0,nd[Fi]=_u(Fi);var Fi;function d0(n,e){this.input=n,this.filename=e.filename||null,this.schema=e.schema||tc,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=n.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function id(n,e){var t={name:n.filename,buffer:n.input.slice(0,-1),position:n.position,line:n.line,column:n.position-n.lineStart};return t.snippet=gm(t),new Jt(e,t)}function We(n,e){throw id(n,e)}function yo(n,e){n.onWarning&&n.onWarning.call(null,id(n,e))}var xu={YAML:function(e,t,i){var r,s,o;e.version!==null&&We(e,"duplication of %YAML directive"),i.length!==1&&We(e,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(i[0]),r===null&&We(e,"ill-formed argument of the YAML directive"),s=parseInt(r[1],10),o=parseInt(r[2],10),s!==1&&We(e,"unacceptable YAML version of the document"),e.version=i[0],e.checkLineBreaks=o<2,o!==1&&o!==2&&yo(e,"unsupported YAML version of the document")},TAG:function(e,t,i){var r,s;i.length!==2&&We(e,"TAG directive accepts exactly two arguments"),r=i[0],s=i[1],ju.test(r)||We(e,"ill-formed tag handle (first argument) of the TAG directive"),pi.call(e.tagMap,r)&&We(e,'there is a previously declared suffix for "'+r+'" tag handle'),Qu.test(s)||We(e,"ill-formed tag prefix (second argument) of the TAG directive");try{s=decodeURIComponent(s)}catch{We(e,"tag prefix is malformed: "+s)}e.tagMap[r]=s}};function fi(n,e,t,i){var r,s,o,a;if(e<t){if(a=n.input.slice(e,t),i)for(r=0,s=a.length;r<s;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||We(n,"expected valid JSON character");else s0.test(a)&&We(n,"the stream contains non-printable characters");n.result+=a}}function yu(n,e,t,i){var r,s,o,a;for(Pt.isObject(t)||We(n,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(t),o=0,a=r.length;o<a;o+=1)s=r[o],pi.call(e,s)||(ed(e,s,t[s]),i[s]=!0)}function sr(n,e,t,i,r,s,o,a,l){var c,h;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),c=0,h=r.length;c<h;c+=1)Array.isArray(r[c])&&We(n,"nested arrays are not supported inside keys"),typeof r=="object"&&gu(r[c])==="[object Object]"&&(r[c]="[object Object]");if(typeof r=="object"&&gu(r)==="[object Object]"&&(r="[object Object]"),r=String(r),e===null&&(e={}),i==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(c=0,h=s.length;c<h;c+=1)yu(n,e,s[c],t);else yu(n,e,s,t);else!n.json&&!pi.call(t,r)&&pi.call(e,r)&&(n.line=o||n.line,n.lineStart=a||n.lineStart,n.position=l||n.position,We(n,"duplicated mapping key")),ed(e,r,s),delete t[r];return e}function nc(n){var e;e=n.input.charCodeAt(n.position),e===10?n.position++:e===13?(n.position++,n.input.charCodeAt(n.position)===10&&n.position++):We(n,"a line break is expected"),n.line+=1,n.lineStart=n.position,n.firstTabInLine=-1}function Rt(n,e,t){for(var i=0,r=n.input.charCodeAt(n.position);r!==0;){for(;Ui(r);)r===9&&n.firstTabInLine===-1&&(n.firstTabInLine=n.position),r=n.input.charCodeAt(++n.position);if(e&&r===35)do r=n.input.charCodeAt(++n.position);while(r!==10&&r!==13&&r!==0);if(On(r))for(nc(n),r=n.input.charCodeAt(n.position),i++,n.lineIndent=0;r===32;)n.lineIndent++,r=n.input.charCodeAt(++n.position);else break}return t!==-1&&i!==0&&n.lineIndent<t&&yo(n,"deficient indentation"),i}function So(n){var e=n.position,t;return t=n.input.charCodeAt(e),!!((t===45||t===46)&&t===n.input.charCodeAt(e+1)&&t===n.input.charCodeAt(e+2)&&(e+=3,t=n.input.charCodeAt(e),t===0||rn(t)))}function ic(n,e){e===1?n.result+=" ":e>1&&(n.result+=Pt.repeat(`
`,e-1))}function f0(n,e,t){var i,r,s,o,a,l,c,h,f=n.kind,u=n.result,d;if(d=n.input.charCodeAt(n.position),rn(d)||rr(d)||d===35||d===38||d===42||d===33||d===124||d===62||d===39||d===34||d===37||d===64||d===96||(d===63||d===45)&&(r=n.input.charCodeAt(n.position+1),rn(r)||t&&rr(r)))return!1;for(n.kind="scalar",n.result="",s=o=n.position,a=!1;d!==0;){if(d===58){if(r=n.input.charCodeAt(n.position+1),rn(r)||t&&rr(r))break}else if(d===35){if(i=n.input.charCodeAt(n.position-1),rn(i))break}else{if(n.position===n.lineStart&&So(n)||t&&rr(d))break;if(On(d))if(l=n.line,c=n.lineStart,h=n.lineIndent,Rt(n,!1,-1),n.lineIndent>=e){a=!0,d=n.input.charCodeAt(n.position);continue}else{n.position=o,n.line=l,n.lineStart=c,n.lineIndent=h;break}}a&&(fi(n,s,o,!1),ic(n,n.line-l),s=o=n.position,a=!1),Ui(d)||(o=n.position+1),d=n.input.charCodeAt(++n.position)}return fi(n,s,o,!1),n.result?!0:(n.kind=f,n.result=u,!1)}function p0(n,e){var t,i,r;if(t=n.input.charCodeAt(n.position),t!==39)return!1;for(n.kind="scalar",n.result="",n.position++,i=r=n.position;(t=n.input.charCodeAt(n.position))!==0;)if(t===39)if(fi(n,i,n.position,!0),t=n.input.charCodeAt(++n.position),t===39)i=n.position,n.position++,r=n.position;else return!0;else On(t)?(fi(n,i,r,!0),ic(n,Rt(n,!1,e)),i=r=n.position):n.position===n.lineStart&&So(n)?We(n,"unexpected end of the document within a single quoted scalar"):(n.position++,r=n.position);We(n,"unexpected end of the stream within a single quoted scalar")}function m0(n,e){var t,i,r,s,o,a;if(a=n.input.charCodeAt(n.position),a!==34)return!1;for(n.kind="scalar",n.result="",n.position++,t=i=n.position;(a=n.input.charCodeAt(n.position))!==0;){if(a===34)return fi(n,t,n.position,!0),n.position++,!0;if(a===92){if(fi(n,t,n.position,!0),a=n.input.charCodeAt(++n.position),On(a))Rt(n,!1,e);else if(a<256&&td[a])n.result+=nd[a],n.position++;else if((o=c0(a))>0){for(r=o,s=0;r>0;r--)a=n.input.charCodeAt(++n.position),(o=l0(a))>=0?s=(s<<4)+o:We(n,"expected hexadecimal character");n.result+=u0(s),n.position++}else We(n,"unknown escape sequence");t=i=n.position}else On(a)?(fi(n,t,i,!0),ic(n,Rt(n,!1,e)),t=i=n.position):n.position===n.lineStart&&So(n)?We(n,"unexpected end of the document within a double quoted scalar"):(n.position++,i=n.position)}We(n,"unexpected end of the stream within a double quoted scalar")}function g0(n,e){var t=!0,i,r,s,o=n.tag,a,l=n.anchor,c,h,f,u,d,m=Object.create(null),_,p,g,w;if(w=n.input.charCodeAt(n.position),w===91)h=93,d=!1,a=[];else if(w===123)h=125,d=!0,a={};else return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=a),w=n.input.charCodeAt(++n.position);w!==0;){if(Rt(n,!0,e),w=n.input.charCodeAt(n.position),w===h)return n.position++,n.tag=o,n.anchor=l,n.kind=d?"mapping":"sequence",n.result=a,!0;t?w===44&&We(n,"expected the node content, but found ','"):We(n,"missed comma between flow collection entries"),p=_=g=null,f=u=!1,w===63&&(c=n.input.charCodeAt(n.position+1),rn(c)&&(f=u=!0,n.position++,Rt(n,!0,e))),i=n.line,r=n.lineStart,s=n.position,or(n,e,_o,!1,!0),p=n.tag,_=n.result,Rt(n,!0,e),w=n.input.charCodeAt(n.position),(u||n.line===i)&&w===58&&(f=!0,w=n.input.charCodeAt(++n.position),Rt(n,!0,e),or(n,e,_o,!1,!0),g=n.result),d?sr(n,a,m,p,_,g,i,r,s):f?a.push(sr(n,null,m,p,_,g,i,r,s)):a.push(_),Rt(n,!0,e),w=n.input.charCodeAt(n.position),w===44?(t=!0,w=n.input.charCodeAt(++n.position)):t=!1}We(n,"unexpected end of the stream within a flow collection")}function _0(n,e){var t,i,r=Yl,s=!1,o=!1,a=e,l=0,c=!1,h,f;if(f=n.input.charCodeAt(n.position),f===124)i=!1;else if(f===62)i=!0;else return!1;for(n.kind="scalar",n.result="";f!==0;)if(f=n.input.charCodeAt(++n.position),f===43||f===45)Yl===r?r=f===43?mu:r0:We(n,"repeat of a chomping mode identifier");else if((h=h0(f))>=0)h===0?We(n,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?We(n,"repeat of an indentation width identifier"):(a=e+h-1,o=!0);else break;if(Ui(f)){do f=n.input.charCodeAt(++n.position);while(Ui(f));if(f===35)do f=n.input.charCodeAt(++n.position);while(!On(f)&&f!==0)}for(;f!==0;){for(nc(n),n.lineIndent=0,f=n.input.charCodeAt(n.position);(!o||n.lineIndent<a)&&f===32;)n.lineIndent++,f=n.input.charCodeAt(++n.position);if(!o&&n.lineIndent>a&&(a=n.lineIndent),On(f)){l++;continue}if(n.lineIndent<a){r===mu?n.result+=Pt.repeat(`
`,s?1+l:l):r===Yl&&s&&(n.result+=`
`);break}for(i?Ui(f)?(c=!0,n.result+=Pt.repeat(`
`,s?1+l:l)):c?(c=!1,n.result+=Pt.repeat(`
`,l+1)):l===0?s&&(n.result+=" "):n.result+=Pt.repeat(`
`,l):n.result+=Pt.repeat(`
`,s?1+l:l),s=!0,o=!0,l=0,t=n.position;!On(f)&&f!==0;)f=n.input.charCodeAt(++n.position);fi(n,t,n.position,!1)}return!0}function vu(n,e){var t,i=n.tag,r=n.anchor,s=[],o,a=!1,l;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=s),l=n.input.charCodeAt(n.position);l!==0&&(n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,We(n,"tab characters must not be used in indentation")),!(l!==45||(o=n.input.charCodeAt(n.position+1),!rn(o))));){if(a=!0,n.position++,Rt(n,!0,-1)&&n.lineIndent<=e){s.push(null),l=n.input.charCodeAt(n.position);continue}if(t=n.line,or(n,e,Ku,!1,!0),s.push(n.result),Rt(n,!0,-1),l=n.input.charCodeAt(n.position),(n.line===t||n.lineIndent>e)&&l!==0)We(n,"bad indentation of a sequence entry");else if(n.lineIndent<e)break}return a?(n.tag=i,n.anchor=r,n.kind="sequence",n.result=s,!0):!1}function x0(n,e,t){var i,r,s,o,a,l,c=n.tag,h=n.anchor,f={},u=Object.create(null),d=null,m=null,_=null,p=!1,g=!1,w;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=f),w=n.input.charCodeAt(n.position);w!==0;){if(!p&&n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,We(n,"tab characters must not be used in indentation")),i=n.input.charCodeAt(n.position+1),s=n.line,(w===63||w===58)&&rn(i))w===63?(p&&(sr(n,f,u,d,m,null,o,a,l),d=m=_=null),g=!0,p=!0,r=!0):p?(p=!1,r=!0):We(n,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),n.position+=1,w=i;else{if(o=n.line,a=n.lineStart,l=n.position,!or(n,t,Ju,!1,!0))break;if(n.line===s){for(w=n.input.charCodeAt(n.position);Ui(w);)w=n.input.charCodeAt(++n.position);if(w===58)w=n.input.charCodeAt(++n.position),rn(w)||We(n,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(sr(n,f,u,d,m,null,o,a,l),d=m=_=null),g=!0,p=!1,r=!1,d=n.tag,m=n.result;else if(g)We(n,"can not read an implicit mapping pair; a colon is missed");else return n.tag=c,n.anchor=h,!0}else if(g)We(n,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.tag=c,n.anchor=h,!0}if((n.line===s||n.lineIndent>e)&&(p&&(o=n.line,a=n.lineStart,l=n.position),or(n,e,xo,!0,r)&&(p?m=n.result:_=n.result),p||(sr(n,f,u,d,m,_,o,a,l),d=m=_=null),Rt(n,!0,-1),w=n.input.charCodeAt(n.position)),(n.line===s||n.lineIndent>e)&&w!==0)We(n,"bad indentation of a mapping entry");else if(n.lineIndent<e)break}return p&&sr(n,f,u,d,m,null,o,a,l),g&&(n.tag=c,n.anchor=h,n.kind="mapping",n.result=f),g}function y0(n){var e,t=!1,i=!1,r,s,o;if(o=n.input.charCodeAt(n.position),o!==33)return!1;if(n.tag!==null&&We(n,"duplication of a tag property"),o=n.input.charCodeAt(++n.position),o===60?(t=!0,o=n.input.charCodeAt(++n.position)):o===33?(i=!0,r="!!",o=n.input.charCodeAt(++n.position)):r="!",e=n.position,t){do o=n.input.charCodeAt(++n.position);while(o!==0&&o!==62);n.position<n.length?(s=n.input.slice(e,n.position),o=n.input.charCodeAt(++n.position)):We(n,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!rn(o);)o===33&&(i?We(n,"tag suffix cannot contain exclamation marks"):(r=n.input.slice(e-1,n.position+1),ju.test(r)||We(n,"named tag handle cannot contain such characters"),i=!0,e=n.position+1)),o=n.input.charCodeAt(++n.position);s=n.input.slice(e,n.position),a0.test(s)&&We(n,"tag suffix cannot contain flow indicator characters")}s&&!Qu.test(s)&&We(n,"tag name cannot contain such characters: "+s);try{s=decodeURIComponent(s)}catch{We(n,"tag name is malformed: "+s)}return t?n.tag=s:pi.call(n.tagMap,r)?n.tag=n.tagMap[r]+s:r==="!"?n.tag="!"+s:r==="!!"?n.tag="tag:yaml.org,2002:"+s:We(n,'undeclared tag handle "'+r+'"'),!0}function v0(n){var e,t;if(t=n.input.charCodeAt(n.position),t!==38)return!1;for(n.anchor!==null&&We(n,"duplication of an anchor property"),t=n.input.charCodeAt(++n.position),e=n.position;t!==0&&!rn(t)&&!rr(t);)t=n.input.charCodeAt(++n.position);return n.position===e&&We(n,"name of an anchor node must contain at least one character"),n.anchor=n.input.slice(e,n.position),!0}function M0(n){var e,t,i;if(i=n.input.charCodeAt(n.position),i!==42)return!1;for(i=n.input.charCodeAt(++n.position),e=n.position;i!==0&&!rn(i)&&!rr(i);)i=n.input.charCodeAt(++n.position);return n.position===e&&We(n,"name of an alias node must contain at least one character"),t=n.input.slice(e,n.position),pi.call(n.anchorMap,t)||We(n,'unidentified alias "'+t+'"'),n.result=n.anchorMap[t],Rt(n,!0,-1),!0}function or(n,e,t,i,r){var s,o,a,l=1,c=!1,h=!1,f,u,d,m,_,p;if(n.listener!==null&&n.listener("open",n),n.tag=null,n.anchor=null,n.kind=null,n.result=null,s=o=a=xo===t||Ku===t,i&&Rt(n,!0,-1)&&(c=!0,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)),l===1)for(;y0(n)||v0(n);)Rt(n,!0,-1)?(c=!0,a=s,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)):a=!1;if(a&&(a=c||r),(l===1||xo===t)&&(_o===t||Ju===t?_=e:_=e+1,p=n.position-n.lineStart,l===1?a&&(vu(n,p)||x0(n,p,_))||g0(n,_)?h=!0:(o&&_0(n,_)||p0(n,_)||m0(n,_)?h=!0:M0(n)?(h=!0,(n.tag!==null||n.anchor!==null)&&We(n,"alias node should not have any properties")):f0(n,_,_o===t)&&(h=!0,n.tag===null&&(n.tag="?")),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):l===0&&(h=a&&vu(n,p))),n.tag===null)n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);else if(n.tag==="?"){for(n.result!==null&&n.kind!=="scalar"&&We(n,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+n.kind+'"'),f=0,u=n.implicitTypes.length;f<u;f+=1)if(m=n.implicitTypes[f],m.resolve(n.result)){n.result=m.construct(n.result),n.tag=m.tag,n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);break}}else if(n.tag!=="!"){if(pi.call(n.typeMap[n.kind||"fallback"],n.tag))m=n.typeMap[n.kind||"fallback"][n.tag];else for(m=null,d=n.typeMap.multi[n.kind||"fallback"],f=0,u=d.length;f<u;f+=1)if(n.tag.slice(0,d[f].tag.length)===d[f].tag){m=d[f];break}m||We(n,"unknown tag !<"+n.tag+">"),n.result!==null&&m.kind!==n.kind&&We(n,"unacceptable node kind for !<"+n.tag+'> tag; it should be "'+m.kind+'", not "'+n.kind+'"'),m.resolve(n.result,n.tag)?(n.result=m.construct(n.result,n.tag),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):We(n,"cannot resolve a node with !<"+n.tag+"> explicit tag")}return n.listener!==null&&n.listener("close",n),n.tag!==null||n.anchor!==null||h}function S0(n){var e=n.position,t,i,r,s=!1,o;for(n.version=null,n.checkLineBreaks=n.legacy,n.tagMap=Object.create(null),n.anchorMap=Object.create(null);(o=n.input.charCodeAt(n.position))!==0&&(Rt(n,!0,-1),o=n.input.charCodeAt(n.position),!(n.lineIndent>0||o!==37));){for(s=!0,o=n.input.charCodeAt(++n.position),t=n.position;o!==0&&!rn(o);)o=n.input.charCodeAt(++n.position);for(i=n.input.slice(t,n.position),r=[],i.length<1&&We(n,"directive name must not be less than one character in length");o!==0;){for(;Ui(o);)o=n.input.charCodeAt(++n.position);if(o===35){do o=n.input.charCodeAt(++n.position);while(o!==0&&!On(o));break}if(On(o))break;for(t=n.position;o!==0&&!rn(o);)o=n.input.charCodeAt(++n.position);r.push(n.input.slice(t,n.position))}o!==0&&nc(n),pi.call(xu,i)?xu[i](n,i,r):yo(n,'unknown document directive "'+i+'"')}if(Rt(n,!0,-1),n.lineIndent===0&&n.input.charCodeAt(n.position)===45&&n.input.charCodeAt(n.position+1)===45&&n.input.charCodeAt(n.position+2)===45?(n.position+=3,Rt(n,!0,-1)):s&&We(n,"directives end mark is expected"),or(n,n.lineIndent-1,xo,!1,!0),Rt(n,!0,-1),n.checkLineBreaks&&o0.test(n.input.slice(e,n.position))&&yo(n,"non-ASCII line breaks are interpreted as content"),n.documents.push(n.result),n.position===n.lineStart&&So(n)){n.input.charCodeAt(n.position)===46&&(n.position+=3,Rt(n,!0,-1));return}if(n.position<n.length-1)We(n,"end of the stream or a document separator is expected");else return}function rd(n,e){n=String(n),e=e||{},n.length!==0&&(n.charCodeAt(n.length-1)!==10&&n.charCodeAt(n.length-1)!==13&&(n+=`
`),n.charCodeAt(0)===65279&&(n=n.slice(1)));var t=new d0(n,e),i=n.indexOf("\0");for(i!==-1&&(t.position=i,We(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)S0(t);return t.documents}function b0(n,e,t){e!==null&&typeof e=="object"&&typeof t>"u"&&(t=e,e=null);var i=rd(n,t);if(typeof e!="function")return i;for(var r=0,s=i.length;r<s;r+=1)e(i[r])}function w0(n,e){var t=rd(n,e);if(t.length!==0){if(t.length===1)return t[0];throw new Jt("expected a single document in the stream, but found more")}}var E0=b0,A0=w0,sd={loadAll:E0,load:A0},od=Object.prototype.toString,ad=Object.prototype.hasOwnProperty,rc=65279,T0=9,os=10,C0=13,R0=32,I0=33,P0=34,Jl=35,L0=37,N0=38,D0=39,F0=42,ld=44,U0=45,vo=58,O0=61,B0=62,k0=63,z0=64,cd=91,hd=93,V0=96,ud=123,H0=124,dd=125,Wt={};Wt[0]="\\0";Wt[7]="\\a";Wt[8]="\\b";Wt[9]="\\t";Wt[10]="\\n";Wt[11]="\\v";Wt[12]="\\f";Wt[13]="\\r";Wt[27]="\\e";Wt[34]='\\"';Wt[92]="\\\\";Wt[133]="\\N";Wt[160]="\\_";Wt[8232]="\\L";Wt[8233]="\\P";var G0=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],W0=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function X0(n,e){var t,i,r,s,o,a,l;if(e===null)return{};for(t={},i=Object.keys(e),r=0,s=i.length;r<s;r+=1)o=i[r],a=String(e[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),l=n.compiledTypeMap.fallback[o],l&&ad.call(l.styleAliases,a)&&(a=l.styleAliases[a]),t[o]=a;return t}function $0(n){var e,t,i;if(e=n.toString(16).toUpperCase(),n<=255)t="x",i=2;else if(n<=65535)t="u",i=4;else if(n<=4294967295)t="U",i=8;else throw new Jt("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Pt.repeat("0",i-e.length)+e}var q0=1,as=2;function Y0(n){this.schema=n.schema||tc,this.indent=Math.max(1,n.indent||2),this.noArrayIndent=n.noArrayIndent||!1,this.skipInvalid=n.skipInvalid||!1,this.flowLevel=Pt.isNothing(n.flowLevel)?-1:n.flowLevel,this.styleMap=X0(this.schema,n.styles||null),this.sortKeys=n.sortKeys||!1,this.lineWidth=n.lineWidth||80,this.noRefs=n.noRefs||!1,this.noCompatMode=n.noCompatMode||!1,this.condenseFlow=n.condenseFlow||!1,this.quotingType=n.quotingType==='"'?as:q0,this.forceQuotes=n.forceQuotes||!1,this.replacer=typeof n.replacer=="function"?n.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Mu(n,e){for(var t=Pt.repeat(" ",e),i=0,r=-1,s="",o,a=n.length;i<a;)r=n.indexOf(`
`,i),r===-1?(o=n.slice(i),i=a):(o=n.slice(i,r+1),i=r+1),o.length&&o!==`
`&&(s+=t),s+=o;return s}function Kl(n,e){return`
`+Pt.repeat(" ",n.indent*e)}function Z0(n,e){var t,i,r;for(t=0,i=n.implicitTypes.length;t<i;t+=1)if(r=n.implicitTypes[t],r.resolve(e))return!0;return!1}function Mo(n){return n===R0||n===T0}function ls(n){return 32<=n&&n<=126||161<=n&&n<=55295&&n!==8232&&n!==8233||57344<=n&&n<=65533&&n!==rc||65536<=n&&n<=1114111}function Su(n){return ls(n)&&n!==rc&&n!==C0&&n!==os}function bu(n,e,t){var i=Su(n),r=i&&!Mo(n);return(t?i:i&&n!==ld&&n!==cd&&n!==hd&&n!==ud&&n!==dd)&&n!==Jl&&!(e===vo&&!r)||Su(e)&&!Mo(e)&&n===Jl||e===vo&&r}function J0(n){return ls(n)&&n!==rc&&!Mo(n)&&n!==U0&&n!==k0&&n!==vo&&n!==ld&&n!==cd&&n!==hd&&n!==ud&&n!==dd&&n!==Jl&&n!==N0&&n!==F0&&n!==I0&&n!==H0&&n!==O0&&n!==B0&&n!==D0&&n!==P0&&n!==L0&&n!==z0&&n!==V0}function K0(n){return!Mo(n)&&n!==vo}function rs(n,e){var t=n.charCodeAt(e),i;return t>=55296&&t<=56319&&e+1<n.length&&(i=n.charCodeAt(e+1),i>=56320&&i<=57343)?(t-55296)*1024+i-56320+65536:t}function fd(n){var e=/^\n* /;return e.test(n)}var pd=1,jl=2,md=3,gd=4,ir=5;function j0(n,e,t,i,r,s,o,a){var l,c=0,h=null,f=!1,u=!1,d=i!==-1,m=-1,_=J0(rs(n,0))&&K0(rs(n,n.length-1));if(e||o)for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=rs(n,l),!ls(c))return ir;_=_&&bu(c,h,a),h=c}else{for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=rs(n,l),c===os)f=!0,d&&(u=u||l-m-1>i&&n[m+1]!==" ",m=l);else if(!ls(c))return ir;_=_&&bu(c,h,a),h=c}u=u||d&&l-m-1>i&&n[m+1]!==" "}return!f&&!u?_&&!o&&!r(n)?pd:s===as?ir:jl:t>9&&fd(n)?ir:o?s===as?ir:jl:u?gd:md}function Q0(n,e,t,i,r){n.dump=(function(){if(e.length===0)return n.quotingType===as?'""':"''";if(!n.noCompatMode&&(G0.indexOf(e)!==-1||W0.test(e)))return n.quotingType===as?'"'+e+'"':"'"+e+"'";var s=n.indent*Math.max(1,t),o=n.lineWidth===-1?-1:Math.max(Math.min(n.lineWidth,40),n.lineWidth-s),a=i||n.flowLevel>-1&&t>=n.flowLevel;function l(c){return Z0(n,c)}switch(j0(e,a,n.indent,o,l,n.quotingType,n.forceQuotes&&!i,r)){case pd:return e;case jl:return"'"+e.replace(/'/g,"''")+"'";case md:return"|"+wu(e,n.indent)+Eu(Mu(e,s));case gd:return">"+wu(e,n.indent)+Eu(Mu(eg(e,o),s));case ir:return'"'+tg(e)+'"';default:throw new Jt("impossible error: invalid scalar style")}})()}function wu(n,e){var t=fd(n)?String(e):"",i=n[n.length-1]===`
`,r=i&&(n[n.length-2]===`
`||n===`
`),s=r?"+":i?"":"-";return t+s+`
`}function Eu(n){return n[n.length-1]===`
`?n.slice(0,-1):n}function eg(n,e){for(var t=/(\n+)([^\n]*)/g,i=(function(){var c=n.indexOf(`
`);return c=c!==-1?c:n.length,t.lastIndex=c,Au(n.slice(0,c),e)})(),r=n[0]===`
`||n[0]===" ",s,o;o=t.exec(n);){var a=o[1],l=o[2];s=l[0]===" ",i+=a+(!r&&!s&&l!==""?`
`:"")+Au(l,e),r=s}return i}function Au(n,e){if(n===""||n[0]===" ")return n;for(var t=/ [^ ]/g,i,r=0,s,o=0,a=0,l="";i=t.exec(n);)a=i.index,a-r>e&&(s=o>r?o:a,l+=`
`+n.slice(r,s),r=s+1),o=a;return l+=`
`,n.length-r>e&&o>r?l+=n.slice(r,o)+`
`+n.slice(o+1):l+=n.slice(r),l.slice(1)}function tg(n){for(var e="",t=0,i,r=0;r<n.length;t>=65536?r+=2:r++)t=rs(n,r),i=Wt[t],!i&&ls(t)?(e+=n[r],t>=65536&&(e+=n[r+1])):e+=i||$0(t);return e}function ng(n,e,t){var i="",r=n.tag,s,o,a;for(s=0,o=t.length;s<o;s+=1)a=t[s],n.replacer&&(a=n.replacer.call(t,String(s),a)),(Kn(n,e,a,!1,!1)||typeof a>"u"&&Kn(n,e,null,!1,!1))&&(i!==""&&(i+=","+(n.condenseFlow?"":" ")),i+=n.dump);n.tag=r,n.dump="["+i+"]"}function Tu(n,e,t,i){var r="",s=n.tag,o,a,l;for(o=0,a=t.length;o<a;o+=1)l=t[o],n.replacer&&(l=n.replacer.call(t,String(o),l)),(Kn(n,e+1,l,!0,!0,!1,!0)||typeof l>"u"&&Kn(n,e+1,null,!0,!0,!1,!0))&&((!i||r!=="")&&(r+=Kl(n,e)),n.dump&&os===n.dump.charCodeAt(0)?r+="-":r+="- ",r+=n.dump);n.tag=s,n.dump=r||"[]"}function ig(n,e,t){var i="",r=n.tag,s=Object.keys(t),o,a,l,c,h;for(o=0,a=s.length;o<a;o+=1)h="",i!==""&&(h+=", "),n.condenseFlow&&(h+='"'),l=s[o],c=t[l],n.replacer&&(c=n.replacer.call(t,l,c)),Kn(n,e,l,!1,!1)&&(n.dump.length>1024&&(h+="? "),h+=n.dump+(n.condenseFlow?'"':"")+":"+(n.condenseFlow?"":" "),Kn(n,e,c,!1,!1)&&(h+=n.dump,i+=h));n.tag=r,n.dump="{"+i+"}"}function rg(n,e,t,i){var r="",s=n.tag,o=Object.keys(t),a,l,c,h,f,u;if(n.sortKeys===!0)o.sort();else if(typeof n.sortKeys=="function")o.sort(n.sortKeys);else if(n.sortKeys)throw new Jt("sortKeys must be a boolean or a function");for(a=0,l=o.length;a<l;a+=1)u="",(!i||r!=="")&&(u+=Kl(n,e)),c=o[a],h=t[c],n.replacer&&(h=n.replacer.call(t,c,h)),Kn(n,e+1,c,!0,!0,!0)&&(f=n.tag!==null&&n.tag!=="?"||n.dump&&n.dump.length>1024,f&&(n.dump&&os===n.dump.charCodeAt(0)?u+="?":u+="? "),u+=n.dump,f&&(u+=Kl(n,e)),Kn(n,e+1,h,!0,f)&&(n.dump&&os===n.dump.charCodeAt(0)?u+=":":u+=": ",u+=n.dump,r+=u));n.tag=s,n.dump=r||"{}"}function Cu(n,e,t){var i,r,s,o,a,l;for(r=t?n.explicitTypes:n.implicitTypes,s=0,o=r.length;s<o;s+=1)if(a=r[s],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof e=="object"&&e instanceof a.instanceOf)&&(!a.predicate||a.predicate(e))){if(t?a.multi&&a.representName?n.tag=a.representName(e):n.tag=a.tag:n.tag="?",a.represent){if(l=n.styleMap[a.tag]||a.defaultStyle,od.call(a.represent)==="[object Function]")i=a.represent(e,l);else if(ad.call(a.represent,l))i=a.represent[l](e,l);else throw new Jt("!<"+a.tag+'> tag resolver accepts not "'+l+'" style');n.dump=i}return!0}return!1}function Kn(n,e,t,i,r,s,o){n.tag=null,n.dump=t,Cu(n,t,!1)||Cu(n,t,!0);var a=od.call(n.dump),l=i,c;i&&(i=n.flowLevel<0||n.flowLevel>e);var h=a==="[object Object]"||a==="[object Array]",f,u;if(h&&(f=n.duplicates.indexOf(t),u=f!==-1),(n.tag!==null&&n.tag!=="?"||u||n.indent!==2&&e>0)&&(r=!1),u&&n.usedDuplicates[f])n.dump="*ref_"+f;else{if(h&&u&&!n.usedDuplicates[f]&&(n.usedDuplicates[f]=!0),a==="[object Object]")i&&Object.keys(n.dump).length!==0?(rg(n,e,n.dump,r),u&&(n.dump="&ref_"+f+n.dump)):(ig(n,e,n.dump),u&&(n.dump="&ref_"+f+" "+n.dump));else if(a==="[object Array]")i&&n.dump.length!==0?(n.noArrayIndent&&!o&&e>0?Tu(n,e-1,n.dump,r):Tu(n,e,n.dump,r),u&&(n.dump="&ref_"+f+n.dump)):(ng(n,e,n.dump),u&&(n.dump="&ref_"+f+" "+n.dump));else if(a==="[object String]")n.tag!=="?"&&Q0(n,n.dump,e,s,l);else{if(a==="[object Undefined]")return!1;if(n.skipInvalid)return!1;throw new Jt("unacceptable kind of an object to dump "+a)}n.tag!==null&&n.tag!=="?"&&(c=encodeURI(n.tag[0]==="!"?n.tag.slice(1):n.tag).replace(/!/g,"%21"),n.tag[0]==="!"?c="!"+c:c.slice(0,18)==="tag:yaml.org,2002:"?c="!!"+c.slice(18):c="!<"+c+">",n.dump=c+" "+n.dump)}return!0}function sg(n,e){var t=[],i=[],r,s;for(Ql(n,t,i),r=0,s=i.length;r<s;r+=1)e.duplicates.push(t[i[r]]);e.usedDuplicates=new Array(s)}function Ql(n,e,t){var i,r,s;if(n!==null&&typeof n=="object")if(r=e.indexOf(n),r!==-1)t.indexOf(r)===-1&&t.push(r);else if(e.push(n),Array.isArray(n))for(r=0,s=n.length;r<s;r+=1)Ql(n[r],e,t);else for(i=Object.keys(n),r=0,s=i.length;r<s;r+=1)Ql(n[i[r]],e,t)}function og(n,e){e=e||{};var t=new Y0(e);t.noRefs||sg(n,t);var i=n;return t.replacer&&(i=t.replacer.call({"":i},"",i)),Kn(t,0,i,!0,!0)?t.dump+`
`:""}var ag=og,lg={dump:ag};function sc(n,e){return function(){throw new Error("Function yaml."+n+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var cg=kt,hg=Pu,ug=Fu,dg=zu,fg=Vu,pg=tc,mg=sd.load,gg=sd.loadAll,_g=lg.dump,xg=Jt,yg={binary:$u,float:ku,map:Du,null:Uu,pairs:Yu,set:Zu,timestamp:Wu,bool:Ou,int:Bu,merge:Xu,omap:qu,seq:Nu,str:Lu},vg=sc("safeLoad","load"),Mg=sc("safeLoadAll","loadAll"),Sg=sc("safeDump","dump"),cs={Type:cg,Schema:hg,FAILSAFE_SCHEMA:ug,JSON_SCHEMA:dg,CORE_SCHEMA:fg,DEFAULT_SCHEMA:pg,load:mg,loadAll:gg,dump:_g,YAMLException:xg,types:yg,safeLoad:vg,safeLoadAll:Mg,safeDump:Sg};function bg(n,e={}){if(typeof n!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??ct.maxFileBytes;if(t>i)throw new Error(`YAML file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=cs.load(n,{schema:cs.JSON_SCHEMA})}catch(l){throw new Error(`Invalid YAML syntax: ${l.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let s=nr(r),o=e.migrateLegacy!==!1?is(s):s,a=nn(o);return{plan:o,validation:a}}function _d(n){return cs.dump(n,{schema:cs.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function xd(n,e={}){if(typeof n!="string")throw new Error("Plan input must be a string.");let t=n.trim();if(t.startsWith("{"))try{let r=JSON.parse(t),s=nr(r),o=e.migrateLegacy!==!1?is(s):s;return{format:"json",plan:o,validation:nn(o)}}catch{}return{format:"yaml",...bg(n,e)}}var Qd=0,Xc=1,ef=2;var Ys=1,Da=2,Vr=3,Xn=0,en=1,$n=2,qn=0,Hr=1,$c=2,qc=3,Yc=4,tf=5;var Xi=100,nf=101,rf=102,sf=103,of=104,af=200,lf=201,cf=202,hf=203,Zc=204,Jc=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,_f=212,xf=213,yf=214,Ko=0,jo=1,Qo=2,br=3,ea=4,ta=5,na=6,ia=7,Kc=0,vf=1,Mf=2,Tn=0,jc=1,Qc=2,eh=3,Zs=4,th=5,nh=6,ih=7;var rh=300,Ai=301,$i=302,Fa=303,Ua=304,Js=306,wr=1e3,kn=1001,ra=1002,Ut=1003,Sf=1004;var Ks=1005;var Vt=1006,Oa=1007;var Ti=1008;var an=1009,sh=1010,oh=1011,Gr=1012,Ba=1013,Cn=1014,Rn=1015,In=1016,ka=1017,za=1018,Wr=1020,ah=35902,lh=35899,ch=1021,hh=1022,yn=1023,Vn=1026,Ci=1027,uh=1028,Va=1029,Ri=1030,Ha=1031;var Ga=1033,js=33776,Qs=33777,eo=33778,to=33779,Wa=35840,Xa=35841,$a=35842,qa=35843,Ya=36196,Za=37492,Ja=37496,Ka=37488,ja=37489,no=37490,Qa=37491,el=37808,tl=37809,nl=37810,il=37811,rl=37812,sl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,io=36285,yl=36286;var ys=2300,sa=2301,Zo=2302,Lc=2303,Nc=2400,Dc=2401,Fc=2402;var bf=3200;var vl=0,wf=1,li="",jt="srgb",vs="srgb-linear",Ms="linear",dt="srgb";var Jo=7680;var Ef=519,Af=512,Tf=513,Cf=514,Ml=515,Rf=516,If=517,Sl=518,Pf=519,Lf=35044;var dh="300 es",An=2e3,Er=2001;function wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=Ss("canvas");return n.style.display="block",n}var yd={},Ar=null;function fh(...n){let e="THREE."+n.shift();Ar?Ar("log",e,...n):console.log(e,...n)}function Df(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Df(n);let e="THREE."+n.shift();if(Ar)Ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Df(n);let e="THREE."+n.shift();if(Ar)Ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vi(...n){let e=n.join(" ");e in yd||(yd[e]=!0,qe(...n))}function Ff(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Uf={[Ko]:jo,[Qo]:na,[ea]:ia,[br]:ta,[jo]:Ko,[na]:Qo,[ia]:ea,[ta]:br},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,Mr=Math.PI/180,Tr=180/Math.PI;function qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function Ag(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Tg(n,e,t){return n!==e?(t-n)/(e-n):0}function gs(n,e,t){return(1-t)*n+t*e}function Cg(n,e,t,i){return gs(n,e,1-Math.exp(-t*i))}function Rg(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function Ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ng(n,e){return n+Math.random()*(e-n)}function Dg(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(vd=n);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(n){return n*Mr}function Og(n){return n*Tr}function Bg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),u=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ii={DEG2RAD:Mr,RAD2DEG:Tr,generateUUID:qi,clamp:it,euclideanModulo:ph,mapLinear:Ag,inverseLerp:Tg,lerp:gs,damp:Cg,pingpong:Rg,smoothstep:Ig,smootherstep:Pg,randInt:Lg,randFloat:Ng,randFloatSpread:Dg,seededRandom:Fg,degToRad:Ug,radToDeg:Og,isPowerOfTwo:Bg,ceilPowerOfTwo:kg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Vg,normalize:Kt,denormalize:vr},Me=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*_;p<0&&(u=-u,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let w=Math.acos(p),y=Math.sin(w);g=Math.sin(g*w)/y,a=Math.sin(a*w)/y,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new N,Md=new Gn,Ze=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],_=r[0],p=r[3],g=r[6],w=r[1],y=r[4],v=r[7],E=r[2],b=r[5],S=r[8];return s[0]=o*_+a*w+l*E,s[3]=o*p+a*y+l*b,s[6]=o*g+a*v+l*S,s[1]=c*_+h*w+f*E,s[4]=c*p+h*y+f*b,s[7]=c*g+h*v+f*S,s[2]=u*_+d*w+m*E,s[5]=u*p+d*y+m*b,s[8]=u*g+d*v+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,m=t*f+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Ze,Sd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hg(){let n={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vs]:{primaries:e,whitePoint:i,transfer:Ms,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var ot=Hg();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=Ss("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ri(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gg=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lc(r[o].image)):s.push(lc(r[o]))}else s=lc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Wg=0,cc=new N,Qt=class n extends Hn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kn,r=kn,s=Vt,o=Ti,a=yn,l=an,c=n.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=qi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=rh;Qt.DEFAULT_ANISOTROPY=1;var Et=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,E=(g+1)/2,b=(h+u)/4,S=(f+_)/4,x=(m+p)/4;return y>v&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=b/i,s=S/i):v>E?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=b/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=S/s,r=x/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends Hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new Qt(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends aa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bs=class extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,h,f,u,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,d,m,_,p)}set(e,t,i,r,s,o,a,l,c,h,f,u,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;t[0]=u+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-_*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,$g)}lookAt(e,t,i){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),mi.crossVectors(i,ln),mi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),mi.crossVectors(i,ln)),mi.normalize(),bo.crossVectors(ln,mi),r[0]=mi.x,r[4]=bo.x,r[8]=ln.x,r[1]=mi.y,r[5]=bo.y,r[9]=ln.y,r[2]=mi.z,r[6]=bo.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],w=i[3],y=i[7],v=i[11],E=i[15],b=r[0],S=r[4],x=r[8],C=r[12],R=r[1],L=r[5],O=r[9],B=r[13],T=r[2],D=r[6],z=r[10],W=r[14],oe=r[3],$=r[7],Q=r[11],ne=r[15];return s[0]=o*b+a*R+l*T+c*oe,s[4]=o*S+a*L+l*D+c*$,s[8]=o*x+a*O+l*z+c*Q,s[12]=o*C+a*B+l*W+c*ne,s[1]=h*b+f*R+u*T+d*oe,s[5]=h*S+f*L+u*D+d*$,s[9]=h*x+f*O+u*z+d*Q,s[13]=h*C+f*B+u*W+d*ne,s[2]=m*b+_*R+p*T+g*oe,s[6]=m*S+_*L+p*D+g*$,s[10]=m*x+_*O+p*z+g*Q,s[14]=m*C+_*B+p*W+g*ne,s[3]=w*b+y*R+v*T+E*oe,s[7]=w*S+y*L+v*D+E*$,s[11]=w*x+y*O+v*z+E*Q,s[15]=w*C+y*B+v*W+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],w=l*d-c*u,y=a*d-c*f,v=a*u-l*f,E=o*d-c*h,b=o*u-l*h,S=o*f-a*h;return t*(_*w-p*y+g*v)-i*(m*w-p*E+g*b)+r*(m*y-_*E+g*S)-s*(m*v-_*b+p*S)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],w=t*a-i*o,y=t*l-r*o,v=t*c-s*o,E=i*l-r*a,b=i*c-s*a,S=r*c-s*l,x=h*_-f*m,C=h*p-u*m,R=h*g-d*m,L=f*p-u*_,O=f*g-d*_,B=u*g-d*p,T=w*B-y*O+v*L+E*R-b*C+S*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=(a*B-l*O+c*L)*D,e[1]=(r*O-i*B-s*L)*D,e[2]=(_*S-p*b+g*E)*D,e[3]=(u*b-f*S-d*E)*D,e[4]=(l*R-o*B-c*C)*D,e[5]=(t*B-r*R+s*C)*D,e[6]=(p*v-m*S-g*y)*D,e[7]=(h*S-u*v+d*y)*D,e[8]=(o*O-a*R+c*x)*D,e[9]=(i*R-t*O-s*x)*D,e[10]=(m*b-_*v+g*w)*D,e[11]=(f*v-h*b-d*w)*D,e[12]=(a*C-o*L-l*x)*D,e[13]=(t*L-i*C+r*x)*D,e[14]=(_*y-m*E-p*w)*D,e[15]=(h*E-f*y+u*w)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,m=s*f,_=o*h,p=o*f,g=a*f,w=l*c,y=l*h,v=l*f,E=i.x,b=i.y,S=i.z;return r[0]=(1-(_+g))*E,r[1]=(d+v)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(d-v)*b,r[5]=(1-(u+g))*b,r[6]=(p+w)*b,r[7]=0,r[8]=(m+y)*S,r[9]=(p-w)*S,r[10]=(1-(u+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),l=lr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),bn.copy(this);let c=1/o,h=1/a,f=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=An,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===An)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Er)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=An,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===An)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Er)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new N,bn=new yt,Xg=new N(0,0,0),$g=new N(1,1,1),mi=new N,bo=new N,ln=new N,wd=new yt,Ed=new Gn,si=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,Ad=new N,cr=new Gn,jn=new yt,wo=new N,hs=new N,Yg=new N,Zg=new Gn,Td=new N(1,0,0),Cd=new N(0,1,0),Rd=new N(0,0,1),Id={type:"added"},Jg={type:"removed"},hr={type:"childadded",child:null},hc={type:"childremoved",child:null},Ht=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new si,i=new Gn,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ze}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(hs,wo,this.up):jn.lookAt(wo,hs,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(jn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),hr.child=e,this.dispatchEvent(hr),hr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jg),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=ph(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=uc(o,s,e+1/3),this.g=uc(o,s,e),this.b=uc(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=Of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return ot.workingToColorSpace($t.copy(this),e),Math.round(it($t.r*255,0,255))*65536+Math.round(it($t.g*255,0,255))*256+Math.round(it($t.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=jt){ot.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Eo);let i=gs(gi.h,Eo.h,t),r=gs(gi.s,Eo.s,t),s=gs(gi.l,Eo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Je;Je.NAMES=Of;var ws=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new N,Qn=new N,dc=new N,ei=new N,ur=new N,dr=new N,Pd=new N,fc=new N,pc=new N,mc=new N,gc=new Et,_c=new Et,xc=new Et,ii=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wn.subVectors(r,t),Qn.subVectors(i,t),dc.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(Qn),l=wn.dot(dc),c=Qn.dot(Qn),h=Qn.dot(dc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gc,s.x),o.addScaledVector(_c,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(e,t,i,r){return wn.subVectors(i,t),Qn.subVectors(e,t),wn.cross(Qn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),wn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ur.subVectors(r,i),dr.subVectors(s,i),fc.subVectors(e,i);let l=ur.dot(fc),c=dr.dot(fc);if(l<=0&&c<=0)return t.copy(i);pc.subVectors(e,r);let h=ur.dot(pc),f=dr.dot(pc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ur,o);mc.subVectors(e,s);let d=ur.dot(mc),m=dr.dot(mc);if(m>=0&&d<=m)return t.copy(s);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(dr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Pd.subVectors(s,r),a=(f-h)/(f-h+(d-m)),t.copy(r).addScaledVector(Pd,a);let g=1/(p+_+u);return o=_*g,a=u*g,t.copy(i).addScaledVector(ur,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),To.subVectors(this.max,us),fr.subVectors(e.a,us),pr.subVectors(e.b,us),mr.subVectors(e.c,us),_i.subVectors(pr,fr),xi.subVectors(mr,pr),Oi.subVectors(fr,mr);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!yc(t,fr,pr,mr,To)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,fr,pr,mr,To))?!1:(Co.crossVectors(_i,xi),t=[Co.x,Co.y,Co.z],yc(t,fr,pr,mr,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,Ao=new Wn,fr=new N,pr=new N,mr=new N,_i=new N,xi=new N,Oi=new N,us=new N,To=new N,Co=new N,Bi=new N;function yc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Bi.fromArray(n,s);let a=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var It=new N,Ro=new Me,jg=0,xn=class extends Hn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Es=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var As=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qg=new Wn,ds=new N,vc=new N,Hi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ds,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(vc)),this.expandByPoint(ds.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e_=0,_n=new yt,Mc=new Ht,gr=new N,cn=new Wn,fs=new Wn,Ft=new N,Ot=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?As:Es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(cn.min,fs.min),cn.expandByPoint(Ft),Ft.addVectors(cn.max,fs.max),cn.expandByPoint(Ft)):(cn.expandByPoint(fs.min),cn.expandByPoint(fs.max))}cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ft.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(e,c),Ft.add(gr)),r=Math.max(r,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new N,l[x]=new N;let c=new N,h=new N,f=new N,u=new Me,d=new Me,m=new Me,_=new N,p=new N;function g(x,C,R){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),u.fromBufferAttribute(s,x),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,R),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(L),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[x].add(_),a[C].add(_),a[R].add(_),l[x].add(p),l[C].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,C=w.length;x<C;++x){let R=w[x],L=R.start,O=R.count;for(let B=L,T=L+O;B<T;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new N,v=new N,E=new N,b=new N;function S(x){E.fromBufferAttribute(r,x),b.copy(E);let C=a[x];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),v.crossVectors(b,C);let L=v.dot(l[x])<0?-1:1;o.setXYZW(x,y.x,y.y,y.z,L)}for(let x=0,C=w.length;x<C;++x){let R=w[x],L=R.start,O=R.count;for(let B=L,T=L+O;B<T;B+=3)S(e.getX(B+0)),S(e.getX(B+1)),S(e.getX(B+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new xn(u,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new N,t_=new N,n_=new Ze,hn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sc.subVectors(i,t).cross(t_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n_.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i_=0,oi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Hr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ni=new N,bc=new N,Io=new N,Po=new N,Pr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(bc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Po.dot(this.direction),l=-Po.dot(Io),c=Po.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(bc).addScaledVector(Io,u),d}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=i.x-o.x,w=i.y-o.y,y=i.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),S,x,C,R,L,O,B,T,D,z,W,oe;if(v>=E&&v>=b?(C=l,O=f,D=m,oe=g,l>=0?(S=c,x=h,R=u,L=d,B=_,T=p,z=w,W=y):(S=h,x=c,R=d,L=u,B=p,T=_,z=y,W=w)):E>=b?(C=c,O=u,D=_,oe=w,c>=0?(S=h,x=l,R=d,L=f,B=p,T=m,z=y,W=g):(S=l,x=h,R=f,L=d,B=m,T=p,z=g,W=y)):(C=h,O=d,D=p,oe=y,h>=0?(S=l,x=c,R=f,L=u,B=m,T=_,z=g,W=w):(S=c,x=l,R=u,L=f,B=_,T=m,z=w,W=g)),C===0)return null;let $=S/C,Q=x/C,ne=1/C,Pe=R-$*O,Ee=L-Q*O,ve=B-$*D,Ve=T-Q*D,Ke=z-$*oe,J=W-Q*oe,ie=Ke*Ve-J*ve,be=Pe*J-Ee*Ke,He=ve*Ee-Ve*Pe;if(r){if(ie<0||be<0||He<0)return null}else if((ie<0||be<0||He<0)&&(ie>0||be>0||He>0))return null;let Ce=ie+be+He;if(Ce===0)return null;let ke=ne*(ie*O+be*D+He*oe);return(Ce>0?ke<0:ke>0)?null:this.at(ke/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new yt,ki=new Pr,Lo=new Hi,Nd=new N,No=new N,Do=new N,Fo=new N,wc=new N,Uo=new N,Dd=new N,Oo=new N,ft=class extends Ht{constructor(e=new Ot,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(wc.fromBufferAttribute(f,e),o?Uo.addScaledVector(wc,h):Uo.addScaledVector(wc.sub(t),h))}t.add(Uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(Lo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Lo,Nd)===null||ki.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=w,E=y;v<E;v+=3){let b=a.getX(v),S=a.getX(v+1),x=a.getX(v+2);r=Bo(this,g,e,i,c,h,f,b,S,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let w=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);r=Bo(this,o,e,i,c,h,f,w,y,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=w,E=y;v<E;v+=3){let b=v,S=v+1,x=v+2;r=Bo(this,g,e,i,c,h,f,b,S,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let w=p,y=p+1,v=p+2;r=Bo(this,o,e,i,c,h,f,w,y,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function r_(n,e,t,i,r,s,o,a){let l;if(e.side===en?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xn,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:n}}function Bo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Do),n.getVertexPosition(c,Fo);let h=r_(n,e,t,i,No,Do,Fo,Dd);if(h){let f=new N;ii.getBarycoord(Dd,No,Do,Fo,f),r&&(h.uv=ii.getInterpolatedAttribute(r,a,l,c,f,new Me)),s&&(h.uv1=ii.getInterpolatedAttribute(s,a,l,c,f,new Me)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};ii.getNormal(No,Do,Fo,u.normal),h.face=u,h.barycoord=f}return h}var ca=class extends Qt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Ut,h=Ut,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=new Hi,s_=new Me(.5,.5),ko=new N,Lr=class{constructor(e=new hn,t=new hn,i=new hn,r=new hn,s=new hn,o=new hn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],_=s[9],p=s[10],g=s[11],w=s[12],y=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-o,d-h,g-m,E-w).normalize(),r[1].setComponents(c+o,d+h,g+m,E+w).normalize(),r[2].setComponents(c+a,d+f,g+_,E+y).normalize(),r[3].setComponents(c-a,d-f,g-_,E-y).normalize(),i)r[4].setComponents(l,u,p,v).normalize(),r[5].setComponents(c-l,d-u,g-p,E-v).normalize();else if(r[4].setComponents(c-l,d-u,g-p,E-v).normalize(),t===An)r[5].setComponents(c+l,d+u,g+p,E+v).normalize();else if(t===Er)r[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=s_.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ko.x=r.normal.x>0?e.max.x:e.min.x,ko.y=r.normal.y>0?e.max.y:e.min.y,ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ha=new N,ua=new N,Fd=new yt,ps=new Pr,zo=new Hi,Ec=new N,Ud=new N,Dr=class extends Ht{constructor(e=new Ot,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ha.fromBufferAttribute(t,r-1),ua.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ha.distanceTo(ua);e.setAttribute("lineDistance",new vt(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;Fd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Fd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=h.getX(_),w=h.getX(_+1),y=Vo(this,e,ps,l,g,w,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(d),g=Vo(this,e,ps,l,_,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=Vo(this,e,ps,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Vo(this,e,ps,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(ha.fromBufferAttribute(a,r),ua.fromBufferAttribute(a,s),t.distanceSqToSegment(ha,ua,Ec,Ud)>i)return;Ec.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Ud.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Od=new N,Bd=new N,Ts=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Od.fromBufferAttribute(t,r),Bd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Od.distanceTo(Bd);e.setAttribute("lineDistance",new vt(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends Qt{constructor(e=[],t=Ai,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends Qt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Qt{constructor(e,t,i=Cn,r,s,o,a=Ut,l=Ut,c,h=Vn,f=1){if(h!==Vn&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends vi{constructor(e,t=Cn,i=Ai,r,s,o=Ut,a=Ut,l,c=Vn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Is=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bt=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function m(_,p,g,w,y,v,E,b,S,x,C){let R=v/S,L=E/x,O=v/2,B=E/2,T=b/2,D=S+1,z=x+1,W=0,oe=0,$=new N;for(let Q=0;Q<z;Q++){let ne=Q*L-B;for(let Pe=0;Pe<D;Pe++){let Ee=Pe*R-O;$[_]=Ee*w,$[p]=ne*y,$[g]=T,c.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[g]=b>0?1:-1,h.push($.x,$.y,$.z),f.push(Pe/S),f.push(1-Q/x),W+=1}}for(let Q=0;Q<x;Q++)for(let ne=0;ne<S;ne++){let Pe=u+ne+D*Q,Ee=u+ne+D*(Q+1),ve=u+(ne+1)+D*(Q+1),Ve=u+(ne+1)+D*Q;l.push(Pe,Ee,Ve),l.push(Ee,ve,Ve),oe+=6}a.addGroup(d,oe,C),d+=oe,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class n extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],m=0,_=[],p=i/2,g=0;w(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function w(){let v=new N,E=new N,b=0,S=(t-e)/i;for(let x=0;x<=s;x++){let C=[],R=x/s,L=R*(t-e)+e;for(let O=0;O<=r;O++){let B=O/r,T=B*l+a,D=Math.sin(T),z=Math.cos(T);E.x=L*D,E.y=-R*i+p,E.z=L*z,f.push(E.x,E.y,E.z),v.set(D,S,z).normalize(),u.push(v.x,v.y,v.z),d.push(B,1-R),C.push(m++)}_.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){let R=_[C][x],L=_[C+1][x],O=_[C+1][x+1],B=_[C][x+1];(e>0||C!==0)&&(h.push(R,L,B),b+=3),(t>0||C!==s-1)&&(h.push(L,O,B),b+=3)}c.addGroup(g,b,0),g+=b}function y(v){let E=m,b=new Me,S=new N,x=0,C=v===!0?e:t,R=v===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let O=0;O<=r;O++){let T=O/r*l+a,D=Math.cos(T),z=Math.sin(T);S.x=C*z,S.y=p*R,S.z=C*D,f.push(S.x,S.y,S.z),u.push(0,R,0),b.x=D*.5+.5,b.y=z*.5*R+.5,d.push(b.x,b.y),m++}for(let O=0;O<r;O++){let B=E+O,T=L+O;v===!0?h.push(T,T+1,B):h.push(T+1,T,B),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=new N,Go=new N,Ac=new N,Wo=new ii,Ps=class extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Mr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:p,c:g}=Wo;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Wo.getNormal(Ac),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let w=0;w<3;w++){let y=(w+1)%3,v=f[w],E=f[y],b=Wo[h[w]],S=Wo[h[y]],x=`${v}_${E}`,C=`${E}_${v}`;C in u&&u[C]?(Ac.dot(u[C].normal)<=s&&(d.push(b.x,b.y,b.z),d.push(S.x,S.y,S.z)),u[C]=null):x in u||(u[x]={index0:c[w],index1:c[y],normal:Ac.clone()})}}for(let m in u)if(u[m]){let{index0:_,index1:p}=u[m];Ho.fromBufferAttribute(a,_),Go.fromBufferAttribute(a,p),d.push(Ho.x,Ho.y,Ho.z),d.push(Go.x,Go.y,Go.z)}this.setAttribute("position",new vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],u=i[r+1]-h,d=(o-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new yt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fr=class extends un{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends Fr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,r(o,a,u,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var kd=new N,zd=new N,Tc=new mh,Cc=new mh,Rc=new mh,pa=class extends un{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(zd.subVectors(r[0],r[1]).add(r[0]),c=zd);let f=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(kd.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Tc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,p),Cc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,p),Rc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Cc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Rc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Tc.calc(l),Cc.calc(l),Rc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function o_(n,e){let t=1-n;return t*t*e}function a_(n,e){return 2*(1-n)*n*e}function l_(n,e){return n*n*e}function _s(n,e,t,i){return o_(n,e)+a_(n,t)+l_(n,i)}function c_(n,e){let t=1-n;return t*t*t*e}function h_(n,e){let t=1-n;return 3*t*t*n*e}function u_(n,e){return 3*(1-n)*n*n*e}function d_(n,e){return n*n*n*e}function xs(n,e,t,i,r){return c_(n,e)+h_(n,t)+u_(n,i)+d_(n,r)}var Ls=class extends un{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xs(e,r.x,s.x,o.x,a.x),xs(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends un{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xs(e,r.x,s.x,o.x,a.x),xs(e,r.y,s.y,o.y,a.y),xs(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ns=class extends un{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends un{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends un{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends un{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y),_s(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Vd(a,l.x,c.x,h.x,f.x),Vd(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:pa,CubicBezierCurve:Ls,CubicBezierCurve3:ma,EllipseCurve:Fr,LineCurve:Ns,LineCurve3:ga,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:_a,SplineCurve:Fs}),xa=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Uc[r.type]().fromJSON(r))}return this}},Us=class extends xa{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ns(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ds(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ls(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Fr(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends Us{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Us().fromJSON(r))}return this}};function f_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Bf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=x_(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<r;u+=t){let d=n[u],m=n[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Os(s,o,t,a,l,c,0),o}function Bf(n,e,t,i,r){let s;if(r===R_(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Hd(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Hd(o/i|0,n[o],n[o+1],s);return s&&Ur(s,s.next)&&(ks(s),s=s.next),s}function Gi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||At(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Os(n,e,t,i,r,s,o){if(!n)return;!o&&s&&b_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?m_(n,i,r,s):p_(n)){e.push(l.i,n.i,c.i),ks(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=g_(Gi(n),e),Os(n,e,t,i,r,s,2)):o===2&&__(n,e,t,i,r,s):Os(Gi(n),e,t,i,r,s,1);break}}}function p_(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),f=Math.min(a,l,c),u=Math.max(r,s,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ms(r,a,s,l,o,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(At(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),_=Math.max(a,l,c),p=Math.max(h,f,u),g=Oc(d,m,e,t,i),w=Oc(_,p,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=g&&v&&v.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&ms(a,h,l,f,c,u,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==r&&v!==o&&ms(a,h,l,f,c,u,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&ms(a,h,l,f,c,u,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==r&&v!==o&&ms(a,h,l,f,c,u,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function g_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ur(i,r)&&zf(i,t,t.next,r)&&Bs(i,r)&&Bs(r,i)&&(e.push(i.i,t.i,r.i),ks(t),ks(t.next),t=n=r),t=t.next}while(t!==n);return Gi(t)}function __(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&A_(o,a)){let l=Vf(o,a);o=Gi(o,o.next),l=Gi(l,l.next),Os(o,e,t,i,r,s,0),Os(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function x_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Bf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(E_(c))}r.sort(y_);for(let s=0;s<r.length;s++)t=v_(r[s],t);return t}function y_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function v_(n,e){let t=M_(n,e);if(!t)return e;let i=Vf(t,n);return Gi(i,i.next),Gi(t,t.next)}function M_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Ur(n,t))return t;do{if(Ur(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&kf(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Bs(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&S_(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function S_(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function b_(n,e,t,i){let r=n;do r.z===0&&(r.z=Oc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,w_(r)}function w_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Oc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function E_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function kf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ms(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&kf(n,e,t,i,r,s,o,a)}function A_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!T_(n,e)&&(Bs(n,e)&&Bs(e,n)&&C_(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||Ur(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ur(n,e){return n.x===e.x&&n.y===e.y}function zf(n,e,t,i){let r=$o(At(n,e,t)),s=$o(At(n,e,i)),o=$o(At(t,i,n)),a=$o(At(t,i,e));return!!(r!==s&&o!==a||r===0&&Xo(n,t,e)||s===0&&Xo(n,i,e)||o===0&&Xo(t,n,i)||a===0&&Xo(t,e,i))}function Xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $o(n){return n>0?1:n<0?-1:0}function T_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Bs(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function C_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vf(n,e){let t=Bc(n.i,n.x,n.y),i=Bc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Hd(n,e,t,i){let r=Bc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ks(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R_(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var kc=class{static triangulate(e,t,i=2){return f_(e,t,i)}},zn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Gd(e),Wd(i,e);let o=e.length;t.forEach(Gd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Wd(i,t[l]);let a=kc.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Gd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zs=class n extends Ot{constructor(e=new Si([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:I_,y,v=!1,E,b,S,x;if(g){y=g.getSpacedPoints(h),v=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,j),b=new N,S=new N,x=new N}u||(p=0,d=0,m=0,_=0);let C=a.extractPoints(c),R=C.shape,L=C.holes;if(!zn.isClockWise(R)){R=R.reverse();for(let j=0,le=L.length;j<le;j++){let ue=L[j];zn.isClockWise(ue)&&(L[j]=ue.reverse())}}function B(j){let ue=10000000000000001e-36,he=j[0];for(let _e=1;_e<=j.length;_e++){let $e=_e%j.length,ze=j[$e],Xe=ze.x-he.x,Ue=ze.y-he.y,P=Xe*Xe+Ue*Ue,et=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(he.x),Math.abs(he.y)),je=ue*et*et;if(P<=je){j.splice($e,1),_e--;continue}he=ze}}B(R),L.forEach(B);let T=L.length,D=R;for(let j=0;j<T;j++){let le=L[j];R=R.concat(le)}function z(j,le,ue){return le||Ye("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(le,ue)}let W=R.length;function oe(j,le,ue){let he,_e,$e,ze=j.x-le.x,Xe=j.y-le.y,Ue=ue.x-j.x,P=ue.y-j.y,et=ze*ze+Xe*Xe,je=ze*P-Xe*Ue;if(Math.abs(je)>Number.EPSILON){let I=Math.sqrt(et),M=Math.sqrt(Ue*Ue+P*P),k=le.x-Xe/I,G=le.y+ze/I,Y=ue.x-P/M,pe=ue.y+Ue/M,xe=((Y-k)*P-(pe-G)*Ue)/(ze*P-Xe*Ue);he=k+ze*xe-j.x,_e=G+Xe*xe-j.y;let K=he*he+_e*_e;if(K<=2)return new Me(he,_e);$e=Math.sqrt(K/2)}else{let I=!1;ze>Number.EPSILON?Ue>Number.EPSILON&&(I=!0):ze<-Number.EPSILON?Ue<-Number.EPSILON&&(I=!0):Math.sign(Xe)===Math.sign(P)&&(I=!0),I?(he=-Xe,_e=ze,$e=Math.sqrt(et)):(he=ze,_e=Xe,$e=Math.sqrt(et/2))}return new Me(he/$e,_e/$e)}let $=[];for(let j=0,le=D.length,ue=le-1,he=j+1;j<le;j++,ue++,he++)ue===le&&(ue=0),he===le&&(he=0),$[j]=oe(D[j],D[ue],D[he]);let Q=[],ne,Pe=$.concat();for(let j=0,le=T;j<le;j++){let ue=L[j];ne=[];for(let he=0,_e=ue.length,$e=_e-1,ze=he+1;he<_e;he++,$e++,ze++)$e===_e&&($e=0),ze===_e&&(ze=0),ne[he]=oe(ue[he],ue[$e],ue[ze]);Q.push(ne),Pe=Pe.concat(ne)}let Ee;if(p===0)Ee=zn.triangulateShape(D,L);else{let j=[],le=[];for(let ue=0;ue<p;ue++){let he=ue/p,_e=d*Math.cos(he*Math.PI/2),$e=m*Math.sin(he*Math.PI/2)+_;for(let ze=0,Xe=D.length;ze<Xe;ze++){let Ue=z(D[ze],$[ze],$e);be(Ue.x,Ue.y,-_e),he===0&&j.push(Ue)}for(let ze=0,Xe=T;ze<Xe;ze++){let Ue=L[ze];ne=Q[ze];let P=[];for(let et=0,je=Ue.length;et<je;et++){let I=z(Ue[et],ne[et],$e);be(I.x,I.y,-_e),he===0&&P.push(I)}he===0&&le.push(P)}}Ee=zn.triangulateShape(j,le)}let ve=Ee.length,Ve=m+_;for(let j=0;j<W;j++){let le=u?z(R[j],Pe[j],Ve):R[j];v?(S.copy(E.normals[0]).multiplyScalar(le.x),b.copy(E.binormals[0]).multiplyScalar(le.y),x.copy(y[0]).add(S).add(b),be(x.x,x.y,x.z)):be(le.x,le.y,0)}for(let j=1;j<=h;j++)for(let le=0;le<W;le++){let ue=u?z(R[le],Pe[le],Ve):R[le];v?(S.copy(E.normals[j]).multiplyScalar(ue.x),b.copy(E.binormals[j]).multiplyScalar(ue.y),x.copy(y[j]).add(S).add(b),be(x.x,x.y,x.z)):be(ue.x,ue.y,f/h*j)}for(let j=p-1;j>=0;j--){let le=j/p,ue=d*Math.cos(le*Math.PI/2),he=m*Math.sin(le*Math.PI/2)+_;for(let _e=0,$e=D.length;_e<$e;_e++){let ze=z(D[_e],$[_e],he);be(ze.x,ze.y,f+ue)}for(let _e=0,$e=L.length;_e<$e;_e++){let ze=L[_e];ne=Q[_e];for(let Xe=0,Ue=ze.length;Xe<Ue;Xe++){let P=z(ze[Xe],ne[Xe],he);v?be(P.x,P.y+y[h-1].y,y[h-1].x+ue):be(P.x,P.y,f+ue)}}}Ke(),J();function Ke(){let j=r.length/3;if(u){let le=0,ue=W*le;for(let he=0;he<ve;he++){let _e=Ee[he];He(_e[2]+ue,_e[1]+ue,_e[0]+ue)}le=h+p*2,ue=W*le;for(let he=0;he<ve;he++){let _e=Ee[he];He(_e[0]+ue,_e[1]+ue,_e[2]+ue)}}else{for(let le=0;le<ve;le++){let ue=Ee[le];He(ue[2],ue[1],ue[0])}for(let le=0;le<ve;le++){let ue=Ee[le];He(ue[0]+W*h,ue[1]+W*h,ue[2]+W*h)}}i.addGroup(j,r.length/3-j,0)}function J(){let j=r.length/3,le=0;ie(D,le),le+=D.length;for(let ue=0,he=L.length;ue<he;ue++){let _e=L[ue];ie(_e,le),le+=_e.length}i.addGroup(j,r.length/3-j,1)}function ie(j,le){let ue=j.length;for(;--ue>=0;){let he=ue,_e=ue-1;_e<0&&(_e=j.length-1);for(let $e=0,ze=h+p*2;$e<ze;$e++){let Xe=W*$e,Ue=W*($e+1),P=le+he+Xe,et=le+_e+Xe,je=le+_e+Ue,I=le+he+Ue;Ce(P,et,je,I)}}}function be(j,le,ue){l.push(j),l.push(le),l.push(ue)}function He(j,le,ue){ke(j),ke(le),ke(ue);let he=r.length/3,_e=w.generateTopUV(i,r,he-3,he-2,he-1);st(_e[0]),st(_e[1]),st(_e[2])}function Ce(j,le,ue,he){ke(j),ke(le),ke(he),ke(le),ke(ue),ke(he);let _e=r.length/3,$e=w.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);st($e[0]),st($e[1]),st($e[3]),st($e[1]),st($e[2]),st($e[3])}function ke(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function st(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return P_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Uc[r.type]().fromJSON(r)),new n(i,e.options)}},I_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new Me(s,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[r*3],d=e[r*3+1],m=e[r*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-f),new Me(u,1-m),new Me(_,1-g)]:[new Me(a,1-l),new Me(h,1-f),new Me(d,1-m),new Me(p,1-g)]}};function P_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wi=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let w=g*u-o;for(let y=0;y<c;y++){let v=y*f-s;m.push(v,-w,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let y=w+c*g,v=w+c*(g+1),E=w+1+c*(g+1),b=w+1+c*g;d.push(y,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vs=class n extends Ot{constructor(e=new Si([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(o,2));function c(h){let f=r.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let w=m[p];zn.isClockWise(w)===!0&&(m[p]=w.reverse())}let _=zn.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let w=m[p];d=d.concat(w)}for(let p=0,g=d.length;p<g;p++){let w=d[p];r.push(w.x,w.y,0),s.push(0,0,1),o.push(w.x,w.y)}for(let p=0,g=_.length;p<g;p++){let w=_[p],y=w[0]+f,v=w[1]+f,E=w[2]+f;i.push(y,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L_(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function L_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Or=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let w=[],y=g/i,v=o+y*a,E=e*Math.cos(v),b=Math.sqrt(e*e-E*E),S=0;g===0&&o===0?S=.5/t:g===i&&l===Math.PI&&(S=-.5/t);for(let x=0;x<=t;x++){let C=x/t,R=r+C*s;f.x=-b*Math.cos(R),f.y=E,f.z=b*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(C+S,1-y),w.push(c++)}h.push(w)}for(let g=0;g<i;g++)for(let w=0;w<t;w++){let y=h[g][w+1],v=h[g][w],E=h[g+1][w],b=h[g+1][w+1];(g!==0||o>0)&&d.push(y,v,b),(g!==i-1||l<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Yi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Xd(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function qt(n){let e={};for(let t=0;t<n.length;t++){let i=Yi(n[t]);for(let r in i)e[r]=i[r]}return e}function Xd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function N_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Hf={clone:Yi,merge:qt},D_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D_,this.fragmentShader=F_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=N_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(r.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var va=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends bi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dc:s=e,a=2*t-i;break;case Fc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:o=e,l=2*i-t;break;case Fc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,w=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-d)*p+(1.5+d)*_+.5*m,v=d*p-d*_;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+w*o[c+E]+y*o[l+E]+v*o[f+E];return s}},ba=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},wa=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends bi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(r-t),_=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*m;return s}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*u+m*2,w=f[g],y=f[g+1],v=e*u+m*2,E=h[v],b=h[v+1],S=O_(i,t,w,E,r);s[m]=Gf(S,_,y,b,p)}return s}};function Gf(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function U_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function O_(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Gf(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=U_(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var fn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ic(e.settings)&&(i.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break;case Lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ic(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Eg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Zo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let _=t[f+m];if(_!==t[u+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ic(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=sa;var wi=class extends fn{constructor(e,t,i){super(e,t,i)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=ys;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}};Aa.prototype.ValueTypeName="color";var Ta=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}};Ta.prototype.ValueTypeName="number";var Ca=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Hs=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends fn{constructor(e,t,i){super(e,t,i)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ys;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}};Ra.prototype.ValueTypeName="vector";var Ia=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new Ia,Pa=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gs=class extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pc=new yt,qd=new N,Yd=new N,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qo=new N,Yo=new Gn,Bn=new N,Xs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Yo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(qo,Yo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new N,Zd=new Me,Jd=new Me,zt=class extends Xs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zc=class extends Ws{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Br{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends Xs{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vc=class extends Ws{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,yr=1,La=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(xr,yr,e,t);r.layers=this.layers,this.add(r);let s=new zt(xr,yr,e,t);s.layers=this.layers,this.add(s);let o=new zt(xr,yr,e,t);o.layers=this.layers,this.add(o);let a=new zt(xr,yr,e,t);a.layers=this.layers,this.add(a);let l=new zt(xr,yr,e,t);l.layers=this.layers,this.add(l);let c=new zt(xr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Na=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _h="\\[\\]\\.:\\/",B_=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",k_="[^"+_h.replace("\\.","")+"]",z_=/((?:WC+[\/:])*)/.source.replace("WC",xh),V_=/(WCOD+)?/.source.replace("WCOD",k_),H_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),W_=new RegExp("^"+z_+V_+H_+G_+"$"),X_=["material","materials","bones","map"],Hc=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(e){let t=W_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);X_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Hc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gb=new Float32Array(1);var Kd=new yt,qs=class{constructor(e,t,i=0,r=1/0){this.ray=new Pr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,i=[]){return Gc(e,this,i,t),i.sort(jd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Gc(e[r],this,i,t);return i.sort(jd),i}};function jd(n,e){return n.distance-e.distance}function Gc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Gc(s[o],e,t,!0)}}var Wc=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function yh(n,e,t,i){let r=$_(i);switch(t){case ch:return n*e;case uh:return n*e/r.components*r.byteLength;case Va:return n*e/r.components*r.byteLength;case Ri:return n*e*2/r.components*r.byteLength;case Ha:return n*e*2/r.components*r.byteLength;case hh:return n*e*3/r.components*r.byteLength;case yn:return n*e*4/r.components*r.byteLength;case Ga:return n*e*4/r.components*r.byteLength;case js:case Qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:case qa:return Math.max(n,16)*Math.max(e,8)/4;case Wa:case $a:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case Za:case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case no:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case io:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $_(n){switch(n){case an:case sh:return{byteLength:1,components:1};case Gr:case oh:case In:return{byteLength:2,components:1};case ka:case za:return{byteLength:2,components:4};case Cn:case Ba:case Rn:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function dp(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Y_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Yx=`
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sy=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,by=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Z_,alphahash_pars_fragment:J_,alphamap_fragment:K_,alphamap_pars_fragment:j_,alphatest_fragment:Q_,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:sx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:_x,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:vx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Sx,emissivemap_fragment:bx,emissivemap_pars_fragment:wx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Tx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Vx,envmap_vertex:Px,fog_vertex:Lx,fog_pars_vertex:Nx,fog_fragment:Dx,fog_pars_fragment:Fx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Ox,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:kx,lights_pars_begin:zx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:$x,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:Jx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:ry,map_particle_pars_fragment:sy,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:ly,morphcolor_vertex:cy,morphnormal_vertex:hy,morphtarget_pars_vertex:uy,morphtarget_vertex:dy,normal_fragment_begin:fy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:_y,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:My,iridescence_pars_fragment:Sy,opaque_fragment:by,packing:wy,premultiplied_alpha_fragment:Ey,project_vertex:Ay,dithering_fragment:Ty,dithering_pars_fragment:Cy,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Ny,shadowmask_pars_fragment:Dy,skinbase_vertex:Fy,skinning_pars_vertex:Uy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:zy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Hy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:$y,uv_vertex:qy,worldpos_vertex:Yy,background_vert:Zy,background_frag:Jy,backgroundCube_vert:Ky,backgroundCube_frag:jy,cube_vert:Qy,cube_frag:ev,depth_vert:tv,depth_frag:nv,distance_vert:iv,distance_frag:rv,equirect_vert:sv,equirect_frag:ov,linedashed_vert:av,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:fv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:_v,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:vv,meshtoon_vert:Mv,meshtoon_frag:Sv,points_vert:bv,points_frag:wv,shadow_vert:Ev,shadow_frag:Av,sprite_vert:Tv,sprite_frag:Cv},Ae={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Zn={basic:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:qt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:qt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:qt([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:qt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:qt([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:qt([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:qt([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:qt([Ae.lights,Ae.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Zn.physical={uniforms:qt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var bl={r:0,b:0,g:0},Rv=new yt,fp=new Ze;fp.set(-1,0,0,0,1,0,0,0,1);function Iv(n,e,t,i,r,s){let o=new Je(0),a=r===!0?0:1,l,c,h=null,f=0,u=null;function d(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=w.backgroundBlurriness>0;y=e.get(y,v)}return y}function m(w){let y=!1,v=d(w);v===null?p(o,a):v&&v.isColor&&(p(v,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,y){let v=d(y);v&&(v.isCubeTexture||v.mapping===Js)?(c===void 0&&(c=new ft(new Bt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Yi(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==dt,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ft(new Wi(2,2),new dn({name:"BackgroundMaterial",uniforms:Yi(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(bl,gh(n)),t.buffers.color.setClear(bl.r,bl.g,bl.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Pv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(L,O,B,T,D){let z=!1,W=f(L,T,B,O);s!==W&&(s=W,c(s.object)),z=d(L,T,B,D),z&&m(L,T,B,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(L,O,B,T),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,O,B,T){let D=T.wireframe===!0,z=i[O.id];z===void 0&&(z={},i[O.id]=z);let W=L.isInstancedMesh===!0?L.id:0,oe=z[W];oe===void 0&&(oe={},z[W]=oe);let $=oe[B.id];$===void 0&&($={},oe[B.id]=$);let Q=$[D];return Q===void 0&&(Q=u(l()),$[D]=Q),Q}function u(L){let O=[],B=[],T=[];for(let D=0;D<t;D++)O[D]=0,B[D]=0,T[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:T,object:L,attributes:{},index:null}}function d(L,O,B,T){let D=s.attributes,z=O.attributes,W=0,oe=B.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ne=D[$],Pe=z[$];if(Pe===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Pe=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Pe=L.instanceColor)),ne===void 0||ne.attribute!==Pe||Pe&&ne.data!==Pe.data)return!0;W++}return s.attributesNum!==W||s.index!==T}function m(L,O,B,T){let D={},z=O.attributes,W=0,oe=B.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ne=z[$];ne===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));let Pe={};Pe.attribute=ne,ne&&ne.data&&(Pe.data=ne.data),D[$]=Pe,W++}s.attributes=D,s.attributesNum=W,s.index=T}function _(){let L=s.newAttributes;for(let O=0,B=L.length;O<B;O++)L[O]=0}function p(L){g(L,0)}function g(L,O){let B=s.newAttributes,T=s.enabledAttributes,D=s.attributeDivisors;B[L]=1,T[L]===0&&(n.enableVertexAttribArray(L),T[L]=1),D[L]!==O&&(n.vertexAttribDivisor(L,O),D[L]=O)}function w(){let L=s.newAttributes,O=s.enabledAttributes;for(let B=0,T=O.length;B<T;B++)O[B]!==L[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function y(L,O,B,T,D,z,W){W===!0?n.vertexAttribIPointer(L,O,B,D,z):n.vertexAttribPointer(L,O,B,T,D,z)}function v(L,O,B,T){_();let D=T.attributes,z=B.getAttributes(),W=O.defaultAttributeValues;for(let oe in z){let $=z[oe];if($.location>=0){let Q=D[oe];if(Q===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ne=Q.normalized,Pe=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let ve=Ee.buffer,Ve=Ee.type,Ke=Ee.bytesPerElement,J=Ve===n.INT||Ve===n.UNSIGNED_INT||Q.gpuType===Ba;if(Q.isInterleavedBufferAttribute){let ie=Q.data,be=ie.stride,He=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<$.locationSize;Ce++)g($.location+Ce,ie.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)p($.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Ce=0;Ce<$.locationSize;Ce++)y($.location+Ce,Pe/$.locationSize,Ve,ne,be*Ke,(He+Pe/$.locationSize*Ce)*Ke,J)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<$.locationSize;ie++)g($.location+ie,Q.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<$.locationSize;ie++)p($.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let ie=0;ie<$.locationSize;ie++)y($.location+ie,Pe/$.locationSize,Ve,ne,Pe*Ke,Pe/$.locationSize*ie*Ke,J)}}else if(W!==void 0){let ne=W[oe];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv($.location,ne);break;case 3:n.vertexAttrib3fv($.location,ne);break;case 4:n.vertexAttrib4fv($.location,ne);break;default:n.vertexAttrib1fv($.location,ne)}}}}w()}function E(){C();for(let L in i){let O=i[L];for(let B in O){let T=O[B];for(let D in T){let z=T[D];for(let W in z)h(z[W].object),delete z[W];delete T[D]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let B in O){let T=O[B];for(let D in T){let z=T[D];for(let W in z)h(z[W].object),delete z[W];delete T[D]}}delete i[L.id]}function S(L){for(let O in i){let B=i[O];for(let T in B){let D=B[T];if(D[L.id]===void 0)continue;let z=D[L.id];for(let W in z)h(z[W].object),delete z[W];delete D[L.id]}}}function x(L){for(let O in i){let B=i[O],T=L.isInstancedMesh===!0?L.id:0,D=B[T];if(D!==void 0){for(let z in D){let W=D[z];for(let oe in W)h(W[oe].object),delete W[oe];delete D[z]}delete B[T],Object.keys(B).length===0&&delete i[O]}}}function C(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function Lv(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Nv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==yn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let x=S===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==an&&S!==Rn&&!x&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Dv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new hn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!r||m===null||m.length===0||s&&!p)s?h(null):c();else{let w=s?0:i,y=w*4,v=g.clippingState||null;l.value=v,v=h(m,u,y,d);for(let E=0;E!==y;++E)v[E]=t[E];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(w,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var $r=4,Fv=6,Uv=20,Ov=256,ro=new kr,Xf=new Je,vh=null,Mh=0,Sh=0,bh=!1,Bv=new N,Zi=new N,El=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Bv}=s;vh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,Mh,Sh),this._renderer.xr.enabled=bh,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:In,format:yn,colorSpace:vs,depthBuffer:!1},r=$f(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kv(s)),this._blurMaterial=Vv(s,e,t),this._ggxMaterial=zv(s,e,t)}return r}_compileMaterial(e){let t=new ft(new Ot,e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,i,r,s){let l=new zt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Xf),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Bt,new ai({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,w=e.background;w?w.isColor&&(p.color.copy(w),e.background=null,g=!0):(p.color.copy(Xf),g=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let E=this._cubeSize;Xr(r,v*E,y>2?E:0,E,E),f.setRenderTarget(r),g&&f.render(_,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ai||e.mapping===$i;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ro)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-$r?i-m+$r:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Xr(s,p,g,3*_,2*_),r.setRenderTarget(s),r.render(a,ro),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-i,Xr(e,p,g,3*_,2*_),r.setRenderTarget(e),r.render(a,ro)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,o),this._blurPass(s,e,i,i,o)}_blurPass(e,t,i,r,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[r];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[r],f=3*h*(r>this._lodMax-$r?r-this._lodMax+$r:0),u=4*(this._cubeSize-h);Xr(t,f,u,3*h,2*h),o.setRenderTarget(t),o.render(l,ro)}};function kv(n){let e=[],t=[],i=n,r=n-$r+1+Fv;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,m=new Float32Array(d*u*f),_=new Float32Array(d*u*f);for(let g=0;g<f;g++){let w=g%3*2/3-1,y=g>2?0:-1,v=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];m.set(v,d*u*g);for(let E=0;E<u;E++){let b=h[E*2]*2-1,S=h[E*2+1]*2-1;g===0?Zi.set(1,S,b):g===1?Zi.set(-b,1,-S):g===2?Zi.set(-b,S,1):g===3?Zi.set(-1,S,-b):g===4?Zi.set(-b,-1,S):Zi.set(b,S,-1),Zi.toArray(_,(g*u+E)*d)}}let p=new Ot;p.setAttribute("position",new xn(m,d)),p.setAttribute("outputDirection",new xn(_,d)),t.push(new ft(p,null)),i>$r&&i--}return{lodMeshes:t,sizeLods:e}}function $f(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=Js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function zv(n,e,t){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ov,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Vv(n,e,t){return new dn({name:"SphericalGaussianBlur",defines:{SAMPLES:Uv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function qf(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Yf(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Al=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bt(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:qn});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Vt),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function Hv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,d=!1){return u==null?null:d?o(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===Fa||d===Ua)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Al(m.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,m=d===Fa||d===Ua,_=d===Ai||d===$i;if(m||_){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new El(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return m&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new El(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Fa?u.mapping=Ai:d===Ua&&(u.mapping=$i),u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Gv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vi("WebGLRenderer: "+i+" extension not supported."),r}}}function Wv(n,e,t,i){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,_=0;if(m===void 0)return;if(d!==null){let w=d.array;_=d.version;for(let y=0,v=w.length;y<v;y+=3){let E=w[y+0],b=w[y+1],S=w[y+2];u.push(E,b,b,S,S,E)}}else{let w=m.array;_=m.version;for(let y=0,v=w.length/3-1;y<v;y+=3){let E=y+0,b=y+1,S=y+2;u.push(E,b,b,S,S,E)}}let p=new(m.count>=65535?As:Es)(u,1);p.version=_;let g=s.get(f);g&&e.remove(g),s.set(f,p)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Xv(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,s,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,s,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $v(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qv(n,e,t){let i=new WeakMap,r=new Et;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let C=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*E*4*f),S=new bs(b,v,E,f);S.type=Rn,S.needsUpdate=!0;let x=y*4;for(let R=0;R<f;R++){let L=p[R],O=g[R],B=w[R],T=v*E*4*R;for(let D=0;D<L.count;D++){let z=D*x;d===!0&&(r.fromBufferAttribute(L,D),b[T+z+0]=r.x,b[T+z+1]=r.y,b[T+z+2]=r.z,b[T+z+3]=0),m===!0&&(r.fromBufferAttribute(O,D),b[T+z+4]=r.x,b[T+z+5]=r.y,b[T+z+6]=r.z,b[T+z+7]=0),_===!0&&(r.fromBufferAttribute(B,D),b[T+z+8]=r.x,b[T+z+9]=r.y,b[T+z+10]=r.z,b[T+z+11]=B.itemSize===4?r.w:1)}}u={count:f,texture:S,size:new Me(v,E)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Yv(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Zv={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function Jv(n,e,t,i,r,s){let o=new sn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Ot;c.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(c,h),u=new kr(-1,1,1,-1,0,1),d=null,m=null,_=!1,p,g=null,w=[],y=!1;this.setSize=function(v,E){o.setSize(v,E),a!==null&&a.setSize(v,E),l!==null&&l.setSize(v,E);for(let b=0;b<w.length;b++){let S=w[b];S.setSize&&S.setSize(v,E)}},this.setEffects=function(v){w=v,y=w.length>0&&w[0].isRenderPass===!0;let E=o.width,b=o.height;w.length>0&&a===null&&(a=new sn(E,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new sn(E,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<w.length;S++){let x=w[S];x.setSize&&x.setSize(E,b)}},this.begin=function(v,E){if(_||v.toneMapping===Tn&&w.length===0)return!1;if(g=E,E!==null){let b=E.width,S=E.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return y===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Tn,!0},this.hasRenderPass=function(){return y},this.end=function(v,E){v.toneMapping=p,_=!0;let b=o,S=a;for(let x=0;x<w.length;x++){let C=w[x];C.enabled!==!1&&(C.render(v,S,b,E),C.needsSwap!==!1&&(b=S,S=S===a?l:a))}if(d!==v.outputColorSpace||m!==v.toneMapping){d=v.outputColorSpace,m=v.toneMapping,h.defines={},ot.getTransfer(d)===dt&&(h.defines.SRGB_TRANSFER="");let x=Zv[m];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(g),v.render(f,u),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var pp=new Qt,Ah=new vi(1,1),mp=new bs,gp=new la,_p=new Cs,Zf=[],Jf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Zf[r];if(s===void 0&&(s=new Float32Array(r),Zf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function tM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Nt(t,i)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),Nt(t,i)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Nt(t,i)}}function rM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function dM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=t.isReversedDepthBuffer()?Sl:Ml,s=Ah):s=pp,t.setTexture2D(e||s,r)}function fM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gp,r)}function pM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_p,r)}function mM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mp,r)}function gM(n){switch(n){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return rM;case 35667:case 35671:return sM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function _M(n,e){n.uniform1fv(this.addr,e)}function xM(n,e){let t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function yM(n,e){let t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function vM(n,e){let t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function MM(n,e){let t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SM(n,e){let t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bM(n,e){let t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wM(n,e){n.uniform1iv(this.addr,e)}function EM(n,e){n.uniform2iv(this.addr,e)}function AM(n,e){n.uniform3iv(this.addr,e)}function TM(n,e){n.uniform4iv(this.addr,e)}function CM(n,e){n.uniform1uiv(this.addr,e)}function RM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function PM(n,e){n.uniform4uiv(this.addr,e)}function LM(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah:o=pp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function NM(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gp,s[o])}function DM(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_p,s[o])}function FM(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||mp,s[o])}function UM(n){switch(n){case 5126:return _M;case 35664:return xM;case 35665:return yM;case 35666:return vM;case 35674:return MM;case 35675:return SM;case 35676:return bM;case 5124:case 35670:return wM;case 35667:case 35671:return EM;case 35668:case 35672:return AM;case 35669:case 35673:return TM;case 5125:return CM;case 36294:return RM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return FM}}var Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UM(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},wh=/(\w+)(\])?(\[|\.)?/g;function ep(n,e){n.seq.push(e),n.map[e.id]=e}function OM(n,e,t){let i=n.name,r=i.length;for(wh.lastIndex=0;;){let s=wh.exec(i),o=wh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ep(t,c===void 0?new Th(a,n,e):new Ch(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Rh(a),ep(t,f)),t=f}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);OM(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function tp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var BM=37297,kM=0;function zM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var np=new Ze;function VM(n){ot._getMatrix(np,ot.workingColorSpace,n);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ms:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ip(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zM(n.getShaderSource(e),a)}else return s}function HM(n,e){let t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var GM={[jc]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[Zs]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function WM(n,e){let t=GM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new N;function XM(){ot.getLuminanceCoefficients(wl);let n=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function qM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oo(n){return n!==""}function rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(n){return n.replace(ZM,KM)}var JM=new Map;function KM(n,e){let t=nt[e];if(t===void 0){let i=JM.get(e);if(i!==void 0)t=nt[i],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ih(t)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(jM,QM)}function QM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var eS={[Ys]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function tS(n){return eS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nS={[Ai]:"ENVMAP_TYPE_CUBE",[$i]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE_UV"};function iS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":nS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var rS={[$i]:"ENVMAP_MODE_REFRACTION"};function sS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oS={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function aS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oS[n.combine]||"ENVMAP_BLENDING_NONE"}function lS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tS(t),c=iS(t),h=sS(t),f=aS(t),u=lS(t),d=$M(t),m=qM(s),_=r.createProgram(),p,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(p=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Tn?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=Ih(o),o=rp(o,t),o=sp(o,t),a=Ih(a),a=rp(a,t),a=sp(a,t),o=op(o),a=op(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=w+p+o,v=w+g+a,E=tp(r,r.VERTEX_SHADER,y),b=tp(r,r.FRAGMENT_SHADER,v);r.attachShader(_,E),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(L){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(E)||"",T=r.getShaderInfoLog(b)||"",D=O.trim(),z=B.trim(),W=T.trim(),oe=!0,$=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,b);else{let Q=ip(r,E,"vertex"),ne=ip(r,b,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+Q+`
`+ne)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(z===""||W==="")&&($=!1);$&&(L.diagnostics={runnable:oe,programLog:D,vertexShader:{log:z,prefix:p},fragmentShader:{log:W,prefix:g}})}r.deleteShader(E),r.deleteShader(b),x=new qr(r,_),C=YM(r,_)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(_,BM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var hS=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=hS++,this.code=e,this.usedTimes=0}};function uS(n){return n===Ri||n===no||n===io}function dS(n,e,t,i,r,s){let o=new Rr,a=new Ph,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,C,R,L,O,B){let T=L.fog,D=O.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,oe=e.get(x.envMap||z,W),$=oe&&oe.mapping===Js?oe.image.height:null,Q=d[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Pe=ne!==void 0?ne.length:0,Ee=0;D.morphAttributes.position!==void 0&&(Ee=1),D.morphAttributes.normal!==void 0&&(Ee=2),D.morphAttributes.color!==void 0&&(Ee=3);let ve,Ve,Ke,J;if(Q){let _t=Zn[Q];ve=_t.vertexShader,Ve=_t.fragmentShader}else{ve=x.vertexShader,Ve=x.fragmentShader;let _t=a.getVertexShaderStage(x),ht=a.getFragmentShaderStage(x);a.update(x,_t,ht),Ke=_t.id,J=ht.id}let ie=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),He=O.isInstancedMesh===!0,Ce=O.isBatchedMesh===!0,ke=!!x.map,st=!!x.matcap,j=!!oe,le=!!x.aoMap,ue=!!x.lightMap,he=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,$e=!!x.displacementMap,ze=!!x.emissiveMap,Xe=!!x.metalnessMap,Ue=!!x.roughnessMap,P=x.anisotropy>0,et=x.clearcoat>0,je=x.dispersion>0,I=x.retroreflectivity>0,M=x.iridescence>0,k=x.sheen>0,G=x.transmission>0,Y=P&&!!x.anisotropyMap,pe=et&&!!x.clearcoatMap,xe=et&&!!x.clearcoatNormalMap,K=et&&!!x.clearcoatRoughnessMap,re=M&&!!x.iridescenceMap,Se=M&&!!x.iridescenceThicknessMap,X=k&&!!x.sheenColorMap,ee=k&&!!x.sheenRoughnessMap,Z=!!x.specularMap,se=!!x.specularColorMap,me=!!x.specularIntensityMap,Ie=G&&!!x.transmissionMap,F=G&&!!x.thicknessMap,fe=!!x.gradientMap,te=!!x.alphaMap,ge=x.alphaTest>0,ye=!!x.alphaHash,ae=!!x.extensions,Ge=Tn;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let Oe={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ve,fragmentShader:Ve,defines:x.defines,customVertexShaderID:Ke,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ce,batchingColor:Ce&&O._colorsTexture!==null,instancing:He,instancingColor:He&&O.instanceColor!==null,instancingMorph:He&&O.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:st,envMap:j,envMapMode:j&&oe.mapping,envMapCubeUVHeight:$,aoMap:le,lightMap:ue,bumpMap:he,normalMap:_e,displacementMap:$e,emissiveMap:ze,normalMapObjectSpace:_e&&x.normalMapType===wf,normalMapTangentSpace:_e&&x.normalMapType===vl,packedNormalMap:_e&&x.normalMapType===vl&&uS(x.normalMap.format),metalnessMap:Xe,roughnessMap:Ue,anisotropy:P,anisotropyMap:Y,clearcoat:et,clearcoatMap:pe,clearcoatNormalMap:xe,clearcoatRoughnessMap:K,dispersion:je,retroreflection:I,iridescence:M,iridescenceMap:re,iridescenceThicknessMap:Se,sheen:k,sheenColorMap:X,sheenRoughnessMap:ee,specularMap:Z,specularColorMap:se,specularIntensityMap:me,transmission:G,transmissionMap:Ie,thicknessMap:F,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Hr&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:ge,alphaHash:ye,combine:x.combine,mapUv:ke&&m(x.map.channel),aoMapUv:le&&m(x.aoMap.channel),lightMapUv:ue&&m(x.lightMap.channel),bumpMapUv:he&&m(x.bumpMap.channel),normalMapUv:_e&&m(x.normalMap.channel),displacementMapUv:$e&&m(x.displacementMap.channel),emissiveMapUv:ze&&m(x.emissiveMap.channel),metalnessMapUv:Xe&&m(x.metalnessMap.channel),roughnessMapUv:Ue&&m(x.roughnessMap.channel),anisotropyMapUv:Y&&m(x.anisotropyMap.channel),clearcoatMapUv:pe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:X&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&m(x.sheenRoughnessMap.channel),specularMapUv:Z&&m(x.specularMap.channel),specularColorMapUv:se&&m(x.specularColorMap.channel),specularIntensityMapUv:me&&m(x.specularIntensityMap.channel),transmissionMapUv:Ie&&m(x.transmissionMap.channel),thicknessMapUv:F&&m(x.thicknessMap.channel),alphaMapUv:te&&m(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||P),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(ke||te),fog:!!T,useFog:x.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ee,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function p(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)C.push(R),C.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(C,x),w(C,x),C.push(n.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function g(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapCubeUVHeight),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.morphAttributeCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function w(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let C=d[x.type],R;if(C){let L=Zn[C];R=Hf.clone(L.uniforms)}else R=x.uniforms;return R}function v(x,C){let R=h.get(C);return R!==void 0?++R.usedTimes:(R=new cS(n,C,x,r),c.push(R),h.set(C,R)),R}function E(x){if(--x.usedTimes===0){let C=c.indexOf(x);c[C]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:v,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:S}}function fS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,_,p,g){let w=n[e];return w===void 0?(w={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},n[e]=w):(w.id=u.id,w.object=u,w.geometry=d,w.material=m,w.materialVariant=o(u),w.groupOrder=_,w.renderOrder=u.renderOrder,w.z=p,w.group=g),e++,w}function l(u,d,m,_,p,g,w){w.reversedDepth===!0&&(p=-p);let y=a(u,d,m,_,p,g);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(u,d,m,_,p,g){let w=a(u,d,m,_,p,g);m.transmission>0?i.unshift(w):m.transparent===!0?r.unshift(w):t.unshift(w)}function h(u,d){t.length>1&&t.sort(u||pS),i.length>1&&i.sort(d||lp),r.length>1&&r.sort(d||lp)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function mS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new cp,n.set(i,[o])):r>=s.length?(o=new cp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Je};break;case"SpotLight":t={position:new N,direction:new N,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function _S(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xS=0;function yS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vS(n){let e=new gS,t=_S(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new yt,o=new yt;function a(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,w=0,y=0,v=0,E=0,b=0,S=0,x=0,C=0,R=0;c.sort(yS);for(let O=0,B=c.length;O<B;O++){let T=c[O],D=T.color,z=T.intensity,W=T.distance,oe=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ri?oe=T.shadow.map.texture:oe=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=D.r*z,f+=D.g*z,u+=D.b*z;else if(T.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(T.sh.coefficients[$],z);R++}else if(T.isSunLight){let $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,ne=t.get(T);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=oe;let Pe=Q.getViewportCount();for(let Ee=0;Ee<Pe;Ee++)i.sunShadowMatrix[_+Ee]=Q.getMatrix(Ee),i.sunShadowCascade[_+Ee]=Q._cascadeData[Ee];_+=Pe,m++}i.sun[d]=$,d++}else if(T.isDirectionalLight){let $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,ne=t.get(T);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=T.shadow.matrix,E++}i.directional[p]=$,p++}else if(T.isSpotLight){let $=e.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(D).multiplyScalar(z),$.distance=W,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,i.spot[w]=$;let Q=T.shadow;if(T.map&&(i.spotLightMap[x]=T.map,x++,Q.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[w]=Q.matrix,T.castShadow){let ne=t.get(T);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.spotShadow[w]=ne,i.spotShadowMap[w]=oe,S++}w++}else if(T.isRectAreaLight){let $=e.get(T);$.color.copy(D).multiplyScalar(z),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=$,y++}else if(T.isPointLight){let $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){let Q=T.shadow,ne=t.get(T);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=oe,i.pointShadowMatrix[g]=T.shadow.matrix,b++}i.point[g]=$,g++}else if(T.isHemisphereLight){let $=e.get(T);$.skyColor.copy(T.color).multiplyScalar(z),$.groundColor.copy(T.groundColor).multiplyScalar(z),i.hemi[v]=$,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==w||L.rectAreaLength!==y||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==S||L.numSpotMaps!==x||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=w,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+x-C,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=d,L.directionalLength=p,L.pointLength=g,L.spotLength=w,L.rectAreaLength=y,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=S,L.numSpotMaps=x,L.numLightProbes=R,i.version=xS++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let w=0,y=c.length;w<y;w++){let v=c[w];if(v.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),u++}else if(v.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function hp(n){let e=new vS(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function MS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new hp(n),e.set(r,[a])):s>=o.length?(a=new hp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var SS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bS=`uniform sampler2D shadow_pass;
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
}`,wS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ES=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],up=new yt,so=new N,Eh=new N;function AS(n,e,t){let i=new Lr,r=new Me,s=new Me,o=new Et,a=new va,l=new Ma,c={},h=t.maxTextureSize,f={[Xn]:en,[en]:Xn,[$n]:$n},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:SS,fragmentShader:bS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(b,S,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Da&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(qn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=g!==this.type;B&&S.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(D=>D.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,D=b.length;T<D;T++){let z=b[T],W=z.shadow;if(W===void 0){qe("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let oe=W.getFrameExtents();r.multiply(oe),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,W.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Vr){if(z.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new sn(r.x,r.y,{format:Ri,type:In,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new vi(r.x,r.y,Rn),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=Vn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut}else z.isPointLight?(W.map=new Al(r.x),W.map.depthTexture=new da(r.x,Cn)):(W.map=new sn(r.x,r.y),W.map.depthTexture=new vi(r.x,r.y,Cn)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=Vn,this.type===Ys?(W.map.depthTexture.compareFunction=$?Sl:Ml,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();z.isPointLight!==!0&&W.updateMatrices(z,x);for(let ne=0;ne<Q;ne++){let Pe=W.getCamera(ne);if(z.isPointLight){let Ee=W.camera,ve=W.matrix,Ve=z.distance||Ee.far;Ve!==Ee.far&&(Ee.far=Ve,Ee.updateProjectionMatrix()),so.setFromMatrixPosition(z.matrixWorld),Ee.position.copy(so),Eh.copy(Ee.position),Eh.add(wS[ne]),Ee.up.copy(ES[ne]),Ee.lookAt(Eh),Ee.updateMatrixWorld(),ve.makeTranslation(-so.x,-so.y,-so.z),up.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(up,Ee.coordinateSystem,Ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(W.map),n.clear());let Ee=W.getViewport(ne);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),O.viewport(o)}i=W.getFrustum(ne),v(S,x,Pe,z,this.type)}W.isPointLightShadow!==!0&&this.type===Vr&&w(W,x),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,R,L)};function w(b,S){let x=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(r.x,r.y,{format:Ri,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,x,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,x,d,_,null)}function y(b,S,x,C){let R=null,L=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=x.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=R.uuid,B=S.uuid,T=c[O];T===void 0&&(T={},c[O]=T);let D=T[B];D===void 0&&(D=R.clone(),T[B]=D,S.addEventListener("dispose",E)),R=D}if(R.visible=S.visible,R.wireframe=S.wireframe,C===Vr?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:f[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=x}return R}function v(b,S,x,C,R){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Vr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let B=e.update(b),T=b.material;if(Array.isArray(T)){let D=B.groups;for(let z=0,W=D.length;z<W;z++){let oe=D[z],$=T[oe.materialIndex];if($&&$.visible){let Q=y(b,$,C,R);b.onBeforeShadow(n,b,S,x,B,Q,oe),n.renderBufferDirect(x,null,B,Q,b,oe),b.onAfterShadow(n,b,S,x,B,Q,oe)}}}else if(T.visible){let D=y(b,T,C,R);b.onBeforeShadow(n,b,S,x,B,D,null),n.renderBufferDirect(x,null,B,D,b,null),b.onAfterShadow(n,b,S,x,B,D,null)}}let O=b.children;for(let B=0,T=O.length;B<T;B++)v(O[B],S,x,C,R)}function E(b){b.target.removeEventListener("dispose",E);for(let x in c){let C=c[x],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function TS(n,e){function t(){let F=!1,fe=new Et,te=null,ge=new Et(0,0,0,0);return{setMask:function(ye){te!==ye&&!F&&(n.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){F=ye},setClear:function(ye,ae,Ge,Oe,_t){_t===!0&&(ye*=Oe,ae*=Oe,Ge*=Oe),fe.set(ye,ae,Ge,Oe),ge.equals(fe)===!1&&(n.clearColor(ye,ae,Ge,Oe),ge.copy(fe))},reset:function(){F=!1,te=null,ge.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,te=null,ge=null,ye=null;return{setReversed:function(ae){if(fe!==ae){let Ge=e.get("EXT_clip_control");ae?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),fe=ae;let Oe=ye;ye=null,this.setClear(Oe)}},getReversed:function(){return fe},setTest:function(ae){ae?ie(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(ae){te!==ae&&!F&&(n.depthMask(ae),te=ae)},setFunc:function(ae){if(fe&&(ae=Uf[ae]),ge!==ae){switch(ae){case Ko:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Qo:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case ta:n.depthFunc(n.GEQUAL);break;case na:n.depthFunc(n.GREATER);break;case ia:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=ae}},setLocked:function(ae){F=ae},setClear:function(ae){ye!==ae&&(ye=ae,fe&&(ae=1-ae),n.clearDepth(ae))},reset:function(){F=!1,te=null,ge=null,ye=null,fe=!1}}}function r(){let F=!1,fe=null,te=null,ge=null,ye=null,ae=null,Ge=null,Oe=null,_t=null;return{setTest:function(ht){F||(ht?ie(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ht){fe!==ht&&!F&&(n.stencilMask(ht),fe=ht)},setFunc:function(ht,Mn,Pn){(te!==ht||ge!==Mn||ye!==Pn)&&(n.stencilFunc(ht,Mn,Pn),te=ht,ge=Mn,ye=Pn)},setOp:function(ht,Mn,Pn){(ae!==ht||Ge!==Mn||Oe!==Pn)&&(n.stencilOp(ht,Mn,Pn),ae=ht,Ge=Mn,Oe=Pn)},setLocked:function(ht){F=ht},setClear:function(ht){_t!==ht&&(n.clearStencil(ht),_t=ht)},reset:function(){F=!1,fe=null,te=null,ge=null,ye=null,ae=null,Ge=null,Oe=null,_t=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,p=!1,g=null,w=null,y=null,v=null,E=null,b=null,S=null,x=new Je(0,0,0),C=0,R=!1,L=null,O=null,B=null,T=null,D=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),W=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=oe>=2);let Q=null,ne={},Pe=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),ve=new Et().fromArray(Pe),Ve=new Et().fromArray(Ee);function Ke(F,fe,te,ge){let ye=new Uint8Array(4),ae=n.createTexture();n.bindTexture(F,ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<te;Ge++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(fe+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return ae}let J={};J[n.TEXTURE_2D]=Ke(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(br),he(!1),_e(Xc),ie(n.CULL_FACE),le(qn);function ie(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function be(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function He(F,fe){return u[F]!==fe?(n.bindFramebuffer(F,fe),u[F]=fe,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ce(F,fe){let te=m,ge=!1;if(F){te=d.get(fe),te===void 0&&(te=[],d.set(fe,te));let ye=F.textures;if(te.length!==ye.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ge=ye.length;ae<Ge;ae++)te[ae]=n.COLOR_ATTACHMENT0+ae;te.length=ye.length,ge=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ge=!0);ge&&n.drawBuffers(te)}function ke(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let st={[Xi]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[rf]:n.FUNC_REVERSE_SUBTRACT};st[sf]=n.MIN,st[of]=n.MAX;let j={[af]:n.ZERO,[lf]:n.ONE,[cf]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[uf]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[pf]:n.ONE_MINUS_DST_COLOR,[df]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function le(F,fe,te,ge,ye,ae,Ge,Oe,_t,ht){if(F===qn){p===!0&&(be(n.BLEND),p=!1);return}if(p===!1&&(ie(n.BLEND),p=!0),F!==tf){if(F!==g||ht!==R){if((w!==Xi||E!==Xi)&&(n.blendEquation(n.FUNC_ADD),w=Xi,E=Xi),ht)switch(F){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}y=null,v=null,b=null,S=null,x.set(0,0,0),C=0,g=F,R=ht}return}ye=ye||fe,ae=ae||te,Ge=Ge||ge,(fe!==w||ye!==E)&&(n.blendEquationSeparate(st[fe],st[ye]),w=fe,E=ye),(te!==y||ge!==v||ae!==b||Ge!==S)&&(n.blendFuncSeparate(j[te],j[ge],j[ae],j[Ge]),y=te,v=ge,b=ae,S=Ge),(Oe.equals(x)===!1||_t!==C)&&(n.blendColor(Oe.r,Oe.g,Oe.b,_t),x.copy(Oe),C=_t),g=F,R=!1}function ue(F,fe){F.side===$n?be(n.CULL_FACE):ie(n.CULL_FACE);let te=F.side===en;fe&&(te=!te),he(te),F.blending===Hr&&F.transparent===!1?le(qn):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let ge=F.stencilWrite;a.setTest(ge),ge&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){L!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),L=F)}function _e(F){F!==Qd?(ie(n.CULL_FACE),F!==O&&(F===Xc?n.cullFace(n.BACK):F===ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),O=F}function $e(F){F!==B&&(W&&n.lineWidth(F),B=F)}function ze(F,fe,te){F?(ie(n.POLYGON_OFFSET_FILL),(T!==fe||D!==te)&&(T=fe,D=te,o.getReversed()&&(fe=-fe),n.polygonOffset(fe,te))):be(n.POLYGON_OFFSET_FILL)}function Xe(F){F?ie(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Ue(F){F===void 0&&(F=n.TEXTURE0+z-1),Q!==F&&(n.activeTexture(F),Q=F)}function P(F,fe,te){te===void 0&&(Q===null?te=n.TEXTURE0+z-1:te=Q);let ge=ne[te];ge===void 0&&(ge={type:void 0,texture:void 0},ne[te]=ge),(ge.type!==F||ge.texture!==fe)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(F,fe||J[F]),ge.type=F,ge.texture=fe)}function et(){let F=ne[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function M(){try{n.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function k(){try{n.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function pe(){try{n.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function xe(){try{n.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function K(){try{n.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function re(){try{n.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Se(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function X(F,fe){f[F]!==fe&&(n.pixelStorei(F,fe),f[F]=fe)}function ee(F){ve.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ve.copy(F))}function Z(F){Ve.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Ve.copy(F))}function se(F,fe){let te=c.get(fe);te===void 0&&(te=new WeakMap,c.set(fe,te));let ge=te.get(F);ge===void 0&&(ge=n.getUniformBlockIndex(fe,F.name),te.set(F,ge))}function me(F,fe){let ge=c.get(fe).get(F);l.get(fe)!==ge&&(n.uniformBlockBinding(fe,ge,F.__bindingPointIndex),l.set(fe,ge))}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,ne={},u={},d=new WeakMap,m=[],_=null,p=!1,g=null,w=null,y=null,v=null,E=null,b=null,S=null,x=new Je(0,0,0),C=0,R=!1,L=null,O=null,B=null,T=null,D=null,ve.set(0,0,n.canvas.width,n.canvas.height),Ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:be,bindFramebuffer:He,drawBuffers:Ce,useProgram:ke,setBlending:le,setMaterial:ue,setFlipSided:he,setCullFace:_e,setLineWidth:$e,setPolygonOffset:ze,setScissorTest:Xe,activeTexture:Ue,bindTexture:P,unbindTexture:et,compressedTexImage2D:je,compressedTexImage3D:I,texImage2D:K,texImage3D:re,pixelStorei:X,getParameter:Se,updateUBOMapping:se,uniformBlockBinding:me,texStorage2D:pe,texStorage3D:xe,texSubImage2D:M,texSubImage3D:k,compressedTexSubImage2D:G,compressedTexSubImage3D:Y,scissor:ee,viewport:Z,reset:Ie}}function CS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,f=new Set,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,M){return m?new OffscreenCanvas(I,M):Ss("canvas")}function p(I,M,k){let G=1,Y=je(I);if((Y.width>k||Y.height>k)&&(G=k/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(G*Y.width),xe=Math.floor(G*Y.height);u===void 0&&(u=_(pe,xe));let K=M?_(pe,xe):u;return K.width=pe,K.height=xe,K.getContext("2d").drawImage(I,0,0,pe,xe),qe("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+pe+"x"+xe+")."),K}else return"data"in I&&qe("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),I;return I}function g(I){return I.generateMipmaps}function w(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,M,k,G,Y,pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;G&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),k===n.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),M===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),k===n.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),k===n.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let re=pe?Ms:ot.getTransfer(Y);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=re===dt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),k===n.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function E(I,M){let k;return I?M===null||M===Cn||M===Wr?k=n.DEPTH24_STENCIL8:M===Rn?k=n.DEPTH32F_STENCIL8:M===Gr&&(k=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cn||M===Wr?k=n.DEPTH_COMPONENT24:M===Rn?k=n.DEPTH_COMPONENT32F:M===Gr&&(k=n.DEPTH_COMPONENT16),k}function b(I,M){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ut&&I.minFilter!==Vt?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function S(I){let M=I.target;M.removeEventListener("dispose",S),C(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function x(I){let M=I.target;M.removeEventListener("dispose",x),L(M)}function C(I){let M=i.get(I);if(M.__webglInit===void 0)return;let k=I.source,G=d.get(k);if(G){let Y=G[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(I),Object.keys(G).length===0&&d.delete(k)}i.remove(I)}function R(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let k=I.source,G=d.get(k);delete G[M.__cacheKey],o.memory.textures--}function L(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let Y=0;Y<M.__webglFramebuffer[G].length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[G][Y]);else n.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)n.deleteFramebuffer(M.__webglFramebuffer[G]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=I.textures;for(let G=0,Y=k.length;G<Y;G++){let pe=i.get(k[G]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(k[G])}i.remove(I)}let O=0;function B(){O=0}function T(){return O}function D(I){O=I}function z(){let I=O;return I>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,I}function W(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function oe(I,M){let k=i.get(I);if(I.isVideoTexture&&P(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let G=I.image;if(G===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,I,M);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function $(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){be(k,I,M);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Q(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){be(k,I,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function ne(I,M){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){He(k,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let Pe={[wr]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},Ee={[Ut]:n.NEAREST,[Sf]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ve={[Af]:n.NEVER,[Pf]:n.ALWAYS,[Tf]:n.LESS,[Ml]:n.LEQUAL,[Cf]:n.EQUAL,[Sl]:n.GEQUAL,[Rf]:n.GREATER,[If]:n.NOTEQUAL};function Ve(I,M){if(M.type===Rn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vt||M.magFilter===Oa||M.magFilter===Ks||M.magFilter===Ti||M.minFilter===Vt||M.minFilter===Oa||M.minFilter===Ks||M.minFilter===Ti)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Pe[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Pe[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Pe[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ee[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ee[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ut||M.minFilter!==Ks&&M.minFilter!==Ti||M.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(I,M){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",S));let G=M.source,Y=d.get(G);Y===void 0&&(Y={},d.set(G,Y));let pe=W(M);if(pe!==I.__cacheKey){Y[pe]===void 0&&(Y[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Y[pe].usedTimes++;let xe=Y[I.__cacheKey];xe!==void 0&&(Y[I.__cacheKey].usedTimes--,xe.usedTimes===0&&R(M)),I.__cacheKey=pe,I.__webglTexture=Y[pe].texture}return k}function J(I,M,k){return Math.floor(Math.floor(I/k)/M)}function ie(I,M,k,G){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,G,M.data);else{pe.sort((X,ee)=>X.start-ee.start);let xe=0;for(let X=1;X<pe.length;X++){let ee=pe[xe],Z=pe[X],se=ee.start+ee.count,me=J(Z.start,M.width,4),Ie=J(ee.start,M.width,4);Z.start<=se+1&&me===Ie&&J(Z.start+Z.count-1,M.width,4)===me?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++xe,pe[xe]=Z)}pe.length=xe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let X=0,ee=pe.length;X<ee;X++){let Z=pe[X],se=Math.floor(Z.start/4),me=Math.ceil(Z.count/4),Ie=se%M.width,F=Math.floor(se/M.width),fe=me,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Ie,F,fe,te,k,G,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function be(I,M,k){let G=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=n.TEXTURE_3D);let Y=Ke(I,M),pe=M.source;t.bindTexture(G,I.__webglTexture,n.TEXTURE0+k);let xe=i.get(pe);if(pe.version!==xe.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=ot.getPrimaries(ot.workingColorSpace),ge=M.colorSpace===li?null:ot.getPrimaries(M.colorSpace),ye=M.colorSpace===li||te===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let re=p(M.image,!1,r.maxTextureSize);re=et(M,re);let Se=s.convert(M.format,M.colorSpace),X=s.convert(M.type),ee=v(M.internalFormat,Se,X,M.normalized,M.colorSpace,M.isVideoTexture);Ve(G,M);let Z,se=M.mipmaps,me=M.isVideoTexture!==!0,Ie=xe.__version===void 0||Y===!0,F=pe.dataReady,fe=b(M,re);if(M.isDepthTexture)ee=E(M.format===Ci,M.type),Ie&&(me?t.texStorage2D(n.TEXTURE_2D,1,ee,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ee,re.width,re.height,0,Se,X,null));else if(M.isDataTexture)if(se.length>0){me&&Ie&&t.texStorage2D(n.TEXTURE_2D,fe,ee,se[0].width,se[0].height);for(let te=0,ge=se.length;te<ge;te++)Z=se[te],me?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Z.width,Z.height,Se,X,Z.data):t.texImage2D(n.TEXTURE_2D,te,ee,Z.width,Z.height,0,Se,X,Z.data);M.generateMipmaps=!1}else me?(Ie&&t.texStorage2D(n.TEXTURE_2D,fe,ee,re.width,re.height),F&&ie(M,re,Se,X)):t.texImage2D(n.TEXTURE_2D,0,ee,re.width,re.height,0,Se,X,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){me&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ee,se[0].width,se[0].height,re.depth);for(let te=0,ge=se.length;te<ge;te++)if(Z=se[te],M.format!==yn)if(Se!==null)if(me){if(F)if(M.layerUpdates.size>0){let ye=yh(Z.width,Z.height,M.format,M.type);for(let ae of M.layerUpdates){let Ge=Z.data.subarray(ae*ye/Z.data.BYTES_PER_ELEMENT,(ae+1)*ye/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,ae,Z.width,Z.height,1,Se,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Z.width,Z.height,re.depth,Se,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,ee,Z.width,Z.height,re.depth,0,Z.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Z.width,Z.height,re.depth,Se,X,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,ee,Z.width,Z.height,re.depth,0,Se,X,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{me&&Ie&&t.texStorage2D(n.TEXTURE_2D,fe,ee,se[0].width,se[0].height);for(let te=0,ge=se.length;te<ge;te++)Z=se[te],M.format!==yn?Se!==null?me?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,Z.width,Z.height,Se,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,te,ee,Z.width,Z.height,0,Z.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Z.width,Z.height,Se,X,Z.data):t.texImage2D(n.TEXTURE_2D,te,ee,Z.width,Z.height,0,Se,X,Z.data)}else if(M.isDataArrayTexture)if(me){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ee,re.width,re.height,re.depth),F)if(M.layerUpdates.size>0){let te=yh(re.width,re.height,M.format,M.type);for(let ge of M.layerUpdates){let ye=re.data.subarray(ge*te/re.data.BYTES_PER_ELEMENT,(ge+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,re.width,re.height,1,Se,X,ye)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,X,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,re.width,re.height,re.depth,0,Se,X,re.data);else if(M.isData3DTexture)me?(Ie&&t.texStorage3D(n.TEXTURE_3D,fe,ee,re.width,re.height,re.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,X,re.data)):t.texImage3D(n.TEXTURE_3D,0,ee,re.width,re.height,re.depth,0,Se,X,re.data);else if(M.isFramebufferTexture){if(Ie)if(me)t.texStorage2D(n.TEXTURE_2D,fe,ee,re.width,re.height);else{let te=re.width,ge=re.height;for(let ye=0;ye<fe;ye++)t.texImage2D(n.TEXTURE_2D,ye,ee,te,ge,0,Se,X,null),te>>=1,ge>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),re.parentNode!==te){te.appendChild(re),f.add(M),te.onpaint=ge=>{let ye=ge.changedElements;for(let ae of f)ye.includes(ae.image)&&(ae.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{let ye=n.RGBA,ae=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,ae,Ge,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(me&&Ie){let te=je(se[0]);t.texStorage2D(n.TEXTURE_2D,fe,ee,te.width,te.height)}for(let te=0,ge=se.length;te<ge;te++)Z=se[te],me?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Se,X,Z):t.texImage2D(n.TEXTURE_2D,te,ee,Se,X,Z);M.generateMipmaps=!1}else if(me){if(Ie){let te=je(re);t.texStorage2D(n.TEXTURE_2D,fe,ee,te.width,te.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,X,re)}else t.texImage2D(n.TEXTURE_2D,0,ee,Se,X,re);g(M)&&w(G),xe.__version=pe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function He(I,M,k){if(M.image.length!==6)return;let G=Ke(I,M),Y=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let pe=i.get(Y);if(Y.version!==pe.__version||G===!0){t.activeTexture(n.TEXTURE0+k);let xe=ot.getPrimaries(ot.workingColorSpace),K=M.colorSpace===li?null:ot.getPrimaries(M.colorSpace),re=M.colorSpace===li||xe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,X=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let ae=0;ae<6;ae++)!Se&&!X?ee[ae]=p(M.image[ae],!0,r.maxCubemapSize):ee[ae]=X?M.image[ae].image:M.image[ae],ee[ae]=et(M,ee[ae]);let Z=ee[0],se=s.convert(M.format,M.colorSpace),me=s.convert(M.type),Ie=v(M.internalFormat,se,me,M.normalized,M.colorSpace),F=M.isVideoTexture!==!0,fe=pe.__version===void 0||G===!0,te=Y.dataReady,ge=b(M,Z);Ve(n.TEXTURE_CUBE_MAP,M);let ye;if(Se){F&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ie,Z.width,Z.height);for(let ae=0;ae<6;ae++){ye=ee[ae].mipmaps;for(let Ge=0;Ge<ye.length;Ge++){let Oe=ye[Ge];M.format!==yn?se!==null?F?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge,0,0,Oe.width,Oe.height,se,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge,Ie,Oe.width,Oe.height,0,Oe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge,0,0,Oe.width,Oe.height,se,me,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge,Ie,Oe.width,Oe.height,0,se,me,Oe.data)}}}else{if(ye=M.mipmaps,F&&fe){ye.length>0&&ge++;let ae=je(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ie,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(X){F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ee[ae].width,ee[ae].height,se,me,ee[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ie,ee[ae].width,ee[ae].height,0,se,me,ee[ae].data);for(let Ge=0;Ge<ye.length;Ge++){let _t=ye[Ge].image[ae].image;F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge+1,0,0,_t.width,_t.height,se,me,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge+1,Ie,_t.width,_t.height,0,se,me,_t.data)}}else{F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,se,me,ee[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ie,se,me,ee[ae]);for(let Ge=0;Ge<ye.length;Ge++){let Oe=ye[Ge];F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge+1,0,0,se,me,Oe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge+1,Ie,se,me,Oe.image[ae])}}}g(M)&&w(n.TEXTURE_CUBE_MAP),pe.__version=Y.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ce(I,M,k,G,Y,pe){let xe=s.convert(k.format,k.colorSpace),K=s.convert(k.type),re=v(k.internalFormat,xe,K,k.normalized,k.colorSpace),Se=i.get(M),X=i.get(k);if(X.__renderTarget=M,!Se.__hasExternalTextures){let ee=Math.max(1,M.width>>pe),Z=Math.max(1,M.height>>pe);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,pe,re,ee,Z,M.depth,0,xe,K,null):t.texImage2D(Y,pe,re,ee,Z,0,xe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ue(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Y,X.__webglTexture,0,Xe(M)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,Y,X.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let G=M.depthTexture,Y=G&&G.isDepthTexture?G.type:null,pe=E(M.stencilBuffer,Y),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ue(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(M),pe,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,I)}else{let G=M.textures;for(let Y=0;Y<G.length;Y++){let pe=G[Y],xe=s.convert(pe.format,pe.colorSpace),K=s.convert(pe.type),re=v(pe.internalFormat,xe,K,pe.normalized,pe.colorSpace);Ue(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(M),re,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(M),re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(I,M,k){let G=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(M.depthTexture);if(Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,M.depthTexture.addEventListener("dispose",S)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,M.depthTexture);let Se=s.convert(M.depthTexture.format),X=s.convert(M.depthTexture.type),ee;M.depthTexture.format===Vn?ee=n.DEPTH_COMPONENT24:M.depthTexture.format===Ci&&(ee=n.DEPTH24_STENCIL8);for(let Z=0;Z<6;Z++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ee,M.width,M.height,0,Se,X,null)}}else oe(M.depthTexture,0);let pe=Y.__webglTexture,xe=Xe(M),K=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,re=M.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Vn)Ue(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,pe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,pe,0);else if(M.depthTexture.format===Ci)Ue(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,pe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(I){let M=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let G=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=G}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let G=0;G<6;G++)st(M.__webglFramebuffer[G],I,G);else{let G=I.texture.mipmaps;G&&G.length>0?st(M.__webglFramebuffer[0],I,0):st(M.__webglFramebuffer,I,0)}else if(k){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=n.createRenderbuffer(),ke(M.__webglDepthbuffer[G],I,!1);else{let Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,pe)}}else{let G=I.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ke(M.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,M,k){let G=i.get(I);M!==void 0&&Ce(G.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&j(I)}function ue(I){let M=I.texture,k=i.get(I),G=i.get(M);I.addEventListener("dispose",x);let Y=I.textures,pe=I.isWebGLCubeRenderTarget===!0,xe=Y.length>1;if(xe||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=M.version,o.memory.textures++),pe){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let re=0;re<M.mipmaps.length;re++)k.__webglFramebuffer[K][re]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(xe)for(let K=0,re=Y.length;K<re;K++){let Se=i.get(Y[K]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ue(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){let re=Y[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let Se=s.convert(re.format,re.colorSpace),X=s.convert(re.type),ee=v(re.internalFormat,Se,X,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),Z=Xe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)Ce(k.__webglFramebuffer[K][re],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,re);else Ce(k.__webglFramebuffer[K],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);g(M)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let K=0,re=Y.length;K<re;K++){let Se=Y[K],X=i.get(Se),ee=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,X.__webglTexture),Ve(ee,Se),Ce(k.__webglFramebuffer,I,Se,n.COLOR_ATTACHMENT0+K,ee,0),g(Se)&&w(ee)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,G.__webglTexture),Ve(K,M),M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)Ce(k.__webglFramebuffer[re],I,M,n.COLOR_ATTACHMENT0,K,re);else Ce(k.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,K,0);g(M)&&w(K),t.unbindTexture()}I.depthBuffer&&j(I)}function he(I){let M=I.textures;for(let k=0,G=M.length;k<G;k++){let Y=M[k];if(g(Y)){let pe=y(I),xe=i.get(Y).__webglTexture;t.bindTexture(pe,xe),w(pe),t.unbindTexture()}}}let _e=[],$e=[];function ze(I){if(I.samples>0){if(Ue(I)===!1){let M=I.textures,k=I.width,G=I.height,Y=n.COLOR_BUFFER_BIT,pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(I),K=M.length>1;if(K)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let re=I.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let X=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,k,G,0,0,k,G,Y,n.NEAREST),l===!0&&(_e.length=0,$e.length=0,_e.push(n.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(_e.push(pe),$e.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let X=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Xe(I){return Math.min(r.maxSamples,I.samples)}function Ue(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function P(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function et(I,M){let k=I.colorSpace,G=I.format,Y=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==vs&&k!==li&&(ot.getTransfer(k)===dt?(G!==yn||Y!==an)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",k)),M}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.getTextureUnits=T,this.setTextureUnits=D,this.setTexture2D=oe,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=ne,this.rebindTextures=le,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ue,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function RS(n,e){function t(i,r=li){let s,o=ot.getTransfer(r);if(i===an)return n.UNSIGNED_BYTE;if(i===ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===oh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Ba)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===hh)return n.RGB;if(i===yn)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===js||i===Qs||i===eo||i===to)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===$a||i===qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Za||i===Ja||i===Ka||i===ja||i===no||i===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ya||i===Za)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ja)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return s.COMPRESSED_R11_EAC;if(i===ja)return s.COMPRESSED_SIGNED_R11_EAC;if(i===no)return s.COMPRESSED_RG11_EAC;if(i===Qa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===el)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===al)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===ml||i===gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pl)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===xl||i===io||i===yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var IS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:IS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Hn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Nh,g={},w=t.getContextAttributes(),y=null,v=null,E=[],b=[],S=new Me,x=null,C=null,R=new zt;R.viewport=new Et;let L=new zt;L.viewport=new Et;let O=[R,L],B=new Na,T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=E[J];return ie===void 0&&(ie=new Ir,E[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=E[J];return ie===void 0&&(ie=new Ir,E[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=E[J];return ie===void 0&&(ie=new Ir,E[J]=ie),ie.getHandSpace()};function z(J){let ie=b.indexOf(J.inputSource);if(ie===-1)return;let be=E[ie];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",oe);for(let J=0;J<E.length;J++){let ie=b[J];ie!==null&&(b[J]=null,E[J].disconnect(ie))}T=null,D=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(y),d=null,u=null,f=null,r=null,v=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",W),r.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,He=null,Ce=null;w.depth&&(Ce=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=w.stencil?Ci:Vn,He=w.stencil?Wr:Cn);let ke={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new sn(u.textureWidth,u.textureHeight,{format:yn,type:an,depthTexture:new vi(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new sn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ke.setContext(r),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(J){for(let ie=0;ie<J.removed.length;ie++){let be=J.removed[ie],He=b.indexOf(be);He>=0&&(b[He]=null,E[He].disconnect(be))}for(let ie=0;ie<J.added.length;ie++){let be=J.added[ie],He=b.indexOf(be);if(He===-1){for(let ke=0;ke<E.length;ke++)if(ke>=b.length){b.push(be),He=ke;break}else if(b[ke]===null){b[ke]=be,He=ke;break}if(He===-1)break}let Ce=E[He];Ce&&Ce.connect(be)}}let $=new N,Q=new N;function ne(J,ie,be){$.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(be.matrixWorld);let He=$.distanceTo(Q),Ce=ie.projectionMatrix.elements,ke=be.projectionMatrix.elements,st=Ce[14]/(Ce[10]-1),j=Ce[14]/(Ce[10]+1),le=(Ce[9]+1)/Ce[5],ue=(Ce[9]-1)/Ce[5],he=(Ce[8]-1)/Ce[0],_e=(ke[8]+1)/ke[0],$e=st*he,ze=st*_e,Xe=He/(-he+_e),Ue=Xe*-he;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ue),J.translateZ(Xe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let P=st+Xe,et=j+Xe,je=$e-Ue,I=ze+(He-Ue),M=le*j/et*P,k=ue*j/et*P;J.projectionMatrix.makePerspective(je,I,M,k,P,et),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Pe(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ie=J.near,be=J.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(be=p.depthFar)),B.near=L.near=R.near=ie,B.far=L.far=R.far=be,(T!==B.near||D!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),T=B.near,D=B.far),B.layers.mask=J.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let He=J.parent,Ce=B.cameras;Pe(B,He);for(let ke=0;ke<Ce.length;ke++)Pe(Ce[ke],He);Ce.length===2?ne(B,R,L):B.projectionMatrix.copy(R.projectionMatrix),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Ee(J,B,He)};function Ee(J,ie,be){be===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Tr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(J){return g[J]};let ve=null;function Ve(J,ie){if(h=ie.getViewerPose(c||o),m=ie,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let He=!1;be.length!==B.cameras.length&&(B.cameras.length=0,He=!0);for(let j=0;j<be.length;j++){let le=be[j],ue=null;if(d!==null)ue=d.getViewport(le);else{let _e=f.getViewSubImage(u,le);ue=_e.viewport,j===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let he=O[j];he===void 0&&(he=new zt,he.layers.enable(j),he.viewport=new Et,O[j]=he),he.matrix.fromArray(le.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(le.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ue.x,ue.y,ue.width,ue.height),j===0&&(B.matrix.copy(he.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),He===!0&&B.cameras.push(he)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let j=f.getDepthInformation(be[0]);j&&j.isValid&&j.texture&&p.init(j,r.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let j=0;j<be.length;j++){let le=be[j].camera;if(le){let ue=g[le];ue||(ue=new Is,g[le]=ue);let he=f.getCameraImage(le);ue.sourceTexture=he}}}}for(let be=0;be<E.length;be++){let He=b[be],Ce=E[be];He!==null&&Ce!==void 0&&Ce.update(He,ie,c||o)}ve&&ve(J,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}let Ke=new dp;Ke.setAnimationLoop(Ve),this.setAnimationLoop=function(J){ve=J},this.dispose=function(){}}},LS=new yt,xp=new Ze;xp.set(-1,0,0,0,1,0,0,0,1);function NS(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,gh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,w,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,w,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=e.get(g),y=w.envMap,v=w.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){let b=E.program;i.uniformBlockBinding(v,b)}function c(v,E){let b=r[v.id];b===void 0&&(p(v),b=h(v),r[v.id]=b,v.addEventListener("dispose",w));let S=E.program;i.updateUBOMapping(v,S);let x=e.render.frame;s[v.id]!==x&&(u(v),s[v.id]=x)}function h(v){let E=f();v.__bindingPointIndex=E;let b=n.createBuffer(),S=v.__size,x=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let E=r[v.id],b=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let x=0,C=b.length;x<C;x++){let R=b[x];if(Array.isArray(R))for(let L=0,O=R.length;L<O;L++)d(R[L],x,L,S);else d(R,x,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,E,b,S){if(_(v,E,b,S)===!0){let x=v.__offset,C=v.value;if(Array.isArray(C)){let R=0;for(let L=0;L<C.length;L++){let O=C[L],B=g(O);m(O,v.__data,R),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(C,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,v.__data)}}function m(v,E,b){typeof v=="number"||typeof v=="boolean"?E[0]=v:v.isMatrix3?(E[0]=v.elements[0],E[1]=v.elements[1],E[2]=v.elements[2],E[3]=0,E[4]=v.elements[3],E[5]=v.elements[4],E[6]=v.elements[5],E[7]=0,E[8]=v.elements[6],E[9]=v.elements[7],E[10]=v.elements[8],E[11]=0):ArrayBuffer.isView(v)?E.set(new v.constructor(v.buffer,v.byteOffset,E.length)):v.toArray(E,b)}function _(v,E,b,S){let x=v.value,C=E+"_"+b;if(S[C]===void 0)return typeof x=="number"||typeof x=="boolean"?S[C]=x:ArrayBuffer.isView(x)?S[C]=x.slice():S[C]=x.clone(),!0;{let R=S[C];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(v){let E=v.uniforms,b=0,S=16;for(let C=0,R=E.length;C<R;C++){let L=Array.isArray(E[C])?E[C]:[E[C]];for(let O=0,B=L.length;O<B;O++){let T=L[O],D=Array.isArray(T.value)?T.value:[T.value];for(let z=0,W=D.length;z<W;z++){let oe=D[z],$=g(oe),Q=b%S,ne=Q%$.boundary,Pe=Q+ne;b+=ne,Pe!==0&&S-Pe<$.storage&&(b+=S-Pe),T.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=b,b+=$.storage}}}let x=b%S;return x>0&&(b+=S-x),v.__size=b,v.__cache={},this}function g(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),E}function w(v){let E=v.target;E.removeEventListener("dispose",w);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function y(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:y}}var FS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function US(){return Yn===null&&(Yn=new ca(FS,16,16,Ri,In),Yn.name="DFG_LUT",Yn.minFilter=Vt,Yn.magFilter=Vt,Yn.wrapS=kn,Yn.wrapT=kn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var Tl=class{constructor(e={}){let{canvas:t=Nf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=an}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Ga,Ha,Va]),g=new Set([an,Cn,Gr,Wr,ka,za]),w=new Uint32Array(4),y=new Int32Array(4),v=new N,E=null,b=null,S=[],x=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,B=null,T=null,D=null;this._outputColorSpace=jt;let z=0,W=0,oe=null,$=-1,Q=null,ne=new Et,Pe=new Et,Ee=null,ve=new Je(0),Ve=0,Ke=t.width,J=t.height,ie=1,be=null,He=null,Ce=new Et(0,0,Ke,J),ke=new Et(0,0,Ke,J),st=!1,j=new Lr,le=!1,ue=!1,he=new yt,_e=new N,$e=new Et,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Ue(){return oe===null?ie:1}let P=i;function et(A,U){return t.getContext(A,U)}let je,I,M,k,G,Y,pe,xe,K,re,Se,X,ee,Z,se,me,Ie,F,fe,te,ge,ye,ae;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Mn,!1),P===null){let U="webgl2";if(P=et(U,A),P===null)throw et(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(A){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Ye("WebGLRenderer: "+A.message),A}function Ge(){je=new Gv(P),je.init(),ge=new RS(P,je),I=new Nv(P,je,e,ge),M=new TS(P,je),I.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),B=P.createFramebuffer(),T=P.createFramebuffer(),D=P.createFramebuffer(),k=new $v(P),G=new fS,Y=new CS(P,je,M,G,I,ge,k),pe=new Hv(R),xe=new Y_(P),ye=new Pv(P,xe),K=new Wv(P,xe,k,ye),re=new Yv(P,K,xe,ye,k),F=new qv(P,I,Y),se=new Dv(G),Se=new dS(R,pe,je,I,ye,se),X=new NS(R,G),ee=new mS,Z=new MS(je),Ie=new Iv(R,pe,M,re,m,l),me=new AS(R,re,I),ae=new DS(P,k,I,M),fe=new Lv(P,je,k),te=new Xv(P,je,k),k.programs=Se.programs,R.capabilities=I,R.extensions=je,R.properties=G,R.renderLists=ee,R.shadowMap=me,R.state=M,R.info=k}_!==an&&(C=new Jv(_,t.width,t.height,a,r,s));let Oe=new Dh(R,P);this.xr=Oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(Ke,J,!1))},this.getSize=function(A){return A.set(Ke,J)},this.setSize=function(A,U,q=!0){if(Oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ke=A,J=U,t.width=Math.floor(A*ie),t.height=Math.floor(U*ie),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Ke*ie,J*ie).floor()},this.setDrawingBufferSize=function(A,U,q){Ke=A,J=U,ie=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===an){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Ce)},this.setViewport=function(A,U,q,V){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,U,q,V),M.viewport(ne.copy(Ce).multiplyScalar(ie).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,U,q,V){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,U,q,V),M.scissor(Pe.copy(ke).multiplyScalar(ie).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){M.setScissorTest(st=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){He=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let V=0;if(A){let H=!1;if(oe!==null){let Re=oe.texture.format;H=p.has(Re)}if(H){let Re=oe.texture.type,Ne=g.has(Re),Te=Ie.getClearColor(),De=Ie.getClearAlpha(),Be=Te.r,tt=Te.g,rt=Te.b;Ne?(w[0]=Be,w[1]=tt,w[2]=rt,w[3]=De,P.clearBufferuiv(P.COLOR,0,w)):(y[0]=Be,y[1]=tt,y[2]=rt,y[3]=De,P.clearBufferiv(P.COLOR,0,y))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Ie.dispose(),ee.dispose(),Z.dispose(),G.dispose(),pe.dispose(),re.dispose(),ye.dispose(),ae.dispose(),Se.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Hh),Oe.removeEventListener("sessionend",Gh),Li.stop()};function _t(A){A.preventDefault(),fh("WebGLRenderer: Context Lost."),L=!0}function ht(){fh("WebGLRenderer: Context Restored."),L=!1;let A=k.autoReset,U=me.enabled,q=me.autoUpdate,V=me.needsUpdate,H=me.type;Ge(),k.autoReset=A,me.enabled=U,me.autoUpdate=q,me.needsUpdate=V,me.type=H}function Mn(A){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pn(A){let U=A.target;U.removeEventListener("dispose",Pn),Dp(U)}function Dp(A){Fp(A),G.remove(A)}function Fp(A){let U=G.get(A).programs;U!==void 0&&(U.forEach(function(q){Se.releaseProgram(q)}),A.isShaderMaterial&&Se.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,V,H,Re){U===null&&(U=ze);let Ne=H.isMesh&&H.matrixWorld.determinantAffine()<0,Te=Bp(A,U,q,V,H);M.setMaterial(V,Ne);let De=q.index,Be=1;if(V.wireframe===!0){if(De=K.getWireframeAttribute(q),De===void 0)return;Be=2}let tt=q.drawRange,rt=q.attributes.position,Fe=tt.start*Be,ut=(tt.start+tt.count)*Be;Re!==null&&(Fe=Math.max(Fe,Re.start*Be),ut=Math.min(ut,(Re.start+Re.count)*Be)),De!==null?(Fe=Math.max(Fe,0),ut=Math.min(ut,De.count)):rt!=null&&(Fe=Math.max(Fe,0),ut=Math.min(ut,rt.count));let Ct=ut-Fe;if(Ct<0||Ct===1/0)return;ye.setup(H,V,Te,q,De);let Mt,gt=fe;if(De!==null&&(Mt=xe.get(De),gt=te,gt.setIndex(Mt)),H.isMesh)V.wireframe===!0?(M.setLineWidth(V.wireframeLinewidth*Ue()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(H.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),M.setLineWidth(Gt*Ue()),H.isLineSegments?gt.setMode(P.LINES):H.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else H.isPoints?gt.setMode(P.POINTS):H.isSprite&&gt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(je.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Gt=H._multiDrawStarts,Le=H._multiDrawCounts,Yt=H._multiDrawCount,lt=De?xe.get(De).bytesPerElement:1,pn=G.get(V).currentProgram.getUniforms();for(let Ln=0;Ln<Yt;Ln++)pn.setValue(P,"_gl_DrawID",Ln),gt.render(Gt[Ln]/lt,Le[Ln])}else if(H.isInstancedMesh)gt.renderInstances(Fe,Ct,H.count);else if(q.isInstancedBufferGeometry){let Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,Gt);gt.renderInstances(Fe,Ct,Le)}else gt.render(Fe,Ct)};function Vh(A,U,q,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),le===!0&&se.setState(A,q,!1),A.transparent===!0&&A.side===$n&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,fo(A,U,V),A.side=Xn,A.needsUpdate=!0,fo(A,U,V),A.side=$n):fo(A,U,V)}this.compile=function(A,U,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,U,q),b=Z.get(q),b.init(U),x.push(b),q.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,le=se.init(this.clippingPlanes,ue),le===!0&&se.setGlobalState(this.clippingPlanes,U),O!==null&&me.render(b.state.shadowsArray,q,U);let V=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Re=H.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){let Te=Re[Ne];Vh(Te,q,U,H),V.add(Te)}else Vh(Re,q,U,H),V.add(Re)}),b=x.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,U,q=null){let V=this.compile(A,U,q);return new Promise(H=>{function Re(){if(V.forEach(function(Ne){let De=G.get(Ne).currentProgram;(De===void 0||De.isReady())&&V.delete(Ne)}),V.size===0){H(A);return}setTimeout(Re,10)}je.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Dl=null;function Up(A){Dl&&Dl(A)}function Hh(){Li.stop()}function Gh(){Li.start()}let Li=new dp;Li.setAnimationLoop(Up),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){Dl=A,Oe.setAnimationLoop(A),A===null?Li.stop():Li.start()},Oe.addEventListener("sessionstart",Hh),Oe.addEventListener("sessionend",Gh),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(A,U);let q=Oe.enabled===!0&&Oe.isPresenting===!0,V=C!==null&&(oe===null||q)&&C.begin(R,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(U),U=Oe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,oe),b=Z.get(A,x.length),b.init(U),b.state.textureUnits=Y.getTextureUnits(),x.push(b),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(he,An,U.reversedDepth),ue=this.localClippingEnabled,le=se.init(this.clippingPlanes,ue),E=ee.get(A,S.length),E.init(),S.push(E),Oe.enabled===!0&&Oe.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&Fl(Ne,U,-1/0,R.sortObjects)}Fl(A,U,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(be,He),Xe=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Xe&&Ie.addToRenderList(E,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&se.beginShadows();let H=b.state.shadowsArray;if(me.render(H,A,U),le===!0&&se.endShadows(),(V&&C.hasRenderPass())===!1){let Ne=E.opaque,Te=E.transmissive;if(b.setupLights(),U.isArrayCamera){let De=U.cameras;if(Te.length>0)for(let Be=0,tt=De.length;Be<tt;Be++){let rt=De[Be];Xh(Ne,Te,A,rt)}Xe&&Ie.render(A);for(let Be=0,tt=De.length;Be<tt;Be++){let rt=De[Be];Wh(E,A,rt,rt.viewport)}}else Te.length>0&&Xh(Ne,Te,A,U),Xe&&Ie.render(A),Wh(E,A,U)}oe!==null&&W===0&&(Y.updateMultisampleRenderTarget(oe),Y.updateRenderTargetMipmap(oe)),V&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ye.resetDefaultState(),$=-1,Q=null,x.pop(),x.length>0?(b=x[x.length-1],Y.setTextureUnits(b.state.textureUnits),le===!0&&se.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,S.pop(),S.length>0?E=S[S.length-1]:E=null,O!==null&&O.renderEnd()};function Fl(A,U,q,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLightProbeGrid)b.pushLightProbeGrid(A);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(j)){V&&$e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let Ne=re.update(A),Te=A.material;Te.visible&&E.push(A,Ne,Te,q,$e.z,null,U)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(j))){let Ne=re.update(A),Te=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$e.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),$e.copy(Ne.boundingSphere.center)),$e.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Te)){let De=Ne.groups;for(let Be=0,tt=De.length;Be<tt;Be++){let rt=De[Be],Fe=Te[rt.materialIndex];Fe&&Fe.visible&&E.push(A,Ne,Fe,q,$e.z,rt,U)}}else Te.visible&&E.push(A,Ne,Te,q,$e.z,null,U)}}let Re=A.children;for(let Ne=0,Te=Re.length;Ne<Te;Ne++)Fl(Re[Ne],U,q,V)}function Wh(A,U,q,V){let{opaque:H,transmissive:Re,transparent:Ne}=A;b.setupLightsView(q),le===!0&&se.setGlobalState(R.clippingPlanes,q),V&&M.viewport(ne.copy(V)),H.length>0&&uo(H,U,q),Re.length>0&&uo(Re,U,q),Ne.length>0&&uo(Ne,U,q),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Xh(A,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Fe=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Fe?In:an,minFilter:Ti,samples:Math.max(4,I.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Re=b.state.transmissionRenderTarget[V.id],Ne=V.viewport||ne;Re.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),De=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor(ve),Ve=R.getClearAlpha(),Ve<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&Ie.render(q);let tt=R.toneMapping;R.toneMapping=Tn;let rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),le===!0&&se.setGlobalState(R.clippingPlanes,V),uo(A,q,V),Y.updateMultisampleRenderTarget(Re),Y.updateRenderTargetMipmap(Re),je.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ut=0,Ct=U.length;ut<Ct;ut++){let Mt=U[ut],{object:gt,geometry:Gt,material:Le,group:Yt}=Mt;if(Le.side===$n&&gt.layers.test(V.layers)){let lt=Le.side;Le.side=en,Le.needsUpdate=!0,$h(gt,q,V,Gt,Le,Yt),Le.side=lt,Le.needsUpdate=!0,Fe=!0}}Fe===!0&&(Y.updateMultisampleRenderTarget(Re),Y.updateRenderTargetMipmap(Re))}R.setRenderTarget(Te,De,Be),R.setClearColor(ve,Ve),rt!==void 0&&(V.viewport=rt),R.toneMapping=tt}function uo(A,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,Re=A.length;H<Re;H++){let Ne=A[H],{object:Te,geometry:De,group:Be}=Ne,tt=Ne.material;tt.allowOverride===!0&&V!==null&&(tt=V),Te.layers.test(q.layers)&&$h(Te,U,q,De,tt,Be)}}function $h(A,U,q,V,H,Re){O!==null&&H.isNodeMaterial&&O.setObject(A,H),A.onBeforeRender(R,U,q,V,H,Re),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(R,U,q,V,A,Re),H.transparent===!0&&H.side===$n&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,R.renderBufferDirect(q,U,V,H,A,Re),H.side=Xn,H.needsUpdate=!0,R.renderBufferDirect(q,U,V,H,A,Re),H.side=$n):R.renderBufferDirect(q,U,V,H,A,Re),A.onAfterRender(R,U,q,V,H,Re)}function fo(A,U,q){U.isScene!==!0&&(U=ze);let V=G.get(A),H=b.state.lights,Re=b.state.shadowsArray,Ne=H.state.version,Te=Se.getParameters(A,H.state,Re,U,q,b.state.lightProbeGridArray),De=Se.getProgramCacheKey(Te),Be=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=pe.get(A.envMap||V.environment,tt),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Pn),Be=new Map,V.programs=Be);let rt=Be.get(De);if(rt!==void 0){if(V.currentProgram===rt&&V.lightsStateVersion===Ne)return Yh(A,Te),rt}else Te.uniforms=Se.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,Te),A.onBeforeCompile(Te,R),rt=Se.acquireProgram(Te,De),Be.set(De,rt),V.uniforms=Te.uniforms;let Fe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=se.uniform),Yh(A,Te),V.needsLights=zp(A),V.lightsStateVersion=Ne,V.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.sunLights.value=H.state.sun,Fe.sunLightShadows.value=H.state.sunShadow,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.sunShadowMatrix.value=H.state.sunShadowMatrix,Fe.sunShadowCascade.value=H.state.sunShadowCascade,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=b.state.lightProbeGridArray.length>0,V.currentProgram=rt,V.uniformsList=null,rt}function qh(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Yh(A,U){let q=G.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Op(A,U){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;v.setFromMatrixPosition(U.matrixWorld);for(let q=0,V=A.length;q<V;q++){let H=A[q];if(H.texture!==null&&H.boundingBox.containsPoint(v))return H}return null}function Bp(A,U,q,V,H){U.isScene!==!0&&(U=ze),Y.resetTextureUnits();let Re=U.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Te=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ot.workingColorSpace,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=pe.get(V.envMap||Ne,De),tt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,rt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,Mt=Tn;V.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Gt=gt!==void 0?gt.length:0,Le=G.get(V),Yt=b.state.lights;if(le===!0&&(ue===!0||A!==Q)){let xt=A===Q&&V.id===$;se.setState(V,A,xt)}let lt=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Yt.state.version||Le.outputColorSpace!==Te||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==Be||V.fog===!0&&Le.fog!==Re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==se.numPlanes||Le.numIntersection!==se.numIntersection)||Le.vertexAlphas!==tt||Le.vertexTangents!==rt||Le.morphTargets!==Fe||Le.morphNormals!==ut||Le.morphColors!==Ct||Le.toneMapping!==Mt||Le.morphTargetsCount!==Gt||!!Le.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,Le.__version=V.version);let pn=Le.currentProgram;lt===!0&&(pn=fo(V,U,H),O&&V.isNodeMaterial&&O.onUpdateProgram(V,pn,Le));let Ln=!1,ci=!1,ji=!1,pt=pn.getUniforms(),Tt=Le.uniforms;if(M.useProgram(pn.program)&&(Ln=!0,ci=!0,ji=!0),V.id!==$&&($=V.id,ci=!0),Le.needsLights){let xt=Op(b.state.lightProbeGridArray,H);Le.lightProbeGrid!==xt&&(Le.lightProbeGrid=xt,ci=!0)}if(Ln||Q!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",A.projectionMatrix),pt.setValue(P,"viewMatrix",A.matrixWorldInverse);let ui=pt.map.cameraPosition;ui!==void 0&&ui.setValue(P,_e.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,ci=!0,ji=!0)}if(Le.needsLights&&(Yt.state.sunShadowMap.length>0&&pt.setValue(P,"sunShadowMap",Yt.state.sunShadowMap,Y),Yt.state.directionalShadowMap.length>0&&pt.setValue(P,"directionalShadowMap",Yt.state.directionalShadowMap,Y),Yt.state.spotShadowMap.length>0&&pt.setValue(P,"spotShadowMap",Yt.state.spotShadowMap,Y),Yt.state.pointShadowMap.length>0&&pt.setValue(P,"pointShadowMap",Yt.state.pointShadowMap,Y)),H.isSkinnedMesh){pt.setOptional(P,H,"bindMatrix"),pt.setOptional(P,H,"bindMatrixInverse");let xt=H.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),pt.setValue(P,"boneTexture",xt.boneTexture,Y))}H.isBatchedMesh&&(pt.setOptional(P,H,"batchingTexture"),pt.setValue(P,"batchingTexture",H._matricesTexture,Y),pt.setOptional(P,H,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",H._indirectTexture,Y),pt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",H._colorsTexture,Y));let hi=q.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&F.update(H,q,pn),(ci||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,pt.setValue(P,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Tt.envMapIntensity.value=U.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=US()),ci){if(pt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&kp(Tt,ji),Re&&V.fog===!0&&X.refreshFogUniforms(Tt,Re),X.refreshMaterialUniforms(Tt,V,ie,J,b.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.lightProbeGrid){let xt=Le.lightProbeGrid;Tt.probesSH.value=xt.texture,Tt.probesMin.value.copy(xt.boundingBox.min),Tt.probesMax.value.copy(xt.boundingBox.max),Tt.probesResolution.value.copy(xt.resolution)}qr.upload(P,qh(Le),Tt,Y)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qr.upload(P,qh(Le),Tt,Y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(P,"center",H.center),pt.setValue(P,"modelViewMatrix",H.modelViewMatrix),pt.setValue(P,"normalMatrix",H.normalMatrix),pt.setValue(P,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let xt=V.uniformsGroups;for(let ui=0,Qi=xt.length;ui<Qi;ui++){let Jh=xt[ui];ae.update(Jh,pn),ae.bind(Jh,pn)}}return pn}function kp(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function zp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,U,q){let V=G.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),G.get(A.texture).__webglTexture=U,G.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=G.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){oe=A,z=U,W=q;let V=null,H=!1,Re=!1;if(A){let Te=G.get(A);if(Te.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(P.FRAMEBUFFER,Te.__webglFramebuffer),ne.copy(A.viewport),Pe.copy(A.scissor),Ee=A.scissorTest,M.viewport(ne),M.scissor(Pe),M.setScissorTest(Ee),$=-1;return}else if(Te.__webglFramebuffer===void 0)Y.setupRenderTarget(A);else if(Te.__hasExternalTextures)Y.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&G.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);let Be=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?V=Be[U][q]:V=Be[U],H=!0):A.samples>0&&Y.useMultisampledRTT(A)===!1?V=G.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[q]:V=Be,ne.copy(A.viewport),Pe.copy(A.scissor),Ee=A.scissorTest}else ne.copy(Ce).multiplyScalar(ie).floor(),Pe.copy(ke).multiplyScalar(ie).floor(),Ee=st;if(q!==0&&(V=B),M.bindFramebuffer(P.FRAMEBUFFER,V)&&M.drawBuffers(A,V),M.viewport(ne),M.scissor(Pe),M.setScissorTest(Ee),H){let Te=G.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,q)}else if(Re){let Te=U;for(let De=0;De<A.textures.length;De++){let Be=G.get(A.textures[De]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+De,Be.__webglTexture,q,Te)}}else if(A!==null&&q!==0){let Te=G.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,q)}$=-1};function Zh(A){let U=G.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=I.textureFormatReadable(A.format),U.__typeReadable=I.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,V,H,Re,Ne,Te=0){if(!(A&&A.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne]),De){M.bindFramebuffer(P.FRAMEBUFFER,De);try{let Be=A.textures[Te],tt=Be.format,rt=Be.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let Fe=Zh(Be);if(Fe.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&q>=0&&q<=A.height-H&&P.readPixels(U,q,V,H,ge.convert(tt),ge.convert(rt),Re)}finally{let Be=oe!==null?G.get(oe).__webglFramebuffer:null;M.bindFramebuffer(P.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,V,H,Re,Ne,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne]),De)if(U>=0&&U<=A.width-V&&q>=0&&q<=A.height-H){M.bindFramebuffer(P.FRAMEBUFFER,De);let Be=A.textures[Te],tt=Be.format,rt=Be.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let Fe=Zh(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,Re.byteLength,P.STREAM_READ),P.readPixels(U,q,V,H,ge.convert(tt),ge.convert(rt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Ct=oe!==null?G.get(oe).__webglFramebuffer:null;M.bindFramebuffer(P.FRAMEBUFFER,Ct);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ff(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Re),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ut),P.deleteSync(Mt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let V=Math.pow(2,-q),H=Math.floor(A.image.width*V),Re=Math.floor(A.image.height*V),Ne=U!==null?U.x:0,Te=U!==null?U.y:0;Y.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Ne,Te,H,Re),M.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,V=null,H=0,Re=0){let Ne,Te,De,Be,tt,rt,Fe,ut,Ct,Mt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(q!==null)Ne=q.max.x-q.min.x,Te=q.max.y-q.min.y,De=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,tt=q.min.y,rt=q.isBox3?q.min.z:0;else{let Tt=Math.pow(2,-H);Ne=Math.floor(Mt.width*Tt),Te=Math.floor(Mt.height*Tt),A.isDataArrayTexture?De=Mt.depth:A.isData3DTexture?De=Math.floor(Mt.depth*Tt):De=1,Be=0,tt=0,rt=0}V!==null?(Fe=V.x,ut=V.y,Ct=V.z):(Fe=0,ut=0,Ct=0);let gt=ge.convert(U.format),Gt=ge.convert(U.type),Le;U.isData3DTexture?(Y.setTexture3D(U,0),Le=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Y.setTexture2DArray(U,0),Le=P.TEXTURE_2D_ARRAY):(Y.setTexture2D(U,0),Le=P.TEXTURE_2D),M.activeTexture(P.TEXTURE0),M.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),M.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),M.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Yt=M.getParameter(P.UNPACK_ROW_LENGTH),lt=M.getParameter(P.UNPACK_IMAGE_HEIGHT),pn=M.getParameter(P.UNPACK_SKIP_PIXELS),Ln=M.getParameter(P.UNPACK_SKIP_ROWS),ci=M.getParameter(P.UNPACK_SKIP_IMAGES);M.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),M.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),M.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),M.pixelStorei(P.UNPACK_SKIP_ROWS,tt),M.pixelStorei(P.UNPACK_SKIP_IMAGES,rt);let ji=A.isDataArrayTexture||A.isData3DTexture,pt=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Tt=G.get(A),hi=G.get(U),xt=G.get(Tt.__renderTarget),ui=G.get(hi.__renderTarget);M.bindFramebuffer(P.READ_FRAMEBUFFER,xt.__webglFramebuffer),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let Qi=0;Qi<De;Qi++)ji&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(A).__webglTexture,H,rt+Qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(U).__webglTexture,Re,Ct+Qi)),P.blitFramebuffer(Be,tt,Ne,Te,Fe,ut,Ne,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);M.bindFramebuffer(P.READ_FRAMEBUFFER,null),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||G.has(A)){let Tt=G.get(A),hi=G.get(U);M.bindFramebuffer(P.READ_FRAMEBUFFER,T),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,D);for(let xt=0;xt<De;xt++)ji?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.__webglTexture,H,rt+xt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,H),pt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hi.__webglTexture,Re,Ct+xt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hi.__webglTexture,Re),H!==0?P.blitFramebuffer(Be,tt,Ne,Te,Fe,ut,Ne,Te,P.COLOR_BUFFER_BIT,P.NEAREST):pt?P.copyTexSubImage3D(Le,Re,Fe,ut,Ct+xt,Be,tt,Ne,Te):P.copyTexSubImage2D(Le,Re,Fe,ut,Be,tt,Ne,Te);M.bindFramebuffer(P.READ_FRAMEBUFFER,null),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Le,Re,Fe,ut,Ct,Ne,Te,De,gt,Gt,Mt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,Re,Fe,ut,Ct,Ne,Te,De,gt,Mt.data):P.texSubImage3D(Le,Re,Fe,ut,Ct,Ne,Te,De,gt,Gt,Mt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Re,Fe,ut,Ne,Te,gt,Gt,Mt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Re,Fe,ut,Mt.width,Mt.height,gt,Mt.data):P.texSubImage2D(P.TEXTURE_2D,Re,Fe,ut,Ne,Te,gt,Gt,Mt);M.pixelStorei(P.UNPACK_ROW_LENGTH,Yt),M.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),M.pixelStorei(P.UNPACK_SKIP_PIXELS,pn),M.pixelStorei(P.UNPACK_SKIP_ROWS,Ln),M.pixelStorei(P.UNPACK_SKIP_IMAGES,ci),Re===0&&U.generateMipmaps&&P.generateMipmap(Le),M.unbindTexture()},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&Y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Y.setTextureCube(A,0):A.isData3DTexture?Y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Y.setTexture2DArray(A,0):Y.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){z=0,W=0,oe=null,M.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Pi={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#ece7df",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.05,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.02,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function yp(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fh(n,e){let t=new Je(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Uh(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)return null;e(i,n);let r=new Rs(t);return r.wrapS=r.wrapT=wr,r.colorSpace=jt,r.anisotropy=4,r}function OS(n){return Uh(512,(e,t)=>{let i=yp(n.charCodeAt(1)*131+n.charCodeAt(3)*17),r=14,s=t/r;e.fillStyle=n,e.fillRect(0,0,t,t);for(let o=0;o<r;o++){let a=-i()*t*.45;for(;a<t;){let l=t*(.34+i()*.38);e.fillStyle=Fh(n,(i()-.5)*.06),e.fillRect(a,o*s,l,s),e.fillStyle="rgba(70,52,36,0.14)",e.fillRect(a,o*s,1.2,s),e.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<2;c++){let h=o*s+i()*s;e.beginPath(),e.moveTo(a,h),e.lineTo(a+l,h+(i()-.5)*2),e.stroke()}a+=l}e.fillStyle="rgba(70,52,36,0.16)",e.fillRect(0,o*s,t,1.2)}})}function BS(n,e=4){return Uh(512,(t,i)=>{let r=yp(n.charCodeAt(2)*97+e*31),s=Fh(n,-.09),o=i/e;t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<e;a++)for(let l=0;l<e;l++)t.fillStyle=Fh(n,(r()-.5)*.035),t.fillRect(a*o+2,l*o+2,o-4,o-4)})}var Il=class{constructor(e="natural",t=[]){this.theme=Pi[e]||Pi.natural,this.customMap=new Map((t||[]).map(i=>[i.id,i])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(e,{roughness:t=.85,metalness:i=0,emissive:r=null,emissiveIntensity:s=1,opacity:o=1,side:a=Xn}={}){let l=e;if(this.theme.monochromeFurniture&&o>=.99&&!r){let f=new Je(e),u={};f.getHSL(u);let d=.82+(u.l-.5)*.16;l=`#${new Je().setHSL(.1,.04,Math.min(.95,Math.max(.72,d))).getHexString()}`}let c=`std|${l}|${t}|${i}|${r}|${s}|${o}|${a}`,h=this.cache.get(c);return h||(h=new on({color:l,roughness:t,metalness:i,side:a}),r&&(h.emissive=new Je(r),h.emissiveIntensity=s),o<1&&(h.transparent=!0,h.opacity=o),this.cache.set(c,h)),h}floor(e="light_oak"){let t=`floor|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let a=new on({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(t,a),a}let r=this.customMap.get(e)||er[e]||er.light_oak,s=null;r.pattern==="planks"?s=OS(r.color):r.pattern==="tiles"&&(s=BS(r.color,e==="stone"?3:4)),s&&this.textures.push(s);let o=new on({color:s?"#ffffff":r.color,map:s,roughness:r.roughness??.78,metalness:r.metalness??0});return this.cache.set(t,o),o}wall(e="warm_white"){let t=`wall|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);let i=this.customMap.get(e),r=i||jh[e]||null,s=!!i||["matte_black","charcoal","oak_slat"].includes(e);if(this.theme.id==="architectural"&&!s){let f=new on({color:this.theme.wallColor,roughness:.94}),u=new on({color:this.theme.wallCapColor,roughness:.88}),d=[f,f,u,f,f,f];return this.cache.set(t,d),d}let o=r&&e!=="warm_white"?r.color:this.theme.wallColor,a=r?.capColor||this.theme.wallCapColor,l=new on({color:o,roughness:r?.roughness??.94}),c=new on({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(t,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Uh(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);i.addColorStop(0,"rgba(28,20,14,0.34)"),i.addColorStop(.65,"rgba(28,20,14,0.12)"),i.addColorStop(1,"rgba(28,20,14,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let e=new Set;for(let t of this.cache.values()){let i=Array.isArray(t)?t:[t];for(let r of i)r&&!e.has(r)&&(e.add(r),r.dispose?.())}for(let t of this.textures)t?.dispose?.();this.cache.clear(),this.textures.length=0,this.shadowTex=null}};var lo=new N;function vn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;lo.copy(e),lo[i]=0,lo.normalize();let c=.5*o/(o+a),h=1-lo.angleTo(n)/l;return Math.sign(lo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Zr=class n extends Bt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,_=new N,p=.5/o;for(let g=0,w=0;g<f.length;g+=3,w+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*s,f[g+1]=h.y*Math.sign(l.y)+c.y*s,f[g+2]=h.z*Math.sign(l.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[w+0]=vn(_,c,"z","y",s,i),d[w+1]=1-vn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),d[w+0]=1-vn(_,c,"z","y",s,i),d[w+1]=1-vn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),d[w+0]=1-vn(_,c,"x","z",s,e),d[w+1]=vn(_,c,"z","x",s,i);break;case 3:_.set(0,-1,0),d[w+0]=1-vn(_,c,"x","z",s,e),d[w+1]=1-vn(_,c,"z","x",s,i);break;case 4:_.set(0,0,1),d[w+0]=1-vn(_,c,"x","y",s,e),d[w+1]=1-vn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),d[w+0]=vn(_,c,"x","y",s,e),d[w+1]=1-vn(_,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var co=.14,vp=2.4,Mp=.18,Sp=.06,kS=.26;function zS(n,e){let t=n.polygon;if(!Array.isArray(t)||t.length<3)return null;let i=new Si;i.moveTo(t[0][0],-t[0][1]);for(let l=1;l<t.length;l++)i.lineTo(t[l][0],-t[l][1]);i.closePath();let r=new Vs(i);r.rotateX(-Math.PI/2);let s=r.attributes.position,o=r.attributes.uv;for(let l=0;l<s.count;l++)o.setXY(l,s.getX(l)/vp,s.getZ(l)/vp);let a=new ft(r,e);return a.receiveShadow=!0,a.userData={kind:"room",id:n.id,roomId:n.id,name:n.name},a}function VS(n,e,t){let i=n.polygon;if(!Array.isArray(i)||i.length<3)return null;let r=new Si;r.moveTo(i[0][0],-i[0][1]);for(let a=1;a<i.length;a++)r.lineTo(i[a][0],-i[a][1]);r.closePath();let s=new zs(r,{depth:e-.008,bevelEnabled:!1});s.rotateX(Math.PI/2);let o=new ft(s,t);return o.position.y=-.004,o.receiveShadow=!0,o}function mt(n,e,t,i,r,s,o=0,a=!0){let l=e-n,c=i-t;if(l<=.004||c<=.004||r<=.002)return null;let h=new Bt(l,c,r),f=new ft(h,s);return f.position.set((n+e)/2,(t+i)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function HS(n,e,t,i,r,s,o,a=1){let l=t-e,c=n.sillHeight??0,h=Math.min(i,c+(n.height??2.1)),f=s.frame(),u=s.glass(),d=s.doorLeaf(),m=.045,_=Math.min(r+.02,.16);if(n.kind==="opening"){let p=mt(e,e+.03,c,h,r+.01,f,0,!0),g=mt(t-.03,t,c,h,r+.01,f,0,!0);p&&o.add(p),g&&o.add(g);return}if(n.kind==="door"){let p=mt(e,e+m,c,h,_,f),g=mt(t-m,t,c,h,_,f),w=mt(e,t,h-m,h,_,f);p&&o.add(p),g&&o.add(g),w&&o.add(w);let y=Math.max(.2,l-m*2),v=Math.max(.5,h-c-m);if(n.subtype==="balcony_sliding"||n.subtype==="sliding"){let R=l>=2.6?3:2,L=y/R;for(let O=0;O<R;O++){let B=e+m+O*L,T=B+L,D=O%2===0?-.022:.022,z=.036;for(let oe of[mt(B,B+z,c,c+v,.04,f,D),mt(T-z,T,c,c+v,.04,f,D),mt(B,T,c,c+z,.04,f,D),mt(B,T,c+v-z,c+v,.04,f,D)])oe&&o.add(oe);let W=mt(B+z,T-z,c+z,c+v-z,.016,u,D,!1);W&&o.add(W)}return}if(n.subtype==="double"||n.subtype==="french"){let R=y/2-.01;for(let L of[-1,1]){let O=new bt;O.position.set(L<0?e+m:t-m,c,0),O.rotation.y=L<0?-.35:.35;let B=new ft(new Bt(R,v-.01,.04),d);B.position.set(L<0?R/2:-R/2,v/2,0),B.castShadow=B.receiveShadow=!0,O.add(B),o.add(O)}return}let E=n.swing==="inward_left"||n.swing==="outward_left",b=n.swing==="outward_left"||n.swing==="outward_right",S=new bt;S.position.set(E?e+m:t-m,c,0);let x=(E?-1:1)*(b?-.38:.38);S.rotation.y=x;let C=new ft(new Bt(y-.01,v-.01,.042),d);C.position.set(E?y/2:-y/2,v/2,0),C.castShadow=C.receiveShadow=!0,S.add(C),o.add(S);return}if(n.kind==="window"){if(n.subtype==="bay"){let y=n.bayDepth??.55,v=a,E=v*(r/2+y/2),b=mt(e-.02,t+.02,0,Math.max(.42,c),y+r,s.wall("warm_white"),v*(y/2));b&&o.add(b);let S=mt(e-.02,t+.02,h,Math.min(i,h+.18),y+r,s.wall("warm_white"),v*(y/2));S&&o.add(S);let x=mt(e+m,t-m,Math.max(.42,c),h,.022,u,v*(r/2+y-.03),!1);x&&o.add(x);for(let C of[e+.02,t-.02]){let R=mt(C-.012,C+.012,Math.max(.42,c),h,y-.04,u,E,!1);R&&o.add(R)}for(let C of[e+.025,t-.025]){let R=mt(C-.025,C+.025,Math.max(.42,c),h,.05,f,v*(r/2+y-.03));R&&o.add(R)}return}let g=mt(e+m,t-m,c+m,h-m,.022,u,0,!1);g&&o.add(g);let w=[[e,e+m,c,h],[t-m,t,c,h],[e,t,c,c+m],[e,t,h-m,h]];if(l>=1.2){let y=l>=2.5?3:2;for(let v=1;v<y;v++){let E=e+l/y*v;w.push([E-m/2,E+m/2,c,h])}}for(let[y,v,E,b]of w){let S=mt(y,v,E,b,.065,f);S&&o.add(S)}}}function bp(n,e,{isGroundFloor:t=!0,interiorCutHeight:i=null}={}){let r=new bt,s=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=n.bounds;if(t){let d=Math.max(1,c-a)+.72,m=Math.max(1,h-l)+.72,_=new Zr(d,.28,m,2,.08),p=new ft(_,e.standard(e.theme.plinthColor,{roughness:.92}));p.position.set((a+c)/2,-.145,(l+h)/2),p.receiveShadow=!0,r.add(p)}else{let d=e.standard(e.theme.slabColor,{roughness:.92});for(let m of n.rooms){let _=VS(m,n.slabThickness||.28,d);_&&r.add(_)}}for(let d of n.rooms){let m=zS(d,e.floor(d.floorMaterial));m&&(s.push(m),r.add(m))}let f=new Map;for(let d of n.openings||[])!d.wallId||!d.hostAttached||(f.has(d.wallId)||f.set(d.wallId,[]),f.get(d.wallId).push(d));for(let d of f.values())d.sort((m,_)=>(m.offset??0)-(_.offset??0));for(let d of n.walls||[]){if(d.kind==="open"||d.length<.02)continue;let m=d.end[0]-d.start[0],_=d.end[1]-d.start[1],p=d.length,g=Math.atan2(-_,m),w=e.wall(d.material),y=d.thickness||(d.kind==="exterior"?.2:.12),v=d.kind==="exterior"||d.kind==="railing",E=d.kind==="railing"?Math.min(d.height??1.05,1.2):!v&&i!=null?Math.min(d.height??n.height,i):d.height??n.height,b=new bt;b.position.set(d.start[0],0,d.start[1]),b.rotation.y=g,r.add(b);let S=new bt,x=new bt;b.add(S,x);let C=1;if(d.outwardNormal){let R=-_/p,L=m/p;C=R*d.outwardNormal[0]+L*d.outwardNormal[1]>=0?1:-1}if(d.kind==="railing"){let R=mt(-y/2,p+y/2,0,.16,y,w),L=mt(0,p,.16,E-.05,.02,e.glass(),0,!1),O=mt(-y/2,p+y/2,E-.05,E,.06,e.standard(e.theme.railingColor,{roughness:.55,metalness:.25}));R&&S.add(R),L&&S.add(L),O&&S.add(O);let B=mt(-y/2,p+y/2,0,co,y,w);B&&x.add(B)}else{let R=f.get(d.id)||[],L=-y/2,O=p+y/2,B=L;for(let T of R){let D=Math.max(B,Math.max(0,T.offset??0)),z=Math.min(p,D+(T.width??.9));if(z<=D+.02)continue;if(D>B+.004){let $=mt(B,D,0,E,y,w);if($&&S.add($),v){let Q=mt(B,D,0,co,y,w);Q&&x.add(Q)}}let W=T.sillHeight??0,oe=Math.min(E,W+(T.height??2.1));if(W>.02){let $=mt(D,z,0,Math.min(W,E),y,w);if($&&S.add($),v){let Q=mt(D,z,0,Math.min(co,W),y,w);Q&&x.add(Q)}}if(oe<E-.02){let $=mt(D,z,oe,E,y,w);$&&S.add($)}HS(T,D,z,E,y,e,S,C),B=z}if(O>B+.004){let T=mt(B,O,0,E,y,w);if(T&&S.add(T),v){let D=mt(B,O,0,co,y,w);D&&x.add(D)}}}x.visible=!1,v&&d.outwardNormal&&o.push({nx:d.outwardNormal[0],nz:d.outwardNormal[1],H:E,tall:S,curb:x,near:null,up:1})}function u(d){let m=d.up<=.001;d.curb.visible=m,d.tall.visible=!m;let _=Math.min(1,co/Math.max(.2,d.H)),p=d.up*d.up*(3-2*d.up);d.tall.scale.y=_+(1-_)*p}return{group:r,roomMeshes:s,setViewDirection(d,m,_=!1){for(let p of o){let g=p.nx*d+p.nz*m;p.near===null||_?(p.near=g>Mp,p.up=p.near?0:1,u(p)):p.near=g>Mp+(p.near?-Sp:Sp)}},setCutawayEnabled(d){for(let m of o)d||(m.near=!1,m.up=1,u(m))},update(d){let m=!1,_=!1;for(let p of o){let g=p.near?0:1;if(p.up===g)continue;let w=d/kS;p.up=g>p.up?Math.min(g,p.up+w):Math.max(g,p.up-w),u(p),p.up===g?_=!0:m=!0}return m?"moving":_?"stopped":null}}}var Qe={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function we(n,e,t,i,r=.015){let s=Math.max(.008,n),o=Math.max(.008,e),a=Math.max(.008,t),l=Math.max(0,Math.min(r,Math.min(s,o,a)/2-.001)),c=l>.003?new Zr(s,o,a,2,l):new Bt(s,o,a);return c.translate(0,o/2,0),new ft(c,i)}function wt(n,e,t,i,r=24){let s=new Mi(Math.max(.005,n),Math.max(.005,e),Math.max(.008,t),r);return s.translate(0,Math.max(.008,t)/2,0),new ft(s,i)}function ce(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function at(...n){let e=new bt;for(let t of n.flat())t&&e.add(t);return e}function Ji(n,e,t,i,r=.06,s=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(ce(wt(s,s*.85,t,i,10),a*(n/2-r),0,l*(e/2-r)));return o}function Jr(n,e,t,i,r,s){let o=[];for(let a=1;a<r;a++)o.push(ce(we(.007,e,.008,s,0),-n/2+n/r*a,t,i));return o}function GS(n,e,t){let i=t.contactShadowTexture();if(!i)return null;let r=new Wi(n*1.28,e*1.28),s=new ai({map:i,transparent:!0,opacity:t.theme.id==="night"?.52:.34,depthWrite:!1}),o=new ft(r,s);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function wp({width:n,depth:e,height:t},i,r){let s=r.standard(i.color||Qe.linen,{roughness:.96}),o=r.standard(Qe.cocoa,{roughness:.8}),a=Math.min(.22,n*.14),l=Math.min(.26,e*.3),c=Math.min(.42,t*.52),h=at(ce(we(n-.16,.09,e-.16,o,.03),0,0,0),ce(we(n,c-.12,e,s,.08),0,.08,0),ce(we(n,t-.16,l,s,.09),0,.16,-e/2+l/2),ce(we(a,t*.68,e,s,.08),-n/2+a/2,.14,0),ce(we(a,t*.68,e,s,.08),n/2-a/2,.14,0)),f=Math.max(.4,n-a*2),u=n>2.2?3:n>1.35?2:1,d=f/u;for(let m=0;m<u;m++){let _=-f/2+d*(m+.5);h.add(ce(we(d-.015,.16,e-l-.04,s,.07),_,c-.14,l/2));let p=ce(we(d-.02,t-c+.04,.18,s,.075),_,c-.02,-e/2+l+.05);p.rotation.x=-.16,h.add(p)}if(i.subtype==="l_shaped"||i.subtype==="sectional"){let m=Math.min(.95,n*.36),_=Math.min(.85,e*.85);h.add(ce(we(m,.09,_,o,.03),n/2-m/2,0,e/2+_/2-.08),ce(we(m,c-.06,_,s,.08),n/2-m/2,.08,e/2+_/2-.08))}return h}function Ep({width:n,depth:e,height:t},i,r,s=!1){let o=r.standard(Qe.oak,{roughness:.78}),a=r.standard(Qe.cocoa,{roughness:.82}),l=r.standard(Qe.oat,{roughness:.92}),c=r.standard(Qe.ivory,{roughness:.95}),h=r.standard(i.color||Qe.oat,{roughness:.95}),f=r.standard("#fbf7f0",{roughness:.95}),u=at(ce(we(n-.08,.12,e-.14,a,.02),0,0,0),ce(we(n+.08,.18,e+.04,o,.04),0,.1,0),ce(we(n+.1,t,.12,l,.05),0,0,-e/2+.04),ce(we(n,.22,e-.1,c,.08),0,.24,.04),ce(we(n+.04,.18,e*.64,h,.09),0,.34,e*.16)),d=s||n<1.35?1:2,m=d===1?Math.min(.62,n*.65):n*.42;for(let _=0;_<d;_++){let p=d===1?0:_===0?-n*.23:n*.23,g=ce(we(m,.16,.4,f,.07),p,.44,-e/2+.34);g.rotation.x=.16,u.add(g)}return u}function Oh({width:n,depth:e,height:t},i,r){let s=r.standard(i.color||Qe.oak,{roughness:.78}),o=t*.53,a=ce(we(n*.92,t-o,.045,s,.02),0,o,-e/2+.04);return a.rotation.x=-.1,at(...Ji(n*.9,e*.9,o,s,.04,.015),ce(we(n*.95,.045,e*.92,s,.02),0,o-.02,0),a)}var Bh={sofa:(n,e,t)=>wp(n,e,t),armchair:(n,e,t)=>wp(n,e,t),coffee_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.72}),o=r.standard(Qe.walnut,{roughness:.76});if(i.subtype==="round"||Math.abs(n-e)<.12){let a=Math.min(n,e)/2;return at(ce(wt(a*.34,a*.42,t-.05,o,28),0,0,0),ce(wt(a,a,.05,s,32),0,t-.05,0))}return at(...Ji(n,e,t-.045,o,.07,.018),ce(we(n,.045,e,s,.018),0,t-.045,0),ce(we(n-.14,.02,e-.14,o,.008),0,t*.35,0))},tv:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(Qe.ink,{roughness:.45}),o=r.standard("#1a1d24",{roughness:.22,emissive:r.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=at(ce(we(n,t,Math.max(.035,e),s,.01),0,.04,0),ce(we(n-.04,t-.04,.01,o,0),0,.06,Math.max(.035,e)/2+.002));return i.subtype!=="wall_mounted"&&a.add(ce(we(n*.36,.02,.22,s,.008),0,0,0),ce(we(.06,.06,.04,s,.008),0,.01,-.02)),a},tv_stand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.76}),o=r.standard(Qe.ivory,{roughness:.72}),a=r.standard(Qe.cocoa,{roughness:.78}),l=i.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(n/.55));return at(...i.subtype==="floating"?[]:Ji(n,e,l,a,.08,.016),ce(we(n,t-l-.03,e,s,.015),0,l,0),ce(we(n+.02,.03,e+.02,o,.01),0,t-.03,0),...Jr(n,t-l-.08,l+.02,e/2+.002,c,a))},sideboard:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.76}),o=r.standard(Qe.ivory,{roughness:.7}),a=r.standard(Qe.cocoa,{roughness:.8}),l=Math.max(2,Math.round(n/.45));return at(...Ji(n,e,.14,a,.07,.016),ce(we(n,t-.18,e,s,.015),0,.14,0),ce(we(n+.02,.04,e+.02,o,.01),0,t-.04,0),...Jr(n,t-.24,.17,e/2+.002,l,a))},rug:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dfd6c8",{roughness:.98});return i.subtype==="round"?at(ce(wt(Math.min(n,e)/2,Math.min(n,e)/2,Math.max(.012,t),s,36),0,0,0)):at(ce(we(n,Math.max(.012,t),e,s,.006),0,0,0))},floor_lamp:({width:n,height:e},t,i)=>{let r=i.standard(Qe.brass,{roughness:.45,metalness:.4}),s=i.standard(t.color||Qe.ivory,{roughness:.88,emissive:i.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,n/2);return at(ce(wt(o*.75,o*.85,.025,r,24),0,0,0),ce(wt(.014,.016,e-.34,r,12),0,.02,0),ce(wt(o*.72,o,.34,s,24),0,e-.34,0))},bookshelf:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.78}),o=at(ce(we(n,t,.025,s,.004),0,0,-e/2+.015),ce(we(.032,t,e,s,.006),-n/2+.016,0,0),ce(we(.032,t,e,s,.006),n/2-.016,0,0)),a=Math.max(3,Math.round(t/.38));for(let l=0;l<=a;l++)o.add(ce(we(n,.03,e,s,.005),0,(t-.03)*(l/a),0));return o},double_bed:(n,e,t)=>Ep(n,e,t,!1),single_bed:(n,e,t)=>Ep(n,e,t,!0),nightstand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.78}),o=r.standard(Qe.cocoa,{roughness:.8});if(i.subtype==="round"){let a=Math.min(n,e)/2;return at(ce(wt(a*.78,a*.78,t-.04,o,24),0,0,0),ce(wt(a,a,.04,s,24),0,t-.04,0))}return at(...Ji(n,e,.08,o,.05,.014),ce(we(n,t-.08,e,s,.015),0,.08,0),ce(we(n-.04,.007,.008,o,0),0,t*.55,e/2+.002))},wardrobe:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eee9e0",{roughness:.84}),o=r.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(n/.55));return at(ce(we(n,t,e,s,.015),0,0,0),...Jr(n,t-.06,.03,e/2+.002,a,o))},desk:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.75}),o=r.standard(Qe.ink,{roughness:.65});return at(ce(we(n,.045,e,s,.014),0,t-.045,0),ce(we(.36,t-.045,e-.08,s,.012),-n/2+.22,0,0),ce(we(.04,t-.045,e-.1,o,.008),n/2-.08,0,0))},chair:(n,e,t)=>Oh(n,e,t),dining_chair:(n,e,t)=>Oh(n,e,t),dresser:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=at(...Ji(n,e,.09,r.standard(Qe.oak,{roughness:.78}),.06,.016),ce(we(n,t-.09,e,s,.015),0,.09,0));for(let l=1;l<3;l++)a.add(ce(we(n-.06,.008,.008,o,0),0,.09+(t-.09)/3*l,e/2+.002));return a},dining_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.72}),o=r.standard(Qe.walnut,{roughness:.76});if(i.subtype==="round"){let a=Math.min(n,e)/2;return at(ce(wt(a*.2,a*.32,t-.045,o,24),0,0,0),ce(wt(a,a,.045,s,32),0,t-.045,0))}return at(ce(we(n,.045,e,s,.018),0,t-.045,0),...Ji(n,e,t-.045,o,.09,.024))},dining_set:({width:n,depth:e,height:t},i,r)=>{let s=Math.min(1,e*.56),o=Bh.dining_table({width:n,depth:s,height:Math.min(.76,t)},i,r),a=at(o),l=i.subtype==="6_seat"||n>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let f=h<c?1:-1,u=h<c?h:h-c,d=h<c?c:l-c,m=Oh({width:.44,depth:.44,height:.8},{color:Qe.oak},r);m.position.set(-n/2+n/d*(u+.5),0,f*(s/2+.16)),m.rotation.y=f>0?Math.PI:0,a.add(m)}return a},kitchen_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eae5dc",{roughness:.78}),o=r.standard("#f4f0e8",{roughness:.48}),a=r.standard(Qe.cocoa,{roughness:.85}),l=r.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(n/.6)),h=at(ce(we(n-.06,.1,e-.08,a,.005),0,0,-.02),ce(we(n,t-.14,e,s,.01),0,.1,0),ce(we(n+.02,.04,e+.03,o,.008),0,t-.04,.005),...Jr(n,t-.18,.12,e/2+.002,c,l));return i.subtype==="with_upper"&&h.add(ce(we(n,.72,.34,s,.01),0,1.48,-e/2+.17),...Jr(n,.68,1.5,-e/2+.342,c,l)),h},fridge:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=r.standard("#9a9ca0",{roughness:.5}),a=at(ce(we(n,t,e,s,.024),0,0,0));return i.subtype==="double_door"||n>=.82?a.add(ce(we(.008,t-.06,.008,o,0),0,.03,e/2+.002)):a.add(ce(we(n-.04,.008,.008,o,0),0,t*.62,e/2+.002)),a},dishwasher:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#e3e0da",{roughness:.48,metalness:.15}),o=r.standard("#a8a6a0",{roughness:.5});return at(ce(we(n,t,e,s,.012),0,0,0),ce(we(n-.06,.08,.012,o,.004),0,t-.12,e/2+.002))},stove:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(Qe.ink,{roughness:.3}),a=r.standard("#5e6168",{roughness:.4});return at(ce(we(n,t-.03,e,s,.01),0,0,0),ce(we(n-.04,.028,e-.06,o,.006),0,t-.028,0),ce(wt(.11,.11,.008,a,20),-n*.22,t,-.05),ce(wt(.11,.11,.008,a,20),n*.22,t,.05))},sink:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(Qe.steel,{roughness:.35,metalness:.45}),a=r.standard("#8b8e94",{roughness:.3,metalness:.6});return at(ce(we(n,t-.03,e,s,.01),0,0,0),ce(we(n+.02,.03,e+.02,r.standard("#f4f0e8",{roughness:.5}),.006),0,t-.03,0),ce(we(n*.72,.02,e*.62,o,.006),0,t-.01,.03),ce(wt(.015,.018,.24,a,12),0,t,-e*.32),ce(we(.028,.028,.16,a,.008),0,t+.22,-e*.24))},toilet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.ceramic,{roughness:.35}),o=ce(wt(n*.46,n*.34,t*.52,s,24),0,0,e*.14);o.scale.z=1.2;let a=ce(wt(n*.48,n*.48,.03,s,24),0,t*.52,e*.14);return a.scale.z=1.2,at(ce(we(n*.94,t,e*.28,s,.03),0,0,-e*.34),o,a)},vanity:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.oak,{roughness:.76}),o=r.standard(Qe.ceramic,{roughness:.38}),a=r.standard(Qe.brass,{roughness:.35,metalness:.5}),l=ce(wt(Math.min(.38,n*.36),Math.min(.38,n*.36),.02,r.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,t+.65,-e/2+.02);return l.rotation.x=Math.PI/2,at(ce(we(n,t*.55,e,s,.014),0,t*.4,0),ce(we(n+.03,.04,e+.03,o,.01),0,t-.04,0),ce(wt(.18,.14,.08,o,24),0,t,.02),ce(wt(.014,.014,.2,a,12),0,t,-e*.32),l)},shower:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#e5e1d8",{roughness:.65}),o=r.glass(),a=r.frame(),l=r.standard(Qe.brass,{roughness:.35,metalness:.55});return at(ce(we(n,.055,e,s,.012),0,0,0),ce(we(.016,t-.06,e,o,0),-n/2+.01,.055,0),ce(we(n,t-.06,.016,o,0),0,.055,e/2-.01),ce(we(.024,.024,e,a,0),-n/2+.01,t-.01,0),ce(we(n,.024,.024,a,0),0,t-.01,e/2-.01),ce(wt(.014,.014,t*.62,l,12),0,t*.35,-e/2+.08),ce(wt(.12,.12,.025,l,20),0,t*.96,-e/2+.28))},bathtub:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||Qe.ceramic,{roughness:.32}),o=r.standard("#dce8ea",{roughness:.18});return at(ce(we(n,t,e,s,.1),0,0,0),ce(we(n-.18,.02,e-.18,o,.04),0,t-.015,0))},washing_machine:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f1efea",{roughness:.55}),o=r.standard("#4a4e56",{roughness:.3,metalness:.25}),a=ce(wt(Math.min(n,t)*.28,Math.min(n,t)*.28,.04,o,24),0,t*.48,e/2+.005);return a.rotation.x=Math.PI/2,at(ce(we(n,t,e,s,.02),0,0,0),a)},dryer:(n,e,t)=>Bh.washing_machine(n,{...e,color:e.color||"#eae7e0"},t),air_conditioner:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f5f3ef",{roughness:.55}),o=r.standard("#62656c",{roughness:.6});return i.subtype==="floor_standing"?at(ce(we(Math.min(.45,n),Math.max(1.65,t),Math.min(.42,e),s,.06),0,0,0),ce(we(Math.min(.32,n*.7),.36,.015,o,.01),0,1.15,Math.min(.42,e)/2+.003)):at(ce(we(n,t,e,s,.04),0,0,0),ce(we(n-.1,.03,.012,o,.004),0,.05,e/2+.002))},robot_vacuum:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f0eee9",{roughness:.5}),o=r.standard(Qe.ink,{roughness:.4});return at(ce(we(n*.9,t,e*.42,s,.03),0,0,-e*.26),ce(wt(n*.42,n*.42,.09,s,24),0,0,e*.14),ce(wt(.05,.05,.02,o,16),0,.09,e*.14))},curtain:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(Qe.walnut,{roughness:.6}),o=r.standard(i.color||"#ebe3d5",{roughness:.95}),a=r.standard("#ddd3c2",{roughness:.95}),l=at(ce(we(n+.24,.03,.035,s,.008),0,t-.03,0)),c=5;for(let h of[-1,1])for(let f=0;f<c;f++){let u=h*(n/2-f*.055);l.add(ce(wt(.038,.046,t-.08,f%2?o:a,14),u,.04,f%2*.022))}return l},storage_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=Math.max(2,Math.round(n/.48));return at(ce(we(n,t,e,s,.015),0,0,0),...Jr(n,t-.08,.04,e/2+.002,a,o))},stairs:({width:n,depth:e,height:t},i,r)=>{let s=Math.max(4,Math.round(t/.18)),o=t/s,a=e/s,l=r.standard("#ded8ce",{roughness:.9}),c=r.standard(Qe.oak,{roughness:.74}),h=new bt;for(let f=0;f<s;f++){let u=e/2-a*(f+.5);h.add(ce(we(n,o*(f+1)-.025,a,l,.002),0,0,u),ce(we(n+.02,.028,a+.02,c,.006),0,o*(f+1)-.028,u))}return h}};function WS(n,e){let t=Sn(n.type)||n.type,i=Nn(t),r={width:n.dimensions?.width??i?.dimensions.width??.8,depth:n.dimensions?.depth??i?.dimensions.depth??.6,height:n.dimensions?.height??i?.dimensions.height??.75},s=Bh[t],o=s?s(r,n,e):at(ce(we(r.width,r.height,r.depth,e.standard(n.color||Qe.oat,{roughness:.88}),.02),0,0,0)),a=!!i?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t})});let l=new bt;if(l.add(o),!a&&(n.elevation??0)<.08){let c=GS(r.width,r.depth,e);c&&l.add(c)}return l.position.set(n.position[0],n.elevation??0,n.position[1]),l.rotation.y=Ii.degToRad(n.rotation??0),l.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t,dimensions:r},l}function Ap(n,e){let t=new bt,i=new Map;for(let r of n||[]){if(!Array.isArray(r.position))continue;let s=WS(r,e);t.add(s),i.set(r.id,s)}return{group:t,byId:i}}function XS(n=3e3){let e=Math.max(2e3,Math.min(6500,n));return e<=2700?"#ffc984":e<=3500?"#ffdfad":e<=4500?"#fff1d9":"#e6f0ff"}function Tp(n,e,t,{lowQuality:i=!1}={}){let r=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2,o=Math.max(6,t.maxX-t.minX,t.maxZ-t.minZ),a=new Gs(e.skyColor,e.groundColor,e.skyIntensity);n.add(a);let l=new zr(e.keyColor,e.keyIntensity);l.position.set(r+o*.65,o*1.15,s+o*.55),l.target.position.set(r,0,s),l.castShadow=!0;let c=i?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=i?2:4,n.add(l,l.target);let h=new zr(e.fillColor,e.fillIntensity);return h.position.set(r-o*.7,o*.75,s-o*.5),n.add(h),{sky:a,key:l,fill:h,applyTheme(f){a.color.set(f.skyColor),a.groundColor.set(f.groundColor),a.intensity=f.skyIntensity,l.color.set(f.keyColor),l.intensity=f.keyIntensity,h.color.set(f.fillColor),h.intensity=f.fillIntensity},followAzimuth(f,u=0){let d=o*.85;l.position.set(r+Math.sin(f+.55)*d,u+Math.max(9,o*1.05),s+Math.cos(f+.55)*d),l.target.position.set(r,u,s),l.target.updateMatrixWorld()}}}var Pl=class{constructor(e,t){this.anchor=e,this.group=new bt;let i=e.elevation??Math.max(1.85,t-.12);this.group.position.set(e.position[0],i,e.position[1]),this.group.rotation.y=Ii.degToRad(e.rotation??0),this.bulbMat=new on({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=e.subtype||"ceiling";if(r==="pendant"){let s=Math.max(.15,t-i),o=new ft(new Mi(.008,.008,s,8),new on({color:"#6b655d",roughness:.7}));o.position.y=s/2;let a=new ft(new Or(.18,20,14),this.bulbMat);a.scale.set(1.15,.78,1.15),this.group.add(o,a)}else if(r==="strip"){let s=e.length??1.2,o=new ft(new Bt(s,.025,.03),this.bulbMat);this.group.add(o)}else{let s=new ft(new Mi(.17,.17,.035,24),this.bulbMat);this.group.add(s)}this.hit=new ft(new Or(.32,10,8),new ai({visible:!1})),this.hit.userData={kind:"light",id:e.id,roomId:e.roomId,name:e.name},this.group.add(this.hit),this.pointLight=new $s("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(e={}){let t=!!e.on,i=Number.isFinite(e.brightness)?e.brightness:.8,r=e.color||XS(e.temp||3e3);this.bulbMat.emissive.set(r),this.bulbMat.emissiveIntensity=t?.55+i*1.15:0,this.pointLight.color.set(r),this.pointLight.intensity=t?.4+i*2.1:0}};var Kr=Ii.degToRad,ho=Ii.clamp;function kh(n){let e=new Set,t=new Set;n.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let s of r)t.add(s)}});for(let i of e)i.dispose?.();for(let i of t)i.dispose?.()}function Cp(n,e,t={}){let{theme:i,lowQuality:r=!1,viewMode:s="isometric",preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:f=()=>{}}=t,u=new Tl({canvas:n,antialias:!r,alpha:!1,powerPreference:r?"low-power":"high-performance",preserveDrawingBuffer:o}),d=r,m=!!a;u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),u.toneMapping=Zs,u.shadowMap.enabled=!0,u.shadowMap.type=Da,u.shadowMap.autoUpdate=!1;let _=new ws,p=new zt(26,1,.2,200),g=Un(e),w=i||g.theme||"natural",y=s||g.camera?.mode||"isometric",v=g.floors[0]?.id,E=null,b=null,S=null,x=null,C=new bt;_.add(C);let R=new Map,L=new Map,O=new Map,B=null,T={az:g.camera?.azimuth??32,el:y==="top"?88.5:g.camera?.elevation??48,dist:24,zoom:g.camera?.zoom??1,target:new N,pan:new N,goal:{az:32,el:48,dist:24,target:new N}},D=Math.max(1,n.clientWidth||800),z=Math.max(1,n.clientHeight||500),W=!0,oe=0,$=0,Q=3,ne=!0,Pe=!1;function Ee(){return g.floors.find(X=>X.id===v)||g.floors[0]}function ve({keepCamera:X=!1}={}){kh(C),C.clear(),S?.dispose(),x&&(_.remove(x.sky,x.key,x.key.target,x.fill),x=null);let ee=Pi[w]||Pi.natural;_.background=new Je(ee.background),u.toneMappingExposure=ee.exposure,S=new Il(w,g.materials),x=Tp(_,ee,g.bounds,{lowQuality:d}),R=new Map,L=new Map;for(let Z=0;Z<g.floors.length;Z++){let se=g.floors[Z],me=new bt;me.position.y=se.elevation;let Ie=bp(se,S,{isGroundFloor:Z===0,interiorCutHeight:se.interiorWallHeight??null}),F=Ap(se.furniture,S);me.add(Ie.group,F.group);let fe=[];for(let te of se.deviceAnchors||[]){if(te.kind!=="light")continue;let ge=new Pl(te,se.height),ye=O.get(te.id);ye&&ge.applyState(ye),me.add(ge.group),L.set(te.id,ge),fe.push(ge)}C.add(me),R.set(se.id,{floor:se,group:me,arch:Ie,furn:F,floorLights:fe})}R.has(v)||(v=g.floors[0]?.id),B=new bt,B.visible=!1,C.add(B),Ke(),Ve(),X||(T.az=g.camera?.azimuth??32,T.el=y==="top"?88.5:g.camera?.elevation??48,T.zoom=g.camera?.zoom??1,T.pan.set(0,0,0),T.goal.az=T.az,T.goal.el=T.el),ke(),st(1,!0),ne=!0,j(3)}function Ve(){let X=Ee();if(X){for(let[ee,Z]of R){Z.group.visible=Z.floor.elevation<=X.elevation+.001;for(let se of Z.floorLights)se.group.visible=ee===X.id;Z.arch.setCutawayEnabled(y!=="top")}ne=!0}}function Ke(){if(!B||(kh(B),B.clear(),B.visible=!1,!b))return;let X=R.get(v);if(!X)return;let ee=Pi[w]||Pi.natural,Z=new Nr({color:ee.selectionColor});if(b.kind==="furniture"){let se=X.furn.byId.get(b.id);if(!se)return;let me=se.userData.dimensions||{width:.8,depth:.8,height:.7},Ie=.08,F=new Ps(new Bt(me.width+Ie,.04,me.depth+Ie)),fe=new Ts(F,Z);fe.position.set(se.position.x,X.floor.elevation+.03,se.position.z),fe.rotation.y=se.rotation.y,B.add(fe),B.visible=!0}else if(b.kind==="room"){let se=X.floor.rooms.find(F=>F.id===b.id);if(!se||se.polygon.length<3)return;let me=se.polygon.map(([F,fe])=>new N(F,X.floor.elevation+.03,fe));me.push(me[0].clone());let Ie=new Ot().setFromPoints(me);B.add(new Dr(Ie,Z)),B.visible=!0}}let J=new N,ie=new N,be=new N,He=new N;function Ce(X,ee){let Z=Kr(X),se=Kr(ee);J.set(-Math.sin(Z)*Math.cos(se),-Math.sin(se),-Math.cos(Z)*Math.cos(se)),ie.set(Math.cos(Z),0,-Math.sin(Z)),be.crossVectors(ie,J)}function ke(){let X=Ee();if(!X)return;let ee=X.elevation,Z=X.height,se=X.bounds,me=.76;if(E){let ye=X.rooms.find(ae=>ae.id===E);ye&&(se=ye.bounds,me=.78)}let Ie=new Wn(new N(se.minX-.35,ee-.15,se.minZ-.35),new N(se.maxX+.35,ee+Z*.9,se.maxZ+.35)),F=Ie.getCenter(new N);Ce(T.goal.az,T.goal.el);let fe=Math.tan(Kr(p.fov/2))*me,te=fe*Math.max(.4,p.aspect),ge=2;for(let ye=0;ye<8;ye++){He.set(ye&1?Ie.max.x:Ie.min.x,ye&2?Ie.max.y:Ie.min.y,ye&4?Ie.max.z:Ie.min.z).sub(F);let ae=He.dot(J);ge=Math.max(ge,Math.abs(He.dot(ie))/te-ae,Math.abs(He.dot(be))/fe-ae)}T.goal.dist=ge*T.zoom,T.goal.target.copy(F).add(T.pan)}function st(X,ee=!1){let Z=ee?1:1-Math.exp(-X*8),se=T.goal,me=Math.abs(se.az-T.az)+Math.abs(se.el-T.el)+Math.abs(se.dist-T.dist)*2+T.target.distanceTo(se.target)*4;T.az+=(se.az-T.az)*Z,T.el+=(se.el-T.el)*Z,T.dist+=(se.dist-T.dist)*Z,T.target.lerp(se.target,Z),Ce(T.az,T.el),p.position.copy(T.target).addScaledVector(J,-T.dist),p.up.set(0,1,0),p.lookAt(T.target);let Ie=Kr(T.az);if(y!=="top")for(let{arch:fe}of R.values())fe.setViewDirection(Math.sin(Ie),Math.cos(Ie),ee);let F=Ee();return x?.followAzimuth(Ie,F?.elevation||0),me>.002}function j(X=2){Pe||(Q=Math.max(Q,X),W&&!oe&&($=performance.now(),oe=requestAnimationFrame(ue)))}function le(){Pe||(ne&&(u.shadowMap.needsUpdate=!0,ne=!1),u.render(_,p))}function ue(X){if(oe=0,Pe||!W)return;let ee=Math.min(.05,Math.max(.001,(X-$)/1e3));$=X;let Z=st(ee,!1);for(let{arch:se}of R.values()){let me=se.update(ee);me&&(Z=!0),me==="stopped"&&(ne=!0)}(Z||Q>0||ne)&&(le(),Q=Math.max(0,Q-1)),W&&(Z||Q>0)&&(oe=requestAnimationFrame(ue))}function he(){if(Pe)return;let X=n.getBoundingClientRect(),ee=Math.max(1,Math.round(X.width||n.width||800)),Z=Math.max(1,Math.round(X.height||n.height||500));D=ee,z=Z,u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),u.setSize(ee,Z,!1),p.aspect=ee/Z,p.updateProjectionMatrix(),ke(),st(1,!0),le()}let _e=new qs,$e=new Me,ze=new hn(new N(0,1,0),0),Xe=new N,Ue=null,P=null,et=new Map,je=null;function I(X){let ee=n.getBoundingClientRect();$e.set((X.clientX-ee.left)/ee.width*2-1,-((X.clientY-ee.top)/ee.height)*2+1),_e.setFromCamera($e,p)}function M(X){I(X);let ee=R.get(v);if(!ee)return null;let Z=[...ee.floorLights.map(me=>me.hit),...ee.furn.group.children,...ee.arch.roomMeshes],se=_e.intersectObjects(Z,!0);for(let me of se)if(!me.object.userData?.isContactShadow&&me.object.userData?.kind)return me.object.userData;return null}let k=X=>{if(n.setPointerCapture?.(X.pointerId),et.set(X.pointerId,{x:X.clientX,y:X.clientY}),et.size===2){let[Z,se]=[...et.values()];je={dist:Math.hypot(se.x-Z.x,se.y-Z.y)||1,zoom:T.zoom},Ue=null,P=null;return}if(m&&b?.kind==="furniture"&&X.button===0&&!X.shiftKey){let Z=M(X);if(Z?.kind==="furniture"&&Z.id===b.id){let se=Ee();if(ze.constant=-(se?.elevation||0),I(X),_e.ray.intersectPlane(ze,Xe)){let Ie=R.get(v)?.furn.byId.get(b.id);if(Ie){P={id:b.id,node:Ie,offsetX:Ie.position.x-Xe.x,offsetZ:Ie.position.z-Xe.z,moved:!1},n.style.cursor="move";return}}}}let ee=X.button===1||X.button===2||X.shiftKey;Ue={x:X.clientX,y:X.clientY,az:T.goal.az,el:T.goal.el,panX:T.pan.x,panZ:T.pan.z,isPan:ee,moved:!1}},G=X=>{if(et.has(X.pointerId)&&et.set(X.pointerId,{x:X.clientX,y:X.clientY}),je&&et.size>=2){let[se,me]=[...et.values()],Ie=Math.hypot(me.x-se.x,me.y-se.y)||1;T.zoom=ho(je.zoom*(je.dist/Ie),.35,2.2),ke(),j();return}if(P){if(I(X),_e.ray.intersectPlane(ze,Xe)){let se=Math.round((Xe.x+P.offsetX)*20)/20,me=Math.round((Xe.z+P.offsetZ)*20)/20;P.node.position.x=se,P.node.position.z=me,P.moved=!0,Ke(),ne=!0,j()}return}if(!Ue)return;let ee=X.clientX-Ue.x,Z=X.clientY-Ue.y;if(!Ue.moved&&Math.hypot(ee,Z)>4&&(Ue.moved=!0,n.style.cursor="grabbing"),!!Ue.moved){if(Ue.isPan||y==="top"){let se=T.dist*Math.tan(Kr(p.fov/2))*2/Math.max(1,z),me=Kr(T.az);T.pan.x=Ue.panX-(Math.cos(me)*ee+Math.sin(me)*Z)*se,T.pan.z=Ue.panZ-(-Math.sin(me)*ee+Math.cos(me)*Z)*se}else T.goal.az=Ue.az-ee*.38,T.goal.el=ho(Ue.el+Z*.3,10,88.5);ke(),j()}},Y=X=>{if(et.delete(X.pointerId),et.size<2&&(je=null),P){let se=P;P=null,n.style.cursor="grab",se.moved&&c({id:se.id,position:[Math.round(se.node.position.x*100)/100,Math.round(se.node.position.z*100)/100]});return}if(!Ue)return;let ee=Ue.moved;if(Ue=null,n.style.cursor="grab",ee)return;let Z=M(X);if(Z?.kind==="light"){h(Z.id);return}Z?.kind==="furniture"||Z?.kind==="room"?b={kind:Z.kind,id:Z.id}:b=null,Ke(),l(Z),j()},pe=X=>{X.preventDefault(),T.zoom=ho(T.zoom*Math.exp(X.deltaY*.0012),.35,2.2),ke(),j()},xe=X=>X.preventDefault(),K=()=>{W=!document.hidden,W&&j(2)};n.style.cursor="grab",n.addEventListener("pointerdown",k),n.addEventListener("pointermove",G),n.addEventListener("pointerup",Y),n.addEventListener("pointercancel",Y),n.addEventListener("wheel",pe,{passive:!1}),n.addEventListener("contextmenu",xe),typeof document<"u"&&document.addEventListener("visibilitychange",K);let re=null,Se=null;return typeof ResizeObserver<"u"&&(re=new ResizeObserver(()=>he()),re.observe(n)),typeof IntersectionObserver<"u"&&(Se=new IntersectionObserver(([X])=>{W=X.isIntersecting&&!document.hidden,W&&j(2)}),Se.observe(n)),ve({keepCamera:!1}),he(),{get plan(){return g},get theme(){return w},get viewMode(){return y},get floorId(){return v},get selected(){return b},setPlan(X,{keepCamera:ee=!0}={}){g=Un(X),ve({keepCamera:ee}),he()},setTheme(X){!Pi[X]||X===w||(w=X,ve({keepCamera:!0}))},setLowQuality(X){d=!!X,u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),ve({keepCamera:!0})},setViewMode(X,{instant:ee=!1}={}){y=X==="top"?"top":"isometric",T.pan.set(0,0,0),y==="top"?(T.goal.az=0,T.goal.el=89,T.zoom=1.08):(T.goal.az=g.camera?.azimuth??32,T.goal.el=g.camera?.elevation??48,T.zoom=g.camera?.zoom??1),Ve(),he(),ee?(st(1,!0),le()):j(4)},setFloor(X){!R.has(X)||X===v||(v=X,E=null,b=null,Ve(),Ke(),ke(),f(X),j(4))},focusRoom(X){E=X||null,T.pan.set(0,0,0),ke(),j(4)},setSelected(X){b=X,Ke(),j(2)},setEditable(X){m=!!X,!m&&b?.kind==="furniture"&&(b=null,Ke(),j(2))},setLightState(X,ee){O.set(X,ee);let Z=L.get(X);Z&&(Z.applyState(ee),j(2))},resetView(){E=null,T.pan.set(0,0,0),T.zoom=g.camera?.zoom??1,T.goal.az=y==="top"?0:g.camera?.azimuth??32,T.goal.el=y==="top"?89:g.camera?.elevation??48,ke(),j(4)},setCamera({azimuth:X,elevation:ee,zoom:Z}={},se=!0){Number.isFinite(X)&&(T.goal.az=X),Number.isFinite(ee)&&(T.goal.el=ho(ee,8,89.2)),Number.isFinite(Z)&&(T.zoom=ho(Z,.35,2.2)),ke(),se?(st(1,!0),le()):j(4)},renderSnapshot(X="image/png"){return st(1,!0),ne=!0,le(),n.toDataURL(X)},resize:he,dispose(){Pe||(Pe=!0,W=!1,oe&&cancelAnimationFrame(oe),re?.disconnect(),Se?.disconnect(),n.removeEventListener("pointerdown",k),n.removeEventListener("pointermove",G),n.removeEventListener("pointerup",Y),n.removeEventListener("pointercancel",Y),n.removeEventListener("wheel",pe),n.removeEventListener("contextmenu",xe),typeof document<"u"&&document.removeEventListener("visibilitychange",K),kh(C),S?.dispose(),u.dispose())}}}function Ki(n,e){if(!n.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!e)return n.floors[0];let t=n.floors.find(i=>i.id===e);if(!t)throw new Error(`Unknown floorId "${e}". Available floors: ${n.floors.map(i=>i.id).join(", ")}`);return t}function tn(n,e){for(let t=0;t<n.floors.length;t++){let i=n.floors[t];if(i.id===e)return{kind:"floor",floor:i,floorIndex:t,item:i};for(let[r,s]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=i[r]||[],a=o.findIndex(l=>l.id===e);if(a!==-1)return{kind:s,floor:i,floorIndex:t,list:o,index:a,item:o[a]}}}return null}function jr(n){return n.rooms||=[],n.walls||=[],n.openings||=[],n.furniture||=[],n.deviceAnchors||=[],n}function Qr(n,e){let t=new Set([n.id]);for(let r of n.floors||[]){t.add(r.id);for(let s of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of r[s]||[])t.add(o.id)}if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`}function $S(n,e){if(!e||typeof e!="object"||typeof e.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(e.op){case"add_floor":{let t=e.id||Qr(n,`floor_${(n.floors?.length||0)+1}`);if(tn(n,t))throw new Error(`Floor id "${t}" already exists.`);let i={id:t,name:e.name||`Floor ${(n.floors?.length||0)+1}`,levelIndex:e.levelIndex??(n.floors?.length||0),height:e.height??2.8,...e.interiorWallHeight!=null?{interiorWallHeight:e.interiorWallHeight}:{},...e.haFloorId?{haFloorId:e.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return n.floors.push(i),{op:e.op,objectId:t}}case"add_room":{let t=jr(Ki(n,e.floorId)),i=e.id||Qr(n,e.type||"room");if(tn(n,i))throw new Error(`Object id "${i}" already exists.`);let r=Array.isArray(e.polygon)?e.polygon:Array.isArray(e.rect)?Ni(e.rect):null;if(!r||r.length<3)throw new Error(`add_room "${i}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let s={id:i,name:e.name||i,type:e.type||"other",polygon:r,floorMaterial:e.floorMaterial||"light_oak",wallMaterial:e.wallMaterial||"warm_white",...e.ceilingHeight!=null?{ceilingHeight:e.ceilingHeight}:{},...e.openSides?{openSides:e.openSides}:{},...e.haAreaId?{haAreaId:e.haAreaId}:{},...e.aliases?{aliases:e.aliases}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.rooms.push(s),{op:e.op,floorId:t.id,objectId:i}}case"update_room":{let t=tn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return Array.isArray(i.polygon)?r.polygon=i.polygon:Array.isArray(i.rect)&&(r.polygon=Ni(i.rect)),{op:e.op,floorId:t.floor.id,objectId:r.id}}case"expand_room":{let t=tn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=t.item,r=e.direction,s=Number(e.delta??e.amount);if(!["east","west","north","south"].includes(r)||!Number.isFinite(s))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=Fn(i.polygon),a=.04,l=r==="east"?o.maxX:r==="west"?o.minX:r==="south"?o.maxZ:o.minZ,c=r==="east"||r==="west"?0:1,f=de(l+(r==="east"||r==="south"?1:-1)*s),u=d=>{if(Math.abs(d[c]-l)<=a){let m=[...d];return m[c]=f,m}return d};if(i.polygon=i.polygon.map(u),e.adjustAdjacent!==!1){for(let d of t.floor.rooms){if(d.id===i.id)continue;let m=Fn(d.polygon);(c===0?Math.min(o.maxZ,m.maxZ)-Math.max(o.minZ,m.minZ)>.05:Math.min(o.maxX,m.maxX)-Math.max(o.minX,m.minX)>.05)&&(d.polygon=d.polygon.map(p=>{let g=p[1-c];if((c===0?g>=o.minZ-a&&g<=o.maxZ+a:g>=o.minX-a&&g<=o.maxX+a)&&Math.abs(p[c]-l)<=a){let y=[...p];return y[c]=f,y}return p}))}for(let d of t.floor.openings||[])Array.isArray(d.from)&&Array.isArray(d.to)&&Math.abs(d.from[c]-l)<=a&&Math.abs(d.to[c]-l)<=a&&(d.from=[...d.from],d.to=[...d.to],d.from[c]=f,d.to[c]=f,delete d.wallId,delete d.offset)}return{op:e.op,floorId:t.floor.id,objectId:i.id,direction:r,delta:s,newEdge:f}}case"add_wall":{let t=jr(Ki(n,e.floorId)),i=e.id||Qr(n,"wall");if(tn(n,i))throw new Error(`Wall id "${i}" already exists.`);if(!Array.isArray(e.start)||!Array.isArray(e.end))throw new Error(`add_wall "${i}" requires start [x,z] and end [x,z].`);let r={id:i,start:e.start,end:e.end,thickness:e.thickness??(e.kind==="exterior"?.2:e.kind==="load_bearing"?.24:.12),...e.height!=null?{height:e.height}:{},kind:e.kind||"partition",material:e.material||"warm_white",...e.rooms?{rooms:e.rooms}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.walls.push(r),{op:e.op,floorId:t.id,objectId:i}}case"update_wall":{let t=tn(n,e.wallId||e.id),i=e.patch||e;if(t&&t.kind==="wall"){let s=t.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])i[o]!==void 0&&(s[o]=i[o]);return{op:e.op,floorId:t.floor.id,objectId:s.id}}let r=Un(n);for(let s=0;s<r.floors.length;s++){let o=r.floors[s].walls.find(a=>a.id===(e.wallId||e.id));if(o){let a=jr(n.floors[s]),l={id:o.id,start:i.start||o.start,end:i.end||o.end,thickness:i.thickness??o.thickness,height:i.height??o.height,kind:i.kind??o.kind,material:i.material??o.material,rooms:o.rooms,...i.confidence!=null?{confidence:i.confidence}:{},...i.uncertain!=null?{uncertain:i.uncertain}:{},...i.notes!=null?{notes:i.notes}:{}};return a.walls.push(l),{op:e.op,floorId:a.id,objectId:l.id}}}throw new Error(`Wall "${e.wallId||e.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let t=jr(Ki(n,e.floorId)),i=e.op==="add_door"?"door":e.op==="add_window"?"window":e.kind||"opening",r=e.id||Qr(n,i);if(tn(n,r))throw new Error(`Opening id "${r}" already exists.`);let s={id:r,kind:i,subtype:e.subtype||(i==="door"?"single":i==="window"?"standard":"open_passage"),...e.wallId?{wallId:e.wallId}:{},...e.offset!=null?{offset:e.offset}:{},...e.width!=null?{width:e.width}:{},...e.from?{from:e.from}:{},...e.to?{to:e.to}:{},...e.sillHeight!=null?{sillHeight:e.sillHeight}:{},...e.height!=null?{height:e.height}:{},...e.swing?{swing:e.swing}:{},...e.bayDepth!=null?{bayDepth:e.bayDepth}:{},...e.material?{material:e.material}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.openings.push(s),{op:e.op,floorId:t.id,objectId:r}}case"update_opening":{let t=tn(n,e.openingId||e.id);if(!t||t.kind!=="opening")throw new Error(`Opening "${e.openingId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return{op:e.op,floorId:t.floor.id,objectId:r.id}}case"add_furniture":{let t=jr(Ki(n,e.floorId)),i=Sn(e.type)||e.type,r=Nn(i),s=e.id||Qr(n,i||"furniture");if(tn(n,s))throw new Error(`Furniture id "${s}" already exists.`);if(!Array.isArray(e.position)||e.position.length!==2)throw new Error(`add_furniture "${s}" requires position: [x, z].`);let o={id:s,type:i,...e.subtype?{subtype:e.subtype}:r?.subtypes?.[0]?{subtype:r.subtypes[0]}:{},...e.name?{name:e.name}:{},...e.roomId?{roomId:e.roomId}:{},position:[de(e.position[0]),de(e.position[1])],...e.elevation!=null?{elevation:e.elevation}:{},rotation:e.rotation??0,dimensions:{width:e.dimensions?.width??e.width??r?.dimensions.width??.8,depth:e.dimensions?.depth??e.depth??r?.dimensions.depth??.6,height:e.dimensions?.height??e.height??r?.dimensions.height??.75},...e.material?{material:e.material}:{},...e.color?{color:e.color}:{},...e.deviceAnchorId?{deviceAnchorId:e.deviceAnchorId}:{},...e.tags?{tags:e.tags}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.furniture.push(o),{op:e.op,floorId:t.id,objectId:s}}case"move_furniture":{let t=tn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Array.isArray(e.position)&&e.position.length===2)t.item.position=[de(e.position[0]),de(e.position[1])];else if(Array.isArray(e.delta)&&e.delta.length===2)t.item.position=[de(t.item.position[0]+e.delta[0]),de(t.item.position[1]+e.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return e.elevation!=null&&(t.item.elevation=e.elevation),e.roomId!==void 0&&(t.item.roomId=e.roomId),{op:e.op,floorId:t.floor.id,objectId:t.item.id,position:t.item.position}}case"resize_furniture":{let t=tn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);t.item.dimensions||={};let i=e.dimensions||e;for(let r of["width","depth","height"])Number.isFinite(i[r])&&(t.item.dimensions[r]=de(i[r]));return{op:e.op,floorId:t.floor.id,objectId:t.item.id,dimensions:t.item.dimensions}}case"rotate_furniture":{let t=tn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Number.isFinite(e.rotation))t.item.rotation=(e.rotation%360+360)%360;else if(Number.isFinite(e.delta))t.item.rotation=(((t.item.rotation||0)+e.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:e.op,floorId:t.floor.id,objectId:t.item.id,rotation:t.item.rotation}}case"update_furniture":{let t=tn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);let i=e.patch||e;for(let r of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])i[r]!==void 0&&(t.item[r]=i[r]);return{op:e.op,floorId:t.floor.id,objectId:t.item.id}}case"clear_furniture":{let t=0,i=e.floorId?[Ki(n,e.floorId)]:n.floors;for(let r of i){let s=(r.furniture||[]).length;r.furniture=(r.furniture||[]).filter(o=>e.roomId&&o.roomId!==e.roomId?!0:e.decorativeOnly?!(eu.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(e.types)&&e.types.length&&!e.types.includes(o.type))),t+=s-r.furniture.length}return{op:e.op,removedCount:t}}case"add_device_anchor":{let t=jr(Ki(n,e.floorId)),i=e.id||Qr(n,`${e.roomId||"dev"}_${e.kind||"light"}`);if(tn(n,i))throw new Error(`DeviceAnchor id "${i}" already exists.`);let r={id:i,name:e.name||i,kind:e.kind||"light",subtype:e.subtype||(e.kind==="light"?"ceiling":"standard"),roomId:e.roomId,position:e.position,...e.elevation!=null?{elevation:e.elevation}:{},...e.rotation!=null?{rotation:e.rotation}:{},...e.length!=null?{length:e.length}:{},...e.capabilities?{capabilities:e.capabilities}:{},...e.suggestedHaEntityId?{suggestedHaEntityId:e.suggestedHaEntityId}:{},...e.notes?{notes:e.notes}:{}};return t.deviceAnchors.push(r),{op:e.op,floorId:t.id,objectId:i}}case"set_floor_material":{if(!e.material)throw new Error("set_floor_material requires material id.");let t=0,i=e.floorId?[Ki(n,e.floorId)]:n.floors;for(let r of i)for(let s of r.rooms||[])e.roomId&&s.id!==e.roomId||Array.isArray(e.roomTypes)&&e.roomTypes.length&&!e.roomTypes.includes(s.type)||(s.floorMaterial=e.material,t++);return{op:e.op,updatedRooms:t,material:e.material}}case"set_theme":return n.theme=e.theme,{op:e.op,theme:e.theme};case"calibrate_scale":{let t=Number(e.factor),i=e.description||"Manual scale calibration";if(!Number.isFinite(t)&&e.wallId&&Number.isFinite(e.realLengthMeters)){let s=Un(n),o=null;for(let a of s.floors)if(o=a.walls.find(l=>l.id===e.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${e.wallId}" not found for calibration.`);t=e.realLengthMeters/o.length,i=`Wall ${e.wallId} calibrated to ${e.realLengthMeters}m`}else!Number.isFinite(t)&&Number.isFinite(e.currentLengthMeters)&&Number.isFinite(e.realLengthMeters)&&(t=e.realLengthMeters/e.currentLengthMeters);if(!Number.isFinite(t)||t<=.05||t>20)throw new Error(`Invalid scale calibration factor: ${t}.`);let r=[0,0];for(let s of n.floors){for(let o of s.rooms||[])o.polygon=o.polygon.map(a=>di(a,t,r));for(let o of s.walls||[])o.start=di(o.start,t,r),o.end=di(o.end,t,r);for(let o of s.openings||[])Array.isArray(o.from)&&(o.from=di(o.from,t,r)),Array.isArray(o.to)&&(o.to=di(o.to,t,r)),Number.isFinite(o.offset)&&(o.offset=de(o.offset*t)),Number.isFinite(o.width)&&(o.width=de(o.width*t));for(let o of s.furniture||[])o.position=di(o.position,t,r);for(let o of s.deviceAnchors||[])o.position=di(o.position,t,r)}return n.metadata={...n.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:i,...e.wallId?{wallId:e.wallId}:{},...Number.isFinite(e.realLengthMeters)?{measuredMeters:e.realLengthMeters}:{}}},{op:e.op,factor:de(t,5)}}case"remove_object":{let t=e.objectId||e.id,i=tn(n,t);if(!i)throw new Error(`Object "${t}" not found.`);if(i.kind==="floor"){if(n.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");n.floors.splice(i.floorIndex,1)}else i.list.splice(i.index,1);return{op:e.op,removedKind:i.kind,objectId:t}}default:throw new Error(`Unsupported operation "${e.op}".`)}}function Rp(n,e,t={}){let{dryRun:i=!1,expectedRevision:r=null,strictValidation:s=!1}=t,o=n?.metadata?.revision??0;if(r!=null&&o!==r)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${r}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(e)||e.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(n),l=[];try{for(let h=0;h<e.length;h++)l.push($S(a,e[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:l.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let c=nn(a);return s&&!c.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${c.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:c}:(i||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:i,revision:i?o:a.metadata.revision,appliedCount:l.length,results:l,plan:a,validation:c})}function Ip(n,e={}){let t=structuredClone(n),i=[],r=e.snapTolerance??.03;t.schemaVersion||(t.schemaVersion="1.0",i.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),t.units||(t.units="m",i.push({action:"set_units",detail:'Set units to "m".'})),t.id||(t.id="home",i.push({action:"set_id",detail:'Assigned default home id "home".'}));let s=new Set,o=(l,c)=>{let h=typeof l.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(l.id)?l.id:c;if(!s.has(h)){s.add(h),l.id!==h&&(i.push({action:"fix_id",from:l.id,to:h}),l.id=h);return}let f=2;for(;s.has(`${h}_${f}`);)f++;let u=`${h}_${f}`;s.add(u),i.push({action:"deduplicate_id",from:l.id,to:u}),l.id=u};for(let l=0;l<(t.floors||[]).length;l++){let c=t.floors[l];o(c,`floor_${l+1}`),(!Number.isFinite(c.height)||c.height<1.5||c.height>10)&&(c.height=2.8,i.push({action:"fix_floor_height",objectId:c.id,detail:"Reset invalid floor height to 2.8m."})),c.rooms=Array.isArray(c.rooms)?c.rooms:[],c.walls=Array.isArray(c.walls)?c.walls:[],c.openings=Array.isArray(c.openings)?c.openings:[],c.furniture=Array.isArray(c.furniture)?c.furniture:[],c.deviceAnchors=Array.isArray(c.deviceAnchors)?c.deviceAnchors:[];let h=[],f=[],u=(_,p)=>{for(let w of p)if(Math.abs(_-w)<=r)return w;let g=de(_,3);return p.push(g),g};for(let _=0;_<c.rooms.length;_++){let p=c.rooms[_];if(o(p,`room_${_+1}`),p.name||(p.name=p.id,i.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let g=JSON.stringify(p.polygon),y=ns(p.polygon).map(([E,b])=>[u(E,h),u(b,f)]),v=mo(y);JSON.stringify(v)!==g&&(p.polygon=v,i.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let _=0;_<c.walls.length;_++)o(c.walls[_],`wall_${_+1}`);let d=Un(t).floors[l];for(let _=0;_<c.openings.length;_++){let p=c.openings[_];o(p,`${p.kind||"opening"}_${_+1}`);let g=p.wallId?d.walls.find(w=>w.id===p.wallId):null;if(!g&&Array.isArray(p.from)&&Array.isArray(p.to)){let w=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],y=null,v=.35;for(let E of d.walls){let b=mn(w,E.start,E.end);b.distance<v&&(v=b.distance,y=E)}if(y){g=y;let E=mn(p.from,y.start,y.end),b=mn(p.to,y.start,y.end),S=Math.min(E.along,b.along),x=Math.max(E.along,b.along),C=(y.end[0]-y.start[0])/y.length,R=(y.end[1]-y.start[1])/y.length;p.wallId=y.id,p.offset=de(Math.max(0,S)),p.width=de(Math.max(.4,Math.min(y.length-p.offset,x-S||Zt(p.from,p.to)))),p.from=[de(y.start[0]+C*p.offset),de(y.start[1]+R*p.offset)],p.to=[de(y.start[0]+C*(p.offset+p.width)),de(y.start[1]+R*(p.offset+p.width))],i.push({action:"snap_opening_to_wall",objectId:p.id,wallId:y.id})}}if(g){let w=p.sillHeight??(p.kind==="window"?.85:0),y=p.height??(p.kind==="window"?1.4:2.1);if(w+y>g.height){let v=de(Math.max(.4,g.height-w-.05));p.height=v,i.push({action:"clamp_opening_height",objectId:p.id,height:v})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>g.length){p.offset=de(Math.max(0,Math.min(p.offset,g.length-.4))),p.width=de(Math.max(.4,Math.min(p.width,g.length-p.offset)));let v=(g.end[0]-g.start[0])/g.length,E=(g.end[1]-g.start[1])/g.length;p.from=[de(g.start[0]+v*p.offset),de(g.start[1]+E*p.offset)],p.to=[de(g.start[0]+v*(p.offset+p.width)),de(g.start[1]+E*(p.offset+p.width))],i.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let m=new Map(c.rooms.map(_=>[_.id,_]));for(let _=0;_<c.furniture.length;_++){let p=c.furniture[_];if(o(p,`furn_${_+1}`),!Array.isArray(p.position))continue;let g=p.roomId?m.get(p.roomId):null;if(g||(g=c.rooms.find(w=>Dt(p.position,w.polygon,!0,.05)),g&&(p.roomId=g.id,i.push({action:"assign_furniture_room",objectId:p.id,roomId:g.id}))),!g&&c.rooms.length&&(g=c.rooms.reduce((w,y)=>Zt(p.position,Jn(y.polygon))<Zt(p.position,Jn(w.polygon))?y:w),p.roomId=g.id,i.push({action:"assign_nearest_room",objectId:p.id,roomId:g.id})),g&&!Dt(p.position,g.polygon,!0,.05)){let w=su(p.position,g.polygon,.25);i.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:w}),p.position=w}}for(let _=0;_<c.deviceAnchors.length;_++)o(c.deviceAnchors[_],`anchor_${_+1}`)}let a=nn(t);return{plan:t,repairs:i,repairCount:i.length,validation:a}}var Pp=50,Ll=class{constructor(e,{onChange:t=()=>{}}={}){this.plan=structuredClone(e),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=nn(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(e,{resetHistory:t=!0}={}){this.plan=structuredClone(e),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=nn(this.plan),this._emit("load")}select(e){this.selected=e?{kind:e.kind,id:e.id}:null,this._emit("select")}dispatch(e){let t=Array.isArray(e)?e:[e],i=Rp(this.plan,t,{strictValidation:!1});return i.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Pp&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}renameRoom(e,t){return this.dispatch({op:"update_room",roomId:e,name:t})}setRoomMaterial(e,t){return this.dispatch({op:"set_floor_material",roomId:e,material:t})}setAllFloorMaterial(e){return this.dispatch({op:"set_floor_material",material:e})}moveFurniture(e,t){return this.dispatch({op:"move_furniture",furnitureId:e,position:t})}resizeFurniture(e,t){return this.dispatch({op:"resize_furniture",furnitureId:e,dimensions:t})}rotateFurniture(e,{rotation:t,delta:i}){return this.dispatch({op:"rotate_furniture",furnitureId:e,...t!=null?{rotation:t}:{delta:i}})}deleteSelected(){if(!this.selected)return{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}};let e=this.selected.id,t=this.dispatch({op:"remove_object",objectId:e});return t.ok&&(this.selected=null),t}calibrateScale({wallId:e,realLengthMeters:t,factor:i}){return this.dispatch({op:"calibrate_scale",wallId:e,realLengthMeters:t,factor:i})}repair(){let e=structuredClone(this.plan),t=Ip(this.plan);return t.repairCount>0&&(this.undoStack.push(e),this.undoStack.length>Pp&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=nn(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=nn(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let e of this.plan.floors||[])if(this.selected.kind==="room"){let t=(e.rooms||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"room",floorId:e.id,object:t}}else if(this.selected.kind==="furniture"){let t=(e.furniture||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"furniture",floorId:e.id,object:t}}return null}_emit(e){this.onChange({reason:e,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};var Nl=[{id:"apt_50m2",label:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 1BR",url:"./examples/plans/apt_50m2.json"},{id:"apt_100m2",label:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 3BR",url:"./examples/plans/apt_100m2.json"},{id:"apt_160m2",label:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u6237\u578B \xB7 Irregular",url:"./examples/plans/apt_160m2.json"}],zh={schemaVersion:"1.0",id:"default_studio",name:"Minimalist Studio",units:"m",theme:"natural",floors:[{id:"floor_1",name:"\u4E00\u5C42",height:2.8,rooms:[{id:"living",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[5.2,0],[5.2,4.2],[0,4.2]],floorMaterial:"light_oak"},{id:"bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[5.2,0],[8.8,0],[8.8,4.2],[5.2,4.2]],floorMaterial:"light_oak"}],walls:[],openings:[{id:"door_1",kind:"door",subtype:"single",from:[5.2,1.5],to:[5.2,2.4],height:2.1},{id:"win_1",kind:"window",subtype:"floor_to_ceiling",from:[1,0],to:[4.2,0],sillHeight:.15,height:2.35}],furniture:[{id:"sofa_1",type:"sofa",roomId:"living",position:[2.6,3.3],rotation:180},{id:"table_1",type:"coffee_table",roomId:"living",position:[2.6,2.2],rotation:0},{id:"bed_1",type:"double_bed",roomId:"bedroom",position:[7,1.4],rotation:0}],deviceAnchors:[]}]};async function Lp(){let n=new URLSearchParams(location.search),e=n.get("plan")||"apt_100m2",t=ts.includes(n.get("theme"))?n.get("theme"):"natural",i=n.get("view")==="top"?"top":"isometric",r=n.get("lowQuality")==="1",s=document.getElementById("stage"),o=document.getElementById("sampleSelect"),a=document.getElementById("floorSelect"),l=document.getElementById("roomChips"),c=document.getElementById("inspector"),h=document.getElementById("validationPanel"),f=document.getElementById("statsPanel"),u=document.getElementById("fileInput"),d=document.getElementById("undoBtn"),m=document.getElementById("redoBtn"),_=document.getElementById("repairBtn"),p=document.getElementById("viewIsoBtn"),g=document.getElementById("viewTopBtn"),w=document.getElementById("lowQBtn"),y=document.getElementById("webglFallback");for(let T of Nl)o.add(new Option(T.label,T.id));o.value=Nl.some(T=>T.id===e)?e:Nl[0].id;async function v(T){let D=Nl.find(z=>z.id===T);if(!D)return zh;try{let z=await fetch(D.url);if(!z.ok)return zh;let W=await z.text();return du(W).plan}catch{return zh}}let E=await v(o.value),b=null,S=t,x=i,C=r;document.body.dataset.theme=S;let R=new Ll(E,{onChange:({reason:T,plan:D,selected:z})=>{b&&(T==="mutate"||T==="undo"||T==="redo"||T==="load")&&b.setPlan(D,{keepCamera:T!=="load"}),b&&b.setSelected(z),B()}});try{b=Cp(s,R.plan,{theme:S,viewMode:x,lowQuality:C,preserveDrawingBuffer:!0,editable:!0,onPick:T=>{T?.kind==="room"||T?.kind==="furniture"?R.select({kind:T.kind,id:T.id}):R.select(null)},onMoveFurniture:({id:T,position:D})=>{R.moveFurniture(T,D)},onFloorChange:()=>B()})}catch(T){console.warn("WebGL unavailable:",T),y&&(y.hidden=!1)}function L(T){S=T,document.body.dataset.theme=T,b?.setTheme(T),document.querySelectorAll("[data-theme-btn]").forEach(D=>{D.classList.toggle("active",D.dataset.themeBtn===T)})}function O(T,D=!1){x=T,b?.setViewMode(T,{instant:D}),p.classList.toggle("active",T==="isometric"),g.classList.toggle("active",T==="top")}function B(){let T=R.plan,D=R.validation,z=D.normalized;d.disabled=!R.canUndo,m.disabled=!R.canRedo,w.classList.toggle("active",C),a.replaceChildren();for(let ve of T.floors||[])a.add(new Option(ve.name||ve.id,ve.id));a.hidden=(T.floors||[]).length<2,b?.floorId&&(a.value=b.floorId);let W=(z?.floors||T.floors||[]).find(ve=>ve.id===(b?.floorId||T.floors[0]?.id))||T.floors[0];l.replaceChildren();let oe=document.createElement("button");oe.className="btn",oe.textContent="\u5168\u90E8 All",oe.onclick=()=>{b?.focusRoom(null),R.select(null)},l.append(oe);for(let ve of W?.rooms||[]){let Ve=document.createElement("button");Ve.className="btn"+(R.selected?.kind==="room"&&R.selected.id===ve.id?" active":""),Ve.textContent=ve.name,Ve.onclick=()=>{b?.focusRoom(ve.id),R.select({kind:"room",id:ve.id})},l.append(Ve)}let $=D.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0};f.innerHTML=`
      <div class="stat"><b>${$.totalAreaM2}\u33A1</b><span>\u603B\u9762\u79EF Area</span></div>
      <div class="stat"><b>${$.rooms}</b><span>\u623F\u95F4 Rooms</span></div>
      <div class="stat"><b>${$.furniture}</b><span>\u5BB6\u5177 Items</span></div>
      <div class="stat"><b>${$.walls}</b><span>\u5899\u4F53 Walls</span></div>
      <div class="stat"><b>${$.sharedWalls}</b><span>\u5171\u4EAB\u5899 Shared</span></div>
      <div class="stat"><b>${$.openings}</b><span>\u95E8\u7A97 Openings</span></div>
    `;let Q=T.metadata?.uncertainItems||[],ne=D.valid?'<span class="badge ok">\u2713 \u6821\u9A8C\u901A\u8FC7 Valid</span>':`<span class="badge err">${D.errorCount} Errors</span>`,Pe=[...D.issues.map(ve=>`<div class="issue ${ve.severity}"><b>${ve.code}</b>: ${es(ve.message)}<small>${es(ve.suggestion||"")}</small></div>`),...Q.map(ve=>`<div class="issue"><b>\u5F85\u786E\u8BA4 Uncertain</b>: ${es(ve.message)}</div>`)].join("")||'<div class="issue">\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF \xB7 No issues detected.</div>';h.innerHTML=`<h3>\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4 Validation ${ne}</h3><div class="issue-list">${Pe}</div>`;let Ee=R.findSelectedObject();if(!Ee)c.innerHTML=`
        <h3>\u8F7B\u91CF\u6821\u6B63 Correction</h3>
        <div style="color:var(--muted);font-size:12.5px">\u70B9\u51FB\u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\u540D\u79F0\u3001\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u3001\u65CB\u8F6C\u6216\u5220\u9664\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002</div>
        <div class="field">
          <label>\u5168\u5C4B\u5730\u677F</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(er).map(ve=>`<option value="${ve.id}">${ve.zh} (${ve.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="applyAllFloorBtn">\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4</button>
        </div>
        <div class="field">
          <label>\u6BD4\u4F8B\u6821\u51C6</label>
          <input class="ctrl" id="scaleFactorInput" type="number" step="0.01" value="1.00" min="0.2" max="5">
        </div>
        <div class="row">
          <button class="btn" id="applyScaleBtn">\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B</button>
        </div>
      `,c.querySelector("#applyAllFloorBtn").onclick=()=>{let ve=c.querySelector("#allFloorMat").value;R.setAllFloorMaterial(ve)},c.querySelector("#applyScaleBtn").onclick=()=>{let ve=parseFloat(c.querySelector("#scaleFactorInput").value);Number.isFinite(ve)&&ve>0&&ve!==1&&R.calibrateScale({factor:ve})};else if(Ee.kind==="room"){let ve=Ee.object;c.innerHTML=`
        <h3>\u623F\u95F4 Room \xB7 ${es(ve.id)}</h3>
        <div class="field"><label>\u540D\u79F0 Name</label><input class="ctrl" id="roomNameIn" value="${es(ve.name)}"></div>
        <div class="field"><label>\u5730\u677F\u6750\u8D28</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(er).map(Ve=>`<option value="${Ve.id}" ${Ve.id===ve.floorMaterial?"selected":""}>${Ve.zh} (${Ve.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">\u4FDD\u5B58\u4FEE\u6539</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664\u623F\u95F4</button>
        </div>
      `,c.querySelector("#saveRoomBtn").onclick=()=>{let Ve=c.querySelector("#roomNameIn").value.trim(),Ke=c.querySelector("#roomMatIn").value;R.dispatch([{op:"update_room",roomId:ve.id,name:Ve||ve.name,floorMaterial:Ke}])},c.querySelector("#delObjBtn").onclick=()=>R.deleteSelected()}else if(Ee.kind==="furniture"){let ve=Ee.object,Ve=ve.dimensions||{width:1,depth:1,height:.8};c.innerHTML=`
        <h3>\u5BB6\u5177 Furniture \xB7 ${es(ve.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11.5px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${ve.position[0]}"></label>
          <label style="font-size:11.5px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${ve.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11.5px;color:var(--muted)">\u5BBD W<input class="ctrl" id="fw" type="number" step="0.05" value="${Ve.width}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u6DF1 D<input class="ctrl" id="fd" type="number" step="0.05" value="${Ve.depth}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u9AD8 H<input class="ctrl" id="fh" type="number" step="0.05" value="${Ve.height}"></label>
        </div>
        <div class="field"><label>\u65CB\u8F6C Rotation</label><input class="ctrl" id="frot" type="number" step="15" value="${ve.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">\u5E94\u7528</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664</button>
        </div>
      `,c.querySelector("#rotMinus").onclick=()=>R.rotateFurniture(ve.id,{delta:-90}),c.querySelector("#rotPlus").onclick=()=>R.rotateFurniture(ve.id,{delta:90}),c.querySelector("#applyFurnBtn").onclick=()=>{let Ke=parseFloat(c.querySelector("#fx").value),J=parseFloat(c.querySelector("#fz").value),ie=parseFloat(c.querySelector("#fw").value),be=parseFloat(c.querySelector("#fd").value),He=parseFloat(c.querySelector("#fh").value),Ce=parseFloat(c.querySelector("#frot").value);R.dispatch([{op:"move_furniture",furnitureId:ve.id,position:[Ke,J]},{op:"resize_furniture",furnitureId:ve.id,dimensions:{width:ie,depth:be,height:He}},{op:"rotate_furniture",furnitureId:ve.id,rotation:Ce}])},c.querySelector("#delObjBtn").onclick=()=>R.deleteSelected()}}o.onchange=async()=>{let T=await v(o.value);R.setPlan(T)},a.onchange=()=>b?.setFloor(a.value),d.onclick=()=>R.undo(),m.onclick=()=>R.redo(),_.onclick=()=>R.repair(),p.onclick=()=>O("isometric"),g.onclick=()=>O("top"),w.onclick=()=>{C=!C,b?.setLowQuality(C),B()},document.getElementById("resetCamBtn").onclick=()=>b?.resetView(),document.querySelectorAll("[data-theme-btn]").forEach(T=>{T.onclick=()=>L(T.dataset.themeBtn)}),document.getElementById("exportJsonBtn").onclick=()=>Np(`${R.plan.id}.json`,fu(R.plan)),document.getElementById("exportYamlBtn").onclick=()=>Np(`${R.plan.id}.yaml`,_d(R.plan)),document.getElementById("importBtn").onclick=()=>u.click(),u.onchange=async()=>{let T=u.files?.[0];if(T){try{let D=await T.text(),{plan:z}=xd(D);R.setPlan(z)}catch(D){alert(`\u5BFC\u5165\u5931\u8D25 Import failed: ${D.message}`)}u.value=""}},L(S),O(x,!0),B(),window.__HOUSE_STUDIO__={loadPlan(T){R.setPlan(T),b?.setPlan(T,{keepCamera:!1}),B()},async loadSample(T){o.value=T;let D=await v(T);R.setPlan(D),b?.setPlan(D,{keepCamera:!1}),B()},setTheme(T){L(T)},setView(T){O(T,!0)},setCamera(T){b?.setCamera(T,!0)},snapshot(){return b?.renderSnapshot("image/png")||null},getValidation(){return R.validation}}}function es(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Np(n,e){let t=new Blob([e],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Lp):Lp());export{Lp as bootStudio};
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
