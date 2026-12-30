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
setMode('2d'); setMode('3d');
`,context);assert(drawCount>0);console.log('PASS: demo, derived wall geometry, opening references, mesh data, all 34 models, entity lists and bindings, materials, simulation state, undo/redo, validation, serialization (mocked DOM/WebGL)');
