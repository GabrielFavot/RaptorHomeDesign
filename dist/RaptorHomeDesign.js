// Generated from editor/index.html by card/build.cjs. MIT.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),copy=v=>JSON.parse(JSON.stringify(v));
let idCounter=0;const uid=()=> 'demo-'+(++idCounter);
const catalog=[
['sofa','Canapé','Salon',2.2,.9,.82,'#a9b5a0'],['armchair','Fauteuil','Salon',.9,.9,.8,'#d7ad77'],['coffee','Table basse','Salon',1.15,.65,.42,'#bd9467'],['tv','Télévision','Salon',1.35,.35,1,'#494c4a'],['rug','Tapis','Salon',2,1.5,.025,'#d8c8aa'],['lamp','Lampadaire','Décoration',.4,.4,1.7,'#e2cb87'],['plant','Plante','Décoration',.45,.45,.95,'#63865c'],['shelf','Étagère','Décoration',.9,.36,1.65,'#d6b48c'],['bed','Lit double','Chambre',1.6,2,.75,'#c9b0a9'],['wardrobe','Armoire','Chambre',1.3,.6,2,'#d4b895'],['desk','Bureau','Chambre',1.2,.6,.75,'#c29872'],['chair','Chaise','Cuisine',.48,.5,.88,'#b78e62'],['table','Table repas','Cuisine',1.4,.85,.75,'#c49d72'],['cabinet','Meuble cuisine','Cuisine',1.1,.6,.9,'#b7c5aa'],['sink','Évier','Cuisine',1.1,.6,.9,'#c5c6b6'],['fridge','Réfrigérateur','Cuisine',.65,.65,1.8,'#e7d2b7'],['radiator','Radiateur','Équipement',1.1,.18,.65,'#e7e5df'],['ceiling','Luminaire','Éclairage',.45,.45,.22,'#f5db94'],
['bulb','Ampoule RGB','Éclairage',.18,.18,.27,'#f5db94'],['walllight','Applique','Éclairage',.3,.2,.3,'#f4deb2'],['strip','Ruban LED RGB','Éclairage',2,.08,.07,'#e6b6ff'],['garland','Guirlande WLED','Éclairage',3,.11,.14,'#ffc98b'],
['shutter','Volet roulant','Équipement',1.25,.13,1.35,'#c7c9c4'],['vacuum','Robot aspirateur','Équipement',.36,.36,.12,'#47565a'],
['washer','Lave-linge','Salle de bain',.6,.64,.85,'#e6e4da'],['toilet','WC','Salle de bain',.42,.72,.76,'#e7e5df'],['shower','Douche','Salle de bain',.9,.9,2.1,'#b9d1cf'],['vanity','Meuble vasque','Salle de bain',.9,.5,.88,'#c4ab90'],['stove','Cuisinière','Cuisine',.6,.6,.9,'#a8aead'],['counter','Îlot cuisine','Cuisine',1.6,.8,.9,'#b7c5aa'],['bench','Banc','Salon',1.3,.45,.48,'#d7b78d'],['bookcase','Bibliothèque','Décoration',1.2,.35,1.85,'#bda17d'],['picture','Cadre mural','Décoration',.55,.06,.42,'#c6ab86'],['beam','Poutre','Construction',4,.18,.24,'#ae8967']];
const defs=Object.fromEntries(catalog.map(v=>[v[0],v]));
function obj(type,x,z,rotation=0){let a=defs[type];return {id:uid(),type,name:a[1],x,z,w:a[3],d:a[4],h:a[5],color:a[6],rotation,elevation:defaultElev(type)}}
const lightTypes=new Set(['lamp','ceiling','bulb','walllight','strip','garland']);
function defaultElev(type){return ({ceiling:2.33,bulb:2.2,walllight:1.75,strip:1.6,garland:2.25,shutter:.85,picture:1.4,beam:2.27})[type]||0}
function elev(o){return o.elevation??defaultElev(o.type)}
function room(name,x,z,w,d,color='#d9bf9f'){return {id:uid(),name,x,z,w,d,color,wallColor:'#eee8d8',floorMaterial:'wood'}}
function valid(m){let num=v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=1000,keys=(o,a)=>a.every(k=>num(o[k])),color=o=>/^#[0-9a-f]{6}$/i.test(o.color),id=o=>typeof o.id==='string'&&o.id.length<250,name=o=>typeof o.name==='string'&&o.name.length<200;if(!m||m.schemaVersion!==1||m.units!=='m'||!name(m)||!['rooms','walls','openings','objects'].every(k=>Array.isArray(m[k])&&m[k].length<=500))return false;let all=[...m.rooms,...m.walls,...m.openings,...m.objects];return all.every(o=>o&&id(o))&&new Set(all.map(o=>o.id)).size===all.length&&m.rooms.length<=60&&m.rooms.every(o=>name(o)&&color(o)&&(o.wallColor===undefined||/^#[0-9a-f]{6}$/i.test(o.wallColor))&&(o.floorMaterial===undefined||['wood','tile','plain'].includes(o.floorMaterial))&&keys(o,['x','z','w','d'])&&o.w>0&&o.d>0&&o.w<=30&&o.d<=30)&&m.walls.every(o=>keys(o,['x1','z1','x2','z2','height','thickness'])&&o.height>0&&o.thickness>0)&&m.objects.length<=300&&m.objects.every(o=>name(o)&&color(o)&&(o.elevation===undefined||(num(o.elevation)&&o.elevation>=0&&o.elevation<=10))&&(o.entity===undefined||(typeof o.entity==='string'&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(o.entity)))&&Object.hasOwn(defs,o.type)&&keys(o,['x','z','w','d','h','rotation'])&&Math.min(o.w,o.d,o.h)>0)&&m.openings.every(o=>['door','window'].includes(o.kind)&&typeof o.wallId==='string'&&keys(o,['t','width'])&&o.t>=0&&o.t<=1&&o.width>0)}
function fresh(demo=true){let p={schemaVersion:1,units:'m',name:demo?'Maison de démonstration':'Ma maison',rooms:[],walls:[],openings:[],objects:[]};if(!demo)return p;
p.rooms=[room('Salon',0,0,4.5,4,'#d6b98f'),room('Cuisine',4.5,0,3.5,4,'#dcd7c3'),room('Chambre',0,4,4.5,3.5,'#d6b99b')];
p.objects=[obj('rug',2.2,2.1),obj('sofa',2.2,.7),obj('coffee',2.2,2.05),obj('tv',2.2,3.55,180),obj('armchair',.7,2.5,90),obj('plant',.45,.45),obj('lamp',3.9,.55),obj('cabinet',5.15,.42),obj('sink',6.25,.42),obj('fridge',7.55,.46),obj('table',6.3,2.5),obj('chair',5.35,2.5,90),obj('chair',7.24,2.5,270),obj('bed',1.35,5.75),obj('wardrobe',3.95,6.65,270),obj('desk',3.35,4.5),obj('plant',.45,7.05),obj('radiator',7.87,1.65,90)];
return p}

function createRenderer(c3){
let model,simStates={},angle=-Math.PI/4,zoom=1,nightMode=false,fullWalls=false,pan={x:0,y:0},frame3=null;
function walls(){let groups=new Map();for(let r of model.rooms){for(let [axis,c,a,b] of [['x',r.z,r.x,r.x+r.w],['x',r.z+r.d,r.x,r.x+r.w],['z',r.x,r.z,r.z+r.d],['z',r.x+r.w,r.z,r.z+r.d]]){let k=axis+':'+c;if(!groups.has(k))groups.set(k,[]);groups.get(k).push([a,b]);}}let out=[];for(let [k,intervals] of groups){let [axis,c0]=k.split(':'),c=+c0,pts=[...new Set(intervals.flat())].sort((a,b)=>a-b);for(let i=0;i<pts.length-1;i++){let a=pts[i],b=pts[i+1];if(!intervals.some(([s,e])=>s<=a&&e>=b))continue;out.push({id:k+':'+a+':'+b,x1:axis==='x'?a:c,z1:axis==='x'?c:a,x2:axis==='x'?b:c,z2:axis==='x'?c:b,height:2.55,thickness:.15,auto:true})}}return out.concat(model.walls)}
function closestWall(x,z){let best=null;for(let w of walls()){let dx=w.x2-w.x1,dz=w.z2-w.z1,l=Math.hypot(dx,dz);if(l<.01)continue;let t=clamp(((x-w.x1)*dx+(z-w.z1)*dz)/(l*l),0,1),dist=Math.hypot(x-w.x1-t*dx,z-w.z1-t*dz);if(!best||dist<best.dist)best={w,t,dist,l}}return best}

function bounds(){let xs=[],zs=[];for(let r of model.rooms){xs.push(r.x,r.x+r.w);zs.push(r.z,r.z+r.d)}for(let o of model.objects){xs.push(o.x-Math.max(o.w,o.d)/2,o.x+Math.max(o.w,o.d)/2);zs.push(o.z-Math.max(o.w,o.d)/2,o.z+Math.max(o.w,o.d)/2)}for(let w of model.walls){xs.push(w.x1,w.x2);zs.push(w.z1,w.z2)}if(!xs.length)return {x:0,z:0,w:8,d:6};let minx=Math.min(...xs),maxx=Math.max(...xs),minz=Math.min(...zs),maxz=Math.max(...zs);return {x:(minx+maxx)/2,z:(minz+maxz)/2,w:Math.max(1,maxx-minx),d:Math.max(1,maxz-minz)}}
function stateFor(o){return simStates[o.id]||(simStates[o.id]={on:false,brightness:85,color:'#ffd49a',position:100})}
function size(c){const r=c.getBoundingClientRect(),dpr=Math.min(globalThis.devicePixelRatio||1,1.5),w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(c.width!==w||c.height!==h){c.width=w;c.height=h}return{w,h,dpr}}
const gl=c3.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:false});let program,buffer,verts=[];
function compile(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
if(gl){program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,`attribute vec3 p;attribute vec3 n;attribute vec3 col;uniform vec4 cam;uniform vec2 center;uniform vec2 viewport;uniform vec2 pan;uniform float scale;varying vec3 color;varying vec3 world;varying vec3 normal;void main(){world=p;normal=n;vec2 q=p.xz-center;float x=q.x*cam.x-q.y*cam.y;float d=q.x*cam.y+q.y*cam.x;float y=p.y*cam.z-d*cam.w;float depth=p.y*cam.w+d*cam.z;gl_Position=vec4((vec2(x,y)*scale+pan)/(viewport*.5),-depth/180.,1.);color=col;}`));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 color;varying vec3 world;varying vec3 normal;
uniform float night;uniform vec4 lightPos[8];uniform vec4 lightColor[8];
void main(){vec3 n=normalize(normal);float sun=max(dot(n,normalize(vec3(-.55,1.,-.55))),0.);
vec3 c=color*mix(vec3(.71+.32*sun),vec3(.29,.34,.47)*(.8+.2*sun),night);
for(int i=0;i<8;i++){vec3 d=lightPos[i].xyz-world;float r=length(d);float nd=max(0.,dot(n,d/max(r,.001)));float power=lightPos[i].w*(.18+.82*nd)/(1.+r*r*.85);c+=color*lightColor[i].rgb*power;}
gl_FragColor=vec4(clamp(c,0.,1.),1.);}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));buffer=gl.createBuffer();gl.enable(gl.DEPTH_TEST)}
function rgb(c){return [1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255)}
function tri(a,b,c,n,col){let color=rgb(col);for(let p of [a,b,c])verts.push(...p,...n,...color)}
function quad(a,b,c,d,n,col){tri(a,b,c,n,col);tri(a,c,d,n,col)}
let trans=null;
function pt(x,y,z){if(!trans)return [x,y,z];let {o,c,s}=trans;return [o.x+x*c-z*s,y+(trans.elevation||0),o.z+x*s+z*c]}
function norm(x,y,z){if(!trans)return [x,y,z];let {c,s}=trans;return [x*c-z*s,y,x*s+z*c]}
function box(x,y,z,w,h,d,c){if(Math.min(w,h,d)<=0)return;let a=x-w/2,b=x+w/2,f=z-d/2,g=z+d/2,t=y+h;let p=(x,y,z)=>pt(x,y,z);quad(p(a,t,f),p(a,t,g),p(b,t,g),p(b,t,f),norm(0,1,0),c);quad(p(a,y,f),p(b,y,f),p(b,y,g),p(a,y,g),norm(0,-1,0),c);quad(p(a,y,g),p(b,y,g),p(b,t,g),p(a,t,g),norm(0,0,1),c);quad(p(b,y,f),p(a,y,f),p(a,t,f),p(b,t,f),norm(0,0,-1),c);quad(p(a,y,f),p(a,y,g),p(a,t,g),p(a,t,f),norm(-1,0,0),c);quad(p(b,y,g),p(b,y,f),p(b,t,f),p(b,t,g),norm(1,0,0),c)}
function rounded(x,y,z,w,h,d,c){let r=Math.min(w,d)*.15,bevel=Math.min(h*.2,r*.45);let rings=[];for(let [Y,pad] of [[y,bevel],[y+bevel,0],[y+h-bevel,0],[y+h,bevel]]){let points=[];for(let k=0;k<4;k++){let a=k*Math.PI/2,cx=x+Math.sign(Math.cos(a+Math.PI/4))*(w/2-r),cz=z+Math.sign(Math.sin(a+Math.PI/4))*(d/2-r);for(let j=0;j<=4;j++){let t=a+j*Math.PI/8;points.push({p:pt(cx+Math.cos(t)*(r-pad),Y,cz+Math.sin(t)*(r-pad)),t})}}rings.push(points)}
for(let k=0;k<3;k++){let A=rings[k],B=rings[k+1];for(let i=0;i<A.length;i++){let j=(i+1)%A.length,ang=A[i].t+(A[j].t-A[i].t>0?(A[j].t-A[i].t)/2:0);let ny=k===0?-.55:k===2?.55:0;quad(A[i].p,A[j].p,B[j].p,B[i].p,norm(Math.cos(ang),ny,Math.sin(ang)),c)}}let T=rings[3];for(let i=0;i<T.length;i++)tri(pt(x,y+h,z),T[i].p,T[(i+1)%T.length].p,norm(0,1,0),c)}
function cyl(x,y,z,r,h,c,r2=r,sides=20){for(let i=0;i<sides;i++){let a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides,ax=Math.cos(a),az=Math.sin(a),bx=Math.cos(b),bz=Math.sin(b);let p=pt(x+r*ax,y,z+r*az),q=pt(x+r*bx,y,z+r*bz),u=pt(x+r2*ax,y+h,z+r2*az),v=pt(x+r2*bx,y+h,z+r2*bz);quad(p,q,v,u,norm(Math.cos((a+b)/2),0,Math.sin((a+b)/2)),c);tri(pt(x,y+h,z),u,v,norm(0,1,0),c)}}
function furniture(o){let a=o.rotation*Math.PI/180;trans={o,c:Math.cos(a),s:Math.sin(a),elevation:elev(o)};let w=o.w,d=o.d,h=o.h,c=lightTypes.has(o.type)&&simStates[o.id]?.on?simStates[o.id].color:o.color,B=(x,y,z,W,H,D,C=c)=>((['sofa','armchair','bed','rug','bench'].includes(o.type)&&Math.min(W,H,D)>.08)?rounded:box)(x*w,y*h,z*d,W*w,H*h,D*d,C),leg=(x,z)=>B(x,0,z,.075,.88,.09,'#947351');switch(o.type){
case 'sofa':case 'armchair':B(0,.08,0,1,.28,1,'#84947f');B(0,.32,.045,.78,.2,.79);B(0,.38,-.37,.96,.62,.22);B(-.44,.25,.02,.12,.48,.96);B(.44,.25,.02,.12,.48,.96);for(let i=0;i<(o.type==='sofa'?3:1);i++){let n=o.type==='sofa'?3:1;B(-.34+(i+.5)*.68/n,.53,-.25,.62/n,.34,.15,i%2?'#e7cbb0':c)}for(let x of [-.38,.38])for(let z of [-.37,.37])B(x,0,z,.07,.08,.08,'#8e7358');break;
case 'table':case 'coffee':case 'desk':for(let x of [-.42,.42])for(let z of [-.4,.4])leg(x,z);B(0,.88,0,1,.12,1);if(o.type==='coffee'){B(.13,1,-.12,.25,.04,.32,'#eee4c9');cyl(-w*.18,h,d*.08,.075,.12,'#e1ba7e')}break;
case 'chair':for(let x of [-.35,.35])for(let z of [-.35,.35])B(x,0,z,.10,.53,.10,'#947351');B(0,.5,0,.98,.12,.95);B(-.36,.55,-.39,.1,.45,.12);B(.36,.55,-.39,.1,.45,.12);B(0,.78,-.4,.92,.21,.14);break;
case 'bed':B(0,.08,0,1,.24,1,'#ad8b6a');B(0,.32,0,.96,.41,.97,'#f3e8d9');B(0,.71,.18,.98,.10,.62,c);B(0,.1,-.47,1,.9,.09,'#b49a7e');for(let x of [-.24,.24])B(x,.73,-.29,.40,.16,.28,'#fff2dc');B(0,.83,.3,.98,.03,.13,'#e0c8b7');break;
case 'tv':B(0,0,0,1,.42,1,'#b69470');B(0,.42,0,.14,.12,.65,'#50544d');B(0,.53,0,.98,.46,.15,'#343c3e');B(0,.56,-.09,.92,.40,.03,'#52656b');break;
case 'rug':B(0,0,0,1,1,1);B(0,1,0,.94,.06,.91,'#bfa58a');B(0,1.08,0,.88,.03,.84,c);break;
case 'cabinet':case 'sink':B(0,0,0,1,.93,1);B(0,.93,0,1.04,.07,1.04,'#c7ae8c');for(let x of [-.25,.25]){B(x,.08,.505,.47,.77,.025,c);B(x,.76,.53,.12,.025,.04,'#8a806c')}if(o.type==='sink'){B(0,1,.0,.61,.012,.67,'#919fa4');B(0,1.014,0,.49,.005,.54,'#71838b');cyl(0,h,d*.35,.025,.2,'#acb7b6')}break;
case 'fridge':B(0,0,0,1,1,1);B(0,.02,.505,.98,.64,.035);B(0,.68,.505,.98,.31,.035);B(-.36,.5,.55,.045,.14,.04,'#a8a398');B(-.36,.72,.55,.045,.1,.04,'#a8a398');break;
case 'wardrobe':B(0,0,0,1,1,1);for(let x of [-.25,.25]){B(x,.04,.51,.48,.94,.04);B(x*.34,.43,.55,.025,.08,.03,'#9b7955')}break;
case 'shelf':B(-.46,0,0,.08,1,1);B(.46,0,0,.08,1,1);for(let y of [0,.24,.48,.72,.96]){B(0,y,0,1,.04,1);if(y<.96){for(let j=0;j<4;j++)B(-.32+j*.18,y+.04,0,.13,.13+(j%2)*.04,.65,['#879e89','#cda994','#ddd4ad','#a8aba5'][j])}}break;
case 'lamp':cyl(0,0,0,w*.45,h*.045,'#9e8e70');cyl(0,h*.045,0,w*.07,h*.74,'#aa8c61');cyl(0,h*.73,0,w*.48,h*.27,c,w*.30);break;
case 'plant':cyl(0,0,0,w*.42,h*.32,'#c99875',w*.47);cyl(0,h*.31,0,w*.42,h*.015,'#745a42');for(let i=0;i<7;i++){let a=i*2.399,x=Math.cos(a)*w*.25,z=Math.sin(a)*d*.25,y=h*(.34+(i%3)*.10);cyl(x,y,z,w*.28,h*.28,c,w*.055,8)}break;
case 'radiator':B(0,.08,0,1,.92,.72,'#e4e6df');for(let i=0;i<7;i++)B(-.43+i*.143,.12,.35,.095,.82,.4,c);break;
case 'ceiling':cyl(0,0,0,w*.48,h,c,w*.30);break;
case 'bulb':cyl(0,h*.72,0,w*.28,h*.28,'#b4a596');cyl(0,0,0,w*.32,h*.25,c,w*.48);cyl(0,h*.25,0,w*.48,h*.47,c,w*.28);break;
case 'walllight':B(0,0,-.33,1,.95,.3,'#b6a48c');cyl(0,0,0,w*.48,h*.8,c,w*.35);break;
case 'strip':B(0,0,0,1,1,1,c);break;
case 'garland':B(0,.82,0,1,.12,.15,'#5e675b');for(let i=0;i<Math.max(4,Math.round(w*6));i++){let x=-w*.48+(i+.5)*w/Math.max(4,Math.round(w*6))*.96;cyl(x,0,0,Math.min(.035,d*.32),h*.8,c,Math.min(.025,d*.22),8)}break;
case 'shutter':B(-.48,0,0,.04,1,1,'#aeada3');B(.48,0,0,.04,1,1,'#aeada3');B(0,.92,0,1,.08,1.2,'#b9b9b0');let pos=simStates[o.id]?.position??45;for(let i=0;i<Math.ceil((100-pos)/100*16);i++)B(0,.9-i*.056,0,.92,.05,.8,c);break;
case 'vacuum':cyl(0,0,0,w*.46,h*.76,c);cyl(0,h*.76,-d*.13,w*.17,h*.21,'#829b95');cyl(0,h*.77,d*.2,w*.06,h*.04,'#8dc6a0');break;
case 'washer':B(0,0,0,1,1,1,c);B(0,.82,.51,1,.16,.03,'#bbbfbd');B(0,.89,.54,.4,.06,.025,'#57636b');B(0,.2,.52,.65,.52,.035,'#737d80');B(0,.25,.55,.49,.42,.025,'#bac9cb');break;
case 'toilet':B(0,0,-.02,.58,.5,.56,c);B(0,.45,.12,1,.16,.7,c);B(0,.61,.12,.82,.06,.59,'#b9c9c6');B(0,.45,-.36,1,.55,.26,c);break;
case 'shower':B(0,0,0,1,.05,1,'#e8e4d8');for(let x of [-.47,.47])B(x,.05,-.46,.045,.95,.045,'#b6afa0');B(0,.05,-.46,1,.95,.05,'#b8d5d2');B(-.47,.05,0,.045,.95,1,'#ccdeda');B(.2,.8,-.4,.15,.035,.15,'#a5aaa8');break;
case 'vanity':B(0,0,0,1,.88,1,c);B(0,.88,0,1,.12,1,'#e7e4d9');B(0,1,0,.6,.015,.6,'#a7c3c4');B(0,1,-.28,.045,.18,.045,'#a6b0ae');break;
case 'stove':B(0,0,0,1,1,1,c);B(0,.2,.51,.86,.54,.05,'#4b565a');B(0,.81,.53,.8,.055,.05,'#c5c6bb');B(0,.98,0,1,.02,1,'#4b565a');for(let x of [-.25,.25])for(let z of [-.25,.25])cyl(x*w,h,z*d,w*.15,.012,'#8a9495');break;
case 'counter':B(0,0,0,.92,.88,.93,c);B(0,.88,0,1,.12,1,'#d6bd9c');for(let x of [-.25,.25])B(x,.12,.475,.43,.65,.025,c);break;
case 'bench':for(let x of [-.4,.4])for(let z of [-.35,.35])B(x,0,z,.07,.87,.09,'#947351');B(0,.86,0,1,.14,1,c);break;
case 'bookcase':B(-.46,0,0,.08,1,1,c);B(.46,0,0,.08,1,1,c);B(0,0,-.47,1,1,.05,c);for(let y of [0,.24,.48,.72,.96]){B(0,y,0,1,.04,1,c);if(y<.96)for(let j=0;j<6;j++)B(-.37+j*.148,y+.04,0,.11,.11+(j%3)*.025,.65,['#879e89','#cda994','#ddd4ad','#a8aba5'][j%4])}break;
case 'picture':B(0,0,0,1,1,1,c);B(0,.09,.52,.87,.82,.07,'#eee8d8');B(-.13,.14,.56,.4,.45,.04,'#93b09b');B(.18,.18,.56,.25,.3,.04,'#d9b986');break;
case 'beam':B(0,0,0,1,1,1,c);break;
default:B(0,0,0,1,1,1);
}trans=null}
function scene(){verts=[];let b=bounds();for(let r of model.rooms){box(r.x+r.w/2,-.26,r.z+r.d/2,r.w,.24,r.d,'#e8dfc9');box(r.x+r.w/2,-.02,r.z+r.d/2,r.w,.02,r.d,r.color);let material=r.floorMaterial||'wood';if(material==='wood'){let strips=Math.ceil(r.d/.28),dz=r.d/strips;for(let i=0;i<strips;i++){for(let j=-1;j<Math.ceil(r.w/.9);j++){let start=Math.max(0,j*.9+(i%3)*.3),end=Math.min(r.w,(j+1)*.9+(i%3)*.3);if(end-start<.012)continue;let shade=1+(((i*17+j*7+99)%5)-2)*.025;let col='#'+rgb(r.color).map(v=>Math.round(clamp(v*shade,0,1)*255).toString(16).padStart(2,'0')).join('');box(r.x+(start+end)/2,.001,r.z+(i+.5)*dz,end-start-.008,.005,dz-.008,col)}}}else if(material==='tile'){let nx=Math.ceil(r.w/.55),nz=Math.ceil(r.d/.55);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)box(r.x+(i+.5)*r.w/nx,.001,r.z+(j+.5)*r.d/nz,r.w/nx-.018,.006,r.d/nz-.018,r.color)}}
let cs=Math.cos(angle),sn=Math.sin(angle);for(let w of walls()){let dx=w.x2-w.x1,dz=w.z2-w.z1,l=Math.hypot(dx,dz);if(l<.05)continue;let x=(w.x1+w.x2)/2,z=(w.z1+w.z2)/2;let side=Math.abs(dx)>Math.abs(dz)?(z-b.z)*cs:(x-b.x)*sn;let adjacent=model.rooms.filter(r=>x>=r.x-.01&&x<=r.x+r.w+.01&&z>=r.z-.01&&z<=r.z+r.d+.01);let height=fullWalls?w.height:side>0||adjacent.length>1?Math.min(.31,w.height):w.height;let adjoining=model.rooms.find(r=>x>=r.x-.01&&x<=r.x+r.w+.01&&z>=r.z-.01&&z<=r.z+r.d+.01),wallColor=adjoining?.wallColor||'#eee8d8';trans={o:{x,z},c:dx/l,s:dz/l};let openings=model.openings.filter(o=>o.wallId===w.id).sort((a,b)=>a.t-b.t),last=-l/2;for(let o of openings){let s=clamp(o.t*l-l/2-o.width/2,-l/2,l/2),e=clamp(o.t*l-l/2+o.width/2,-l/2,l/2);if(e<=last)continue;s=Math.max(last,s);if(s>last)box((s+last)/2,0,0,s-last,height,w.thickness,wallColor);let sill=o.kind==='window'?.88:0,top=o.kind==='window'?2.05:2.12;if(sill>0)box((s+e)/2,0,0,e-s,Math.min(sill,height),w.thickness,wallColor);if(height>top)box((s+e)/2,top,0,e-s,height-top,w.thickness,wallColor);if(height>sill+.1){box(s+.025,sill,0,.05,Math.min(height,top)-sill,w.thickness+.035,'#bba283');box(e-.025,sill,0,.05,Math.min(height,top)-sill,w.thickness+.035,'#bba283');if(o.kind==='window'){box((s+e)/2,sill,0,e-s,.05,w.thickness+.065,'#bba283');box((s+e)/2,sill+.05,0,e-s-.1,Math.min(height,top)-sill-.05,.035,'#a6cdd0');box((s+e)/2,sill,0,.04,Math.min(height,top)-sill,.06,'#e6dccb')}}last=e}if(last<l/2)box((last+l/2)/2,0,0,l/2-last,height,w.thickness,wallColor);trans=null}
for(let o of model.objects){if(elev(o)>.05||o.type==='rug')continue;let r=model.rooms.find(r=>o.x>=r.x&&o.x<=r.x+r.w&&o.z>=r.z&&o.z<=r.z+r.d);if(r&&!model.objects.some(v=>v.type==='rug'&&Math.abs(v.x-o.x)<v.w/2&&Math.abs(v.z-o.z)<v.d/2)){let shade='#'+rgb(r.color).map(v=>Math.round(v*.84*255).toString(16).padStart(2,'0')).join('');box(o.x,.008,o.z,o.w*.89,.003,o.d*.89,shade)}}for(let o of model.objects)furniture(o)}
function draw3d(){if(!gl)return false;let {w,h,dpr}=size(c3),b=bounds();scene();gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.DYNAMIC_DRAW);for(let [n,i] of [['p',0],['n',3],['col',6]]){let a=gl.getAttribLocation(program,n);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,i*4)}let u=n=>gl.getUniformLocation(program,n);let pitch=.63;gl.uniform4f(u('cam'),Math.cos(angle),Math.sin(angle),Math.cos(pitch),Math.sin(pitch));gl.uniform2f(u('center'),b.x,b.z);gl.uniform2f(u('viewport'),w,h);gl.uniform2f(u('pan'),pan.x*dpr,-pan.y*dpr-h*.10);let scale=Math.min(w/(Math.hypot(b.w,b.d)+1.4),h/(Math.hypot(b.w,b.d)*.65+3.0))*zoom;gl.uniform1f(u('scale'),scale);gl.uniform1f(u('night'),nightMode?1:0);let lights=new Float32Array(32),colors=new Float32Array(32),active=model.objects.filter(o=>lightTypes.has(o.type)&&stateFor(o).on).slice(0,8);active.forEach((o,i)=>{let st=stateFor(o);let y=elev(o)+(o.type==='lamp'?o.h*.85:o.h*.2);lights.set([o.x,y,o.z,st.brightness/100*2.7],i*4);colors.set([...rgb(st.color),1],i*4)});gl.uniform4fv(u('lightPos[0]'),lights);gl.uniform4fv(u('lightColor[0]'),colors);frame3={w,h,dpr,b,scale,pitch};gl.drawArrays(gl.TRIANGLES,0,verts.length/9);return true}

