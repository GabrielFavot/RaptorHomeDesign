const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../editor/index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const elements=new Map(),noop=()=>{},ctx=new Proxy({}, {get:()=>noop});
function element(){return {classList:{toggle:noop},style:{},dataset:{},append:noop,setAttribute:noop,replaceChildren:noop,addEventListener:noop,getBoundingClientRect:()=>({width:1000,height:800,left:0,top:0}),getContext:t=>t==='webgl'?gl:ctx,click:noop}}
let drawCount=0;const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,getAttribLocation:()=>0,drawArrays:(a,b,c)=>{drawCount=c},bufferData:(target,v)=>assert(v.every(Number.isFinite))},{get:(t,k)=>t[k]??noop});
const context={console,document:{getElementById:id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id)},querySelectorAll:()=>[],createElement:element,createTextNode:v=>v,addEventListener:noop},ResizeObserver:class{observe(){}},devicePixelRatio:1,crypto:require('node:crypto').webcrypto,setTimeout,clearTimeout,Math,confirm:()=>true};
vm.createContext(context);vm.runInContext(src,context);vm.runInContext(`
if (!valid(model)) throw Error('demo schema invalid');
if (model.rooms.length!==3||model.objects.length!==18) throw Error('demo counts');
if (walls().length!==10) throw Error('unexpected derived wall count: '+walls().length);
if (model.openings.some(o=>!walls().some(w=>w.id===o.wallId))) throw Error('orphan opening');
scene(); if(verts.length<10000||!verts.every(Number.isFinite)) throw Error('invalid mesh');
checkpoint(); model.objects.push(obj('plant',1,1)); history(undoStack,redoStack);
if(model.objects.length!==18)throw Error('undo failed');history(redoStack,undoStack);
if(model.objects.length!==19)throw Error('redo failed');
if(!valid(JSON.parse(JSON.stringify(model))))throw Error('serialization failed');
let invalid=copy(model);invalid.objects[0].w=-1;if(valid(invalid))throw Error('invalid size accepted');
if(catalog.length!==34)throw Error('catalog count '+catalog.length);
if(parseEntities('light.salon invalid cover.volet light.salon').join(',')!=='cover.volet,light.salon')throw Error('entity list parsing');
if(parseEntities('[{"entity_id":"light.test"},{"entity_id":"bad"}]').length!==1)throw Error('entity JSON parsing');
let bound=copy(model);bound.objects[0].entity='light.salon';if(!valid(bound))throw Error('entity binding invalid');bound.objects[0].entity='<script>';if(valid(bound))throw Error('invalid entity accepted');
let r=model.rooms[0];r.wallColor='#aabbcc';r.floorMaterial='tile';if(!valid(model))throw Error('room materials invalid');
let lamp=model.objects.find(o=>o.type==='lamp');stateFor(lamp).on=true;stateFor(lamp).brightness=65;stateFor(lamp).color='#ff8844';nightMode=true;
for(let a of catalog){verts=[];furniture(obj(a[0],0,0));if(!verts.length||!verts.every(Number.isFinite))throw Error('bad furniture '+a[0])}
setMode('2d');
const oldCamera=JSON.stringify(planCamera),item=model.objects.find(o=>o.type==='sofa');
selected=item.id;let before=copy(item),rh=objectHandles(item,frame).find(h=>h.kind==='resize'&&h.sx===1&&h.sz===1);
beginTransform(rh,{x:rh.x,z:rh.z});let anchor=toWorld(before,-before.w/2,-before.d/2);transformAt({x:rh.x+.5,z:rh.z+.25},{shiftKey:false});let anchor2=toWorld(item,-item.w/2,-item.d/2);
if(Math.abs(item.w-(before.w+.55))>.26||Math.hypot(anchor.x-anchor2.x,anchor.z-anchor2.z)>.02)throw Error('resize anchor drift');
gesture=null;render();if(JSON.stringify(planCamera)!==oldCamera)throw Error('camera shifted during resize');
let rot=objectHandles(item,frame).find(h=>h.kind==='rotate');beginTransform(rot,rot);transformAt({x:item.x+1,z:item.z},{shiftKey:true});if(item.rotation!==90)throw Error('rotate handle failed '+item.rotation);gesture=null;
magnetEnabled=true;frame={s:100,dpr:1};gridStep=.25;let snapped=magneticPoint({x:4.54,z:2.17});if(snapped.x!==4.5||!snapGuides.length)throw Error('wall magnet failed');magnetEnabled=false;gridStep=0;let free=magneticPoint({x:4.54,z:2.17});if(free.x!==4.54||snapGuides.length)throw Error('magnet off failed');
gridStep=.25;magnetEnabled=true;let count=model.objects.length;placeObject('plant',{x:1.13,z:1.34});if(model.objects.length!==count+1||model.objects.at(-1).x!==1.25)throw Error('catalog drop failed');history(undoStack,redoStack);if(model.objects.length!==count)throw Error('undo drop failed');
setMode('3d');
`,context);assert(drawCount>0);console.log('PASS: demo, derived wall geometry, opening references, mesh data, all 34 models, entity lists and bindings, materials, simulation state, magnetic snapping, resize anchor, rotation, stable camera, catalog placement, undo/redo, validation, serialization (mocked DOM/WebGL)');
