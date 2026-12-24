var hf=Object.defineProperty;var df=(s,e,t)=>e in s?hf(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var k=(s,e,t)=>df(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Yr=[[83.4,155.67,-.025],[83.5,160.21,3.12],[109.4,188.96,-.37],[86,188.12,.39],[114.3,342.6,-3.1],[1.25,32.2,2.95],[-166.7,-49.1,.12],[101.6,110.2,-.19]],hl=[[105.24,189.68,.11],[80.55,160.37,-.02],[101.45,342.86,.045],[12.4,33.1,0],[-309.9,12.45,1.5],[97.65,-91.2,0]],dl=[[107.12,336.995,107.39,344.605,3.62],[98.62,190.86,98.53,188.12,4.9],[95.1,101.28,95.75,113.08,2.4],[92.44,-89.67,92.38,-91.47,2.74],[-91.645,-64.102,-91.471,-58.155,2.4],[-3.706,-75.11,-3.628,-72.161,2.4],[191.532,-138.85,200.41,-139.041,2.4],[126.62,375.93,128.94,370.52,2.4],[194.14,215.978,204.388,215.75,2.4],[-329.584,32.796,-323.359,38.51,2.4],[169.481,17.67,169.791,28.915,2.4],[-138.836,68.175,-142.603,62.878,2.4],[268.86,392.497,265.093,382.75,2.4]];function ic(s,e){for(const[t,n,i,a,r]of dl){if(Math.abs(s-t)>14||Math.abs(e-n)>14)continue;const o=i-t,c=a-n,l=o*o+c*c,h=((s-t)*o+(e-n)*c)/l;if(h>=0&&h<=1&&Math.abs((s-t)*c-(e-n)*o)<(r*.5+.03)*Math.sqrt(l))return!0}return!1}const uf=[[89.9,192.2,-1.05,-.04,5],[107.55,192.23,1.04,-.04,6],[101.4,337,-.98,-.05,4],[115.4,336.97,.98,-.05,4],[59.8,163.7,-.025,1.01,5],[59.6,143.3,-.025,-1.01,5],[99.5,102.12,1.11,-.04,5],[91.02,102.28,-1.03,.06,5]];function ff(){const s=[];for(const[e,t,n]of Yr)for(const i of[-.77,-.32,.32,.77])s.push({p:[e+i*Math.cos(n),t+i*Math.sin(n)],r:.642});for(const[e,t,n]of hl)for(const i of[-1.2,-.4,.4,1.2])s.push({p:[e+i*Math.cos(n),t+i*Math.sin(n)],r:.68});return s}const Bd={"mcst-north.glb":[[28.08,30.48,3.33,.26,0],[30.48,30.88,3.33,.11,0],[30.88,31.28,3.33,-.04,0]],"wingo-hall-north.glb":[[9.5,13.66,3.56,.395,0]],"student-center-north.glb":[[24.21,26.8,2.89,.018,0],[26.8,27.21,2.89,-.112,0],[27.21,27.62,2.89,-.242,0]],"business-front.glb":[[18.25,23.64,1.58,.036,-6.84],[18.25,23.64,1.58,.036,6.84]]};class pf{constructor(){k(this,"tiles",new Map)}index(e){const t=e.getAttribute("position"),n=e.index,i=e.getAttribute("color");if(n)for(let a=0;a<n.count;a+=3){const r=n.getX(a),o=n.getX(a+1),c=n.getX(a+2),l=t.getX(r),h=-t.getZ(r),d=t.getY(r),u=t.getX(o),f=-t.getZ(o),m=t.getX(c),b=-t.getZ(c),g=Math.floor(Math.min(l,u,m)/5),p=Math.floor(Math.max(l,u,m)/5),x=Math.floor(Math.min(h,f,b)/5),v=Math.floor(Math.max(h,f,b)/5);if(g>p||x>v)continue;const _=(u-l)*(b-h)-(m-l)*(f-h);if(Math.abs(_)<1e-7)continue;const M=(i==null?void 0:i.getX(r))??.5,y=(i==null?void 0:i.getY(r))??.5,A=(i==null?void 0:i.getZ(r))??.5,C=y>M*1.06&&y>A*1.2?0:M>y*1.32&&A<y?1:A>=y*.97&&M<.33?2:3,w=[l,h,d,(b-h)/_,(l-m)/_,(h-f)/_,(u-l)/_,t.getY(o)-d,t.getY(c)-d,C];for(let S=g;S<=p;S++)for(let T=x;T<=v;T++){const P=S+T*1024;this.tiles.has(P)||this.tiles.set(P,[]),this.tiles.get(P).push(w)}}}surface(e,t){return ic(...e)?"concrete":["grass","brick","asphalt","concrete"][this.query(e,t,!0)]}height(e,t,n=!1){return this.query(e,t,!1,n)}query([e,t],n,i,a=!1){if(a&&ic(e,t))return NaN;const r=this.tiles.get(Math.floor(e/5)+1024*Math.floor(t/5));let o=n,c=0;if(r)for(const l of r){const h=e-l[0],d=t-l[1],u=h*l[3]+d*l[4],f=h*l[5]+d*l[6];if(u<-1e-4||f<-1e-4||u+f>1.0001)continue;const m=l[2]+l[7]*u+l[8]*f;m>o&&m<n+.32&&(o=m,c=l[9])}return i?c:a&&c!==0?NaN:o}}function hi(s){var e;return((e=window.embedded)==null?void 0:e[s])||"./campus/"+s+"?v=0160"}const Ue=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]),Dt=(s,e)=>Math.atan2(e[0]-s[0],e[1]-s[1]),at=(s,e,t)=>Math.max(e,Math.min(t,s)),yt=(s,e,t)=>s+(e-s)*t,on=[{title:"Old Main",pos:[96,157.74],target:[52.9,153.5],pitch:.089},{title:"Torreyson Library",pos:[101.5,167.6],target:[98.75,195.2],pitch:.114},{title:"Student Center",pos:[-13,52],target:[5,21.5],pitch:.113}];function oo([s,e],t){let n=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const[r,o]=t[i],[c,l]=t[a];o>e!=l>e&&s<(c-r)*(e-o)/(l-o)+r&&(n=!n)}return n}function Yl(s,e){const t=s[0]-e.origin[0],n=s[1]-e.origin[1],[i,a]=e.along;return[i*t+a*n,a*t-i*n]}class mf{constructor(e,t){k(this,"visits");k(this,"paving",new pf);k(this,"lamps",[]);k(this,"signs",[]);k(this,"benches",[]);k(this,"houses");k(this,"fronts");k(this,"path");k(this,"station");k(this,"along",[0]);k(this,"ponds");k(this,"blocks",new Map);k(this,"obstacles",new Map);this.data=e,this.grid=t,this.ponds=this.data.water.map(a=>({ring:a,x0:Math.min(...a.map(r=>r[0])),x1:Math.max(...a.map(r=>r[0])),y0:Math.min(...a.map(r=>r[1])),y1:Math.max(...a.map(r=>r[1]))})),this.data={...e,shrubs:[...e.shrubs]},this.houses=e.buildings.filter(a=>a.body||a.front).map(a=>{const r=a.front;if(!r)return a;let o=r.blockers;if(r.url==="mcst-north.glb"){o=o.filter(([c,l,h,d])=>!(c===-6.4&&l===6.4&&h===28&&d===29.7)),o.push([-6.3,6.3,28,28.36],[-2.27,2.27,28.36,28.91]);for(const c of[-5.6,-3.9,3.9,5.6])o.push([c-.6,c+.6,28.5,29.7])}else r.url==="wingo-hall-north.glb"?o=[...o,...[-3,-1,1,3].map(c=>[c-.46,c+.46,11.04,11.96])]:r.url==="old-main-portico.glb"?o=[...o,[-1.54,1.54,0,.346]]:r.url==="student-center-north.glb"&&(o=[...o,[-2.48,2.48,24.34,24.68]]);return o===r.blockers?a:{...a,front:{...r,blockers:o}}}),this.fronts=this.houses.flatMap(a=>a.front?[a.front]:[]);for(const a of this.houses)this.register(this.blocks,a.origin,a.radius+10,a);for(const[a,r,,o]of e.trees)this.obstacle([a,r],.25+Math.min(.32,o*.04));const n=e.shrubs.map(([a,r,,o])=>[a,r,.6*o]);for(const{p:a,r}of ff())this.obstacle(a,r);for(const[a,r,o,c,l]of uf)for(let h=0;h<l;h++){const d=[a+o*h,r+c*h];if(!this.free(d)||n.some(([f,m,b])=>(d[0]-f)**2+(d[1]-m)**2<b*b))continue;const u=.56+.072*Math.sin(h*7+a);this.data.shrubs.push([d[0],d[1],this.ground(d),u,.58+.21*Math.cos(h*2+r),h]),n.push([d[0],d[1],.74*u])}for(const[a,r,o,c]of[[74,151,1.53,"Old Main"],[91,188,-.12,"Torreyson Library"],[19,38,-2.9,"Student Center"],[87,108,-3.12,"Harrin Hall"],[170,115,-3.1,"McAlister Hall"],[68,-49,0,"Bernard Hall"],[-135,37,3.1,"Conway Hall"],[238,21,-3.1,"Wingo Hall"],[-235,179,0,"Estes Stadium"]]){this.signs.push({p:[a,r],yaw:o,label:c});for(const l of[-.66,0,.66])this.obstacle([a+l*Math.cos(o),r-l*Math.sin(o)],.44)}const i=e.route;this.path=[on[0].pos,[102.5,157.6],on[1].pos,[97,180.1],[82,180.7],[72,176.8],i[1],[56.8,183.6],[53.3,186.5],[46.6,189.5],i[4],...i.slice(8,-1),on[2].pos];for(let a=1;a<this.path.length;a++)this.along.push(this.along[a-1]+Ue(this.path[a-1],this.path[a]));this.station=on.map(a=>this.along[this.path.indexOf(a.pos)])}furniture(e,t){const[n,i,a]=[t[12],t[13],-t[14]];if(e==="Waste_bin"&&this.obstacle([n,a],.49),e==="Bench_1"||e==="Picnic_table_1"){const r=e==="Bench_1";r&&this.benches.push({p:[n,a],y:i,yaw:Math.atan2(t[8],-t[10])});for(const o of[-.9,-.45,0,.45,.9])this.obstacle([n+o*t[0],a-o*t[2]],r?.58:1.3)}}register(e,[t,n],i,a){for(let r=Math.floor((t-i)/20);r<=Math.floor((t+i)/20);r++)for(let o=Math.floor((n-i)/20);o<=Math.floor((n+i)/20);o++){const c=r+o*1024;e.has(c)||e.set(c,[]),e.get(c).push(a)}}obstacle(e,t){this.register(this.obstacles,e,t,[e[0],e[1],t*t])}addLamp(e){this.lamps.some(([t,n])=>(t-e[0])**2+(n-e[1])**2<.001)||(this.lamps.push(e),this.obstacle(e,.4))}bikeHit(e,t){if(!this.free(e))return e;const n=Math.sin(t),i=Math.cos(t);for(const a of[.56,-.56,.28,-.28]){const r=[e[0]+n*a,e[1]+i*a];if(!this.free(r))return r}}rideable(e,t){return!this.bikeHit(e,t)}at(e){const t=this.along.findIndex(r=>r>=e);if(t===0)return[...this.path[0]];if(t<0)return[...this.path.at(-1)];const n=(e-this.along[t-1])/(this.along[t]-this.along[t-1]),i=this.path[t-1],a=this.path[t];return[yt(i[0],a[0],n),yt(i[1],a[1],n)]}ground([e,t]){const n=this.grid,i=n.cols,a=n.rows,r=at((e/91150-92.457631-n.west)/(n.east-n.west)*(i-1),0,i-1),o=at((n.north-35.0779143-t/110950)/(n.north-n.south)*(a-1),0,a-1),c=Math.min(i-2,Math.floor(r)),l=Math.min(a-2,Math.floor(o)),h=r-c,d=o-l,u=l*i+c,f=n.elevations_m;return(1-Math.max(h,d))*f[u]+Math.min(h,d)*f[u+i+1]+Math.abs(h-d)*f[u+(h>=d?1:i)]-93.7}porch([e,t]){const n=e-66.62-32.13,i=t-223.6+28.4,a=Math.abs(n*.99949-i*.032),r=-n*.032-i*.99949;if(!(a>5.96||r>4.9||r<-1.38))return{wall:Math.abs(a-5.45)<.45&&r>2.26&&r<3.12||Math.hypot(a-3.52,r-2.67)<.36||r<-1.08||r<.03&&a>3.15,y:3.4+(r<3.54?.48:.35-.155*Math.min(3,Math.floor((r-3.54)/.34)))}}surface(e){return this.paving.surface(e,this.ground(e))}sight(e,t){const n=Math.ceil(Ue(e,t)/.18);for(let i=1;i<n;i++)if(!this.free([yt(e[0],t[0],i/n),yt(e[1],t[1],i/n)]))return!1;return!0}level(e){let t=this.paving.height(e,this.ground(e));const n=this.porch(e);n&&(t=Math.max(n.y,t));for(const i of this.fronts){const a=Bd[i.url];if(!i.steps.length&&!a)continue;const[r,o]=Yl(e,i);if(a)for(const[l,h,d,u,f]of a)o>=l&&o<=h&&Math.abs(r+f)<=d&&(t=Math.max(t,i.base+u));if(!i.steps.length||Math.abs(r)>i.halfWidth)continue;const c=i.steps.find(([l,h])=>o>=l&&o<=h);c&&(t=Math.max(t,i.base+c[2]))}return t}blocked(e){const t=this.porch(e);if(t)return t.wall;const n=this.blocks.get(Math.floor(e[0]/20)+1024*Math.floor(e[1]/20));if(!n)return!1;for(const i of n){const a=i.front;if(!a)continue;const[r,o]=Yl(e,a);if(a.url==="business-front.glb"&&o>17.7&&o<20.4){const c=Math.abs(r)-6.86,l=o-19.026;if(Math.abs(c*.736-l*.677)<1.16&&Math.abs(l*.736+c*.677+.12)<.27)return!0}if(a.blockers.some(([c,l,h,d])=>r>=c&&r<=l&&o>=h&&o<=d)||a.piers.some(([c,l,h,d])=>r>=c&&r<=l&&o>=h&&o<=d)||a.columns.some(([c,l,h])=>Math.hypot(r-c,o-l)<h)||a.roundColumns.some(([c,l,h])=>Math.hypot(r-c,o-l)<h))return!0}return n.some(i=>i.polys.some(a=>oo(e,a[0])&&!a.some((r,o)=>o>0&&oo(e,r))))}free([e,t]){if(t<-1395||t>813||e<-630||e>658)return!1;for(const a of this.ponds)if(e>=a.x0&&e<=a.x1&&t>=a.y0&&t<=a.y1&&oo([e,t],a.ring))return!1;const n=this.obstacles.get(Math.floor(e/20)+1024*Math.floor(t/20));if(n!=null&&n.some(a=>(a[0]-e)**2+(a[1]-t)**2<a[2]))return!1;const i=.31;return!this.blocked([e,t])&&!this.blocked([e-i,t])&&!this.blocked([e+i,t])&&!this.blocked([e,t-i])&&!this.blocked([e,t+i])}}async function gf(s=()=>{}){const e=r=>fetch(hi(r)).then(o=>{if(!o.ok)throw Error(r);return o.json()}).then(o=>(s(),o)),[t,n,i]=await Promise.all([e("site.json"),e("grade.json"),e("visits.json")]),a=new mf(t,n);return a.visits=i,a}const Zn={"UCA-A253BAF3":{point:[57.4,153.46],facing:-1.6},"UCA-764BF050":{point:[98.6,190.95],facing:.032},"UCA-ABCA284A":{point:[6.2,27.1],facing:-3.12},"UCA-6EB191C3":{point:[107.26,340.935],facing:-3.107},"UCA-96E8526C":{point:[92.37,-91.6],facing:.031},"UCA-D52165EB":{point:[-161.895,-51.9],facing:-3.118},"UCA-27769218":{point:[95.2,103.1],facing:-3.088},"UCA-3561D0BE":{point:[251.563,-2.8],facing:-3.108},"UCA-25B790B9":{point:[-5.17,386.9],facing:.034},"UCA-644EDCBD":{point:[180.12,115],facing:-3.111},"UCA-1C5E2213":{point:[-91.515,-59.654],facing:-3.1124},"UCA-70D49E3A":{point:[-3.641,-72.661],facing:-3.1154},"UCA-1CF63585":{point:[198.411,-138.998],facing:-1.5493},"UCA-37EB1A6E":{point:[-141.218,31.662],facing:-3.1088},"UCA-5719F8C2":{point:[-302.921,263.332],facing:1.6159},"UCA-4058A04B":{point:[-439.326,-16.714],facing:.035},"UCA-7704FEEC":{point:[128.299,371.981],facing:-.3643},"UCA-CD84CE5E":{point:[198.589,215.879],facing:-1.5485},"UCA-687D4C0E":{point:[-326.306,35.805],facing:-2.3134},"UCA-0AA19B29":{point:[169.631,23.118],facing:-3.114},"UCA-F169D2CF":{point:[114.547,-252.302],facing:-3.1154},"UCA-CB0295F6":{point:[-141.912,63.85],facing:.6182},"UCA-0542B1CC":{point:[-211.173,62.915],facing:.0375},"UCA-136AE21C":{point:[266.896,387.414],facing:.3688}};function Js(s,e){var n;const t=s.visits.stopsById[e.id];return Zn[e.id]||{point:t,facing:Dt(t,((n=e.front)==null?void 0:n.origin)||e.origin)}}const La=(s,e,t)=>[yt(s[0],e[0],t),yt(s[1],e[1],t)];function zd(s,e,t){const n=t[0]-e[0],i=t[1]-e[1];return at(((s[0]-e[0])*n+(s[1]-e[1])*i)/(n*n+i*i||1),0,1)}const Rr=s=>Math.atan2(Math.sin(s),Math.cos(s));function co(s,e,t){const n=Math.max(1,Math.ceil(Ue(e,t)/.05));for(let i=0;i<=n;i++)if(!s.free(La(e,t,i/n)))return!1;return!0}function lo(s,e,t,n){const i=Math.max(1,Math.ceil(Ue(e,t)/.32)),a=Dt(e,t),r=n.filter(o=>o.some(c=>Ue(e,c)<Ue(e,t)+35));for(let o=0;o<=i;o++){const c=La(e,t,o/i);if(!s.rideable(c,a))return!1;for(const l of r)for(let h=1;h<l.length;h++){const d=l[h-1],u=l[h];if(Ue(c,La(d,u,zd(c,d,u)))<1.3)return!1}}return!0}const ac=(s,e)=>s&&!e?4.5:1.51;class bf{constructor(){k(this,"items",[])}add(e,t){let n=this.items.length;for(;n>0;){const i=n-1>>1;if(this.items[i][1]<=t)break;this.items[n]=this.items[i],n=i}this.items[n]=[e,t]}take(){const e=this.items,t=e[0],n=e.pop();if(e.length){let i=0;for(;i*2+1<e.length;){let a=i*2+1;if(a+1<e.length&&e[a+1][1]<e[a][1]&&a++,e[a][1]>=n[1])break;e[i]=e[a],i=a}e[i]=n}return t}}class xf{constructor(e){k(this,"nodes",[]);this.world=e;const{paths:t,links:n,walkOnly:i}=e.visits,a=new Set(i),r=new Map,o=c=>{const l=c.join(",");return r.has(l)||r.set(l,this.nodes.push({point:c,edges:[]})-1),r.get(l)};for(const[c,l]of t.concat(n).entries()){let h=o(l[0]);for(let d=1;d<l.length;d++){const u=l[d-1],f=l[d],m=Math.max(1,Math.ceil(Ue(u,f)/5));for(let b=1;b<=m;b++){const g=o(b===m?f:La(u,f,b/m));if(h===g)continue;const p={len:Ue(u,f)/m,foot:a.has(c),link:c>=t.length};this.nodes[h].edges.push({...p,id:g}),this.nodes[g].edges.push({...p,id:h}),h=g}}}}connect(e,t){const n=[];for(let a=0;a<this.nodes.length;a++){const r=Ue(e,this.nodes[a].point);r<95&&n.push({id:a,len:r,foot:!1,link:!0})}const i=[];for(const a of n.sort((r,o)=>r.len-o.len)){if(i.length>=10||i.length&&a.len>i[0].len+12)break;const r=this.nodes[a.id].point;co(this.world,e,r)&&(t&&(a.foot=!lo(this.world,e,r,this.world.visits.stairs)),i.push(a))}return i}plan(e,t,n=!1){const i=[...e],a=Ue(e,t);if(a<12&&co(this.world,e,t))return new ho([i,t],[n&&!lo(this.world,e,t,this.world.visits.stairs)],n);const r=this.connect(e,n),o=this.connect(t,n),c=this.nodes.length,l=new Float64Array(c).fill(1/0),h=new Int32Array(c).fill(-1),d=new Uint8Array(c),u=new bf;function f(x){return x.len*(x.link?1.36:1)/ac(n,x.foot)+(n&&x.foot&&x.len>.2?1:0)}for(const x of r)l[x.id]=f(x),d[x.id]=+x.foot,u.add(x.id,l[x.id]);let m=1/0,b;for(;u.items.length;){const[x,v]=u.take();if(v>m)break;if(v===l[x]){for(const _ of o)x===_.id&&v+f(_)<m&&(m=v+f(_),b=_);for(const _ of this.nodes[x].edges){const M=v+f(_);M>=l[_.id]||(h[_.id]=x,d[_.id]=+_.foot,l[_.id]=M,u.add(_.id,M))}}}if(!b)return a<45&&co(this.world,e,t)?new ho([i,t],[n&&!lo(this.world,e,t,this.world.visits.stairs)],n):void 0;const g=[t],p=[b.foot];for(let x=b.id;x!==-1;x=h[x])g.push(this.nodes[x].point),p.push(!!d[x]);return g.push(i),new ho(g.reverse(),p.reverse(),n)}}const Kl=new WeakMap;function Hd(s){let e=Kl.get(s);return e||(e=new xf(s),Kl.set(s,e)),e}class ho{constructor(e,t,n){k(this,"at",0);k(this,"length",0);k(this,"along",[0]);k(this,"seconds",[0]);k(this,"turns",[]);this.points=e,this.foot=t,this.bike=n;for(let i=1;i<e.length;i++){const a=Ue(e[i-1],e[i]);this.length+=a,this.along.push(this.length),this.seconds.push(this.seconds[i-1]+a/ac(n,t[i-1]))}for(const i of this.along.slice(1,-1)){if(i<1||i>this.length-1)continue;const a=this.sample(i),r=Rr(Dt(a,this.sample(i+4))-Dt(this.sample(i-4),a));if(Math.abs(r)<.57)continue;const o=this.turns.at(-1);if(o&&i-o.at<3)if(Math.abs(r)>Math.abs(o.angle))this.turns.pop();else continue;this.turns.push({at:i,angle:r})}}segment(e){let t=0,n=this.points.length-1;for(;n>t+1;){const i=t+n>>1;this.along[i]<=e?t=i:n=i}return t}sample(e){if(e<=0)return this.points[0];if(e>=this.length)return this.points.at(-1);const t=this.segment(e);return La(this.points[t],this.points[t+1],(e-this.along[t])/(this.along[t+1]-this.along[t]))}track(e){let t=1/0;for(let n=1;n<this.points.length;n++){const i=this.points[n-1],a=this.points[n],r=zd(e,i,a),o=Ue(e,La(i,a,r));o>=t||(t=o,this.at=yt(this.along[n-1],this.along[n],r))}return t}info(){const e=this.segment(this.at),t=this.turns.find(r=>r.at>this.at+.8),n=this.bike?this.foot.findIndex((r,o)=>o>=e&&r&&this.along[o+1]-this.along[o]>.15):-1,i=n===-1?1/0:Math.max(0,this.along[n]-this.at),a=this.seconds.at(-1)-this.seconds[e]-(this.at-this.along[e])/ac(this.bike,this.foot[e]);return{next:t,dismount:i,time:a,left:this.length-this.at}}}const vf={rain:'<path d="M5 14a4 4 0 0 1 .5-8A6 6 0 0 1 17 7a3.5 3.5 0 0 1 1 7H5Zm2 3-1 3m6-3-1 4m6-4-1 3"/>',cloudy:'<path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8H7Z"/>',fog:'<path d="M3 6h12m-8 4h14M3 14h14m-9 4h12"/>',directions:'<path d="m12 2 10 10-10 10L2 12zM8 15v-4h8m-3-3 3 3-3 3"/>',bike:'<circle cx="5.3" cy="16.1" r="4"/><circle cx="18.7" cy="16.1" r="4"/><path d="m5.3 16.1 4-8.1h6.4l-4.1 8.1H5.3m6.3 0L8.4 5H6m1 0h4m8 11L15 4h3"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',search:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',focus:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',home:'<path d="M2 8L12 2 22 8v1H2zM4 11v8m5-8v8m6-8v8m5-8v8M2 22h20"/>',next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',play:'<path d="M6 4.1Q6 3 7 3.6l13 7.8q1 .6 0 1.2L7 20.4q-1 .6-1-.5Z" fill="currentColor" stroke="none"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',sunset:'<path d="M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 2v5M4 8l2 2m12 0 2-2"/>',moon:'<path d="M20.8 14.8A9.2 9.2 0 0 1 9.2 3.2 9.2 9.2 0 1 0 20.8 14.8Z"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',down:'<path d="m6 9 6 6 6-6"/>',map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/>',expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',collapse:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',person:'<circle cx="12" cy="6" r="3.3"/><path d="M5 21v-3a7 6 0 0 1 14 0v3Z"/>',keys:'<rect x="1.5" y="5" width="21" height="14" rx="3"/><path d="M6 9h.15M10 9h.15M14 9h.15M18 9h.15M6 12h.15M10 12h.15M14 12h.15M18 12h.15M8.5 15.5h7"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',info:'<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5M12 7.5v.1"/>',reset:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 1.2 7"/>',pin:'<path d="M20 10q0 4-8 12-8-8-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>'},xt=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vf[s]}</svg>`,V=s=>document.getElementById(s);let Mt=document.documentElement.lang.startsWith("zh");const oe=(s,e)=>Mt?e:s,Vd=()=>Mt?["主楼","托雷森图书馆","学生中心"]:on.map(s=>s.title),Gd=()=>Mt?["白天","黄昏","夜晚"]:["Daylight","Sunset","Night"],sc=()=>Mt?["盛夏","金秋","冬日","初春"]:["Summer","Autumn","Winter","Spring"],rc=()=>Mt?["晴朗","多云","阵雨","晨雾"]:["Clear","Clouds","Rain","Mist"],jd=["sun","cloudy","rain","fog"],Wd=["sun","sunset","moon"];function _f(){V("hud").innerHTML=`
   <header>
     <button id="brand" aria-label="Virtua"><span class="crest">
      <svg viewBox="0 0 44 42" fill="none" stroke="currentColor" stroke-width="2.4">
       <path d="M3 15 22 5l19 10H3ZM6 19h32M9 22v11m8-11v11m10-11v11m8-11v11M6 36h32M2 40h40"/>
       <circle cx="22" cy="11.3" r="1.8" stroke="none" fill="#ffd47d"/>
      </svg></span><span>Virtua</span><span class="campus">University of<br>Central Arkansas</span></button>
     <div id="tools">
       <div class="choice"><button id="time" aria-expanded="false" aria-controls="options"></button>
       <div id="options" hidden></div></div>
       <button id="sound" aria-pressed="false">${xt("mute")}</button>
       <button id="avatar" aria-pressed="false">${xt("person")}</button>
       <button id="lang"></button><button id="help">${xt("keys")}</button>
       <button id="full">${xt("expand")}</button>
     </div>
   </header>
   <div id="aerial">
     <div id="pins"></div><div id="hover" hidden></div>
     <div id="zoom"><button id="closer">${xt("plus")}</button><button id="farther">${xt("minus")}</button><button id="overview">${xt("focus")}</button></div>
     <div id="intro">
      <div id="where"></div>
      <h1 id="headline"></h1>
      <div class="launch"><button id="enter"></button><button id="rideIn"></button><button id="find"></button></div>
     </div>
     <div id="legend"></div>
   </div>
   <div id="flying"><span id="arriving"></span><strong id="destination"></strong><i></i></div>
   <div id="stick"><div></div></div>
   <div id="guidance">
     <button id="navigate"></button>
     <section id="route" hidden>
       <div id="needle"><svg viewBox="0 0 32 32"><path fill="currentColor" d="M16 2 29 29 16 23 3 29Z"/></svg></div>
       <div id="instruction"><small id="goal"></small><strong id="turn"></strong><span id="eta"></span></div>
       <button id="endRoute">${xt("close")}</button>
       <i id="routeProgress"></i>
     </section>
   </div>
   <div id="place">
     <div class="eyebrow"><span id="count"></span><span id="dots"></span><span id="caption"></span></div>
     <button id="about"><span id="title"></span>${xt("info")}</button>
     <div class="actions">
       <button id="walk"></button>
       <button id="bike" aria-pressed="false">${xt("bike")}</button>
       <button id="prev">${xt("prev")}</button><button id="next">${xt("next")}</button>
       <button id="reset" hidden>${xt("reset")}</button>
     </div>
   </div>
   <button id="speed" hidden><b id="kph"></b> km/h <span id="meters"></span></button>
   <button id="hint"></button>
   <button id="map"><canvas id="mini"></canvas><b>N</b><i>${xt("map")}</i></button>
   <div id="toast" role="status" hidden></div>
   <div id="tourline" hidden><span></span></div>
   <dialog id="panel" aria-labelledby="heading">
     <div id="inner"></div>
     <button id="close">${xt("close")}</button>
   </dialog>`,Xd()}function Xd(){const s=oe;document.documentElement.lang=Mt?"zh-CN":"en";const e=[["bike","Mount or dismount (B)","上车或下车 (B)"],["sound","Campus sounds & voices (U)","环境声和行人语音 (U)"],["closer","Zoom in","放大"],["farther","Zoom out","缩小"],["overview","Whole campus","查看全校"],["speed","Bicycle bell (F)","自行车铃 (F)"],["avatar","Third person (V)","第三人称 (V)"],["help","Controls","操作指南"],["full","Full screen","全屏"],["lang","中文","English"],["walk","Guided walk","自动导览"],["map","Aerial view (M)","校园鸟瞰 (M)"],["close","Close","关闭"],["prev","Previous stop","上一站"],["next","Next stop","下一站"],["reset","Reset view","回到站点"],["brand","Return to Old Main","返回主楼"],["time","Time, weather & season (T / Y / G)","时段、天气与季节 (T / Y / G)"],["stick","Move","移动"]];for(const[t,n,i]of e){const a=V(t);a.title=s(n,i),a.setAttribute("aria-label",a.title)}V("navigate").innerHTML=xt("directions")+s("Directions","找楼导航")+"<kbd>N</kbd>",V("endRoute").title=s("End directions (Esc)","结束导航 (Esc)"),V("endRoute").setAttribute("aria-label",V("endRoute").title),V("where").textContent="CONWAY, ARKANSAS",V("headline").textContent=s("Explore UCA","探索 UCA"),V("legend").textContent=s("Drag to pan   ·   Scroll to zoom   ·   Select a building to visit","拖动平移   ·   滚轮缩放   ·   点选建筑降落"),V("rideIn").innerHTML=xt("bike")+s("Ride","骑行"),V("find").innerHTML=xt("search")+s("Find & navigate","找楼导航"),V("lang").textContent=s("中","EN"),V("options").innerHTML="<strong>"+s("Time of day","时段")+' · T</strong><div class="times">'+Gd().map((t,n)=>`<button data-time="${n}">${xt(Wd[n])}${t}</button>`).join("")+'</div><div class="hourline"><output id="clockFace" for="clock"></output><input id="clock" type="range" min="0" max="1439" step="1" aria-label="'+s("Time","时间")+'"><button id="cycleDay"></button></div><strong>'+s("Weather","天气")+' · Y</strong><div class="weather">'+rc().map((t,n)=>'<button data-weather="'+n+'">'+xt(jd[n])+t+"</button>").join("")+"</div><strong>"+s("Season","季节")+' · G</strong><div class="seasons">'+sc().map((t,n)=>`<button data-season="${n}"><i></i>${t}</button>`).join("")+"</div>",V("hint").innerHTML=`<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${s("Move","移动")}<span></span>${xt("mouse")}${s("Drag to look","拖动转向")}`}function yf(){Mt=!Mt;try{localStorage.setItem("virtua-lang",Mt?"zh":"en")}catch{}Xd()}function Mf(s,e){const t=oe;if(s==="about"){const i=[t("Start on the east lawn. Look up at the lettering above the limestone columns, then climb the broad staircase to the sheltered entrance.","从东侧草坪出发，抬头看看石柱上方的楼名。沿宽阔的台阶拾级而上，可以走进门廊。"),t("The south entrance faces the lawn beside Old Main. Look for the four pale columns, the circular vent in the gable and the arched windows along the brick wings.","南门朝向主楼旁的草坪。留意四根浅色立柱、山墙上的圆形通风口，以及两侧砖墙上的拱窗。"),t("At the north entrance to the Ronnie Williams Student Center, a curved glass wall joins two brick wings. Walk across the forecourt for a close look at the UCA Bears lettering.","罗尼·威廉姆斯学生中心北门的弧形玻璃幕墙连接着两侧砖楼。穿过门前广场，就可以近看 UCA BEARS 字样。")];return`<h2 id="heading">${Vd()[e]}</h2><p>${i[e]}</p>
      <button class="purple" data-stop="${e}">${xt("reset")}${t("Return to viewpoint","回到观景点")}</button>`}const n=[...Mt?[]:[["E","Ask for directions, take a seat or stand up"],["R","Return to clear ground while cycling"]],["N",t("Find buildings and get directions","查找建筑和规划路线")],["Esc",t("End directions","结束导航")],["B",t("Mount or dismount the bike","上车或下车")],["W S",t("Pedal and brake","踩踏与刹车")],["A D",t("Steer left and right","骑行转向")],["F",t("Ring bicycle bell","自行车铃")],["U",t("Campus sounds and student voices","环境声和行人语音")],["W A S D",t("Walk and sidestep","行走和横移")],["Shift",t("Hold to run","按住奔跑")],["V",t("Switch perspective","切换人称视角")],["↔ ↕",t("Look around or drag the scene","环顾四周，也可拖动画面")],["1 2 3",t("Jump to a stop","跳转至指定站点")],["Space",t("Start or pause the walk","开始或暂停导览")],["M",t("Aerial view or return","鸟瞰或回到地面")],["P",t("Hide or show the interface","隐藏或显示界面")],["T",t("Change light","切换光照")],["Y",t("Weather","切换天气")],["G",t("Cycle seasons","切换季节")],["R",t("Reset view","重置视角")],["H",t("Show controls","显示操作指南")]];return`<h2 id="heading">${t("Explore Virtua","漫游指南")}</h2><p>${t("Select a building from above. Drag to look around on foot. Drag to orbit in third-person cycling. On touchscreens, steer with the thumbstick. Move freely to leave the guided walk.","从空中选楼降落。步行时拖动环顾四周，第三人称骑行时可拖动环拍。触屏使用左侧摇杆。手动行走即可离开自动导览。")}</p>
    <div class="help">${n.map(([i,a])=>`<div><kbd>${i}</kbd>${a}</div>`).join("")}</div>
    <p class="credits">${t("Virtua 0.16.0 · Independent UCA campus study. Outdoor scenes are interpreted reconstructions.","Virtua 0.16.0 · UCA 校园独立实验项目。室外场景包含推测重建的细节。")}<br><a href="https://github.com/microsoft/Microsoft-Rocketbox" target="_blank" rel="noopener">Microsoft Rocketbox</a> · para · Rob Tuytel / Poly Haven<br>City of Conway GIS · USGS 3DEP · ADOP · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></p>`}const ts=[{id:"columns",title:"Under the columns",tip:"Face Old Main’s columns for a moment from the east walk.",place:"UCA-A253BAF3"},{id:"pause",title:"A quiet minute",tip:"Stop for a couple of seconds by the library’s south entrance.",place:"UCA-764BF050"},{id:"glass",title:"Around the curve",tip:"Look at the curved glass entrance at the College of Business.",place:"UCA-1CF63585"},{id:"bell",title:"Coming through",tip:"While riding, ring your bell near a walker ahead. Press F or tap the speedometer."},{id:"local",title:"Ask a local",tip:"Ask someone on campus for directions to a building."},{id:"rest",title:"Between classes",tip:"Take a seat on a bench or on the lawn."}],Jl="virtua.discoveries.1";function Sf(s){const e=new Set;try{const c=JSON.parse(localStorage.getItem(Jl)||"[]");if(Array.isArray(c))for(const l of ts)c.includes(l.id)&&e.add(l.id)}catch{}function t(c,l=!0){const h=ts.find(d=>d.id===c);if(!(Mt||!h||e.has(c))){e.add(c);try{localStorage.setItem(Jl,JSON.stringify([...e]))}catch{}l&&s("Discovered · "+h.title)}}let n=[1/0,1/0],i=0,a=0,r="";function o(c,l,h,d){if((!h||Mt||d-i>350)&&(a=0,r=""),!h||Mt||d-i<85)return;const u=Math.min(.25,(d-i)/1e3);i=d,Ue(n,c)>.23&&(n=[...c],a=0);const f=ts.find(b=>{if(!b.place||e.has(b.id))return!1;const{point:g,facing:p}=Zn[b.place],x=Ue(c,g);if(b.id==="pause")return x<5;const v=[g[0]+4*Math.sin(p),g[1]+4*Math.cos(p)];return x<9&&Math.cos(Dt(c,v)-l)>.91&&Math.cos(l-p)>.58}),m=(f==null?void 0:f.id)||"";a=m&&r===m?a+u:0,r=m,a>=(m==="pause"?2:1.1)&&t(m)}return{update:o,unlock:t,get ids(){return[...e]},get count(){return e.size+" / "+ts.length},list:()=>ts.map(c=>({...c,done:e.has(c.id)}))}}const wi=["UCA-A253BAF3","UCA-764BF050","UCA-6EB191C3"],wf="https://uca.edu/magazine/then-now/",Af="https://uca.edu/department-directory/",Mn="https://uca.edu/physicalplant/campus/campus-maps/",gn={[wi[0]]:{name:"Old Main",area:"Academic history",note:"Built in 1919, Old Main was once the administration building. Today it also houses Ida Waldran Auditorium.",look:"Look west across the walk for the tall columns and the steps beneath them.",url:wf},[wi[1]]:{name:"Torreyson Library",area:"Study & research",note:"Find a study space, explore the collections or ask a librarian for help with your first research paper.",look:"The south entrance faces the lawn. Follow the short approach to the recessed doors.",url:"https://uca.edu/ubulletin/colleges-departments/torreyson-library/"},[wi[2]]:{name:"MCST",area:"Science & engineering",note:"Mathematics and computer science share this building. On your class schedule, look for the building code MCS.",look:"Approach from the north. Look for the covered entrance between the two planting beds.",url:"https://uca.edu/cose/mcst/"},"UCA-ABCA284A":{name:"Ronnie Williams Student Center",area:"Student life",note:"A gathering spot between classes, with places to eat, meet friends and join campus activities.",look:"Follow the curve of the glass facade across the plaza.",url:"https://uca.edu/studentcenter/"},"UCA-96E8526C":{name:"Schichtl Studio Arts",area:"Studio arts",note:"This is a studio arts building. Check your class location before heading to a studio session.",look:"Look for the south porch and the short paved approach.",url:"https://uca.edu/physicalplant/campus/campus-maps/"},"UCA-D52165EB":{name:"Student Health Center",area:"Campus services",note:"Students can check available services, appointment information and current hours on the center’s website.",look:"Follow the walk to the north side of the building.",url:"https://uca.edu/studenthealth/"},"UCA-27769218":{name:"Harrin Hall",area:"Admissions",note:"Visiting campus for the first time? The Office of Admissions is in Harrin Hall, Suite 100.",look:"Approach the north entrance from the walk.",url:"https://admissions.uca.edu/portal/tour/harrin-directions"},"UCA-3561D0BE":{name:"Wingo Hall",area:"University offices",note:"Check the department directory to find the office you need before you arrive.",look:"This route ends by the courtyard.",url:Af},"UCA-25B790B9":{name:"Conway Corporation Center for Sciences",area:"Science & engineering",note:"Students from many majors come here for laboratory classes and science courses.",look:"Look toward the south side of the building.",url:"https://uca.edu/magazine/conway-corporation-center-for-the-sciences-opening-new-doors/"},"UCA-644EDCBD":{name:"McAlister Hall",area:"Campus history",note:"The historic Mirror Room is a landmark inside McAlister Hall. Read about its restoration in UCA Magazine.",look:"Follow the path to the north side of the hall.",url:"https://uca.edu/magazine/renovations-to-historic-mirror-room-complete/"},"UCA-1C5E2213":{name:"Baridon Hall",area:"North entrance",note:"Find the white doorway in the middle of the north facade. The gable above it breaks the long roofline.",look:"White doorway below the gable",url:Mn},"UCA-70D49E3A":{name:"Carmichael Hall",area:"North lobby",note:"Look between the two long brick wings. A low white canopy marks the lobby on the north side.",look:"White canopy between the wings",url:Mn},"UCA-1CF63585":{name:"College of Business",area:"East entrance",note:"Look between the columns for a set of dark-framed double doors on the curve of the glass wall.",look:"Curved glass behind the columns",url:Mn},"UCA-37EB1A6E":{name:"Conway Hall",area:"North portico",note:"Look past the four columns toward the double doors. The steps are centered between the two wings.",look:"Steps under four columns",url:Mn},"UCA-5719F8C2":{name:"Estes Stadium",area:"West entrance",note:"Face the glazed bay below the tower. The press box rises over the west side of the stands.",look:"Glazed bay below the tower",url:Mn},"UCA-4058A04B":{name:"Farris Honors Hall",area:"South entrance",note:"Look for the low glazed porch with a gable above it, between the two wings.",look:"Porch below the central gable",url:Mn},"UCA-7704FEEC":{name:"Integrated Health Sciences Building",area:"South porch",note:"The low porch projects from the taller central pavilion. Look for three doors under its flat roof.",look:"Three doors under a flat roof",url:Mn},"UCA-CD84CE5E":{name:"Irby Hall",area:"East courtyard",note:"Look for three arches in the courtyard. The door is set back inside the northern arch.",look:"North arch in the courtyard",url:Mn},"UCA-687D4C0E":{name:"Mashburn Hall",area:"Northeast entrance",note:"Follow the curve of the building to its low glass wing on the northeast corner.",look:"Low glass wing on the corner",url:Mn},"UCA-0AA19B29":{name:"McCastlain Hall",area:"North entrance",note:"The north entrance is under a gable. The columned portico is on the opposite side of the building.",look:"Gabled doorway on the north side",url:Mn},"UCA-F169D2CF":{name:"Reynolds Performance Hall",area:"North pavilion",note:"Look for the three tall arches in the light stone pavilion in front of the brick lobby.",look:"Three pale arches",url:Mn},"UCA-CB0295F6":{name:"Snow Fine Arts Center",area:"South entrance",note:"The double doors are recessed between two rows of windows on the south wing.",look:"Recessed double doors",url:Mn},"UCA-0542B1CC":{name:"State Hall",area:"South entrance",note:"Look for the small canopy at the south end of the brick wing, below a single column of windows.",look:"Small canopy below the windows",url:Mn},"UCA-136AE21C":{name:"Windgate Center for Fine and Performing Arts",area:"South lobby",note:"Face the angled glass wall. The canopy projects above the lobby entrance.",look:"Canopy on the angled glass wall",url:Mn}};function qd(s){const e=new URL(location.href);e.search="",e.hash="";const t=i=>+i.toFixed(5),n={...s,p:s.p.map(t),yaw:t(s.yaw),pitch:t(s.pitch),hour:t(s.hour)};return e.searchParams.set("lang","en"),e.searchParams.set("scene",JSON.stringify(n)),e.href}function Tf(s,e){if(!(!s||s.length>600))try{const t=JSON.parse(s);return!Array.isArray(t.p)||t.p.length!==2||![...t.p,t.yaw,t.pitch,t.hour,t.season,t.weather].every(Number.isFinite)||!e.houses.some(n=>n.id===t.house)||!e.free(t.p)||Math.abs(t.yaw)>1e5||![t.weather,t.season].every(n=>Number.isInteger(n)&&n>=0&&n<=3)?void 0:{...t,pitch:at(t.pitch,-1.28,1.22),hour:at(t.hour,0,23.98),riding:t.riding===!0,third:t.third===!0}}catch{return}}const oc="virtua.saved.scene";function Ef(s,e,t){const n=V("panel"),i=V("inner"),a=document.createElement("button");a.id="campusGuide",V("navigate").after(a);const r=document.createElement("button");r.id="useHere",r.hidden=!0,V("place").before(r);const o=document.createElement("button");o.hidden=a.hidden=Mt,o.id="dayOne",o.textContent="First day at UCA  →",V("intro").append(o);let c=-1,l=!1,h,d,u,f;const m=Sf(t.toast),b=T=>s.houses.find(P=>P.id===T),g=(T,P="go")=>'<button class="visitRow" data-'+P+'="'+T+'"><span>'+gn[T].name+'</span><span aria-hidden="true">→</span></button>';function p(T,P,N,B){var L;n.open||t.open(),n.classList.add("visitor"),n.classList.toggle("talking",!!u),i.innerHTML='<div class="visitLine">'+T+'</div><h2 id="heading"></h2><p class="visitCopy"></p>'+B,V("heading").textContent=P,V("inner").querySelector(".visitCopy").textContent=N,n.scrollTop=0,(L=i.querySelector("button"))==null||L.focus({preventScroll:!0})}n.addEventListener("close",()=>{n.classList.remove("visitor","talking"),u&&(u.lookAt=1.2,u=void 0)});function x(){A();let T=!1;try{T=!!localStorage.getItem(oc)}catch{}p("Visitor guide","Find your bearings","Walk with a guide, pick a landmark or keep this view for later.",'<button id="beginDay" class="visitHero">First day at UCA <span>3 stops &nbsp; →</span></button><button class="visitRow" id="finds">Campus discoveries <span>'+m.count+' →</span></button><nav class="guideActions"><button id="saveLook">Save view</button><button id="shareLook">Share view</button>'+(T?'<button id="restoreLook">Resume</button>':"")+'</nav><button class="visitRow" id="markers">Path arrows <span>'+(t.markers()?"On":"Off")+'</span></button><div class="visitLine section">Explore landmarks</div>'+Object.keys(gn).sort((P,N)=>gn[P].name.localeCompare(gn[N].name)).map(P=>g(P,"info")).join("")),V("finds").onclick=v,V("beginDay").onclick=()=>_(0),V("markers").onclick=()=>{t.toggleMarkers(),V("markers").querySelector("span").textContent=t.markers()?"On":"Off"},V("saveLook").onclick=()=>{try{localStorage.setItem(oc,JSON.stringify(t.state())),x(),V("saveLook").textContent="Saved ✓"}catch{V("saveLook").textContent="Storage unavailable"}},T&&(V("restoreLook").onclick=()=>{const P=new URL(location.href);P.search="",P.hash="",P.searchParams.set("lang","en"),P.searchParams.set("resume","1"),location.assign(P.href)}),V("shareLook").onclick=async()=>{const P=qd(t.state());p("Visitor guide","Share this view",location.protocol==="file:"?"This local link opens on this computer. For another device, send the offline file and append the query below to its address.":"This link keeps your position, direction, destination and weather.",'<textarea id="viewLink" readonly aria-label="View link"></textarea><button class="purple" id="copyLink">Copy link</button>');const N=V("viewLink");N.value=P,V("copyLink").onclick=async()=>{try{await navigator.clipboard.writeText(P),V("copyLink").textContent="Copied"}catch{N.focus(),N.select(),V("copyLink").textContent="Select and copy"}}}}function v(){p("Visitor guide &nbsp; / &nbsp; "+m.count,"Campus discoveries","Six things to notice as you explore. Your progress stays in this browser.",'<button class="visitRow" id="backToGuide">← Visitor guide</button>'+m.list().map(T=>'<div class="moment '+(T.done?"seen":"")+'"><strong>'+(T.done?"✓ ":"")+T.title+"</strong><p>"+T.tip+"</p>"+(T.place?'<button data-go="'+T.place+'">Show route →</button>':"")+"</div>").join("")),V("backToGuide").onclick=x}function _(T){const P=wi[T],N=gn[P];p("First day at UCA &nbsp; / &nbsp; "+(T+1)+" of 3",N.name,N.note,'<ol class="visitStops">'+wi.map((L,z)=>'<li class="'+(z===T?"now":z<T?"past":"")+'">'+gn[L].name+"</li>").join("")+'</ol><p class="lookFor">'+N.look+'</p><button class="purple" id="walkStop">Walk with me →</button> <button id="manualStop">Show route</button>');const B=L=>{n.close(),c=T,t.go(P,L)};V("walkStop").onclick=()=>B(!0),V("manualStop").onclick=()=>B(!1)}function M(T,P=!1){const N=gn[T];if(!N)return x();const B=P&&wi[c]===T,L=B&&c<2;p(B?"First day at UCA &nbsp; / &nbsp; "+(c+1)+" of 3":N.area,N.name,N.note,'<p class="lookFor">'+N.look+'</p><a class="official" target="_blank" rel="noopener" href="'+N.url+'">Visit UCA’s website ↗</a><small class="visitNote">The route ends at a modeled outdoor approach. Check UCA’s map for access.</small>'+(P?'<button class="purple" id="continueTrip">'+(L?"Next · "+gn[wi[c+1]].name:B?"Finish tour":"Back to campus")+"</button>":'<button class="purple" data-go="'+T+'">Guide me here</button>')),P&&(V("continueTrip").onclick=()=>{L?_(c+1):(B&&t.toast("Tour complete · Welcome to UCA!"),c=-1,n.close())})}function y(T){u=T,T.lookAt=3;const P=T.role,N=T.voice==="m"?"Hey! Where are you headed?":"Hi! Need directions?",B=[...wi,"UCA-ABCA284A","UCA-27769218","UCA-1CF63585"],L=Object.keys(gn).filter(z=>!B.includes(z)).sort((z,q)=>gn[z].name.localeCompare(gn[q].name));p(P,N,"Pick a place to ask about.",B.map(z=>g(z,"ask")).join("")+"<details><summary>More entrances</summary>"+L.map(z=>g(z,"ask")).join("")+'</details><button class="visitRow" id="localTip">Any tips for a first visit?</button><button id="bye">Thanks, I’m all set.</button>'),V("localTip").onclick=()=>{V("localTip").textContent=P==="Faculty"?"Look for MCS on your schedule. That’s the MCST building.":P==="Campus staff"?"For an admissions visit, head to Harrin Hall.":"The Student Center is a good spot to meet friends."},V("bye").onclick=()=>{n.close(),t.speech(T,2),t.toast(T.voice==="m"?"Have a good one!":"See you around!")},t.speech(T,0)}i.addEventListener("click",T=>{var H;const P=T.target.closest("button");if(!P||!n.classList.contains("visitor"))return;const{info:N,go:B,ask:L}=P.dataset;if(N){M(N);return}const z=B||L;if(!z||!gn[z])return;const q=u;n.close(),c=-1,t.go(z,!1),L&&q&&(m.unlock("local",!1),q.point=Dt(q.p,((H=Zn[z])==null?void 0:H.point)||b(z).origin),q.pointTime=2.3,t.speech(q,1),t.toast(q.voice==="m"?"Sure. I’ve marked the way on your map.":"Of course. Follow the markers on the path."))});function A(){l&&(l=!1,t.setRest())}function C(){if(!Mt){if(l){A();return}if(f){M(f,!0);return}if(h){y(h);return}if(d){l=!0,t.setRest(d),m.unlock("rest");return}x()}}function w(){a.hidden=o.hidden=Mt,r.hidden=!0,Mt&&(c=-1)}function S(T,P,N,B,L){if(a.hidden!==Mt&&(a.hidden=o.hidden=Mt),f=void 0,Mt||N||!B){h=d=void 0,r.hidden=!0;return}L&&gn[L]&&Ue(T,Zn[L].point)<2.2&&(f=L);let z=1/0,q;for(const ne of e.nearby){const me=Ue(ne.p,T),ke=Math.cos(Dt(T,ne.p)-P),Ve=ne===h;if(me>(Ve?3.45:3.2)||ke<(Ve?.02:.18)||!s.sight(T,ne.p))continue;const Xe=me-.82*ke-(Ve?.44:0);Xe<z&&(z=Xe,q=ne)}h=q,d=void 0;const H=Yr.find(([ne,me])=>{const ke=Ue([ne,me],T);if(ke>=2.25)return!1;const Ve=Math.max(0,1-.72/(ke||1));return s.sight(T,[T[0]+(ne-T[0])*Ve,T[1]+(me-T[1])*Ve])});H?d={p:[H[0],H[1]],yaw:-H[2],grass:!1}:s.surface(T)==="grass"&&e.nearby.every(ne=>Ue(T,ne.p)>1.15)&&(d={p:[...T],yaw:P,grass:!0});const X=l?"Stand up":f?"About this entrance":h?"Ask "+(h.role==="Student"?"a student":h.role==="Faculty"?"a professor":"campus staff"):d?d.grass?"Sit on the lawn":"Sit on bench":"";r.hidden=!X,X&&r.dataset.action!==X&&(r.dataset.action=X,r.innerHTML="<kbd>E</kbd>"+X)}return a.innerHTML=xt("info")+"Visitor guide",a.onclick=()=>{A(),x()},o.onclick=()=>_(0),r.onclick=C,{use:C,home:x,detail:M,tour:_,finds:v,journal:m,update:S,stand:A,languageChanged:w,get resting(){return l},cancel(){c=-1},arrive(T){!Mt&&wi[c]===T&&M(T,!0)}}}const uo={low:{shadow:1536,density:1.05,pixels:145e4,near:39,street:108,parallel:2},medium:{shadow:2048,density:1.25,pixels:21e5,near:52,street:130,parallel:3},high:{shadow:3072,density:1.65,pixels:275e4,near:67,street:153,parallel:4},ultra:{shadow:4096,density:2,pixels:45e5,near:88,street:177,parallel:5}};function Cf(s){const e=new URLSearchParams(location.search).get("quality"),t=matchMedia("(pointer:coarse)").matches?"low":navigator.hardwareConcurrency<=4?"medium":"high",n=e&&Object.hasOwn(uo,e)?e:"auto",i=s.capabilities,r=!s.extensions.has("EXT_color_buffer_float")||i.maxTextures<16||i.maxTextureSize<3072?"low":n==="auto"?t:n;return{...uo[r],shadow:Math.min(uo[r].shadow,i.maxTextureSize),level:r,choice:n}}function Rf(s,e,t){const n=document.createElement("label");n.className="graphics",n.innerHTML='Graphics <select aria-label="Graphics quality, reloads this view"><option value="auto">Auto ('+e.level+')</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="ultra">Ultra</option><option value="pictures">Photo tour</option></select><small>Changing quality reloads your view.</small>';const i=n.querySelector("select");i.value=e.choice,e.choice!=="auto"&&(i.options[0].textContent="Auto"),i.onkeydown=a=>a.stopPropagation(),i.onchange=()=>{const a=new URL(t());a.searchParams.set("quality",i.value),location.replace(a.href)},s.append(n)}const ns=()=>new Promise(s=>{if(document.hidden){s();return}requestAnimationFrame(()=>setTimeout(s,0))});class If{constructor(){k(this,"root",V("loader"));k(this,"rail",V("loadRail"));k(this,"meter",V("progress"));k(this,"status",V("loadStatus"));k(this,"amount",V("loadAmount"));k(this,"figure",V("loadFigure"));k(this,"retry",V("gateRetry"));k(this,"progress",0);k(this,"bytes",0);k(this,"lastChange",performance.now());k(this,"timer",0);k(this,"shown",!1);k(this,"observer");k(this,"files",new Map);k(this,"working",!0);k(this,"ground",0);k(this,"people",0);k(this,"data",0);k(this,"photos",0);k(this,"dataset",()=>this.report(4+4*++this.data,oe("Reading terrain and paths","读取地形与步道")));k(this,"photo",e=>this.report(20+13*++this.photos/e,oe("Assembling the aerial view","拼合校园航拍图")));k(this,"near",{done:-1,total:-1});if(clearTimeout(window.arrivalTimer),this.retry.hidden=!0,!window.embedded&&typeof PerformanceObserver<"u"){this.observer=new PerformanceObserver(e=>{for(const t of e.getEntries()){if(!t.name.includes("/campus/")||!t.decodedBodySize)continue;const n=this.files.get(t.name)||0;t.decodedBodySize<=n||(this.files.set(t.name,t.decodedBodySize),this.bytes+=t.decodedBodySize-n,this.lastChange=performance.now())}this.detail()});try{this.observer.observe({type:"resource",buffered:!0})}catch{this.observer.disconnect()}}this.timer=window.setInterval(()=>this.detail(),900),this.report(4,oe("Reading campus maps","读取校园地图"))}detail(){if(!this.working)return;const e=performance.now()-this.lastChange>9500;this.retry.hidden=!e;const t=this.bytes?(this.bytes/1e6).toFixed(1)+" MB":"",n=e?this.progress>=82?oe("Finishing graphics setup","仍在准备图形渲染"):oe("Still waiting for campus data","仍在等候校园资源"):t?oe(t+" of campus data loaded","已载入 "+t+" 校园数据"):window.embedded?oe("Opening offline resources","正在读取离线资源"):oe("Getting the campus ready","正在准备校园资源");this.amount.textContent!==n&&(this.amount.textContent=n)}report(e,t){if(!this.working)return;const n=Math.max(this.progress,Math.round(e));(this.status.textContent!==t||this.progress!==n)&&(this.lastChange=performance.now()),this.status.textContent!==t&&(this.status.textContent=t),this.progress!==n&&(this.meter.value=n,this.figure.textContent=n+"%",this.progress=n),this.detail()}part(e,t=!1){t?this.people=e:this.ground=e,this.report(36+22*this.ground+12*this.people,this.ground<1?oe("Building paths and planting trees","铺设步道，布置树木"):this.people<1?oe("Preparing people and bikes","准备人物与自行车"):oe("Setting up the scene","布置校园场景"))}buildings(e,t){if(this.near.done===e&&this.near.total===t)return;this.near={done:e,total:t};const n=t?"  "+e+" / "+t:"";this.report(70+11*(t?e/t:1),oe("Nearby buildings","加载附近建筑")+n)}detach(){var e;this.working=!1,clearInterval(this.timer),(e=this.observer)==null||e.disconnect(),this.files.clear()}reveal(e){this.shown||this.root.dataset.error||(this.shown=!0,e&&(this.rail.classList.add("compact"),V("intro").insertBefore(this.rail,V("intro").querySelector(".launch"))),V("hud").inert=!1,this.root.classList.add("done"),window.setTimeout(()=>{this.root.classList.contains("done")&&this.root.remove()},340))}flight(){this.working&&V("flying").append(this.rail)}finish(e=!1){this.working&&(this.report(100,oe("Ready","已就绪")),this.detach(),e?window.setTimeout(()=>this.rail.remove(),230):this.reveal(!1))}fail(e){this.detach(),this.root.isConnected||document.body.append(this.root),this.rail.isConnected||this.root.append(this.rail),V("hud").inert=!0,window.arrivalError(/webgl|context lost/i.test(String(e)))}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="181",Pf=0,Zl=1,Uf=2,Yd=1,Kd=2,Si=3,Ii=0,_n=1,Gt=2,sn=0,Ia=1,Ql=2,$l=3,eh=4,Jd=5,Yn=100,Lf=101,Df=102,Nf=103,kf=104,xs=200,Ff=201,Of=202,Bf=203,cc=204,lc=205,hc=206,zf=207,dc=208,Hf=209,Vf=210,Gf=211,jf=212,Wf=213,Xf=214,uc=0,fc=1,pc=2,Da=3,mc=4,gc=5,bc=6,xc=7,fl=0,qf=1,Yf=2,Ci=0,Kf=1,Jf=2,Zf=3,Qf=4,$f=5,ep=6,vs=7,th="attached",tp="detached",Zd=300,Na=301,ka=302,vc=303,_c=304,Kr=306,In=1e3,ci=1001,Or=1002,cn=1003,Qd=1004,_s=1005,vn=1006,Ir=1007,li=1008,Pn=1009,$d=1010,eu=1011,Cs=1012,pl=1013,sa=1014,Qn=1015,ti=1016,ml=1017,gl=1018,Fa=1020,tu=35902,nu=35899,iu=1021,au=1022,Cn=1023,Rs=1026,Oa=1027,bl=1028,xl=1029,vl=1030,_l=1031,yl=1033,Pr=33776,Ur=33777,Lr=33778,Dr=33779,yc=35840,Mc=35841,Sc=35842,wc=35843,Ac=36196,Tc=37492,Ec=37496,Cc=37808,Rc=37809,Ic=37810,Pc=37811,Uc=37812,Lc=37813,Dc=37814,Nc=37815,kc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,Vc=36492,Gc=36494,jc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286,np=2200,ip=2201,ap=2202,Is=2300,Ps=2301,fo=2302,Ca=2400,Ra=2401,Br=2402,Ml=2500,sp=2501,rp=0,su=1,Kc=2,op=3200,cp=3201,Jr=0,lp=1,Hi="",zt="srgb",yn="srgb-linear",zr="linear",Ut="srgb",la=7680,nh=519,hp=512,dp=513,up=514,ru=515,fp=516,pp=517,mp=518,gp=519,Jc=35044,ih="300 es",$n=2e3,Hr=2001;function ou(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bp(){const s=Us("canvas");return s.style.display="block",s}const ah={};function Vr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Je(...s){const e="THREE."+s.shift();console.warn(e,...s)}function mt(...s){const e="THREE."+s.shift();console.error(e,...s)}function Ls(...s){const e=s.join(" ");e in ah||(ah[e]=!0,Je(...s))}function xp(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}class oa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sh=1234567;const Ss=Math.PI/180,Ba=180/Math.PI;function Hn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function pt(s,e,t){return Math.max(e,Math.min(t,s))}function Sl(s,e){return(s%e+e)%e}function vp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _p(s,e,t){return s!==e?(t-s)/(e-s):0}function ws(s,e,t){return(1-t)*s+t*e}function yp(s,e,t,n){return ws(s,e,1-Math.exp(-t*n))}function Mp(s,e=1){return e-Math.abs(Sl(s,e*2)-e)}function Sp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function wp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ap(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tp(s,e){return s+Math.random()*(e-s)}function Ep(s){return s*(.5-Math.random())}function Cp(s){s!==void 0&&(sh=s);let e=sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(s){return s*Ss}function Ip(s){return s*Ba}function Pp(s){return(s&s-1)===0&&s!==0}function Up(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dp(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const za={DEG2RAD:Ss,RAD2DEG:Ba,generateUUID:Hn,clamp:pt,euclideanModulo:Sl,mapLinear:vp,inverseLerp:_p,lerp:ws,damp:yp,pingpong:Mp,smoothstep:Sp,smootherstep:wp,randInt:Ap,randFloat:Tp,randFloatSpread:Ep,seededRandom:Cp,degToRad:Rp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Up,floorPowerOfTwo:Lp,setQuaternionFromProperEuler:Dp,normalize:Pt,denormalize:Kn};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=a[r+0],f=a[r+1],m=a[r+2],b=a[r+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o>=1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(d!==b||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*b;g<0&&(u=-u,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,o=Math.sin(o*x)/v,c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return e[t]=o*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-o*f,e[t+2]=l*m+h*f+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(a/2),u=c(n/2),f=c(i/2),m=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+i*l-a*c,this._y=i*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),h=2*(o*t-a*i),d=2*(a*n-r*t);return this.x=t+c*l+r*d-o*h,this.y=n+c*h+o*l-a*d,this.z=i+c*d+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new D,rh=new Nt;class lt{constructor(e,t,n,i,a,r,o,c,l){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l)}set(e,t,n,i,a,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],b=i[0],g=i[3],p=i[6],x=i[1],v=i[4],_=i[7],M=i[2],y=i[5],A=i[8];return a[0]=r*b+o*x+c*M,a[3]=r*g+o*v+c*y,a[6]=r*p+o*_+c*A,a[1]=l*b+h*x+d*M,a[4]=l*g+h*v+d*y,a[7]=l*p+h*_+d*A,a[2]=u*b+f*x+m*M,a[5]=u*g+f*v+m*y,a[8]=u*p+f*_+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+i*a*l-i*r*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/m;return e[0]=d*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*r)*b,e[3]=u*b,e[4]=(h*t-i*c)*b,e[5]=(i*a-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(r*t-n*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mo.makeScale(e,t)),this}rotate(e){return this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new lt,oh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){const s={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ut&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ut&&(i.r=Pa(i.r),i.g=Pa(i.g),i.b=Pa(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Ls("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Ls("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yn]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:oh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:oh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}const vt=Np();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ha;class kp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ha===void 0&&(ha=Us("canvas")),ha.width=e.width,ha.height=e.height;const i=ha.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ha}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Ri(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fp=0;class wl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(go(i[r].image)):a.push(go(i[r]))}else a=go(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function go(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Op=0;const bo=new D;class jt extends oa{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=ci,i=ci,a=vn,r=li,o=Cn,c=Pn,l=jt.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Hn(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Zd;jt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,i=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(f+1)/2,M=(p+1)/2,y=(h+u)/4,A=(d+b)/4,C=(m+g)/4;return v>_&&v>M?v<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(v),i=y/n,a=A/n):_>M?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=y/i,a=C/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=A/a,i=C/a),this.set(n,i,a,t),this}let x=Math.sqrt((g-m)*(g-m)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-b)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bp extends oa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new jt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new wl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cu extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zp extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,jn):jn.fromBufferAttribute(a,r),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Qs.subVectors(this.max,is),da.subVectors(e.a,is),ua.subVectors(e.b,is),fa.subVectors(e.c,is),Li.subVectors(ua,da),Di.subVectors(fa,ua),Ki.subVectors(da,fa);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Ki.z,Ki.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Ki.z,0,-Ki.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Ki.y,Ki.x,0];return!xo(t,da,ua,fa,Qs)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,da,ua,fa,Qs))?!1:($s.crossVectors(Li,Di),t=[$s.x,$s.y,$s.z],xo(t,da,ua,fa,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,Zs=new Dn,da=new D,ua=new D,fa=new D,Li=new D,Di=new D,Ki=new D,is=new D,Qs=new D,$s=new D,Ji=new D;function xo(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ji.fromArray(s,a);const o=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Hp=new Dn,as=new D,vo=new D;class Gn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(as,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(vo)),this.expandByPoint(as.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const bi=new D,_o=new D,er=new D,Ni=new D,yo=new D,tr=new D,Mo=new D;class Os{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_o.copy(e).add(t).multiplyScalar(.5),er.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(_o);const a=e.distanceTo(t)*.5,r=-this.direction.dot(er),o=Ni.dot(this.direction),c=-Ni.dot(er),l=Ni.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*c-o,u=r*o-c,m=a*h,d>=0)if(u>=-m)if(u<=m){const b=1/h;d*=b,u*=b,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(_o).addScaledVector(er,u),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),i=bi.dot(bi)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,a){yo.subVectors(t,e),tr.subVectors(n,e),Mo.crossVectors(yo,tr);let r=this.direction.dot(Mo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ni.subVectors(this.origin,e);const c=o*this.direction.dot(tr.crossVectors(Ni,tr));if(c<0)return null;const l=o*this.direction.dot(yo.cross(Ni));if(l<0||c+l>r)return null;const h=-o*Ni.dot(Mo);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,n,i,a,r,o,c,l,h,d,u,f,m,b,g){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l,h,d,u,f,m,b,g)}set(e,t,n,i,a,r,o,c,l,h,d,u,f,m,b,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/pa.setFromMatrixColumn(e,0).length(),a=1/pa.setFromMatrixColumn(e,1).length(),r=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*h,f=r*d,m=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=m+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u+b*o,t[4]=m*o-f,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-m,t[6]=b+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u-b*o,t[4]=-r*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*h,t[9]=b-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*h,f=r*d,m=o*h,b=o*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=m*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-b*d}else if(e.order==="XZY"){const u=r*c,f=r*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=r*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Gp)}lookAt(e,t,n){const i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ki.crossVectors(n,wn),ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ki.crossVectors(n,wn)),ki.normalize(),nr.crossVectors(wn,ki),i[0]=ki.x,i[4]=nr.x,i[8]=wn.x,i[1]=ki.y,i[5]=nr.y,i[9]=wn.y,i[2]=ki.z,i[6]=nr.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],v=n[7],_=n[11],M=n[15],y=i[0],A=i[4],C=i[8],w=i[12],S=i[1],T=i[5],P=i[9],N=i[13],B=i[2],L=i[6],z=i[10],q=i[14],H=i[3],X=i[7],ne=i[11],me=i[15];return a[0]=r*y+o*S+c*B+l*H,a[4]=r*A+o*T+c*L+l*X,a[8]=r*C+o*P+c*z+l*ne,a[12]=r*w+o*N+c*q+l*me,a[1]=h*y+d*S+u*B+f*H,a[5]=h*A+d*T+u*L+f*X,a[9]=h*C+d*P+u*z+f*ne,a[13]=h*w+d*N+u*q+f*me,a[2]=m*y+b*S+g*B+p*H,a[6]=m*A+b*T+g*L+p*X,a[10]=m*C+b*P+g*z+p*ne,a[14]=m*w+b*N+g*q+p*me,a[3]=x*y+v*S+_*B+M*H,a[7]=x*A+v*T+_*L+M*X,a[11]=x*C+v*P+_*z+M*ne,a[15]=x*w+v*N+_*q+M*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+a*c*d-i*l*d-a*o*u+n*l*u+i*o*f-n*c*f)+b*(+t*c*f-t*l*u+a*r*u-i*r*f+i*l*h-a*c*h)+g*(+t*l*d-t*o*f-a*r*d+n*r*f+a*o*h-n*l*h)+p*(-i*o*h-t*c*d+t*o*u+i*r*d-n*r*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=d*g*l-b*u*l+b*c*f-o*g*f-d*c*p+o*u*p,v=m*u*l-h*g*l-m*c*f+r*g*f+h*c*p-r*u*p,_=h*b*l-m*d*l+m*o*f-r*b*f-h*o*p+r*d*p,M=m*d*c-h*b*c-m*o*u+r*b*u+h*o*g-r*d*g,y=t*x+n*v+i*_+a*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/y;return e[0]=x*A,e[1]=(b*u*a-d*g*a-b*i*f+n*g*f+d*i*p-n*u*p)*A,e[2]=(o*g*a-b*c*a+b*i*l-n*g*l-o*i*p+n*c*p)*A,e[3]=(d*c*a-o*u*a-d*i*l+n*u*l+o*i*f-n*c*f)*A,e[4]=v*A,e[5]=(h*g*a-m*u*a+m*i*f-t*g*f-h*i*p+t*u*p)*A,e[6]=(m*c*a-r*g*a-m*i*l+t*g*l+r*i*p-t*c*p)*A,e[7]=(r*u*a-h*c*a+h*i*l-t*u*l-r*i*f+t*c*f)*A,e[8]=_*A,e[9]=(m*d*a-h*b*a-m*n*f+t*b*f+h*n*p-t*d*p)*A,e[10]=(r*b*a-m*o*a+m*n*l-t*b*l-r*n*p+t*o*p)*A,e[11]=(h*o*a-r*d*a-h*n*l+t*d*l+r*n*f-t*o*f)*A,e[12]=M*A,e[13]=(h*b*i-m*d*i+m*n*u-t*b*u-h*n*g+t*d*g)*A,e[14]=(m*o*i-r*b*i-m*n*c+t*b*c+r*n*g-t*o*g)*A,e[15]=(r*d*i-h*o*i+h*n*c-t*d*c-r*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,m=a*d,b=r*h,g=r*d,p=o*d,x=c*l,v=c*h,_=c*d,M=n.x,y=n.y,A=n.z;return i[0]=(1-(b+p))*M,i[1]=(f+_)*M,i[2]=(m-v)*M,i[3]=0,i[4]=(f-_)*y,i[5]=(1-(u+p))*y,i[6]=(g+x)*y,i[7]=0,i[8]=(m+v)*A,i[9]=(g-x)*A,i[10]=(1-(u+b))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=pa.set(i[0],i[1],i[2]).length();const r=pa.set(i[4],i[5],i[6]).length(),o=pa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Wn.copy(this);const l=1/a,h=1/r,d=1/o;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=$n,c=!1){const l=this.elements,h=2*a/(t-e),d=2*a/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,b;if(c)m=a/(r-a),b=r*a/(r-a);else if(o===$n)m=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Hr)m=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=$n,c=!1){const l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,b;if(c)m=1/(r-a),b=r/(r-a);else if(o===$n)m=-2/(r-a),b=-(r+a)/(r-a);else if(o===Hr)m=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pa=new D,Wn=new $e,Vp=new D(0,0,0),Gp=new D(1,1,1),ki=new D,nr=new D,wn=new D,lh=new $e,hh=new Nt;class ni{constructor(e=0,t=0,n=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jp=0;const dh=new D,ma=new Nt,xi=new $e,ir=new D,ss=new D,Wp=new D,Xp=new Nt,uh=new D(1,0,0),fh=new D(0,1,0),ph=new D(0,0,1),mh={type:"added"},qp={type:"removed"},ga={type:"childadded",child:null},So={type:"childremoved",child:null};class St extends oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new D,t=new ni,n=new Nt,i=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new lt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ss,ir,this.up):xi.lookAt(ir,ss,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),ma.setFromRotationMatrix(xi),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),ga.child=e,this.dispatchEvent(ga),ga.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),So.child=e,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}St.DEFAULT_UP=new D(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new D,vi=new D,wo=new D,_i=new D,ba=new D,xa=new D,gh=new D,Ao=new D,To=new D,Eo=new D,Co=new At,Ro=new At,Io=new At;class Jn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Xn.subVectors(i,t),vi.subVectors(n,t),wo.subVectors(e,t);const r=Xn.dot(Xn),o=Xn.dot(vi),c=Xn.dot(wo),l=vi.dot(vi),h=vi.dot(wo),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(r*h-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,a,r,o,c){return this.getBarycoord(e,t,n,i,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,_i.x),c.addScaledVector(r,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(e,t,n,i,a,r){return Co.setScalar(0),Ro.setScalar(0),Io.setScalar(0),Co.fromBufferAttribute(e,t),Ro.fromBufferAttribute(e,n),Io.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Co,a.x),r.addScaledVector(Ro,a.y),r.addScaledVector(Io,a.z),r}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),vi.subVectors(e,t),Xn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;ba.subVectors(i,n),xa.subVectors(a,n),Ao.subVectors(e,n);const c=ba.dot(Ao),l=xa.dot(Ao);if(c<=0&&l<=0)return t.copy(n);To.subVectors(e,i);const h=ba.dot(To),d=xa.dot(To);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(ba,r);Eo.subVectors(e,a);const f=ba.dot(Eo),m=xa.dot(Eo);if(m>=0&&f<=m)return t.copy(a);const b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(xa,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return gh.subVectors(a,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(gh,o);const p=1/(g+b+u);return r=b*p,o=u*p,t.copy(n).addScaledVector(ba,r).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Po(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=Sl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Po(r,a,e+1/3),this.g=Po(r,a,e),this.b=Po(r,a,e-1/3)}return vt.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return vt.workingToColorSpace(dn.copy(this),e),Math.round(pt(dn.r*255,0,255))*65536+Math.round(pt(dn.g*255,0,255))*256+Math.round(pt(dn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(dn.copy(this),t);const n=dn.r,i=dn.g,a=dn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(i-a)/d+(i<a?6:0);break;case i:c=(a-n)/d+2;break;case a:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=zt){vt.workingToColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,i=dn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(ar);const n=ws(Fi.h,ar.h,t),i=ws(Fi.s,ar.s,t),a=ws(Fi.l,ar.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Oe;Oe.NAMES=lu;let Yp=0;class Vn extends oa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Ia,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=lc,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cc&&(n.blendSrc=this.blendSrc),this.blendDst!==lc&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==la&&(n.stencilFail=this.stencilFail),this.stencilZFail!==la&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==la&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new D,sr=new ve;let Kp=0;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),a=Pt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}}class hu extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class du extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Jp=0;const kn=new $e,Uo=new St,va=new D,An=new Dn,rs=new Dn,tn=new D;class Tt extends oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ou(e)?du:hu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new lt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];An.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(An.min,rs.min),An.expandByPoint(tn),tn.addVectors(An.max,rs.max),An.expandByPoint(tn)):(An.expandByPoint(rs.min),An.expandByPoint(rs.max))}An.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)tn.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(tn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)tn.fromBufferAttribute(o,l),c&&(va.fromBufferAttribute(e,l),tn.add(va)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new D,c[C]=new D;const l=new D,h=new D,d=new D,u=new ve,f=new ve,m=new ve,b=new D,g=new D;function p(C,w,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(a,C),f.fromBufferAttribute(a,w),m.fromBufferAttribute(a,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(T),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),o[C].add(b),o[w].add(b),o[S].add(b),c[C].add(g),c[w].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){const S=x[C],T=S.start,P=S.count;for(let N=T,B=T+P;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new D,_=new D,M=new D,y=new D;function A(C){M.fromBufferAttribute(i,C),y.copy(M);const w=o[C];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(y,w);const T=_.dot(c[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,T)}for(let C=0,w=x.length;C<w;++C){const S=x[C],T=S.start,P=S.count;for(let N=T,B=T+P;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new D,a=new D,r=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,b),r.fromBufferAttribute(t,g),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new Jt(u,h,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bh=new $e,Zi=new Os,rr=new Gn,xh=new D,or=new D,cr=new D,lr=new D,Lo=new D,hr=new D,vh=new D,dr=new D;class Ye extends St{constructor(e=new Tt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){hr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(Lo.fromBufferAttribute(d,e),r?hr.addScaledVector(Lo,h):hr.addScaledVector(Lo.sub(t),h))}t.add(hr)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(a),Zi.copy(e.ray).recast(e.near),!(rr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(rr,xh)===null||Zi.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(bh.copy(a).invert(),Zi.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,b=u.length;m<b;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,M=v;_<M;_+=3){const y=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);i=ur(this,p,e,n,l,h,d,y,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){const x=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);i=ur(this,r,e,n,l,h,d,x,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,b=u.length;m<b;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,M=v;_<M;_+=3){const y=_,A=_+1,C=_+2;i=ur(this,p,e,n,l,h,d,y,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){const x=g,v=g+1,_=g+2;i=ur(this,r,e,n,l,h,d,x,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Zp(s,e,t,n,i,a,r,o){let c;if(e.side===_n?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,e.side===Ii,o),c===null)return null;dr.copy(o),dr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(dr);return l<t.near||l>t.far?null:{distance:l,point:dr.clone(),object:s}}function ur(s,e,t,n,i,a,r,o,c,l){s.getVertexPosition(o,or),s.getVertexPosition(c,cr),s.getVertexPosition(l,lr);const h=Zp(s,e,t,n,or,cr,lr,vh);if(h){const d=new D;Jn.getBarycoord(vh,or,cr,lr,d),i&&(h.uv=Jn.getInterpolatedAttribute(i,o,c,l,d,new ve)),a&&(h.uv1=Jn.getInterpolatedAttribute(a,o,c,l,d,new ve)),r&&(h.normal=Jn.getInterpolatedAttribute(r,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};Jn.getNormal(or,cr,lr,u.normal),h.face=u,h.barycoord=d}return h}class ln extends Tt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function m(b,g,p,x,v,_,M,y,A,C,w){const S=_/A,T=M/C,P=_/2,N=M/2,B=y/2,L=A+1,z=C+1;let q=0,H=0;const X=new D;for(let ne=0;ne<z;ne++){const me=ne*T-N;for(let ke=0;ke<L;ke++){const Ve=ke*S-P;X[b]=Ve*x,X[g]=me*v,X[p]=B,l.push(X.x,X.y,X.z),X[b]=0,X[g]=0,X[p]=y>0?1:-1,h.push(X.x,X.y,X.z),d.push(ke/A),d.push(1-ne/C),q+=1}}for(let ne=0;ne<C;ne++)for(let me=0;me<A;me++){const ke=u+me+L*ne,Ve=u+me+L*(ne+1),Xe=u+(me+1)+L*(ne+1),tt=u+(me+1)+L*ne;c.push(ke,Ve,tt),c.push(Ve,Xe,tt),H+=6}o.addGroup(f,H,w),f+=H,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ha(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const n=Ha(s[t]);for(const i in n)e[i]=n[i]}return e}function Qp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const Ea={clone:Ha,merge:bn};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fu extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new D,_h=new ve,yh=new ve;class xn extends fu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,_h,yh),t.subVectors(yh,_h)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _a=-90,ya=1;class pu extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(_a,ya,e,t);i.layers=this.layers,this.add(i);const a=new xn(_a,ya,e,t);a.layers=this.layers,this.add(a);const r=new xn(_a,ya,e,t);r.layers=this.layers,this.add(r);const o=new xn(_a,ya,e,t);o.layers=this.layers,this.add(o);const c=new xn(_a,ya,e,t);c.layers=this.layers,this.add(c);const l=new xn(_a,ya,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class mu extends jt{constructor(e=[],t=Na,n,i,a,r,o,c,l,h){super(e,t,n,i,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gu extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ln(5,5,5),a=new rn({name:"CubemapFromEquirect",uniforms:Ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:sn});a.uniforms.tEquirect.value=t;const r=new Ye(i,a),o=t.minFilter;return t.minFilter===li&&(t.minFilter=vn),new pu(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class Lt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t0={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Zr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Zr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tl extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class n0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new D;class El{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),a=Pt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new El(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Mh=new D,Sh=new At,wh=new At,i0=new D,Ah=new $e,fr=new D,No=new Gn,Th=new $e,ko=new Os;class Cl extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fr),this.boundingBox.expandByPoint(fr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fr),this.boundingSphere.expandByPoint(fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1&&(Th.copy(i).invert(),ko.copy(e.ray).applyMatrix4(Th),!(this.boundingBox!==null&&ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Sh.fromBufferAttribute(i.attributes.skinIndex,e),wh.fromBufferAttribute(i.attributes.skinWeight,e),Mh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=wh.getComponent(a);if(r!==0){const o=Sh.getComponent(a);Ah.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(i0.copy(Mh).applyMatrix4(Ah),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class bu extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bs extends jt{constructor(e=null,t=1,n=1,i,a,r,o,c,l=cn,h=cn,d,u){super(null,r,o,c,l,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new $e,a0=new $e;class Rl{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:a0;Eh.multiplyMatrices(o,t[a]),Eh.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Rl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Bs(t,e,e,Cn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const a=e.bones[n];let r=t[a];r===void 0&&(Je("Skeleton: No bone found with UUID:",a),r=new bu),this.bones.push(r),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Ds extends Jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ma=new $e,Ch=new $e,pr=[],Rh=new Dn,s0=new $e,os=new Ye,cs=new Gn;class un extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,s0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ma),Rh.copy(e.boundingBox).applyMatrix4(Ma),this.boundingBox.union(Rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ma),cs.copy(e.boundingSphere).applyMatrix4(Ma),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ma),Ch.multiplyMatrices(n,Ma),os.matrixWorld=Ch,os.raycast(e,pr);for(let r=0,o=pr.length;r<o;r++){const c=pr[r];c.instanceId=a,c.object=this,t.push(c)}pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(i*this.count),i,this.count,bl,Qn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new D,r0=new D,o0=new lt;class na{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Fo.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||o0.getNormalMatrix(e),i=this.coplanarPoint(Fo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Gn,c0=new ve(.5,.5),mr=new D;class Il{constructor(e=new na,t=new na,n=new na,i=new na,a=new na,r=new na){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],f=a[7],m=a[8],b=a[9],g=a[10],p=a[11],x=a[12],v=a[13],_=a[14],M=a[15];if(i[0].setComponents(l-r,f-h,p-m,M-x).normalize(),i[1].setComponents(l+r,f+h,p+m,M+x).normalize(),i[2].setComponents(l+o,f+d,p+b,M+v).normalize(),i[3].setComponents(l-o,f-d,p-b,M-v).normalize(),n)i[4].setComponents(c,u,g,_).normalize(),i[5].setComponents(l-c,f-u,p-g,M-_).normalize();else if(i[4].setComponents(l-c,f-u,p-g,M-_).normalize(),t===$n)i[5].setComponents(l+c,f+u,p+g,M+_).normalize();else if(t===Hr)i[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);const t=c0.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(mr.x=i.normal.x>0?e.max.x:e.min.x,mr.y=i.normal.y>0?e.max.y:e.min.y,mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pl extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gr=new D,jr=new D,Ih=new $e,ls=new Os,gr=new Gn,Oo=new D,Ph=new D;class Ul extends St{constructor(e=new Tt,t=new Pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Gr.fromBufferAttribute(t,i-1),jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gr.distanceTo(jr);e.setAttribute("lineDistance",new nt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(i),gr.radius+=a,e.ray.intersectsSphere(gr)===!1)return;Ih.copy(i).invert(),ls.copy(e.ray).applyMatrix4(Ih);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let b=f,g=m-1;b<g;b+=l){const p=h.getX(b),x=h.getX(b+1),v=br(this,e,ls,c,p,x,b);v&&t.push(v)}if(this.isLineLoop){const b=h.getX(m-1),g=h.getX(f),p=br(this,e,ls,c,b,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let b=f,g=m-1;b<g;b+=l){const p=br(this,e,ls,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=br(this,e,ls,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function br(s,e,t,n,i,a,r){const o=s.geometry.attributes.position;if(Gr.fromBufferAttribute(o,i),jr.fromBufferAttribute(o,a),t.distanceSqToSegment(Gr,jr,Oo,Ph)>n)return;Oo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Oo);if(!(l<e.near||l>e.far))return{distance:l,point:Ph.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Uh=new D,Lh=new D;class Ll extends Ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Uh.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Uh.distanceTo(Lh);e.setAttribute("lineDistance",new nt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class l0 extends Ul{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xu extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dh=new $e,Zc=new Os,xr=new Gn,vr=new D;class h0 extends St{constructor(e=new Tt,t=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=a,e.ray.intersectsSphere(xr)===!1)return;Dh.copy(i).invert(),Zc.copy(e.ray).applyMatrix4(Dh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=u,b=f;m<b;m++){const g=l.getX(m);vr.fromBufferAttribute(d,g),Nh(vr,g,c,i,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,b=f;m<b;m++)vr.fromBufferAttribute(d,m),Nh(vr,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Nh(s,e,t,n,i,a,r){const o=Zc.distanceSqToPoint(s);if(o<t){const c=new D;Zc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class qa extends jt{constructor(e,t,n,i,a,r,o,c,l){super(e,t,n,i,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qr extends jt{constructor(e,t,n=sa,i,a,r,o=cn,c=cn,l,h=Rs,d=1){if(h!==Rs&&h!==Oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vu extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ln extends Tt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],u=[],f=[];let m=0;const b=[],g=n/2;let p=0;x(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function x(){const _=new D,M=new D;let y=0;const A=(t-e)/n;for(let C=0;C<=a;C++){const w=[],S=C/a,T=S*(t-e)+e;for(let P=0;P<=i;P++){const N=P/i,B=N*c+o,L=Math.sin(B),z=Math.cos(B);M.x=T*L,M.y=-S*n+g,M.z=T*z,d.push(M.x,M.y,M.z),_.set(L,A,z).normalize(),u.push(_.x,_.y,_.z),f.push(N,1-S),w.push(m++)}b.push(w)}for(let C=0;C<i;C++)for(let w=0;w<a;w++){const S=b[w][C],T=b[w+1][C],P=b[w+1][C+1],N=b[w][C+1];(e>0||w!==0)&&(h.push(S,T,N),y+=3),(t>0||w!==a-1)&&(h.push(T,P,N),y+=3)}l.addGroup(p,y,0),p+=y}function v(_){const M=m,y=new ve,A=new D;let C=0;const w=_===!0?e:t,S=_===!0?1:-1;for(let P=1;P<=i;P++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const T=m;for(let P=0;P<=i;P++){const B=P/i*c+o,L=Math.cos(B),z=Math.sin(B);A.x=w*z,A.y=g*S,A.z=w*L,d.push(A.x,A.y,A.z),u.push(0,S,0),y.x=L*.5+.5,y.y=z*.5*S+.5,f.push(y.x,y.y),m++}for(let P=0;P<i;P++){const N=M+P,B=T+P;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $r extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),l(n),h(),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(a.slice(),3)),this.setAttribute("uv",new nt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new D,_=new D,M=new D;for(let y=0;y<t.length;y+=3)f(t[y+0],v),f(t[y+1],_),f(t[y+2],M),c(v,_,M,x)}function c(x,v,_,M){const y=M+1,A=[];for(let C=0;C<=y;C++){A[C]=[];const w=x.clone().lerp(_,C/y),S=v.clone().lerp(_,C/y),T=y-C;for(let P=0;P<=T;P++)P===0&&C===y?A[C][P]=w:A[C][P]=w.clone().lerp(S,P/T)}for(let C=0;C<y;C++)for(let w=0;w<2*(y-C)-1;w++){const S=Math.floor(w/2);w%2===0?(u(A[C][S+1]),u(A[C+1][S]),u(A[C][S])):(u(A[C][S+1]),u(A[C+1][S+1]),u(A[C+1][S]))}}function l(x){const v=new D;for(let _=0;_<a.length;_+=3)v.x=a[_+0],v.y=a[_+1],v.z=a[_+2],v.normalize().multiplyScalar(x),a[_+0]=v.x,a[_+1]=v.y,a[_+2]=v.z}function h(){const x=new D;for(let v=0;v<a.length;v+=3){x.x=a[v+0],x.y=a[v+1],x.z=a[v+2];const _=g(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;r.push(_,1-M)}m(),d()}function d(){for(let x=0;x<r.length;x+=6){const v=r[x+0],_=r[x+2],M=r[x+4],y=Math.max(v,_,M),A=Math.min(v,_,M);y>.9&&A<.1&&(v<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),M<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,v){const _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){const x=new D,v=new D,_=new D,M=new D,y=new ve,A=new ve,C=new ve;for(let w=0,S=0;w<a.length;w+=9,S+=6){x.set(a[w+0],a[w+1],a[w+2]),v.set(a[w+3],a[w+4],a[w+5]),_.set(a[w+6],a[w+7],a[w+8]),y.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),C.set(r[S+4],r[S+5]),M.copy(x).add(v).add(_).divideScalar(3);const T=g(M);b(y,S+0,x,T),b(A,S+2,v,T),b(C,S+4,_,T)}}function b(x,v,_,M){M<0&&x.x===1&&(r[v]=x.x-1),_.x===0&&_.z===0&&(r[v]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.vertices,e.indices,e.radius,e.details)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(a-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),c=t||(r.isVector2?new ve:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,i=[],a=[],r=[],o=new D,c=new $e;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(pt(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,m))}r[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(pt(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dl extends fi{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class d0 extends Dl{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let s=0,e=0,t=0,n=0;function i(a,r,o,c){s=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){i(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,d){let u=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+d)+(c-o)/d;u*=h,f*=h,i(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const _r=new D,Bo=new Nl,zo=new Nl,Ho=new Nl;class Va extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%a]:(_r.subVectors(i[0],i[1]).add(i[0]),l=_r);const d=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(_r.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Bo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,b,g),zo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,b,g),Ho.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),zo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ho.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Bo.calc(c),zo.calc(c),Ho.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kh(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*o+a*s+t}function u0(s,e){const t=1-s;return t*t*e}function f0(s,e){return 2*(1-s)*s*e}function p0(s,e){return s*s*e}function As(s,e,t,n){return u0(s,e)+f0(s,t)+p0(s,n)}function m0(s,e){const t=1-s;return t*t*t*e}function g0(s,e){const t=1-s;return 3*t*t*s*e}function b0(s,e){return 3*(1-s)*s*s*e}function x0(s,e){return s*s*s*e}function Ts(s,e,t,n,i){return m0(s,e)+g0(s,t)+b0(s,n)+x0(s,i)}class _u extends fi{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ts(e,i.x,a.x,r.x,o.x),Ts(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class v0 extends fi{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ts(e,i.x,a.x,r.x,o.x),Ts(e,i.y,a.y,r.y,o.y),Ts(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yu extends fi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _0 extends fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends fi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(As(e,i.x,a.x,r.x),As(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Su extends fi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(As(e,i.x,a.x,r.x),As(e,i.y,a.y,r.y),As(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(kh(o,c.x,l.x,h.x,d.x),kh(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ve().fromArray(i))}return this}}var Wr=Object.freeze({__proto__:null,ArcCurve:d0,CatmullRomCurve3:Va,CubicBezierCurve:_u,CubicBezierCurve3:v0,EllipseCurve:Dl,LineCurve:yu,LineCurve3:_0,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:Su,SplineCurve:wu});class y0 extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Wr[i.type]().fromJSON(i))}return this}}class Qc extends y0{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yu(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new Mu(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new _u(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,a,r,o,c),this}absellipse(e,t,n,i,a,r,o,c){const l=new Dl(e,t,n,i,a,r,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ya extends Qc{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Qc().fromJSON(i))}return this}}function M0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=Au(s,0,i,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l;if(n&&(a=E0(s,e,a,t)),s.length>80*t){o=s[0],c=s[1];let h=o,d=c;for(let u=t;u<i;u+=t){const f=s[u],m=s[u+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Ns(a,r,t,o,c,l,0),r}function Au(s,e,t,n,i){let a;if(i===O0(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=Fh(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=Fh(r/n|0,s[r],s[r+1],a);return a&&Ga(a,a.next)&&(Fs(a),a=a.next),a}function ra(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ga(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Fs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ns(s,e,t,n,i,a,r){if(!s)return;!r&&a&&U0(s,n,i,a);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(a?w0(s,n,i,a):S0(s)){e.push(c.i,s.i,l.i),Fs(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=A0(ra(s),e),Ns(s,e,t,n,i,a,2)):r===2&&T0(s,e,t,n,i,a):Ns(ra(s),e,t,n,i,a,1);break}}}function S0(s){const e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;const i=e.x,a=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,a,r),d=Math.min(o,c,l),u=Math.max(i,a,r),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ys(i,o,a,c,r,l,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w0(s,e,t,n){const i=s.prev,a=s,r=s.next;if(Ht(i,a,r)>=0)return!1;const o=i.x,c=a.x,l=r.x,h=i.y,d=a.y,u=r.y,f=Math.min(o,c,l),m=Math.min(h,d,u),b=Math.max(o,c,l),g=Math.max(h,d,u),p=$c(f,m,e,t,n),x=$c(b,g,e,t,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&ys(o,h,c,d,l,u,v.x,v.y)&&Ht(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==r&&ys(o,h,c,d,l,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=b&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&ys(o,h,c,d,l,u,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==r&&ys(o,h,c,d,l,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function A0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Ga(n,i)&&Eu(n,t,t.next,i)&&ks(n,i)&&ks(i,n)&&(e.push(n.i,t.i,i.i),Fs(t),Fs(t.next),t=s=i),t=t.next}while(t!==s);return ra(t)}function T0(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&N0(r,o)){let c=Cu(r,o);r=ra(r,r.next),c=ra(c,c.next),Ns(r,e,t,n,i,a,0),Ns(c,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function E0(s,e,t,n){const i=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,c=a<r-1?e[a+1]*n:s.length,l=Au(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(D0(l))}i.sort(C0);for(let a=0;a<i.length;a++)t=R0(i[a],t);return t}function C0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function R0(s,e){const t=I0(s,e);if(!t)return e;const n=Cu(t,s);return ra(n,n.next),ra(t,t.next)}function I0(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,r;if(Ga(s,t))return t;do{if(Ga(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,c=r.x,l=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Tu(i<l?n:a,i,c,l,i<l?a:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);ks(t,s)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&P0(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function P0(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function U0(s,e,t,n){let i=s;do i.z===0&&(i.z=$c(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,L0(i)}function L0(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function $c(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function D0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Tu(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function ys(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&Tu(s,e,t,n,i,a,r,o)}function N0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!k0(s,e)&&(ks(s,e)&&ks(e,s)&&F0(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||Ga(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ga(s,e){return s.x===e.x&&s.y===e.y}function Eu(s,e,t,n){const i=Mr(Ht(s,e,t)),a=Mr(Ht(s,e,n)),r=Mr(Ht(t,n,s)),o=Mr(Ht(t,n,e));return!!(i!==a&&r!==o||i===0&&yr(s,t,e)||a===0&&yr(s,n,e)||r===0&&yr(t,s,n)||o===0&&yr(t,e,n))}function yr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Mr(s){return s>0?1:s<0?-1:0}function k0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Eu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ks(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function F0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Cu(s,e){const t=el(s.i,s.x,s.y),n=el(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Fh(s,e,t,n){const i=el(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function el(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class B0{static triangulate(e,t,n=2){return M0(e,t,n)}}class Ti{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return Ti.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];Oh(e),Bh(n,e);let r=e.length;t.forEach(Oh);for(let c=0;c<t.length;c++)i.push(r),r+=t[c].length,Bh(n,t[c]);const o=B0.triangulate(n,i);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function Oh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Bh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class zs extends Tt{constructor(e=new Ya([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];r(l)}this.setAttribute("position",new nt(i,3)),this.setAttribute("uv",new nt(a,2)),this.computeVertexNormals();function r(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:z0;let v,_=!1,M,y,A,C;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,M=p.computeFrenetFrames(h,!1),y=new D,A=new D,C=new D),u||(g=0,f=0,m=0,b=0);const w=o.extractPoints(l);let S=w.shape;const T=w.holes;if(!Ti.isClockWise(S)){S=S.reverse();for(let Y=0,I=T.length;Y<I;Y++){const ae=T[Y];Ti.isClockWise(ae)&&(T[Y]=ae.reverse())}}function N(Y){const ae=10000000000000001e-36;let se=Y[0];for(let xe=1;xe<=Y.length;xe++){const $=xe%Y.length,ue=Y[$],le=ue.x-se.x,Se=ue.y-se.y,U=le*le+Se*Se,E=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(se.x),Math.abs(se.y)),G=ae*E*E;if(U<=G){Y.splice($,1),xe--;continue}se=ue}}N(S),T.forEach(N);const B=T.length,L=S;for(let Y=0;Y<B;Y++){const I=T[Y];S=S.concat(I)}function z(Y,I,ae){return I||mt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(I,ae)}const q=S.length;function H(Y,I,ae){let se,xe,$;const ue=Y.x-I.x,le=Y.y-I.y,Se=ae.x-Y.x,U=ae.y-Y.y,E=ue*ue+le*le,G=ue*U-le*Se;if(Math.abs(G)>Number.EPSILON){const Q=Math.sqrt(E),ce=Math.sqrt(Se*Se+U*U),J=I.x-le/Q,Re=I.y+ue/Q,we=ae.x-U/ce,Ge=ae.y+Se/ce,ze=((we-J)*U-(Ge-Re)*Se)/(ue*U-le*Se);se=J+ue*ze-Y.x,xe=Re+le*ze-Y.y;const de=se*se+xe*xe;if(de<=2)return new ve(se,xe);$=Math.sqrt(de/2)}else{let Q=!1;ue>Number.EPSILON?Se>Number.EPSILON&&(Q=!0):ue<-Number.EPSILON?Se<-Number.EPSILON&&(Q=!0):Math.sign(le)===Math.sign(U)&&(Q=!0),Q?(se=-le,xe=ue,$=Math.sqrt(E)):(se=ue,xe=le,$=Math.sqrt(E/2))}return new ve(se/$,xe/$)}const X=[];for(let Y=0,I=L.length,ae=I-1,se=Y+1;Y<I;Y++,ae++,se++)ae===I&&(ae=0),se===I&&(se=0),X[Y]=H(L[Y],L[ae],L[se]);const ne=[];let me,ke=X.concat();for(let Y=0,I=B;Y<I;Y++){const ae=T[Y];me=[];for(let se=0,xe=ae.length,$=xe-1,ue=se+1;se<xe;se++,$++,ue++)$===xe&&($=0),ue===xe&&(ue=0),me[se]=H(ae[se],ae[$],ae[ue]);ne.push(me),ke=ke.concat(me)}let Ve;if(g===0)Ve=Ti.triangulateShape(L,T);else{const Y=[],I=[];for(let ae=0;ae<g;ae++){const se=ae/g,xe=f*Math.cos(se*Math.PI/2),$=m*Math.sin(se*Math.PI/2)+b;for(let ue=0,le=L.length;ue<le;ue++){const Se=z(L[ue],X[ue],$);_e(Se.x,Se.y,-xe),se===0&&Y.push(Se)}for(let ue=0,le=B;ue<le;ue++){const Se=T[ue];me=ne[ue];const U=[];for(let E=0,G=Se.length;E<G;E++){const Q=z(Se[E],me[E],$);_e(Q.x,Q.y,-xe),se===0&&U.push(Q)}se===0&&I.push(U)}}Ve=Ti.triangulateShape(Y,I)}const Xe=Ve.length,tt=m+b;for(let Y=0;Y<q;Y++){const I=u?z(S[Y],ke[Y],tt):S[Y];_?(A.copy(M.normals[0]).multiplyScalar(I.x),y.copy(M.binormals[0]).multiplyScalar(I.y),C.copy(v[0]).add(A).add(y),_e(C.x,C.y,C.z)):_e(I.x,I.y,0)}for(let Y=1;Y<=h;Y++)for(let I=0;I<q;I++){const ae=u?z(S[I],ke[I],tt):S[I];_?(A.copy(M.normals[Y]).multiplyScalar(ae.x),y.copy(M.binormals[Y]).multiplyScalar(ae.y),C.copy(v[Y]).add(A).add(y),_e(C.x,C.y,C.z)):_e(ae.x,ae.y,d/h*Y)}for(let Y=g-1;Y>=0;Y--){const I=Y/g,ae=f*Math.cos(I*Math.PI/2),se=m*Math.sin(I*Math.PI/2)+b;for(let xe=0,$=L.length;xe<$;xe++){const ue=z(L[xe],X[xe],se);_e(ue.x,ue.y,d+ae)}for(let xe=0,$=T.length;xe<$;xe++){const ue=T[xe];me=ne[xe];for(let le=0,Se=ue.length;le<Se;le++){const U=z(ue[le],me[le],se);_?_e(U.x,U.y+v[h-1].y,v[h-1].x+ae):_e(U.x,U.y,d+ae)}}}ee(),te();function ee(){const Y=i.length/3;if(u){let I=0,ae=q*I;for(let se=0;se<Xe;se++){const xe=Ve[se];pe(xe[2]+ae,xe[1]+ae,xe[0]+ae)}I=h+g*2,ae=q*I;for(let se=0;se<Xe;se++){const xe=Ve[se];pe(xe[0]+ae,xe[1]+ae,xe[2]+ae)}}else{for(let I=0;I<Xe;I++){const ae=Ve[I];pe(ae[2],ae[1],ae[0])}for(let I=0;I<Xe;I++){const ae=Ve[I];pe(ae[0]+q*h,ae[1]+q*h,ae[2]+q*h)}}n.addGroup(Y,i.length/3-Y,0)}function te(){const Y=i.length/3;let I=0;he(L,I),I+=L.length;for(let ae=0,se=T.length;ae<se;ae++){const xe=T[ae];he(xe,I),I+=xe.length}n.addGroup(Y,i.length/3-Y,1)}function he(Y,I){let ae=Y.length;for(;--ae>=0;){const se=ae;let xe=ae-1;xe<0&&(xe=Y.length-1);for(let $=0,ue=h+g*2;$<ue;$++){const le=q*$,Se=q*($+1),U=I+se+le,E=I+xe+le,G=I+xe+Se,Q=I+se+Se;je(U,E,G,Q)}}}function _e(Y,I,ae){c.push(Y),c.push(I),c.push(ae)}function pe(Y,I,ae){rt(Y),rt(I),rt(ae);const se=i.length/3,xe=x.generateTopUV(n,i,se-3,se-2,se-1);ie(xe[0]),ie(xe[1]),ie(xe[2])}function je(Y,I,ae,se){rt(Y),rt(I),rt(se),rt(I),rt(ae),rt(se);const xe=i.length/3,$=x.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);ie($[0]),ie($[1]),ie($[3]),ie($[1]),ie($[2]),ie($[3])}function rt(Y){i.push(c[Y*3+0]),i.push(c[Y*3+1]),i.push(c[Y*3+2])}function ie(Y){a.push(Y.x),a.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return H0(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Wr[i.type]().fromJSON(i)),new zs(n,e.options)}}const z0={generateTopUV:function(s,e,t,n,i){const a=e[t*3],r=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ve(a,r),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(s,e,t,n,i,a){const r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],b=e[a*3],g=e[a*3+1],p=e[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new ve(r,1-c),new ve(l,1-d),new ve(u,1-m),new ve(b,1-p)]:[new ve(o,1-c),new ve(h,1-d),new ve(f,1-m),new ve(g,1-p)]}};function H0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class eo extends $r{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new eo(e.radius,e.detail)}}class kl extends Tt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pt(i,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/t,d=new D,u=new ve,f=new D,m=new D,b=new D;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(m)}for(let x=0;x<=t;x++){const v=n+x*h*i,_=Math.sin(v),M=Math.cos(v);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*_,d.y=e[y].y,d.z=e[y].x*M,r.push(d.x,d.y,d.z),u.x=x/t,u.y=y/(e.length-1),o.push(u.x,u.y);const A=c[3*y+0]*_,C=c[3*y+1],w=c[3*y+0]*M;l.push(A,C,w)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){const _=v+x*e.length,M=_,y=_+e.length,A=_+e.length+1,C=_+1;a.push(M,y,C),a.push(A,C,y)}this.setIndex(a),this.setAttribute("position",new nt(r,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.points,e.segments,e.phiStart,e.phiLength)}}class Fl extends $r{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fl(e.radius,e.detail)}}class ui extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){const x=p*u-r;for(let v=0;v<l;v++){const _=v*d-a;m.push(_,-x,0),b.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,_=x+l*(p+1),M=x+1+l*(p+1),y=x+1+l*p;f.push(v,_,y),f.push(_,M,y)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(b,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xr extends Tt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let d=e;const u=(t-e)/i,f=new D,m=new ve;for(let b=0;b<=i;b++){for(let g=0;g<=n;g++){const p=a+g/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let b=0;b<i;b++){const g=b*(n+1);for(let p=0;p<n;p++){const x=p+g,v=x,_=x+n+1,M=x+n+2,y=x+1;o.push(v,_,y),o.push(_,M,y)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ol extends Tt{constructor(e=new Ya([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],a=[],r=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(i,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(r,2));function l(h){const d=i.length/3,u=h.extractPoints(t);let f=u.shape;const m=u.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const x=m[g];Ti.isClockWise(x)===!0&&(m[g]=x.reverse())}const b=Ti.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const x=m[g];f=f.concat(x)}for(let g=0,p=f.length;g<p;g++){const x=f[g];i.push(x.x,x.y,0),a.push(0,0,1),r.push(x.x,x.y)}for(let g=0,p=b.length;g<p;g++){const x=b[g],v=x[0]+d,_=x[1]+d,M=x[2]+d;n.push(v,_,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return V0(t,e)}static fromJSON(e,t){const n=[];for(let i=0,a=e.shapes.length;i<a;i++){const r=t[e.shapes[i]];n.push(r)}return new Ol(n,e.curveSegments)}}function V0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class ei extends Tt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new D,u=new D,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const y=M/t;d.x=-e*Math.cos(i+y*a)*Math.sin(r+v*o),d.y=e*Math.cos(r+v*o),d.z=e*Math.sin(i+y*a)*Math.sin(r+v*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),g.push(y+_,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],_=h[p][x],M=h[p+1][x],y=h[p+1][x+1];(p!==0||r>0)&&f.push(v,_,y),(p!==n-1||c<Math.PI)&&f.push(_,M,y)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(b,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hs extends Tt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],c=[],l=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const b=m/i*a,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(b),d.y=(e+t*Math.cos(g))*Math.sin(b),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const b=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;r.push(b,g,x),r.push(g,p,x)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vs extends Tt{constructor(e=new Su(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new D,c=new D,l=new ve;let h=new D;const d=[],u=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function b(){for(let v=0;v<t;v++)g(v);g(a===!1?t:0),x(),p()}function g(v){h=e.getPointAt(v/t,h);const _=r.normals[v],M=r.binormals[v];for(let y=0;y<=i;y++){const A=y/i*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);c.x=w*_.x+C*M.x,c.y=w*_.y+C*M.y,c.z=w*_.z+C*M.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const M=(i+1)*(v-1)+(_-1),y=(i+1)*v+(_-1),A=(i+1)*v+_,C=(i+1)*(v-1)+_;m.push(M,y,C),m.push(y,A,C)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vs(new Wr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Qt extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class G0 extends Vn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class zn extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class j0 extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W0 extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Sr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function X0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function q0(s){function e(i,a){return s[i]-s[a]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function zh(s,e,t){const n=s.length,i=new s.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let c=0;c!==e;++c)i[r++]=s[o+c]}return i}function Ru(s,e,t,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=s[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=s[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=s[i++];while(a!==void 0)}class Gs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=a,a=t[--n-1],e>=a)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Y0 extends Gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,r=e+1,o=i[a],c=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ra:a=e,o=2*t-n;break;case Br:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ra:r=e,c=2*n-t;break;case Br:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-u*g+2*u*b-u*m,x=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let M=0;M!==o;++M)a[M]=p*r[h+M]+x*r[l+M]+v*r[c+M]+_*r[d+M];return a}}class Iu extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[l+u]*d+r[c+u]*h;return a}}class K0 extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new K0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Y0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let a=0,r=i-1;for(;a!==i&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){mt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){mt("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(i!==void 0&&X0(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){mt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const b=t[d+m];if(b!==t[u+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const d=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Ps;class Ka extends ii{constructor(e,t,n){super(e,t,n)}}Ka.prototype.ValueTypeName="bool";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=Is;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;class Pu extends ii{constructor(e,t,n,i){super(e,t,n,i)}}Pu.prototype.ValueTypeName="color";class ja extends ii{constructor(e,t,n,i){super(e,t,n,i)}}ja.prototype.ValueTypeName="number";class J0 extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Nt.slerpFlat(a,0,r,l-o,r,l,c);return a}}class Wa extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new J0(this.times,this.values,this.getValueSize(),e)}}Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ja extends ii{constructor(e,t,n){super(e,t,n)}}Ja.prototype.ValueTypeName="string";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=Is;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;class Xa extends ii{constructor(e,t,n,i){super(e,t,n,i)}}Xa.prototype.ValueTypeName="vector";class tl{constructor(e="",t=-1,n=[],i=Ml){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Q0(n[r]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(ii.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);const h=q0(c);c=zh(c,1,h),l=zh(l,1,h),!i&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new ja(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(a);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(Je("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return mt("AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,b){if(f.length!==0){const g=[],p=[];Ru(f,g,p,m),g.length!==0&&b.push(new d(u,g,p))}},i=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let b=0;b<u[m].morphTargets.length;b++)f[u[m].morphTargets[b]]=-1;for(const b in f){const g=[],p=[];for(let x=0;x!==u[m].morphTargets.length;++x){const v=u[m];g.push(v.time),p.push(v.morphTarget===b?1:0)}i.push(new ja(".morphTargetInfluence["+b+"]",g,p))}c=f.length*r}else{const f=".bones["+t[d].name+"]";n(Xa,f+".position",u,"pos",i),n(Wa,f+".quaternion",u,"rot",i),n(Xa,f+".scale",u,"scl",i)}}return i.length===0?null:new this(a,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Z0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ja;case"vector":case"vector2":case"vector3":case"vector4":return Xa;case"color":return Pu;case"quaternion":return Wa;case"bool":case"boolean":return Ka;case"string":return Ja}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Q0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Z0(s.type);if(s.times===void 0){const t=[],n=[];Ru(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class $0{constructor(e,t,n){const i=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const em=new $0;class Za{constructor(e){this.manager=e!==void 0?e:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Za.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class tm extends Error{constructor(e,t){super(e),this.response=t}}class Uu extends Za{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Ei.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=yi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let b=0;const g=new ReadableStream({start(p){x();function x(){d.read().then(({done:v,value:_})=>{if(v)p.close();else{b+=_.byteLength;const M=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let y=0,A=h.length;y<A;y++){const C=h[y];C.onProgress&&C.onProgress(M)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new tm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ei.add(`file:${e}`,l);const h=yi[e];delete yi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Sa=new WeakMap;class nm extends Za{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ei.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let d=Sa.get(r);d===void 0&&(d=[],Sa.set(r,d)),d.push({onLoad:t,onError:i})}return r}const o=Us("img");function c(){h(),t&&t(this);const d=Sa.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Sa.delete(this),a.manager.itemEnd(e)}function l(d){h(),i&&i(d),Ei.remove(`image:${e}`);const u=Sa.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}Sa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class to extends Za{constructor(e){super(e)}load(e,t,n,i){const a=new jt,r=new nm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class no extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Lu extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vo=new $e,Hh=new D,Vh=new D;class Bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class im extends Bl{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ba*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class am extends no{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new im}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gh=new $e,hs=new D,Go=new D;class sm extends Bl{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(hs),Go.copy(n.position),Go.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Go),n.updateMatrixWorld(),i.makeTranslation(-hs.x,-hs.y,-hs.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,n.coordinateSystem,n.reversedDepth)}}class rm extends no{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class js extends fu{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class om extends Bl{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qr extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new om}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Es{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class cm extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const jo=new WeakMap;class lm extends Za{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ei.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{if(jo.has(r)===!0)i&&i(jo.get(r)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(l),a.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){i&&i(l),jo.set(c,l),Ei.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,c),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hm extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class dm{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,a,r;switch(t){case"quaternion":i=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,a=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==i;++o)n[a+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,a,0,o,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-a,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let a=n,r=i;a!==r;++a)t[a]=t[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,a){if(i>=.5)for(let r=0;r!==a;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Nt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,a){const r=this._workIndex*a;Nt.multiplyQuaternionsFlat(e,r,e,t,e,n),Nt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,a){const r=1-i;for(let o=0;o!==a;++o){const c=t+o;e[c]=e[c]*r+e[n+o]*i}}_lerpAdditive(e,t,n,i,a){for(let r=0;r!==a;++r){const o=t+r;e[o]=e[o]+e[n+r]*i}}}const zl="\\[\\]\\.:\\/",um=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",fm="[^"+zl.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Hl),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),xm=new RegExp("^"+pm+mm+gm+bm+"$"),vm=["material","materials","bones","map"];class _m{constructor(e,t,n){const i=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ct{constructor(e,t,n){this.path=t,this.parsedPath=n||Ct.parseTrackName(t),this.node=Ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ct.Composite(e,t,n):new Ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){const t=xm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);vm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=Ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[i];if(r===void 0){const l=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ct.Composite=_m;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ym{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const a=t.tracks,r=a.length,o=new Array(r),c={endingStart:Ca,endingEnd:Ca};for(let l=0;l!==r;++l){const h=a[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ip,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,a=e._clip.duration,r=a/i,o=i/a;e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,a=i.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=a,c[1]=a+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const c=(e-a)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case sp:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulateAdditive(o);break;case Ml:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,a=this._loopCount;const r=n===ap;if(e===0)return a===-1?i:r&&(a&1)===1?t-i:i;if(n===np){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,a+=Math.abs(o);const c=this.repetitions-a;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(r&&(a&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ra,i.endingEnd=Ra):(e?i.endingStart=this.zeroSlopeAtStart?Ra:Ca:i.endingStart=Br,t?i.endingEnd=this.zeroSlopeAtEnd?Ra:Ca:i.endingEnd=Br)}_scheduleFading(e,t,n){const i=this._mixer,a=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,c=r.sampleValues;return o[0]=a,c[0]=t,o[1]=a+e,c[1]=n,this}}const Mm=new Float32Array(1);class Du extends oa{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,a=i.length,r=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==a;++d){const u=i[d],f=u.name;let m=h[f];if(m!==void 0)++m.referenceCount,r[d]=m;else{if(m=r[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const b=t&&t._propertyBindings[d].binding.parsedPath;m=new dm(Ct.create(n,f,b),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),r[d]=m}o[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,a=this._actionsByClip[i];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,a=this._actionsByClip;let r=a[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,r=this._actionsByClip,o=r[a],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],c.length===0&&delete r[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,a=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,a=n.path,r=this._bindingsByRootAndName,o=r[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[a],Object.keys(o).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Iu(new Float32Array(2),new Float32Array(2),1,Mm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,a=t[i];e.__cacheIndex=i,t[i]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){const i=t||this._root,a=i.uuid;let r=typeof e=="string"?tl.findByName(i,e):e;const o=r!==null?r.uuid:e,c=this._actionsByClip[o];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Ml),c!==void 0){const d=c.actionByRoot[a];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const h=new ym(this,r,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,a),h}existingAction(e,t){const n=t||this._root,i=n.uuid,a=typeof e=="string"?tl.findByName(n,e):e,r=a?a.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,a=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,a,r);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,a=i[n];if(a!==void 0){const r=a.knownActions;for(let o=0,c=r.length;o!==c;++o){const l=r[o];this._deactivateAction(l);const h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,a=i[t];if(a!==void 0)for(const r in a){const o=a[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const jh=new $e;class Sm{constructor(e,t,n=0,i=1/0){this.ray=new Os(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(Wh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)nl(e[i],this,n,t);return n.sort(Wh),n}}function Wh(s,e){return s.distance-e.distance}function nl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)nl(a[r],e,t,!0)}}function Xh(s,e,t,n){const i=wm(n);switch(t){case iu:return s*e;case bl:return s*e/i.components*i.byteLength;case xl:return s*e/i.components*i.byteLength;case vl:return s*e*2/i.components*i.byteLength;case _l:return s*e*2/i.components*i.byteLength;case au:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case yl:return s*e*4/i.components*i.byteLength;case Pr:case Ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:case wc:return Math.max(s,16)*Math.max(e,8)/4;case yc:case Sc:return Math.max(s,8)*Math.max(e,8)/2;case Ac:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Gc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wm(s){switch(s){case Pn:case $d:return{byteLength:1,components:1};case Cs:case eu:case ti:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case sa:case pl:case Qn:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Am(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],b=d[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,d[u]=b)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const b=d[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Km=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,xg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,wg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ag=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ub=`#ifdef USE_SKINNING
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
#endif`,fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tb=`uniform sampler2D t2D;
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,Lb=`#define DISTANCE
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
}`,Db=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`uniform float scale;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Bb=`#include <common>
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
}`,zb=`uniform vec3 diffuse;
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
}`,Hb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Gb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,Xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qb=`#define PHONG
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
}`,Yb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Kb=`#define STANDARD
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
}`,Jb=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Zb=`#define TOON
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
}`,Qb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$b=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ix=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Im,alphatest_pars_fragment:Pm,aomap_fragment:Um,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:km,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:jm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Km,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Qm,displacementmap_vertex:$m,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:ag,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:og,envmap_physical_pars_fragment:xg,envmap_vertex:cg,fog_vertex:lg,fog_pars_vertex:hg,fog_fragment:dg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:bg,lights_toon_fragment:vg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Ag,lights_fragment_maps:Tg,lights_fragment_end:Eg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Pg,map_fragment:Ug,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Vg,normal_fragment_begin:Gg,normal_fragment_maps:jg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Qg,opaque_fragment:$g,packing:eb,premultiplied_alpha_fragment:tb,project_vertex:nb,dithering_fragment:ib,dithering_pars_fragment:ab,roughnessmap_fragment:sb,roughnessmap_pars_fragment:rb,shadowmap_pars_fragment:ob,shadowmap_pars_vertex:cb,shadowmap_vertex:lb,shadowmask_pars_fragment:hb,skinbase_vertex:db,skinning_pars_vertex:ub,skinning_vertex:fb,skinnormal_vertex:pb,specularmap_fragment:mb,specularmap_pars_fragment:gb,tonemapping_fragment:bb,tonemapping_pars_fragment:xb,transmission_fragment:vb,transmission_pars_fragment:_b,uv_pars_fragment:yb,uv_pars_vertex:Mb,uv_vertex:Sb,worldpos_vertex:wb,background_vert:Ab,background_frag:Tb,backgroundCube_vert:Eb,backgroundCube_frag:Cb,cube_vert:Rb,cube_frag:Ib,depth_vert:Pb,depth_frag:Ub,distanceRGBA_vert:Lb,distanceRGBA_frag:Db,equirect_vert:Nb,equirect_frag:kb,linedashed_vert:Fb,linedashed_frag:Ob,meshbasic_vert:Bb,meshbasic_frag:zb,meshlambert_vert:Hb,meshlambert_frag:Vb,meshmatcap_vert:Gb,meshmatcap_frag:jb,meshnormal_vert:Wb,meshnormal_frag:Xb,meshphong_vert:qb,meshphong_frag:Yb,meshphysical_vert:Kb,meshphysical_frag:Jb,meshtoon_vert:Zb,meshtoon_frag:Qb,points_vert:$b,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:ax},Pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},oi={basic:{uniforms:bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:bn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:bn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:bn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:bn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:bn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:bn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:bn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:bn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:bn([Pe.common,Pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:bn([Pe.lights,Pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};oi.physical={uniforms:bn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const wr={r:0,b:0,g:0},$i=new ni,sx=new $e;function rx(s,e,t,n,i,a,r){const o=new Oe(0);let c=a===!0?0:1,l,h,d=null,u=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1;const M=m(v);M===null?p(o,c):M&&M.isColor&&(p(M,1),_=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===Kr)?(h===void 0&&(h=new Ye(new ln(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ha(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$i.copy(_.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler($i)),h.material.toneMapped=vt.getTransfer(M.colorSpace)!==Ut,(d!==M||u!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ye(new ui(2,2),new rn({name:"BackgroundMaterial",uniforms:Ha(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=vt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(wr,uu(s)),n.buffers.color.setClear(wr.r,wr.g,wr.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:b,addToRenderList:g,dispose:x}}function ox(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(S,T,P,N,B){let L=!1;const z=d(N,P,T);a!==z&&(a=z,l(a.object)),L=f(S,N,P,B),L&&m(S,N,P,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,_(S,T,P,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,T,P){const N=P.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let L=B[T.id];L===void 0&&(L={},B[T.id]=L);let z=L[N];return z===void 0&&(z=u(c()),L[N]=z),z}function u(S){const T=[],P=[],N=[];for(let B=0;B<t;B++)T[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,T,P,N){const B=a.attributes,L=T.attributes;let z=0;const q=P.getAttributes();for(const H in q)if(q[H].location>=0){const ne=B[H];let me=L[H];if(me===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;z++}return a.attributesNum!==z||a.index!==N}function m(S,T,P,N){const B={},L=T.attributes;let z=0;const q=P.getAttributes();for(const H in q)if(q[H].location>=0){let ne=L[H];ne===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor));const me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),B[H]=me,z++}a.attributes=B,a.attributesNum=z,a.index=N}function b(){const S=a.newAttributes;for(let T=0,P=S.length;T<P;T++)S[T]=0}function g(S){p(S,0)}function p(S,T){const P=a.newAttributes,N=a.enabledAttributes,B=a.attributeDivisors;P[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),B[S]!==T&&(s.vertexAttribDivisor(S,T),B[S]=T)}function x(){const S=a.newAttributes,T=a.enabledAttributes;for(let P=0,N=T.length;P<N;P++)T[P]!==S[P]&&(s.disableVertexAttribArray(P),T[P]=0)}function v(S,T,P,N,B,L,z){z===!0?s.vertexAttribIPointer(S,T,P,B,L):s.vertexAttribPointer(S,T,P,N,B,L)}function _(S,T,P,N){b();const B=N.attributes,L=P.getAttributes(),z=T.defaultAttributeValues;for(const q in L){const H=L[q];if(H.location>=0){let X=B[q];if(X===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),X!==void 0){const ne=X.normalized,me=X.itemSize,ke=e.get(X);if(ke===void 0)continue;const Ve=ke.buffer,Xe=ke.type,tt=ke.bytesPerElement,ee=Xe===s.INT||Xe===s.UNSIGNED_INT||X.gpuType===pl;if(X.isInterleavedBufferAttribute){const te=X.data,he=te.stride,_e=X.offset;if(te.isInstancedInterleavedBuffer){for(let pe=0;pe<H.locationSize;pe++)p(H.location+pe,te.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<H.locationSize;pe++)g(H.location+pe);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let pe=0;pe<H.locationSize;pe++)v(H.location+pe,me/H.locationSize,Xe,ne,he*tt,(_e+me/H.locationSize*pe)*tt,ee)}else{if(X.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)p(H.location+te,X.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let te=0;te<H.locationSize;te++)g(H.location+te);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let te=0;te<H.locationSize;te++)v(H.location+te,me/H.locationSize,Xe,ne,me*tt,me/H.locationSize*te*tt,ee)}}else if(z!==void 0){const ne=z[q];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(H.location,ne);break;case 3:s.vertexAttrib3fv(H.location,ne);break;case 4:s.vertexAttrib4fv(H.location,ne);break;default:s.vertexAttrib1fv(H.location,ne)}}}}x()}function M(){C();for(const S in n){const T=n[S];for(const P in T){const N=T[P];for(const B in N)h(N[B].object),delete N[B];delete T[P]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const T=n[S.id];for(const P in T){const N=T[P];for(const B in N)h(N[B].object),delete N[B];delete T[P]}delete n[S.id]}function A(S){for(const T in n){const P=n[T];if(P[S.id]===void 0)continue;const N=P[S.id];for(const B in N)h(N[B].object),delete N[B];delete P[S.id]}}function C(){w(),r=!0,a!==i&&(a=i,l(a.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function cx(s,e,t){let n;function i(l){n=l}function a(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let b=0;b<d;b++)m+=h[b]*u[b];t.update(m,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lx(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:y}}function hx(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new na,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||a&&!g)a?h(null):l();else{const x=a?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=h(m,u,v,f);for(let M=0;M!==v;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const b=d!==null?d.length:0;let g=null;if(b!==0){if(g=c.value,m!==!0||g===null){const p=f+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==b;++v,_+=4)r.copy(d[v]).applyMatrix4(x,o),r.normal.toArray(g,_),g[_+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function dx(s){let e=new WeakMap;function t(r,o){return o===vc?r.mapping=Na:o===_c&&(r.mapping=ka),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===vc||o===_c)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new gu(c.height);return l.fromEquirectangularTexture(s,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Vi=4,qh=[.125,.215,.35,.446,.526,.582],ia=20,ux=256,ds=new js,Yh=new Oe;let Wo=null,Xo=0,qo=0,Yo=!1;const fx=new D;class il{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=fx}=a;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Na||e.mapping===ka?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:ti,format:Cn,colorSpace:yn,depthBuffer:!1},i=Kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=px(a)),this._blurMaterial=gx(a,e,t),this._ggxMaterial=mx(a,e,t)}return i}_compileMaterial(e){const t=new Ye(new Tt,e);this._renderer.compile(t,ds)}_sceneToCubeUV(e,t,n,i,a){const c=new xn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Yh),d.toneMapping=Ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ye(new ln,new Bn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,g=b.material;let p=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(Yh),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[v],a.y,a.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[v],a.z)):(c.up.set(0,l[v],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[v]));const M=this._cubeSize;wa(i,_*M,v>2?M:0,M,M),d.setRenderTarget(i),p&&d.render(b,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Na||e.mapping===ka;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,ds)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const c=r.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=.05+l*.95,f=d*u,{_lodMax:m}=this,b=this._sizeLods[n],g=3*b*(n>m-Vi?n-m+Vi:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,wa(a,g,p,3*b,2*b),i.setRenderTarget(a),i.render(o,ds),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=m-n,wa(e,g,p,3*b,2*b),i.setRenderTarget(e),i.render(o,ds)}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&mt("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[i];d.material=l;const u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ia-1),b=a/m,g=isFinite(a)?1+Math.floor(h*b):ia;g>ia&&Je(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ia}`);const p=[];let x=0;for(let A=0;A<ia;++A){const C=A/b,w=Math.exp(-C*C/2);p.push(w),A===0?x+=w:A<g&&(x+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;const _=this._sizeLods[i],M=3*_*(i>v-Vi?i-v+Vi:0),y=4*(this._cubeSize-_);wa(t,M,y,3*_,2*_),c.setRenderTarget(t),c.render(d,ds)}}function px(s){const e=[],t=[],n=[];let i=s;const a=s-Vi+1+qh.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let c=1/o;r>s-Vi?c=qh[r-s+Vi-1]:r===0&&(c=0),t.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,b=3,g=2,p=1,x=new Float32Array(b*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let y=0;y<f;y++){const A=y%3*2/3-1,C=y>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(w,b*m*y),v.set(u,g*m*y);const S=[y,y,y,y,y,y];_.set(S,p*m*y)}const M=new Tt;M.setAttribute("position",new Jt(x,b)),M.setAttribute("uv",new Jt(v,g)),M.setAttribute("faceIndex",new Jt(_,p)),n.push(new Ye(M,null)),i>Vi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Kh(s,e,t){const n=new Un(s,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function mx(s,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ux,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:io(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function gx(s,e,t){const n=new Float32Array(ia),i=new D(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Jh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:io(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Zh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function io(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===vc||c===_c,h=c===Na||c===ka;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new il(s)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new il(s)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function xx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ls("WebGLRenderer: "+n+" extension not supported."),i}}}function vx(s,e,t,n){const i={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let b=0;if(f!==null){const x=f.array;b=f.version;for(let v=0,_=x.length;v<_;v+=3){const M=x[v+0],y=x[v+1],A=x[v+2];u.push(M,y,y,A,A,M)}}else if(m!==void 0){const x=m.array;b=m.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const M=v+0,y=v+1,A=v+2;u.push(M,y,y,A,A,M)}}else return;const g=new(ou(u)?du:hu)(u,1);g.version=b;const p=a.get(d);p&&e.remove(p),a.set(d,g)}function h(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function _x(s,e,t){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){s.drawElements(n,f,a,u*r),t.update(f,n,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,a,u*r,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,b){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,b,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*b[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function yx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:mt("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Mx(s,e,t){const n=new WeakMap,i=new At;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),b===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,y=1;M>e.maxTextureSize&&(y=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*y*4*d),C=new cu(A,M,y,d);C.type=Qn,C.needsUpdate=!0;const w=_*4;for(let T=0;T<d;T++){const P=p[T],N=x[T],B=v[T],L=M*y*4*T;for(let z=0;z<P.count;z++){const q=z*w;m===!0&&(i.fromBufferAttribute(P,z),A[L+q+0]=i.x,A[L+q+1]=i.y,A[L+q+2]=i.z,A[L+q+3]=0),b===!0&&(i.fromBufferAttribute(N,z),A[L+q+4]=i.x,A[L+q+5]=i.y,A[L+q+6]=i.z,A[L+q+7]=0),g===!0&&(i.fromBufferAttribute(B,z),A[L+q+8]=i.x,A[L+q+9]=i.y,A[L+q+10]=i.z,A[L+q+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new ve(M,y)},n.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const b=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",b),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Sx(s,e,t,n){let i=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}const ku=new jt,Qh=new Qr(1,1),Fu=new cu,Ou=new zp,Bu=new mu,$h=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Qa(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=$h[i];if(a===void 0&&(a=new Float32Array(i),$h[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ao(s,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function wx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ax(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function Tx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function Ex(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function Cx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;id.set(n),s.uniformMatrix2fv(this.addr,!1,id),en(t,n)}}function Rx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;nd.set(n),s.uniformMatrix3fv(this.addr,!1,nd),en(t,n)}}function Ix(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;td.set(n),s.uniformMatrix4fv(this.addr,!1,td),en(t,n)}}function Px(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function Lx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function Dx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function Nx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function Fx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function Ox(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function Bx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Qh.compareFunction=ru,a=Qh):a=ku,t.setTexture2D(e||a,i)}function zx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ou,i)}function Hx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bu,i)}function Vx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Fu,i)}function Gx(s){switch(s){case 5126:return wx;case 35664:return Ax;case 35665:return Tx;case 35666:return Ex;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Ux;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return kx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function jx(s,e){s.uniform1fv(this.addr,e)}function Wx(s,e){const t=Qa(e,this.size,2);s.uniform2fv(this.addr,t)}function Xx(s,e){const t=Qa(e,this.size,3);s.uniform3fv(this.addr,t)}function qx(s,e){const t=Qa(e,this.size,4);s.uniform4fv(this.addr,t)}function Yx(s,e){const t=Qa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Kx(s,e){const t=Qa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jx(s,e){const t=Qa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zx(s,e){s.uniform1iv(this.addr,e)}function Qx(s,e){s.uniform2iv(this.addr,e)}function $x(s,e){s.uniform3iv(this.addr,e)}function e1(s,e){s.uniform4iv(this.addr,e)}function t1(s,e){s.uniform1uiv(this.addr,e)}function n1(s,e){s.uniform2uiv(this.addr,e)}function i1(s,e){s.uniform3uiv(this.addr,e)}function a1(s,e){s.uniform4uiv(this.addr,e)}function s1(s,e,t){const n=this.cache,i=e.length,a=ao(t,i);$t(n,a)||(s.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||ku,a[r])}function r1(s,e,t){const n=this.cache,i=e.length,a=ao(t,i);$t(n,a)||(s.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Ou,a[r])}function o1(s,e,t){const n=this.cache,i=e.length,a=ao(t,i);$t(n,a)||(s.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Bu,a[r])}function c1(s,e,t){const n=this.cache,i=e.length,a=ao(t,i);$t(n,a)||(s.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Fu,a[r])}function l1(s){switch(s){case 5126:return jx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return Zx;case 35667:case 35671:return Qx;case 35668:case 35672:return $x;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return c1}}class h1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gx(t.type)}}class d1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}}class u1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function f1(s,e,t){const n=s.name,i=n.length;for(Ko.lastIndex=0;;){const a=Ko.exec(n),r=Ko.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){ad(t,l===void 0?new h1(o,s,e):new d1(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new u1(o),ad(t,d)),t=d}}}class Nr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);f1(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function sd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const p1=37297;let m1=0;function g1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const rd=new lt;function b1(s){vt._getMatrix(rd,vt.workingColorSpace,s);const e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function od(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+g1(s.getShaderSource(e),o)}else return a}function x1(s,e){const t=b1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(s,e){let t;switch(e){case Kf:t="Linear";break;case Jf:t="Reinhard";break;case Zf:t="Cineon";break;case Qf:t="ACESFilmic";break;case ep:t="AgX";break;case vs:t="Neutral";break;case $f:t="Custom";break;default:Je("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new D;function _1(){vt.getLuminanceCoefficients(Ar);const s=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function M1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Ms(s){return s!==""}function cd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(s){return s.replace(w1,T1)}const A1=new Map;function T1(s,e){let t=ot[e];if(t===void 0){const n=A1.get(e);if(n!==void 0)t=ot[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}const E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(s){return s.replace(E1,C1)}function C1(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function dd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function I1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Na:case ka:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ka:e="ENVMAP_MODE_REFRACTION";break}return e}function U1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function L1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=R1(t),l=I1(t),h=P1(t),d=U1(t),u=L1(t),f=y1(t),m=M1(a),b=i.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ms).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(g=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ci?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,x1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),r=al(r),r=cd(r,t),r=ld(r,t),o=al(o),o=cd(o,t),o=ld(o,t),r=hd(r),o=hd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+g+r,_=x+p+o,M=sd(i,i.VERTEX_SHADER,v),y=sd(i,i.FRAGMENT_SHADER,_);i.attachShader(b,M),i.attachShader(b,y),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function A(T){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(b)||"",N=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(y)||"",L=P.trim(),z=N.trim(),q=B.trim();let H=!0,X=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,M,y);else{const ne=od(i,M,"vertex"),me=od(i,y,"fragment");mt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+ne+`
`+me)}else L!==""?Je("WebGLProgram: Program Info Log:",L):(z===""||q==="")&&(X=!1);X&&(T.diagnostics={runnable:H,programLog:L,vertexShader:{log:z,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(M),i.deleteShader(y),C=new Nr(i,b),w=S1(i,b)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(b,p1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m1++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=y,this}let N1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new F1(e),t.set(e,n)),n}}class F1{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}}function O1(s,e,t,n,i,a,r){const o=new Al,c=new k1,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,T,P,N){const B=P.fog,L=N.geometry,z=w.isMeshStandardMaterial?P.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),H=q&&q.mapping===Kr?q.image.height:null,X=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&Je("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ne=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,me=ne!==void 0?ne.length:0;let ke=0;L.morphAttributes.position!==void 0&&(ke=1),L.morphAttributes.normal!==void 0&&(ke=2),L.morphAttributes.color!==void 0&&(ke=3);let Ve,Xe,tt,ee;if(X){const _t=oi[X];Ve=_t.vertexShader,Xe=_t.fragmentShader}else Ve=w.vertexShader,Xe=w.fragmentShader,c.update(w),tt=c.getVertexShaderID(w),ee=c.getFragmentShaderID(w);const te=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),_e=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,je=!!w.map,rt=!!w.matcap,ie=!!q,Y=!!w.aoMap,I=!!w.lightMap,ae=!!w.bumpMap,se=!!w.normalMap,xe=!!w.displacementMap,$=!!w.emissiveMap,ue=!!w.metalnessMap,le=!!w.roughnessMap,Se=w.anisotropy>0,U=w.clearcoat>0,E=w.dispersion>0,G=w.iridescence>0,Q=w.sheen>0,ce=w.transmission>0,J=Se&&!!w.anisotropyMap,Re=U&&!!w.clearcoatMap,we=U&&!!w.clearcoatNormalMap,Ge=U&&!!w.clearcoatRoughnessMap,ze=G&&!!w.iridescenceMap,de=G&&!!w.iridescenceThicknessMap,fe=Q&&!!w.sheenColorMap,He=Q&&!!w.sheenRoughnessMap,We=!!w.specularMap,Ce=!!w.specularColorMap,Fe=!!w.specularIntensityMap,O=ce&&!!w.transmissionMap,ye=ce&&!!w.thicknessMap,Me=!!w.gradientMap,Te=!!w.alphaMap,be=w.alphaTest>0,re=!!w.alphaHash,Ee=!!w.extensions;let et=Ci;w.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(et=s.toneMapping);const Rt={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:Ve,fragmentShader:Xe,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:_e,instancingColor:_e&&N.instanceColor!==null,instancingMorph:_e&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:yn,alphaToCoverage:!!w.alphaToCoverage,map:je,matcap:rt,envMap:ie,envMapMode:ie&&q.mapping,envMapCubeUVHeight:H,aoMap:Y,lightMap:I,bumpMap:ae,normalMap:se,displacementMap:u&&xe,emissiveMap:$,normalMapObjectSpace:se&&w.normalMapType===lp,normalMapTangentSpace:se&&w.normalMapType===Jr,metalnessMap:ue,roughnessMap:le,anisotropy:Se,anisotropyMap:J,clearcoat:U,clearcoatMap:Re,clearcoatNormalMap:we,clearcoatRoughnessMap:Ge,dispersion:E,iridescence:G,iridescenceMap:ze,iridescenceThicknessMap:de,sheen:Q,sheenColorMap:fe,sheenRoughnessMap:He,specularMap:We,specularColorMap:Ce,specularIntensityMap:Fe,transmission:ce,transmissionMap:O,thicknessMap:ye,gradientMap:Me,opaque:w.transparent===!1&&w.blending===Ia&&w.alphaToCoverage===!1,alphaMap:Te,alphaTest:be,alphaHash:re,combine:w.combine,mapUv:je&&b(w.map.channel),aoMapUv:Y&&b(w.aoMap.channel),lightMapUv:I&&b(w.lightMap.channel),bumpMapUv:ae&&b(w.bumpMap.channel),normalMapUv:se&&b(w.normalMap.channel),displacementMapUv:xe&&b(w.displacementMap.channel),emissiveMapUv:$&&b(w.emissiveMap.channel),metalnessMapUv:ue&&b(w.metalnessMap.channel),roughnessMapUv:le&&b(w.roughnessMap.channel),anisotropyMapUv:J&&b(w.anisotropyMap.channel),clearcoatMapUv:Re&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:we&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:He&&b(w.sheenRoughnessMap.channel),specularMapUv:We&&b(w.specularMap.channel),specularColorMapUv:Ce&&b(w.specularColorMap.channel),specularIntensityMapUv:Fe&&b(w.specularIntensityMap.channel),transmissionMapUv:O&&b(w.transmissionMap.channel),thicknessMapUv:ye&&b(w.thicknessMap.channel),alphaMapUv:Te&&b(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(se||Se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(je||Te),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:je&&w.map.isVideoTexture===!0&&vt.getTransfer(w.map.colorSpace)===Ut,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&vt.getTransfer(w.emissiveMap.colorSpace)===Ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Gt,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)S.push(T),S.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(x(S,w),v(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function x(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const S=m[w.type];let T;if(S){const P=oi[S];T=Ea.clone(P.uniforms)}else T=w.uniforms;return T}function M(w,S){let T;for(let P=0,N=h.length;P<N;P++){const B=h[P];if(B.cacheKey===S){T=B,++T.usedTimes;break}}return T===void 0&&(T=new D1(s,S,w,a),h.push(T)),T}function y(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:C}}function B1(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function z1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ud(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fd(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(d,u,f,m,b,g){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:b,group:g},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=b,p.group=g),e++,p}function o(d,u,f,m,b,g){const p=r(d,u,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(d,u,f,m,b,g){const p=r(d,u,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||z1),n.length>1&&n.sort(u||ud),i.length>1&&i.sort(u||ud)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:h,sort:l}}function H1(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new fd,s.set(n,[r])):i>=a.length?(r=new fd,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function V1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function G1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let j1=0;function W1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X1(s){const e=new V1,t=G1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,a=new $e,r=new $e;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,x=0,v=0,_=0,M=0,y=0,A=0;l.sort(W1);for(let w=0,S=l.length;w<S;w++){const T=l[w],P=T.color,N=T.intensity,B=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=P.r*N,d+=P.g*N,u+=P.b*N;else if(T.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(T.sh.coefficients[z],N);A++}else if(T.isDirectionalLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const q=T.shadow,H=t.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=T.shadow.matrix,x++}n.directional[f]=z,f++}else if(T.isSpotLight){const z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(P).multiplyScalar(N),z.distance=B,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[b]=z;const q=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,q.updateMatrices(T),T.castShadow&&y++),n.spotLightMatrix[b]=q.matrix,T.castShadow){const H=t.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=L,_++}b++}else if(T.isRectAreaLight){const z=e.get(T);z.color.copy(P).multiplyScalar(N),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=z,g++}else if(T.isPointLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const q=T.shadow,H=t.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=T.shadow.matrix,v++}n.point[m]=z,m++}else if(T.isHemisphereLight){const z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(N),z.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==b||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=b,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=A,n.version=j1++)}function c(l,h){let d=0,u=0,f=0,m=0,b=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(v.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:n}}function pd(s){const e=new X1(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function q1(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new pd(s),e.set(i,[o])):a>=r.length?(o=new pd(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J1(s,e,t){let n=new Il;const i=new ve,a=new ve,r=new At,o=new j0({depthPacking:cp}),c=new W0,l={},h=t.maxTextureSize,d={[Ii]:_n,[_n]:Ii,[Gt]:Gt},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Y1,fragmentShader:K1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Tt;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ye(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let p=this.type;this.render=function(y,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),P=s.state;P.setBlending(sn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=p!==Si&&this.type===Si,B=p===Si&&this.type!==Si;for(let L=0,z=y.length;L<z;L++){const q=y[L],H=q.shadow;if(H===void 0){Je("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const X=H.getFrameExtents();if(i.multiply(X),a.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/X.x),i.x=a.x*X.x,H.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/X.y),i.y=a.y*X.y,H.mapSize.y=a.y)),H.map===null||N===!0||B===!0){const me=this.type!==Si?{minFilter:cn,magFilter:cn}:{};H.map!==null&&H.map.dispose(),H.map=new Un(i.x,i.y,me),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ne=H.getViewportCount();for(let me=0;me<ne;me++){const ke=H.getViewport(me);r.set(a.x*ke.x,a.y*ke.y,a.x*ke.z,a.y*ke.w),P.viewport(r),H.updateMatrices(q,me),n=H.getFrustum(),_(A,C,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Si&&x(H,C),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,T)};function x(y,A){const C=e.update(b);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Un(i.x,i.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,C,u,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,C,f,b,null)}function v(y,A,C,w){let S=null;const T=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)S=T;else if(S=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const P=S.uuid,N=A.uuid;let B=l[P];B===void 0&&(B={},l[P]=B);let L=B[N];L===void 0&&(L=S.clone(),B[N]=L,A.addEventListener("dispose",M)),S=L}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Si?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=C}return S}function _(y,A,C,w,S){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Si)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const N=e.update(y),B=y.material;if(Array.isArray(B)){const L=N.groups;for(let z=0,q=L.length;z<q;z++){const H=L[z],X=B[H.materialIndex];if(X&&X.visible){const ne=v(y,X,w,S);y.onBeforeShadow(s,y,A,C,N,ne,H),s.renderBufferDirect(C,null,N,ne,y,H),y.onAfterShadow(s,y,A,C,N,ne,H)}}}else if(B.visible){const L=v(y,B,w,S);y.onBeforeShadow(s,y,A,C,N,L,null),s.renderBufferDirect(C,null,N,L,y,null),y.onAfterShadow(s,y,A,C,N,L,null)}}const P=y.children;for(let N=0,B=P.length;N<B;N++)_(P[N],A,C,w,S)}function M(y){y.target.removeEventListener("dispose",M);for(const C in l){const w=l[C],S=y.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Z1={[uc]:fc,[pc]:bc,[mc]:xc,[Da]:gc,[fc]:uc,[bc]:pc,[xc]:mc,[gc]:Da};function Q1(s,e){function t(){let O=!1;const ye=new At;let Me=null;const Te=new At(0,0,0,0);return{setMask:function(be){Me!==be&&!O&&(s.colorMask(be,be,be,be),Me=be)},setLocked:function(be){O=be},setClear:function(be,re,Ee,et,Rt){Rt===!0&&(be*=et,re*=et,Ee*=et),ye.set(be,re,Ee,et),Te.equals(ye)===!1&&(s.clearColor(be,re,Ee,et),Te.copy(ye))},reset:function(){O=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let O=!1,ye=!1,Me=null,Te=null,be=null;return{setReversed:function(re){if(ye!==re){const Ee=e.get("EXT_clip_control");re?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ye=re;const et=be;be=null,this.setClear(et)}},getReversed:function(){return ye},setTest:function(re){re?te(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(re){Me!==re&&!O&&(s.depthMask(re),Me=re)},setFunc:function(re){if(ye&&(re=Z1[re]),Te!==re){switch(re){case uc:s.depthFunc(s.NEVER);break;case fc:s.depthFunc(s.ALWAYS);break;case pc:s.depthFunc(s.LESS);break;case Da:s.depthFunc(s.LEQUAL);break;case mc:s.depthFunc(s.EQUAL);break;case gc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case xc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=re}},setLocked:function(re){O=re},setClear:function(re){be!==re&&(ye&&(re=1-re),s.clearDepth(re),be=re)},reset:function(){O=!1,Me=null,Te=null,be=null,ye=!1}}}function i(){let O=!1,ye=null,Me=null,Te=null,be=null,re=null,Ee=null,et=null,Rt=null;return{setTest:function(_t){O||(_t?te(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(_t){ye!==_t&&!O&&(s.stencilMask(_t),ye=_t)},setFunc:function(_t,an,Vt){(Me!==_t||Te!==an||be!==Vt)&&(s.stencilFunc(_t,an,Vt),Me=_t,Te=an,be=Vt)},setOp:function(_t,an,Vt){(re!==_t||Ee!==an||et!==Vt)&&(s.stencilOp(_t,an,Vt),re=_t,Ee=an,et=Vt)},setLocked:function(_t){O=_t},setClear:function(_t){Rt!==_t&&(s.clearStencil(_t),Rt=_t)},reset:function(){O=!1,ye=null,Me=null,Te=null,be=null,re=null,Ee=null,et=null,Rt=null}}}const a=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,b=!1,g=null,p=null,x=null,v=null,_=null,M=null,y=null,A=new Oe(0,0,0),C=0,w=!1,S=null,T=null,P=null,N=null,B=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2);let X=null,ne={};const me=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),Ve=new At().fromArray(me),Xe=new At().fromArray(ke);function tt(O,ye,Me,Te){const be=new Uint8Array(4),re=s.createTexture();s.bindTexture(O,re),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<Me;Ee++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ye+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return re}const ee={};ee[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),te(s.DEPTH_TEST),r.setFunc(Da),ae(!1),se(Zl),te(s.CULL_FACE),Y(sn);function te(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function he(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function _e(O,ye){return d[O]!==ye?(s.bindFramebuffer(O,ye),d[O]=ye,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ye),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function pe(O,ye){let Me=f,Te=!1;if(O){Me=u.get(ye),Me===void 0&&(Me=[],u.set(ye,Me));const be=O.textures;if(Me.length!==be.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Ee=be.length;re<Ee;re++)Me[re]=s.COLOR_ATTACHMENT0+re;Me.length=be.length,Te=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Te=!0);Te&&s.drawBuffers(Me)}function je(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const rt={[Yn]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[Df]:s.FUNC_REVERSE_SUBTRACT};rt[Nf]=s.MIN,rt[kf]=s.MAX;const ie={[xs]:s.ZERO,[Ff]:s.ONE,[Of]:s.SRC_COLOR,[cc]:s.SRC_ALPHA,[Vf]:s.SRC_ALPHA_SATURATE,[dc]:s.DST_COLOR,[hc]:s.DST_ALPHA,[Bf]:s.ONE_MINUS_SRC_COLOR,[lc]:s.ONE_MINUS_SRC_ALPHA,[Hf]:s.ONE_MINUS_DST_COLOR,[zf]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[Xf]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(O,ye,Me,Te,be,re,Ee,et,Rt,_t){if(O===sn){b===!0&&(he(s.BLEND),b=!1);return}if(b===!1&&(te(s.BLEND),b=!0),O!==Jd){if(O!==g||_t!==w){if((p!==Yn||_!==Yn)&&(s.blendEquation(s.FUNC_ADD),p=Yn,_=Yn),_t)switch(O){case Ia:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ql:s.blendFunc(s.ONE,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ia:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ql:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $l:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}x=null,v=null,M=null,y=null,A.set(0,0,0),C=0,g=O,w=_t}return}be=be||ye,re=re||Me,Ee=Ee||Te,(ye!==p||be!==_)&&(s.blendEquationSeparate(rt[ye],rt[be]),p=ye,_=be),(Me!==x||Te!==v||re!==M||Ee!==y)&&(s.blendFuncSeparate(ie[Me],ie[Te],ie[re],ie[Ee]),x=Me,v=Te,M=re,y=Ee),(et.equals(A)===!1||Rt!==C)&&(s.blendColor(et.r,et.g,et.b,Rt),A.copy(et),C=Rt),g=O,w=!1}function I(O,ye){O.side===Gt?he(s.CULL_FACE):te(s.CULL_FACE);let Me=O.side===_n;ye&&(Me=!Me),ae(Me),O.blending===Ia&&O.transparent===!1?Y(sn):Y(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const Te=O.stencilWrite;o.setTest(Te),Te&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),$(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function se(O){O!==Pf?(te(s.CULL_FACE),O!==T&&(O===Zl?s.cullFace(s.BACK):O===Uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),T=O}function xe(O){O!==P&&(z&&s.lineWidth(O),P=O)}function $(O,ye,Me){O?(te(s.POLYGON_OFFSET_FILL),(N!==ye||B!==Me)&&(s.polygonOffset(ye,Me),N=ye,B=Me)):he(s.POLYGON_OFFSET_FILL)}function ue(O){O?te(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function le(O){O===void 0&&(O=s.TEXTURE0+L-1),X!==O&&(s.activeTexture(O),X=O)}function Se(O,ye,Me){Me===void 0&&(X===null?Me=s.TEXTURE0+L-1:Me=X);let Te=ne[Me];Te===void 0&&(Te={type:void 0,texture:void 0},ne[Me]=Te),(Te.type!==O||Te.texture!==ye)&&(X!==Me&&(s.activeTexture(Me),X=Me),s.bindTexture(O,ye||ee[O]),Te.type=O,Te.texture=ye)}function U(){const O=ne[X];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Q(){try{s.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ce(){try{s.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function we(){try{s.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Ge(){try{s.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ze(){try{s.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function de(){try{s.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function fe(O){Ve.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Ve.copy(O))}function He(O){Xe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Xe.copy(O))}function We(O,ye){let Me=l.get(ye);Me===void 0&&(Me=new WeakMap,l.set(ye,Me));let Te=Me.get(O);Te===void 0&&(Te=s.getUniformBlockIndex(ye,O.name),Me.set(O,Te))}function Ce(O,ye){const Te=l.get(ye).get(O);c.get(ye)!==Te&&(s.uniformBlockBinding(ye,Te,O.__bindingPointIndex),c.set(ye,Te))}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,ne={},d={},u=new WeakMap,f=[],m=null,b=!1,g=null,p=null,x=null,v=null,_=null,M=null,y=null,A=new Oe(0,0,0),C=0,w=!1,S=null,T=null,P=null,N=null,B=null,Ve.set(0,0,s.canvas.width,s.canvas.height),Xe.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:te,disable:he,bindFramebuffer:_e,drawBuffers:pe,useProgram:je,setBlending:Y,setMaterial:I,setFlipSided:ae,setCullFace:se,setLineWidth:xe,setPolygonOffset:$,setScissorTest:ue,activeTexture:le,bindTexture:Se,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:ze,texImage3D:de,updateUBOMapping:We,uniformBlockBinding:Ce,texStorage2D:we,texStorage3D:Ge,texSubImage2D:Q,texSubImage3D:ce,compressedTexSubImage2D:J,compressedTexSubImage3D:Re,scissor:fe,viewport:He,reset:Fe}}function $1(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,E){return f?new OffscreenCanvas(U,E):Us("canvas")}function b(U,E,G){let Q=1;const ce=Se(U);if((ce.width>G||ce.height>G)&&(Q=G/Math.max(ce.width,ce.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const J=Math.floor(Q*ce.width),Re=Math.floor(Q*ce.height);d===void 0&&(d=m(J,Re));const we=E?m(J,Re):d;return we.width=J,we.height=Re,we.getContext("2d").drawImage(U,0,0,J,Re),Je("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+J+"x"+Re+")."),we}else return"data"in U&&Je("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function x(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(U,E,G,Q,ce=!1){if(U!==null){if(s[U]!==void 0)return s[U];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let J=E;if(E===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),E===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){const Re=ce?zr:vt.getTransfer(Q);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Re===Ut?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(U,E){let G;return U?E===null||E===sa||E===Fa?G=s.DEPTH24_STENCIL8:E===Qn?G=s.DEPTH32F_STENCIL8:E===Cs&&(G=s.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sa||E===Fa?G=s.DEPTH_COMPONENT24:E===Qn?G=s.DEPTH_COMPONENT32F:E===Cs&&(G=s.DEPTH_COMPONENT16),G}function M(U,E){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==cn&&U.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function y(U){const E=U.target;E.removeEventListener("dispose",y),C(E),E.isVideoTexture&&h.delete(E)}function A(U){const E=U.target;E.removeEventListener("dispose",A),S(E)}function C(U){const E=n.get(U);if(E.__webglInit===void 0)return;const G=U.source,Q=u.get(G);if(Q){const ce=Q[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(U),Object.keys(Q).length===0&&u.delete(G)}n.remove(U)}function w(U){const E=n.get(U);s.deleteTexture(E.__webglTexture);const G=U.source,Q=u.get(G);delete Q[E.__cacheKey],r.memory.textures--}function S(U){const E=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ce=0;ce<E.__webglFramebuffer[Q].length;ce++)s.deleteFramebuffer(E.__webglFramebuffer[Q][ce]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=U.textures;for(let Q=0,ce=G.length;Q<ce;Q++){const J=n.get(G[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(G[Q])}n.remove(U)}let T=0;function P(){T=0}function N(){const U=T;return U>=i.maxTextures&&Je("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),T+=1,U}function B(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function L(U,E){const G=n.get(U);if(U.isVideoTexture&&ue(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){const Q=U.image;if(Q===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(G,U,E);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function z(U,E){const G=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){ee(G,U,E);return}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function q(U,E){const G=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){ee(G,U,E);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function H(U,E){const G=n.get(U);if(U.version>0&&G.__version!==U.version){te(G,U,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}const X={[In]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Or]:s.MIRRORED_REPEAT},ne={[cn]:s.NEAREST,[Qd]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},me={[hp]:s.NEVER,[gp]:s.ALWAYS,[dp]:s.LESS,[ru]:s.LEQUAL,[up]:s.EQUAL,[mp]:s.GEQUAL,[fp]:s.GREATER,[pp]:s.NOTEQUAL};function ke(U,E){if(E.type===Qn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===Ir||E.magFilter===_s||E.magFilter===li||E.minFilter===vn||E.minFilter===Ir||E.minFilter===_s||E.minFilter===li)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,X[E.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,X[E.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,X[E.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ne[E.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ne[E.minFilter]),E.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==_s&&E.minFilter!==li||E.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ve(U,E){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",y));const Q=E.source;let ce=u.get(Q);ce===void 0&&(ce={},u.set(Q,ce));const J=B(E);if(J!==U.__cacheKey){ce[J]===void 0&&(ce[J]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ce[J].usedTimes++;const Re=ce[U.__cacheKey];Re!==void 0&&(ce[U.__cacheKey].usedTimes--,Re.usedTimes===0&&w(E)),U.__cacheKey=J,U.__webglTexture=ce[J].texture}return G}function Xe(U,E,G){return Math.floor(Math.floor(U/G)/E)}function tt(U,E,G,Q){const J=U.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,Q,E.data);else{J.sort((de,fe)=>de.start-fe.start);let Re=0;for(let de=1;de<J.length;de++){const fe=J[Re],He=J[de],We=fe.start+fe.count,Ce=Xe(He.start,E.width,4),Fe=Xe(fe.start,E.width,4);He.start<=We+1&&Ce===Fe&&Xe(He.start+He.count-1,E.width,4)===Ce?fe.count=Math.max(fe.count,He.start+He.count-fe.start):(++Re,J[Re]=He)}J.length=Re+1;const we=s.getParameter(s.UNPACK_ROW_LENGTH),Ge=s.getParameter(s.UNPACK_SKIP_PIXELS),ze=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let de=0,fe=J.length;de<fe;de++){const He=J[de],We=Math.floor(He.start/4),Ce=Math.ceil(He.count/4),Fe=We%E.width,O=Math.floor(We/E.width),ye=Ce,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Fe,O,ye,Me,G,Q,E.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,we),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,ze)}}function ee(U,E,G){let Q=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=s.TEXTURE_3D);const ce=Ve(U,E),J=E.source;t.bindTexture(Q,U.__webglTexture,s.TEXTURE0+G);const Re=n.get(J);if(J.version!==Re.__version||ce===!0){t.activeTexture(s.TEXTURE0+G);const we=vt.getPrimaries(vt.workingColorSpace),Ge=E.colorSpace===Hi?null:vt.getPrimaries(E.colorSpace),ze=E.colorSpace===Hi||we===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let de=b(E.image,!1,i.maxTextureSize);de=le(E,de);const fe=a.convert(E.format,E.colorSpace),He=a.convert(E.type);let We=v(E.internalFormat,fe,He,E.colorSpace,E.isVideoTexture);ke(Q,E);let Ce;const Fe=E.mipmaps,O=E.isVideoTexture!==!0,ye=Re.__version===void 0||ce===!0,Me=J.dataReady,Te=M(E,de);if(E.isDepthTexture)We=_(E.format===Oa,E.type),ye&&(O?t.texStorage2D(s.TEXTURE_2D,1,We,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,We,de.width,de.height,0,fe,He,null));else if(E.isDataTexture)if(Fe.length>0){O&&ye&&t.texStorage2D(s.TEXTURE_2D,Te,We,Fe[0].width,Fe[0].height);for(let be=0,re=Fe.length;be<re;be++)Ce=Fe[be],O?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,fe,He,Ce.data):t.texImage2D(s.TEXTURE_2D,be,We,Ce.width,Ce.height,0,fe,He,Ce.data);E.generateMipmaps=!1}else O?(ye&&t.texStorage2D(s.TEXTURE_2D,Te,We,de.width,de.height),Me&&tt(E,de,fe,He)):t.texImage2D(s.TEXTURE_2D,0,We,de.width,de.height,0,fe,He,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,We,Fe[0].width,Fe[0].height,de.depth);for(let be=0,re=Fe.length;be<re;be++)if(Ce=Fe[be],E.format!==Cn)if(fe!==null)if(O){if(Me)if(E.layerUpdates.size>0){const Ee=Xh(Ce.width,Ce.height,E.format,E.type);for(const et of E.layerUpdates){const Rt=Ce.data.subarray(et*Ee/Ce.data.BYTES_PER_ELEMENT,(et+1)*Ee/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,et,Ce.width,Ce.height,1,fe,Rt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,de.depth,fe,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,We,Ce.width,Ce.height,de.depth,0,Ce.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,de.depth,fe,He,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,We,Ce.width,Ce.height,de.depth,0,fe,He,Ce.data)}else{O&&ye&&t.texStorage2D(s.TEXTURE_2D,Te,We,Fe[0].width,Fe[0].height);for(let be=0,re=Fe.length;be<re;be++)Ce=Fe[be],E.format!==Cn?fe!==null?O?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,fe,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,be,We,Ce.width,Ce.height,0,Ce.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,fe,He,Ce.data):t.texImage2D(s.TEXTURE_2D,be,We,Ce.width,Ce.height,0,fe,He,Ce.data)}else if(E.isDataArrayTexture)if(O){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,We,de.width,de.height,de.depth),Me)if(E.layerUpdates.size>0){const be=Xh(de.width,de.height,E.format,E.type);for(const re of E.layerUpdates){const Ee=de.data.subarray(re*be/de.data.BYTES_PER_ELEMENT,(re+1)*be/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,fe,He,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,fe,He,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,de.width,de.height,de.depth,0,fe,He,de.data);else if(E.isData3DTexture)O?(ye&&t.texStorage3D(s.TEXTURE_3D,Te,We,de.width,de.height,de.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,fe,He,de.data)):t.texImage3D(s.TEXTURE_3D,0,We,de.width,de.height,de.depth,0,fe,He,de.data);else if(E.isFramebufferTexture){if(ye)if(O)t.texStorage2D(s.TEXTURE_2D,Te,We,de.width,de.height);else{let be=de.width,re=de.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,We,be,re,0,fe,He,null),be>>=1,re>>=1}}else if(Fe.length>0){if(O&&ye){const be=Se(Fe[0]);t.texStorage2D(s.TEXTURE_2D,Te,We,be.width,be.height)}for(let be=0,re=Fe.length;be<re;be++)Ce=Fe[be],O?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,fe,He,Ce):t.texImage2D(s.TEXTURE_2D,be,We,fe,He,Ce);E.generateMipmaps=!1}else if(O){if(ye){const be=Se(de);t.texStorage2D(s.TEXTURE_2D,Te,We,be.width,be.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,He,de)}else t.texImage2D(s.TEXTURE_2D,0,We,fe,He,de);g(E)&&p(Q),Re.__version=J.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function te(U,E,G){if(E.image.length!==6)return;const Q=Ve(U,E),ce=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+G);const J=n.get(ce);if(ce.version!==J.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);const Re=vt.getPrimaries(vt.workingColorSpace),we=E.colorSpace===Hi?null:vt.getPrimaries(E.colorSpace),Ge=E.colorSpace===Hi||Re===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const ze=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,fe=[];for(let re=0;re<6;re++)!ze&&!de?fe[re]=b(E.image[re],!0,i.maxCubemapSize):fe[re]=de?E.image[re].image:E.image[re],fe[re]=le(E,fe[re]);const He=fe[0],We=a.convert(E.format,E.colorSpace),Ce=a.convert(E.type),Fe=v(E.internalFormat,We,Ce,E.colorSpace),O=E.isVideoTexture!==!0,ye=J.__version===void 0||Q===!0,Me=ce.dataReady;let Te=M(E,He);ke(s.TEXTURE_CUBE_MAP,E);let be;if(ze){O&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Fe,He.width,He.height);for(let re=0;re<6;re++){be=fe[re].mipmaps;for(let Ee=0;Ee<be.length;Ee++){const et=be[Ee];E.format!==Cn?We!==null?O?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,et.width,et.height,We,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Fe,et.width,et.height,0,et.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,et.width,et.height,We,Ce,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Fe,et.width,et.height,0,We,Ce,et.data)}}}else{if(be=E.mipmaps,O&&ye){be.length>0&&Te++;const re=Se(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Fe,re.width,re.height)}for(let re=0;re<6;re++)if(de){O?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,fe[re].width,fe[re].height,We,Ce,fe[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Fe,fe[re].width,fe[re].height,0,We,Ce,fe[re].data);for(let Ee=0;Ee<be.length;Ee++){const Rt=be[Ee].image[re].image;O?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,Rt.width,Rt.height,We,Ce,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Fe,Rt.width,Rt.height,0,We,Ce,Rt.data)}}else{O?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,We,Ce,fe[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Fe,We,Ce,fe[re]);for(let Ee=0;Ee<be.length;Ee++){const et=be[Ee];O?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,We,Ce,et.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Fe,We,Ce,et.image[re])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),J.__version=ce.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function he(U,E,G,Q,ce,J){const Re=a.convert(G.format,G.colorSpace),we=a.convert(G.type),Ge=v(G.internalFormat,Re,we,G.colorSpace),ze=n.get(E),de=n.get(G);if(de.__renderTarget=E,!ze.__hasExternalTextures){const fe=Math.max(1,E.width>>J),He=Math.max(1,E.height>>J);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,J,Ge,fe,He,E.depth,0,Re,we,null):t.texImage2D(ce,J,Ge,fe,He,0,Re,we,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),$(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ce,de.__webglTexture,0,xe(E)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ce,de.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(U,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,U),E.depthBuffer){const Q=E.depthTexture,ce=Q&&Q.isDepthTexture?Q.type:null,J=_(E.stencilBuffer,ce),Re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=xe(E);$(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,J,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,U)}else{const Q=E.textures;for(let ce=0;ce<Q.length;ce++){const J=Q[ce],Re=a.convert(J.format,J.colorSpace),we=a.convert(J.type),Ge=v(J.internalFormat,Re,we,J.colorSpace),ze=xe(E);G&&$(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Ge,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze,Ge,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ge,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),L(E.depthTexture,0);const ce=Q.__webglTexture,J=xe(E);if(E.depthTexture.format===Rs)$(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(E.depthTexture.format===Oa)$(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function je(U){const E=n.get(U),G=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const Q=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",ce)};Q.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=Q}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Q=U.texture.mipmaps;Q&&Q.length>0?pe(E.__webglFramebuffer[0],U):pe(E.__webglFramebuffer,U)}else if(G){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=s.createRenderbuffer(),_e(E.__webglDepthbuffer[Q],U,!1);else{const ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,J)}}else{const Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),_e(E.__webglDepthbuffer,U,!1);else{const ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(U,E,G){const Q=n.get(U);E!==void 0&&he(Q.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&je(U)}function ie(U){const E=U.texture,G=n.get(U),Q=n.get(E);U.addEventListener("dispose",A);const ce=U.textures,J=U.isWebGLCubeRenderTarget===!0,Re=ce.length>1;if(Re||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=E.version,r.memory.textures++),J){G.__webglFramebuffer=[];for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[we]=[];for(let Ge=0;Ge<E.mipmaps.length;Ge++)G.__webglFramebuffer[we][Ge]=s.createFramebuffer()}else G.__webglFramebuffer[we]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let we=0;we<E.mipmaps.length;we++)G.__webglFramebuffer[we]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Re)for(let we=0,Ge=ce.length;we<Ge;we++){const ze=n.get(ce[we]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),r.memory.textures++)}if(U.samples>0&&$(U)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){const Ge=ce[we];G.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[we]);const ze=a.convert(Ge.format,Ge.colorSpace),de=a.convert(Ge.type),fe=v(Ge.internalFormat,ze,de,Ge.colorSpace,U.isXRRenderTarget===!0),He=xe(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,fe,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,G.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ke(s.TEXTURE_CUBE_MAP,E);for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ge=0;Ge<E.mipmaps.length;Ge++)he(G.__webglFramebuffer[we][Ge],U,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge);else he(G.__webglFramebuffer[we],U,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let we=0,Ge=ce.length;we<Ge;we++){const ze=ce[we],de=n.get(ze);let fe=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,de.__webglTexture),ke(fe,ze),he(G.__webglFramebuffer,U,ze,s.COLOR_ATTACHMENT0+we,fe,0),g(ze)&&p(fe)}t.unbindTexture()}else{let we=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,Q.__webglTexture),ke(we,E),E.mipmaps&&E.mipmaps.length>0)for(let Ge=0;Ge<E.mipmaps.length;Ge++)he(G.__webglFramebuffer[Ge],U,E,s.COLOR_ATTACHMENT0,we,Ge);else he(G.__webglFramebuffer,U,E,s.COLOR_ATTACHMENT0,we,0);g(E)&&p(we),t.unbindTexture()}U.depthBuffer&&je(U)}function Y(U){const E=U.textures;for(let G=0,Q=E.length;G<Q;G++){const ce=E[G];if(g(ce)){const J=x(U),Re=n.get(ce).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}const I=[],ae=[];function se(U){if(U.samples>0){if($(U)===!1){const E=U.textures,G=U.width,Q=U.height;let ce=s.COLOR_BUFFER_BIT;const J=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(U),we=E.length>1;if(we)for(let ze=0;ze<E.length;ze++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ge=U.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ze=0;ze<E.length;ze++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),we){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]);const de=n.get(E[ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,ce,s.NEAREST),c===!0&&(I.length=0,ae.length=0,I.push(s.COLOR_ATTACHMENT0+ze),U.depthBuffer&&U.resolveDepthBuffer===!1&&(I.push(J),ae.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let ze=0;ze<E.length;ze++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]);const de=n.get(E[ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const E=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function xe(U){return Math.min(i.maxSamples,U.samples)}function $(U){const E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ue(U){const E=r.render.frame;h.get(U)!==E&&(h.set(U,E),U.update())}function le(U,E){const G=U.colorSpace,Q=U.format,ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==yn&&G!==Hi&&(vt.getTransfer(G)===Ut?(Q!==Cn||ce!==Pn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",G)),E}function Se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=rt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=he,this.useMultisampledRTT=$}function ev(s,e){function t(n,i=Hi){let a;const r=vt.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$d)return s.BYTE;if(n===eu)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===pl)return s.INT;if(n===sa)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===iu)return s.ALPHA;if(n===au)return s.RGB;if(n===Cn)return s.RGBA;if(n===Rs)return s.DEPTH_COMPONENT;if(n===Oa)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===xl)return s.RED_INTEGER;if(n===vl)return s.RG;if(n===_l)return s.RG_INTEGER;if(n===yl)return s.RGBA_INTEGER;if(n===Pr||n===Ur||n===Lr||n===Dr)if(r===Ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Pr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Pr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Mc||n===Sc||n===wc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===yc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Tc||n===Ec)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ac||n===Tc)return r===Ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ec)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Rc||n===Ic||n===Pc||n===Uc||n===Lc||n===Dc||n===Nc||n===kc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Cc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Gc||n===jc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Vc)return r===Ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Wc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`;class iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new rn({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class av extends oa{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const b=typeof XRWebGLBinding<"u",g=new iv,p={},x=t.getContextAttributes();let v=null,_=null;const M=[],y=[],A=new ve;let C=null;const w=new xn;w.viewport=new At;const S=new xn;S.viewport=new At;const T=[w,S],P=new hm;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let te=M[ee];return te===void 0&&(te=new Do,M[ee]=te),te.getTargetRaySpace()},this.getControllerGrip=function(ee){let te=M[ee];return te===void 0&&(te=new Do,M[ee]=te),te.getGripSpace()},this.getHand=function(ee){let te=M[ee];return te===void 0&&(te=new Do,M[ee]=te),te.getHandSpace()};function L(ee){const te=y.indexOf(ee.inputSource);if(te===-1)return;const he=M[te];he!==void 0&&(he.update(ee.inputSource,ee.frame,l||r),he.dispatchEvent({type:ee.type,data:ee.inputSource}))}function z(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let ee=0;ee<M.length;ee++){const te=y[ee];te!==null&&(y[ee]=null,M[ee].disconnect(te))}N=null,B=null,g.reset();for(const ee in p)delete p[ee];e.setRenderTarget(v),f=null,u=null,d=null,i=null,_=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,_e=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Oa:Rs,_e=x.stencil?Fa:sa);const je={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(je),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Un(u.textureWidth,u.textureHeight,{format:Cn,type:Pn,depthTexture:new Qr(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Un(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(ee){for(let te=0;te<ee.removed.length;te++){const he=ee.removed[te],_e=y.indexOf(he);_e>=0&&(y[_e]=null,M[_e].disconnect(he))}for(let te=0;te<ee.added.length;te++){const he=ee.added[te];let _e=y.indexOf(he);if(_e===-1){for(let je=0;je<M.length;je++)if(je>=y.length){y.push(he),_e=je;break}else if(y[je]===null){y[je]=he,_e=je;break}if(_e===-1)break}const pe=M[_e];pe&&pe.connect(he)}}const H=new D,X=new D;function ne(ee,te,he){H.setFromMatrixPosition(te.matrixWorld),X.setFromMatrixPosition(he.matrixWorld);const _e=H.distanceTo(X),pe=te.projectionMatrix.elements,je=he.projectionMatrix.elements,rt=pe[14]/(pe[10]-1),ie=pe[14]/(pe[10]+1),Y=(pe[9]+1)/pe[5],I=(pe[9]-1)/pe[5],ae=(pe[8]-1)/pe[0],se=(je[8]+1)/je[0],xe=rt*ae,$=rt*se,ue=_e/(-ae+se),le=ue*-ae;if(te.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(le),ee.translateZ(ue),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),pe[10]===-1)ee.projectionMatrix.copy(te.projectionMatrix),ee.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Se=rt+ue,U=ie+ue,E=xe-le,G=$+(_e-le),Q=Y*ie/U*Se,ce=I*ie/U*Se;ee.projectionMatrix.makePerspective(E,G,Q,ce,Se,U),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function me(ee,te){te===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(te.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let te=ee.near,he=ee.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(he=g.depthFar)),P.near=S.near=w.near=te,P.far=S.far=w.far=he,(N!==P.near||B!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,B=P.far),P.layers.mask=ee.layers.mask|6,w.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;const _e=ee.parent,pe=P.cameras;me(P,_e);for(let je=0;je<pe.length;je++)me(pe[je],_e);pe.length===2?ne(P,w,S):P.projectionMatrix.copy(w.projectionMatrix),ke(ee,P,_e)};function ke(ee,te,he){he===null?ee.matrix.copy(te.matrixWorld):(ee.matrix.copy(he.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(te.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(te.projectionMatrix),ee.projectionMatrixInverse.copy(te.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ba*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(ee){return p[ee]};let Ve=null;function Xe(ee,te){if(h=te.getViewerPose(l||r),m=te,h!==null){const he=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let _e=!1;he.length!==P.cameras.length&&(P.cameras.length=0,_e=!0);for(let ie=0;ie<he.length;ie++){const Y=he[ie];let I=null;if(f!==null)I=f.getViewport(Y);else{const se=d.getViewSubImage(u,Y);I=se.viewport,ie===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let ae=T[ie];ae===void 0&&(ae=new xn,ae.layers.enable(ie),ae.viewport=new At,T[ie]=ae),ae.matrix.fromArray(Y.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Y.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(I.x,I.y,I.width,I.height),ie===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_e===!0&&P.cameras.push(ae)}const pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){d=n.getBinding();const ie=d.getDepthInformation(he[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,i.renderState)}if(pe&&pe.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ie=0;ie<he.length;ie++){const Y=he[ie].camera;if(Y){let I=p[Y];I||(I=new vu,p[Y]=I);const ae=d.getCameraImage(Y);I.sourceTexture=ae}}}}for(let he=0;he<M.length;he++){const _e=y[he],pe=M[he];_e!==null&&pe!==void 0&&pe.update(_e,te,l||r)}Ve&&Ve(ee,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const tt=new Nu;tt.setAnimationLoop(Xe),this.setAnimationLoop=function(ee){Ve=ee},this.dispose=function(){}}}const ea=new ni,sv=new $e;function rv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,uu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),b(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,ea.copy(_),ea.x*=-1,ea.y*=-1,ea.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),g.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(ea)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ov(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=i[x.id];_===void 0&&(m(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",g));const M=v.program;n.updateUBOMapping(x,M);const y=e.render.frame;a[x.id]!==y&&(u(x),a[x.id]=y)}function h(x){const v=d();x.__bindingPointIndex=v;const _=s.createBuffer(),M=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function d(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const v=i[x.id],_=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let y=0,A=_.length;y<A;y++){const C=Array.isArray(_[y])?_[y]:[_[y]];for(let w=0,S=C.length;w<S;w++){const T=C[w];if(f(T,y,w,M)===!0){const P=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let B=0;for(let L=0;L<N.length;L++){const z=N[L],q=b(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,P+B,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,v,_,M){const y=x.value,A=v+"_"+_;if(M[A]===void 0)return typeof y=="number"||typeof y=="boolean"?M[A]=y:M[A]=y.clone(),!0;{const C=M[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return M[A]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function m(x){const v=x.uniforms;let _=0;const M=16;for(let A=0,C=v.length;A<C;A++){const w=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,T=w.length;S<T;S++){const P=w[S],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,L=N.length;B<L;B++){const z=N[B],q=b(z),H=_%M,X=H%q.boundary,ne=H+X;_+=X,ne!==0&&M-ne<q.storage&&(_+=M-ne),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=q.storage}}}const y=_%M;return y>0&&(_+=M-y),x.__size=_,x.__cache={},this}function b(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Je("WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){const v=x.target;v.removeEventListener("dispose",g);const _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete a[v.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},a={}}return{bind:c,update:l,dispose:p}}const cv=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Mi=null;function lv(){return Mi===null&&(Mi=new Bs(cv,32,32,vl,ti),Mi.minFilter=vn,Mi.magFilter=vn,Mi.wrapS=ci,Mi.wrapT=ci,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class hv{constructor(e={}){const{canvas:t=bp(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Set([yl,_l,xl]),b=new Set([Pn,sa,Cs,Fa,ml,gl]),g=new Uint32Array(4),p=new Int32Array(4);let x=null,v=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=zt;let C=0,w=0,S=null,T=-1,P=null;const N=new At,B=new At;let L=null;const z=new Oe(0);let q=0,H=t.width,X=t.height,ne=1,me=null,ke=null;const Ve=new At(0,0,H,X),Xe=new At(0,0,H,X);let tt=!1;const ee=new Il;let te=!1,he=!1;const _e=new $e,pe=new D,je=new At,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Y(){return S===null?ne:1}let I=n;function ae(R,j){return t.getContext(R,j)}try{const R={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),I===null){const j="webgl2";if(I=ae(j,R),I===null)throw ae(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let se,xe,$,ue,le,Se,U,E,G,Q,ce,J,Re,we,Ge,ze,de,fe,He,We,Ce,Fe,O,ye;function Me(){se=new xx(I),se.init(),Fe=new ev(I,se),xe=new lx(I,se,e,Fe),$=new Q1(I,se),xe.reversedDepthBuffer&&u&&$.buffers.depth.setReversed(!0),ue=new yx(I),le=new B1,Se=new $1(I,se,$,le,xe,Fe,ue),U=new dx(y),E=new bx(y),G=new Am(I),O=new ox(I,G),Q=new vx(I,G,ue,O),ce=new Sx(I,Q,G,ue),He=new Mx(I,xe,Se),ze=new hx(le),J=new O1(y,U,E,se,xe,O,ze),Re=new rv(y,le),we=new H1,Ge=new q1(se),fe=new rx(y,U,E,$,ce,f,c),de=new J1(y,ce,xe),ye=new ov(I,ue,xe,$),We=new cx(I,se,ue),Ce=new _x(I,se,ue),ue.programs=J.programs,y.capabilities=xe,y.extensions=se,y.properties=le,y.renderLists=we,y.shadowMap=de,y.state=$,y.info=ue}Me();const Te=new av(y,I);this.xr=Te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(H,X,!1))},this.getSize=function(R){return R.set(H,X)},this.setSize=function(R,j,Z=!0){if(Te.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,X=j,t.width=Math.floor(R*ne),t.height=Math.floor(j*ne),Z===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(H*ne,X*ne).floor()},this.setDrawingBufferSize=function(R,j,Z){H=R,X=j,ne=Z,t.width=Math.floor(R*Z),t.height=Math.floor(j*Z),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(Ve)},this.setViewport=function(R,j,Z,K){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,j,Z,K),$.viewport(N.copy(Ve).multiplyScalar(ne).round())},this.getScissor=function(R){return R.copy(Xe)},this.setScissor=function(R,j,Z,K){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,j,Z,K),$.scissor(B.copy(Xe).multiplyScalar(ne).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(R){$.setScissorTest(tt=R)},this.setOpaqueSort=function(R){me=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,Z=!0){let K=0;if(R){let W=!1;if(S!==null){const Ae=S.texture.format;W=m.has(Ae)}if(W){const Ae=S.texture.type,De=b.has(Ae),Be=fe.getClearColor(),Ne=fe.getClearAlpha(),Ke=Be.r,Qe=Be.g,qe=Be.b;De?(g[0]=Ke,g[1]=Qe,g[2]=qe,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(p[0]=Ke,p[1]=Qe,p[2]=qe,p[3]=Ne,I.clearBufferiv(I.COLOR,0,p))}else K|=I.COLOR_BUFFER_BIT}j&&(K|=I.DEPTH_BUFFER_BIT),Z&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),fe.dispose(),we.dispose(),Ge.dispose(),le.dispose(),U.dispose(),E.dispose(),ce.dispose(),O.dispose(),ye.dispose(),J.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",$a),Te.removeEventListener("sessionend",Wi),mi.stop()};function be(R){R.preventDefault(),Vr("WebGLRenderer: Context Lost."),A=!0}function re(){Vr("WebGLRenderer: Context Restored."),A=!1;const R=ue.autoReset,j=de.enabled,Z=de.autoUpdate,K=de.needsUpdate,W=de.type;Me(),ue.autoReset=R,de.enabled=j,de.autoUpdate=Z,de.needsUpdate=K,de.type=W}function Ee(R){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const j=R.target;j.removeEventListener("dispose",et),Rt(j)}function Rt(R){_t(R),le.remove(R)}function _t(R){const j=le.get(R).programs;j!==void 0&&(j.forEach(function(Z){J.releaseProgram(Z)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,Z,K,W,Ae){j===null&&(j=rt);const De=W.isMesh&&W.matrixWorld.determinant()<0,Be=qs(R,j,Z,K,W);$.setMaterial(K,De);let Ne=Z.index,Ke=1;if(K.wireframe===!0){if(Ne=Q.getWireframeAttribute(Z),Ne===void 0)return;Ke=2}const Qe=Z.drawRange,qe=Z.attributes.position;let dt=Qe.start*Ke,wt=(Qe.start+Qe.count)*Ke;Ae!==null&&(dt=Math.max(dt,Ae.start*Ke),wt=Math.min(wt,(Ae.start+Ae.count)*Ke)),Ne!==null?(dt=Math.max(dt,0),wt=Math.min(wt,Ne.count)):qe!=null&&(dt=Math.max(dt,0),wt=Math.min(wt,qe.count));const ut=wt-dt;if(ut<0||ut===1/0)return;O.setup(W,K,Be,Z,Ne);let Ft,It=We;if(Ne!==null&&(Ft=G.get(Ne),It=Ce,It.setIndex(Ft)),W.isMesh)K.wireframe===!0?($.setLineWidth(K.wireframeLinewidth*Y()),It.setMode(I.LINES)):It.setMode(I.TRIANGLES);else if(W.isLine){let Ze=K.linewidth;Ze===void 0&&(Ze=1),$.setLineWidth(Ze*Y()),W.isLineSegments?It.setMode(I.LINES):W.isLineLoop?It.setMode(I.LINE_LOOP):It.setMode(I.LINE_STRIP)}else W.isPoints?It.setMode(I.POINTS):W.isSprite&&It.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ls("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))It.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ze=W._multiDrawStarts,kt=W._multiDrawCounts,bt=W._multiDrawCount,F=Ne?G.get(Ne).bytesPerElement:1,ge=le.get(K).currentProgram.getUniforms();for(let Le=0;Le<bt;Le++)ge.setValue(I,"_gl_DrawID",Le),It.render(Ze[Le]/F,kt[Le])}else if(W.isInstancedMesh)It.renderInstances(dt,ut,W.count);else if(Z.isInstancedBufferGeometry){const Ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,kt=Math.min(Z.instanceCount,Ze);It.renderInstances(dt,ut,kt)}else It.render(dt,ut)};function an(R,j,Z){R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Nn(R,j,Z),R.side=Ii,R.needsUpdate=!0,Nn(R,j,Z),R.side=Gt):Nn(R,j,Z)}this.compile=function(R,j,Z=null){Z===null&&(Z=R),v=Ge.get(Z),v.init(j),M.push(v),Z.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),R!==Z&&R.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const K=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){const Be=Ae[De];an(Be,Z,W),K.add(Be)}else an(Ae,Z,W),K.add(Ae)}),v=M.pop(),K},this.compileAsync=function(R,j,Z=null){const K=this.compile(R,j,Z);return new Promise(W=>{function Ae(){if(K.forEach(function(De){le.get(De).currentProgram.isReady()&&K.delete(De)}),K.size===0){W(R);return}setTimeout(Ae,10)}se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Vt=null;function Sn(R){Vt&&Vt(R)}function $a(){mi.stop()}function Wi(){mi.start()}const mi=new Nu;mi.setAnimationLoop(Sn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){Vt=R,Te.setAnimationLoop(R),R===null?mi.stop():mi.start()},Te.addEventListener("sessionstart",$a),Te.addEventListener("sessionend",Wi),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(j),j=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,S),v=Ge.get(R,M.length),v.init(j),M.push(v),_e.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ee.setFromProjectionMatrix(_e,$n,j.reversedDepth),he=this.localClippingEnabled,te=ze.init(this.clippingPlanes,he),x=we.get(R,_.length),x.init(),_.push(x),Te.enabled===!0&&Te.isPresenting===!0){const Ae=y.xr.getDepthSensingMesh();Ae!==null&&Pi(Ae,j,-1/0,y.sortObjects)}Pi(R,j,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(me,ke),ie=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ie&&fe.addToRenderList(x,R),this.info.render.frame++,te===!0&&ze.beginShadows();const Z=v.state.shadowsArray;de.render(Z,R,j),te===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=x.opaque,W=x.transmissive;if(v.setupLights(),j.isArrayCamera){const Ae=j.cameras;if(W.length>0)for(let De=0,Be=Ae.length;De<Be;De++){const Ne=Ae[De];ai(K,W,R,Ne)}ie&&fe.render(R);for(let De=0,Be=Ae.length;De<Be;De++){const Ne=Ae[De];Xi(x,R,Ne,Ne.viewport)}}else W.length>0&&ai(K,W,R,j),ie&&fe.render(R),Xi(x,R,j);S!==null&&w===0&&(Se.updateMultisampleRenderTarget(S),Se.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(y,R,j),O.resetDefaultState(),T=-1,P=null,M.pop(),M.length>0?(v=M[M.length-1],te===!0&&ze.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Pi(R,j,Z,K){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){K&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const De=ce.update(R),Be=R.material;Be.visible&&x.push(R,De,Be,Z,je.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const De=ce.update(R),Be=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),je.copy(De.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Be)){const Ne=De.groups;for(let Ke=0,Qe=Ne.length;Ke<Qe;Ke++){const qe=Ne[Ke],dt=Be[qe.materialIndex];dt&&dt.visible&&x.push(R,De,dt,Z,je.z,qe)}}else Be.visible&&x.push(R,De,Be,Z,je.z,null)}}const Ae=R.children;for(let De=0,Be=Ae.length;De<Be;De++)Pi(Ae[De],j,Z,K)}function Xi(R,j,Z,K){const{opaque:W,transmissive:Ae,transparent:De}=R;v.setupLightsView(Z),te===!0&&ze.setGlobalState(y.clippingPlanes,Z),K&&$.viewport(N.copy(K)),W.length>0&&qi(W,j,Z),Ae.length>0&&qi(Ae,j,Z),De.length>0&&qi(De,j,Z),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ai(R,j,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[K.id]===void 0&&(v.state.transmissionRenderTarget[K.id]=new Un(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ti:Pn,minFilter:li,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const Ae=v.state.transmissionRenderTarget[K.id],De=K.viewport||N;Ae.setSize(De.z*y.transmissionResolutionScale,De.w*y.transmissionResolutionScale);const Be=y.getRenderTarget(),Ne=y.getActiveCubeFace(),Ke=y.getActiveMipmapLevel();y.setRenderTarget(Ae),y.getClearColor(z),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),ie&&fe.render(Z);const Qe=y.toneMapping;y.toneMapping=Ci;const qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),te===!0&&ze.setGlobalState(y.clippingPlanes,K),qi(R,Z,K),Se.updateMultisampleRenderTarget(Ae),Se.updateRenderTargetMipmap(Ae),se.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let wt=0,ut=j.length;wt<ut;wt++){const Ft=j[wt],{object:It,geometry:Ze,material:kt,group:bt}=Ft;if(kt.side===Gt&&It.layers.test(K.layers)){const F=kt.side;kt.side=_n,kt.needsUpdate=!0,ca(It,Z,K,Ze,kt,bt),kt.side=F,kt.needsUpdate=!0,dt=!0}}dt===!0&&(Se.updateMultisampleRenderTarget(Ae),Se.updateRenderTargetMipmap(Ae))}y.setRenderTarget(Be,Ne,Ke),y.setClearColor(z,q),qe!==void 0&&(K.viewport=qe),y.toneMapping=Qe}function qi(R,j,Z){const K=j.isScene===!0?j.overrideMaterial:null;for(let W=0,Ae=R.length;W<Ae;W++){const De=R[W],{object:Be,geometry:Ne,group:Ke}=De;let Qe=De.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),Be.layers.test(Z.layers)&&ca(Be,j,Z,Ne,Qe,Ke)}}function ca(R,j,Z,K,W,Ae){R.onBeforeRender(y,j,Z,K,W,Ae),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,j,Z,K,R,Ae),W.transparent===!0&&W.side===Gt&&W.forceSinglePass===!1?(W.side=_n,W.needsUpdate=!0,y.renderBufferDirect(Z,j,K,W,R,Ae),W.side=Ii,W.needsUpdate=!0,y.renderBufferDirect(Z,j,K,W,R,Ae),W.side=Gt):y.renderBufferDirect(Z,j,K,W,R,Ae),R.onAfterRender(y,j,Z,K,W,Ae)}function Nn(R,j,Z){j.isScene!==!0&&(j=rt);const K=le.get(R),W=v.state.lights,Ae=v.state.shadowsArray,De=W.state.version,Be=J.getParameters(R,W.state,Ae,j,Z),Ne=J.getProgramCacheKey(Be);let Ke=K.programs;K.environment=R.isMeshStandardMaterial?j.environment:null,K.fog=j.fog,K.envMap=(R.isMeshStandardMaterial?E:U).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",et),Ke=new Map,K.programs=Ke);let Qe=Ke.get(Ne);if(Qe!==void 0){if(K.currentProgram===Qe&&K.lightsStateVersion===De)return Yi(R,Be),Qe}else Be.uniforms=J.getUniforms(R),R.onBeforeCompile(Be,y),Qe=J.acquireProgram(Be,Ne),Ke.set(Ne,Qe),K.uniforms=Be.uniforms;const qe=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=ze.uniform),Yi(R,Be),K.needsLights=ro(R),K.lightsStateVersion=De,K.needsLights&&(qe.ambientLightColor.value=W.state.ambient,qe.lightProbe.value=W.state.probe,qe.directionalLights.value=W.state.directional,qe.directionalLightShadows.value=W.state.directionalShadow,qe.spotLights.value=W.state.spot,qe.spotLightShadows.value=W.state.spotShadow,qe.rectAreaLights.value=W.state.rectArea,qe.ltc_1.value=W.state.rectAreaLTC1,qe.ltc_2.value=W.state.rectAreaLTC2,qe.pointLights.value=W.state.point,qe.pointLightShadows.value=W.state.pointShadow,qe.hemisphereLights.value=W.state.hemi,qe.directionalShadowMap.value=W.state.directionalShadowMap,qe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qe.spotShadowMap.value=W.state.spotShadowMap,qe.spotLightMatrix.value=W.state.spotLightMatrix,qe.spotLightMap.value=W.state.spotLightMap,qe.pointShadowMap.value=W.state.pointShadowMap,qe.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=Qe,K.uniformsList=null,Qe}function es(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Nr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Yi(R,j){const Z=le.get(R);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}function qs(R,j,Z,K,W){j.isScene!==!0&&(j=rt),Se.resetTextureUnits();const Ae=j.fog,De=K.isMeshStandardMaterial?j.environment:null,Be=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:yn,Ne=(K.isMeshStandardMaterial?E:U).get(K.envMap||De),Ke=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,wt=!!Z.morphAttributes.color;let ut=Ci;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ut=y.toneMapping);const Ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=Ft!==void 0?Ft.length:0,Ze=le.get(K),kt=v.state.lights;if(te===!0&&(he===!0||R!==P)){const Wt=R===P&&K.id===T;ze.setState(K,R,Wt)}let bt=!1;K.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==kt.state.version||Ze.outputColorSpace!==Be||W.isBatchedMesh&&Ze.batching===!1||!W.isBatchedMesh&&Ze.batching===!0||W.isBatchedMesh&&Ze.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ze.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ze.instancing===!1||!W.isInstancedMesh&&Ze.instancing===!0||W.isSkinnedMesh&&Ze.skinning===!1||!W.isSkinnedMesh&&Ze.skinning===!0||W.isInstancedMesh&&Ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ze.instancingMorph===!1&&W.morphTexture!==null||Ze.envMap!==Ne||K.fog===!0&&Ze.fog!==Ae||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ze.numPlanes||Ze.numIntersection!==ze.numIntersection)||Ze.vertexAlphas!==Ke||Ze.vertexTangents!==Qe||Ze.morphTargets!==qe||Ze.morphNormals!==dt||Ze.morphColors!==wt||Ze.toneMapping!==ut||Ze.morphTargetsCount!==It)&&(bt=!0):(bt=!0,Ze.__version=K.version);let F=Ze.currentProgram;bt===!0&&(F=Nn(K,j,W));let ge=!1,Le=!1,st=!1;const Ie=F.getUniforms(),it=Ze.uniforms;if($.useProgram(F.program)&&(ge=!0,Le=!0,st=!0),K.id!==T&&(T=K.id,Le=!0),ge||P!==R){$.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ie.setValue(I,"projectionMatrix",R.projectionMatrix),Ie.setValue(I,"viewMatrix",R.matrixWorldInverse);const Xt=Ie.map.cameraPosition;Xt!==void 0&&Xt.setValue(I,pe.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&Ie.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),P!==R&&(P=R,Le=!0,st=!0)}if(W.isSkinnedMesh){Ie.setOptional(I,W,"bindMatrix"),Ie.setOptional(I,W,"bindMatrixInverse");const Wt=W.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ie.setValue(I,"boneTexture",Wt.boneTexture,Se))}W.isBatchedMesh&&(Ie.setOptional(I,W,"batchingTexture"),Ie.setValue(I,"batchingTexture",W._matricesTexture,Se),Ie.setOptional(I,W,"batchingIdTexture"),Ie.setValue(I,"batchingIdTexture",W._indirectTexture,Se),Ie.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Ie.setValue(I,"batchingColorTexture",W._colorsTexture,Se));const Et=Z.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&He.update(W,Z,F),(Le||Ze.receiveShadow!==W.receiveShadow)&&(Ze.receiveShadow=W.receiveShadow,Ie.setValue(I,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(it.envMap.value=Ne,it.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&j.environment!==null&&(it.envMapIntensity.value=j.environmentIntensity),it.dfgLUT!==void 0&&(it.dfgLUT.value=lv()),Le&&(Ie.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&Ys(it,st),Ae&&K.fog===!0&&Re.refreshFogUniforms(it,Ae),Re.refreshMaterialUniforms(it,K,ne,X,v.state.transmissionRenderTarget[R.id]),Nr.upload(I,es(Ze),it,Se)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Nr.upload(I,es(Ze),it,Se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(I,"center",W.center),Ie.setValue(I,"modelViewMatrix",W.modelViewMatrix),Ie.setValue(I,"normalMatrix",W.normalMatrix),Ie.setValue(I,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Wt=K.uniformsGroups;for(let Xt=0,Bt=Wt.length;Xt<Bt;Xt++){const qt=Wt[Xt];ye.update(qt,F),ye.bind(qt,F)}}return F}function Ys(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function ro(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,j,Z){const K=le.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),le.get(R.texture).__webglTexture=j,le.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const Z=le.get(R);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};const si=I.createFramebuffer();this.setRenderTarget=function(R,j=0,Z=0){S=R,C=j,w=Z;let K=!0,W=null,Ae=!1,De=!1;if(R){const Ne=le.get(R);if(Ne.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Ne.__webglFramebuffer===void 0)Se.setupRenderTarget(R);else if(Ne.__hasExternalTextures)Se.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const qe=R.depthTexture;if(Ne.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(R.width!==qe.image.width||R.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(R)}}const Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(De=!0);const Qe=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[j])?W=Qe[j][Z]:W=Qe[j],Ae=!0):R.samples>0&&Se.useMultisampledRTT(R)===!1?W=le.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[Z]:W=Qe,N.copy(R.viewport),B.copy(R.scissor),L=R.scissorTest}else N.copy(Ve).multiplyScalar(ne).floor(),B.copy(Xe).multiplyScalar(ne).floor(),L=tt;if(Z!==0&&(W=si),$.bindFramebuffer(I.FRAMEBUFFER,W)&&K&&$.drawBuffers(R,W),$.viewport(N),$.scissor(B),$.setScissorTest(L),Ae){const Ne=le.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,Z)}else if(De){const Ne=j;for(let Ke=0;Ke<R.textures.length;Ke++){const Qe=le.get(R.textures[Ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ke,Qe.__webglTexture,Z,Ne)}}else if(R!==null&&Z!==0){const Ne=le.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,Z)}T=-1},this.readRenderTargetPixels=function(R,j,Z,K,W,Ae,De,Be=0){if(!(R&&R.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){$.bindFramebuffer(I.FRAMEBUFFER,Ne);try{const Ke=R.textures[Be],Qe=Ke.format,qe=Ke.type;if(!xe.textureFormatReadable(Qe)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(qe)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-K&&Z>=0&&Z<=R.height-W&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be),I.readPixels(j,Z,K,W,Fe.convert(Qe),Fe.convert(qe),Ae))}finally{const Ke=S!==null?le.get(S).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,j,Z,K,W,Ae,De,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(j>=0&&j<=R.width-K&&Z>=0&&Z<=R.height-W){$.bindFramebuffer(I.FRAMEBUFFER,Ne);const Ke=R.textures[Be],Qe=Ke.format,qe=Ke.type;if(!xe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.bufferData(I.PIXEL_PACK_BUFFER,Ae.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be),I.readPixels(j,Z,K,W,Fe.convert(Qe),Fe.convert(qe),0);const wt=S!==null?le.get(S).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,wt);const ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xp(I,ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ae),I.deleteBuffer(dt),I.deleteSync(ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,Z=0){const K=Math.pow(2,-Z),W=Math.floor(R.image.width*K),Ae=Math.floor(R.image.height*K),De=j!==null?j.x:0,Be=j!==null?j.y:0;Se.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,De,Be,W,Ae),$.unbindTexture()};const Ks=I.createFramebuffer(),Ui=I.createFramebuffer();this.copyTextureToTexture=function(R,j,Z=null,K=null,W=0,Ae=null){Ae===null&&(W!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=W,W=0):Ae=0);let De,Be,Ne,Ke,Qe,qe,dt,wt,ut;const Ft=R.isCompressedTexture?R.mipmaps[Ae]:R.image;if(Z!==null)De=Z.max.x-Z.min.x,Be=Z.max.y-Z.min.y,Ne=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,Qe=Z.min.y,qe=Z.isBox3?Z.min.z:0;else{const Et=Math.pow(2,-W);De=Math.floor(Ft.width*Et),Be=Math.floor(Ft.height*Et),R.isDataArrayTexture?Ne=Ft.depth:R.isData3DTexture?Ne=Math.floor(Ft.depth*Et):Ne=1,Ke=0,Qe=0,qe=0}K!==null?(dt=K.x,wt=K.y,ut=K.z):(dt=0,wt=0,ut=0);const It=Fe.convert(j.format),Ze=Fe.convert(j.type);let kt;j.isData3DTexture?(Se.setTexture3D(j,0),kt=I.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Se.setTexture2DArray(j,0),kt=I.TEXTURE_2D_ARRAY):(Se.setTexture2D(j,0),kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);const bt=I.getParameter(I.UNPACK_ROW_LENGTH),F=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ge=I.getParameter(I.UNPACK_SKIP_PIXELS),Le=I.getParameter(I.UNPACK_SKIP_ROWS),st=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);const Ie=R.isDataArrayTexture||R.isData3DTexture,it=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const Et=le.get(R),Wt=le.get(j),Xt=le.get(Et.__renderTarget),Bt=le.get(Wt.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,Xt.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)Ie&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(R).__webglTexture,W,qe+qt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(j).__webglTexture,Ae,ut+qt)),I.blitFramebuffer(Ke,Qe,De,Be,dt,wt,De,Be,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||le.has(R)){const Et=le.get(R),Wt=le.get(j);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ks),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ui);for(let Xt=0;Xt<Ne;Xt++)Ie?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,W,qe+Xt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,W),it?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,Ae,ut+Xt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,Ae),W!==0?I.blitFramebuffer(Ke,Qe,De,Be,dt,wt,De,Be,I.COLOR_BUFFER_BIT,I.NEAREST):it?I.copyTexSubImage3D(kt,Ae,dt,wt,ut+Xt,Ke,Qe,De,Be):I.copyTexSubImage2D(kt,Ae,dt,wt,Ke,Qe,De,Be);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else it?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(kt,Ae,dt,wt,ut,De,Be,Ne,It,Ze,Ft.data):j.isCompressedArrayTexture?I.compressedTexSubImage3D(kt,Ae,dt,wt,ut,De,Be,Ne,It,Ft.data):I.texSubImage3D(kt,Ae,dt,wt,ut,De,Be,Ne,It,Ze,Ft):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ae,dt,wt,De,Be,It,Ze,Ft.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ae,dt,wt,Ft.width,Ft.height,It,Ft.data):I.texSubImage2D(I.TEXTURE_2D,Ae,dt,wt,De,Be,It,Ze,Ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,F),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,Le),I.pixelStorei(I.UNPACK_SKIP_IMAGES,st),Ae===0&&j.generateMipmaps&&I.generateMipmap(kt),$.unbindTexture()},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&Se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Se.setTextureCube(R,0):R.isData3DTexture?Se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Se.setTexture2DArray(R,0):Se.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){C=0,w=0,S=null,$.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const so=`
vec3 skyShade(vec3 point,float secondsAbove){
  vec2 site=point.xz-vec2(.54,.31)*point.y-vec2(.77,.29)*secondsAbove;
  float a=sin(dot(site,vec2(.084,.056))+.64*sin(site.y*.135));
  float b=sin(dot(site,vec2(.017,-.148))+.74*sin(site.x*.098));
  float mask=smoothstep(.05,1.6,a+.67*b+.28*sin(dot(site,vec2(-.18,.15))));
  return vec3(1.)-vec3(.186,.145,.086)*mask;
}
`;class dv{constructor(){k(this,"lens",new js(-25,25,25,-25,.1,122));k(this,"ink",new Bn({color:16777215,side:Gt,fog:!1}));k(this,"mask",new Un(matchMedia("(pointer:coarse)").matches?512:1024,matchMedia("(pointer:coarse)").matches?512:1024,{depthBuffer:!1}));k(this,"target",new D);k(this,"matrix",new $e);k(this,"uniforms",{peopleMask:{value:this.mask.texture},lightSpace:{value:this.matrix}});this.lens.layers.set(2)}paint(e,t,n,i){n.getWorldDirection(this.target),this.target.y=0,this.target.normalize().multiplyScalar(9).add(n.position),this.lens.position.copy(this.target).addScaledVector(i,57),this.lens.lookAt(this.target),this.lens.updateMatrixWorld(),this.matrix.multiplyMatrices(this.lens.projectionMatrix,this.lens.matrixWorldInverse);const a=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1,e.overrideMaterial=this.ink,t.setRenderTarget(this.mask),t.render(e,this.lens),t.setRenderTarget(null),e.overrideMaterial=null,t.shadowMap.needsUpdate=a}}const zu=`
  uniform sampler2D peopleMask;
  uniform mat4 lightSpace;
  float visitorShade(vec3 p){
    vec2 l=(lightSpace*vec4(p,1.)).xy*.5+.5;
    vec2 d=abs(l-.5);
    float fade=1.-smoothstep(.418,.49,max(d.x,d.y));
    vec2 h=.55/vec2(textureSize(peopleMask,0));
    float ink=texture2D(peopleMask,l+h).r+texture2D(peopleMask,l-h).r
             +texture2D(peopleMask,l+vec2(h.x,-h.y)).r+texture2D(peopleMask,l+vec2(-h.x,h.y)).r;
    return 1.-ink*.152*fade;
  }
`;function ji(s){let e=s|0;return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}function uv(){const s=document.createElement("canvas");s.width=1024,s.height=256;const e=s.getContext("2d"),t=ji(2851);for(let i=0;i<4;i++)for(let a=0;a<39;a++){const r=256*i+33+t()*190,o=256-t()*26,c=(t()-.5)*71+14*Math.sin(i*37),l=(78+t()*145)*(1-.25*Math.abs(r-256*i-128)/128),h=1.35+t()*2.15,d=.45+t()*.75,u=e.createLinearGradient(0,o,0,o-l),f=(m,b,g)=>"rgb("+[m,b,g].map(p=>Math.floor(p*d)).join(",")+")";u.addColorStop(0,f(66,91,41)),u.addColorStop(.55,f(146,177,77)),u.addColorStop(1,t()>.82?f(227,210,117):f(197,226,112)),e.fillStyle=u,e.beginPath(),e.moveTo(r-h,o),e.quadraticCurveTo(r-h+c*.16,o-l*.64,r+c,o-l),e.quadraticCurveTo(r+h+c*.16,o-l*.6,r+h,o),e.fill()}const n=new qa(s);return n.colorSpace=zt,n.anisotropy=2,n}function md(s){const e=[],t=[],n=[],i=[];function a(o,c,l,h,d){e.push(o,c,l),t.push(h,d),i.push(0,1,0)}if(s){for(let o=0;o<4;o++){const c=o*2.4,l=Math.cos(c),h=Math.sin(c),d=e.length/3,u=[.88,.69,1,.72][o];for(const f of[-1,1])a(l*.015-h*f*.004,0,h*.015+l*f*.004,o*.25,0);for(const f of[-1,1])a(l*.027-h*f*.0032,.62*u,h*.027+l*f*.0032,o*.25,.52);a(l*(.053+o*.006)-.008*h,u,h*(.053+o*.006)+.008*l,o*.25,1);for(const f of[0,1,2,1,3,2,2,3,4])n.push(d+f)}for(let o=0;o<5;o++){const c=o*2.39+.82,l=Math.cos(c),h=Math.sin(c),d=e.length/3;for(const u of[-1,1])a(l*.031-h*.0048*u,0,h*.031+l*.0048*u,o*.17,0);a(l*.049-h*.016,.55+.32*Math.sin(c*6),h*.049+l*.016,o*.17,.86),n.push(d,d+1,d+2)}}else for(let o=0;o<2;o++){const c=e.length/3;for(const[l,h]of[[0,0],[1,0],[1,1],[0,1]]){const d=(l-.5)*.356;a(o?d:0,h,o?0:d,l,h)}n.push(c,c+1,c+2,c,c+2,c+3)}const r=new Tt;return r.setAttribute("position",new nt(e,3)),r.setAttribute("normal",new nt(i,3)),r.setAttribute("uv",new nt(t,2)),r.setIndex(n),r}function gd(s,e,t,n,i,a){const r=new zn({side:Gt,map:s?null:uv(),alphaTest:s?0:.245});return r.customProgramCacheKey=()=>s?"blade":"tuft",r.onBeforeCompile=o=>{Object.assign(o.uniforms,n.uniforms,{season:e,seconds:t,lamps:{value:i},night:a}),o.vertexShader=`
      ${so}
      uniform float seconds,season;
      attribute vec4 root;
      attribute vec4 variant;
      varying vec3 grassPos;
      varying vec3 tone;
    `+o.vertexShader.replace("#include <begin_vertex>",`
      vec2 axis=variant.xy;
      float range=length(root.xz-cameraPosition.xz);
      float density=1.-smoothstep(${s?"5.,9.2":"10.,21."},range);
      float gust=.55+.45*sin(dot(root.xz,vec2(.114,.076))-seconds*.82);
      float wind=sin(dot(root.xz,vec2(.32,.18))-seconds*1.43)*(.002+.012*gust)+sin(root.z*2.2+seconds*3.6)*.005;
      float rise=position.y*root.w*density*${s?"1.":"mix(.65,1.,smoothstep(4.,9.,range))"};
      vec2 width=mat2(axis.x,axis.y,-axis.y,axis.x)*position.xz;
      vec3 transformed=root.xyz+vec3(width.x+wind*position.y*position.y,rise-.009,width.y);
      float moisture=.5+.3*sin(root.x*.48+sin(root.z*.87))+.2*sin(root.z*1.4+root.x*.31);
      transformed.y-=rise*.21*moisture;
      transformed.z+=wind*.64*position.y*position.y;
      transformed.y+=rise*.24*sin(root.z*2.4+root.x*.33+moisture*5.);
      grassPos=transformed;
      float dry=smoothstep(.62,1.,moisture);
      tone=mix(vec3(.85,.96,1.22),vec3(1.17,.94,.92),dry)*variant.z;
      tone*=mix(vec3(.79,.93,1.),vec3(1.07,1.01,.88),variant.w);
      ${s?`
        tone*=mix(vec3(.056,.085,.033),vec3(.43,.585,.197),uv.y);
        tone*=.78+uv.x*.44;
      `:`
        tone*=vec3(.84,.94,1.11);
        vMapUv.x=(vMapUv.x+floor(variant.w*3.999))*.25;
      `}
      float straw=sin(root.x*.61+sin(root.z*.49))*.5+.5;
      tone*=skyShade(grassPos,seconds)*mix(vec3(.86,.97,1.07),vec3(1.25,1.07,.79),smoothstep(.45,.97,straw));
      if(season==1.)tone*=vec3(1.57,1.02,.78);
      if(season==2.)tone*=vec3(1.79,1.04,1.21);
      if(season==3.)tone*=vec3(1.04,1.18,1.03);
    `),o.fragmentShader="uniform sampler2D lamps;uniform float night;varying vec3 grassPos;varying vec3 tone;"+zu+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=tone*visitorShade(grassPos);`).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float pool=texture2D(lamps,(grassPos.xz*vec2(1.,-1.)+vec2(720.,1450.))/vec2(1536.,2304.)).r;
        totalEmissiveRadiance+=vec3(1.,.68,.29)*pool*pool*night*diffuseColor.rgb*1.5;`).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));`)},r}function fv(){const s=new Tt,e=[],t=[],n=[];function i(a,r,o,c,l,h,d){const u=new Oe(d),f=Math.cos(h),m=Math.sin(h);for(let b=0;b<7;b++)for(const g of[-1,b+1,b]){const p=g*2*Math.PI/7,x=g<0?0:c*Math.cos(p),v=g<0?0:c*Math.sin(p);e.push(a+f*x-m*v,r+(g<0?0:l+.3*l*Math.sin(p)),o+m*x+f*v),n.push(f*.3,.91,m*.3);const _=g<0?.6:1;t.push(u.r*_,u.g*_,u.b*_)}}for(let a=0;a<4;a++){const r=a*2.4;i(Math.sin(r)*.019,.079+a*.008,Math.cos(r)*.019,.022,.012,r,7444017)}for(let a=0;a<7;a++){const r=a*2*Math.PI/7;i(Math.cos(r)*.012,.119,Math.sin(r)*.012,.009,.004,r,16768867)}i(0,.124,0,.01,.004,0,16755745);for(const a of[-1,1]){e.push(-.002,0,.001*a,.002,0,-.001*a,0,.125,0);for(let r=0;r<3;r++)n.push(.4,.8,.2),t.push(.093,.202,.026)}for(const[a,r]of[["position",e],["normal",n],["color",t]])s.setAttribute(a,new nt(r,3));return s}const Tn=6;class pv{constructor(e,t,n,i,a,r,o){k(this,"group",new Lt);k(this,"meshes",new Map);k(this,"shapes",[md(!1),md(!0),fv()]);k(this,"materials");k(this,"last","");k(this,"queue",[]);k(this,"treeBins",new Map);this.world=e,this.season=t,this.small=o,this.group.userData.noReflection=!0;for(const c of e.data.trees.concat(e.data.shrubs)){const l=Math.floor(c[0]/Tn),h=Math.floor(-c[1]/Tn);for(let d=l-1;d<=l+1;d++)for(let u=h-1;u<=h+1;u++){const f=d+1024*u;this.treeBins.has(f)||this.treeBins.set(f,[]),this.treeBins.get(f).push(c)}}this.materials=[gd(!1,t,n,i,a,r),gd(!0,t,n,i,a,r),new zn({side:Gt,vertexColors:!0})]}update(e,t){const n=Math.floor(e/2),i=Math.floor(t/2),a=n+","+i+","+this.season.value;if(a===this.last)return this.flush(!1);const r=!this.last||!this.meshes.size;this.queue=[],this.materials[2].visible=this.season.value===0||this.season.value===3,this.last=a;const o=new Set,c=Math.floor(e/Tn),l=Math.floor(t/Tn);for(let h=c-5;h<=c+5;h++)for(let d=l-5;d<=l+5;d++){const u=Math.hypot((h+.5)*Tn-e,(d+.5)*Tn-t);for(let f=0;f<3;f++){if(u>(f?15:27))continue;const m=[h,d,f].join("/");o.add(m),!this.meshes.has(m)&&this.queue.push({id:m,a:h,b:d,k:f,d:u})}}for(const[h,d]of this.meshes)o.has(h)||(d instanceof un?d.dispose():d.geometry.dispose(),this.group.remove(d),this.meshes.delete(h));return this.queue.sort((h,d)=>d.d-(d.k?9:21)-(h.d-(h.k?9:21))),this.flush(r||this.queue.length>40)}flush(e){const t=performance.now()+1.65;for(;this.queue.length;){const{id:n,a:i,b:a,k:r}=this.queue.pop(),o=this.build(i,a,r);if(this.meshes.set(n,o),o.visible&&this.group.add(o),!e&&performance.now()>=t)break}return this.queue.length>0}build(e,t,n){const i=this.world,a=ji(e*378139^(t+1024)*193673^n*763197);if(n===2){const b=new un(this.shapes[2],this.materials[2],18),g=new St;b.count=0;for(let p=0;p<3;p++){const x=(e+a())*Tn,v=(t+a())*Tn;for(let _=0;_<5;_++){const M=x+a()*1.6,y=v+a()*1.6,A=[M,-y],C=i.paving.height(A,i.ground(A),!0);!Number.isFinite(C)||!i.free(A)||(g.position.set(M,C,y),g.rotation.set(a()*.26,a()*6,.17*a()),g.scale.setScalar(.74+a()*.53),g.updateMatrix(),b.setMatrixAt(b.count++,g.matrix))}}return b.visible=b.count>0,b.receiveShadow=!0,b}const r=new cm,o=this.shapes[n];for(const b in o.attributes)r.setAttribute(b,o.attributes[b].clone());r.setIndex(o.index.clone());const c=[],l=[],h=this.treeBins.get(e+1024*t),d=n?this.small?46:77:this.small?23:31;for(let b=0;b<d;b++)for(let g=0;g<d;g++){const p=(e+(b+a())/d)*Tn,x=(t+(g+a())/d)*Tn,v=[p,-x],_=i.paving.height(v,i.ground(v),!0);if(!Number.isFinite(_))continue;let M=1;if(h)for(const w of h){const S=p-w[0],T=x+w[1];if(Math.abs(S)>2||Math.abs(T)>2)continue;const P=w[4]>2?w[3]*.092+.19:w[3]*.86;M=Math.min(M,(S*S+T*T-P*P)*2.1)}if(M<.07)continue;const y=a()*Math.PI*2,A=Math.sin(p*1.72+.55*x)*Math.cos(x*1.47)+Math.sin(p*4.34-x*2.9)*.45,C=((n?.071:.074)+a()*.058+.013*A)*M;c.push(p,_,x,C),l.push(Math.cos(y),Math.sin(y),.94+a()*.36+.069*A,a())}r.setAttribute("root",new Ds(new Float32Array(c),4)),r.setAttribute("variant",new Ds(new Float32Array(l),4)),r.instanceCount=c.length/4;const u=(e+.5)*Tn,f=(t+.5)*Tn;r.boundingSphere=new Gn(new D(u,i.ground([u,-f]),f),Tn*.8);const m=new Ye(r,this.materials[n]);return m.visible=!!c.length,m.receiveShadow=!0,m}}const mv=["clear","cloudy","rain","fog"],kr=[13.5,18.5,22];function Jo(s){const e=Math.round(s*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Hu(s){const e=Math.abs(s-12),t=za.smoothstep,n=t(e,3,6.5),i=t(e,6.5,8.6),a=1.04*Math.cos((s-12)*Math.PI/14.6),r=(s-12)*.206+.57,o=Math.max(.092,Math.sin(a))+.18*i,c=new D(Math.sin(r)*Math.cos(a),o,Math.cos(r)*Math.cos(a)).normalize();return{dusk:n,night:i,ray:c,mode:i>.5?2:n>.5?1:0}}class gv{constructor(e,t,n){k(this,"lines");k(this,"dim",{value:0});const i=ji(18093),a=n?1700:4600,r=new Tt,o=[],c=[];for(let l=0;l<a;l++){const h=i(),d=i(),u=i();o.push(h,d,u,h,d,u),c.push(0,.075+.145*i())}r.setAttribute("position",new nt(o,3)),r.setAttribute("tail",new nt(c,1)),this.lines=new Ll(r,new rn({uniforms:{seconds:t,dim:this.dim},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float tail;
      uniform float seconds;
      varying float bright;
      void main(){
        vec3 speed=vec3(1.37,-8.-position.x*3.,.43);
        vec3 span=vec3(24.,13.,24.);
        vec3 p=mod(position*span+seconds*speed-cameraPosition+.5*span,span)-.5*span;
        p-=tail*speed*.1;
        bright=(.104+.21*position.z)*smoothstep(.55,1.95,length(p))*(1.-smoothstep(7.,12.,length(p)));
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+p,1.);
      }`,fragmentShader:`
      varying float bright;uniform float dim;
      void main(){
        gl_FragColor=vec4(mix(vec3(.77,.87,.94),vec3(.34,.45,.61),dim),bright);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.lines.userData.noReflection=!0,this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=200,e.add(this.lines)}set(e,t){this.dim.value=t,this.lines.visible=e===2}}const bv=`
uniform float wet,seconds;
uniform samplerCube localSky;
uniform vec3 localEye;
uniform float localValid;
float ripple(vec2 p){
  vec2 id=floor(p);
  float seed=pigment(id);
  float age=fract(seconds*1.55+seed*19.);
  vec2 off=vec2(seed,pigment(id+12.))*.32+.34;
  float delta=length(fract(p)-off)-age*.35;
  return (1.-smoothstep(.007,.029,abs(delta)))*(1.-age)*step(.49,seed);
}
`,Vu={asphalt:{drag:0,grip:1,texture:.38},concrete:{drag:.075,grip:.96,texture:.58},brick:{drag:.19,grip:.91,texture:.94},grass:{drag:.63,grip:.8,texture:1.38}};class xv{constructor(){k(this,"listeners",{bell:new Set,brake:new Set,contact:new Set})}on(e,t){this.listeners[e].add(t)}emit(e,t){this.listeners[e].forEach(n=>n(t))}}class vv{constructor(){k(this,"trail",[]);k(this,"jam",0)}reset(){this.trail=[],this.jam=0}track(e,t,n,i,a,r){const o=this.trail.at(-1);o&&Ue(o.p,t)>3&&this.reset(),this.jam=i&&a?this.jam+r:0,!a&&(!o||Ue(o.p,t)>.55)&&e.rideable(t,n)&&(this.trail.push({p:[...t],yaw:n}),this.trail.length>12&&this.trail.shift())}recover(e,t,n){this.jam=0;for(let i=this.trail.length-1;i>=0;i--){const a=this.trail[i],r=Ue(a.p,t);if(r>1.45&&r<6&&e.rideable(a.p,a.yaw)&&n(a.p,a.yaw))return this.trail.length=i+1,a}}}const Rn=(s,e,t)=>[s[0]+e,s[1]+t],_v=Array.from({length:16},(s,e)=>[Math.sin(e*Math.PI/8),Math.cos(e*Math.PI/8)]);function Vl(s,e){let t=0,n=0;for(const[o,c]of _v)s.free(Rn(e,.14*o,.14*c))&&(t+=o,n+=c);if(Math.hypot(t,n)<1e-6)return[0,0];const i=Math.atan2(t,n),a=o=>{let c=0,l=Math.PI;for(let h=0;h<9;h++){const d=(c+l)/2,u=i+o*d;s.free(Rn(e,.14*Math.sin(u),.14*Math.cos(u)))?c=d:l=d}return o*(c+l)*.5},r=i+(a(-1)+a(1))*.5;return[Math.sin(r),Math.cos(r)]}function bd(s,e,t,n){const i=Rn(e,t,n);if(s.free(i))return i;const[a,r]=Vl(s,i),o=Math.min(0,t*a+n*r);for(const c of[1,1.12,1.32]){const l=Rn(e,t-o*c*a,n-o*c*r);if(s.free(l))return l}return e}function Gu(s,e,t,n){if(!n)return{p:e,yaw:t};const i=t+n,a=s.bikeHit(e,i);if(!a)return{p:e,yaw:i};const[r,o]=Vl(s,a),c=Math.abs(n)*.58,l=Rn(e,r*c,o*c);return s.rideable(l,i)?{p:l,yaw:i}:{p:e,yaw:t}}function yv(s,e,t,n){const i=Math.sin(t),a=Math.cos(t),r=Rn(e,i*n,a*n),o=s.bikeHit(r,t);if(!o)return{p:r,yaw:t,keep:1};const[c,l]=Vl(s,o),h=at(-i*c-a*l,0,1);if(h<.78){const m=-Math.sign(i*l-a*c)*Math.min(Math.asin(h)+.004,n*.94),b=Gu(s,e,t,m);for(const g of[1,1.15,1.3]){const p=Rn(b.p,n*(i+c*h*g),n*(a+l*h*g));if(s.rideable(p,b.yaw))return{p,yaw:b.yaw,keep:1-.45*h*h}}}let d=0,u=n;for(let f=0;f<5;f++){const m=(d+u)/2;s.rideable(Rn(e,i*m,a*m),t)?d=m:u=m}return{p:Rn(e,i*d,a*d),yaw:t,keep:0}}class Mv{constructor(e,t,n){k(this,"p");k(this,"vx",0);k(this,"vn",0);k(this,"wait",0);k(this,"cool",0);k(this,"impact",0);k(this,"alert",0);k(this,"yieldTime",0);k(this,"role","Student");k(this,"lookAt",0);k(this,"pointTime",0);k(this,"point",0);this.voice=t,this.side=n,this.p=[...e]}reset(e){this.p=[...e],this.lookAt=this.pointTime=0,this.vx=this.vn=this.wait=this.cool=this.alert=this.impact=this.yieldTime=0}}function us(s,{p:e,yaw:t,bike:n}){const i=Math.sin(t),a=Math.cos(t),r=s[0]-e[0],o=s[1]-e[1],c=n?at(r*i+o*a,-.54,.54):0,l=r-i*c,h=o-a*c;return{x:l,n:h,len:Math.hypot(l,h)}}const fs=.64;class Sv{constructor(e=()=>{}){k(this,"nearby",[]);k(this,"quiet",0);k(this,"last");k(this,"bumps",0);this.react=e}clear(e,t){return this.nearby.every(n=>us(n.p,{p:e,yaw:t,bike:!0}).len>=fs)}say(e,t,n){this.quiet>0||e.cool>0||(e.cool=4,this.quiet=1.65,this.last={kind:t,voice:e.voice},this.react(e.voice,t,at(n,-.95,.95)))}ring(e,t,n,i){let a=0;const r=Math.sin(n),o=Math.cos(n);for(const c of this.nearby){const l=c.p[0]-t[0],h=c.p[1]-t[1],d=l*r+h*o,u=l*o-h*r;if(!(d<.45||d>Math.min(11,6+i)||Math.abs(u)>1.65||c.yieldTime||!e.sight(t,c.p))){if(c.alert=1,c.yieldTime=at(d/Math.max(2.8,i)+.65,1.1,2.8),Math.abs(u)<1.05){const f=Math.abs(u)<.08?c.side:Math.sign(u);for(const m of[f,-f]){const b=Rn(c.p,o*m*.92,-r*m*.92);if(!e.sight(c.p,b)||!this.canStand(e,c,b))continue;const g=m*(2.36-1.15*Math.abs(u));c.vx=o*g,c.vn=-r*g;break}}c.wait=c.yieldTime,a++}}return a}anticipate(e,t,n,i){if(this.quiet=Math.max(0,this.quiet-i),!t.bike||n<1.2)return;const{yaw:a,p:r}=t,o=Math.sin(a),c=Math.cos(a);for(const l of this.nearby){const h=l.p[0]-r[0],d=l.p[1]-r[1],u=h*o+d*c-.54,f=h*c-d*o;if(u<.15||u>n*.48+.48||Math.abs(f)>.91||l.wait>0)continue;let m=Math.abs(f)>.05?Math.sign(f):l.side;const b=g=>this.canStand(e,l,Rn(l.p,c*g*.65,-o*g*.65));if(!b(m)&&Math.abs(f)<.2&&(m*=-1),b(m)){const g=at((1.02-Math.abs(f))*2.6,.7,2.45);l.vx=c*m*g,l.vn=-o*m*g,l.wait=.54}l.alert=.96,n>3.4&&u>1.6&&this.say(l,"warning",f*.94)}}canStand(e,t,n){return e.free(n)&&!this.nearby.some(i=>i!==t&&Ue(i.p,n)<fs&&Ue(i.p,n)<Ue(i.p,t.p))}contact(e,t,n,i){let{p:a}=n,r=1;for(const o of this.nearby){if(Ue(a,o.p)>1.2)continue;const{x:c,n:l,len:h}=us(o.p,{...n,p:a});if(h>=fs)continue;const d=a[0]-t[0],u=a[1]-t[1],f=h>1e-5?c/h:Math.cos(n.yaw)*o.side,m=h>1e-5?l/h:-Math.sin(n.yaw)*o.side,b=d*f+u*m;if(b<=0&&us(o.p,{...n,p:t}).len<=h)continue;const g=Math.max(0,b/Math.max(i,.001)-o.vx*f-o.vn*m),p=fs-h+1e-4,x=p*(n.bike?.64:.42),v=Rn(o.p,f*x,m*x),_=this.canStand(e,o,v)?x:0,M=Rn(a,-f*(p-_),-m*(p-_));if(n.bike?!e.rideable(M,n.yaw):!e.free(M))return{p:t,keep:0};if(_&&(o.p=v),a=M,!o.impact&&g>.38){const y=Math.sign(c*Math.cos(n.yaw)-l*Math.sin(n.yaw))||o.side,A=Math.min(2.3,g*.68),C=y*Math.min(1.85,g*.68);o.vx=f*A+m*C,o.vn=m*A-f*C,o.wait=.48,o.alert=1.43,o.impact=1.15,this.bumps++,this.say(o,n.bike?"bike":"walk",y*.48),r*=1-at(g*(n.bike?.075:.16),.09,.58)}}return{p:a,keep:r}}walk(e,t,n,i,a,r){const o=Math.max(1,Math.ceil(Math.hypot(i,a)/.075));let c=1;for(let l=0;l<o;l++){const h=bd(e,t,i*c/o,a*c/o),d=this.contact(e,t,{p:h,yaw:n,bike:!1},r/o);t=d.p,c*=d.keep}return{p:t,keep:c}}follow(e,t,n,i,a){t.yieldTime=Math.max(0,t.yieldTime-a),t.cool=Math.max(0,t.cool-a),t.alert=Math.max(0,t.alert-a),t.impact=Math.max(0,t.impact-a);const r=Math.max(1,Math.ceil(a/.025)),o=a/r;for(let c=0;c<r;c++){t.wait=Math.max(0,t.wait-o);const l=Math.exp(-o*(t.wait>.18?2.1:8)),h=t.p;let d=t.vx*o,u=t.vn*o;if(t.vx*=l,t.vn*=l,!t.wait){const b=Math.min(1,o*1.6/Math.max(.001,Ue(n,h)));d+=(n[0]-h[0])*b,u+=(n[1]-h[1])*b}if(Math.abs(d)+Math.abs(u)<1e-7)continue;for(const b of this.nearby){if(b===t)continue;const g=h[0]-b.p[0],p=h[1]-b.p[1],x=Math.hypot(g,p);if(x<.001||x>.96||g*d+p*u>=0)continue;const v=(.96-x)*o*2;d+=v*(g+p*.58)/x,u+=v*(p-g*.58)/x}const f=bd(e,h,d,u),m=us(f,i).len;m<fs&&m<us(h,i).len||this.canStand(e,t,f)&&(t.p=f)}}}const wv={m:{warning:[1.12,.77,.98],bike:[2.96,1.31,3.65],walk:[5.08,1.62,2.25]},f:{warning:[1.09,.86,4.35],bike:[2.67,1.65,7.4],walk:[5.63,1.11,9.4]}};class Av{constructor(){k(this,"ctx");k(this,"master");k(this,"shower");k(this,"motion");k(this,"air");k(this,"band");k(this,"next",0);k(this,"chime",0);k(this,"enabled",!1);k(this,"effects",new Map);k(this,"tyres",new Map);k(this,"voices",new Map);k(this,"talking",new Map);k(this,"ticket",0);k(this,"speaking");k(this,"loading");k(this,"spoken",0)}async roadAudio(){const e=this.ctx;await Promise.all(["brake","roll","grass"].map(async t=>{const n=await fetch(hi(t+".mp3")),i=await e.decodeAudioData(await n.arrayBuffer());if(this.effects.set(t,i),t==="brake")return;const a=e.createGain(),r=e.createBufferSource();a.gain.value=0,r.buffer=i,r.loop=!0,r.loopStart=.47,r.loopEnd=4.03,r.connect(a).connect(this.master),r.start(),this.tyres.set(t,{gain:a,src:r})}))}road(e,t){if(!(!this.enabled||!this.ctx))for(const[n,{gain:i,src:a}]of this.tyres){const r=n==="grass"==(e==="grass"),o=n==="grass"?.81:e==="brick"?1.65:e==="concrete"?1.14:.73,c=this.ctx.currentTime;i.gain.setTargetAtTime(r?o*Math.min(1,t/4):0,c,.09),a.playbackRate.setTargetAtTime(.62+t*.1,c,.12)}}brake(e){const t=this.ctx,n=this.effects.get("brake");if(!t||!this.enabled||!n)return;const i=t.createBufferSource(),a=t.createGain();i.buffer=n,a.gain.value=Math.min(.87,e*.103),i.connect(a).connect(this.master),i.start()}async conversation(e,t){var h;const n=this.ctx;if(!this.enabled||!n)return;const i=++this.ticket;let a=this.talking.get(e);if(!a)try{const d=await fetch(hi("directions-"+e+".mp3"));a=await n.decodeAudioData(await d.arrayBuffer()),this.talking.set(e,a)}catch{return}if(!this.enabled||i!==this.ticket)return;const[r,o]=[[0,2.46],[2.95,3.72],[8.18,1.7]][t],c=n.createBufferSource(),l=n.createGain();c.buffer=a,l.gain.value=e==="m"?6.4:4,(h=this.speaking)==null||h.stop(),this.speaking=c,c.connect(l).connect(this.master),c.onended=()=>{this.speaking===c&&(this.speaking=void 0)},c.start(n.currentTime,r,o),this.spoken++}get voiceCount(){return this.voices.size}async loadVoices(){await Promise.all(["m","f"].map(async e=>{if(this.voices.has(e))return;const t=await fetch(hi("student-"+e+".mp3"));if(!t.ok)throw Error("Voice unavailable");this.voices.set(e,await this.ctx.decodeAudioData(await t.arrayBuffer()))}))}speak(e,t,n){const i=this.ctx,a=this.voices.get(e);if(!this.enabled||!i||!a||this.speaking)return;const r=i.createBufferSource(),o=i.createGain(),c=i.createStereoPanner(),[l,h,d]=wv[e][t],u=i.currentTime;r.buffer=a,c.pan.value=n,o.gain.setValueAtTime(0,u),o.gain.linearRampToValueAtTime(d,u+.018),o.gain.setValueAtTime(d,u+h-.045),o.gain.linearRampToValueAtTime(0,u+h),r.connect(o).connect(c).connect(this.master),r.onended=()=>{this.speaking===r&&(this.speaking=void 0)},this.speaking=r,r.start(u,l,h),this.spoken++}setup(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0,t.connect(e.destination);const n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;const a=o=>{const c=e.createBufferSource(),l=e.createBiquadFilter(),h=e.createGain();return c.buffer=n,c.loop=!0,l.type="bandpass",l.frequency.value=o,l.Q.value=.72,c.connect(l).connect(h).connect(t),h.gain.value=0,c.start(),{vol:h,f:l}};this.shower=a(2750).vol,this.air=a(380).vol;const r=a(790);this.motion=r.vol,this.band=r.f}async toggle(){var e;this.ctx||(this.setup(),this.roadAudio().catch(()=>{})),await this.ctx.resume(),this.enabled=!this.enabled,this.enabled?this.loading??(this.loading=this.loadVoices().catch(()=>{this.loading=void 0})):((e=this.speaking)==null||e.stop(),this.speaking=void 0),this.master.gain.setTargetAtTime(this.enabled?.42:0,this.ctx.currentTime,.09)}tone(e,t,n,i,a){const r=this.ctx,o=r.createOscillator(),c=r.createGain();o.frequency.setValueAtTime(t,e),o.frequency.exponentialRampToValueAtTime(n,e+i*.68),c.gain.setValueAtTime(1e-5,e),c.gain.exponentialRampToValueAtTime(a,e+.012),c.gain.exponentialRampToValueAtTime(1e-5,e+i),o.connect(c).connect(this.master),o.start(e),o.stop(e+i)}bell(){if(!this.enabled)return;const e=this.ctx.currentTime;if(!(e<this.chime)){this.chime=e+.4;for(const t of[0,.105])for(const n of[1410,2120,2820])this.tone(e+t,n,n-.5,.86,.049)}}update(e,t,n=!1,i=!1){if(!this.enabled)return;const a=this.ctx.currentTime;if(this.shower.gain.setTargetAtTime(!n&&i?.122+.02*Math.sin(a*.84):0,a,.22),this.air.gain.setTargetAtTime(n?.017:.077+.024*Math.sin(.78*a),a,.18),n&&this.road("",0),this.motion.gain.setTargetAtTime(n?0:e*.013,a,.08),this.band.frequency.setTargetAtTime(430+e*94,a,.08),a<this.next||n||i)return;this.next=a+3+Math.random()*5;const r=t?5:3,o=t?4340:1700+Math.random()*1150;for(let c=0;c<r;c++)this.tone(a+c*(t?.074:.185),o,t?o*1.02:o*(c%2?.81:1.55),t?.054:.204,t?.012:.029)}mute(){this.ctx&&this.ctx.suspend()}resume(){var e;this.enabled&&((e=this.ctx)==null||e.resume())}}const ps=new D;function Fn(s,e,t,n,i,a){const r=2*Math.PI*i/4,o=Math.max(a-2*i,0),c=Math.PI/4;ps.copy(e),ps[n]=0,ps.normalize();const l=.5*r/(r+o),h=1-ps.angleTo(s)/c;return Math.sign(ps[t])===1?h*l:o/(r+o)+l+l*(1-h)}class Gl extends ln{constructor(e=1,t=1,n=1,i=2,a=.1){const r=i*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(a),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,b=new D,g=.5/r;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*a,d[p+1]=h.y*Math.sign(c.y)+l.y*a,d[p+2]=h.z*Math.sign(c.z)+l.z*a,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:b.set(1,0,0),f[x+0]=Fn(b,l,"z","y",a,n),f[x+1]=1-Fn(b,l,"y","z",a,t);break;case 1:b.set(-1,0,0),f[x+0]=1-Fn(b,l,"z","y",a,n),f[x+1]=1-Fn(b,l,"y","z",a,t);break;case 2:b.set(0,1,0),f[x+0]=1-Fn(b,l,"x","z",a,e),f[x+1]=Fn(b,l,"z","x",a,n);break;case 3:b.set(0,-1,0),f[x+0]=1-Fn(b,l,"x","z",a,e),f[x+1]=1-Fn(b,l,"z","x",a,n);break;case 4:b.set(0,0,1),f[x+0]=1-Fn(b,l,"x","y",a,e),f[x+1]=1-Fn(b,l,"y","x",a,t);break;case 5:b.set(0,0,-1),f[x+0]=Fn(b,l,"x","y",a,e),f[x+1]=1-Fn(b,l,"y","x",a,t);break}}static fromJSON(e){return new Gl(e.width,e.height,e.depth,e.segments,e.radius)}}function Ws(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new Tt;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=xd(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let b=0;b<r[h].length;++b)f.push(r[h][b][u]);const m=xd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function xd(s){let e,t,n,i=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new Jt(r,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){const b=h.getComponent(u,m);o.setComponent(u+d,m,b)}}else r.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function vd(s,e){if(e===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Kc||e===su){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Kc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=s.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const _d=D;function Tv(s){const e=new Lt,t=new Lt;s.add(e,t);const n=[],i=[],a=[],r=[],o=[];function c(v,_,M,y,A){v.push(new ei(1,16,10).scale(M,y,A).translate(_.x,_.y,_.z))}function l(v,_,M,y,A){const C=M.clone().sub(_),w=_.clone().lerp(M,.5),S=new Ln(A,y,C.length(),22,1);S.applyQuaternion(new Nt().setFromUnitVectors(new _d(0,1,0),C.normalize())),v.push(S.translate(w.x,w.y,w.z))}function h(v,_,M){v.push(new Vs(new Va(_),15,M,8,!1))}for(const v of[1,-1]){const _=(y,A,C)=>new _d((.256+y)*v,1.05+A,-.151+C),M=y=>_(.008+.077*y,.014-.051*y,-.072-.36*y);l(r,M(.14),M(1.14),.046,.077),l(n,M(-.035),M(.2),.039,.047),l(o,M(.172),M(.199),.047,.048),l(i,M(.029),M(.104),.042,.044);for(let y=0;y<4;y++)l(a,M(.251+y*.048),M(.27+y*.048),.05+y*.001,.05+y*.001);c(n,_(.004,.018,-.04),.053,.03,.069),c(i,_(.002,.033,-.029),.049,.022,.054);for(let y=0;y<4;y++){const A=(y-1.5)*.023,C=.0126-8e-4*y,w=-A*.23,S=.038-y*.002,T=[_(A,.029,-.046),_(A,.037,w-.008),_(A,.026,w+S*.63),_(A,.006,w+S),_(A,-.022,w+S*.68),_(A,-.031,w+.004+y*.004)];h(n,T,C),c(i,T[1],C*.98,C*1.07,.018),c(n,T[5],C,C,C)}h(n,[_(-.018,0,-.067),_(-.041,-.002,-.045),_(-.056,-.014,-.018),_(-.061,-.021,.017)],.016),c(n,_(-.061,-.021,.017),.014,.015,.016);for(const y of[-1,1])h(a,[_(y*.04,.034,-.063),_(y*.045,.044,-.031),_(y*.045,.036,-.009)],.0015);h(o,[_(-.016,.054,-.027),_(0,.055,-.047),_(.016,.054,-.027)],.0025)}function d(v,_,M){const y=v.map(C=>C.index?C.toNonIndexed():C),A=new Ye(Ws(y),new Qt({color:_,roughness:M}));e.add(A);for(const C of new Set([...v,...y]))C.dispose()}d(n,2105127,.76),d(i,4210249,.83),d(a,6903680,.65),d(r,4400736,.92),d(o,14987353,.5),t.position.set(0,1.06,-.151),t.rotation.x=-2.11;const u=new Ye(new Gl(.111,.085,.032,3,.011),new Qt({color:1644320,roughness:.53}));t.add(u);const f=document.createElement("canvas");f.width=256,f.height=160;const m=f.getContext("2d"),b=new qa(f);b.colorSpace=zt,b.anisotropy=4;const g=new Ye(new ui(.092,.058),new Bn({map:b}));g.rotation.z=Math.PI,g.position.z=.0163,t.add(g);const p=new Ye(new Ln(.019,.019,.088,12),new Qt({color:3418939}));p.position.set(0,1.014,-.177),p.rotation.x=.49,s.add(p);let x=-1;return(v,_,M)=>{e.visible=!v,e.position.y=(1-M)*.27,e.position.z=(M-1)*.19;const y=Math.round(_*3.6);y!==x&&(x=y,m.fillStyle="#181622",m.fillRect(0,0,256,160),m.fillStyle="#ffcf75",m.fillRect(16,138,Math.min(222,12+y*6),6),m.fillStyle="#f4f4eb",m.textAlign="center",m.font="bold 112px Arial",m.fillText(String(y).padStart(2,"0"),89,111),m.fillStyle="#ffdb94",m.font="bold 28px Arial",m.fillText("KM/H",199,103),m.fillStyle="#bdadca",m.font="bold 27px Arial",m.fillText("UCA",199,60),b.needsUpdate=!0)}}const nn=D,Ai=s=>s.getWorldPosition(new nn);function sl(s,e){const t=s.parent.getWorldQuaternion(new Nt);s.quaternion.premultiply(t.clone().invert().multiply(e).multiply(t)),s.updateWorldMatrix(!0,!0)}function rl(s,e,t){sl(s,new Nt().setFromUnitVectors(e.normalize(),t.normalize()))}function yd(s,e,t,n,i){const a=Ai(s),r=Ai(e),o=Ai(t),c=a.distanceTo(r),l=o.distanceTo(r),h=n.clone().sub(a),d=at(h.length(),Math.abs(c-l)+.001,c+l-2e-4);h.normalize();const u=(d*d+c*c-l*l)/(2*d),f=i.addScaledVector(h,-h.dot(i)).normalize().multiplyScalar(Math.sqrt(Math.max(0,c*c-u*u))).addScaledVector(h,u);rl(s,r.sub(a),f);const m=Ai(e);rl(e,Ai(t).sub(m),n.clone().sub(m))}function ol(s){const e=o=>s.getObjectByName("Bip01_"+o),t=e("Spine"),n=e("Neck"),i=["L","R"].map(o=>["Thigh","Calf","Foot","UpperArm","Forearm","Hand"].map(c=>e(o+"_"+c))),a=[t,n,...i.flat()].map(o=>[o,o.quaternion.clone()]),r=i.map(o=>o[2].getWorldQuaternion(new Nt));return(o,c,l=!1,h=1,d=0,u=0,f=0,m=!1)=>{for(const[g,p]of a)g.quaternion.copy(p);s.position.set(0,0,0),s.updateMatrixWorld(!0),s.position.copy(new nn(l?0:.254*(1-h)+.04*d,l?m?.155:.55:.946+.078*u-.06*d+.058*Math.sin(h*Math.PI),l?0:-.173-.037*d+.092*u+.055*f).sub(Ai(e("Pelvis")))),s.updateMatrixWorld(!0);const b=l?.115:.12+.27*h+.094*u+.13*f;sl(t,new Nt().setFromAxisAngle(new nn(1,0,0),b)),sl(n,new Nt().setFromAxisAngle(new nn(1,0,0),-b*.85)),i.forEach(([g,p,x,v,_,M],y)=>{const A=y?-1:1,C=o[y].clone().add(new nn(0,.107,-.105));if(!l){if(!y)C.lerp(new nn(.237,.084,-.094),d);else if(h<1){const S=1-h;C.lerp(new nn(.437,.084,-.17),S),C.y+=Math.sin(Math.PI*S)*.907,C.z-=Math.sin(Math.PI*S)*.36}}yd(g,p,x,C,new nn(A*.084,0,1)),x.quaternion.copy(p.getWorldQuaternion(new Nt).invert().multiply(r[y])),yd(v,_,M,c[y],new nn(A*.68,-1,-.45));const w=M.getObjectByName("Bip01_"+(y?"R":"L")+"_Finger1");w&&rl(M,Ai(w).sub(Ai(M)),new nn(0,-.4,1))})}}const ms={p:[-11.695,127.948],yaw:.0287};class Ev{constructor(e){k(this,"speed",0);k(this,"steer",0);k(this,"lean",0);k(this,"crank",0);k(this,"wheel",0);k(this,"rolling",0);k(this,"surface","asphalt");k(this,"stand",0);k(this,"braking",0);k(this,"wet",!1);k(this,"pressed",!1);this.events=e}stop(){this.pressed=!1,this.stand=this.braking=this.speed=this.steer=this.lean=this.rolling=0}step(e,t,n,i,a,r,o,c){var f,m;const l=Math.max(1,Math.ceil(o/.009)),h=o/l;c==null||c.anticipate(e,{p:t,yaw:n,bike:!0},this.speed,o),this.surface=e.surface(t);const d=Vu[this.surface];i<0&&!this.pressed&&this.speed>2.1&&((f=this.events)==null||f.emit("brake",{speed:this.speed,wet:this.wet})),this.pressed=i<0;let u=!1;for(let b=0;b<l;b++){const g=r?9.4:6.3;this.steer=yt(this.steer,at(a,-1,1)*(.65/(1+.28*this.speed)),1-Math.exp(-h*7));const p=e.ground([t[0]+Math.sin(n),t[1]+Math.cos(n)])-e.ground(t),x=i<0?-7*d.grip*(this.wet?.77:1):i>0?3.65*i*(1-(this.speed/g)**2):-.53;this.stand=yt(this.stand,r&&i>0?at((this.speed-1)/2,0,1):0,1-Math.exp(-h*5)),this.braking=yt(this.braking,i<0?Math.min(1,this.speed/2):0,1-Math.exp(-h*10)),this.speed=u?0:at(this.speed+(x-d.drag*Math.min(1,this.speed*.5)-.065*this.speed-5*at(p,-.09,.09))*h,0,9.6);const v=this.speed*h,_=Gu(e,t,n,Math.tan(this.steer)*Math.max(v,1.7*h)/1.06),M=v?yv(e,_.p,_.yaw,v):{..._,keep:1},y=c==null?void 0:c.contact(e,t,{p:M.p,yaw:M.yaw,bike:!0},h),A=(y==null?void 0:y.p)??M.p;if(A===M.p||e.rideable(A,M.yaw)){const C=Math.min(v,Math.hypot(A[0]-t[0],A[1]-t[1]));n=M.yaw,t=A,this.wheel+=C/.341,this.rolling+=C,i>0&&(this.crank+=C*1.18)}M.keep||(this.speed>1&&((m=this.events)==null||m.emit("contact",{strength:this.speed})),u=!0),this.speed*=M.keep*((y==null?void 0:y.keep)??1),this.lean=yt(this.lean,at(this.speed**2*Math.tan(this.steer)/10.42,-.32,.32),1-Math.exp(-h*6))}return{p:t,yaw:n,blocked:u}}}function Cv(s){const e=ol(s),t=new Lt,n=new Lt,i=new Lt,a=new Lt;t.add(n),n.add(i,s),i.add(a),a.position.set(0,0,.538);const r=(N,B=.24)=>new Qt({color:N,metalness:B,roughness:.47}),o=r(7615146),c=r(16757816),l=r(1513253,.04),h=r(11251642,.58),d=r(6896424),u=new Ln(1,1,1,12),f=(N,B,L,z,q)=>{const H=new nn().fromArray(B),X=new nn().fromArray(L),ne=new Ye(u,q);ne.position.copy(H).lerp(X,.5),ne.scale.set(z,H.distanceTo(X),z),ne.quaternion.setFromUnitVectors(new nn(0,1,0),X.sub(H).normalize()),N.add(ne)};function m(N,B,L,z){const q=new Ye(new Hs(B,L,9,52),z);q.rotation.y=Math.PI/2,N.add(q)}const b=[i,a].map((N,B)=>{const L=new Lt;L.position.set(0,.341,B?0:-.538),N.add(L),m(L,.317,.024,l),m(L,.292,.011,h),m(L,.266,.004,c),f(L,[-.08,0,0],[.08,0,0],.029,h);const z=[];for(let H=0;H<24;H++){const X=H*Math.PI/12;z.push(H%2?.03:-.03,0,0,0,.297*Math.sin(X),.297*Math.cos(X))}const q=new Tt;return q.setAttribute("position",new nt(z,3)),L.add(new Ll(q,new Pl({color:10922680,transparent:!0,opacity:.64}))),L}),g=[0,.84,-.175],p=[0,.315,.022],x=[0,.81,.36];f(i,g,p,.031,o),f(i,p,[0,.68,.399],.037,o),f(i,[0,.724,-.13],x,.026,o),f(i,x,[0,.64,.41],.038,c),f(i,[-.15,.315,.022],[.15,.315,.022],.036,l);const v=new Ye(new ei(1,16,10),d);v.position.set(0,.835,-.167),v.scale.set(.115,.044,.168),i.add(v);for(const N of[-1,1]){f(i,[.064*N,.341,-.538],[0,.724,-.13],.016,o),f(i,[.064*N,.341,-.538],p,.016,o),f(a,[.063*N,.341,0],[.047*N,.65,-.13],.021,o),f(a,[0,.65,-.13],[0,.975,-.209],.024,h),f(a,[0,.975,-.209],[N*.188,1.046,-.132],.017,h),f(a,[N*.188,1.046,-.132],[N*.337,1.05,-.165],.023,d),f(a,[N*.181,1.038,-.12],[N*.306,1.01,-.088],.009,l);const B=new Va([new nn(N*.183,1.04,-.122),new nn(N*.098,.946,.055),new nn(-N*.09,.805,.012),new nn(0,.66,-.14)]);a.add(new Ye(new Vs(B,12,.004,6),l)),f(i,[-.101,.315+N*.083,.022],[-.101,.341+N*.046,-.538],.006,l)}const _=new Ye(new ei(.031,22,14),r(12753750,.62)),M=new Ye(new Ln(.032,.028,.009,24),l);M.position.set(-.153,1.063,-.148),a.add(M),_.scale.y=.73,_.position.set(-.153,1.069,-.148),a.add(_);const y=new Lt;y.position.set(-.1,.315,.022),m(y,.083,.013,l),i.add(y);const A=[1,-1].map(N=>{const B=new Lt,L=new Ye(new ln(.1,.027,.083),l);return B.position.set(N*.112,.315,.022),f(B,[0,0,0],[0,-.157,0],.014,h),L.position.set(N*.033,-.157,0),B.add(L),i.add(B),{axle:B,pedal:L}}),C=Tv(a);let w=1;i.traverse(N=>{N instanceof Ye&&(N.layers.enable(2),N.receiveShadow=!0)});let S=4.2;function T(N,B,L){return Math.max(N.level(B(L)),N.level(B(L-.15))-.035,N.level(B(L+.15))-.035,N.level(B(L-.28))-.146,N.level(B(L+.28))-.146)}function P(N,B,L,z,q,H,X,ne,me=0,ke=1,Ve=!1){const Xe=Math.sin(z),tt=Math.cos(z),ee=ue=>[B[0]+ue*Xe,B[1]+ue*tt],te=T(N,ee,.538),he=T(N,ee,-.538);t.position.set(0,0,0),t.rotation.set(0,0,0),n.rotation.set(0,0,0),a.rotation.y=-H.steer;for(const ue of b)ue.rotation.x=H.wheel;A.forEach(({axle:ue,pedal:le},Se)=>{ue.rotation.x=H.crank+Se*Math.PI,le.rotation.x=-ue.rotation.x}),t.updateMatrixWorld(!0);const _e=ue=>[B[0]-ue*Math.sin(z+me),B[1]-ue*Math.cos(z+me)];let pe=0;if(X)for(let ue=.2;ue<4.51&&N.free(_e(ue));ue+=.2)pe=ue;S=ne?Math.min(pe,S+ne*4):pe,s.visible=X&&S>1.65;const je=1-za.smoothstep(H.speed,.13,.94);w=yt(w,je,ne?1-Math.exp(-ne*10):1);const rt=Math.max(1-ke,w);C(s.visible,H.speed,ke),s.visible&&e(A.map(({pedal:ue})=>Ai(ue)),[1,-1].map(ue=>a.localToWorld(new nn(ue*.246,1.075,-.18))),!1,ke,rt,H.stand,H.braking),t.position.set(B[0],(te+he)*.5,-B[1]),t.rotation.y=Math.PI-z,n.rotation.set(-Math.atan2(te-he,1.076),0,H.lean);const ie=H.rolling,Y=H.surface==="concrete"?Math.pow(Math.max(0,Math.cos(ie*3.9)),15)*.0045:0,I=Ve?0:Math.min(1,H.speed*.24)*(Y+Vu[H.surface].texture*.0026*Math.sin(ie*3.7)+.0013*Math.sin(ie*8.15)+.0018*Math.sin(H.crank*2)),ae=s.visible?S:.303*ke,se=Math.sin(ke*Math.PI),xe=yt(1.68,1.402,ke)+se*.035+I+(Ve?0:.065*H.stand-.04*H.braking),$=s.visible?_e(ae):ee(-ae);return s.visible||($[0]-=.144*se*tt,$[1]+=.144*se*Xe),{p:$,yaw:z+(s.visible?me:0),y:L+(s.visible?1.68+ae*yt(.13,.153,ke):xe),pitch:s.visible?at(q-.185,-.56,.09):at(q-.204*ke-.06*se,-.66,.45),roll:s.visible?0:-H.lean*.28+.042*se}}return{group:t,update:P}}const Rv=new Set("CCCS COB DHSC EST FC HAR HPER IHS IRB LAN LIB LSC LSCA MAC MASH MCC MCS MEAD MH PHYT PRIN SFAC SRH SSA TORW WTH WFPA".split(" ")),Iv=s=>s.aliases.find(e=>Rv.has(e)),ju={"UCA-A253BAF3":["主楼","老主楼","旧主楼"],"UCA-764BF050":["托雷森图书馆","图书馆","托里森图书馆"],"UCA-ABCA284A":["学生中心","学生活动中心","Ronnie Williams","RWSC"],"UCA-6EB191C3":["数学、计算机与技术楼","MCST","计算机楼","计算机科学","数学楼","数学系","电脑系","CS"],"UCA-96E8526C":["希希特尔艺术楼","艺术工作室","美术楼","艺术楼"],"UCA-D52165EB":["学生健康中心","校医院","医务室","健康中心","SHC"],"UCA-687D4C0E":["马什伯恩楼","教育学院","教育楼","Mashburn"],"UCA-27769218":["哈林楼"],"UCA-3561D0BE":["温戈楼"],"UCA-644EDCBD":["麦卡利斯特楼"],"UCA-25B790B9":["康威科学中心","天文馆"],"UCA-37EB1A6E":["康威楼"],"UCA-1CF63585":["商学院","商科楼"],"UCA-5719F8C2":["埃斯蒂斯体育场","橄榄球场"],"UCA-01AB91D8":["法里斯中心","体育馆"],"UCA-7704FEEC":["综合健康科学楼","社区诊所"],"UCA-D3BBB2A2":["伯纳德楼"],"UCA-CD84CE5E":["欧比楼"],"UCA-9F74DEB7":["多纳吉楼","迎新中心","访客中心"],"UCA-0AA19B29":["麦卡斯特兰楼","画廊"],"UCA-136AE21C":["温德盖特艺术中心","表演艺术中心"],"UCA-CB0295F6":["斯诺艺术中心","美术中心"],"UCA-6F949FA3":["学生健身中心","健身房","游泳馆"],"UCA-A2EF87F0":["刘易斯科学中心","生物系"],"UCA-F169D2CF":["雷诺兹表演厅","剧场"]},Md={"Police Department":"校园警察局",Cafeteria:"食堂","Bear Village":"熊村公寓",Apartments:"公寓","Stadium Park":"体育场公寓","Storm Shelter":"避难所",Chapel:"礼拜堂","Residence Hall":"宿舍","Conference Center":"会议中心",Psychology:"心理咨询","Physical Therapy":"物理治疗","Greek Village":"希腊村",Alumni:"校友",Recreation:"健身",Soccer:"足球",Stadium:"体育场","Health Sciences":"健康科学","Science Center":"科学中心",Building:"楼"},Sd=s=>{var e;return(e=ju[s.id])==null?void 0:e[0]},wd=s=>s.toLowerCase().normalize("NFKC").replace(/[\s.,、'’&_-]/g,"");function Pv(s){const e=s.map(t=>{const n=[t.name,t.id,...t.aliases,...ju[t.id]||[]],i=Object.keys(Md).filter(a=>t.name.includes(a)).map(a=>Md[a]);return{b:t,terms:n.concat(i).map(wd)}});return t=>{const n=wd(t);return n?e.map(({b:a,terms:r})=>{const o=r.includes(n)?0:r.some(c=>c.startsWith(n))?1:r.some(c=>c.includes(n))?2:3;return{b:a,rank:o}}).filter(a=>a.rank<3).sort((a,r)=>a.rank-r.rank).map(a=>a.b):s}}function Uv(s,e){var i;const t=s.data.stops.indexOf(e.id);if(t!==-1)return{p:[...on[t].pos],yaw:Dt(on[t].pos,on[t].target),pitch:on[t].pitch};const n=[...s.visits.stopsById[e.id]];return{p:n,yaw:Dt(n,((i=e.front)==null?void 0:i.origin)||e.origin),pitch:.104}}function Lv(s,e,t){const n=t*t*(3-2*t),i=1-n,a=e.yaw-s.yaw,r=n*n*n,o=(h,d)=>yt(h,d,n),c=1-i*i,l=76*n*i;return{p:[yt(s.p[0],e.p[0],c)-Math.sin(e.yaw)*l,yt(s.p[1],e.p[1],c)-Math.cos(e.yaw)*l],y:o(s.y,e.y),yaw:s.yaw+Math.atan2(Math.sin(a),Math.cos(a))*n,pitch:yt(s.pitch,e.pitch,r)}}function Dv(s,e,t,n){const i=e.atlas,a=[...s.data.stops,"UCA-5719F8C2","UCA-644EDCBD","UCA-37EB1A6E","UCA-F169D2CF","UCA-9F74DEB7","UCA-EF4AFF04","UCA-136AE21C","UCA-D3BBB2A2","UCA-27769218","UCA-3561D0BE","UCA-A2EF87F0","UCA-1CF63585"],r=b=>{const g=s.data.stops.indexOf(b.id);return g!==-1?Vd()[g]:oe("",Sd(b)||"")||b.name.replace("Mathematics, Computer Science and Technology Building","MCST").replace("Windgate Center for Fine and Performing Arts","Windgate Center").replace(/^Bear Village Bldg 1$/,"Bear Village")},o=[...s.data.stops,"UCA-6EB191C3","UCA-D52165EB","UCA-96E8526C","UCA-687D4C0E"],c=s.houses.slice().sort((b,g)=>{const p=x=>o.includes(x.id)?o.indexOf(x.id):Zn[x.id]?8:a.includes(x.id)?12:x.name.startsWith("Unnamed")?40:32;return p(b)-p(g)||b.name.localeCompare(g.name)}),l=c.filter(b=>a.includes(b.id)).map(b=>{const g=document.createElement("button");return g.dataset.building=b.id,g.onclick=()=>t(b),V("pins").append(g),{b,btn:g}});function h(){const b=V("intro").getBoundingClientRect(),g=[];for(const{b:p,btn:x}of l){const[v,_,M]=i.project(p.origin,p.base+p.height*.8);x.textContent!==r(p)&&(x.textContent=r(p));const y=8*r(p).length+32,A=M>1||v<y*.5+8||v>innerWidth-y*.5-12||_<143||_>innerHeight-24||_>b.top-10&&v<b.right+y*.5+22||v>innerWidth-y*.5-97&&Math.abs(_-innerHeight*.5)<128||g.some(([C,w,S])=>Math.abs(v-C)<(y+S)*.5+16&&Math.abs(w-_)<65);x.hidden=A,!A&&(x.style.left=v+"px",x.style.top=_+"px",g.push([v,_,y]))}}const d=Pv(c);function u(b,g=!1,p=""){V("inner").innerHTML='<h2 id="heading"></h2><div id="modes"><button id="byRoute"></button><button id="byAir"></button></div><div id="from"></div><input id="search" type="search" autocomplete="off"><div class="links" id="directory"></div><footer></footer>',V("heading").textContent=oe("Find a building","查找建筑")+" · "+c.length;const x=V("search");x.placeholder=oe("Name or class code, e.g. LIB, MCS","楼名、别名或课程楼号，如 LIB、MCS"),x.setAttribute("aria-label",x.placeholder),V("byRoute").innerHTML=xt("directions")+oe("From here","从这里出发"),V("byAir").innerHTML=xt("pin")+oe("Fly there","直接飞到"),V("inner").querySelector("footer").textContent=oe("Virtual campus only · Entrances are reconstructed.","仅供虚拟校园漫游，门位按模型标注。");const v=()=>{const _=d(x.value);V("byRoute").setAttribute("aria-pressed",String(g)),V("byAir").setAttribute("aria-pressed",String(!g)),V("from").textContent=g?oe("Start near ","出发位置 · ")+p+oe("","附近"):oe("Land at an outdoor viewpoint","降落在建筑的室外观景点");const M=V("directory");M.replaceChildren();for(const y of _){const A=document.createElement("button"),C=document.createElement("span"),w=document.createElement("small");C.textContent=r(y);const S=y.id==="UCA-6EB191C3"?oe("Math & Computer Science","MCST"):oe(Sd(y)||"",y.name===r(y)?"":y.name);w.textContent=[Iv(y),S,g?Zn[y.id]?oe("Entrance","门前"):oe("Viewpoint","观景点"):""].filter(Boolean).join(" · "),C.append(w),A.dataset.id=y.id,A.innerHTML=xt(g?"directions":"pin")+xt("next"),A.insertBefore(C,A.lastChild),A.onclick=()=>{b.close(),g?n(y):t(y)},M.append(A)}M.scrollTop=0,_.length||(M.textContent=oe("No matching buildings","未找到匹配的建筑"))};V("byAir").onclick=()=>{g=!1,v(),x.focus()},V("byRoute").onclick=()=>{g=!0,v(),x.focus()},x.oninput=v,x.onkeydown=_=>{var M;_.key!=="Enter"||_.isComposing||(_.preventDefault(),_.stopPropagation(),(M=V("directory").querySelector("button"))==null||M.click())},v(),b.showModal(),x.focus()}function f(b){i.span=at(i.span*b,130,innerWidth<620?3900:2500)}function m(b,g){const p=i.pick(b,g),x=V("hover");x.hidden=!p,p&&(x.textContent=r(p),x.style.left=at(b,140,innerWidth-140)+"px",x.style.top=Math.max(g-50,16)+"px")}return{draw:h,search:d,directory:u,zoom:f,name:r,hover:m}}class Ad{constructor(e){k(this,"failures",new Map);k(this,"timer");this.resume=e}get size(){return this.failures.size}get exhausted(){return[...this.failures.values()].some(e=>!isFinite(e.after))}has(e){return this.failures.has(e)}blocked(e){var t;return(((t=this.failures.get(e))==null?void 0:t.after)??0)>performance.now()}fail(e){var i;const t=(((i=this.failures.get(e))==null?void 0:i.attempt)??0)+1,n=[950,3e3,8e3][t-1]??1/0;this.failures.set(e,{attempt:t,after:performance.now()+n}),this.schedule()}clear(e){this.failures.delete(e)&&this.schedule()}retry(){if(this.size){for(const e of this.failures.values())e.attempt=0,e.after=0;this.schedule(),this.resume()}}schedule(){window.clearTimeout(this.timer);let e=1/0;const t=performance.now();for(const{after:n}of this.failures.values())n>t&&(e=Math.min(e,n));isFinite(e)&&(this.timer=window.setTimeout(()=>{this.resume(),this.schedule()},Math.ceil(e-t)+1))}}function Wu(s,e,t,n,i,a){const r=new ln(e-s,n-t,a-i);return r.translate((s+e)/2,(t+n)/2,(i+a)/2),r}function Xu(s){const e=Ws(s);for(const t of s)t.dispose();return e}function jl(s,e,t){const n=new Ye(e,t);n.userData.nearDetail=!0,s.add(n)}function Wl(s,e){const t=new Dn;let n=!1;return s.traverse(i=>{if(!i.isMesh)return;const a=i.material;Array.isArray(a)||!e.test(a.name)||(i.geometry.computeBoundingBox(),t.union(i.geometry.boundingBox),n=!0)}),n?t:null}function Xl(s,e,t){const n=new Map;return s.traverse(i=>{if(!(i instanceof Ye)||!e.test(i.material.name))return;const a=i.geometry.attributes.position;for(let r=0;r<a.count;r++){const o=new D().fromBufferAttribute(a,r);Math.abs(o.y-t)<.002&&n.set(o.x.toFixed(3)+","+o.z.toFixed(3),o)}}),[...n.values()]}function Nv(s){const e=Wl(s,/^Column stone$/);if(!e)return;const t=e.min.y,n=Xl(s,/^Column stone$/,t).sort((a,r)=>a.z-r.z);if(n.length!==16)return;const i=[];for(let a=0;a<16;a+=4){const{min:r,max:o}=new Dn().setFromPoints(n.slice(a,a+4));i.push(Wu(r.x-.026,o.x+.026,t-.016,t+.036,r.z-.026,o.z+.026))}jl(s,Xu(i),new Qt({color:14207926,roughness:.72,name:"MCST plinth course"}))}function kv(s){const e=/concrete landing/,t=Wl(s,e);if(!t)return;const n=t.max.y,i=Xl(s,e,n).sort((l,h)=>h.z-l.z);if(i.length!==4)return;const[a,r]=i.slice(0,2).sort((l,h)=>l.x-h.x),o=a.clone().lerp(r,.5),c=new ln(a.distanceTo(r)-.025,.038,.051);c.rotateY(-Math.atan2(r.z-a.z,r.x-a.x)),c.translate(o.x,n-.017,o.z),jl(s,c,new Qt({color:11578272,roughness:.74,name:"Torreyson landing nosing"}))}function Fv(s){const e=Wl(s,/^Cast stone$/);if(!e)return;const t=e.max.y,n=Xl(s,/^Cast stone$/,t).filter(c=>c.x>e.max.x-.01);if(n.length<2)return;const i=new Dn().setFromPoints(n),o=[Wu(e.max.x-.008,e.max.x+.02,t-.04,t,i.min.z+.012,i.max.z-.012)];jl(s,Xu(o),new Qt({color:13156528,roughness:.65,name:"Student Center fascia"}))}function Ov(s,e){e==="mcst-north.glb"?Nv(s):e==="UCA-764BF050.glb"?kv(s):e==="student-center-north.glb"&&Fv(s)}const ft=16117209,ct=12498082,ht=16382192,Gi=6643541,Zt=2698802,di=[-1,1];class Bv{constructor(e){k(this,"groups",new Map);this.root=e}add(e,t,n="Trim stone"){const i=new Oe(t),a=e.getAttribute("position").count,r=new Float32Array(a*3);for(let o=0;o<a;o++)i.toArray(r,3*o);e.setAttribute("color",new Jt(r,3)),this.groups.has(n)||this.groups.set(n,[]),this.groups.get(n).push(e)}box(e,t,n,i,a,r,o=ft,c="Trim stone",l=0){this.add(new ln(i,a,r).rotateY(l).translate(e,t,n),o,c)}plane(e,t,n=0){const i=Math.cos(n),a=Math.sin(n);return(r,o,c,l,h,d,u=ht,f="Satin profiles")=>this.box(e+i*r-a*c,o,t+i*c+a*r,l,h,d,u,f,-n)}bar(e,t,n,i,a=ft,r="Trim stone"){const o=new D(...t).sub(new D(...e)),c=new ln(n,i,o.length());Math.abs(o.y)<1e-6?c.rotateY(Math.atan2(o.x,o.z)):Math.abs(o.x)<1e-6?c.rotateX(-Math.atan2(o.y,o.z)):c.applyQuaternion(new Nt().setFromUnitVectors(new D(0,0,1),o.normalize())),this.add(c.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),a,r)}disk(e,t,n,i,a,r,o="Trim stone",c=40){this.add(new Ln(i,i,a,c).rotateZ(-Math.PI/2).translate(e,t,n),r,o)}arch(e,t,n,i,a,r,o,c=ft,l="Trim stone",h=!1){const d=new Ya,u=Math.max(16,Math.ceil(o*22));for(let m=0;m<=u;m++){const b=o*(2*m/u-1),g=-i*Math.sin(b),p=i*Math.cos(b);m?d.lineTo(g,p):d.moveTo(g,p)}if(!h)for(let m=u;m>=0;m--){const b=o*(2*m/u-1);d.lineTo(-a*Math.sin(b),a*Math.cos(b))}d.closePath();const f=new zs(d,{depth:r,bevelEnabled:!1});f.setIndex(Array.from({length:f.attributes.position.count},(m,b)=>b)),this.add(f.rotateY(Math.PI/2).translate(e-r/2,t,n),c,l)}rim(e,t,n,i,a,r=ft,o="Trim stone"){this.add(new Hs(i,a,6,40).rotateY(Math.PI/2).translate(e,t,n),r,o)}cut(e,t=()=>!0){this.root.traverse(n=>{if(!(n instanceof Ye)||n.material.name!==e)return;const i=n.geometry,a=i.attributes.position,r=i.index,o=[];for(let c=0;c<((r==null?void 0:r.count)??a.count);c+=3){const l=r?r.getX(c):c,h=r?r.getX(c+1):c+1,d=r?r.getX(c+2):c+2;[l,h,d].every(u=>t(a.getX(u),a.getY(u),a.getZ(u)))||o.push(l,h,d)}i.setIndex(o)})}finish(){for(const[e,t]of this.groups){const n=Ws(t);for(const r of t)r.dispose();const i=new Qt({name:e,vertexColors:!0,roughness:e==="Satin profiles"?.41:.78,metalness:e==="Satin profiles"?.21:0}),a=new Ye(n,i);a.name="Entrance · "+e,this.root.add(a)}}}function Xs(s,e,t,n,i,a,r,o=ht,c="business"){const l=s.plane(e,t,n),h=a/2,d=i+r/2;l(0,d,0,.055,r,a,Zt);for(const u of di){const f=u*h/2;if(l(.035,d,f,.019,r-.12,h-.085,16777215,"Entrance glass"),l(.079,d,u*h,.115,r+.07,.098,o),l(.074,d,u*.031,.093,r,.047,o),l(.081,i+.134,f,.081,.219,h-.071,o),l(.085,i+r-.066,f,.09,.107,h-.066,o),(c==="business"||c==="sliding")&&l(.083,i+1.033,f,.082,.097,h-.061,o),c==="panel"){l(.08,i+.484,f,.098,.798,h-.059,o),l(.132,i+.46,f,.02,.549,h-.214,ct),l(.153,i+.46,f,.027,.497,h-.269,ft),l(.092,i+1.606,f,.083,1.438,.041,o);for(const m of[1.348,1.846])l(.091,i+m,f,.081,.045,h-.05,o)}if(c==="sliding"){l(.051,i+1.42,f,.014,.038,h-.066,ct),l(.136,i+1.057,u*.071,.031,2.036,.024,Gi);continue}for(const m of[.28,r-.31])l(.144,i+m,u*(h-.042),.031,.144,.035,Gi),l(.16,i+m,u*(h-.042),.009,.11,.023,o);l(.216,i+1.126,u*.14,.04,.515,.039,14141094);for(const m of[.91,1.337])l(.141,i+m,u*.14,.144,.034,.038,ct);if(l(.145,i+r-.058,u*(h-.215),.066,.076,.26,ct),c==="science"||c==="business"){const m=n,b=Math.cos(m),g=Math.sin(m);s.add(new Ln(.053,.053,.011,20).rotateZ(-Math.PI/2).rotateY(-m).translate(e+b*.058-g*f,i+1.57,t+g*.058+b*f),ft,"Satin profiles")}}l(.074,i+r,0,.126,.085,a+.17,o),l(.135,i+.015,0,.27,.03,a+.22,ct)}const Fr=.72;function zv(s){s.traverse(e=>{if(!(e instanceof Ye)||!["Brick","Glass","Window frame","Trim stone"].includes(e.material.name))return;const{position:t,uv:n}=e.geometry.attributes,i=e.material.name==="Brick";for(let a=0;a<t.count;a++){const r=t.getY(a);if(t.getX(a)<27.8||Math.abs(t.getZ(a))>9.61||r<10.48||r>13.51)continue;const o=Fr*Math.min(1,(13.55-r)/1.35);t.setY(a,r+o),i&&n.setY(a,-(r+o)/1.4)}e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere()})}function Hv(s){s.cut("Tympanum"),s.cut("Trim white"),s.root.traverse(r=>{if(!(r instanceof Ye)||r.material.name!=="Brick")return;const{position:o,uv:c,normal:l}=r.geometry.attributes;for(let h=0;h<o.count;h++)o.getX(h)>27.99&&o.getY(h)>14.89&&l.getX(h)>.98&&c.setXY(h,-o.getZ(h)/1.4,-o.getY(h)/1.4)});const e=16.28;s.disk(28.09,e,0,.85,.16,ft),s.disk(28.18,e,0,.691,.04,Zt),s.rim(28.176,e,0,.83,.043),s.rim(28.207,e,0,.692,.029,ct);for(let r=-7;r<=7;r++){const o=r*.084;s.box(28.222,e+o,0,.058,.041,2*Math.sqrt(.664**2-o*o),7627353,"Satin profiles")}for(let r=-2;r<=2;r++){const o=r*1.9;s.box(28.115,10.54+Fr,o,.29,.128,1.31),s.box(28.079,10.443+Fr,o,.19,.068,1.13,ct),s.box(28.032,12.255+Fr,o,.088,.105,1.13,7882810)}const t=r=>28.47-.009*r*r,n=[.26,1.13,3.15,4.67,5.72,8.82];for(let r=-7;r<=7;r++){const o=r*.886,c=o+.886,l=t(o),h=t(c);if(s.box(l+.046,4.53,o,.11,8.54,.059,ht,"Satin profiles"),r===7)break;const d=Math.hypot(c-o,h-l),u=s.plane((l+h)*.5,(o+c)*.5,Math.atan2(l-h,c-o));for(let f=1;f<n.length;f++){const m=n[f-1],b=n[f];u(0,(m+b)*.5,0,.033,b-m-.031,d-.013,16777215,"Entrance glass"),u(.035,m+.01,0,.102,.058,d,ht)}}const i=r=>29.91+.009*(6.5**2-r*r);function a(r,o,c,l,h){const d=new ln(1,c,r*2,1,1,44),u=d.attributes.position;for(let f=0;f<u.count;f++){const m=u.getX(f)>0;u.setX(f,m?i(u.getZ(f))+o:27.997)}d.computeVertexNormals(),s.add(d.translate(0,l,0),h)}a(6.5,0,1.4,9.5,ft),a(6.56,.107,.058,10.216,ct);for(let r=-5;r<=5;r++){const o=1.1818181818181819,c=r*o,l=c-o/2,h=c+o/2,d=s.plane(i(c)+.022,c,Math.atan2(i(l)-i(h),o));d(0,9.503,0,.064,1.388,Math.hypot(i(l)-i(h),o)-.012,r%2?15656403:ft,"Trim stone"),d(.017,8.812,0,.075,.048,o,13024171,"Trim stone")}for(const r of[-2.62,0,2.62])s.box(29.36,8.778,r,.24,.046,.24,Zt,"Satin profiles"),s.box(29.36,8.747,r,.181,.024,.181,ft,"Lamp globe");for(const r of di)s.box(28.682,1.678,r*1.8,.455,2.836,.94),s.box(28.68,.349,r*1.8,.52,.16,.99,ct),s.box(28.76,1.68,r*1.322,.188,2.806,.046,ct);s.box(28.68,3.89,0,.447,1.58,4.54);for(let r=-2;r<=2;r++)s.box(28.91,3.894,r*.907,.035,1.566,.895,r===0?15721422:ft);s.box(28.86,4.685,0,.19,.049,4.59,ct);for(const r of[-1.31,1.31])s.box(28.636,1.71,r,.117,2.84,.061,ht,"Satin profiles");s.box(28.577,1.685,0,.049,2.84,2.667,ht,"Entrance glass");for(const r of[.348,1.164,2.542,3.062])s.box(28.64,r,0,.11,.071,2.66,ht,"Satin profiles");for(const r of[-.84,.84])s.box(28.66,2.794,r,.093,.506,.056,ht,"Satin profiles");Xs(s,28.628,0,0,.28,1.69,2.251,ht,"science")}function Vv(s){s.cut("Door frame"),s.cut("Door glass");for(const a of di){const r=.743*a,o=s.plane(18.999,6.84*a,r);o(-.15,1.136,0,.302,2.276,2.314,Gi),Xs(s,19.026,6.864*a,r,.052,2.109,2.135),o(.074,2.279,0,.182,.121,2.37),o(.04,2.446,0,.05,.207,2.27,ht,"Entrance glass");for(const c of[-1.12,0,1.12])o(.092,2.44,c,.097,.303,.062);o(.11,2.597,0,.13,.073,2.35);for(const[c,l,h,d]of[[18.72,.19,.115,ht],[18.54,.09,.06,ct],[18.42,.088,.052,ft]])s.bar([22.696,c,0],[22.696,c-4.745,a*10.02],l,h,d);for(const c of[3.24,9.54]){s.box(21.85,11.56,a*c,1.332,.086,1.35,ft);for(const[l,h,d]of[[11.136,.49,.028],[11.24,.529,.041],[11.399,.574,.024],[.856,.59,.032]])s.add(new Hs(h,d,6,32).rotateX(Math.PI/2).translate(21.85,l,a*c),ft);s.box(21.85,.733,a*c,1.313,.117,1.34,ct)}}s.cut("Tympanum");const e=new Ya;e.moveTo(-10.11,13.845),e.lineTo(10.11,13.845),e.lineTo(0,18.64),e.closePath();const t=new zs(e,{depth:.108,bevelEnabled:!1});t.setIndex(Array.from({length:t.attributes.position.count},(a,r)=>r)),s.add(t.rotateY(Math.PI/2).translate(22.37,0,0),15064267);for(const a of[-8,-6,-4,-2,2,4,6,8]){const r=4.37-Math.abs(a)*.471;s.box(22.485,13.918+r/2,a,.019,r,.017,ct)}s.box(22.656,13.878,0,.34,.127,20.97),s.box(22.616,13.753,0,.307,.061,20.89,ct);const n=15.952;s.disk(22.531,n,0,.738,.118,ct),s.disk(22.602,n,0,.642,.098,ft),s.rim(22.657,n,0,.676,.054,ht),s.rim(22.664,n,0,.559,.016,ct);for(let a=0;a<4;a++){const r=a*Math.PI/2;s.box(22.605,n+.754*Math.cos(r),.754*Math.sin(r),.228,.254,.254)}const i=7.33;for(const a of[.502,1.311,1.415])s.arch(21.698,i,0,a,a-.042,.077,Math.PI/2,ht,"Satin profiles");for(let a=-3;a<=3;a++){const r=a*Math.PI/8;s.bar([21.697,i,0],[21.697,i+1.33*Math.cos(r),1.33*Math.sin(r)],.081,.037,ht,"Satin profiles")}for(const a of[-1.387,0,1.387])s.box(21.69,3.664,a,.084,7.33,.067,ht,"Satin profiles");for(const a of[1.299,2.601,3.899,5.201,7.33])s.box(21.683,a,0,.097,.057,2.812,ht,"Satin profiles")}function Gv(s){s.cut("Door frame"),s.cut("Door glass");for(const e of[-1.64,0,1.64]){const t=e*.043,n=24.5-.0215*e*e,i=s.plane(n,e,t);Xs(s,n+.085,e,t,.035,1.525,2.118,ht,"sliding"),i(.069,2.335,0,.137,.322,1.671,ht),i(.151,2.203,0,.057,.077,1.625,ct),i(.15,2.45,0,.032,.023,1.642,Gi),i(.182,2.318,0,.078,.089,.215,Zt);for(const a of di)i(.115,1.144,.811*a,.192,2.255,.059,ct);s.box(25.707,3.016,e,.303,.053,.28,Zt,"Satin profiles"),s.box(25.707,2.988,e,.24,.034,.219,ht,"Lamp globe")}for(const[e,t,n,i,a]of[[4.421,.45,.098,7.98,ft],[4.334,.331,.054,7.91,Gi],[4.25,.318,.104,7.87,ft],[3.16,.19,.051,7.681,ct],[3.061,.248,.127,7.748,ft]])s.box(26.623,e,0,t,n,i,a);for(const e of[-2.55,-1.28,0,1.28,2.55])s.box(26.69,3.675,e,.015,.968,.014,ct);for(const e of[-2.46,-.82,.82,2.46])s.box(25.602,3.034,e,2.05,.021,.022,ct);for(const e of di){const t=e*3.293;for(const[n,i,a,r,o]of[[2.941,1.545,.148,1.007,ft],[2.805,1.421,.132,.897,ct],[-.19,1.465,.583,.929,ct],[.134,1.531,.103,.993,ft]])s.box(25.925,n,t,i,a,r,o);s.box(26.614,1.142,t,.051,.241,.201,Zt,"Satin profiles"),s.disk(26.648,1.142,t,.083,.028,ct,"Satin profiles"),s.disk(26.668,1.142,t,.061,.024,5597046,"Satin profiles"),s.rim(26.686,1.142,t,.044,.004,ht,"Satin profiles")}}function qu(s){if(s.hasAttribute("pane"))return;const e=s.getAttribute("position"),t=s.index,n=Int32Array.from({length:e.count},(h,d)=>d);function i(h){for(;n[h]!==h;)n[h]=n[n[h]],h=n[h];return h}const a=new Map;for(let h=0;h<e.count;h++){const d=e.getX(h)+","+e.getY(h)+","+e.getZ(h),u=a.get(d);u===void 0?a.set(d,h):n[h]=u}for(let h=0;h+2<((t==null?void 0:t.count)??e.count);h+=3){const d=i(t?t.getX(h):h);n[i(t?t.getX(h+1):h+1)]=d,n[i(t?t.getX(h+2):h+2)]=d}const r=new Map,o=new D;for(let h=0;h<e.count;h++){const d=i(h);r.has(d)||r.set(d,new Dn),r.get(d).expandByPoint(o.fromBufferAttribute(e,h))}const c=new Jt(new Float32Array(e.count*3),3),l=new Jt(new Float32Array(e.count*3),3);for(let h=0;h<e.count;h++){const{min:d,max:u}=r.get(i(h)),f=Math.sin((d.x+u.x)*13.73+(d.y+u.y)*47.53+(d.z+u.z)*16.81)*15731.83,m=(e.getY(h)-d.y)/Math.max(.001,u.y-d.y),b=u.x-d.x>u.z-d.z?(e.getX(h)-d.x)/Math.max(.001,u.x-d.x):(e.getZ(h)-d.z)/Math.max(.001,u.z-d.z);c.setXYZ(h,f-Math.floor(f),m,b);const g=u.x-d.x,p=u.z-d.z;l.setXYZ(h,Math.max(.22,Math.hypot(g,p)),Math.max(.3,u.y-d.y),g>p?1:0)}s.setAttribute("pane",c),s.setAttribute("span",l)}class jv{constructor(e,t,n){k(this,"active");k(this,"pending");k(this,"lens");k(this,"face",-1);k(this,"pos",[1/0,1/0]);k(this,"start",[0,0]);k(this,"signature","");k(this,"nextSignature","");k(this,"probes",[]);k(this,"cube",{value:null});k(this,"valid",{value:0});k(this,"origin",{value:new D});k(this,"updates",0);this.world=e,this.night=t;const i=()=>new gu(n?128:384,{generateMipmaps:!0,minFilter:li,type:n?Pn:ti});this.active=i(),this.pending=i(),this.lens=new pu(.18,590,this.pending),this.lens.coordinateSystem=$n,this.lens.updateCoordinateSystem();for(const[a,{point:r}]of Object.entries(Zn)){const o=e.visits.stopsById[a];this.probes.push([o,r])}this.probes.push([e.visits.stopsById["UCA-687D4C0E"],[-314,10]])}get reflection(){return{localSky:this.cube,localValid:this.valid,localEye:this.origin}}get ready(){return this.valid.value===1&&this.face<0}update(e,t,n,i,a,r){if(Ue(this.pos,i)>90&&(this.valid.value=0),this.face>=0&&(Ue(this.start,i)>30||a!==this.nextSignature)&&(this.face=-1),this.face<0){if(this.valid.value&&this.signature===a&&Ue(this.pos,i)<34||!r)return!1;let h=i,d=40;for(const[u,f]of this.probes){const m=Math.min(Ue(i,u),Ue(i,f)*1.15);m<d&&(h=f,d=m)}this.lens.position.set(h[0],this.world.level(h)+3.3,-h[1]),this.lens.updateMatrixWorld(!0),this.face=0,this.nextSignature=a,this.start=[...i]}const o=n.position.clone(),c=[];t.traverseVisible(h=>{(h.layers.isEnabled(2)||h.userData.noReflection)&&(c.push(h),h.visible=!1)}),n.position.copy(this.lens.position);const l=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1,this.pending.texture.generateMipmaps=this.face===5,e.setRenderTarget(this.pending,this.face);try{e.render(t,this.lens.children[this.face])}finally{e.setRenderTarget(null),e.shadowMap.needsUpdate=l,n.position.copy(o);for(const h of c)h.visible=!0}if(++this.face===6){const h=this.active;this.active=this.pending,this.pending=h,this.cube.value=this.active.texture,this.origin.value.copy(this.lens.position),this.signature=this.nextSignature,this.pos=this.start,this.face=-1,this.valid.value=1,this.updates++}return this.face>=0}apply(e,t,n){qu(n);const i=e.name.toLowerCase(),a=/door|curtain|entrance/.test(i);e.color.setRGB(.012,.019,.024),e.roughness=za.clamp(e.roughness,.1,.24),e.metalness=0,e.customProgramCacheKey=()=>"campus-glass",e.onBeforeCompile=r=>{Object.assign(r.uniforms,{district:this.cube,probeReady:this.valid,probeEye:this.origin,groundLevel:{value:t},night:this.night,clearPane:{value:a?1:0}}),r.vertexShader=`attribute vec3 pane,span; varying vec3 facade,opening; varying vec4 section;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
opening=pane;section=vec4(span.xy,(mat3(modelMatrix)*vec3(span.z,0.,1.-span.z)).xz);facade=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`
        varying vec3 facade,opening; varying vec4 section;
        uniform samplerCube district;
        uniform vec3 probeEye;
        uniform float probeReady,groundLevel,night,clearPane;
        float grainCell(vec2 p){
          vec3 t=fract(p.xyx*vec3(.1031,.103,.0973));t+=dot(t,t.yzx+33.33);
          return fract((t.x+t.y)*t.z);
        }
      `+r.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 V=normalize(vViewPosition);
        vec3 ray=inverseTransformDirection(reflect(-V,normal),viewMatrix);
        float rim=pow(clamp(1.-abs(dot(V,normal)),0.,1.),4.);
        vec2 bay=vec2(facade.x+facade.z,facade.y-groundLevel);
        float unit=opening.x;
        float pan=grainCell(vec2(unit,.45));
        vec3 local=facade-probeEye;
        vec3 dir=normalize(ray+local/max(49.,length(local)*1.8));
        dir.y+=(pan-.5)*.012;
        vec3 sky=mix(vec3(.105,.135,.099),vec3(.34,.56,.83),smoothstep(-.11,.32,ray.y));
        vec3 refl=mix(sky*(1.-night*.90),textureCube(district,dir,.87+roughnessFactor*1.5).rgb,
                      probeReady*(1.-smoothstep(52.,113.,length(local))));
        // Intersect the sightline with a room box behind the pane. Tangent
        // and width are measured on the GLB, so parallax follows the wall.
        vec3 sight=normalize(facade-cameraPosition);
        vec2 across=vec2(dot(sight.xz,normalize(section.zw)),sight.y);
        float incidence=max(.18,abs(dot(V,normal)));
        vec2 slope=across/incidence;
        float lobby=max(clearPane,step(4.4,max(section.x,section.y)));
        vec2 aperture=clamp(opening.zy,.0001,.9999);
        vec2 extent=section.xy;
        // Keep contiguous curtain walls open, with galleries at floor height.
        vec2 dim=max(extent,vec2(1.5,2.48));
        vec2 start=(aperture-.5)*extent/dim+.5;
        vec2 velocity=slope/dim;
        vec2 exitZ=mix(start,1.-start,step(vec2(0.),velocity))/max(abs(velocity),vec2(.0001));
        float depth=mix(2.05+pan*1.35,4.7,lobby);
        float hit=min(depth,min(exitZ.x,exitZ.y));
        vec2 wall=clamp(start+velocity*hit,0.,1.);
        float ceiling=step(.999,wall.y);
        float sides=step(.499,abs(wall.x-.5));
        float back=step(depth-.001,hit);
        float lit=mix(step(.52,unit),1.,lobby);
        vec3 temp=mix(vec3(1.,.55,.26),vec3(1.,.82,.60),pan);
        vec3 bulb=temp*(.031+(.43+.48*pan)*night)*lit;
        vec3 plaster=vec3(.021,.024,.028)*(.47+.53*wall.y)*(1.-night*.84)+bulb*.51;
        vec3 interior=plaster*(.66+.34*back+.49*ceiling-.23*sides);
        // A recessed door, baseboard and ceiling strips at different depths.
        float doorway=1.-smoothstep(.11,.135,abs(wall.x-.26-.47*pan));
        interior*=1.-.62*doorway*back*(1.-smoothstep(.68,.72,wall.y));
        interior*=.43+.57*smoothstep(.03,.11,wall.y);
        float strip=(1.-smoothstep(.27,.3,abs(wall.x-.5)))*
                    (1.-smoothstep(.045,.086,abs(fract(hit*.7)-.46)));
        interior+=ceiling*strip*bulb*1.65;
        vec2 screen=(start+velocity*.72)*dim;
        float floors=abs(fract(screen.y/3.19)-.016);
        float rails=1.-smoothstep(.014,.042,floors);
        float upright=1.-smoothstep(.012,.035,abs(fract(screen.x/2.7)-.5));
        interior*=1.-lobby*.71*max(rails,upright);
        float skirting=1.-smoothstep(.06,.28,fract(screen.y/3.19));
        float jamb=1.-smoothstep(.02,.10,abs(fract(screen.x/3.1)-.5));
        interior*=1.-lobby*(.33*skirting+.21*jamb);
        float panel=abs(fract(screen.x/2.7)-.23);
        float glowBar=(1.-smoothstep(.093,.12,panel))*(1.-smoothstep(.012,.027,abs(fract(screen.y/3.19)-.81)));
        interior+=lobby*glowBar*bulb*1.35;
        // A desk, shelf and alternating book spines occupy a plane in front of the back wall.
        // Window-relative positions keep the pattern stable during motion.
        vec2 furniture=start+velocity*(depth*.72);
        float visible=step(depth*.72,hit)*(1.-lobby)*step(.27,pan);
        float desk=(1.-smoothstep(.012,.024,abs(furniture.y-.28)))*step(.16,furniture.x);
        float shelf=step(.51,furniture.x)*step(.18,furniture.y)*step(furniture.y,.67);
        float boards=1.-smoothstep(.025,.085,abs(fract((furniture.y-.18)*6.)-.5));
        vec2 volume=vec2(floor(furniture.x*31.),floor(furniture.y*6.+.4));
        float binding=grainCell(volume+vec2(unit,2.));
        vec3 bookTone=mix(vec3(.38,.23,.17),vec3(.11,.21,.27),binding);
        interior=mix(interior,interior*bookTone+bulb*.035,visible*shelf*(.81+.16*boards));
        interior*=1.-desk*visible*.55;
        // Slats sit in front of the room and disappear below pixel resolution.
        vec2 shutter=aperture+slope*.104/extent;
        float drop=.24+.62*pan;
        float cover=step(.51,unit)*(1.-lobby)*smoothstep(2.8,3.36,bay.y);
        float blind=cover*smoothstep(drop-.012,drop+.012,shutter.y);
        float slatY=shutter.y*extent.y*16.;
        float slats=(.5+.5*cos(6.283185*slatY))*(1.-smoothstep(.28,.62,fwidth(slatY)));
        vec3 screenTint=(vec3(.097,.084,.069)*(1.-.94*night)+bulb*.65)*(.78+.37*slats);
        interior=mix(interior,screenTint,blind);
        vec2 reveal=smoothstep(vec2(.0),vec2(.095),min(aperture,1.-aperture)*extent);
        interior*=.39+.61*reveal.x*reveal.y;
        float reflected=mix(.156,.091,lobby)+.64*rim;
        // Recess darkening and runoff along lower corners of the opening.
        float margin=min(aperture.x,1.-aperture.x);
        float edgeDust=(1.-smoothstep(.0,.064,margin))*(1.-smoothstep(.02,.38,aperture.y));
        refl*=1.-edgeDust*.46;
        outgoingLight=interior*(1.-.75*rim)+outgoingLight*.22+
                      refl*reflected*vec3(.8,.953,1.04)*(.73+.37*pan);
        #include <opaque_fragment>`)}}}const Wv=["old-main-portico.glb","mcst-north.glb","student-center-north.glb","UCA-764BF050.glb"];function Xv(s,e){if(!Wv.includes(e))return;const t=[];function n(r,o,c,l,h,d,u,f){const m=new $e().makeRotationY(u).scale(new D(l,h,d)).setPosition(r,o,c);t.push({matrix:m,color:f})}s.updateMatrixWorld(!0);const i=new Set;if(s.traverse(r=>{if(!(r instanceof Ye)||!/^glass$|glazing/i.test(r.material.name))return;const o=r.geometry,c=o.index;if(!c||!o.attributes.normal)return;qu(o);const{position:l,normal:h,pane:d,span:u}=o.attributes;for(let f=0;f<c.count;f++){const m=c.getX(f),b=c.getX(f%3===2?f-2:f+1);if(d.getY(m)>.006||d.getY(b)>.006||u.getY(m)<.51)continue;const g=new D().fromBufferAttribute(l,m).applyMatrix4(r.matrixWorld),p=new D().fromBufferAttribute(l,b).applyMatrix4(r.matrixWorld),x=g.distanceTo(p);if(x<.38||x>5.6||Math.abs(g.y-p.y)>.009||g.y<.45)continue;const v=g.lerp(p,.5),_=v.toArray().map(w=>w.toFixed(2)).join(",");if(i.has(_))continue;i.add(_);const M=new D().fromBufferAttribute(h,m).transformDirection(r.matrixWorld);if(Math.abs(M.y)>.075)continue;const y=Math.atan2(-M.z,M.x),A=e==="UCA-764BF050.glb"?.11:.167,C=(w,S,T,P,N,B)=>{n(v.x+M.x*w,v.y+S,v.z+M.z*w,T,P,N,y,B)};C(A*.5,-.019,A,.048,x+.05,11575693),C(A-.009,-.051,.023,.018,x+.038,5457468),C(.045,.025,.09,.045,x,4209463)}}),!t.length)return;const a=new un(new ln,new Qt({name:"Anodized drip profiles",roughness:.56,metalness:.29}),t.length);t.forEach(({matrix:r,color:o},c)=>{a.setMatrixAt(c,r),a.setColorAt(c,new Oe(o))}),a.userData.nearDetail=!0,a.name="Sills, drip edges and entrance fittings",s.add(a)}const Aa={"facilities-0-0.glb":[-238,-882,-237,-881],"facilities-0-1.glb":[-315,-398,-131,-51],"facilities-0-2.glb":[-456,3,-193,710],"facilities-1-0.glb":[182,-791,190,-790],"facilities-1-1.glb":[-106,-791,202,-37],"facilities-1-2.glb":[-109,-30,279,708],"surfaces-0-0.glb":[-560,-1258,-118,-786],"surfaces-0-1.glb":[-557,-802,-118,-26],"surfaces-0-2.glb":[-649,-43,-116,734],"surfaces-0-3.glb":[-516,717,-118,817],"surfaces-1-0.glb":[-134,-1412,319,-786],"surfaces-1-1.glb":[-134,-801,565,-26],"surfaces-1-2.glb":[-134,-43,565,734],"surfaces-1-3.glb":[-126,717,428,814],"surfaces-2-1.glb":[550,-601,628,-56],"surfaces-2-2.glb":[550,138,666,397]},Yu=`(function(){"use strict";var F=(function(){var N="b9H79Tebbbe9Hk9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gvuuuuue999Gquuuuuuu99uueu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuizsdilvoirwDbqqbeqlve9Weiiviebeoweuecj:Pdkr:Tewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bl8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bvQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7boX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbra9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbwl79IV9RbDDwebcekdmxq;UMesdbk:kfvKue99euY99Qu8Jjjjjbc;W;qb9Rgs8Kjjjjbcbhzascxfcbc;Kbz:ljjjb8AdnabaeSmbabaeadcdtz:kjjjb8AkdnamcdGTmbalcrfci4gHcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhAcbhlcbhednadTmbcbhlabheadhHinaAaeydbgOci4fgCaCRbbgCceaOcrGgOtV86bbaCcu7aO4ceGalfhlaeclfheaHcufgHmbkcualcdtalcFFFFi0Ehekaecbyd;S1jjbHjjjjbbhzascxfasyd2gecdtfazBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhQdnadTmbaecufhCcbhLinabaXcdtfgKydbgAc:v;t;h;Ev2hOcbhedndninaQaOaCGgOcdtfgYydbgHcuSmeazaHcdtfydbaASmdaecefgeaOfhOaeaC9nmbxdkkazaLcdtfaABdbaYaLBdbaLhHaLcefhLkaKaHBdbaXcefgXad9hmbkkaQcbyd;O1jjbH:bjjjbbasasyd2cufBd2kcualcefgecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbh8Aascxfasyd2gecdtfa8ABdbasa8ABdlasaecefBd2cuadcitadcFFFFe0Ecbyd;S1jjbHjjjjbbhEascxfasyd2gecdtfaEBdbasaEBdwasaecefBd2asclfabadalcbz:cjjjbcualcdtg3alcFFFFi0Eg5cbyd;S1jjbHjjjjbbhQascxfasyd2gecdtfaQBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Eascxfasyd2gecdtfa8EBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhLcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhXdnalTmbavcd4hCaecufhHinaLhednazTmbazaLcdtfydbhekaiaeaC2cdtfgeydlgOcH4aO7c:F:b:DD2aeydbgOcH4aO7c;D;O:B8J27aeydwgecH4ae7c:3F;N8N27aHGheaLcdth8FdndndndndnazTmbaza8FfhKcbhOinaXaecdtfgYydbgAcuSmlaiazaAcdtfydbaC2cdtfaiaKydbaC2cdtfcxz:ojjjbTmiaOcefgOaefaHGheaOaH9nmbxdkkaiaLaC2cdtfhKcbhOinaXaecdtfgYydbgAcuSmiaiaAaC2cdtfaKcxz:ojjjbTmdaOcefgOaefaHGheaOaH9nmbkkcbhYkaYydbgecu9hmekaYaLBdbaLhekaQa8FfaeBdbaLcefgLal9hmbkcbhea8EhHinaHaeBdbaHclfhHalaecefge9hmbkcbheaQhHa8EhOindnaeaHydbgCSmbaOa8EaCcdtfgCydbBdbaCaeBdbkaHclfhHaOclfhOalaecefge9hmbkkcbhaaXcbyd;O1jjbH:bjjjbbasasyd2cufBd2alcbyd;S1jjbHjjjjbbhXascxfasyd2gecdtfaXBdbasaecefBd2a5cbyd;S1jjbHjjjjbbheascxfasyd2gHcdtfaeBdbasaHcefBd2a5cbyd;S1jjbHjjjjbbhHascxfasyd2gOcdtfaHBdbasaOcefBd2aecFea3z:ljjjbhhaHcFea3z:ljjjbhgdnalTmbaEcwfh8Jindna8AaagOcefgacdtfydbgCa8AaOcdtgefydbgHSmbaCaH9Rh8FaEaHcitfh3agaefh8KahaefhLcbhAindndna3aAcitfydbgYaO9hmbaLaOBdba8KaOBdbxekdna8AaYcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhKa8JaCfhHcbheinaKaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6mekaga8LfgeaOaYaeydbcuSEBdbaLaYaOaLydbcuSEBdbkaAcefgAa8F9hmbkkaaal9hmbkaQhHa8EhOaghCahhAcbheindndnaeaHydbgY9hmbdnaeaOydbgY9hmbaAydbhYdnaCydbgKcu9hmbaYcu9hmbaXaefcb86bbxikaXaefhLdnaeaKSmbaeaYSmbaLce86bbxikaLcl86bbxdkdnaea8EaYcdtgKfydb9hmbdnaCydbgLcuSmbaeaLSmbaAydbg8FcuSmbaea8FSmbagaKfydbg3cuSmba3aYSmbahaKfydbgKcuSmbaKaYSmbdnaQaLcdtfydbgYaQaKcdtfydb9hmbaYaQa8FcdtfydbgKSmbaKaQa3cdtfydb9hmbaXaefcd86bbxlkaXaefcl86bbxikaXaefcl86bbxdkaXaefcl86bbxekaXaefaXaYfRbb86bbkaHclfhHaOclfhOaCclfhCaAclfhAalaecefge9hmbkdnaqTmbdndnazTmbazheaQhHalhOindnaqaeydbfRbbTmbaXaHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaQhealhHindnaqRbbTmbaXaeydbfcl86bbkaqcefhqaeclfheaHcufgHmbkkaQhealhOaXhHindnaXaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmbaXhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcualcx2alc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhaascxfasyd2gecdtfaaBdbasaecefBd2aaaialavazz:djjjbh8NdndnaDmbcbhycbh8Jxekcbh8JawhecbhHindnaeIdbJbbbb9ETmbasc;Wbfa8JcdtfaHBdba8Jcefh8JkaeclfheaDaHcefgH9hmbkcua8Jal2gecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbhyascxfasyd2gecdtfayBdbasaecefBd2alTmba8JTmbarcd4hLdnazTmba8JcdthicbhYayhKinaoazaYcdtfydbaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbxdkka8JcdthicbhYayhKinaoaYaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbkkcualc8S2gHalc;D;O;f8U0EgCcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhqdndndndna8JTmbaCcbyd;S1jjbHjjjjbbhvascxfasyd2gecdtfavBdbcehOasaecefBd2avcbaHz:ljjjb8Acua8Jal2gecltgHaecFFFFb0Ecbyd;S1jjbHjjjjbbhrascxfasyd2gecdtfarBdbasaecefBd2arcbaHz:ljjjb8AadmexikcbhvadTmecbhrkcbhAabhHindnaaaHclfydbgYcx2fgeIdbaaaHydbgKcx2fgOIdbg8P:tgIaaaHcwfydbgLcx2fgCIdlaOIdlg8R:tg8SNaCIdba8P:tgRaeIdla8R:tg8UN:tg8Va8VNa8UaCIdwaOIdwg8W:tg8XNa8SaeIdwa8W:tg8UN:tg8Sa8SNa8UaRNa8XaIN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaKcdtfydbc8S2fgea8SaR:rgRa8SNNg8UaeIdbMUdbaeaIaRaINg8YNg8XaeIdlMUdlaea8VaRa8VNg8ZNg80aeIdwMUdwaea8Ya8SNg8YaeIdxMUdxaea8Za8SNg81aeIdzMUdzaea8ZaINg8ZaeIdCMUdCaea8SaRa8Va8WNa8Sa8PNa8RaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaYcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaLcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaHcxfhHaAcifgAad6mbkcbhiabhKinabaicdtfhYcbhHinaXaYaHc:G1jjbfydbcdtfydbgOfRbbhedndnaXaKaHfydbgCfRbbgAc99fcFeGcpe0mbaeceSmbaecd9hmekdnaAcufcFeGce0mbahaCcdtfydbaO9hmekdnaecufcFeGce0mbagaOcdtfydbaC9hmekdnaAcv2aefcj1jjbfRbbTmbaQaOcdtfydbaQaCcdtfydb0mekJbbacJbbacJbbjZaeceSEaAceSEh8ZdnaaaYaHc:K1jjbfydbcdtfydbcx2fgeIdwaaaCcx2fgAIdwg8R:tg8VaaaOcx2fgLIdwa8R:tg8Sa8SNaLIdbaAIdbg8W:tgIaINaLIdlaAIdlg8U:tgRaRNMMg8PNa8Va8SNaeIdba8W:tg80aINaRaeIdla8U:tg8YNMMg8Xa8SN:tg8Va8VNa80a8PNa8XaIN:tg8Sa8SNa8Ya8PNa8XaRN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaCcdtfydbc8S2fgea8Sa8Za8P:rNgRa8SNNg8XaeIdbMUdbaeaIaRaINg8ZNg80aeIdlMUdlaea8VaRa8VNg8PNg8YaeIdwMUdwaea8Za8SNg8ZaeIdxMUdxaea8Pa8SNg81aeIdzMUdzaea8PaINgBaeIdCMUdCaea8SaRa8Va8RNa8Sa8WNa8UaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaOcdtfydbc8S2fgea8XaeIdbMUdbaea80aeIdlMUdlaea8YaeIdwMUdwaea8ZaeIdxMUdxaea81aeIdzMUdzaeaBaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdykaHclfgHcx9hmbkaKcxfhKaicifgiad6mbkdna8JTmbcbhKinJbbbbh8WaaabaKcdtfgeclfydbgLcx2fgHIdwaaaeydbgicx2fgOIdwg8Y:tgIaINaHIdbaOIdbg81:tg8Va8VNaHIdlaOIdlgB:tgRaRNMMg8Zaaaecwfydbg8Fcx2fgeIdwa8Y:tg8PNaIaIa8PNa8VaeIdba81:tg8RNaRaeIdlaB:tg8UNMMg8SN:tJbbbbJbbjZa8Za8Pa8PNa8Ra8RNa8Ua8UNMMg80Na8Sa8SN:tg8X:va8XJbbbb9BEg8XNh83a80aINa8Pa8SN:ta8XNhUa8Za8UNaRa8SN:ta8XNh85a80aRNa8Ua8SN:ta8XNh86a8Za8RNa8Va8SN:ta8XNh87a80a8VNa8Ra8SN:ta8XNh88a8Va8UNa8RaRN:tg8Sa8SNaRa8PNa8UaIN:tg8Sa8SNaIa8RNa8Pa8VN:tg8Sa8SNMM:rJbbbZNh8Sayaia8J2g3cdtfhHaya8Fa8J2gwcdtfhOayaLa8J2g8LcdtfhCa8Y:mh89aB:mh8:a81:mhZcbhAa8JhYJbbbbh8UJbbbbh8XJbbbbh8ZJbbbbh80Jbbbbh8YJbbbbh81JbbbbhBJbbbbhnJbbbbhcinasc;WbfaAfgecwfa8SaUaCIdbaHIdbg8P:tgRNa83aOIdba8P:tg8RNMgINUdbaeclfa8Sa86aRNa85a8RNMg8VNUdbaea8Sa88aRNa87a8RNMgRNUdbaecxfa8Sa89aINa8:a8VNa8PaZaRNMMMg8PNUdba8SaIa8VNNa80Mh80a8SaIaRNNa8YMh8Ya8Sa8VaRNNa81Mh81a8Sa8Pa8PNNa8WMh8Wa8SaIa8PNNa8UMh8Ua8Sa8Va8PNNa8XMh8Xa8SaRa8PNNa8ZMh8Za8SaIaINNaBMhBa8Sa8Va8VNNanMhna8SaRaRNNacMhcaHclfhHaCclfhCaOclfhOaAczfhAaYcufgYmbkavaic8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyavaLc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyava8Fc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyara3cltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkara8LcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkarawcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkaKcifgKad6mbkkcbhOxekcehOcbhrkcbh8FdndnamcwGg9cmbJbbbbh8ZcbhJcbhocbhCxekcbhea5cbyd;S1jjbHjjjjbbhCascxfasyd2gHcdtfaCBdbasaHcefBd2dnalTmbaChHinaHaeBdbaHclfhHalaecefge9hmbkkdnaOmbcbhiinabaicdtfhLcbhKinaQaLaKcdtgec:G1jjbfydbcdtfydbcdtfydbhHdnaCaQaLaefydbcdtfydbgOcdtfgAydbgeaOSmbinaAaCaegOcdtfgYydbgeBdbaYhAaOae9hmbkkdnaCaHcdtfgAydbgeaHSmbinaAaCaegHcdtfgYydbgeBdbaYhAaHae9hmbkkdnaOaHSmbaCaOaHaOaH0EcdtfaOaHaOaH6EBdbkaKcefgKci9hmbkaicifgiad6mbkkcbhJdnalTmbcbhYindnaQaYcdtgefydbaY9hmbaYhHdnaCaefgKydbgeaYSmbaKhOinaOaCaegHcdtfgAydbgeBdbaAhOaHae9hmbkkaKaHBdbkaYcefgYal9hmbkcbheaQhOaChHcbhJindndnaeaOydbgA9hmbdnaeaHydbgA9hmbaHaJBdbaJcefhJxdkaHaCaAcdtfydbBdbxekaHaCaAcdtfydbBdbkaOclfhOaHclfhHalaecefge9hmbkkcuaJcltgeaJcjjjjiGEcbyd;S1jjbHjjjjbbhoascxfasyd2gHcdtfaoBdbasaHcefBd2aocbaez:ljjjbhAdnalTmbaChOaahealhYinaecwfIdbh8SaeclfIdbhIaAaOydbcltfgHaeIdbaHIdbMUdbaHclfgKaIaKIdbMUdbaHcwfgKa8SaKIdbMUdbaHcxfgHaHIdbJbbjZMUdbaOclfhOaecxfheaYcufgYmbkkdnaJTmbaAheaJhHinaecxfgOIdbh8SaOcbBdbaeaeIdbJbbbbJbbjZa8S:va8SJbbbb9BEg8SNUdbaeclfgOa8SaOIdbNUdbaecwfgOa8SaOIdbNUdbaeczfheaHcufgHmbkkdnalTmbaChOaahealhYinaAaOydbcltfgHcxfgKaecwfIdbaHcwfIdb:tg8Sa8SNaeIdbaHIdb:tg8Sa8SNaeclfIdbaHclfIdb:tg8Sa8SNMMg8SaKIdbgIaIa8S9DEUdbaOclfhOaecxfheaYcufgYmbkkdnaJmbcbhJJFFuuh8ZxekaAcxfheaAhHaJhOinaHaeIdbUdbaeczfheaHclfhHaOcufgOmbkJFFuuh8ZaAheaJhHinaeIdbg8Sa8Za8Za8S9EEh8ZaeclfheaHcufgHmbkkasydlh9ednalTmba9eclfhea9eydbhAaXhHalhYcbhOincbaeydbgKaA9RaHRbbcpeGEaOfhOaHcefhHaeclfheaKhAaYcufgYmbkaOce4h8Fkcuada8F9RcifgTcx2aTc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhDascxfasyd2gecdtfaDBdbasaecefBd2cuaTcdtaTcFFFFi0Ecbyd;S1jjbHjjjjbbhSascxfasyd2gecdtfaSBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Mascxfasyd2gecdtfa8MBdbasaecefBd2alcbyd;S1jjbHjjjjbbh9hascxfasyd2gecdtfa9hBdbasaecefBd2axaxNa8NJbbjZamclGEg83a83N:vhcJbbbbhndnadak9nmbdnaTci6mba8Jclth9iaDcwfh6JbbbbhBJbbbbhninasclfabadalaQz:cjjjbabh8FcbhEcbh5inaba5cdtfh3cbheindnaQa8FaefydbgOcdtgifydbgYaQa3aec:W1jjbfydbcdtfydbgHcdtgwfydbgKSmbaXaHfRbbgLcv2aXaOfRbbgAfc;a1jjbfRbbg8AaAcv2aLfg8Lc;a1jjbfRbbg8KVcFeGTmbdnaKaY9nmba8Lcj1jjbfRbbcFeGmekaAcufhYdnaAaL9hmbaYcFeGce0mbahaifydbaH9hmekdndnaAclSmbaLcl9hmekdnaYcFeGce0mbahaifydbaH9hmdkaLcufcFeGce0mbagawfydbaO9hmekaDaEcx2fgAaHaOa8KcFeGgYEBdlaAaOaHaYEBdbaAaYa8AGcb9hBdwaEcefhEkaeclfgecx9hmbkdna5cifg5ad9pmba8Fcxfh8FaEcifaT9nmekkaETmdcbhiinJbbbbJbbjZaqaQaDaicx2fgAydlgKaAydbgYaAydwgHEgLcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaYaKaHEg8Fcx2fgHIdwgRNaeIdzaHIdbg8PNaeIdaMg8Sa8SMMaRNaeIdlaHIdlg8RNaeIdCaRNaeId3Mg8Sa8SMMa8RNaeIdba8PNaeIdxa8RNaeIdKMg8Sa8SMMa8PNaeId8KMMM:lNh80JbbbbJbbjZaqaQaYcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaKcx2fgHIdwg8VNaeIdzaHIdbg8WNaeIdaMg8Sa8SMMa8VNaeIdlaHIdlg8UNaeIdCa8VNaeId3Mg8Sa8SMMa8UNaeIdba8WNaeIdxa8UNaeIdKMg8Sa8SMMa8WNaeId8KMMM:lNh8YaAcwfh3aAclfhwdna8JTmbavaYc8S2fgOIdwa8VNaOIdza8WNaOIdaMg8Sa8SMMa8VNaOIdla8UNaOIdCa8VNaOId3Mg8Sa8SMMa8UNaOIdba8WNaOIdxa8UNaOIdKMg8Sa8SMMa8WNaOId8KMMMh8SayaKa8J2cdtfhHaraYa8J2cltfheaOIdyh8Xa8JhOinaHIdbgIaIa8XNaecxfIdba8VaecwfIdbNa8WaeIdbNa8UaeclfIdbNMMMgIaIM:tNa8SMh8SaHclfhHaeczfheaOcufgOmbkavaLc8S2fgOIdwaRNaOIdza8PNaOIdaMgIaIMMaRNaOIdla8RNaOIdCaRNaOId3MgIaIMMa8RNaOIdba8PNaOIdxa8RNaOIdKMgIaIMMa8PNaOId8KMMMhIaya8Fa8J2cdtfhHaraLa8J2cltfheaOIdyh8Wa8JhOinaHIdbg8Va8Va8WNaecxfIdbaRaecwfIdbNa8PaeIdbNa8RaeclfIdbNMMMg8Va8VM:tNaIMhIaHclfhHaeczfheaOcufgOmbka80aI:lMh80a8Ya8S:lMh8YkawaKa8Fa8Ya809FgeEBdbaAaYaLaeEBdba3a8Ya80aeEUdbaicefgiaE9hmbkasc;Wbfcbcj;qbz:ljjjb8Aa6heaEhHinasc;WbfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinasc;WbfaefgOydbhAaOaHBdbaAaHfhHaeclfgecj;qb9hmbkcbhea6hHinasc;WbfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdbaSaOcdtfaeBdbaHcxfhHaEaecefge9hmbkadak9RgOci9Uh9kdnalTmbcbhea8MhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh0a9hcbalz:ljjjbh9maOcO9Uh9na9kce4h9oasydwh9pcbh8KcbhwdninaDaSawcdtfydbcx2fg3Idwg8Sac9Emea8Ka9k9pmeJFFuuhIdna9oaE9pmbaDaSa9ocdtfydbcx2fIdwJbb;aZNhIkdna8SaI9ETmba8San9ETmba8Ka9n0mdkdna9maQa3ydlgicdtg9qfydbgAfg9rRbba9maQa3ydbgLcdtg9sfydbgHfg9tRbbVmbaXaLfRbbh9udna9eaHcdtfgeclfydbgOaeydbgeSmbaOae9RhKa9paecitfheaaaAcx2fg8Lcwfh5a8Lclfh9vaaaHcx2fg8Acwfh9wa8Aclfh9xcbhHceh8Fdnindna8MaeydbcdtfydbgOaASmba8MaeclfydbcdtfydbgYaASmbaOaYSmbaaaYcx2fgYIdbaaaOcx2fgOIdbg8V:tg8Sa9xIdbaOIdlgR:tg8WNa8AIdba8V:tg8UaYIdlaR:tgIN:tg8Pa8Sa9vIdbaR:tg8XNa8LIdba8V:tg80aIN:tgRNaIa9wIdbaOIdwg8R:tg8YNa8WaYIdwa8R:tg8VN:tg8WaIa5Idba8R:tg81Na8Xa8VN:tgINa8Va8UNa8Ya8SN:tg8Ra8Va80Na81a8SN:tg8SNMMa8Pa8PNa8Wa8WNa8Ra8RNMMaRaRNaIaINa8Sa8SNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaK6h8FaKaH9hmbkka8FceGTmba9ocefh9oxeka3cwfhHdndndndna9uc9:fPdebdkaLheina8MaecdtgefaiBdba8EaefydbgeaL9hmbxikkdnagahaha9sfydbaiSEa8Ea9sfydbgLcdtfydbgecu9hmba8Ea9qfydbheka8Ma9sfaiBdbaehika8MaLcdtfaiBdbka9tce86bba9rce86bbaHIdbg8Sanana8S9DEhna0cefh0cecda9uceSEa8Kfh8KkawcefgwaE9hmbkka0TmddnalTmbcbhKcbhiindna8MaicdtgefydbgOaiSmbaQaOcdtfydbh8FdnaiaQaefydb9hg3mbaqa8Fc8S2fgeaqaic8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyka8JTmbavaOc8S2fgeavaic8S2gwfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9iaO2hLarhHa8JhAinaHaLfgeaHaKfgOIdbaeIdbMUdbaeclfgYaOclfIdbaYIdbMUdbaecwfgYaOcwfIdbaYIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbka3mbJbbbbJbbjZaqawfgeIdyg8S:va8SJbbbb9BEaeIdwaaa8Fcx2fgHIdwg8SNaeIdzaHIdbgINaeIdaMg8Va8VMMa8SNaeIdlaHIdlg8VNaeIdCa8SNaeId3Mg8Sa8SMMa8VNaeIdbaINaeIdxa8VNaeIdKMg8Sa8SMMaINaeId8KMMM:lNg8SaBaBa8S9DEhBkaKa9ifhKaicefgial9hmbkcbhHahheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOahaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHagheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOagaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkkaBana8JEhBcbhYabhecbhKindna8MaeydbcdtfydbgHa8MaeclfydbcdtfydbgOSmbaHa8MaecwfydbcdtfydbgASmbaOaASmbabaYcdtfgLaHBdbaLcwfaABdbaLclfaOBdbaYcifhYkaecxfheaKcifgKad6mbkdndna9cTmbaYak9nmba8ZaB9FTmbcbhdabhecbhHindnaoaCaeydbgOcdtfydbcdtfIdbaB9ETmbabadcdtfgAaOBdbaAclfaeclfydbBdbaAcwfaecwfydbBdbadcifhdkaecxfheaHcifgHaY6mbkJFFuuh8ZaJTmeaoheaJhHJFFuuh8SinaeIdbgIa8Sa8SaI9EEg8Va8SaIaB9EgOEh8Sa8Va8ZaOEh8ZaeclfheaHcufgHmbxdkkaYhdkadak0mbxdkkasclfabadalaQz:cjjjbkdndnadak0mbadhOxekdna9cmbadhOxekdna8Zac9FmbadhOxekina8ZJbb;aZNg8Saca8Sac9DEh8VJbbbbh8SdnaJTmbaoheaJhHinaeIdbgIa8SaIa8V9FEa8SaIa8S9EEh8SaeclfheaHcufgHmbkkcbhOabhecbhHindnaoaCaeydbgAcdtfydbcdtfIdba8V9ETmbabaOcdtfgYaABdbaYclfaeclfydbBdbaYcwfaecwfydbBdbaOcifhOkaecxfheaHcifgHad6mbkJFFuuh8ZdnaJTmbaoheaJhHJFFuuhIinaeIdbgRaIaIaR9EEg8PaIaRa8V9EgAEhIa8Pa8ZaAEh8ZaeclfheaHcufgHmbkkdnaOad9hmbadhOxdka8Sanana8S9DEhnaOak9nmeaOhda8Zac9FmbkkdnamcjjjjlGTmbazmbaOTmbcbhQabheinaXaeydbgAfRbbc3thKaecwfgLydbhHdndnahaAcdtg8FfydbaeclfgiydbgCSmbcbhYagaCcdtfydbaA9hmekcjjjj94hYkaeaKaYVaAVBdbaXaCfRbbc3thKdndnahaCcdtfydbaHSmbcbhYagaHcdtfydbaC9hmekcjjjj94hYkaiaKaYVaCVBdbaXaHfRbbc3thYdndnahaHcdtfydbaASmbcbhCaga8FfydbaH9hmekcjjjj94hCkaLaYaCVaHVBdbaecxfheaQcifgQaO6mbkkdnazTmbaOTmbaOheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa83an:rNUdbkasyd2gecdtascxffc98fhHdninaeTmeaHydbcbyd;O1jjbH:bjjjbbaHc98fhHaecufhexbkkasc;W;qbf8KjjjjbaOk;Yieouabydlhvabydbclfcbaicdtz:ljjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk;Podvuv998Jjjjjbca9RgvcFFF;7rBd3av9cFFF;7;3FF:;Fb83dCavcFFF97Bdzav9cFFF;7FFF:;u83dwdnadTmbaicd4hodnabmbdnalTmbcbhrinaealarcdtfydbao2cdtfhwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxikkaocdthrcbhwincbhiinavcCfaifgDaeaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkaearfheawcefgwad9hmbxdkkdnalTmbcbhrinabarcx2fgiaealarcdtfydbao2cdtfgwIdbUdbaiawIdlUdlaiawIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxdkkaocdthlcbhraehwinabarcx2fgiaearao2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkawalfhwarcefgrad9hmbkkJbbbbavIdwavIdCgk:tgqaqJbbbb9DEgqavIdxavIdKgx:tgmamaq9DEgqavIdzavId3gm:tgPaPaq9DEhPdnabTmbadTmbJbbbbJbbjZaP:vaPJbbbb9BEhqinabaqabIdbak:tNUdbabclfgvaqavIdbax:tNUdbabcwfgvaqavIdbam:tNUdbabcxfhbadcufgdmbkkaPk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbk:nCoDud99rue99lul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:ljjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbgqBdxawceBd2aqaeadaicbz:djjjb8AawcuadcdtadcFFFFi0Egkcbyd;S1jjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd;S1jjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbh5cbh8Eindna3axa8EcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:ljjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8FaD:Y:tgaa8FaK:Y:tgha5:ZggaH:tNNNaOaH:tahNa8Aag:tNa8AaH:taaNagaO:tNM:va8FMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd;S1jjbHjjjjbbg8EBdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbhDcbh5inaxa5cdtgYfydbgCcm4aC7c:v;t;h;Ev2gics4ai7hecbhidndnina3aeaAGgmcdtfgEydbgecuSmednaxaecdtgEfydbaCSmbaicefgiamfheaiaA9nmekka8EaEfydbhixekaEa5BdbaDhiaDcefhDka8EaYfaiBdba5cefg5ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:ljjjb8AcbhDcbhekawaecbyd;S1jjbHjjjjbbgeBd3awcvBd2aecbaiz:ljjjbhEavcd4hxdnadTmbdnalTmbaxcdth3a8EhCalheaqhmadhAinaEaCydbc32fgiamIdbaiIdbMUdbaiamclfIdbaiIdlMUdlaiamcwfIdbaiIdwMUdwaiaeIdbaiIdxMUdxaiaeclfIdbaiIdzMUdzaiaecwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaea3fheamcxfhmaAcufgAmbxdkka8EhmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd;S1jjbHjjjjbbgeBdaawcoBd2awaicbyd;S1jjbHjjjjbbg3Bd8KaecFeaYz:ljjjbh5dnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8Aaxcdthxalheina8Aaec;C1jjbalEgmIdwaEa8EydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka8Eclfh8EaeaxfheaqcxfhqadaCcefgC9hmbkkaba5aYz:kjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd;O1jjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Odieui99iu8Jjjjjbca9RgicFFF;7rBd3ai9cFFF;7;3FF:;Fb83dCaicFFF97Bdzai9cFFF;7FFF:;u83dwdndnaembJbbjFhlJbbjFhvJbbjFhoxekadcd4cdthrcbhwincbhdinaicCfadfgDabadfIdbglaDIdbgvaval9EEUdbaicwfadfgDalaDIdbgvaval9DEUdbadclfgdcx9hmbkabarfhbawcefgwae9hmbkaiIdzaiId3:thoaiIdxaiIdK:thvaiIdwaiIdC:thlkJbbbbalalJbbbb9DEglavaval9DEglaoaoal9DEk9DeeuabcFeaicdtz:ljjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcifc98GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcrfc94GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;W1jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;W1jjbfgdBd;W1jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk:bedbcjwk9Oeeebeebebbeeebebbbbbebebbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbbbbbbbbbbc;OwkxebbbdbbbjNbb",A=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var I,w=WebAssembly.instantiate(O(N),{}).then(function(a){I=a.instance,I.exports.__wasm_call_ctors()});function O(a){for(var b=new Uint8Array(a.length),d=0;d<a.length;++d){var e=a.charCodeAt(d);b[d]=e>96?e-97:e>64?e-39:e+4}for(var f=0,d=0;d<a.length;++d)b[f++]=b[d]<60?A[b[d]]:(b[d]-60)*64+b[++d];return b.buffer.slice(0,f)}function c(a){if(!a)throw new Error("Assertion failed")}function i(a){return new Uint8Array(a.buffer,a.byteOffset,a.byteLength)}function R(a,b,d){var e=I.exports.sbrk,f=e(b.length*4),h=e(d*4),j=new Uint8Array(I.exports.memory.buffer),n=i(b);j.set(n,f);var y=a(h,f,b.length,d);j=new Uint8Array(I.exports.memory.buffer);var g=new Uint32Array(d);new Uint8Array(g.buffer).set(j.subarray(h,h+d*4)),n.set(j.subarray(f,f+b.length*4)),e(f-e(0));for(var m=0;m<b.length;++m)b[m]=g[b[m]];return[g,y]}function s(a){for(var b=0,d=0;d<a.length;++d){var e=a[d];b=b<e?e:b}return b}function z(a,b,d,e,f,h,j,n,y){var g=I.exports.sbrk,m=g(4),t=g(d*4),H=g(f*h),l=g(d*4),k=new Uint8Array(I.exports.memory.buffer);k.set(i(e),H),k.set(i(b),l);var S=a(t,l,d,H,f,h,j,n,y,m);k=new Uint8Array(I.exports.memory.buffer);var u=new Uint32Array(S);i(u).set(k.subarray(t,t+S*4));var r=new Float32Array(1);return i(r).set(k.subarray(m,m+4)),g(m-g(0)),[u,r[0]]}function T(a,b,d,e,f,h,j,n,y,g,m,t,H){var l=I.exports.sbrk,k=l(4),S=l(d*4),u=l(f*h),r=l(f*n),B=l(y.length*4),C=l(d*4),K=g?l(f):0,M=new Uint8Array(I.exports.memory.buffer);M.set(i(e),u),M.set(i(j),r),M.set(i(y),B),M.set(i(b),C),g&&M.set(i(g),K);var x=a(S,C,d,u,f,h,r,n,B,y.length,K,m,t,H,k);M=new Uint8Array(I.exports.memory.buffer);var Y=new Uint32Array(x);i(Y).set(M.subarray(S,S+x*4));var J=new Float32Array(1);return i(J).set(M.subarray(k,k+4)),l(k-l(0)),[Y,J[0]]}function D(a,b,d,e){var f=I.exports.sbrk,h=f(d*e),j=new Uint8Array(I.exports.memory.buffer);j.set(i(b),h);var n=a(h,d,e);return f(h-f(0)),n}function E(a,b,d,e,f,h,j,n){var y=I.exports.sbrk,g=y(n*4),m=y(d*e),t=y(d*h),H=new Uint8Array(I.exports.memory.buffer);H.set(i(b),m),f&&H.set(i(f),t);var l=a(g,m,d,e,t,h,j,n);H=new Uint8Array(I.exports.memory.buffer);var k=new Uint32Array(l);return i(k).set(H.subarray(g,g+l*4)),y(g-y(0)),k}var U={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,_InternalDebug:1<<30};return{ready:w,supported:!0,useExperimentalFeatures:!1,compactMesh:function(a){c(a instanceof Uint32Array||a instanceof Int32Array||a instanceof Uint16Array||a instanceof Int16Array),c(a.length%3==0);var b=a.BYTES_PER_ELEMENT==4?a:new Uint32Array(a);return R(I.exports.meshopt_optimizeVertexFetchRemap,b,s(a)+1)},simplify:function(a,b,d,e,f,h){c(a instanceof Uint32Array||a instanceof Int32Array||a instanceof Uint16Array||a instanceof Int16Array),c(a.length%3==0),c(b instanceof Float32Array),c(b.length%d==0),c(d>=3),c(e>=0&&e<=a.length),c(e%3==0),c(f>=0);for(var j=0,n=0;n<(h?h.length:0);++n)c(h[n]in U),c(this.useExperimentalFeatures||h[n]!="Prune"),j|=U[h[n]];var y=a.BYTES_PER_ELEMENT==4?a:new Uint32Array(a),g=z(I.exports.meshopt_simplify,y,a.length,b,b.length/d,d*4,e,f,j);return g[0]=a instanceof Uint32Array?g[0]:new a.constructor(g[0]),g},simplifyWithAttributes:function(a,b,d,e,f,h,j,n,y,g){c(this.useExperimentalFeatures),c(a instanceof Uint32Array||a instanceof Int32Array||a instanceof Uint16Array||a instanceof Int16Array),c(a.length%3==0),c(b instanceof Float32Array),c(b.length%d==0),c(d>=3),c(e instanceof Float32Array),c(e.length%f==0),c(f>=0),c(j==null||j instanceof Uint8Array),c(j==null||j.length==b.length/d),c(n>=0&&n<=a.length),c(n%3==0),c(y>=0),c(Array.isArray(h)),c(f>=h.length),c(h.length<=32);for(var m=0;m<h.length;++m)c(h[m]>=0);for(var t=0,m=0;m<(g?g.length:0);++m)c(g[m]in U),t|=U[g[m]];var H=a.BYTES_PER_ELEMENT==4?a:new Uint32Array(a),l=T(I.exports.meshopt_simplifyWithAttributes,H,a.length,b,b.length/d,d*4,e,f*4,new Float32Array(h),j?new Uint8Array(j):null,n,y,t);return l[0]=a instanceof Uint32Array?l[0]:new a.constructor(l[0]),l},getScale:function(a,b){return c(a instanceof Float32Array),c(a.length%b==0),c(b>=3),D(I.exports.meshopt_simplifyScale,a,a.length/b,b*4)},simplifyPoints:function(a,b,d,e,f,h){return c(this.useExperimentalFeatures),c(a instanceof Float32Array),c(a.length%b==0),c(b>=3),c(d>=0&&d<=a.length/b),e?(c(e instanceof Float32Array),c(e.length%f==0),c(f>=3),c(a.length/b==e.length/f),E(I.exports.meshopt_simplifyPoints,a,a.length/b,b*4,e,f*4,h,d)):E(I.exports.meshopt_simplifyPoints,a,a.length/b,b*4,void 0,0,0,d)}}})();self.onmessage=async({data:{id:N,xyz:A,faces:I}})=>{try{await F.ready;const w=Math.max(36,3*Math.floor(I.length*.46/3)),[O]=F.simplify(I,A,3,w,.007,[]);if(O.length>0&&O.length<I.length*.93){self.postMessage({id:N,indices:O},{transfer:[O.buffer]});return}}catch{self.postMessage({id:N,failed:!0});return}self.postMessage({id:N})}})();
`,Td=typeof self<"u"&&self.Blob&&new Blob([Yu],{type:"text/javascript;charset=utf-8"});function qv(s){let e;try{if(e=Td&&(self.URL||self.webkitURL).createObjectURL(Td),!e)throw"";const t=new Worker(e,{name:s==null?void 0:s.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Yu),{name:s==null?void 0:s.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}class Yv{constructor(e){k(this,"worker");k(this,"id",0);k(this,"active",new Map);k(this,"levels",new Map);k(this,"hidden",new Bn({colorWrite:!1,depthWrite:!1,side:Gt}));k(this,"successful",0);k(this,"errors",0);k(this,"saved",0);this.redraw=e;try{const t=this.worker=new qv;t.onerror=()=>{this.errors++,t.terminate(),this.worker=void 0,this.active.clear()},t.onmessage=({data:{id:n,indices:i,failed:a}})=>{var h;const r=this.active.get(n);if(this.active.delete(n),a&&this.errors++,!i||!r)return;const o=this.levels.get(r.owner);if(!o)return;this.successful++;const c=r.original;this.saved+=((((h=c.index)==null?void 0:h.count)??c.attributes.position.count)-i.length)/3;const l=r.proxy=new Tt;for(const[d,u]of Object.entries(c.attributes))l.setAttribute(d,u);l.setIndex(new Jt(i,1)),l.boundingBox=c.boundingBox,l.boundingSphere=c.boundingSphere,o.mid&&(r.mesh.geometry=l,this.redraw())}}catch{this.errors++}}add(e,t){const n={mid:!1,layers:[],detail:[],casters:[]};if(this.levels.set(e,n),e.traverse(i=>{var u;if(!(i instanceof Ye))return;if(i.castShadow&&n.casters.push(i),i.userData.nearDetail){n.detail.push(i);return}const a=i.geometry,r=a.attributes.position;if(!this.worker||!r||i instanceof un||i instanceof Cl||Array.isArray(i.material)||a.groups.length>1)return;const o=((u=a.index)==null?void 0:u.count)??r.count;if(o<960||o%3||/glass|glazi|pane|globe/i.test(i.material.name))return;const c=new Float32Array(r.count*3);for(let f=0;f<r.count;f++)c[3*f]=r.getX(f),c[3*f+1]=r.getY(f),c[3*f+2]=r.getZ(f);const l=a.index?new Uint32Array(a.index.array):Uint32Array.from({length:o},(f,m)=>m),h={owner:e,mesh:i,original:a};n.layers.push(h);const d=++this.id;this.active.set(d,h),this.worker.postMessage({id:d,xyz:c,faces:l},[c.buffer,l.buffer])}),t instanceof Ye){const i=n.shadow=new Ye(t.geometry,this.hidden);i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.visible=!1,i.castShadow=!0,i.layers.set(0),e.add(i)}}update(e,t,n){const i=this.levels.get(e);if(!i)return;const a=t>(i.mid?n-7:n+7);if(i.mid!==a){if(i.mid=a,i.shadow){i.shadow.visible=a;for(const r of i.casters)r.castShadow=!a}for(const r of i.detail)r.visible=!a;for(const r of i.layers)r.mesh.geometry=a&&r.proxy?r.proxy:r.original;this.redraw()}}release(e){var n,i;const t=this.levels.get(e);if(t){for(const[a,r]of this.active)r.owner===e&&this.active.delete(a);for(const a of t.layers)a.mesh.geometry=a.original,(n=a.proxy)==null||n.dispose();(i=t.shadow)==null||i.removeFromParent(),this.levels.delete(e)}}stats(){let e=0;for(const t of this.levels.values())t.mid&&e++;return{mediumModels:e,processed:this.successful,potentialReduction:Math.floor(this.saved),work:this.active.size,errors:this.errors}}}function Ku(s,e,t,n,i){const a="Satin profiles",r=o=>t+i*o;for(const[o,c,l,h,d]of[[.346,.061,.278,.175,Zt],[.241,.241,.241,.045,Zt],[0,.203,.143,.462,16772028],[-.247,.188,.188,.046,Zt],[-.321,.171,.036,.106,Zt],[-.4,.049,.016,.073,Zt]])s.add(new Ln(c*i,l*i,h*i,6).translate(e,r(o),n),d,d===Zt?a:"Lamp globe");for(let o=0;o<6;o++){const c=o*Math.PI/3,l=Math.sin(c)*i,h=Math.cos(c)*i;s.bar([e+.148*l,r(-.234),n+.148*h],[e+.21*l,r(.24),n+.21*h],.022*i,.027*i,Zt,a)}}function Kv(s){s.cut("Door and pediment"),s.cut("Shadowed stone",(t,n,i)=>t>=.105&&t<=.164&&Math.abs(i)<1.535&&n>2.79&&n<8.24);for(const t of["Lamp metal","Lamp globe"])s.cut(t,(n,i,a)=>n<.9&&i>9.86&&Math.abs(a)<.28);s.cut("Lamp globe",(t,n,i)=>t>2.4&&t<3.06&&n>5.61&&Math.abs(i)<4.2);for(const t of di){const n=t*3.86;s.add(new ei(.289,28,18).scale(.98,1.052,.98).translate(2.75,5.902,n),16772556,"Lamp globe");for(const[i,a,r,o]of[[5.605,.142,.089,.096],[5.532,.077,.102,.053],[3.69,.088,.066,.072],[3.432,.151,.159,.056]])s.add(new Ln(a,r,o,20).translate(2.75,i,n),Zt,"Satin profiles");for(const[i,a]of[[8.73,2.748],[10.13,2.4],[11.53,1.946],[12.93,1.5]])s.box(i,a+.012,4.82*t,.109,.095,.107,Zt,"Satin profiles")}s.root.traverse(t=>{if(!(t instanceof Ye)||t.material.name!=="Dark brick")return;const n=new ui(3.068,5.425).rotateY(Math.PI/2).translate(.116,5.514,0),{position:i,uv:a}=n.attributes;for(let o=0;o<4;o++)a.setXY(o,-i.getZ(o)/1.4,-i.getY(o)/1.4);n.setAttribute("color",new nt(Array(12).fill(.9),3));const r=new Ye(n,t.material.clone());r.material.name="Portal brick",s.root.add(r)}),s.box(.164,4.56,0,.041,3.47,2.278,ht,"Entrance glass"),Xs(s,.188,0,0,2.814,2.034,2.224,14999765,"historic"),s.box(.259,5.14,0,.132,.086,2.16,ht,"Satin profiles");for(const t of di){const n=1.322*t;s.box(.237,4.91,n,.25,4.21,.43),s.box(.316,4.526,1.118*t,.142,3.443,.079,ht),s.box(.283,4.506,1.044*t,.082,3.405,.049,ct),s.box(.279,2.989,n,.338,.349,.467,ct),s.box(.266,3.215,n,.349,.081,.478);for(const[i,a,r,o]of[[6.172,.329,.063,.479],[6.273,.343,.115,.488],[6.364,.391,.055,.529]])s.box(.256,i,n,a,r,o);s.disk(.372,6.697,n,.153,.041,ct),s.rim(.402,6.697,n,.128,.024),s.disk(.404,6.697,n,.102,.038,ft),s.disk(.433,6.697,n,.037,.042,ht);for(const[i,a,r,o,c]of[[.292,7.181,.33,.152,ct],[.361,7.245,.328,.075,ft],[.369,7.324,.439,.081,ht]])s.bar([i,a,1.72*t],[i,a+.559,.494*t],r,o,c);for(let i=0;i<7;i++){const a=7.187+i*.072;s.box(.345,a,t*(.861-.044*i),.254,.084,.158-.009*i,i%2?ct:ft,"Capital relief")}}s.box(.254,6.623,0,.264,.834,2.211),s.box(.372,6.674,0,.049,.404,2.08,ct),s.box(.401,6.676,0,.045,.352,2.007);for(const[t,n,i,a,r]of[[6.184,.307,.069,2.291,ht],[6.285,.364,.082,2.255,ft],[6.989,.369,.113,3.163,ct],[7.085,.434,.082,3.392,ft],[7.163,.5,.074,3.574,ht]])s.box(.282,t,0,n,i,a,r);s.box(.32,7.243,0,.372,.133,.526,ct);const e=[[.006,0],[.196,0],[.199,.064],[.119,.101],[.088,.179],[.171,.237],[.26,.438],[.276,.579],[.241,.668],[.193,.726],[.225,.76],[.234,.821],[.119,.842],[.061,.879],[.002,.889]];s.add(new kl(e.map(([t,n])=>new ve(t,n)),28).translate(.374,7.299,0),ft);for(let t=-8;t<=8;t++){const n=t*.168;s.add(new ei(.031,7,5).translate(.381+.268*Math.cos(n),7.737+.185*(t/8)**2,.266*Math.sin(n)),ct,"Capital relief")}for(const t of[-1.035,-.596,.596,1.035])s.box(.131,9.576,t,.097,2.199,.077,ht,"Satin profiles");for(const t of[8.465,9.088,10.645])s.box(.136,t,0,.092,.071,2.137,ht,"Satin profiles");s.box(.144,8.413,0,.264,.106,2.285),s.box(.526,11.153,0,.038,.823,.038,Zt,"Satin profiles"),Ku(s,.526,10.356,0,1.02);for(const t of di){for(let n=-4;n<=4;n++){const i=t*3.56+n*.087;s.box(1.694,7.14,i,.052,7.521,.028,ft),s.box(1.686,7.14,i+.027,.015,7.492,.014,10392709,"Capital relief")}for(const n of[4.963,6.841,8.72,10.705])s.box(1.706,n,3.56*t,.056,.019,.803,ct);for(const n of[2.029*t,3.56*t])s.disk(1.997,12.024,n,.209,.053,ct),s.rim(2.037,12.024,n,.194,.023),s.disk(2.04,12.024,n,.162,.037,ft),s.rim(2.07,12.024,n,.048,.013,ct),s.disk(2.086,12.024,n,.024,.044,ht);for(let n=-3;n<=3;n++)s.add(new ei(.069,8,5).scale(.98,2.2,.66).translate(1.781,11.163,3.56*t+.105*n),ft,"Capital relief")}}function Jv(s){for(const a of["Trim stone","Roof photo","Tympanum"])s.cut(a,(r,o,c)=>r>=8.69&&r<12.5&&o>=8.8&&Math.abs(c)<3.96);const e=2.4,t=(3.5**2+e**2)/(2*e),n=12-t,i=Math.asin(3.5/t);s.arch(10.72,n,0,t,0,2.573,i,13945269,"Trim stone",!0),s.arch(10.76,n,0,t+.012,t-.094,2.692,i,Gi);for(const[a,r,o,c,l]of[[12.117,.044,-.087,.398,ht],[12.087,-.09,-.225,.317,ft],[12.048,-.226,-.269,.211,Gi],[12.097,-.272,-.335,.234,ft]])s.arch(a,n,0,t+r,t+o,c,i,l);for(const[a,r,o,c,l]of[[8.852,.118,7.298,.294,ft],[9.031,.074,7.109,.173,ct],[9.448,.056,7.248,.254,Gi],[9.549,.144,7.453,.44,ft],[9.646,.043,7.514,.487,ht]])s.box(12.024,a,0,c,r,o,l);s.arch(12.058,9.78,0,1.359,0,.118,Math.PI/2,Zt,"Satin profiles",!0),s.arch(12.143,9.78,0,1.285,0,.059,Math.PI/2,ht,"Entrance glass",!0);for(const a of[.395,1.278,1.372])s.arch(12.186,9.78,0,a,a-.052,.094,Math.PI/2,ht);for(let a=-3;a<=3;a++){const r=a*Math.PI/8;s.bar([12.182,9.78+.359*Math.cos(r),.359*Math.sin(r)],[12.182,9.78+1.261*Math.cos(r),1.261*Math.sin(r)],.088,.039,ft)}s.box(12.124,9.759,0,.294,.109,2.942,ht);for(let a=-3;a<=3;a++)s.box(12.008,9.242,a*.934,.026,.353,.919,ft);for(const a of di)s.box(10.784,9.541,3.603*a,2.756,.143,.191,ft),s.box(10.741,8.868,3.564*a,2.593,.136,.139,ft);s.box(9.564,2.027,0,.122,3.234,2.471,ht,"Entrance glass"),Xs(s,9.625,0,0,.41,1.841,2.383,15394265,"panel");for(const a of[2.856,3.617])s.box(9.683,a,0,.158,.1,2.38,ft);for(const a of[-.923,-.461,0,.461,.923])s.box(9.693,3.25,a,.089,.752,.046,ht,"Satin profiles");for(const a of di){const r=a*1.234;s.box(9.644,2.09,r,.327,3.416,.389),s.box(9.815,2.114,r,.058,2.969,.214,ct),s.box(9.852,2.114,r,.044,2.921,.169),s.box(9.681,.557,r,.403,.309,.495,ct),s.box(9.681,3.71,r,.403,.202,.495),s.box(9.576,2.723,a*1.941,.163,.478,.181,Zt,"Satin profiles"),s.box(9.75,2.877,a*1.941,.424,.043,.054,Zt,"Satin profiles"),Ku(s,9.941,2.591,a*1.941,.664);for(const o of[a,a*3])s.box(11.5,.466,o,.91,.159,.91,ct),s.add(new Ln(.368,.427,.132,24).translate(11.5,.595,o),ft)}s.box(9.664,3.915,0,.411,.265,2.995),s.box(9.704,4.085,0,.535,.128,3.179,ht),s.box(9.562,6.409,0,.124,2.195,1.712,ht,"Entrance glass");for(const a of[-.859,-.419,0,.419,.859])s.box(9.677,6.406,a,.152,2.299,Math.abs(a)>.8?.115:.044,ht,"Satin profiles");for(const a of[5.284,5.849,6.411,6.973,7.538])s.box(9.679,a,0,.136,Math.abs(a-6.41)<1?.044:.109,1.811,ht,"Satin profiles");s.box(9.644,5.194,0,.356,.151,2.011),s.box(9.586,7.679,0,.216,.193,1.988)}function Zv(s){const e=Ws(s);for(const t of s)t.dispose();return e}function Qv(s){const n=Math.atan2(.032,.99949);function i(o,c,l,h,d,u){const f=new ln(c-o,h-l,u-d),m=new $e().makeTranslation((o+c)/2,(l+h)/2,(d+u)/2);return m.premultiply(new $e().makeRotationY(-n)),m.premultiply(new $e().makeTranslation(32.13,0,28.4)),f.applyMatrix4(m),f}const a=[-1.2,0,1.2].map(o=>i(o-.55,o+.55,.545,.726,-1.19,-1.155));a.push(i(-1.81,1.81,.48,.497,-1.137,-1.01));const r=new Qt({color:9211020,metalness:.9,roughness:.35,name:"Torreyson accent metal"});s.add(new Ye(Zv(a),r))}const $v={"old-main-portico.glb":Kv,"wingo-hall-north.glb":Jv,"business-front.glb":Vv,"student-center-north.glb":Gv,"mcst-north.glb":Hv};function e_(s,e){if(e==="UCA-764BF050.glb")return Qv(s);const t=$v[e];if(!t)return;const n=new Bv(s);t(n);for(const[i,a,r,o,c]of Bd[e]??[]){n.box((i+a)/2,o-.32,c,a-i,.64,r*2,ct),n.box(a-.043,o-.034,c,.109,.071,r*2+.02,ft);const l=Math.ceil(r*1.4);for(let h=1;h<l;h++)n.box((i+a)/2,o+.001,c-r+2*r*h/l,a-i,.004,.008,8748400)}n.finish()}class t_{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const n_=new js(-1,1,1,-1,0,1);class i_ extends Tt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const a_=new i_;class Ju{constructor(e){this._mesh=new Ye(a_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Tr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ve},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new $e},cameraProjectionMatrixInverse:{value:new $e},cameraWorldMatrix:{value:new $e},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Er={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Zo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function s_(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=r_(e),n=t.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){const o=t[r],c=2*Math.PI*o/n,l=new D(Math.cos(c),Math.sin(c),0).normalize();i[r*4]=(l.x*.5+.5)*255,i[r*4+1]=(l.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}const a=new Bs(i,e,e);return a.wrapS=In,a.wrapT=In,a.needsUpdate=!0,a}function r_(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0);let i=Math.floor(e/2),a=e-1;for(let r=1;r<=t;){if(i===-1&&a===e?(a=e-2,i=0):(a===e&&(a=0),i<0&&(i=e-1)),n[i*e+a]!==0){a-=2,i++;continue}else n[i*e+a]=r++;a++,i--}return n}const Cr={defines:{SAMPLES:16,SAMPLE_VECTORS:Zu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ve},cameraProjectionMatrixInverse:{value:new $e},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Zu(s,e,t){const n=o_(s,e,t);let i="vec3[SAMPLES](";for(let a=0;a<s;a++){const r=n[a];i+=`vec3(${r.x}, ${r.y}, ${r.z})${a<s-1?",":")"}`}return i}function o_(s,e,t){const n=[];for(let i=0;i<s;i++){const a=2*Math.PI*e*i/s,r=Math.pow(i/(s-1),t);n.push(new D(Math.cos(a),Math.sin(a),r))}return n}const Qo={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class c_{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,a;const r=.5*(Math.sqrt(3)-1),o=(e+t)*r,c=Math.floor(e+o),l=Math.floor(t+o),h=(3-Math.sqrt(3))/6,d=(c+l)*h,u=c-d,f=l-d,m=e-u,b=t-f;let g,p;m>b?(g=1,p=0):(g=0,p=1);const x=m-g+h,v=b-p+h,_=m-1+2*h,M=b-1+2*h,y=c&255,A=l&255,C=this.perm[y+this.perm[A]]%12,w=this.perm[y+g+this.perm[A+p]]%12,S=this.perm[y+1+this.perm[A+1]]%12;let T=.5-m*m-b*b;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[C],m,b));let P=.5-x*x-v*v;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[w],x,v));let N=.5-_*_-M*M;return N<0?a=0:(N*=N,a=N*N*this._dot(this.grad3[S],_,M)),70*(n+i+a)}noise3d(e,t,n){let i,a,r,o;const l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),d=Math.floor(t+l),u=Math.floor(n+l),f=1/6,m=(h+d+u)*f,b=h-m,g=d-m,p=u-m,x=e-b,v=t-g,_=n-p;let M,y,A,C,w,S;x>=v?v>=_?(M=1,y=0,A=0,C=1,w=1,S=0):x>=_?(M=1,y=0,A=0,C=1,w=0,S=1):(M=0,y=0,A=1,C=1,w=0,S=1):v<_?(M=0,y=0,A=1,C=0,w=1,S=1):x<_?(M=0,y=1,A=0,C=0,w=1,S=1):(M=0,y=1,A=0,C=1,w=1,S=0);const T=x-M+f,P=v-y+f,N=_-A+f,B=x-C+2*f,L=v-w+2*f,z=_-S+2*f,q=x-1+3*f,H=v-1+3*f,X=_-1+3*f,ne=h&255,me=d&255,ke=u&255,Ve=this.perm[ne+this.perm[me+this.perm[ke]]]%12,Xe=this.perm[ne+M+this.perm[me+y+this.perm[ke+A]]]%12,tt=this.perm[ne+C+this.perm[me+w+this.perm[ke+S]]]%12,ee=this.perm[ne+1+this.perm[me+1+this.perm[ke+1]]]%12;let te=.6-x*x-v*v-_*_;te<0?i=0:(te*=te,i=te*te*this._dot3(this.grad3[Ve],x,v,_));let he=.6-T*T-P*P-N*N;he<0?a=0:(he*=he,a=he*he*this._dot3(this.grad3[Xe],T,P,N));let _e=.6-B*B-L*L-z*z;_e<0?r=0:(_e*=_e,r=_e*_e*this._dot3(this.grad3[tt],B,L,z));let pe=.6-q*q-H*H-X*X;return pe<0?o=0:(pe*=pe,o=pe*pe*this._dot3(this.grad3[ee],q,H,X)),32*(i+a+r+o)}noise4d(e,t,n,i){const a=this.grad4,r=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,d,u,f,m;const b=(e+t+n+i)*c,g=Math.floor(e+b),p=Math.floor(t+b),x=Math.floor(n+b),v=Math.floor(i+b),_=(g+p+x+v)*l,M=g-_,y=p-_,A=x-_,C=v-_,w=e-M,S=t-y,T=n-A,P=i-C,N=w>S?32:0,B=w>T?16:0,L=S>T?8:0,z=w>P?4:0,q=S>P?2:0,H=T>P?1:0,X=N+B+L+z+q+H,ne=r[X][0]>=3?1:0,me=r[X][1]>=3?1:0,ke=r[X][2]>=3?1:0,Ve=r[X][3]>=3?1:0,Xe=r[X][0]>=2?1:0,tt=r[X][1]>=2?1:0,ee=r[X][2]>=2?1:0,te=r[X][3]>=2?1:0,he=r[X][0]>=1?1:0,_e=r[X][1]>=1?1:0,pe=r[X][2]>=1?1:0,je=r[X][3]>=1?1:0,rt=w-ne+l,ie=S-me+l,Y=T-ke+l,I=P-Ve+l,ae=w-Xe+2*l,se=S-tt+2*l,xe=T-ee+2*l,$=P-te+2*l,ue=w-he+3*l,le=S-_e+3*l,Se=T-pe+3*l,U=P-je+3*l,E=w-1+4*l,G=S-1+4*l,Q=T-1+4*l,ce=P-1+4*l,J=g&255,Re=p&255,we=x&255,Ge=v&255,ze=o[J+o[Re+o[we+o[Ge]]]]%32,de=o[J+ne+o[Re+me+o[we+ke+o[Ge+Ve]]]]%32,fe=o[J+Xe+o[Re+tt+o[we+ee+o[Ge+te]]]]%32,He=o[J+he+o[Re+_e+o[we+pe+o[Ge+je]]]]%32,We=o[J+1+o[Re+1+o[we+1+o[Ge+1]]]]%32;let Ce=.6-w*w-S*S-T*T-P*P;Ce<0?h=0:(Ce*=Ce,h=Ce*Ce*this._dot4(a[ze],w,S,T,P));let Fe=.6-rt*rt-ie*ie-Y*Y-I*I;Fe<0?d=0:(Fe*=Fe,d=Fe*Fe*this._dot4(a[de],rt,ie,Y,I));let O=.6-ae*ae-se*se-xe*xe-$*$;O<0?u=0:(O*=O,u=O*O*this._dot4(a[fe],ae,se,xe,$));let ye=.6-ue*ue-le*le-Se*Se-U*U;ye<0?f=0:(ye*=ye,f=ye*ye*this._dot4(a[He],ue,le,Se,U));let Me=.6-E*E-G*G-Q*Q-ce*ce;return Me<0?m=0:(Me*=Me,m=Me*Me*this._dot4(a[We],E,G,Q,ce)),27*(h+d+u+f+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,a){return e[0]*t+e[1]*n+e[2]*i+e[3]*a}}class qn extends t_{constructor(e,t,n=512,i=512,a,r,o){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=s_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Un(this.width,this.height,{type:ti}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new rn({defines:Object.assign({},Tr.defines),uniforms:Ea.clone(Tr.uniforms),vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new G0,this.normalMaterial.blending=sn,this.pdMaterial=new rn({defines:Object.assign({},Cr.defines),uniforms:Ea.clone(Cr.uniforms),vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new rn({defines:Object.assign({},Er.defines),uniforms:Ea.clone(Er.uniforms),vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,blending:sn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new rn({uniforms:Ea.clone(Qo.uniforms),vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:dc,blendDst:xs,blendEquation:Yn,blendSrcAlpha:hc,blendDstAlpha:xs,blendEquationAlpha:Yn}),this.blendMaterial=new rn({uniforms:Ea.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Jd,blendSrc:dc,blendDst:xs,blendEquation:Yn,blendSrcAlpha:hc,blendDstAlpha:xs,blendEquationAlpha:Yn}),this._fsQuad=new Ju(null),this._originalClearColor=new Oe,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Qr,this.depthTexture.format=Oa,this.depthTexture.type=Fa,this.normalRenderTarget=new Un(this.width,this.height,{minFilter:cn,magFilter:cn,type:ti,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Zu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case qn.OUTPUT.Off:break;case qn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case qn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case qn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case qn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,a){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,n,i,a){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,a=t.clearAlpha||a,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new c_,n=e*e*4,i=new Uint8Array(n);for(let r=0;r<e;r++)for(let o=0;o<e;o++){const c=r,l=o;i[(r*e+o)*4]=(t.noise(c,l)*.5+.5)*255,i[(r*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,i[(r*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,i[(r*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const a=new Bs(i,e,e,Cn,Pn);return a.wrapS=In,a.wrapT=In,a.needsUpdate=!0,a}}qn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function l_(){const s=ot.lights_fragment_begin,e=s.split(`
`).find(n=>n.includes("getShadow( directionalShadowMap[ i ]"));if(!e||s.includes("campusEdge"))return;const t=n=>"getShadow(directionalShadowMap["+n+"], directionalLightShadows["+n+"].shadowMapSize, directionalLightShadows["+n+"].shadowIntensity, directionalLightShadows["+n+"].shadowBias, directionalLightShadows["+n+"].shadowRadius, vDirectionalShadowCoord["+n+"])";ot.lights_fragment_begin=s.replace(e,`
    #if NUM_DIR_LIGHT_SHADOWS == 2 && NUM_DIR_LIGHTS == 2
      #if UNROLLED_LOOP_INDEX == 0
        if(receiveShadow && directLight.visible){
          vec2 campusEdge=abs(vDirectionalShadowCoord[0].xy-.5);
          float blend=smoothstep(.387,.485,max(campusEdge.x,campusEdge.y));
          float nearSun=1.,farSun=1.;
          if(blend<1.)nearSun=${t(0)};
          if(blend>0.)farSun=${t(1)};
          vec2 outerEdge=abs(vDirectionalShadowCoord[1].xy-.5);
          farSun=mix(farSun,1.,smoothstep(.425,.495,max(outerEdge.x,outerEdge.y)));
          directLight.color*=mix(nearSun,farSun,blend);
        }
      #else
        directLight.color=vec3(0.);
      #endif
    #else
      ${e}
    #endif`)}class h_{constructor(e){k(this,"cache",new Map);k(this,"pmrem");this.pmrem=new il(e)}set(e,t,n,i=!1){const a=t+(i?3:0);if(!this.cache.has(a)){const r=new Tl,o=n.clone();o.fragmentShader=o.fragmentShader.replace("gl_FragColor=vec4(sky,1.);",`
        vec3 bounce=mix(vec3(.14,.143,.099),vec3(.017,.023,.042),night);
        sky=mix(bounce,sky,smoothstep(-.39,.045,d.y));
        gl_FragColor=vec4(sky,1.);`);const c=new Ye(new ei(10,32,16),o);r.add(c),this.cache.set(a,this.pmrem.fromScene(r,0,.1,20)),c.geometry.dispose(),o.dispose()}e.environment=this.cache.get(a).texture,e.environmentIntensity=[.34,.27,.17][t]}}class d_{constructor(e,t){k(this,"stats");k(this,"target",new Un(1,1,{type:ti,samples:4,depthTexture:new Qr(1,1)}));k(this,"pass");k(this,"quad");k(this,"size",new ve);this.scene=e,this.camera=t;const n=this.pass=new qn(e,t,2,2);n.setGBuffer(this.target.depthTexture),n.updateGtaoMaterial({radius:1.37,thickness:.81,distanceExponent:1.87,distanceFallOff:.76,scale:1.62,samples:12}),n.updatePdMaterial({radius:3.2,samples:7,rings:2}),n.output=qn.OUTPUT.Off,this.quad=new Ju(new rn({uniforms:{source:{value:this.target.texture},shade:{value:n.gtaoMap}},vertexShader:"varying vec2 screenUV; void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
        uniform sampler2D source,shade;
        varying vec2 screenUV;
        void main(){
          vec3 linear=texture2D(source,screenUV).rgb;
          float ao=texture2D(shade,screenUV).r;
          float visibility=clamp(ao,0.,1.);
          vec3 occlusion=mix(vec3(.18,.21,.26),vec3(1.),visibility*visibility);
          gl_FragColor=vec4(linear*occlusion,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1}))}draw(e){const{x:t,y:n}=e.getDrawingBufferSize(this.size);(t!==this.target.width||n!==this.target.height)&&(this.target.setSize(t,n),this.pass.setSize(Math.ceil(t*.56),Math.ceil(n*.56)),this.pass.setGBuffer(this.target.depthTexture)),e.setRenderTarget(this.target),e.render(this.scene,this.camera),this.stats={...e.info.render},this.pass.render(e,this.target,this.target,0,!1),e.setRenderTarget(null),this.quad.render(e)}}const Qu=`
float pigment(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float field(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(pigment(i),pigment(i+vec2(1,0)),f.x),mix(pigment(i+vec2(0,1)),pigment(i+vec2(1,1)),f.x),f.y);
}
vec3 relief(vec3 N,vec3 P,float height){
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec3 c1=cross(dy,N),c2=cross(N,dx);
  float det=dot(dx,c1);
  vec3 gradient=c1*dFdx(height)+c2*dFdy(height);
  return normalize(N-clamp(gradient*sign(det)/max(abs(det),.00000001),-.32,.32));
}
`,$u=`
uniform sampler2D scans;
vec4 scanned(vec2 xy,vec2 tile){
  vec2 p=(tile+.015625+fract(xy)*.96875)*.5;
  return textureGrad(scans,p,dFdx(xy)*.484375,dFdy(xy)*.484375);
}
vec3 detailN(vec3 N,vec3 P,vec2 uv,vec2 xy){
  vec3 a=dFdx(P),b=dFdy(P),C=cross(b,N),D=cross(N,a);
  vec3 T=C*dFdx(uv.x)+D*dFdy(uv.x),B=C*dFdx(uv.y)+D*dFdy(uv.y);
  float q=inversesqrt(max(.00000000000001,max(dot(T,T),dot(B,B))));
  return normalize(N+q*(T*xy.x+B*xy.y));
}
`,ef=`
float porchPool(vec3 p,vec3 center,vec3 inverseSize){
  vec3 v=(p-center)*inverseSize;
  float a=max(0.,1.-dot(v,v));
  return a*a;
}
float entryLight(vec3 p){
  return porchPool(p,vec3(57.2,7.,-153.5),vec3(.107,.133,.117))+
         porchPool(p,vec3(98.6,5.52,-194.),vec3(.13,.18,.137))+
         porchPool(p,vec3(6.15,3.42,-25.9),vec3(.146,.185,.151))+
         porchPool(p,vec3(107.15,5.55,-336.435),vec3(.112,.106,.17));
}`;function u_(s,e,t,n,i,a){const r=s.name;if(/frame|mullion|metal|bronze|hardware|rail/i.test(r)){s.metalness=/hardware|bronze|metal/i.test(r)?.51:.16,s.roughness=/bronze|hardware/i.test(r)?.34:.48,s.color.multiplyScalar(.74);return}if(/roof|letter|lamp|sign|photo|relief/i.test(r))return;const o=/brick|bond|masonry|civil|civic|observed bay/i.test(r),c=!o&&/stone|concrete|tympanum|trim white|soffit|panel|stucco|plaster|landing|stair nosing/i.test(r);if(!c&&!o)return;const l=c&&!s.map&&!/column|sill|soffit|tympanum|trim|joint/i.test(r),h=!s.normalMap;c&&(s.color.multiply(new Oe(.9,.884,.842)),s.roughnessMap||(s.roughness=.83));for(const d of[s.normalMap,s.roughnessMap])d&&(d.anisotropy=4);s.customProgramCacheKey=()=>["fabric",+c,+l,+h].join("-"),s.onBeforeCompile=d=>{d.uniforms.baseLevel={value:e},d.uniforms.scans={value:t},d.uniforms.wet=n,d.uniforms.afterDark=i,d.uniforms.skySeconds=a,d.vertexShader=`varying vec3 built;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
built=(modelMatrix*vec4(position,1.)).xyz;`),d.fragmentShader=`varying vec3 built;uniform float baseLevel;
`+Qu+$u+ef+so+`uniform float skySeconds,wet,afterDark;
`+d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 axis=abs(normalize(cross(dFdx(built),dFdy(built))));
      float elevation=built.y-baseLevel;
      vec2 surface=axis.y>.72?built.xz:vec2(axis.x>axis.z?built.z:built.x,elevation);
      ${o?`
        // Per-brick colour and mortar (photo reference: UCA brick varies ~30% in luminance
        // between units, mortar reads light grey). Grid measured from polyhaven red_brick_03
        // normal map: 5 bricks x 14 courses per tile, joints at v=.079, u=.472/.90 alternating.
        #ifdef USE_NORMALMAP
          vec2 q=vNormalMapUv*vec2(5.,14.);q.y-=.079;
        #else
          vec2 q=surface/vec2(.28,.1);
        #endif
        // Estimate the pixel footprint before offsetting alternating courses.
        // Derivatives across the half-brick jump otherwise produce moire.
        vec2 qw=max(fwidth(q),vec2(.0001));
        float course=floor(q.y);
        q.x-=mod(course,2.)<.5?.472:.90;
        vec2 cell=floor(q);
        float resolve=1.-smoothstep(.17,.63,max(qw.x,qw.y));
        float h1=pigment(cell*1.37+.21),h2=pigment(cell.yx*2.11+5.3),h3=pigment(cell*.71+9.7);
        vec3 tint=vec3(.74+.5*h1)*mix(vec3(1.05,.96,.9),vec3(.9,.97,1.06),h2);
        tint*=h3>.93?.62:1.;                       // occasional dark clinker unit
        diffuseColor.rgb*=mix(vec3(.97),tint,resolve)*vec3(.94,.89,.87);
        // Integrate narrow mortar joints instead of widening them in the distance.
        vec2 g=abs(fract(q+.5)-.5),halfGap=vec2(.018,.05);
        vec2 coverage=clamp((min(g+qw*.5,halfGap)-max(g-qw*.5,-halfGap))/qw,0.,1.);
        float line=coverage.x+coverage.y-coverage.x*coverage.y;
        float mortar=mix(.132,line,resolve);
        #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
          float ao=vColor.g;                         // baked AO lives in vertex colours
        #else
          float ao=1.;
        #endif
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.28,.25)*ao,mortar*.72);`:""}
      vec2 facadeUV=surface/3.2;
      vec4 mineral=scanned(facadeUV,vec2(0.,0.));
      float scaleMix=1.-smoothstep(19.,62.,length(vViewPosition));
      float rainMark=wet*smoothstep(.26,.74,field(surface*vec2(1.8,.33)+.5));
      diffuseColor.rgb*=(1.+(mineral.r-.5)*scaleMix*${c?".72":".32"})*(1.-rainMark*.162);
      vec2 footprint=fwidth(surface);
      float fine=1.-smoothstep(.026,.10,max(footprint.x,footprint.y));
      float rock=field(surface*.79);
      float drip=field(surface*vec2(7.1,.87));
      float pore=(field(surface*32.)-.5)*fine;
      float runoff=field(surface*vec2(2.6,.28)+vec2(.04*drip,.19));
      float stain=smoothstep(.55,.93,.64*runoff+.36*drip)*scaleMix*(1.-axis.y);
      float damp=exp(-max(0.,elevation)*1.81)*(.43+.72*runoff+.16*drip);
      float salts=(1.-smoothstep(.08,.27,abs(elevation-.43+.29*(rock-.5))))*drip;
      float seam=0.;
      diffuseColor.rgb*=1.+.157*(rock-.5)+.074*(drip-.5)+.158*pore;
      diffuseColor.rgb*=1.-stain*vec3(.22,.196,.17);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.38,.32),clamp(damp,0.,1.));
      diffuseColor.rgb+=vec3(.018,.016,.012)*salts;
      diffuseColor.rgb*=mix(skyShade(built,skySeconds),vec3(1.),afterDark);
      // Small runoff bands and warmer deposits gather at masonry bases.
      float skirt=(1.-smoothstep(.05,.82,elevation+.23*(runoff-.5)))*(1.-axis.y);
      diffuseColor.rgb*=1.-skirt*vec3(.18,.14,.09);
      float wash=smoothstep(.45,.91,field(surface*vec2(.66,.15)+runoff*.16));
      diffuseColor.rgb*=1.+(wash-.32)*vec3(.128,.082,.048);
      ${l?`
        vec2 blocks=surface/vec2(1.24,.57);
        vec2 width=max(fwidth(blocks),vec2(.0001));
        vec2 lines=abs(fract(blocks+.5)-.5);
        seam=1.-min(smoothstep(0.,width.x+.002,lines.x),smoothstep(0.,width.y+.005,lines.y));
        diffuseColor.rgb*=1.+.113*(pigment(floor(blocks))-.5)-.24*seam*(1.-smoothstep(.043,.18,max(width.x,width.y)));`:""}
    `).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      if(afterDark>.001)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.89,.53,.244)*afterDark*entryLight(built);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.09*(rock-.5)+pore*.105-damp*.11+(mineral.a-.65)*.26*scaleMix-rainMark*.16,.23,1.);`),h&&(d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=relief(normal,-vViewPosition,pore*.0022+drip*.0011-seam*.0045);
      normal=detailN(normal,-vViewPosition,facadeUV,(mineral.gb-.5)*1.24*scaleMix);`))}}class f_{constructor(e,t){k(this,"scene",new Tl);k(this,"shells",new Map);k(this,"ground",new Lt);k(this,"ray",new Sm);k(this,"sun",new qr(16772299,2.45));k(this,"sky",new Lu(14806783,12294526,1.85));k(this,"crowns");k(this,"photos",[]);k(this,"focus",[-23,126]);k(this,"span",565);k(this,"yaw",.27);k(this,"haze",0);this.world=e,this.camera=t,this.scene.add(this.sun,this.sun.target,this.sky),this.sun.position.set(380,480,180),this.scene.background=new Oe(12704749),this.scene.fog=new Zr(14018287,41e-5),this.scene.add(this.ground)}async load(e=()=>{}){const t=new to,n=await Promise.all(this.world.data.maps.map(async([p,x],v)=>{const _=await t.loadAsync(hi(p));_.colorSpace=zt,_.anisotropy=4;const[M,y,A,C]=x,w=new ui(A-M,C-y,v?4:88,v?4:146);w.rotateX(-Math.PI/2),w.translate((M+A)/2,0,-(C+y)/2);const S=w.getAttribute("position");for(let P=0;P<S.count;P++)S.setY(P,v?-12*v:this.world.ground([S.getX(P),-S.getZ(P)]));w.computeVertexNormals();const T=new zn({map:_,color:v?13358537:15988185});return this.photos[v]=T,this.scene.add(new Ye(w,T)),e(),_})),[i,a,r,o]=this.world.data.maps[0][1],c=new zn({map:n[0],color:16710634}),l=[11699056,13018003,13351335,11367781].map(p=>{const x=new zn({color:p});return x.onBeforeCompile=v=>{v.vertexShader=`varying vec3 pos;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 pos=position;`),v.fragmentShader=`varying vec3 pos;
`+v.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 uv=fract(vec2((pos.x+pos.y)/3.5,pos.z/3.86));
          float glass=step(.31,uv.y)*step(uv.y,.81)*step(.26,uv.x)*step(uv.x,.73);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.074,.089,.094),glass*.85);
          diffuseColor.rgb*=.63+.37*smoothstep(1.,8.,pos.z);`)},x});let h=0;for(const p of this.world.houses){const x=p.polys.map(C=>{const w=C.map(T=>T.map(([P,N])=>new ve(P,N))),S=new Ya(w[0]);return S.holes=w.slice(1).map(T=>new Qc(T)),S}),v=new zs(x,{depth:Math.max(3,p.height)+1.7,bevelEnabled:!1}),_=v.getAttribute("position"),M=v.getAttribute("uv");for(let C=0;C<_.count;C++)M.setXY(C,(_.getX(C)-i)/(r-i),(_.getY(C)-a)/(o-a));const y=new Ye(v,[c,l[h++%4]]);y.rotation.x=-Math.PI/2,y.position.y=p.base-1.7,y.userData.house=p,this.shells.set(p,y),this.scene.add(y);const A=y.clone(!1);A.userData.house=p,this.ground.add(A)}const d=this.world.data.trees,u=new eo(1,1),f=u.getAttribute("position");for(let p=0;p<f.count;p++){const x=new D().fromBufferAttribute(f,p);x.multiplyScalar(.97+.094*Math.sin(8*x.x+15*x.y-19*x.z)),f.setXYZ(p,x.x,x.y,x.z)}u.computeVertexNormals();const m=new un(u,new zn,d.length*3),b=new St;let g=0;for(const[p,x,v,_,M,y]of d)for(let A=0;A<3;A++){const C=A-1;b.position.set(p+C*_*.49*Math.cos(y),v+M*(C?.61:.74),-x+C*_*.49*Math.sin(y)),b.scale.set(.67*_,M*.27,_*.72),b.rotation.set(.15,y+A,.13*C),b.updateMatrix(),m.setMatrixAt(g,b.matrix),m.setColorAt(g++,new Oe().setHSL(.232+.045*Math.sin(y*6),.37+.07*Math.cos(p),.21+.068*Math.cos(x*5)+.03*A))}this.crowns=m,this.scene.add(m)}season(e){if(!this.crowns)return;const t=new Oe;for(const[n,[i,a,,,r,o]]of this.world.data.trees.entries()){const c=e===1&&Math.sin(a*2.18+i*4.23)<=.71;for(let l=0;l<3;l++){const h=c?.025+.078*(Math.sin(i*7+a)+1)*.5:e===3?.217:.27+.049*Math.sin(o*6);this.crowns.setColorAt(n*3+l,t.setHSL(h,c?.61:e===2?.16:.38,(.214+.064*Math.cos(a*5)+.028*l)*(c?1.41:e===3?1.19:1)))}}this.crowns.instanceColor&&(this.crowns.instanceColor.needsUpdate=!0)}climate(e,t,n,i,a,r,o){this.sun.position.copy(e).multiplyScalar(600),this.sun.color.copy(t),this.sun.intensity=n*.68,this.sky.color.copy(i),this.sky.intensity=a*1.48,this.scene.background.copy(r),this.scene.fog.color.copy(r),this.haze=o}phase(e){this.sun.intensity=[2.45,2.3,.41][e],this.sun.color.set([16772299,16756078,9216762][e]),this.sky.intensity=[1.85,1.18,.85][e],this.sky.color.set([14806783,16106965,7444723][e]);const t=[14018287,16765865,3491184][e];this.scene.background.set(t),this.scene.fog.color.set(t)}pose(){const[e,t]=this.focus,n=this.yaw,i=this.span,a=at(.78+(i-410)*48e-5,.64,1.39),r=i*Math.cos(a);return{p:[e-r*Math.sin(n),t-r*Math.cos(n)],y:i*Math.sin(a),yaw:n,pitch:-a}}draw(e,t,n,i,a){const r=this.camera;r.near=Math.max(.25,n*.007),r.far=7200,r.updateProjectionMatrix(),r.position.set(t[0],n,-t[1]),r.rotation.set(a,-i,0,"YXZ"),this.scene.fog.density=(.2+.21*this.haze)/Math.max(340,n),e.render(this.scene,r)}pan(e,t){const n=this.span/innerHeight*1.1,i=Math.sin(this.yaw),a=Math.cos(this.yaw);this.focus=[at(this.focus[0]+(-e*a+t*i)*n,-570,570),at(this.focus[1]+(e*i+t*a)*n,-1340,710)]}project([e,t],n){const i=new D(e,n,-t).project(this.camera);return[(.5+.5*i.x)*innerWidth,(.5-.5*i.y)*innerHeight,i.z]}pick(e,t){var n;return this.ray.setFromCamera(new ve(e*2/innerWidth-1,1-t*2/innerHeight),this.camera),(n=this.ray.intersectObjects([...this.shells.values()],!1)[0])==null?void 0:n.object.userData.house}}const En=D;function Bi(s,e,t,n,i,a){return new ln(n,i,a).translate(s,e,t)}function Ed(s,e){return new Vs(new Va(s,!1,"centripetal"),24,e,8,!1)}function p_(s,e){const t=[],n=[],i=[];for(const[o,c,l]of Yr){const h=s.level([o,c]),d=u=>u.rotateY(l).translate(o,h,-c);for(let u=-3;u<=3;u++)t.push(d(Bi(0,.466,u*.073,1.91,.043,.062)));for(let u=0;u<5;u++)t.push(d(Bi(0,.586+u*.081,.235+u*.015,1.91,.069,.039)));for(const u of[-.746,.746]){n.push(d(Bi(u,.41,0,.063,.076,.56))),n.push(d(Bi(u,.656,.301,.052,.615,.052)));for(const f of[-.177,.177])n.push(d(Bi(u,.18,f,.065,.573,.078))),n.push(d(Bi(u,.024,f,.16,.045,.17)));n.push(d(Ed([new En(u,.44,-.177),new En(u,.615,-.17),new En(u,.68,-.104),new En(u,.68,.25)],.022)))}}for(const[o,c,l]of hl){const h=s.level([o,c]);for(const d of[-1.2,-.4,.4,1.2]){const u=Ed([new En(d,-.13,-.324),new En(d,.69,-.324),new En(d,.796,-.302),new En(d,.843,-.23),new En(d,.85,0),new En(d,.843,.23),new En(d,.796,.302),new En(d,.69,.324),new En(d,-.13,.324)],.031);i.push(u.rotateY(l).translate(o,h,-c));for(const f of[-.324,.324])i.push(Bi(d,.045,f,.163,.105,.125).rotateY(l).translate(o,h,-c))}}function a(o,c,l,h){const d=new Ye(Ws(o),new Qt({color:c,roughness:h,metalness:l}));d.receiveShadow=d.castShadow=!0,e.add(d);for(const u of o)u.dispose();return d.material}a(t,9790531,.01,.71),a(n,2633010,.56,.48),a(i,5461854,.76,.38);const r=[];for(const[o,c,l,h,d]of dl){const u=-Math.atan2(l-o,h-c),f=Math.hypot(o-l,c-h),m=Math.ceil(f/1.84),b=Math.ceil(d/1.96);for(let g=0;g<m;g++)for(let p=0;p<b;p++){const x=Bi((p+.5)*d/b-d*.5,0,-f*(g+.5)/m,d/b-.009,.09,f/m-.011);x.rotateY(u).translate(o,0,-c);const v=x.attributes.position;for(let _=0;_<v.count;_++){const M=[v.getX(_),-v.getZ(_)];v.setY(_,s.paving.height(M,s.ground(M))-.019+v.getY(_))}x.computeVertexNormals(),r.push(x)}}return a(r,12432029,0,.9)}function m_(){const s=new Tt,e=[[0,0,-.55],[-.22,.07,-.19],[-.34,.058,.14],[-.17,.036,.3],[0,.01,.55],[.19,.065,.3],[.34,.072,.14],[.26,.05,-.19],[0,.006,.02]];return s.setAttribute("position",new nt(e.flat(),3)),s.setIndex(Array.from({length:8},(t,n)=>[8,n,(n+1)%8]).flat()),s.computeVertexNormals(),s}function g_(s,e,t){t(p_(s,e));const n=new un(m_(),new zn({side:Gt}),4650),i=new St,a=new Oe;n.castShadow=!1,n.receiveShadow=!0,n.count=0,e.add(n);let r=[1/0,1/0],o=-1;return(c,l)=>{if(o===l&&Ue(c,r)<6)return;r=[...c],o=l,n.count=0;const h=l===1,d=h?[12412714,12417068,13473596,9130537,11093028]:l===3?[15651022,14998458,10721118]:[9531713,8807481,6312247];for(const[u,f,,m]of s.data.trees){if(Math.hypot(u-c[0],f-c[1])>31+m)continue;const b=ji(Math.round(u*533+f*895));for(let g=0;g<(h?125:l===2?44:13)&&n.count!==n.instanceMatrix.count;g++){const p=b()*6.283,x=.67+b()*m*1.63,v=u+x*Math.cos(p)+.4,_=f+x*Math.sin(p),M=b()*6.283,y=(l===3?.058:.124)*(.6+.74*b()),A=b();ic(v,_)||Math.hypot(v-c[0],_-c[1])>32||(i.position.set(v,s.level([v,_])+.012,-_),i.rotation.set(.033,M,.071,"YXZ"),i.scale.setScalar(y),i.updateMatrix(),n.setMatrixAt(n.count,i.matrix),n.setColorAt(n.count++,a.set(d[Math.floor(A*d.length)])))}}n.visible=n.count>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.visible&&n.computeBoundingSphere()}}function b_(s,e,t){const n=[],i=new Qt({color:2893110}),a=new Qt({color:4396640}),r=new ln;for(const{p:x,yaw:v,label:_}of s.signs){const M=new Lt;for(const T of[-.68,.68]){const P=new Ye(r,i);P.position.set(T,.56,0),P.scale.set(.06,1.3,.06),M.add(P)}const y=new Ye(r,a);y.position.y=1.13,y.scale.set(1.84,.62,.097),M.add(y);const A=document.createElement("canvas");A.width=768,A.height=256;const C=A.getContext("2d");C.fillStyle="#471871",C.fillRect(0,0,768,256),C.fillStyle="#ffcd6b",C.fillRect(0,0,768,9),C.font="bold 36px Campus, sans-serif",C.fillText("U C A    /    C A M P U S",42,72),C.fillStyle="#fff",C.font="600 76px College, Georgia",C.fillText(_,40,184,685);const w=new qa(A);w.colorSpace=zt,w.anisotropy=8;const S=new zn({map:w,emissiveMap:w,emissive:8092539});for(const T of[1,-1]){const P=new Ye(new ui(1.84,.62),S);P.position.set(0,1.13,T*.051),P.rotation.y=T===1?0:Math.PI,M.add(P)}M.position.set(x[0],s.level(x),-x[1]),M.rotation.y=v,M.traverse(T=>{T.castShadow=!0,T.receiveShadow=!0}),n.push({p:x,root:M}),t.add(M)}const o=ji(47581),c=s.data.shrubs,l=new zn({map:e,side:Gt,alphaTest:.42}),h=new ui(1,1),d=h.attributes.uv;for(let x=0;x<d.count;x++)d.setXY(x,.503+.49*d.getX(x),.003+.49*d.getY(x));const u=new un(h,l,c.length*88),f=new un(new eo(1,1),new zn({color:3756061}),c.length),m=new St,b=new Oe;let g=0;for(const[x,[v,_,M,y,A]]of c.entries()){const C=Math.floor(o()*4),w=[1.04,.9,1.1,.99][C],S=[.84,1.33,.91,1.04][C],T=[[.76,1.11,.54],[.53,.98,.63],[.96,1.03,.4],[.64,1.21,.66]][C];m.rotation.set(0,0,0),m.position.set(v,M+.42*A*S,-_),m.scale.set(y*.72*w,A*.47*S,y*.69),m.updateMatrix(),f.setMatrixAt(x,m.matrix);for(let P=0;P<88;P++){const N=o()*Math.PI*2,B=o()*1.42-.49,L=Math.sqrt(1-B*B),z=.8+.085*Math.sin(3*N+x*2)+.05*o();m.position.set(v+y*w*z*Math.sin(N)*L,M+A*S*(.43+B*.49),-_+y*z*Math.cos(N)*L),m.rotation.set(-B*1.5,N,o()-.5,"YXZ"),m.scale.set(y*(.56+.33*o()),y*(.56+.35*o()),1),m.updateMatrix(),u.setMatrixAt(g,m.matrix),u.setColorAt(g++,b.setRGB(T[0],T[1],T[2]).multiplyScalar(.99+B*.31+o()*.42))}}f.castShadow=!0,f.receiveShadow=u.receiveShadow=!0,t.add(u,f);let p=-1;return{update(x,v){p!==v&&(l.color.set([13031339,15317607,9938311,15073226][v]),p=v);for(const _ of n)_.root.visible=Ue(_.p,x)<108}}}function x_(s){const e=document.createElement("canvas");e.width=1024,e.height=2048;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,1024,2048),t.setTransform(4,0,0,-4,288,1648),t.globalCompositeOperation="lighter";function n(a,r,o,c,l,h){t.save(),t.translate(a,r),t.rotate(l),t.scale(o,c);const d=t.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,h),d.addColorStop(.36,h+"bf"),d.addColorStop(1,h+"00"),t.fillStyle=d,t.fillRect(-1,-1,2,2),t.restore()}for(const[a,r,,o]of s.data.trees){if(a<-84||a>196||r<-112||r>424)continue;const c=.39+.16*o;n(a,r,o*1.29,o*1.29,0,"#1500ce"),n(a,r,c,c*.94,a,"#e5ff00")}for(const[a,r,,o]of s.data.shrubs)n(a,r,o*2.1,o*2,0,"#abfc00");for(const[a,r,o]of Yr)n(a,r,1.6,.78,o,"#c40000");for(const[a,r,o]of hl)n(a,r,2.2,.84,o,"#910000");for(const{p:[a,r],yaw:o}of s.signs)n(a,r,1.52,.78,o,"#8dec00");t.lineCap="round";for(const[a,r,o,c]of[[53,125,54,182],[66.1,148.6,66.5,159.5],[92.6,190.5,104.4,190.1],[63,196.4,129,194.2],[89,334,124,335.5],[100.8,337.135,113.6,337.635],[-28,26,39,25.2]])for(const[l,h]of[[5,.14],[2.4,.25],[1.04,.35],[.49,.48]])t.lineWidth=l,t.strokeStyle="rgba(255,0,0,"+h+")",t.beginPath(),t.moveTo(a,r),t.lineTo(o,c),t.stroke();const i=new qa(e);return i.anisotropy=4,i}function v_(s,e){const t=ji(90408);function n(m){const b=[],g=[],p=[],x=new Oe;function v(C,w,S,T){b.push(C,w,S),g.push(x.r*T,x.g*T,x.b*T)}for(let C=0;C<(m?8:28);C++){const w=C*2.39996+t()*.39,S=Math.cos(w),T=Math.sin(w),P=.18+.2*t(),N=(m?.39:.17)+t()*.2,B=m?.02:.018+t()*.029;if(x.setHex(m?16777215:[6456900,5337913,7375935,8362053][C%4]),x.multiplyScalar(.64+t()*.53),m){const L=b.length/3,z=P*.33,q=x.clone();x.setHex(4743973),v(-T*.005,0,S*.005,.41),v(T*.005,0,-S*.005,.41),v(S*z,N*.65-.025,T*z,1),p.push(L,L+1,L+2),x.copy(q)}for(let L=0;L<=4;L++){const z=L*.25,q=b.length/3,H=m?P*(.33+.41*z):P*(.12+z*z),X=m?N*(.65+.35*z):N*(1.93*z-1.24*z*z),ne=B*[.39,.83,1,.79,.025][L];for(const me of[-1,0,1])v(S*H+T*ne*me,X-.027+(me===0?ne*.53:0),T*H-S*ne*me,(.34+.81*z)*(me===0?1.24:1));if(L)for(let me=q;me<q+2;me++)p.push(me-3,me,me-2,me-2,me,me+1)}}const _=new Tt;_.setAttribute("position",new nt(b,3)),_.setAttribute("color",new nt(g,3)),_.setIndex(p),_.computeVertexNormals();const M=_.getAttribute("normal");for(let C=0;C<M.count;C++)M.setY(C,Math.abs(M.getY(C))+.48);_.normalizeNormals();const y=new zn({side:Gt,vertexColors:!0});y.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`)};const A=new un(_,y,s.data.shrubs.length*14+s.signs.length*18);return A.receiveShadow=!0,A.count=0,e.add(A),A}const i=n(!1),a=n(!0),r=new St,o=new Oe;function c(m,b,g,p){const x=s.ground([m,b]),v=s.paving.height([m,b],x,!0);Number.isFinite(v)&&(r.position.set(m,v,-b),r.scale.setScalar(g),r.rotation.y=t()*6.28,r.updateMatrix(),i.setMatrixAt(i.count++,r.matrix),t()>.4&&(a.setColorAt(a.count,o.setHex([11704794,15393731,9925823,13806946][p%4])),a.setMatrixAt(a.count++,r.matrix)))}for(const[m,[b,g,,p]]of s.data.shrubs.entries())for(let x=0;x<14;x++){const v=x*2.4+m,_=p*(.93+t()*.46);c(b+Math.cos(v)*_,g+Math.sin(v)*_,.67+t()*.55,Math.floor(m/3))}for(const{p:[m,b],yaw:g}of s.signs)for(let p=0;p<18;p++){const x=(p%9-4)*.222,v=(p<9?-.28:.25)+.09*t();c(m+x*Math.cos(g)-v*Math.sin(g),b+x*Math.sin(g)+v*Math.cos(g),.64+.35*t(),p<9?0:1)}const l=[a,i].map(m=>{var b;return{mesh:m,count:m.count,transforms:m.instanceMatrix.array.slice(),colors:(b=m.instanceColor)==null?void 0:b.array.slice()}});let h=1/0,d=1/0;function u(m,b){if(!((m-h)**2+(b-d)**2<36)){h=m,d=b;for(const{mesh:g,count:p,transforms:x,colors:v}of l){g.count=0;for(let _=0;_<p;_++){const M=x[_*16+12]-m,y=x[_*16+14]+b;M*M+y*y>4096||(g.instanceMatrix.array.set(x.subarray(_*16,_*16+16),g.count*16),v&&g.instanceColor.array.set(v.subarray(_*3,_*3+3),g.count*3),g.count++)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere()}}}function f(m){a.visible=m!==2,a.material.color.set([16777215,16763784,14076570,16772598][m]),i.material.color.set([15794160,16766867,13349522,16449500][m])}return{seasonMode:f,update:u}}function Cd(s,e){const t=Math.max(0,Math.min(1,e)),n=Math.sin(t*Math.PI),i=Math.cos(t*Math.PI*.5);switch(s%12){case 0:return{reach:1+.3*n,rise:.7+.5*t,droop:1.2*(1-t),twist:.05*n};case 1:return{reach:.6+.2*t,rise:.9+.4*t,droop:.1+.3*(1-t),twist:0};case 2:return{reach:.85+.35*n,rise:.75+.3*t,droop:1.9*(1-t)*(1-t),twist:.1*n};case 3:return{reach:1.1-.3*t,rise:.6+.6*t,droop:.4*(1-t),twist:-.15*n};case 4:return{reach:.9+.4*i,rise:.8+.2*n,droop:.6*(1-t),twist:.2*(t-.5)};case 5:return{reach:.45+.85*i,rise:.5+.4*t,droop:1.5*(1-t),twist:.08*n};case 6:return{reach:.75+.15*n,rise:1+.3*t,droop:-.1+.4*(1-t),twist:-.05*i};case 7:return{reach:.95+.3*n,rise:.65+.55*t,droop:.8*(1-t)*n,twist:.18*n};case 8:return{reach:.5+.6*t,rise:.9+.5*t,droop:-.2+.5*(1-t),twist:-.1*n};case 9:return{reach:.95*n+.45,rise:.7+.3*i,droop:1*(1-t),twist:.25*(t-.5)*n};case 10:return{reach:.8+.2*i,rise:1.1-.2*n,droop:-.3+.9*(1-t),twist:-.2*n};default:return{reach:.7+.5*n,rise:.85+.35*t,droop:.3*i,twist:.12*n*(1-t)}}}const aa=D,mn=(s,e,t)=>new aa(Math.cos(s)*e,t,Math.sin(s)*e);class Rd{constructor(){k(this,"xyz",[]);k(this,"rgb",[]);k(this,"uv",[]);k(this,"norm",[]);k(this,"idx",[])}vertex(e,t,n,i,a){this.xyz.push(e.x,e.y,e.z),this.norm.push(t.x,t.y,t.z),this.uv.push(n,i),this.rgb.push(a,a,a)}geometry(){const e=new Tt;for(const[t,n,i]of[["position",this.xyz,3],["normal",this.norm,3],["color",this.rgb,3],["uv",this.uv,2]])e.setAttribute(t,new nt(n,i));return e.setIndex(this.idx),e}}function __(s,e){const t=ji(49830+s*17797),n=new Rd,i=new Rd,a=e===0,r=e===2,o=t()*6.28,c=[.92,1.23,.86,1.12,1.08,.94,1.28,1.04,1.28,.87,.94,1.08][s];function l(M,y,A){if(A<3)return;let C=0;const w=n.xyz.length/3;let S=new aa(1,0,0);for(let T=0;T<M.length;T++){const P=M[Math.min(M.length-1,T+1)].clone().sub(M[Math.max(0,T-1)]).normalize(),N=new aa().crossVectors(P,S).normalize();S=new aa().crossVectors(N,P).normalize(),T&&(C+=M[T].distanceTo(M[T-1]));for(let B=0;B<=A;B++){const L=Math.PI*2*B/A,z=S.clone().multiplyScalar(Math.cos(L)).addScaledVector(N,Math.sin(L)),q=1+.045*Math.sin(7*L+T*.74)+.031*Math.sin(3*L+T*.49),H=M[T].clone().addScaledVector(z,y[T]*q);if(n.vertex(H,z,B/A*Math.max(.42,y[0]*4),C*.63,Math.max(.36,Math.min(1,.47+H.y*.47))*(1-.22*Math.min(1,H.y/8))),!T||B===A)continue;const X=w+(T-1)*(A+1)+B,ne=X+A+1;n.idx.push(X,X+1,ne,X+1,ne+1,ne)}}}const h=[];for(let M=0;M<12;M++){const y=[-.23,.12,.57,1.64,3.7,5.1,6.52,7.81,9.33,10.64,12.65,14.42][M];h.push(new aa(y*.028*Math.sin(o+y*.24),y,y*.026*Math.cos(o+y*.37)))}const d=.88+s%6*.038;if(l(h,[.72,.53,.417,.36,.316,.28,.245,.208,.164,.12,.07,.025].map(M=>M*d),a?16:r?5:9),a)for(let M=0;M<8;M++){const y=o+M*2.4;l([mn(y,.2,.52),mn(y,.45,.083),mn(y+.12,.84,-.025),mn(y+.24,1.31,-.09)],[.16,.16,.092,.01],6)}const u=[];for(let M=0;M<17;M++){const y=M/16,A=Cd(s,y),C=c*A.rise,w=o+2.39996*M+t()*.48+A.twist*2.8,S=h[4+Math.floor(y*6)].clone();S.y+=t()*.67;const T=A.reach*(3.9+1.17*Math.sin(y*3.14)-y*y*2.52)*(.83+.24*t()),P=S.clone().add(mn(w+.12*Math.sin(M*7),T*.35,(.98+.25*Math.sin(M*23))*C)),N=S.clone().add(mn(w+.14,T*.61,1.81*C+.42*t())),B=.157*(1-.61*y);if(a){const L=new Va([S,P,N]).getPoints(6);L[1].add(mn(w+.94,.091,-.067)),L[4].add(mn(w-.83,.11,.104)),l(L,[1,.94,.88,.74,.65,.55,.52].map(z=>z*B),8)}else l([S,P,N],[B,B*.74,B*.52],r?3:5);for(let L=-1;L<=1;L++){const z=w+A.twist+L*(.65+.34*t()),q=N.clone().add(mn(z,.13*T,.18+C*t())),H=q.clone().add(mn(z+.17,.18*T,.19+.55*t()-.42*A.droop));if(a){const X=new Va([N,q,H]).getPoints(4);X[1].add(mn(z+1.5,.073,-.04)),l(X,[B*.53,B*.42,B*.32,B*.21,.018],5)}else l([N,q,H],[B*.5,B*.32,.022],r?0:3);for(let X=-1;X<=1;X++){const ne=z+X*1.03,me=H.clone().add(mn(ne,.29+t()*.64,t()*1.48-.295-.58*A.droop));l([H,me],[.028,.008],a?4:0),u.push({at:me,angle:ne,base:H})}}}for(let M=0;M<23;M++){const y=M*2.4+o,A=h[10],C=A.clone().add(mn(y,(.35+t()*1.93)*Cd(s,.94).reach,.66+t()*1.82));l([A,C],[.059,.011],a?5:r?0:3),u.push({at:C,angle:y,base:A})}const f=ji(s*25973+9063),m=s===1||s===6||s===8,b=m?.29:s===2||s===5?.53:.18;for(const{at:M,angle:y,base:A}of u){const C=a?11:r?2:5;for(let w=0;w<11;w++){const S=y+2.4*w+f()*.72,T=w===0?1.13:(f()-.5)*1.66+.16-b*.42,P=(.74+.64*f())*(r?1.72:a?.89:1.15),N=(.67+.74*f())*P*(m?.34:.435),B=f()*2.8-1.4,L=f(),z=.74+f()*.84;if(w>=C)continue;const q=mn(S,Math.cos(T),Math.sin(T)),H=mn(S+Math.PI/2,1,0).applyAxisAngle(q,B).multiplyScalar(N),X=M.clone().lerp(A,w%3===0?.42:.035);if(!r&&w>0&&w%2){const he=X.clone().addScaledVector(q,.33*P).addScaledVector(H,-.22),_e=X.clone().addScaledVector(q,.61*P);_e.y+=.14,a&&l([X,he,_e],[.014,.009,.003],3),X.copy(_e)}const ne=m?L<.58?0:2:Math.floor(L*4),me=ne%2*.5,ke=ne<2?.5:0,Ve=i.xyz.length/3,Xe=Math.min(1,Math.hypot(M.x,M.z)/5.2),tt=(.29+.39*Math.min(1,M.y/14)+.36*Xe)*z,ee=new aa(M.x*.24,.89+(M.y-10)*.19,M.z*.24).normalize(),te=a?2:1;for(let he=0;he<=te;he++){const _e=he/te,pe=X.clone().addScaledVector(q,P*_e);pe.y+=P*(.18*_e-(b+.12)*_e*_e),he===1&&a&&pe.addScaledVector(H,.14*Math.sin(y*8));for(const rt of[-1,1]){const ie=pe.clone().addScaledVector(H,rt);ie.y+=rt*_e*_e*N*.27*Math.sin(y*4);const Y=ee.clone().addScaledVector(q,.54).addScaledVector(H,rt*.88);Y.y+=.42-.66*_e,i.vertex(ie,Y.normalize(),me+.008+(rt+1)*.242,ke+.008+_e*.484,tt*(.63+.68*_e))}const je=Ve+2*he;he&&i.idx.push(je-2,je-1,je,je-1,je+1,je)}}}const g=i.xyz;let p=0,x=0;for(let M=0;M<g.length;M+=3)p=Math.max(p,Math.hypot(g[M],g[M+2])),x=Math.max(x,g[M+1]);const v=n.geometry(),_=i.geometry();for(const M of[v,_])M.scale(1/p,1/x,1/p);return[v,_]}const y_=[[.82,.97,1.16],[.65,.88,1.47],[.97,1.11,1.09],[.76,1.04,1.24],[.68,.89,1.05],[1.08,1.06,1.08]];class M_{constructor(e,t,n,i){k(this,"group",new Lt);k(this,"season",-1);k(this,"buckets",[]);k(this,"last",new aa(999,0,0));this.world=e,t.colorSpace=n.colorSpace=zt,t.wrapS=t.wrapT=In,t.anisotropy=4,n.anisotropy=4;const a=new Qt({map:t,roughness:.98,vertexColors:!0,bumpMap:t,bumpScale:.13,color:14604237}),r=new zn({map:n,side:Gt,vertexColors:!0,alphaTest:.36});r.onBeforeCompile=o=>{o.uniforms.seconds=i,o.vertexShader=so+`varying vec3 crownTone;uniform float seconds;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 site=(instanceMatrix*vec4(position,1.)).xyz;
        float crown=smoothstep(.28,.95,position.y);
        float spray=sin(dot(site.xz,vec2(1.43,1.19))+sin(site.y*1.73));
        crownTone=skyShade(site,seconds)*mix(vec3(.67,.79,.85),vec3(1.18,1.09,.95),crown);
        crownTone*=vec3(1.)+spray*vec3(.15,.066,-.055);
        float breeze=.55+.45*sin(dot(site.xz,vec2(.114,.076))-seconds*.82);
        float wave=sin(dot(site.xz,vec2(.32,.18))-seconds*1.43);
        float gust=(wave+.32*cos(site.y*1.4+seconds*2.3))*(.53+1.68*breeze);
        transformed.x+=gust*.006*position.y+sin(site.z*4.+seconds*3.8)*.0018;
        transformed.z+=gust*.003*position.y;`),o.fragmentShader=`varying vec3 crownTone;
`+o.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal*=faceDirection;`).replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=vec3(1.21,1.21,1.22)*crownTone;
        diffuseColor.rgb*=.91+.14*clamp(dot(normalize(vViewPosition),normalize(vNormal))+.3,0.,1.);`).replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          vec3 light=directionalLights[0].direction;
          float edge=pow(max(dot(-normalize(vViewPosition),light),0.),3.);
          float back=max(dot(-normal,light),0.);
          vec3 scatter=diffuseColor.rgb*directionalLights[0].color*vec3(1.2,1.,.48);
          outgoingLight+=scatter*(.011+.065*edge)*(.48+back);
        #endif
        #include <opaque_fragment>`)};for(let o=0;o<12;o++)for(let c=0;c<3;c++){if(c===2&&o>=6){this.buckets.push({form:o,lod:c,batches:this.buckets[o%6*3+2].batches});continue}const l=__(o,c).map((h,d)=>{const u=new un(h,d?r:a,e.data.trees.length);return u.receiveShadow=!0,u.castShadow=c!==2,this.group.add(u),u});this.buckets.push({form:o,lod:c,batches:l})}}update(e,t=0){if(this.last.distanceToSquared(e)<36&&this.season===t)return!1;this.season=t,this.last.copy(e);const n=new St,i=new Oe,a=new Oe(.53,.62,.69),r=new Oe(1.19,1.2,.8),o=new Oe(1.1,.68,.81),c=[[3.6,.77,.24],[1.01,.96,.76],[4.32,.42,.22],[3.54,1.16,.21],[2.67,.45,.28],[3.5,1.26,.44]];for(const{batches:l}of this.buckets)for(const h of l)h.count=0;for(const[l,h,d,u,f,m,b]of this.world.data.trees){const g=Math.hypot(l-e.x,-h-e.z);if(g>225)continue;const p=b+3*Math.min(3,Math.floor((Math.sin(l*84.29+h*17.41)*43758.54%1+1)%1*4)),x=g<36?0:g<(t===2?125:88)?1:2,{batches:v}=this.buckets[p*3+x];n.position.set(l,d-.025,-h),n.rotation.y=m;const _=1+.115*Math.sin(l*7+h*3);n.scale.set(u*_,f,u*(2-_)),n.updateMatrix();const M=Math.sin(h*2.18+l*4.23),y=p===1||p===6||p===8;i.fromArray(t===1&&!y?c[p%6]:y_[p%6]),i.multiplyScalar(.95+.19*Math.cos(h*.44+l)),t!==1&&i.multiply(new Oe(1+.154*M,1+.053*M,1-.086*M)),t===2&&i.multiply(a),t===3&&i.multiply(r),t===1&&M<-.65&&i.multiply(o);for(const[A,C]of v.entries())A&&t===2&&!y||(A&&C.setColorAt(C.count,i),C.setMatrixAt(C.count++,n.matrix))}for(const{form:l,lod:h,batches:d}of this.buckets)if(!(h===2&&l>=6))for(const u of d)u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.visible&&u.computeBoundingSphere();return!0}}class tf extends Za{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new E_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new F_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new H_(t)})}load(e,t,n,i){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Es.extractUrlBase(e);r=Es.resolveURL(l,this.path)}else r=Es.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Uu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===nf){try{r[gt.KHR_BINARY_GLTF]=new V_(e)}catch(d){i&&i(d);return}a=JSON.parse(r[gt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ty(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const d=a.extensionsUsed[h],u=a.extensionsRequired||[];switch(d){case gt.KHR_MATERIALS_UNLIT:r[d]=new A_;break;case gt.KHR_DRACO_MESH_COMPRESSION:r[d]=new G_(a,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:r[d]=new j_;break;case gt.KHR_MESH_QUANTIZATION:r[d]=new W_;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}}function S_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class w_{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],yn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rm(h),l.distance=d;break;case"spot":l=new am(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class A_{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(e,t,n){const i=[];e.color=new Oe(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],yn),e.opacity=r[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,zt))}return Promise.all(i)}}class T_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class E_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(o,o)}return Promise.all(a)}}class C_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class R_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class I_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,zt)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class P_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class U_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(o[0],o[1],o[2],yn),Promise.all(a)}}class L_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class D_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(o[0],o[1],o[2],yn),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,zt)),Promise.all(a)}}class N_{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class k_{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class F_{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class O_{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}}class B_{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}}class z_{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class H_{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of d){const b=new $e,g=new D,p=new Nt,x=new D(1,1,1),v=new un(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(g,p,x));for(const _ in c)if(_==="_COLOR_0"){const M=c[_];v.instanceColor=new Ds(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);St.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const nf="glTF",gs=12,Id={JSON:1313821514,BIN:5130562};class V_{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,gs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-gs,a=new DataView(e,gs);let r=0;for(;r<i;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===Id.JSON){const l=new Uint8Array(e,gs+r,o);this.content=n.decode(l)}else if(c===Id.BIN){const l=gs+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class G_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const h in r){const d=cl[h]||h.toLowerCase();o[d]=r[h]}for(const h in e.attributes){const d=cl[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],f=Ua[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}d(f)},o,l,yn,u)})})}}class j_{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class W_{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class af extends Gs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,m=e*l,b=m-l,g=-2*f+3*u,p=f-u,x=1-g,v=p-u+d;for(let _=0;_!==o;_++){const M=r[b+_+o],y=r[b+_+c]*h,A=r[m+_+o],C=r[m+_]*h;a[_]=x*M+v*y+g*A+p*C}return a}}const X_=new Nt;class q_ extends af{interpolate_(e,t,n,i){const a=super.interpolate_(e,t,n,i);return X_.fromArray(a).normalize().toArray(a),a}}const On={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pd={9728:cn,9729:vn,9984:Qd,9985:Ir,9986:_s,9987:li},Ud={33071:ci,33648:Or,10497:In},$o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y_={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Is},ec={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),s.DefaultMaterial}function ta(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J_(s,e,t){let n=!1,i=!1,a=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(s);const r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;r.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(u)}if(a){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),a&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function Z_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q_(s){let e;const t=s.extensions&&s.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tc(t.attributes):e=s.indices+":"+tc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tc(s.targets[n]);return e}function tc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ll(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ey=new $e;class ty{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&r<98?this.textureLoader=new to(this.options.manager):this.textureLoader=new lm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ta(a,o,i),ri(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,h]of r.children.entries())a(h,o.children[l])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,r){n.load(Es.resolveURL(t.uri,i.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=$o[i.type],o=Ua[i.componentType],c=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new Jt(l,r,c))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=$o[i.type],l=Ua[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let b,g;if(f&&f!==d){const p=Math.floor(u/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(x);v||(b=new l(o,p*f,i.count*f/h),v=new n0(b,f/h),t.cache.add(x,v)),g=new El(v,c,u%f/h,m)}else o===null?b=new l(i.count*c):b=new l(o,u,i.count*c),g=new Jt(b,c,m);if(i.sparse!==void 0){const p=$o.SCALAR,x=Ua[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new x(r[1],v,i.sparse.count*p),y=new l(r[2],_,i.sparse.count*c);o!==null&&(g=new Jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=M.length;A<C;A++){const w=M[A];if(g.setX(w,y[A*c]),c>=2&&g.setY(w,y[A*c+1]),c>=3&&g.setZ(w,y[A*c+2]),c>=4&&g.setW(w,y[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const i=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return h.magFilter=Pd[u.magFilter]||vn,h.minFilter=Pd[u.minFilter]||li,h.wrapS=Ud[u.wrapS]||In,h.wrapT=Ud[u.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==vn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=i.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(b){const g=new jt(b);g.needsUpdate=!0,u(g)}),t.load(Es.resolveURL(d,a.path),m,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),ri(d,r),d.userData.mimeType=r.mimeType||$_(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[gt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new xu,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Pl,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||a||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,a=n.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){const d=i[gt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),l.push(d.extendParams(o,a,t))}else{const d=a.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],yn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,zt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Gt);const h=a.alphaMode||ec.OPAQUE;if(h===ec.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ec.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Bn&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ve(1,1),a.normalTexture.scale!==void 0)){const d=a.normalTexture.scale;o.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&r!==Bn&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Bn){const d=a.emissiveFactor;o.emissive=new Oe().setRGB(d[0],d[1],d[2],yn)}return a.emissiveTexture!==void 0&&r!==Bn&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,zt)),Promise.all(l).then(function(){const d=new r(o);return a.name&&(d.name=a.name),ri(d,a),t.associations.set(d,{materials:e}),a.extensions&&ta(i,d,a),d})}createUniqueName(e){const t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ld(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=Q_(l),d=i[h];if(d)r.push(d.promise);else{let u;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Ld(new Tt,l,t),i[h]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const h=r[c].material===void 0?K_(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const b=h[f],g=r[f];let p;const x=l[f];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0)p=a.isSkinnedMesh===!0?new Cl(b,x):new Ye(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===On.TRIANGLE_STRIP?p.geometry=vd(p.geometry,su):g.mode===On.TRIANGLE_FAN&&(p.geometry=vd(p.geometry,Kc));else if(g.mode===On.LINES)p=new Ll(b,x);else if(g.mode===On.LINE_STRIP)p=new Ul(b,x);else if(g.mode===On.LINE_LOOP)p=new l0(b,x);else if(g.mode===On.POINTS)p=new h0(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Z_(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),ri(p,a),g.extensions&&ta(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return a.extensions&&ta(i,d[0],a),d[0];const u=new Lt;a.extensions&&ta(i,u,a),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(za.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new js(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const a=i.pop(),r=i,o=[],c=[];for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d){o.push(d);const u=new $e;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rl(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],b=f.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],b=d[3],g=d[4],p=[];for(let v=0,_=u.length;v<_;v++){const M=u[v],y=f[v],A=m[v],C=b[v],w=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const S=n._createAnimationTracks(M,y,A,C,w);if(S)for(let T=0;T<S.length;T++)p.push(S[T])}const x=new tl(a,void 0,p);return ri(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ey)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?i.createUniqueName(a.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(l){return i._getNodeRef(i.cameraCache,a.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(a.isBone===!0?h=new bu:l.length>1?h=new Lt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(a.name&&(h.userData.name=a.name,h.name=r),ri(h,a),a.extensions&&ta(n,h,a),a.matrix!==void 0){const d=new $e;d.fromArray(a.matrix),h.applyMatrix4(d)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,a=new Lt;n.name&&(a.name=i.createUniqueName(n.name)),ri(a,n),n.extensions&&ta(t,a,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(i.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)a.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Vn||u instanceof jt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(a),a})}_createAnimationTracks(e,t,n,i,a){const r=[],o=e.name?e.name:e.uuid,c=[];zi[a.path]===zi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(zi[a.path]){case zi.weights:l=ja;break;case zi.rotation:l=Wa;break;case zi.translation:case zi.scale:l=Xa;break;default:switch(n.itemSize){case 1:l=ja;break;case 2:case 3:default:l=Xa;break}break}const h=i.interpolation!==void 0?Y_[i.interpolation]:Ps,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+zi[a.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ll(t.constructor),i=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Wa?q_:af;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ny(s,e,t){const n=e.attributes,i=new Dn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const h=ll(Ua[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,c=new D;for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const b=ll(Ua[u.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const r=new Gn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Ld(s,e,t){const n=e.attributes,i=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){s.setAttribute(o,c)})}for(const r in n){const o=cl[r]||r.toLowerCase();o in s.attributes||i.push(a(n[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return vt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),ri(s,e),ny(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?J_(s,e.targets,t):s})}var iy=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),a,r=WebAssembly.instantiate(i,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var M=0,v=0;v<p.length;++v)x[M++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,M)}function c(p,x,v,_,M,y,A){var C=p.exports.sbrk,w=_+3&-4,S=C(w*M),T=C(y.length),P=new Uint8Array(p.exports.memory.buffer);P.set(y,T);var N=x(S,_,M,T,y.length);if(N==0&&A&&A(S,w,M),v.set(P.subarray(S,S+_*M)),C(S-C(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),M=d.length;M<p;++M)d[M]=f(_);for(var M=p;M<d.length;++M)d[M].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function b(p,x,v,_,M){for(var y=d[0],A=1;A<d.length;++A)d[A].pending<y.pending&&(y=d[A]);return new Promise(function(C,w){var S=new Uint8Array(v),T=++u;y.pending+=p,y.requests[T]={resolve:C,reject:w},y.object.postMessage({id:T,count:p,size:x,source:S,mode:_,filter:M},[S.buffer])})}function g(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,v,_,M){c(a,a.exports.meshopt_decodeVertexBuffer,p,x,v,_,a.exports[l[M]])},decodeIndexBuffer:function(p,x,v,_){c(a,a.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(a,a.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,M,y){c(a,a.exports[h[M]],p,x,v,_,a.exports[l[y]])},decodeGltfBufferAsync:function(p,x,v,_,M){return d.length>0?b(p,x,v,h[_],l[M]):r.then(function(){var y=new Uint8Array(p*x);return c(a,a.exports[h[_]],y,p,x,v,a.exports[l[M]]),y})}}})();const Ta=[{zenith:2122924,low:10080248,mist:14937067,sky:14740479,soil:13155497,ambient:1.46,sun:16772046,power:3.66,dir:[53,54,21]},{zenith:4607887,low:16096389,mist:16767404,sky:16371691,soil:11575488,ambient:1.12,sun:16756324,power:3.18,dir:[61,18,-40]},{zenith:463663,low:2508665,mist:5793936,sky:9086430,soil:7563665,ambient:.77,sun:12248063,power:.39,dir:[30,65,-28]}],ay={vertexShader:`
  varying vec3 ray;
  void main(){
    ray=position;
    vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_Position=c.xyww;
  }`,fragmentShader:`
  varying vec3 ray;
  uniform vec3 topColor,lowColor,horizon,sunVector;
  uniform float night,cloud,seconds;
  float hash(vec2 p){vec3 r=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);}
  float noise(vec2 p){
    vec2 q=floor(p), t=fract(p);t=t*t*(3.-2.*t);
    return mix(mix(hash(q),hash(q+vec2(1.,0.)),t.x),mix(hash(q+vec2(0.,1.)),hash(q+1.),t.x),t.y);
  }
  void main(){
    vec3 d=normalize(ray);
    float h=max(0.,d.y);
    vec3 sky=mix(horizon,lowColor,smoothstep(-.02,.23,h));
    sky=mix(sky,topColor,smoothstep(.06,.85,h));
    vec2 uv=vec2(1.7,3.2)*d.xz/(h+.035)+vec2(37.3,76.)+vec2(seconds*.022,seconds*.007);
    float clouds=0., a=.54;
    for(int i=0;i<6;i++){clouds+=a*noise(uv);uv=mat2(1.65,1.24,-1.24,1.65)*uv+2.2; a*=.51;}
    sky=mix(sky,mix(horizon,vec3(1.),.74),smoothstep(.54,.8,clouds)*smoothstep(.03,.14,h)*.85*(1.-night*.9));
    float k=clamp(dot(sunVector,d),0.,1.);
    sky+=vec3(1.,.82,.56)*(.34*pow(k,9.)+.85*pow(k,300.)+2.*smoothstep(.99983,.9999,k))*(1.-night);
    sky+=night*step(.998,hash(floor(d.xz/(d.y+.1)*165.)))*smoothstep(.08,.48,h)*.45;
    vec3 overcast=mix(horizon,topColor,smoothstep(0.,.7,h))*(.86+.36*clouds);
    sky=mix(sky,overcast,cloud);
    gl_FragColor=vec4(sky,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`};class sy{constructor(e,t){k(this,"scene",new Tl);k(this,"camera",new xn(58,1,.092,550));k(this,"renderer");k(this,"atlas");k(this,"config");k(this,"levels",new Yv(()=>{this.redraw=!0,this.renderer.shadowMap.needsUpdate=!0}));k(this,"lead",[0,0]);k(this,"groundWork",new Map);k(this,"missingTiles",new Ad(()=>this.loadTiles(this.center,this.ahead())));k(this,"models",new Map);k(this,"loading",new Map);k(this,"desired",new Set);k(this,"center",[1/0,1/0]);k(this,"aerial",!0);k(this,"proxies",new Map);k(this,"street");k(this,"decor");k(this,"grounds",new Map);k(this,"redraw",!0);k(this,"sun",new qr);k(this,"fill",new Lu);k(this,"loader",new tf().setMeshoptDecoder(iy));k(this,"lamps",[]);k(this,"windows");k(this,"skylight");k(this,"contactLight");k(this,"farSun");k(this,"sunMode",-1);k(this,"season",{value:0});k(this,"farAnchor",new D(1/0,1/0,1/0));k(this,"shadowAnchor",new D(0,0,0));k(this,"time",{value:0});k(this,"traces",new dv);k(this,"grove");k(this,"meadow");k(this,"imprint");k(this,"beds");k(this,"night",{value:0});k(this,"rain");k(this,"wet",{value:0});k(this,"cloud",{value:0});k(this,"mist",.0036);k(this,"weather",0);k(this,"hour",13.5);k(this,"shadowTime",-1);k(this,"sky",new Ye(new ei(430,36,16),new rn({...ay,side:_n,depthWrite:!1,uniforms:{topColor:{value:new Oe},lowColor:{value:new Oe},horizon:{value:new Oe},sunVector:{value:new D},night:this.night,cloud:this.cloud,seconds:this.time}})));k(this,"mode",0);k(this,"idleRatio",1);k(this,"moving",!1);k(this,"scale",1);k(this,"samples",0);k(this,"frameTime",0);k(this,"fastWindows",0);k(this,"textures",new to);k(this,"maps",[]);k(this,"scans",this.texture("minerals-099.webp"));k(this,"blades",this.texture("surface-kernels.jpg"));k(this,"contact",this.texture("surface-contact.png"));k(this,"lightPools",this.texture("surface-lamps.jpg"));k(this,"warm",!1);k(this,"linearTarget",new Un(1,1));k(this,"failed",new Ad(()=>this.pump()));this.campus=e,this.atlas=new f_(e,this.camera),this.imprint=x_(e),this.renderer=new hv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.config=Cf(this.renderer);const n=this.config.level==="low";if(this.renderer.toneMapping=vs,this.meadow=new pv(e,this.season,this.time,this.traces,this.lightPools,this.night,n),this.renderer.toneMappingExposure=1.06,this.rain=new gv(this.scene,this.time,n),this.scans.anisotropy=4,this.windows=new jv(e,this.night,n),!n){l_(),this.skylight=new h_(this.renderer),this.contactLight=new d_(this.scene,this.camera),this.farSun=new qr(16777215,0),this.farSun.castShadow=!0;const a=this.farSun.shadow;a.autoUpdate=!1,a.mapSize.setScalar(2048),Object.assign(a.camera,{left:-136,right:136,bottom:-136,top:136,near:.2,far:430}),a.camera.updateProjectionMatrix(),a.bias=-22e-5,a.normalBias=.088}this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kd,this.renderer.shadowMap.autoUpdate=!1,this.scene.add(this.sky,this.sun,this.sun.target,this.fill),this.farSun&&this.scene.add(this.farSun,this.farSun.target),this.sky.renderOrder=500,this.sun.castShadow=!0;const i=this.sun.shadow;i.mapSize.setScalar(this.config.shadow),Object.assign(i.camera,{left:-46,right:46,bottom:-46,top:46,near:.1,far:246}),i.camera.updateProjectionMatrix(),i.bias=-105e-6,i.normalBias=.033,this.blades.wrapS=this.blades.wrapT=In,this.blades.anisotropy=4,this.resize(),this.lighting(0)}setMotion(e,t){if(!(e===this.moving&&!e)){if(e&&this.moving&&(this.frameTime+=Math.min(.052,t),++this.samples===36)){const n=this.frameTime/this.samples;this.samples=this.frameTime=0,this.fastWindows=n<.0175?this.fastWindows+1:0;let i=this.scale;n>.0215?i=Math.max(.72,i*(n>.032?.84:.91)):this.fastWindows>=4&&(i=Math.min(1,i+.065),this.fastWindows=0),this.scale!==i&&(this.scale=i,this.renderer.setPixelRatio(Math.min(1.35,this.idleRatio)*i))}if(e!==this.moving){this.frameTime=this.samples=this.fastWindows=0,this.moving=e;const n=e?Math.min(1.35,this.idleRatio)*this.scale:this.idleRatio;this.renderer.getPixelRatio()!==n&&this.renderer.setPixelRatio(n)}}}texture(e){const t=new jt;return this.maps.push(this.textures.loadAsync(hi(e)).then(n=>(t.image=n.image,t.needsUpdate=!0,t))),t}resize(){const e=innerWidth/innerHeight;this.camera.aspect=e,this.camera.fov=e<1?Math.min(90,59/Math.sqrt(e)):e>2?49:56,this.camera.updateProjectionMatrix(),this.idleRatio=Math.min(devicePixelRatio,this.config.density,Math.sqrt(this.config.pixels/(innerWidth*innerHeight))),this.moving=!1,this.renderer.setPixelRatio(this.idleRatio),this.renderer.setSize(innerWidth,innerHeight,!1)}seasonMode(e){var t;this.season.value=e,this.atlas.season(e),(t=this.beds)==null||t.seasonMode(e),this.updateSun(!0),this.redraw=!0}lighting(e){this.climate(kr[e],this.weather,!0)}climate(e,t,n=!1){var m;const{dusk:i,night:a,ray:r,mode:o}=Hu(e),c=this.sky.material.uniforms,l=[0,.68,.91,.82][t],h=this.weather!==t||this.mode!==o;this.hour=e,this.weather=t,this.mode=o,this.cloud.value=l,this.wet.value=t===2?1:0,this.night.value=a+(1-a)*(.055*i+(t===2?.11:0)),this.rain.set(t,this.night.value);const d=new Oe,u=(b,g,p)=>{b.set(Ta[0][g]).lerp(d.set(Ta[1][g]),i),p&&b.lerp(d.set(p),l),b.lerp(d.set(Ta[2][g]),a)},f=b=>za.lerp(za.lerp(Ta[0][b],Ta[1][b],i),Ta[2][b],a);u(c.topColor.value,"zenith",t===3?12503763:6847374),u(c.lowColor.value,"low",12109523),u(c.horizon.value,"mist",t===2?11649741:14279141),c.sunVector.value.copy(r),this.scene.fog||(this.scene.fog=new Zr(16777215)),this.scene.fog.color.copy(c.horizon.value),this.mist=[.0043,.0055,.0098,.022][t]+.0044*a,u(this.fill.color,"sky",14740218),u(this.fill.groundColor,"soil",11842748),this.fill.intensity=f("ambient")*(this.skylight?.9:1)*(1+l*.54),u(this.sun.color,"sun",15068927),this.sun.intensity=f("power")*(1-l*.88),(this.sunMode!==o||h)&&((m=this.skylight)==null||m.set(this.scene,o,this.sky.material,t===2||t===3),this.sunMode=o),this.scene.environmentIntensity=(.34-.07*i-.1*a)*(1-.21*l),this.atlas.climate(r,this.sun.color,this.sun.intensity,this.fill.color,this.fill.intensity,c.horizon.value,l);for(const b of this.lamps)b.emissive.set(16764546).multiplyScalar(this.night.value*2.4);(h||n||Math.abs(e-this.shadowTime)>.065)&&(this.shadowTime=e,this.updateSun(!0)),this.redraw=!0}updateSun(e=!1){const t=this.sky.material.uniforms.sunVector.value;this.sun.target.position.copy(this.shadowAnchor),this.sun.position.copy(this.shadowAnchor).addScaledVector(t,114),this.farSun&&(e||this.farAnchor.distanceToSquared(this.shadowAnchor)>1444)&&(this.farAnchor.copy(this.shadowAnchor),this.farSun.target.position.copy(this.farAnchor),this.farSun.position.copy(this.farAnchor).addScaledVector(t,199),this.farSun.shadow.needsUpdate=!0),this.renderer.shadowMap.needsUpdate=!0}overhead(e,t,n,i){this.aerial=!0,this.renderer.toneMapping=Ci,this.atlas.draw(this.renderer,e,t,n,i)}draw(e,t,n,i,a=0){var o,c,l;this.aerial&&(this.aerial=!1,this.renderer.toneMapping=vs,this.camera.near=.065,this.camera.far=630,this.camera.updateProjectionMatrix(),this.updateSun()),this.stream(e),(o=this.decor)==null||o.update(e,this.season.value),(c=this.street)==null||c.call(this,e,this.season.value),(l=this.beds)==null||l.update(e[0],e[1]),this.redraw=!1,this.camera.position.set(e[0],t,-e[1]),this.camera.rotation.set(i,-n,a,"YXZ"),this.sky.position.copy(this.camera.position);const r=t-this.campus.ground(e);this.scene.fog.density=this.mist*Math.min(1,30/Math.max(1,r)),this.meadow.group.visible=r<15,this.camera.position.distanceToSquared(this.shadowAnchor)>169&&(this.shadowAnchor.copy(this.camera.position),this.updateSun()),this.meadow.group.visible&&this.meadow.update(e[0],-e[1])&&(this.redraw=!0),this.grove.update(this.camera.position,this.season.value)&&(this.renderer.shadowMap.needsUpdate=!0),this.traces.paint(this.scene,this.renderer,this.camera,this.sky.material.uniforms.sunVector.value),r<9&&this.windows.update(this.renderer,this.scene,this.sky,e,this.mode+":"+this.season.value+":"+this.weather+":"+Math.round(this.hour*3),!this.loading.size)&&(this.redraw=!0),this.contactLight?this.contactLight.draw(this.renderer):this.renderer.render(this.scene,this.camera)}pavement(e){e.roughness=1,e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.traces.uniforms,this.windows.reflection,{imprint:{value:this.imprint},scans:{value:this.scans},wet:this.wet,seconds:this.time,season:this.season,grass:{value:this.blades},contact:{value:this.contact},lamps:{value:this.lightPools},night:this.night}),t.vertexShader=`varying vec2 groundXY;varying vec3 groundPos;
`+t.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        groundPos=position;groundXY=position.xz*vec2(1.,-1.);`),t.fragmentShader=so+Qu+$u+bv+ef+zu+`
        varying vec2 groundXY;varying vec3 groundPos;
        uniform sampler2D grass,contact,lamps,imprint;
        uniform float night,season;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 tileUV=(groundXY+vec2(720.,1450.))/vec2(1536.,2304.);
        vec3 touch=texture2D(contact,tileUV).rgb;
        vec2 bedUV=(groundXY+vec2(72.,100.))/vec2(256.,512.);
        vec3 shelter=texture2D(imprint,bedUV).rgb*(1.-smoothstep(.475,.5,max(abs(bedUV.x-.5),abs(bedUV.y-.5))));
        float lamp=texture2D(lamps,tileUV).r;
        vec3 c=diffuseColor.rgb;
        float grain=texture2D(grass,groundXY/2.56).r-.5;
        float roadRelief=(field(groundXY*38.)-.5)*.0027;
        bool turf=c.g>c.r*1.06 && c.g>c.b*1.2;
        bool pavement=c.r>.327&&c.b<c.r;
        vec2 scanUV=groundXY/(turf?3.7:pavement?3.2:4.8);
        vec4 capture=scanned(scanUV,turf?vec2(1.,0.):vec2(pavement?1.:0.,1.));
        float range=distance(groundPos,cameraPosition);
        float closeUp=1.-smoothstep(12.,41.,range);
        if(turf){
          float broad=texture2D(grass,groundXY/47.).r-.5;
          float patchiness=texture2D(grass,groundXY/6.7).r-.5;
          vec3 lawn=season==1.?vec3(.222,.223,.063):season==2.?vec3(.259,.222,.131):season==3.?vec3(.126,.256,.062):vec3(.109,.203,.063);
          float stripe=sin(dot(groundXY,vec2(.73,1.46))+.22*patchiness);
          c=mix(c,lawn,.94)*(1.+grain*1.14+.67*broad+.51*patchiness+.049*stripe);
          c*=mix(vec3(1.),vec3(.78,.87,1.04),shelter.b);
          c*=mix(.55,1.,smoothstep(6.,21.,range));
          vec2 px=floor(groundXY*13.);
          vec3 seed=fract(vec3(px.xyx)*vec3(.1031,.103,.0973));
          seed+=dot(seed,seed.yzx+33.33);
          float detail=fract((seed.x+seed.y)*seed.z)-.5;
          c*=1.+detail*.23*smoothstep(10.,20.,range)*(1.-smoothstep(23.,43.,range));
          c*=mix(vec3(1.),vec3(1.08,.98,.9),touch.g);
          float root=smoothstep(.21,.78,shelter.g+grain*.27+.19*(capture.r-.5));
          c=mix(c,vec3(.129,.073,.036)*(.46+capture.r+grain*.9),root);
        }else{
          float age=field(groundXY*.665),grain2=field(groundXY*4.8);
          c*=vec3(.77,.82,.89)*(.737+.24*age+.20*grain2+grain*.45);
          float near=1.-smoothstep(9.,31.,length(groundPos-cameraPosition));
          float aggregate=field(groundXY*46.);
          c*=1.+near*.31*(aggregate-.5);
          if(pavement&&c.r<c.g*1.29){
            vec2 slab=groundXY*.547+vec2(.41,.64);
            vec2 joint=abs(fract(slab+.5)-.5),aa=fwidth(slab)+.0018;
            float seam=1.-min(smoothstep(0.,aa.x+.0018,joint.x),smoothstep(0.,aa.y+.0018,joint.y));
            float wear=1.-smoothstep(.004,.056,min(joint.x,joint.y));
            float tone=pigment(floor(slab));
            c*=1.+near*(.111*(tone-.5)-.29*seam-.135*wear*(.38+grain2));
            roadRelief-=near*(seam*.005+wear*.0016);
          }else if(c.r<.315&&c.r<c.g*1.18){
            vec2 lane=groundXY*.26;
            float ribbon=abs(field(lane+field(lane*7.)*.113)-.45);
            c*=1.-.31*near*(1.-smoothstep(.001,.006,ribbon))*(1.-smoothstep(.4,.81,age));
          }
          if(c.r>c.g*1.28 && c.r>.14){
            vec2 brick=groundXY*vec2(4.6,9.2);
            brick.x+=step(1.,mod(floor(brick.y),2.))*.5;
            vec2 st=abs(fract(brick)-.5);
            float aa=min(1.,1.2*length(fwidth(brick)));
            float grout=smoothstep(.439,.493,max(st.y,st.x-.024));
            float tile=fract(sin(dot(floor(brick),vec2(13.,53.)))*822.1);
            c*=mix(.85+tile*.21+grout*.30,1.,aa);
          }
        }
        c*=1.+(capture.r-.5)*closeUp*(turf?.77:pavement?.87:1.09);
        c*=1.-.59*shelter.r;
        c*=mix(skyShade(groundPos,seconds),vec3(1.),night);
        if(turf){
          float straw=smoothstep(.52,.95,field(groundXY*.26+.21*capture.r)+.13*grain);
          c*=mix(vec3(1.),vec3(1.34,1.05,.84),straw);
        }
        float pool=0.,ring=0.;
        if(wet>0.){
          float hollows=field(groundXY*.82)+.29*field(groundXY*2.5)+.115*capture.r;
          pool=turf?0.:smoothstep(.72,.87,hollows)*closeUp;
          c*=turf?.77:.63-.21*pool;
          if(pool>.01&&range<14.)ring=ripple(groundXY*2.1);
        }
        diffuseColor.rgb=c*visitorShade(groundPos)*(1.-.42*min(1.,touch.r*1.55+touch.b*.5));`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=relief(normal,-vViewPosition,roadRelief*(1.-pool));
        normal=detailN(normal,-vViewPosition,scanUV,(capture.gb-.5)*closeUp*(turf?.58:1.06)*(1.-pool));`).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float portico=night>.001?entryLight(groundPos):0.;
        vec3 warm=vec3(1.,.66,.32)*night;
        totalEmissiveRadiance+=warm*lamp*lamp*(turf?diffuseColor.rgb*1.7:mix(vec3(.27),diffuseColor.rgb,.57));
        totalEmissiveRadiance+=warm*portico*diffuseColor.rgb*.94;`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(clamp(.84+.42*(capture.a-.68),.49,1.),turf?.82:.44-.34*pool,wet);`).replace("#include <opaque_fragment>",`
        if(wet>0.&&!turf&&closeUp>.01){
          vec3 eye=normalize(cameraPosition-groundPos);
          vec3 ray=reflect(-eye,normalize(vec3(.018*(capture.g-.5)+ring*.033,1.,.012*(capture.b-.5))));
          vec3 offset=groundPos-localEye;
          vec3 reflected=textureCube(localSky,normalize(ray+offset/65.),1.13+.96*(1.-pool)).rgb;
          float f=.08+.61*pow(1.-clamp(eye.y,0.,1.),4.);
          outgoingLight=mix(outgoingLight,reflected,(.18+.82*pool)*f*localValid*closeUp);
          outgoingLight+=vec3(.095,.119,.14)*ring*pool*(1.-.74*night);
        }
        #include <opaque_fragment>`)}}async model(e,t,n=[0,0],i=0,a=0){const{scene:r}=await this.loader.loadAsync(hi(e));return e==="mcst-north.glb"&&zv(r),Ov(r,e),Xv(r,e),e_(r,e),r.position.set(n[0],i,-n[1]),r.rotation.y=a,r.traverse(o=>{if(!(o instanceof Ye))return;if(e.startsWith("surfaces-")&&this.campus.paving.index(o.geometry),o instanceof un&&e.startsWith("street-")){const l=new $e;for(let h=0;h<o.count;h++)o.getMatrixAt(h,l),e==="street-lamps.glb"?this.campus.addLamp([l.elements[12],-l.elements[14]]):this.campus.furniture(o.name,l.elements)}const c=o.material;if((t==="front"||t==="body")&&(/hardware|letters|capital relief|stair nosing|mullion|lamp metal/i.test(c.name)&&(o.userData.nearDetail=!0),/brick|bond|masonry|civic|civil/i.test(c.name))){const l=Math.sin(Math.round(n[0])*.717+Math.round(n[1])*.277);c.color.multiply(new Oe(1+.074*l,.99+.11*l,.98+.145*l))}o.receiveShadow=!0,o.castShadow=t!=="land",c.map&&(c.map.anisotropy=6),c.emissive.set(0),t==="land"?this.pavement(c):/lamp globe|^globe$/i.test(c.name)?(this.lamps.push(c),c.emissive.set(16764546).multiplyScalar(this.night.value*2.4)):/glass|glazi|low-roughness gl/i.test(c.name)?this.windows.apply(c,i,o.geometry):(t==="front"||t==="body")&&u_(c,i,this.scans,this.wet,this.night,this.time)}),r}release(e){const t=new Set,n=new Set;this.levels.release(e),e.removeFromParent(),e.traverse(i=>{i instanceof Ye&&(i.geometry.dispose(),i instanceof un&&i.dispose(),t.add(i.material))}),this.lamps=this.lamps.filter(i=>!t.has(i));for(const i of t){for(const a of Object.values(i))a instanceof jt&&n.add(a);i.dispose()}for(const i of n)i.dispose()}async prepareBlock(e){const t=this.renderer;if(!this.warm||!t.extensions.has("KHR_parallel_shader_compile"))return;const n=t.getRenderTarget(),i=t.toneMapping;try{return t.toneMapping=vs,this.contactLight||t.compile(e,this.camera,this.scene),t.setRenderTarget(this.linearTarget),t.compileAsync(e,this.camera,this.scene)}finally{t.setRenderTarget(n),t.toneMapping=i}}request(e){if(this.models.has(e)||this.loading.has(e))return;const t=[];if(e.body&&t.push(this.model(e.body,"body",e.origin,e.base)),e.front){const n=e.front;t.push(this.model(n.url,"front",n.origin,n.base,-Math.atan2(n.along[0],n.along[1])))}this.loading.set(e,Promise.allSettled(t).then(async n=>{const i=new Lt;for(const a of n)a.status==="fulfilled"&&i.add(a.value);if(n.some(a=>a.status==="rejected")||Ue(e.origin,this.center)>e.radius+this.config.street+68){this.release(i),n.some(a=>a.status==="rejected")&&(this.desired.has(e)&&this.failed.fail(e),console.warn("Using low detail",e.name));return}if(this.warm){try{await this.prepareBlock(i)}catch(a){console.warn("Deferred material preparation",a)}if(Ue(e.origin,this.center)>e.radius+this.config.street+68){this.release(i);return}}this.failed.clear(e),this.proxies.get(e).visible=!1,this.models.set(e,i),this.levels.add(i,this.proxies.get(e)),this.levels.update(i,Ue(e.origin,this.center)-e.radius,this.config.near),this.scene.add(i),Ue(e.origin,this.center)<e.radius+108&&this.updateSun(!0),this.redraw=!0}).finally(()=>{this.loading.delete(e),this.pump()}))}get degraded(){return this.failed.size+this.missingTiles.size}get needsRetry(){return this.failed.exhausted||this.missingTiles.exhausted}retry(){this.failed.retry(),this.missingTiles.retry()}ahead(){return[this.center[0]+this.lead[0],this.center[1]+this.lead[1]]}pump(){for(const e of this.desired){if(this.loading.size>=this.config.parallel)return;this.failed.blocked(e)||this.request(e)}}predict(e,t){const n=Math.min(48,Math.max(0,t*4.2));this.lead=[Math.sin(e)*n,Math.cos(e)*n]}groundDistance(e,t){const[n,i,a,r]=Aa[e];return Math.hypot(Math.max(n-t[0],t[0]-a,0),Math.max(i-t[1],t[1]-r,0))}async attach(e){const t=await this.model(e,/terrain|surfaces/.test(e)?"land":"prop");this.grounds.set(e,t),Aa[e]&&(t.visible=this.groundDistance(e,this.center)<435),this.scene.add(t),this.redraw=!0,this.renderer.shadowMap.needsUpdate=!0}loadTiles(e,t){for(const n of Object.keys(Aa)){const i=this.groundDistance(n,e),a=this.grounds.get(n);if(a){a.visible=i<435,i>550&&n.startsWith("facilities-")&&(this.release(a),this.grounds.delete(n));continue}if(Math.min(i,this.groundDistance(n,t))>380){this.missingTiles.clear(n);continue}this.groundWork.has(n)||this.missingTiles.blocked(n)||this.groundWork.set(n,this.attach(n).then(()=>this.missingTiles.clear(n)).catch(()=>{Math.min(this.groundDistance(n,this.center),this.groundDistance(n,this.ahead()))<=380&&this.missingTiles.fail(n),console.warn("Tile unavailable",n)}).finally(()=>this.groundWork.delete(n)))}}stream(e){if(Ue(this.center,e)<7)return;this.center=[...e];const t=this.ahead(),n=r=>Ue(r.origin,e)-r.radius,i=r=>Math.min(n(r),Ue(r.origin,t)-r.radius+6);for(const[r,o]of this.models)n(r)>this.config.street+68?(this.release(o),this.models.delete(r)):this.levels.update(o,n(r),this.config.near);for(const[r,o]of this.proxies)o.visible=!this.models.has(r)&&n(r)<470;this.loadTiles(e,t);const a=new Set(this.campus.houses.filter(r=>i(r)<this.config.street).sort((r,o)=>i(r)-i(o)));for(const r of this.desired)a.has(r)||this.failed.clear(r);this.desired=a,this.pump()}async prepareStreet(e,t){var u,f,m;const n=this.renderer,i=n.getContext(),a=i.getExtension("KHR_parallel_shader_compile"),r=new Un(1,1,{type:this.contactLight?ti:Pn}),o=n.toneMapping,c=new D(e[0],this.campus.level(e)+1.68,-e[1]);this.grove.update(c,this.season.value),(u=this.street)==null||u.call(this,e,this.season.value),(f=this.beds)==null||f.update(e[0],e[1]),(m=this.decor)==null||m.update(e,this.season.value);try{n.toneMapping=vs,this.contactLight||n.compile(this.scene,this.camera),n.setRenderTarget(r),n.compile(this.scene,this.camera)}finally{n.setRenderTarget(null),r.dispose(),n.toneMapping=o}if(this.warm=!0,!a)return;const l=new Set(n.info.programs||[]),h=l.size,d=performance.now()+25e3;for(;l.size;){for(const b of l)(!b.program||i.getProgramParameter(b.program,a.COMPLETION_STATUS_KHR))&&l.delete(b);if(t(h-l.size,h),!l.size||performance.now()>d||i.isContextLost())break;await new Promise(b=>setTimeout(b,42))}}vicinity(e){let t=0,n=0;for(const i of Object.keys(Aa))this.groundDistance(i,e)<95&&(t++,(this.grounds.has(i)||this.missingTiles.has(i))&&n++);for(const i of this.desired)Ue(e,i.origin)<i.radius+64&&(t++,(this.models.has(i)||this.failed.has(i))&&n++);return{total:t,done:n}}ready(e){const{done:t,total:n}=this.vicinity(e);return t===n}renderStats(){var e;return((e=this.contactLight)==null?void 0:e.stats)??this.renderer.info.render}stats(){return{quality:this.config.level,lod:this.levels.stats(),tiles:[...this.grounds.keys()].filter(e=>Aa[e]).length,tilePending:this.groundWork.size,tileErrors:this.missingTiles.size,probe:this.windows.updates,reflectionReady:this.windows.ready,season:this.season.value,loaded:this.models.size,pending:this.loading.size,failed:this.failed.size}}async woods(){const[e,t]=await Promise.all(["bark.jpg","leaf-sprays.png"].map(n=>this.textures.loadAsync(hi(n))));this.grove=new M_(this.campus,e,t,this.time),this.scene.add(this.grove.group),this.decor=b_(this.campus,t,this.scene)}async load(e){this.scene.add(this.atlas.ground,this.meadow.group);for(const i of this.atlas.ground.children)this.proxies.set(i.userData.house,i);const t=[...this.maps,this.woods(),...this.campus.data.grounds.filter(i=>!Aa[i]).map(i=>this.attach(i))];let n=0;await Promise.all(t.map(i=>i.then(()=>e(++n/(t.length+1))))),this.beds=v_(this.campus,this.scene),this.beds.seasonMode(this.season.value),this.street=g_(this.campus,this.scene,i=>this.pavement(i)),this.climate(this.hour,this.weather,!0),e(1)}}function ry(s,e,t,n,i){s.width!==416&&(s.width=s.height=416);const o=s.getContext("2d"),c=t,l=([b,g])=>[(b-c[0])*2.25+416/2,(c[1]-g)*2.25+416/2];o.fillStyle="#c3d5ac",o.fillRect(0,0,416,416),o.lineJoin=o.lineCap="round";function h(b){o.beginPath();for(const g of b)o.lineTo(...l(g))}function d(b,g){o.lineWidth=g,o.strokeStyle=b,o.stroke()}function u(b,g,p,x){o.beginPath(),o.arc(b,g,p,0,Math.PI*2),o.fillStyle=x,o.fill()}const f=b=>Math.abs(b[0]-c[0])<416/(2*2.25)+16&&Math.abs(b[1]-c[1])<416/(2*2.25)+16;for(const[b,g]of e.data.lines)g.some(f)&&(h(g),b==="parking"?(o.fillStyle="#d7d1c2",o.fill()):b==="road"?(d("#bcbcae",8*2.25),d("#efecdd",7*2.25)):d("#f9f4e1",2*2.25));for(const b of e.visits.paths)!f(b[0])&&!f(b.at(-1))||(h(b),d("#fcf9e9",2.55*2.25));for(const[b,g,p,x,v]of dl)h([[b,g],[p,x]]),d("#fcf9e9",v*2.25);for(const b of e.data.trees){if(!f([b[0],b[1]]))continue;const[g,p]=l([b[0],b[1]]);u(g,p,b[3]*2.25*.81,"#729e7173"),u(g-1,p-2,b[3]*2.25*.63,"#96b883a8")}for(const b of e.data.buildings)for(const g of b.polys)g[0].some(f)&&(h(g[0]),o.fillStyle=e.data.stops.includes(b.id)?"#9879b4":"#c6bbad",o.shadowColor="#3c352d45",o.shadowOffsetY=4,o.fill(),o.shadowOffsetY=0,d("#fffaf2",2.5));if(i){h(i),d("#fffeef",17),d("#6020ac",10);const[b,g]=l(i.at(-1));u(b,g,15,"#63289c"),d("#fffdf4",4),u(b,g,6,"#ffcc50")}else{h(e.path),d("#fffdf4",11),d("#653289",6);for(const[b,g]of on.entries()){const[p,x]=l(g.pos);u(p,x,12,"#582c83"),d("#fffdf4",3),o.font="700 17px Campus,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle="white",o.fillText(String(b+1),p,x+1)}}o.save(),o.translate(...l(t)),o.rotate(n);const m=o.createRadialGradient(0,0,5,0,0,115);m.addColorStop(0,"#fdbe30c5"),m.addColorStop(1,"#ffc94605"),o.fillStyle=m,o.beginPath(),o.moveTo(0,0),o.arc(0,0,115,-2.22,-.92),o.fill(),o.beginPath(),o.moveTo(0,-28),o.lineTo(19,21),o.lineTo(0,13),o.lineTo(-19,21),o.closePath(),d("#3b254c",11),d("#ffffff",7),o.fillStyle="#ffbb36",o.fill(),o.restore()}const sf=s=>Dt(on[s].pos,on[s].target);function Dd(s,e){return Math.atan2(Math.sin(e-s),Math.cos(e-s))}function oy(s,e,{pos:t,yaw:n,pitch:i,travel:a,dwell:r,stop:o}){if(r>0)r-=e,n+=Dd(n,sf(o))*(1-Math.exp(-e*3.3)),i=yt(i,on[o].pitch,1-Math.exp(-e*3.3));else if(o<on.length-1){const c=s.station[o+1],l=Dt(t,s.at(Math.min(a+5,c))),h=Dd(n,l),d=1-Math.exp(-e*3.6);n+=h*d,i=yt(i,.018,d);const u=at(Math.sqrt(c-a),.18,1);a=Math.min(c,a+e*1.56*u*at(1-Math.abs(h)*.75,.02,1)),t=s.at(a),a===c&&(o++,r=3.5)}return{pos:t,yaw:n,pitch:i,travel:a,dwell:r,stop:o}}class cy{constructor(e){k(this,"graph");k(this,"cells",new Map);k(this,"index",new Map);this.world=e,this.graph=Hd(e).nodes,this.graph.forEach(({point:t,edges:n},i)=>{if(!n.some(l=>!l.link))return;const[a,r]=t,o=Math.floor(a/10)+","+Math.floor(r/10),c=this.cells.get(o)||[];c.push(i),this.cells.set(o,c),this.index.set(t,i)})}join(e){const t=Math.floor(e[0]/10),n=Math.floor(e[1]/10),i=[];for(let a=t-1;a<=t+1;a++)for(let r=n-1;r<=n+1;r++){const o=this.cells.get(a+","+r);o&&i.push(...o)}return i}next(e,t,n,i,a){const r=this.index.get(t),o=Dt(e,t),c=r===void 0?this.join(t):this.graph[r].edges.filter(m=>!m.link).map(m=>m.id),l=Ue(n,t),h=a>=11&&a<14?[6,27]:a>=17?[99,191]:[107,341],d=Math.min(2.2,Math.max(0,(l-19)/8)),u=m=>{const b=Dt(t,m);return 1.12*Math.cos(b-o)+d*Math.cos(b-Dt(t,n))+.52*Math.cos(b-Dt(t,h))+.45*Math.sin(i*2.3+m[0]*.17+m[1]*.23)-(r===void 0?Ue(t,m)*.18:0)},f=c.map(m=>this.graph[m].point).filter(m=>Ue(m,t)>.08&&Ue(m,t)<10&&Ue(m,e)>.1).sort((m,b)=>u(b)-u(m));for(const m of f){if(r!==void 0)return m;const b=Math.ceil(Ue(t,m)/.05);let g=!0;for(let p=1;p<=b;p++)if(!this.world.free([t[0]+(m[0]-t[0])*p/b,t[1]+(m[1]-t[1])*p/b])){g=!1;break}if(g)return m}}}function rf(s){const e=new Map,t=new Map,n=s.clone();return of(s,n,function(i,a){e.set(a,i),t.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const a=i,r=e.get(i),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(c){return t.get(c)}),a.bind(a.skeleton,a.bindMatrix)}),n}function of(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)of(s.children[n],e.children[n],t)}const ly={m:1.4958644,f:1.630456},hy=2.357297,Nd=["m17","m06","f08","m01","m12","f13","f17"],kd=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s)),dy=new tf,uy=new to;async function fy(s){const{scene:e,animations:t}=await dy.loadAsync(hi(s+".glb")),n=[];return e.traverse(i=>{if(!(i instanceof Cl))return;const a=i.material;if(i.receiveShadow=!0,i.boundingSphere=new Gn(new D(0,0,90),126),i.frustumCulled=!0,i.layers.enable(2),a.roughness=.86,a.name.endsWith("opacity")&&(a.alphaTest=.44,a.side=Gt),n.push(uy.loadAsync(hi(a.name+".webp")).then(r=>{r.colorSpace=zt,r.anisotropy=4,r.wrapS=r.wrapT=In,a.map=r})),a.name==="m17_body"){const r=document.createElement("canvas");r.width=512,r.height=256;const o=r.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.font="900 188px Georgia",o.lineWidth=13,o.strokeStyle="#dba448",o.strokeText("UCA",256,113),o.fillStyle="#54247f",o.fillText("UCA",256,113),o.font="bold 36px Georgia",o.fillText("B E A R S",256,217);const c=new qa(r);c.colorSpace=zt,a.onBeforeCompile=l=>{l.uniforms.hoodiePrint={value:c},l.vertexShader=`varying vec3 rest;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          rest=position;`),l.fragmentShader=`uniform sampler2D hoodiePrint;varying vec3 rest;
`+l.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec3 fabric=diffuseColor.rgb;
          float indigo=smoothstep(.014,.085,fabric.b-max(fabric.r,fabric.g)*1.15);
          diffuseColor.rgb=mix(fabric,vec3(.48,.127,.88)*fabric.b,indigo);
          vec2 center=vec2(-rest.x/24.,(rest.z-113.)/12.);
          vec4 label=texture2D(hoodiePrint,center+.5);
          if(rest.y>6. && max(abs(center.x),abs(center.y))<.5){
            diffuseColor.rgb=mix(diffuseColor.rgb,label.rgb*(.35+fabric.r),label.a);
          }`)}}}),await Promise.all(n),{id:s,scene:e,animations:t}}function py(s,e){const t=m=>s.getObjectByName("Bip01_"+e+"_"+m),n=t("Thigh"),i=t("Calf"),a=t("Foot"),r=new D,o=new D,c=new D,l=new D,h=new Nt,d=new Nt,u=new Nt,f=(m,b,g)=>{h.setFromUnitVectors(b.normalize(),g.normalize()),m.parent.getWorldQuaternion(d),m.quaternion.premultiply(h.premultiply(d.clone().invert()).multiply(d)),m.updateWorldMatrix(!0,!0)};return(m,b)=>{a.getWorldPosition(c);const g=at(m.level([c.x,-c.z])-b,-.19,.22);if(Math.abs(g)<.012)return;n.getWorldPosition(r),i.getWorldPosition(o),a.getWorldQuaternion(u);const p=r.distanceTo(o),x=o.distanceTo(c);c.y+=g;const v=l.subVectors(c,r),_=at(v.length(),.15,p+x-.001);v.normalize();const M=o.clone().sub(r);M.addScaledVector(v,-v.dot(M)).normalize();const y=(p*p-x*x+_*_)/(2*_),A=v.clone().multiplyScalar(y).addScaledVector(M,Math.sqrt(Math.max(0,p*p-y*y)));f(n,o.sub(r),A),i.getWorldPosition(o),f(i,a.getWorldPosition(r).sub(o),c.sub(o)),a.quaternion.copy(i.getWorldQuaternion(h).invert().multiply(u))}}let nc,Fd;function my(s,e){if(!nc){const o=document.createElement("canvas");o.width=o.height=64;const c=o.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#10091b9c"),l.addColorStop(.55,"#130b2229"),l.addColorStop(1,"#10091b00"),c.fillStyle=l,c.fillRect(0,0,64,64),nc=new ui(1,1).rotateX(-Math.PI/2),Fd=new Bn({map:new qa(o),transparent:!0,depthWrite:!1})}const t=new un(nc,Fd,3),n=new St,i=["L","R"].map(o=>["Foot","Toe0"].map(c=>s.getObjectByName("Bip01_"+o+"_"+c))),a=new D,r=new D;return t.frustumCulled=!1,t.userData.noReflection=!0,e.add(t),n.position.y=.015,n.scale.set(1.18,1,.99),n.updateMatrix(),t.setMatrixAt(0,n.matrix),(o,c)=>{for(const[l,[h,d]]of i.entries()){h.getWorldPosition(a),d.getWorldPosition(r);const u=r.x-a.x,f=r.z-a.z;a.lerp(r,.57);const m=o.level([a.x,-a.z]),b=1-at((r.y-m-.023)/.16,0,1);e.worldToLocal(a),n.position.set(a.x,m-c+.017,a.z),n.rotation.y=Math.atan2(u,f)-e.rotation.y,n.scale.set(b*.336,1,b*.52),n.updateMatrix(),t.setMatrixAt(l+1,n.matrix)}t.instanceMatrix.needsUpdate=!0}}const gy=new ei(.57,12,4,0,2*Math.PI,0,1.23).scale(1,.56,1),by=new Ln(.009,.009,.94,5),xy=new ln(.073,.145,.014),Od=new Qt({color:2499892,roughness:.8});class cf{constructor(e,t,n=1,i=!1,a=0){k(this,"shade");k(this,"phone");k(this,"root");k(this,"head");k(this,"arm");k(this,"baseline");k(this,"gesture",0);k(this,"group",new Lt);k(this,"contact");k(this,"mixer");k(this,"actions",{});k(this,"legs");k(this,"sex");k(this,"length");k(this,"phase",0);k(this,"amount",0);k(this,"running",0);k(this,"facing",0);k(this,"time",0);k(this,"talk");const r=rf(e.scene);r.scale.setScalar(.01*n),this.root=r,this.head=r.getObjectByName("Bip01_Head"),this.arm=r.getObjectByName("Bip01_R_UpperArm"),this.sex=e.id[0]==="f"?"f":"m",this.length=n*ly[this.sex],this.talk=i,this.time=a,this.phase=a%1,this.group.add(r),typeof document<"u"&&(this.contact=my(r,this.group)),this.mixer=new Du(r);for(const o of t){const c=this.mixer.clipAction(o);c.play(),c.paused=!0,this.actions[o.name]=c}this.legs=["L","R"].map(o=>py(r,o))}style(e,t,n,i,a,r,o,c){const l=Dt(t,n),h=Ue(t,n),d=a&&h<36;if(d&&!this.shade){const g=new Qt({color:[6304092,3688036,10511156,3235931][r%4],side:Gt}),p=new Ye(gy,g),x=new Ye(by,Od);this.shade=new Lt,p.castShadow=!0,p.position.y=2.16,x.position.y=1.67,this.shade.position.set(-.19,0,.18),this.shade.add(p,x),this.group.add(this.shade)}if(this.shade&&(this.shade.visible=d),h>22){this.phone&&(this.phone.visible=!1);return}const u=!c&&!d&&r%5===0&&i.alert<=0&&i.pointTime<=0&&i.lookAt<=0,f=r%4===2&&h<4.6&&h>2.2&&i.alert<=0&&Math.sin(this.time*1.4)>.26;u&&!this.phone&&(this.phone=new Ye(xy,Od),this.phone.rotation.x=-.38,this.group.add(this.phone));const m=d||u||f||i.pointTime>0?1:0;if(this.gesture=yt(this.gesture,m,o?1-Math.exp(-o*12):1),this.baseline=[this.head.quaternion.clone(),this.arm.quaternion.clone()],h<4.8&&e.sight(t,n)){const g=at(kd(this.facing,l),-.7,.7),p=new Nt().setFromAxisAngle(new D(0,1,0),-g*.67),x=this.head.parent.getWorldQuaternion(new Nt);this.head.quaternion.premultiply(x.clone().invert().multiply(p).multiply(x))}const b=this.root.getObjectByName("Bip01_R_Hand");if(this.gesture>.02){const g=this.group.localToWorld(new D(d?-.19:u?-.11:f?-.48:-.22,d?1.27:u?1.26:f?1.67+.08*Math.cos(this.time*10):1.42,d?.18:u?.31:f?.23:.7)),p=this.arm.getWorldPosition(new D),x=b.getWorldPosition(new D).sub(p).normalize(),v=new Nt().setFromUnitVectors(x,g.sub(p).normalize()),_=this.arm.parent.getWorldQuaternion(new Nt);this.arm.quaternion.premultiply(new Nt().slerp(_.clone().invert().multiply(v).multiply(_),this.gesture))}this.phone&&(this.phone.visible=u,u&&(this.phone.position.copy(this.group.worldToLocal(b.getWorldPosition(new D))).y+=.06))}update(e,t,n,i,a,r=!1,o=0){var p;this.baseline&&(this.head.quaternion.copy(this.baseline[0]),this.arm.quaternion.copy(this.baseline[1]),this.baseline=void 0);const c=a===0,l=a?i/a:0,h=at(l/1.02,0,1),d=this.actions.run?at((l-1.72)/.94,0,1):0;this.time+=a,this.amount=yt(this.amount,h,c?1:1-Math.exp(-a*22)),this.running=yt(this.running,d,c?1:1-Math.exp(-a*16)),c&&(this.facing=n,!r&&!this.talk&&(this.amount=1));const u=kd(this.facing,n);this.facing+=at(u*(1-Math.exp(-a*17)),-a*8,a*8);const f=e.level(t);this.group.position.set(t[0],f-(this.sex==="m"?.004:0),-t[1]),this.group.rotation.set(-o*.075,Math.PI-this.facing,0,"YXZ"),this.phase=(this.phase+i/yt(this.length,hy,this.running))%1;const m=1-this.amount,b=this.talk?.94:0,g={idle:m*(1-b),talk:m*b,walk:this.amount*(1-this.running),run:this.amount*this.running};for(const[x,v]of Object.entries(this.actions)){const _=v.getClip().duration;v.time=x==="walk"||x==="run"?_*this.phase:this.time%_,v.setEffectiveWeight(g[x]),v.enabled=g[x]>5e-5}if(this.mixer.update(0),r||o){this.group.updateMatrixWorld();for(const x of this.legs)x(e,f)}(p=this.contact)==null||p.call(this,e,f)}}class vy{constructor(e){k(this,"actor");k(this,"last",[0,0]);k(this,"direction",0);k(this,"reach",4.2);this.actor=new cf(e,e.animations)}get group(){return this.actor.group}update(e,t,n,i,a,r){let o=Ue(t,this.last);(!r||o>1.2)&&(r=o=0,this.direction=i),o>1e-5&&(this.direction=Dt(this.last,t)),this.last=[...t],this.actor.update(e,t,this.direction,o,r,!0);const c=Math.sin(i),l=Math.cos(i);let h=0;for(let f=.18;f<4.51;f+=.18){const m=[t[0]-c*f,t[1]-l*f];if(!e.free(m)||e.level(m)>n+1)break;h=f}this.reach=r?Math.min(h,this.reach+r*4):h,this.group.visible=this.reach>1.4;const d=this.group.visible?this.reach:0;return{p:[t[0]-c*d,t[1]-l*d],y:n+1.68+d*.13,pitch:d?at(a-.19,-1.1,.2):a}}}const bs=[[[73.4,143.1],[116,141.9]],[[68.1,167.3],[68.9,138]],[[71.9,144],[72.6,163]],[[98.6,175],[98.75,189.8]],[[80,181],[96,182]],[[105,181],[119,180]],[[-13.9,53.9],[19,41.5]],[[-24,39.9],[-14.6,52.7]],[[17,41.7],[-10,50.6]],[[-5.5,171],[-6.2,136]],[[-8.1,116],[-10.4,89]],[[-11,86],[-13,63.5]],[[5,181],[15.5,181.2]],[[31.7,189],[19,184.1]]],_y=[[[74.6,152.2],[75.4,153.3]],[[78.6,165.2],[79.3,166.35]],[[86.6,185],[87.6,185.8]],[[112.1,186.3],[113.5,186.1]],[[1.5,42.7],[2.6,43.5]],[[-6.6,44.3],[-5.4,44.1]],[[-1.4,128],[-.4,127.35]],[[-18,78],[-17,77.3]],[[38,189.7],[37.4,188.6]]];async function yy(s,e,t,n,i=a=>{}){let a=0;const[r]=await Promise.all([Promise.all(Nd.map(async M=>{const y=await fy(M);return i(++a/Nd.length),y})),t]),o=new vy(r[0]);function c(M){const y=rf(r[M].scene);y.scale.setScalar(.01);const A=new Du(y),C=r[r[M].id.startsWith("m")?0:2].animations.find(w=>w.name==="idle");return A.clipAction(C).play(),A.update(0),y.updateMatrixWorld(!0),y}const l=[!1,!0].map(M=>{const y=c(0);ol(y)([1,-1].map(C=>new D(C*.158,0,M?.74:.54)),[1,-1].map(C=>new D(C*.18,M?.36:.625,M?.31:.345)),!0,1,0,0,0,M);const A=new Lt;return A.add(y),A.visible=!1,s.add(A),A});function h(M,y){if(l.forEach(T=>T.visible=!1),!M||!y)return;const{p:A,yaw:C,grass:w}=M,S=l[+w];S.visible=!0,S.position.set(A[0],e.level(A),-A[1]),S.rotation.y=Math.PI-C}const d=Cv(c(0));d.group.visible=!1,o.group.visible=!1,s.add(o.group,d.group);const u=new cy(e),f=[];let m=0;function b(M,y,A,C){const w=f.length,S=r[1+([2,4,5,1,0,3][w%6]+Math.floor(w/6)*2)%6],T=new cf(S,r[S.id[0]==="m"?0:2].animations,.94+.1*(.5+.5*Math.sin(w*37)),!C,1.27*w);s.add(T.group);const P=[yt(M[0],y[0],A),yt(M[1],y[1],A)],N=new Mv(P,S.id.startsWith("f")?"f":"m",w%2?1:-1);N.role=m%7===0?"Faculty":m%5===0?"Campus staff":"Student",f.push({home:P,serial:m++,actor:T,body:N,a:M,b:y,t:A,velocity:C,p:P,lag:0,travel:0,wait:0})}bs.forEach(([M,y],A)=>b(M,y,.11+A*7%13*.06,1.17+.23*Math.cos(A*23)));for(const[M,y]of[bs[2],bs[3],bs[6],bs[9]]){const A=Ue(M,y),C=f.find(w=>w.a===M);b(M,y,at(C.t+1.32/A,.09,.9),C.velocity)}for(const[M,y]of _y)b(M,y,0,0),b(y,M,0,0);const g=e.benches.filter((M,y)=>y%3===0).map(({p:M,y,yaw:A},C)=>{const w=c(1+C%6);ol(w)([new D(.14,0,.59),new D(-.13,0,.5)],[new D(.13,.67,.27),new D(-.14,.66,.28)],!0);const S=new Lt;return S.add(w),S.position.set(M[0],y,-M[1]),S.rotation.y=Math.PI-A,s.add(S),{group:S,p:M}}),p=new Map,x=[];for(let M=0;M<18;M++){b([0,0],[2,2],.5,1.1+.16*Math.sin(M));const y=f.pop();y.actor.group.visible=!1,x.push(y)}let v=[1/0,1/0];function _(M,y,A=0,C=!1,w=y,S=13,T=!1){if(Ue(v,M)>9){v=[...M];for(const{p:L,group:z}of g)z.visible=Ue(L,M)<60;for(const[L,z]of p)Ue(M,z.p)>95&&(p.delete(L),z.actor.group.visible=!1,x.push(z));e.visits.lanes.forEach(([L,z],q)=>{if(!x.length||p.has(q)||Math.min(Ue(L,M),Ue(z,M))>75)return;const H=x.pop();H.t=.21+q%9*.064,H.a=L,H.b=z,H.p=[yt(L[0],z[0],H.t),yt(L[1],z[1],H.t)],H.home=H.p,H.velocity=Math.abs(H.velocity),H.body.reset(H.p),H.wait=H.lag=H.travel=0,p.set(q,H)})}const P=S<6||S>20,N=f.concat([...p.values()]).filter(L=>{const z=!P||L.serial%3===0||Ue(L.p,M)<7;return z||(L.actor.group.visible=!1),z}),B=N.filter(L=>Ue(M,L.p)<68);n.nearby=B.filter(L=>Ue(L.p,M)<12).map(L=>L.body);for(const L of N){const{a:z,b:q,actor:H,body:X}=L,ne=Ue(M,L.p),me=ne<65;if(!me){H.group.visible=!1;continue}const ke=!H.group.visible||!y;if(H.group.visible=me,X.lookAt=Math.max(0,X.lookAt-w),X.pointTime=Math.max(0,X.pointTime-w),X.wait>0||X.lookAt>0||X.pointTime>0||Ue(X.p,L.p)>.36)L.wait=.08;else if(L.wait>0)L.wait-=y;else if(L.velocity){const te=Ue(z,q),he=at(Math.min(L.t,1-L.t)*te*1.6,.8,1),_e=at(L.t+y*L.velocity*he/te,0,1),pe=[yt(z[0],q[0],_e),yt(z[1],q[1],_e)];if(ne<1.12&&Ue(pe,M)<ne)L.wait=.16;else if(B.some(je=>je!==L&&Ue(pe,je.body.p)<.78&&Ue(pe,je.body.p)<Ue(L.p,je.body.p))||!e.free(pe))L.wait=.44,L.velocity*=-1;else if(_e===0||_e===1){const je=_e===1?q:z,rt=u.next(_e===1?z:q,je,L.home,L.serial,S);L.p=je,rt?(L.a=je,L.b=rt,L.t=0,L.velocity=Math.abs(L.velocity)):(L.t=_e,L.wait=.65,L.velocity*=-1)}else L.t=_e,L.p=pe}const Ve=X.p;if(ne<12?n.follow(e,X,L.p,{p:M,yaw:A,bike:C},w):X.reset(L.p),L.lag+=y,L.travel+=Ue(Ve,X.p),!ke&&ne>23&&L.lag<.061)continue;const Xe=ke?0:L.lag;let tt=L.velocity<0?Dt(L.b,L.a):Dt(L.a,L.b);X.alert>0&&L.travel>Xe*.42&&X.alert<1.05?tt=Dt(Ve,X.p):X.alert>0?tt=Dt(X.p,M):Ue(X.p,L.p)>.1&&(tt=Dt(X.p,L.p)),X.pointTime>0?tt=X.point:X.lookAt>0&&(tt=Dt(X.p,M));const ee=Xe&&X.alert>1?Math.sin((X.alert-1)*Math.PI/.43):0;H.update(e,X.p,tt,Xe?L.travel:0,Xe,!1,ee),H.style(e,X.p,M,X,T,L.serial,Xe,!!L.velocity),L.lag=L.travel=0}}return _([0,0],0),{player:o,update:_,bike:d,rest:h}}function My(s,e){const t=new Lt;t.userData.noReflection=!0,s.add(t);const n=v=>new Bn({color:v,side:Gt,toneMapped:!1}),i=n(8139477),a=n(16776434),r=n(16764246),o=new Ya;o.moveTo(0,.42),o.lineTo(.52,-.1),o.lineTo(.52,-.42),o.lineTo(0,-.02),o.lineTo(-.52,-.42),o.lineTo(-.52,-.1),o.closePath();const c=new Ol(o).rotateX(-Math.PI/2),l=new un(c,a,30),h=new un(c,i,30),d=new St;l.frustumCulled=h.frustumCulled=!1;const u=new Lt,f=new Ye(new Xr(.8,1,48),i),m=new Ye(new Xr(.74,1.04,48),a);f.rotation.x=m.rotation.x=-Math.PI/2,f.position.y=.021;const b=new Ye(new Ln(.032,.032,2,8),a);b.position.y=1;const g=new Ye(new Fl(.41),r);g.position.y=2,u.add(f,m,b,g),t.add(l,h,u),t.visible=!1;let p,x=-1;return v=>{if(t.visible=!!v,!v){p=void 0;return}const _=Math.max(1,Math.ceil((v.at+.5)/2.45));if(v===p&&x===_)return;p=v,x=_;const M=v.points.at(-1);u.position.set(M[0],e.level(M)+.095,-M[1]);let y=0;for(let A=_;A<_+30;A++){const C=A*2.45;if(C>v.length-1.2)break;const w=v.sample(C),S=v.sample(C-.42),T=v.sample(C+.42),P=e.level(w),N=Math.atan2(e.level(T)-e.level(S),.84);d.rotation.set(N,-Dt(S,T),0,"YXZ"),d.position.set(w[0],P+.077,-w[1]),d.scale.setScalar(1.14),d.updateMatrix(),l.setMatrixAt(y,d.matrix),d.position.y+=.012,d.scale.setScalar(.84),d.updateMatrix(),h.setMatrixAt(y,d.matrix),y++}l.count=h.count=y,l.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0}}function Sy(s,e,t,n){const i=My(e,s);let a=!0,r,o,c,l=!1,h=!1,d=0,u=0,f=0;const m=()=>c?t(c):"";function b(){o=c=void 0,l=h=!1,i(),V("route").hidden=!0,delete document.body.dataset.navigation}function g(v,_,M=!1){if(!o||!c)return;const y=performance.now();if(!M&&y-f<85)return;f=y;const{next:A,time:C,left:w}=o.info(),S=!Mt&&gn[c.id],T=p(o,c),P=o.sample(o.at+Math.min(w,4)),N=Rr(Dt(v,P)-_),B=A?A.at-o.at:1/0,L=ne=>Math.max(1,Math.round(ne))+oe(" m"," 米");let z=oe("Continue straight","沿箭头直行");T<=14?z=T<3?oe("Dismount now · B","请按 B 下车步行"):oe("Dismount in ","请在 ")+L(T)+oe(""," 后下车"):Math.abs(N)>2.35?z=oe("Turn around","请掉头"):Math.abs(N)>.82?z=N>0?oe("Face right","向右转身"):oe("Face left","向左转身"):A&&B<=80?z=oe((A.angle>0?"Right":"Left")+" in "+L(B),L(B)+(A.angle>0?" 后右转":" 后左转")):w<15&&(z=oe("Destination ahead","即将抵达"));const q=Zn[c.id]?oe("Entrance","门前"):oe("Viewpoint","观景点"),H=C<60?Math.max(1,Math.ceil(C))+oe(" sec"," 秒"):Math.ceil(C/60)+oe(" min"," 分钟");V("goal").textContent=m()+" · "+q,V("turn").textContent=h?oe("You have arrived","已抵达"):z;const X=S&&w<26&&T>14;V("eta").textContent=X?(h?"":L(w)+" · ")+S.look:h?oe("Outdoor destination","室外目的地"):L(w)+" · "+oe("About ","约 ")+H+" · "+(o.bike?oe("Bike","骑行"):oe("Walk","步行")),V("needle").style.transform="rotate("+(h?0:N)+"rad)",V("routeProgress").style.transform="scaleX("+(h?1:o.at/(o.length||1))+")",document.body.dataset.navigation=h?"arrived":l?"following":"active",i(h||!a?void 0:o)}function p(v,_){const M=!Mt&&v.bike&&Zn[_.id]?Math.max(0,v.length-v.at-6):1/0;return Math.min(M,v.info().dismount)}function x(v,_,M,y=!1){r??(r=Hd(s));const A=r.plan(_,Js(s,v).point,M);return A?(c=v,o=A,h=l=!1,d=y?d+1:0,u=performance.now()+1200,V("route").hidden=!1,y&&n(oe("Route updated","已重新规划路线")),!0):(b(),n(oe("No clear route here. Try Fly there.","这里找不到通路，请选择「直接飞到」")),!1)}return{start:x,close:b,render:g,get markers(){return a},toggleMarkers(){a=!a,i(h||!a?void 0:o)},get active(){return!!o},get following(){return l},get done(){return h},get target(){return c},get line(){return o&&!h?[o.sample(o.at),...o.points.slice(o.segment(o.at)+1)]:void 0},get stats(){return o&&c?{id:c.id,at:o.at,length:o.length,following:l,done:h,replans:d,bike:o.bike,...o.info(),dismount:p(o,c),entrance:!!Zn[c.id]}:null},heading(v){return o&&c?o.length<1.4?Js(s,c).facing:Dt(v,o.sample(3.6)):0},pause(){l=!1},follow(v){if(!(!o||!c)){if(l){l=!1;return}if(h){b();return}Ue(o.sample(o.at),v)>.02&&!x(c,v,!1)||(l=!0)}},advance(v,_,M,y){let A=!1;if(!o||!c||h)return{p:v,yaw:_,changed:A};if(l){o.at=Math.min(o.length,o.at+M*(y?3.28:1.51)),v=[...o.sample(o.at)];const S=Dt(v,o.sample(o.at+2.4)),T=Math.min(1,Math.max(0,1-(o.length-o.at)/4)),P=S+T*Rr(Js(s,c).facing-S);_+=Rr(P-_)*(1-Math.exp(-M*5))}else if(o.track(v)>4.5&&performance.now()>u)return x(c,v,o.bike,!0),{p:v,yaw:_,changed:!0};const C=Js(s,c);return!(!Mt&&o.bike&&!!Zn[c.id])&&o.length-o.at<(l?.08:1.6)&&Ue(v,C.point)<1.8&&s.sight(v,C.point)&&(l&&(_=C.facing),l=!1,h=A=!0),{p:v,yaw:_,changed:A}}}}const Ot=new URLSearchParams(location.search),lf=!Mt&&(Ot.has("gallery")||Ot.get("quality")==="pictures"),Kt=lf?void 0:new If;async function wy(){var Ze,kt,bt;if(V("loader").dataset.error)throw Error("Startup file unavailable");const s=await gf(Kt.dataset);Kt.report(18,oe("Starting 3D graphics","启动 3D 渲染")),await ns();const e=V("view");if(!e.getContext("webgl2",{alpha:!0,depth:!0,stencil:!1,antialias:!0,powerPreference:"high-performance"}))throw new Error("WebGL 2 unavailable");const t=new sy(s,e);let n=!1;const i=new xv,a=new vv,r=new Av,o=new Ev(i);let c=0,l=!1,h=!0,d=!1,u=!1,f;const m=t.atlas;let b=s.houses.find(F=>F.id===s.data.stops[0]);_f();const g=Dv(s,t,F=>{h?Nn(F):Pi(F)},et),p=new Sv((F,ge,Le)=>{r.speak(F,ge,Le);const st=F==="m"?{warning:oe("Heads up!","当心！"),bike:oe("Whoa, watch it!","哎，小心点！"),walk:oe("Oh, sorry!","啊，抱歉！")}:{warning:oe("Bike!","有自行车！"),bike:oe("Hey, careful!","嘿，小心！"),walk:oe("Excuse me!","借过一下！")};He("“"+st[ge]+"”")}),x=Sy(s,t.scene,g.name,He),v=document.createElement("button");v.id="restoreDetails",v.hidden=!0,V("toast").after(v),v.onclick=()=>t.retry(),window.addEventListener("online",()=>t.retry());let _=0,M=!1,y;const A=Ef(s,p,{open:()=>Wi("help"),toast:He,markers:()=>x.markers,toggleMarkers(){x.toggleMarkers(),$=!0},speech:(F,ge)=>{r.conversation(F.voice,ge)},state:()=>{var F;return{p:ie,yaw:Y,pitch:I,house:b.id,season:We,weather:O,hour:Fe,to:x.done||(F=x.target)==null?void 0:F.id,riding:l,third:n}},go(F,ge){const Le=s.houses.find(st=>st.id===F);if(Le){if(A.stand(),l&&ai(!1),h){M=ge,et(Le);return}et(Le),ge&&x.active&&!x.done?Sn():x.done&&A.arrive(F)}},setRest(F){y=F,document.body.toggleAttribute("data-resting",!!y),ue.clear(),si(),te=he=0,F&&(le&&Sn(),an(),Y=F.yaw,I=.025),ee=$=!0}});let C,w=0,S=0,T=[0,0],P=0,N=0,B;function L(){w=0,n=!n,Ve&&(Ve.group.visible=!1),ee=!0,V("avatar").setAttribute("aria-pressed",String(n)),$=!0}Kt.report(20,oe("Opening the campus map","载入校园鸟瞰图")),await t.atlas.load(()=>Kt.photo(s.data.maps.length)),Kt.report(36,oe("Preparing the campus grounds","准备校园地面")),await ns();const z=t.load(F=>Kt.part(F));let q=-1e3,H=0,X=0;i.on("bell",({p:F,yaw:ge,speed:Le})=>{r.bell();const st=p.ring(s,F,ge,Le);st&&A.journal.unlock("bell"),H+=st,$=!0}),i.on("brake",F=>r.brake(F.speed)),i.on("contact",F=>{X=Math.min(.065,F.strength*.008)});function ne(){const F=a.recover(s,ie,(ge,Le)=>p.clear(ge,Le));if(!F){l&&He("Turn with A or D, or press B to walk.");return}ie=[...F.p],Y=F.yaw,ae=s.level(ie)+1.68,w=0,o.stop(),ee=$=fe=!0,ue.clear(),si(),He("Back on clear ground")}const me=yy(t.scene,s,z,p,F=>Kt.part(F,!0));let ke,Ve,Xe,tt,ee=!0,te=0,he=0;const _e=matchMedia("(prefers-reduced-motion: reduce)"),pe=V("panel"),je=V("mini"),rt=s.station[2];let ie=[0,0],Y=0,I=0,ae=0,se=0,xe=0,$=!0;const ue=new Set;let le=!1,Se=!1,U=0,E=0,G=!1,Q=!1,ce=0,J=[0,0],Re,we=0,Ge=0,ze,de=0,fe=!0;function He(F){const ge=V("toast");ge.textContent=F,ge.hidden=!1,clearTimeout(ce),ce=window.setTimeout(()=>ge.hidden=!0,2050)}let We=Math.max(0,["summer","autumn","winter","spring"].indexOf(Ot.get("season")||""));function Ce(F){We=F,t.seasonMode(F),be(),re()}let Fe=13.5,O=Math.max(0,mv.indexOf(Ot.get("weather")||"")),ye=Ot.get("cycle")==="1",Me=0;function Te(F){ye=!1,Fe=kr[F],be(),re()}function be(F=!1){if(xe=Hu(Fe).mode,t.climate(Fe,O,!F),$=!0,F&&V("clockFace").textContent===Jo(Fe))return;const ge=kr.indexOf(Fe),Le=(ge<0||ye?Jo(Fe):Gd()[ge])+" · "+(O?rc()[O]:sc()[We]);if(V("time").innerHTML=xt(O?jd[O]:Wd[xe])+Le+xt("down"),V("clockFace").textContent=Jo(Fe),V("clock").value=String(Math.round(Fe*60)%1440),F){V("options").querySelectorAll("[data-time]").forEach(Ie=>Ie.setAttribute("aria-pressed","false"));return}const st=V("cycleDay");st.innerHTML=xt(ye?"pause":"play"),st.title=ye?oe("Pause time","暂停时间"):oe("Play 24 hours in 4 minutes","4 分钟看一昼夜"),st.setAttribute("aria-label",st.title),st.setAttribute("aria-pressed",String(ye)),V("options").querySelectorAll("[data-weather]").forEach((Ie,it)=>Ie.setAttribute("aria-pressed",String(it===O))),V("options").querySelectorAll("[data-time]").forEach((Ie,it)=>Ie.setAttribute("aria-pressed",String(it===ge))),V("options").querySelectorAll("[data-season]").forEach((Ie,it)=>Ie.setAttribute("aria-pressed",String(it===We))),$=!0}function re(){V("options").hidden=!0,V("time").setAttribute("aria-expanded","false")}function Ee(){const F=g.name(b),ge=s.data.stops.includes(b.id);V("title").textContent=F,V("title").classList.toggle("long",F.length>21),V("enter").innerHTML=xt(d?"down":"play")+(d?oe("Return to ground","回到地面"):oe("Start walking","开始漫步")),V("bike").setAttribute("aria-pressed",String(l)),V("sound").setAttribute("aria-pressed",String(r.enabled)),V("sound").innerHTML=xt(r.enabled?"sound":"mute"),V("speed").hidden=!l,V("rideIn").innerHTML=xt("bike")+oe("Ride","骑行"),document.body.dataset.transport=l?"bike":"foot",V("bike").title=l?oe("Dismount (B)","下车 (B)"):oe("Ride (B)","骑行 (B)"),V("hint").innerHTML=l?"<kbd>W</kbd> "+oe("Pedal","踩踏")+" <kbd>S</kbd> "+oe("Brake","刹车")+" <kbd>A</kbd><kbd>D</kbd> "+oe("Steer","转向")+" <kbd>B</kbd> "+oe("Dismount","下车"):"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> "+oe("Move","移动")+"<span></span><kbd>B</kbd> "+oe("Ride","骑行")+" <kbd>M</kbd> "+oe("Fly up","鸟瞰"),V("count").hidden=V("dots").hidden=!ge,V("dots").innerHTML=on.map((st,Ie)=>'<i class="'+(se===Ie?"on":"")+'"></i>').join(""),V("about").setAttribute("aria-label",F+oe(" · About this stop"," · 地点介绍")),V("count").textContent="0"+(se+1)+" / 03",V("caption").textContent=x.done?oe("Arrived","已抵达"):x.following?oe("Following route","跟随路线"):x.active?l?oe("Cycling directions","骑行导航"):oe("Walking directions","步行导航"):l?oe("Cycling","骑行"):le?oe("Guided walk","自动导览"):Se?oe("Paused","已暂停"):G?oe("Walk complete","导览结束"):Q?oe("Free walk","自由漫游"):oe("Campus walk","校园漫步");const Le=x.active?x.done?oe("Finish","完成"):l?oe("Walk route","下车跟走"):x.following?oe("Pause route","暂停跟走"):oe("Follow route","跟随路线"):le?oe("Pause walk","暂停导览"):Se?oe("Resume walk","继续导览"):G?oe("Walk again","重新导览"):oe("Guided walk","自动导览");V("walk").innerHTML=xt(le||x.following?"pause":x.done?"close":G?"reset":"play")+Le,V("walk").title=Le,V("walk").setAttribute("aria-label",Le),x.render(ie,Y,!0),V("reset").hidden=x.active||!Q&&!Se&&!le,V("tourline").hidden=!le&&!Se,document.body.dataset.stop=String(se+1),document.body.dataset.walk=le?"travel":Se?"pause":G?"done":Q?"manual":"ready"}function et(F){if(A.stand(),h){C=F,Nn(b,!0);return}le=Se=G=!1,Q=!0,ue.clear(),o.stop(),si(),te=he=P=w=0,x.start(F,ie,l)&&(Y=x.heading(ie),I=.16,x.advance(ie,Y,0,!1)),ee=$=fe=!0,Ee()}function Rt(){A.cancel(),x.close(),$=fe=!0,Ee()}function _t(F){f||pe.open||(re(),V("hud").hidden=!1,le&&Sn(),x.following&&(x.pause(),Ee()),ue.clear(),si(),te=he=P=0,o.stop(),g.directory(pe,F,g.name(b)))}function an(){x.following&&(x.pause(),Ee())}function Vt(F){A.stand(),A.cancel(),x.close(),se=(F+3)%3,b=s.houses.find(ge=>ge.id===s.data.stops[se]),w=0,l=!1,c=0,o.stop(),Xe&&(Xe.group.visible=!1),ee=!0,te=he=0,ie=[...on[se].pos],Y=sf(se),I=on[se].pitch,U=s.station[se],ae=s.level(ie)+1.68,u&&t.stream(ie),le=Se=G=Q=!1,ue.clear(),V("toast").hidden=!0,re(),$=fe=!0,Ee()}function Sn(){if(A.stand(),x.active){l&&!x.done&&ai(!1),x.follow(ie),x.following&&(I=.16,te=he=0),$=fe=!0,Ee();return}le?(le=!1,Se=!0):(Se||(Vt(se===2||!s.data.stops.includes(b.id)?0:se),E=.9),le=!0,Se=!1),Ee()}function $a(){Q||(Q=!0,le=Se=G=!1,Ee())}function Wi(F){if(re(),pe.open){pe.close();return}V("hud").hidden=!1,ue.clear(),si(),te=he=0,le&&Sn(),an(),o.stop(),V("inner").innerHTML=Mf(F,se),F==="about"&&!s.data.stops.includes(b.id)&&(V("inner").innerHTML='<h2 id="heading"></h2><p id="infoText"></p><button class="purple" id="backHere"></button>',V("heading").textContent=b.name,V("infoText").textContent=oe("Outdoor reconstruction","室外场景重建")+" · "+b.height.toFixed(1)+" m · "+b.id,V("backHere").textContent=oe("Return to viewpoint","回到观景点"),V("backHere").onclick=()=>{pe.close(),Xi()}),pe.showModal()}pe.addEventListener("click",F=>{const ge=F.target,Le=ge.closest("button[data-stop]");Le?(pe.close(),Vt(Number(Le.dataset.stop))):(ge===pe||ge.closest("#close"))&&pe.close()});function mi(F){const ge=Uv(s,F);return{...ge,y:s.level(ge.p)+1.68}}function Pi(F){A.stand(),A.cancel(),x.close();const ge=s.data.stops.indexOf(F.id);if(ge!==-1){Vt(ge);return}const Le=mi(F);ie=Le.p,ae=Le.y,Y=Le.yaw,I=Le.pitch,b=F,se=0,c=0,Q=le=G=Se=l=!1,ee=$=fe=!0,te=he=0,o.stop(),ue.clear(),re(),Ee()}function Xi(){Pi(b)}function ai(F){if(A.stand(),F&&(!s.rideable(ie,Y)||!p.clear(ie,Y))){He(oe("Move to open ground to mount","请移到开阔处再上车"));return}$a(),x.target&&!x.done&&x.start(x.target,ie,F),_e.matches&&(c=F?1:0),a.reset(),l=F,te=he=0,o.stop(),P=0,w=0,F?I=.015:I=.055,ee=$=fe=!0,Ee()}function qi(F,ge,Le){ue.clear(),si(),re(),Re=void 0,P=te=he=0,o.stop(),V("hud").hidden=!1,V("toast").hidden=V("hover").hidden=!0,f={from:ge,to:Le,up:F,t:0},document.body.dataset.view="flight",F||Kt.flight(),V("arriving").textContent=F?oe("Campus overview","校园鸟瞰"):oe("Arriving at","即将抵达"),V("destination").textContent=F?"University of Central Arkansas":b.name,$=!0}let ca=!1;function Nn(F,ge=!1,Le=!1){f||(ge||Pi(F),Le&&!ge&&(ie=[...ms.p],Y=ms.yaw,I=.015,ae=s.level(ie)+1.68),ca=Le,t.stream(ie),qi(!1,m.pose(),{p:ie,y:ae,yaw:Y,pitch:I}))}function es(){if(A.stand(),!f){if(h){Nn(b,d);return}le&&Sn(),an(),Xe.group.visible=Ve.group.visible=!1,m.focus=[...ie],m.span=535,m.yaw=.23,qi(!0,m.pose(),B||{p:ie,y:ae,yaw:Y,pitch:I})}}function Yi(F){g.zoom(F),$=!0,V("hover").hidden=!0}V("closer").onclick=()=>Yi(.71),V("farther").onclick=()=>Yi(1.4),V("overview").onclick=()=>{m.focus=[0,-270],m.span=innerWidth<630?1980:2140,m.yaw=.035,$=!0},V("find").onclick=()=>_t(!1),V("navigate").onclick=()=>_t(!0),V("endRoute").onclick=Rt,V("enter").onclick=()=>Nn(b,d),V("rideIn").onclick=()=>Nn(b,d,!0),V("bike").onclick=()=>ai(!l),V("sound").onclick=async()=>{try{await r.toggle(),Ee(),He(r.enabled?oe("Campus sounds and voices on","已开启环境声和行人语音"):oe("Sound off","已静音"))}catch{He(oe("Audio unavailable","音频不可用"))}},V("speed").onclick=()=>{const F=performance.now();!h&&l&&F-q>480&&(r.enabled||He("Bell rung · U to turn on sound"),q=F,i.emit("bell",{p:ie,yaw:Y,speed:o.speed}))},e.addEventListener("wheel",F=>{h&&!f&&(F.preventDefault(),Yi(Math.exp(at(F.deltaY*.0014,-.4,.4))))},{passive:!1});function qs(F){f||(h?Nn(s.houses.find(ge=>ge.id===s.data.stops[F])):Vt(F))}V("time").onclick=()=>{const F=V("options");F.hidden=!F.hidden,V("time").setAttribute("aria-expanded",String(!F.hidden))},document.addEventListener("pointerdown",F=>{F.target.closest(".choice")||re()});const Ys=()=>{!Mt&&!document.querySelector("#options .graphics")&&Rf(V("options"),t.config,()=>{var F;return h?new URL(location.pathname,location.href).href:qd({p:ie,yaw:Y,pitch:I,house:b.id,season:We,weather:O,hour:Fe,to:x.done||(F=x.target)==null?void 0:F.id,riding:l,third:n})})};Ys(),V("options").oninput=F=>{F.target.id==="clock"&&(ye=!1,Fe=Number(F.target.value)/60,be())},V("options").onclick=F=>{const ge=F.target.closest("[data-weather]");ge&&(O=Number(ge.dataset.weather),be(),re()),F.target.closest("#cycleDay")&&(ye=!ye,be());const Le=F.target.closest("[data-time]");Le&&Te(Number(Le.dataset.time));const st=F.target.closest("[data-season]");st&&Ce(Number(st.dataset.season))},V("avatar").onclick=L,V("lang").onclick=()=>{A.stand(),yf(),A.languageChanged(),Ys(),Ee(),be(),re(),$=!0},V("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{He(oe("Full screen is unavailable","当前浏览器无法全屏"))}},document.fullscreenEnabled||(V("full").hidden=!0),document.onfullscreenchange=()=>V("full").innerHTML=xt(document.fullscreenElement?"collapse":"expand"),V("prev").onclick=()=>Vt(se-1),V("next").onclick=()=>Vt(se+1),V("brand").onclick=()=>qs(0),V("reset").onclick=Xi,V("walk").onclick=Sn,V("map").onclick=es,V("about").onclick=()=>!Mt&&gn[b.id]?A.detail(b.id):Wi("about"),V("help").onclick=V("hint").onclick=()=>Wi("help");const ro=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"];addEventListener("keydown",F=>{var ge,Le;if(!(F.target instanceof HTMLInputElement&&F.target.id==="clock"&&F.code.startsWith("Arrow"))&&!(V("hud").inert||pe.open||f||F.metaKey||F.ctrlKey||F.altKey)){if(h&&!F.repeat){if(F.code==="KeyB"){V("rideIn").click();return}if(F.code==="KeyV"){L();return}if(F.code==="KeyR"){V("overview").click();return}if(F.code==="Space"&&!((ge=document.activeElement)!=null&&ge.matches("button:focus-visible"))){F.preventDefault(),V("enter").click();return}}if(!F.repeat&&F.code==="KeyE"&&!h&&!Mt){l?A.home():A.use();return}if(F.code==="Escape"&&y){A.stand();return}if(ro.includes(F.code)){F.code.startsWith("Arrow")||A.stand(),F.preventDefault(),ue.add(F.code);return}if(!F.repeat&&!(F.code==="Space"&&((Le=document.activeElement)!=null&&Le.matches("button:focus-visible"))&&document.activeElement!==V("walk")))switch(F.code){case"Space":F.preventDefault(),h||Sn();break;case"KeyB":h||ai(!l);break;case"KeyN":F.preventDefault(),_t(!0);break;case"KeyU":V("sound").click();break;case"KeyF":l&&!h&&V("speed").click();break;case"Digit1":case"Digit2":case"Digit3":qs(Number(F.code.at(-1))-1);break;case"KeyV":L();break;case"KeyR":l?ne():Xi();break;case"KeyM":es();break;case"KeyG":Ce((We+1)%4),He(sc()[We]);break;case"KeyY":O=(O+1)%4,be(),re(),He(rc()[O]);break;case"KeyT":Te((xe+1)%3);break;case"KeyP":V("hud").hidden=!V("hud").hidden;break;case"KeyH":Wi("help");break;case"Escape":if(V("hud").hidden){V("hud").hidden=!1;break}re(),x.active?Rt():(Se||le)&&Vt(se);break}}}),addEventListener("keyup",F=>ue.delete(F.code));function si(){J=[0,0],ze=void 0,V("stick").firstElementChild.removeAttribute("style")}function Ks(){an(),ue.clear(),Re=void 0,si(),te=he=0,o.stop(),P=0,le&&Sn()}addEventListener("blur",Ks),document.addEventListener("visibilitychange",()=>{document.hidden?(Ks(),r.mute()):(r.resume(),$=!0)});const Ui=V("stick");Ui.onpointerdown=F=>{ze=F.pointerId,Ui.setPointerCapture(F.pointerId),R(F)};function R(F){if(ze!==F.pointerId)return;const ge=Ui.getBoundingClientRect(),Le=F.clientX-ge.x-ge.width/2,st=F.clientY-ge.y-ge.height/2,Ie=Math.max(ge.width*.36,Math.hypot(Le,st));J=[Le/Ie,-st/Ie],Ui.firstElementChild.style.transform="translate("+J[0]*24+"px,"+-J[1]*24+"px)"}Ui.onpointermove=R,Ui.onlostpointercapture=si,e.onpointerdown=F=>{f||Re!==void 0||F.button!==0||(T=[F.clientX,F.clientY],e.setPointerCapture(F.pointerId),Re=F.pointerId,we=F.clientX,Ge=F.clientY)},e.onpointerup=F=>{if(h&&!f&&Re===F.pointerId&&Ue(T,[F.clientX,F.clientY])<5){const ge=m.pick(F.clientX,F.clientY);ge?Nn(ge):He(oe("Select a building or use the directory","请点选楼体或查找建筑"))}P=0},e.onpointerleave=()=>V("hover").hidden=!0,e.onpointermove=F=>{if(h&&Re===void 0&&!f&&F.pointerType==="mouse"){g.hover(F.clientX,F.clientY);return}if(Re!==F.pointerId)return;const ge=F.clientX-we,Le=F.clientY-Ge;if(!ge&&!Le)return;le&&Sn(),an(),we=F.clientX,Ge=F.clientY;const st=F.pointerType==="touch"?.005:.0036;if(h){m.pan(ge,Le),$=!0,V("hover").hidden=!0;return}l&&n?w=at(w-ge*st*1.28,-Math.PI,Math.PI):l?P=at((F.clientX-T[0])*.014,-1,1):Y-=ge*st,I=at(I+Le*st,-1.28,1.22),$=fe=!0},e.onlostpointercapture=()=>{Re=void 0,P=0},addEventListener("resize",()=>{t.resize(),$=fe=!0});function j(F){const ge=se;({pos:ie,yaw:Y,pitch:I,travel:U,dwell:E,stop:se}=oy(s,F,{pos:ie,yaw:Y,pitch:I,travel:U,dwell:E,stop:se})),se!==ge&&(b=s.houses.find(st=>st.id===s.data.stops[se]),Ee()),E<=0&&se===2&&(Vt(2),G=!0,Ee());const Le=V("tourline").firstElementChild;Le.style.transform="scaleX("+U/rt+")",$=fe=!0}function Z(F){const ge=Bt=>Number(ue.has(Bt)),Le=ge("KeyW")-ge("KeyS")+J[1],st=ge("KeyD")-ge("KeyA")+J[0],Ie=ge("ArrowRight")-ge("ArrowLeft"),it=ge("ArrowUp")-ge("ArrowDown"),Et=ie;if(l||p.anticipate(s,{p:ie,yaw:Y,bike:!1},0,F),x.done&&(Le||st)&&Rt(),(Ie||it||Le||st)&&an(),(Ie||it)&&(le&&Sn(),l||(Y+=Ie*F*1.55),I=at(I+it*F*1.2,-1.28,1.22),$=fe=!0),(Le||st)&&(A.stand(),$a()),l){Re===void 0&&o.speed>.05&&(w*=Math.exp(-F*3.6)),o.wet=O===2;const Bt=o.step(s,ie,Y,Le,st+Ie+P,!!(ge("ShiftLeft")||ge("ShiftRight")),F,p);ie=Bt.p,Y=Bt.yaw,a.track(s,ie,Y,Le>0&&!Ie&&!st&&!P,Bt.blocked||o.speed<.04&&Le>0,F),a.jam>2.1&&ne(),Bt.blocked&&performance.now()>N&&(He(oe("Turn away or press R to roll back","前方有障碍，可转向离开")),N=performance.now()+3650),$=fe=!0}else if(Q&&(Le||st||te||he)){const Bt=(ge("ShiftLeft")||ge("ShiftRight")?3.28:1.51)/Math.max(1,Math.hypot(st,Le)),qt=1-Math.exp(-F*(Le||st?12:17));te=yt(te,(Math.sin(Y)*Le+Math.cos(Y)*st)*Bt,qt),he=yt(he,(Math.cos(Y)*Le-Math.sin(Y)*st)*Bt,qt),!Le&&!st&&Math.hypot(te,he)<.015&&(te=he=0);const fn=p.walk(s,ie,Y,F*te,F*he,F);ie=fn.p,te*=fn.keep,he*=fn.keep,$=fe=!0}const Wt=le||x.following;if(x.active&&!x.done){const Bt=x.following,qt=x.advance(ie,Y,F,!!(ge("ShiftLeft")||ge("ShiftRight")));if(ie=qt.p,Y=qt.yaw,Bt&&x.done&&(I=-.095),(Bt||qt.changed)&&($=fe=!0),qt.changed){if(x.done&&x.target){b=x.target;const fn=s.data.stops.indexOf(b.id);fn>=0&&(se=fn),o.stop(),A.arrive(b.id)}Ee()}x.render(ie,Y)}if(Q&&fe&&!x.done){const Bt=fn=>Ue(ie,fn.origin)-fn.radius*.5,qt=s.houses.reduce((fn,ql)=>Bt(fn)<Bt(ql)?fn:ql);if(qt!==b&&Bt(qt)+13<Bt(b)&&Ue(s.visits.stopsById[b.id],ie)>18){b=qt;const fn=s.data.stops.indexOf(qt.id);fn!==-1&&(se=fn),Ee()}}le&&j(F),Wt&&!l&&Ue(Et,ie)<.8&&Ue(Et,ie)>0&&(ie=p.walk(s,Et,Y,ie[0]-Et[0],ie[1]-Et[1],F).p);const Xt=s.level(ie)+1.68;Math.abs(Xt-ae)>.002&&(ae=yt(ae,Xt,1-Math.exp(-F*15)),$=!0)}let K=0,W=0,Ae=0;function De(F){t.overhead(F.p,F.y,F.yaw,F.pitch)}function Be(F){var st;const ge=at((F-de)/1e3,0,.15);if(de=F,document.hidden){requestAnimationFrame(Be);return}if(F>=_&&(_=F+350,v.hidden=h||Mt||!t.degraded||!!f,!v.hidden)){const Ie=t.needsRetry?"Some details missing · Retry":"Restoring scenery…";v.textContent!==Ie&&(v.textContent=Ie),v.disabled=!t.needsRetry}if(ye&&!pe.open&&(Me+=ge,Me>=.093&&(Fe=(Fe+Me*.1)%24,Me=0,be(!0))),f){const Ie=f,it=u&&t.ready(ie);if(!Ie.up){const{done:Wt,total:Xt}=t.vicinity(ie);u&&!it&&Kt.buildings(Wt,Xt);const Bt=Ie.t>=.63&&!it;V("arriving").textContent=Bt&&u?oe("Nearby buildings","加载附近建筑")+"  "+Wt+" / "+Xt:Bt?oe("Preparing the grounds","准备地面场景"):oe("Arriving at","即将抵达"),it&&Kt.report(95,oe("Drawing the first view","绘制地面场景"))}Ie.t=Math.min(Ie.t+(_e.matches?1:ge/1.95),it||Ie.up?1:.64);const Et=Lv(Ie.from,Ie.to,Ie.up?1-Ie.t:Ie.t);Et.y>88||!u||!it&&!Ie.up?De(Et):t.draw(Et.p,Et.y,Et.yaw,Et.pitch),Ie.t>=1&&(h=Ie.up,f=void 0,h||Kt.finish(!0),h||(d=!0,ae=s.level(ie)+1.68,ca&&!l&&ai(!0),ca=!1,C&&(et(C),C=void 0,M&&x.active&&!x.done?Sn():x.done&&x.target&&A.arrive(x.target.id),M=!1)),document.body.dataset.view=h?"air":"ground",W=F,$=ee=fe=!0,Ee()),r.update(0,xe===2,!0),requestAnimationFrame(Be);return}if(h){if(!pe.open&&ue.size){const Ie=it=>Number(ue.has(it));m.pan((Ie("KeyA")-Ie("KeyD"))*ge*386,(Ie("KeyW")-Ie("KeyS"))*ge*386),m.yaw+=(Ie("ArrowRight")-Ie("ArrowLeft"))*ge,Yi(Math.exp(ge*(Ie("ArrowDown")-Ie("ArrowUp"))))}$&&(De(m.pose()),g.draw(),$=!1),r.update(0,xe===2,!0),requestAnimationFrame(Be);return}pe.open||(c!==Number(l)&&(c=_e.matches?Number(l):at(c+(l?1:-1)*ge/.66,0,1),$=fe=!0),c===Number(l)&&Z(ge)),A.journal.update(ie,Y,!pe.open&&!le&&!x.following,F),r.road(o.surface,!pe.open&&l?o.speed:0),r.update(l?o.speed:0,xe===2,pe.open,O===2),$&&(le||x.following||o.speed>.05||ue.size>0||ze!==void 0||Re!==void 0)&&(K=F+250),K&&F>=K&&($=!0,K=0);const Le=!pe.open&&!_e.matches;if(Le&&F-W>=1e3/30-1&&($=!0),K&&n&&!pe.open&&($=!0),$||t.redraw){const Ie=ee||pe.open?0:at((F-W)/1e3,0,.15);if(W=F,Le&&(Ae+=Ie),tt(ie,Le?Ie:0,Y,l,Ie,Fe,O===2),A.update(ie,Y,l,!pe.open,x.done?(st=x.target)==null?void 0:st.id:void 0),t.time.value=Ae,t.predict(Y,l?o.speed:0),t.setMotion(F<K,ge),Xe.group.visible=l||c>0,Ve.group.visible=!1,ke(y,n),y){const it=[y.p[0]-2.8*Math.sin(Y),y.p[1]-2.8*Math.cos(Y)],Et={p:n?it:y.p,y:s.level(y.p)+(y.grass?.88:1.29)+(n?.74:0),yaw:Y,pitch:n?I-.32:I};B=Et,t.draw(Et.p,Et.y,Y,Et.pitch)}else if(Xe.group.visible){const it=Xe.update(s,ie,ae-1.68,Y,I,o,n,Ie,w,c*c*(3-2*c),_e.matches);_e.matches||(it.pitch-=X),X*=Math.exp(-Ie*11),B=it,t.draw(it.p,it.y,it.yaw,it.pitch,it.roll)}else if(n){const it=Ve.update(s,ie,ae-1.68,Y,I,Ie);B={...it,yaw:Y},t.draw(it.p,it.y,Y,it.pitch)}else B={p:ie,y:ae,yaw:Y,pitch:I},t.draw(ie,ae,Y,I);fe&&(ee||F-S>85||!K)&&(ry(je,s,ie,Y,x.line),l&&(V("kph").textContent=(o.speed*3.6).toFixed(1),V("meters").textContent=Math.floor(o.rolling)+" m"),S=F,fe=!1),ee=!1,$=!1}requestAnimationFrame(Be)}xe=Math.max(0,["day","dusk","night"].indexOf(Ot.get("time")||"")),Fe=Ot.has("hour")&&Number.isFinite(Number(Ot.get("hour")))?at(Number(Ot.get("hour")),0,23.9833):kr[xe],Ce(We),Vt(at(Math.round(Number(Ot.get("stop"))||1),1,3)-1),document.body.dataset.view="air";const Ne=(Ze=Ot.get("to"))==null?void 0:Ze.trim(),Ke=((kt=window.campusPreview)==null?void 0:kt.call(window))??-1;Ke>=0&&Ke<3&&Vt(Ke);const Qe=Ke===3?"MCS":(bt=Ot.get("visit"))==null?void 0:bt.trim(),qe=Ot.get("ride")==="1",dt=Ot.has("crossing");let wt=Ot.get("scene");if(Ot.has("resume"))try{wt=localStorage.getItem(oc)}catch{}const ut=Tf(wt,s),Ft=Ke>=0||!!ut||Ot.has("firstday")||Ot.has("meet")||!Mt&&Ot.has("discover")||dt||qe||Ot.has("stop")||Ot.has("ground")||!!Ne||!!Qe;if(document.fonts.ready.then(()=>{$=fe=!0}),Qe){const F=g.search(Qe)[0];F&&Pi(F)}qe&&!Qe&&!Ne&&(ie=[...ms.p],Y=ms.yaw,I=.015,ae=s.level(ie)+1.68),dt&&!Qe&&!Ne&&(ie=[ms.p[0],128],Y=Math.PI/2,I=.015,ae=s.level(ie)+1.68),Ot.has("meet")&&(ie=[76.9,153.4],Y=-1.7,I=.06),ut&&(ie=[...ut.p],Y=ut.yaw,I=ut.pitch,b=s.houses.find(F=>F.id===ut.house),se=Math.max(0,s.data.stops.indexOf(b.id)),Fe=ut.hour,O=ut.weather,Ce(ut.season),ut.third!==n&&L(),Ee()),Ft?t.stream(ie):(Be(performance.now()),requestAnimationFrame(()=>Kt.reveal(!0))),{player:Ve,bike:Xe,rest:ke,update:tt}=await me,f||t.stream(ie);const It=()=>{const{done:F,total:ge}=t.vicinity(ie);return Kt.buildings(F,ge),F===ge};for(;!It();)await new Promise(F=>setTimeout(F,50));if(Kt.report(82,oe("Preparing light and shadows","准备光影")),await ns(),await t.prepareStreet(ie,(F,ge)=>{Kt.report(82+12*F/ge,oe("Preparing light and materials","准备光影与材质")+"  "+F+" / "+ge)}),u=!0,Ft){if(Kt.report(95,oe("Rendering the scene","渲染地面场景")),await ns(),h=!1,d=!0,document.body.dataset.view="ground",ae=s.level(ie)+1.68,ut&&s.free(ut.p)){ut.riding&&ai(!0);const F=s.houses.find(ge=>ge.id===ut.to);F&&et(F),Y=ut.yaw,I=ut.pitch}else ut?Xi():qe&&ai(!0);if(dt&&window.setTimeout(()=>{!h&&!r.enabled&&!ue.size&&He(oe("U for voices · Hold W to go","按 U 开启语音，长按 W 前进"))},900),Ne){const F=g.search(Ne)[0];F?et(F):_t(!0)}Be(performance.now()),Kt.report(97,oe("Drawing the first view","绘制首帧")),await ns(),Kt.finish()}else{const F=()=>{f||!h||(t.ready(ie)?Kt.finish(!0):window.setTimeout(F,100))};F()}document.body.dataset.ready="true",!Mt&&Ot.has("firstday")?A.tour(0):!Mt&&Ot.has("discover")&&A.finds(),Ot.has("qa")&&Object.assign(window,{inspectCampus:()=>({...t.stats(),discoveries:A.journal.ids,weather:O,hour:Fe,cycling:ye,mount:c,route:x.stats,pos:ie,yaw:Y,air:h,riding:l,speed:o.speed,travel:o.rolling,resting:A.resting,markers:x.markers,bellResponses:H,surface:o.surface,stand:o.stand,wet:o.wet,voices:r.voiceCount,spoken:r.spoken,reaction:p.last,bumps:p.bumps,nearby:p.nearby.map(F=>F.p),free:s.free(ie),name:b.name,stats:t.renderStats(),trees:s.data.trees.length})})}lf||wy().catch(s=>{var e;console.error(s),Kt.fail(s),/webgl|context lost/i.test(String(s))&&((e=window.keepPictures)==null||e.call(window))});