return {
 draw(project,states,view){model=project;simStates=states;angle=view.angle;zoom=view.zoom;nightMode=view.night;fullWalls=view.fullWalls;return draw3d()},
 project(o){if(!frame3)return null;const f=frame3,x=o.x-f.b.x,z=o.z-f.b.z,d=x*Math.sin(angle)+z*Math.cos(angle),y=elev(o)+o.h*.6;return{x:(f.w/2+(x*Math.cos(angle)-z*Math.sin(angle))*f.scale)/f.dpr,y:(f.h/2-((y*Math.cos(f.pitch)-d*Math.sin(f.pitch))*f.scale-f.h*.10))/f.dpr}},
 dispose(){if(gl){gl.deleteBuffer(buffer);gl.deleteProgram(program)}}
};
}
// Home Assistant dashboard card, no backend access or credentials.
const ENTITY_RE=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function safeProject(input){
 if(!valid(input))throw Error('Projet .raptorhome invalide (schéma 1 attendu).');
 if(input.rooms.reduce((n,r)=>n+r.w*r.d,0)>1500)throw Error('Plan trop grand pour cette alpha (1500 m²).');
 if(input.objects.some(o=>o.w>30||o.d>30||o.h>10))throw Error('Dimensions de meuble trop grandes.');
 const select=(items,keys)=>items.map(o=>Object.fromEntries(keys.filter(k=>own(o,k)).map(k=>[k,o[k]])));
 return {schemaVersion:1,units:'m',name:input.name,rooms:select(input.rooms,['id','name','x','z','w','d','color','wallColor','floorMaterial']),walls:select(input.walls,['id','x1','z1','x2','z2','height','thickness']),openings:select(input.openings,['id','wallId','kind','t','width']),objects:select(input.objects,['id','type','name','x','z','w','d','h','rotation','color','elevation','entity'])};
}
function cleanConfig(c){
 const project=safeProject(c.project||fresh(false));
 const bindings=Object.fromEntries(project.objects.flatMap(o=>{const v=c.bindings&&own(c.bindings,o.id)?c.bindings[o.id]:null;return typeof v==='string'&&ENTITY_RE.test(v)?[[o.id,v]]:[]}));
 return{type:'custom:raptor-home-design',project,bindings,title:typeof c.title==='string'?c.title.slice(0,100):project.name,controls:c.controls===true,night:c.night===true,angle:Number.isFinite(c.angle)?c.angle:-Math.PI/4,height:Number.isFinite(c.height)?clamp(c.height,260,850):460};
}
function entityFor(config,o){return config.bindings&&own(config.bindings,o.id)?config.bindings[o.id]:null}
function domain(id){return id?.split('.')[0]||''}
function available(s){return !!s&&!['unavailable','unknown'].includes(s.state)}
function colorHex(a){if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))return '#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');return '#ffd49a'}
function visualState(s){
 const a=s?.attributes||{},ok=available(s),raw=a.current_position;
 return {on:ok&&s.state==='on',brightness:Number.isFinite(a.brightness)?clamp(a.brightness/255*100,0,100):100,color:colorHex(a.rgb_color),position:ok&&Number.isFinite(raw)?clamp(raw,0,100):ok&&s.state==='closed'?0:ok&&s.state==='open'?100:45};
}
function capability(s){const a=s?.attributes||{},m=Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];return {brightness:m.some(x=>x!=='onoff'&&x!=='unknown'),color:m.some(x=>['rgb','rgbw','rgbww','hs','xy'].includes(x)),features:Number(a.supported_features)||0}}
function actionFor(id,s,action,value){
 if(typeof id!=='string'||!ENTITY_RE.test(id)||!available(s))return null;
 const d=domain(id),cap=capability(s),data={entity_id:id};
 if(['light','switch','fan','input_boolean'].includes(d)&&['on','off'].includes(action))return [d,'turn_'+action,data];
 if(d==='light'&&action==='brightness'&&cap.brightness&&Number.isFinite(value))return[d,'turn_on',{...data,brightness_pct:clamp(Math.round(value),1,100)}];
 if(d==='light'&&action==='color'&&cap.color&&typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value))return[d,'turn_on',{...data,rgb_color:[1,3,5].map(i=>parseInt(value.slice(i,i+2),16))}];
 if(d==='cover'){if(action==='open'&&(cap.features&1))return[d,'open_cover',data];if(action==='close'&&(cap.features&2))return[d,'close_cover',data];if(action==='stop'&&(cap.features&8))return[d,'stop_cover',data];if(action==='position'&&(cap.features&4)&&Number.isFinite(value))return[d,'set_cover_position',{...data,position:clamp(Math.round(value),0,100)}]}
 return null;
}
function stateLabel(hass,s){if(!s)return 'Entité introuvable';if(s.state==='unavailable')return 'Indisponible';if(s.state==='unknown')return 'Inconnu';try{return hass?.formatEntityState?.(s)||s.state}catch{return s.state}}
function el(tag,txt){let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e}
function button(txt,fn){let b=el('button',txt);b.type='button';b.addEventListener('click',fn);return b}
function field(name,input){let l=el('label');l.append(el('span',name),input);return l}
const STYLE=`
:host{display:block;color:var(--primary-text-color,#263f35);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
ha-card{overflow:hidden;padding:0;display:block;border-radius:var(--ha-card-border-radius,14px);background:var(--ha-card-background,#f8f7ef);border:1px solid var(--divider-color,#d7e0d1)}
header{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:12px 14px}h2{font-size:17px;margin:0;font-weight:650}small,.muted{color:var(--secondary-text-color,#66786a);font-size:12px}
.actions{display:flex;gap:5px;flex-wrap:wrap}button,select,input{font:inherit;color:inherit}button{border:1px solid var(--divider-color,#d7dfd1);background:var(--card-background-color,#fff);border-radius:8px;padding:8px 11px;cursor:pointer;min-height:36px}button:hover{background:#98b49738}button:disabled{opacity:.5;cursor:default}
.stage{position:relative;background:radial-gradient(ellipse at 50% 40%,#f6f3e7,#d9e3d6);overflow:hidden}.stage.night{background:radial-gradient(ellipse at 50% 40%,#4c6076,#222d40)}canvas{display:block;width:100%;height:100%;touch-action:pan-y}.markers{position:absolute;inset:0;pointer-events:none}.marker{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;border:2px solid #fff;box-shadow:0 2px 6px #0005;background:#34483e;color:white;border-radius:50%;min-width:32px;min-height:32px;padding:3px;font-size:15px}.marker.on{background:#e2af3e;color:#292b20}.marker.bad{background:#788184}.marker.selected{outline:3px solid #6fbd91}.notice{padding:10px 14px;font-size:12px}.panel{padding:12px 14px;border-top:1px solid var(--divider-color,#d7dfd1);display:grid;gap:8px}label{display:grid;gap:5px;font-size:13px}select,input:not([type=checkbox]){width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--divider-color,#d7dfd1);border-radius:7px;background:var(--card-background-color,#fff)}input[type=range]{accent-color:#5a8b6c;padding:0}input[type=color]{height:40px;padding:4px}p{margin:0}.error{color:var(--error-color,#b04938)}.editor{display:grid;gap:12px;padding:12px}.editor h3{margin:6px 0 0}.editor input[type=file]{font-size:12px}.editor button{justify-self:start}
`;
class RaptorHomeCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._view={angle:-Math.PI/4,zoom:1,night:false,fullWalls:false};this._selected=null;this._pending=false;this._signature='';this._preview=false}
 static getStubConfig(){return {type:'custom:raptor-home-design',controls:false,project:fresh(false),bindings:{},height:460}}
 static getConfigElement(){return document.createElement('raptor-home-design-editor')}
 getCardSize(){return Math.ceil((this._config?.height||460)/50)+3}
 getGridOptions(){return {columns:12,rows:10,min_rows:5}}
 set preview(v){this._preview=!!v;if(this.isConnected)this._renderPanel()}
 setConfig(raw){this._config=cleanConfig(raw);this._view.angle=this._config.angle;this._view.night=this._config.night;if(!this._config.project.objects.some(o=>o.id===this._selected))this._selected=null;this._signature='';if(this.isConnected)this._mount()}
 set hass(h){this._hass=h;if(this.isConnected&&this._config)this._sync()}
 connectedCallback(){if(this._config)this._mount()}
 disconnectedCallback(){this._resize?.disconnect();this._resize=null;this._renderer?.dispose();this._renderer=null;if(this._raf)cancelAnimationFrame(this._raf);this._raf=null}
 _mount(){
  this.disconnectedCallback();const root=this.shadowRoot;root.replaceChildren();let style=el('style',STYLE),card=el('ha-card'),head=el('header'),left=el('div'),title=el('h2',this._config.title||'Raptor Home Design');this._summary=el('small');left.append(title,this._summary);let actions=el('div');actions.className='actions';
  actions.append(button('↶',()=>{this._view.angle-=Math.PI/2;this._schedule()}),button('↷',()=>{this._view.angle+=Math.PI/2;this._schedule()}),button('−',()=>{this._view.zoom=clamp(this._view.zoom/1.2,.4,3);this._schedule()}),button('+',()=>{this._view.zoom=clamp(this._view.zoom*1.2,.4,3);this._schedule()}),button('Centrer',()=>{this._view.zoom=1;this._view.angle=this._config.angle;this._schedule()}),button('Jour / Nuit',()=>{this._view.night=!this._view.night;this._schedule()}));
  head.append(left,actions);this._stage=el('div');this._stage.className='stage';this._stage.style.height=this._config.height+'px';this._canvas=el('canvas');this._canvas.setAttribute('aria-label','Maquette interactive');this._markers=el('div');this._markers.className='markers';this._stage.append(this._canvas,this._markers);this._panel=el('div');this._panel.className='panel';this._status=el('div');this._status.className='notice';this._status.setAttribute('role','status');card.append(head,this._stage,this._panel,this._status);root.append(style,card);this._fallback=null;
  try{this._renderer=createRenderer(this._canvas)}catch{this._renderer=null}
  let drag=null;this._canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,a:this._view.angle};this._canvas.setPointerCapture?.(e.pointerId)});this._canvas.addEventListener('pointermove',e=>{if(drag&&Math.abs(e.clientX-drag.x)>4){this._view.angle=drag.a+(e.clientX-drag.x)*.012;this._schedule()}});for(const n of ['pointerup','pointercancel'])this._canvas.addEventListener(n,()=>drag=null);
  if(typeof ResizeObserver==='function'){this._resize=new ResizeObserver(()=>this._schedule());this._resize.observe(this._stage)}
  this._renderPanel();this._sync(true);
 }
 _sync(force=false){
  if(!this._canvas)return;const p=this._config.project,connected=this._hass?.connected!==false;const states=p.objects.map(o=>{let id=entityFor(this._config,o),s=connected&&id?this._hass?.states?.[id]:null;return [o.id,id,s?.state,s?.attributes]});
  let sig=JSON.stringify(states);if(force||sig!==this._signature){this._signature=sig;this._renderPanel();this._schedule()}
 }
 _schedule(){if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=null;if(this.isConnected)this._draw()})}
 _draw(){
  const p=this._config.project,states=Object.create(null),bound=p.objects.filter(o=>entityFor(this._config,o));for(let o of bound)states[o.id]=visualState(this._hass?.connected===false?null:this._hass?.states?.[entityFor(this._config,o)]);
  this._stage.classList.toggle('night',this._view.night);this._summary.textContent=p.rooms.length+' pièce(s) · '+bound.length+' entité(s) associée(s)';
  let rendered=false;try{rendered=!!this._renderer?.draw(p,states,this._view)}catch{rendered=false}
  if(!rendered){this._fallbackDraw(p);this._status.textContent='Vue 2D de secours · WebGL indisponible.'}
  this._markers.replaceChildren();
  for(let o of bound){let s=this._hass?.connected===false?null:this._hass?.states?.[entityFor(this._config,o)],pt=rendered?this._renderer.project(o):this._fallbackProject(o);if(!pt)continue;let d=domain(entityFor(this._config,o)),icon=({light:'✦',cover:'▤',climate:'♨',vacuum:'⦿',sensor:'ℹ',switch:'⏻',binary_sensor:'ℹ'})[d]||'•';let b=button(icon,()=>{this._selected=o.id;this._renderPanel();this._schedule()});b.className='marker'+(s?.state==='on'?' on':'')+(!available(s)?' bad':'')+(o.id===this._selected?' selected':'');b.title=o.name+' · '+stateLabel(this._hass,s);b.setAttribute('aria-label',b.title);b.style.left=pt.x+'px';b.style.top=pt.y+'px';this._markers.append(b)}
 }
 _fallbackDraw(p){
  if(!this._fallback){this._fallback=el('canvas');this._stage.insertBefore(this._fallback,this._markers);this._canvas.style.display='none'}const c=this._fallback,r=this._stage.getBoundingClientRect();c.width=Math.max(1,Math.round(r.width));c.height=Math.max(1,Math.round(r.height));let g=c.getContext('2d');if(!g)return;let xs=p.rooms.flatMap(v=>[v.x,v.x+v.w]).concat(p.objects.map(v=>v.x)),zs=p.rooms.flatMap(v=>[v.z,v.z+v.d]).concat(p.objects.map(v=>v.z));let lx=Math.min(0,...xs),lz=Math.min(0,...zs),hx=Math.max(1,...xs),hz=Math.max(1,...zs),scale=Math.min((c.width-35)/Math.max(1,hx-lx),(c.height-35)/Math.max(1,hz-lz));this._fallbackFrame={scale,x:c.width/2-(lx+hx)/2*scale,z:c.height/2-(lz+hz)/2*scale};let f=this._fallbackFrame;
  g.clearRect(0,0,c.width,c.height);for(let r of p.rooms){g.fillStyle=r.color;g.strokeStyle='#777b70';g.fillRect(f.x+r.x*scale,f.z+r.z*scale,r.w*scale,r.d*scale);g.strokeRect(f.x+r.x*scale,f.z+r.z*scale,r.w*scale,r.d*scale);g.fillStyle='#283c32';g.font='12px system-ui';g.fillText(r.name,f.x+r.x*scale+6,f.z+r.z*scale+15)}
  for(let o of p.objects){g.save();g.translate(f.x+o.x*scale,f.z+o.z*scale);g.rotate(o.rotation*Math.PI/180);g.fillStyle=o.color;g.fillRect(-o.w*scale/2,-o.d*scale/2,o.w*scale,o.d*scale);g.restore()}
 }
 _fallbackProject(o){const f=this._fallbackFrame;return f?{x:f.x+o.x*f.scale,y:f.z+o.z*f.scale}:null}
 _canControl(){return this._config?.controls===true&&!this._preview&&this._hass?.connected!==false&&typeof this._hass?.callService==='function'}
 _renderPanel(){
  if(!this._panel||!this._config)return;let p=this._panel;p.replaceChildren();let objs=this._config.project.objects.filter(o=>entityFor(this._config,o));
  if(!this._config.project.rooms.length&&!this._config.project.objects.length){p.append(el('p','Importez un fichier .raptorhome via l’éditeur de la carte.'));return}
  if(!objs.length){p.append(el('p','Aucune entité associée. Ouvrez les paramètres de la carte pour choisir vos appareils.'));return}
  let sel=el('select');sel.append(new Option('Choisir un appareil…',''));for(let o of objs)sel.append(new Option(o.name,o.id));sel.value=this._selected||'';sel.addEventListener('change',()=>{this._selected=sel.value||null;this._renderPanel();this._schedule()});p.append(field('Appareils du plan',sel));let o=objs.find(o=>o.id===this._selected);if(!o)return;
  const id=entityFor(this._config,o),s=this._hass?.connected===false?null:this._hass?.states?.[id];p.append(el('strong',o.name+' · '+stateLabel(this._hass,s)),el('small',id));let row=el('div');row.className='actions';let more=button('Détails',()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true})));more.disabled=!available(s)||!this._canControl();row.append(more);p.append(row);
  if(!this._canControl()||!available(s)){p.append(el('small',this._hass?.connected===false?'Connexion perdue — commandes désactivées.':'Commandes désactivées ou état indisponible.'));return}
  const add=(name,action,value)=>{let b=button(name,()=>this._act(o.id,action,value));b.disabled=this._pending||!actionFor(id,s,action,value);row.append(b)};
  const d=domain(id),cap=capability(s);
  if(['light','switch','fan','input_boolean'].includes(d)){add('Allumer','on');add('Éteindre','off')}
  if(d==='cover'){if(cap.features&1)add('Ouvrir','open');if(cap.features&8)add('Stop','stop');if(cap.features&2)add('Fermer','close')}
  const slider=(name,value,min,max,action)=>{let i=el('input');i.type='range';i.min=min;i.max=max;i.value=value;i.disabled=this._pending;i.addEventListener('change',()=>this._act(o.id,action,+i.value));p.append(field(name,i))};
  if(d==='light'&&cap.brightness)slider('Luminosité',Math.round(visualState(s).brightness),1,100,'brightness');
  if(d==='light'&&cap.color){let i=el('input');i.type='color';i.value=visualState(s).color;i.disabled=this._pending;i.addEventListener('change',()=>this._act(o.id,'color',i.value));p.append(field('Couleur',i))}
  if(d==='cover'&&(cap.features&4))slider('Ouverture %',visualState(s).position,0,100,'position');
 }
 async _act(objectId,action,value){
  if(!this._canControl()||this._pending)return;const o=this._config.project.objects.find(o=>o.id===objectId);if(!o)return;const id=entityFor(this._config,o),s=this._hass?.states?.[id],cmd=actionFor(id,s,action,value);if(!cmd)return;
  if(['switch','fan','input_boolean'].includes(domain(id))&&action==='off'&&!confirm('Confirmer la coupure de '+o.name+' ?'))return;
  this._pending=true;this._renderPanel();this._status.textContent='Commande en cours…';
  try{await this._hass.callService(...cmd);this._status.textContent='Commande envoyée — état affiché selon Home Assistant.'}catch(e){this._status.textContent='Commande refusée ou échouée.'}finally{this._pending=false;this._renderPanel()}
 }
}
class RaptorHomeEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._config=cleanConfig({});this._selected=null;this._filter='';this._error=''}
 set hass(h){const first=!this._hass;this._hass=h;if(first&&this.isConnected)this._render()}
 setConfig(raw){this._config=cleanConfig(raw);if(this.isConnected)this._render()}
 connectedCallback(){this._render()}
 _commit(){this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:copy(this._config)},bubbles:true,composed:true}));this._render()}
 _render(){
  const root=this.shadowRoot;root.replaceChildren(el('style',STYLE));let body=el('div');body.className='editor';root.append(body);
  let title=el('input');title.value=this._config.title;title.addEventListener('change',()=>{this._config.title=title.value;this._commit()});body.append(field('Titre',title));
  let file=el('input');file.type='file';file.accept='.raptorhome,.json';file.addEventListener('change',async()=>{try{let f=file.files[0];if(!f)return;if(f.size>2e6)throw Error('Fichier trop volumineux.');let project=safeProject(JSON.parse(await f.text())),old=this._config.bindings;this._config.project=project;this._config.bindings=Object.fromEntries(project.objects.filter(o=>own(old,o.id)).map(o=>[o.id,old[o.id]]));this._selected=null;this._error='';this._commit()}catch(e){this._error=e.message;this._render()}});body.append(field('Importer / mettre à jour le plan .raptorhome',file));
  body.append(el('small',this._config.project.name+' · '+this._config.project.objects.length+' objets. Les liaisons existantes suivent les identifiants des objets.'));
  if(this._error){let e=el('p',this._error);e.className='error';body.append(e)}
  let controls=el('input');controls.type='checkbox';controls.checked=this._config.controls;controls.addEventListener('change',()=>{this._config.controls=controls.checked;this._commit()});body.append(field('Autoriser les commandes tactiles (désactivées par défaut)',controls));
  let night=el('input');night.type='checkbox';night.checked=this._config.night;night.addEventListener('change',()=>{this._config.night=night.checked;this._commit()});body.append(field('Démarrer en mode nuit',night));
  let size=el('input');size.type='number';size.min=260;size.max=850;size.value=this._config.height;size.addEventListener('change',()=>{this._config.height=clamp(+size.value||460,260,850);this._commit()});body.append(field('Hauteur de la maquette (px)',size));
  body.append(el('h3','Associer un objet à une entité'));let select=el('select');select.append(new Option('Choisir un objet…',''));for(let o of this._config.project.objects)select.append(new Option(o.name+(entityFor(this._config,o)?' ✓':''),o.id));select.value=this._selected||'';select.addEventListener('change',()=>{this._selected=select.value||null;this._filter='';this._render()});body.append(field('Objet',select));let o=this._config.project.objects.find(o=>o.id===this._selected);if(!o)return;
  let search=el('input');search.placeholder='Filtrer par nom ou identifiant…';search.value=this._filter;let entities=el('select');let current=entityFor(this._config,o);
  const refreshList=()=>{entities.replaceChildren(new Option('Non associé',''));let all=Object.entries(this._hass?.states||{}).filter(([id,s])=>ENTITY_RE.test(id)&&(id+' '+(s.attributes?.friendly_name||'')).toLowerCase().includes(this._filter.toLowerCase())).sort(([a],[b])=>a.localeCompare(b)).slice(0,500);if(current&&!all.some(([id])=>id===current))all.unshift([current,this._hass?.states?.[current]||{}]);for(let [id,s] of all)entities.append(new Option((s.attributes?.friendly_name||id)+' — '+id,id));entities.value=current||''};search.addEventListener('input',()=>{this._filter=search.value;refreshList()});entities.addEventListener('change',()=>{let v=entities.value;if(v&&ENTITY_RE.test(v))this._config.bindings={...this._config.bindings,[o.id]:v};else this._config.bindings=Object.fromEntries(Object.entries(this._config.bindings).filter(([id])=>id!==o.id));this._commit()});refreshList();body.append(field('Rechercher une entité',search),field('Entité Home Assistant',entities));
  if(o.entity&&ENTITY_RE.test(o.entity)&&o.entity!==current){let b=button('Utiliser la suggestion : '+o.entity,()=>{this._config.bindings={...this._config.bindings,[o.id]:o.entity};this._commit()});b.disabled=!this._hass?.states?.[o.entity];body.append(b)}
 }
}
if(!customElements.get('raptor-home-design'))customElements.define('raptor-home-design',RaptorHomeCard);
if(!customElements.get('raptor-home-design-editor'))customElements.define('raptor-home-design-editor',RaptorHomeEditor);
if(typeof window!=='undefined'){window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type==='raptor-home-design'))window.customCards.push({type:'raptor-home-design',name:'Raptor Home Design',description:'Maquette 3D interactive importée depuis un fichier .raptorhome',preview:true})}
