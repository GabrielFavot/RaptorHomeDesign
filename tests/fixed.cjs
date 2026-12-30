const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
let webgl=0,paint=0,lightPaint=0;const g={strokeRect(){},fillText(){},translate(){},rotate(){},clearRect(){},drawImage(){paint++;if(this.globalCompositeOperation==='lighter')lightPaint++},fillRect(){},save(){},restore(){this.globalCompositeOperation='source-over'}};
class Element{constructor(){this.children=[];this.style={};this.events={};this.classList={toggle(){}};this.isConnected=false}attachShadow(){return this.shadowRoot=new Element()}append(...x){this.children.push(...x)}replaceChildren(...a){this.children=a}insertBefore(a,b){this.children.splice(this.children.indexOf(b),0,a)}setAttribute(){}addEventListener(n,f){this.events[n]=f}dispatchEvent(){return true}getBoundingClientRect(){return{width:800,height:500}}getContext(t){if(t==='webgl'){webgl++;return null}if(t==='2d')return g}}
const customElements={registry:{},get(n){return this.registry[n]},define(n,v){this.registry[n]=v}};
const context={console,HTMLElement:Element,customElements,window:{},Option:class{constructor(t,v){this.textContent=t;this.value=v}},CustomEvent:class{},document:{createElement:n=>new(customElements.get(n)||Element)},requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{},confirm:()=>true,ResizeObserver:class{observe(){}disconnect(){}},devicePixelRatio:1,Image:class{set src(s){this.naturalWidth=s.includes('img-1.png')||s.includes('img-2.png')?800:10;this.naturalHeight=s.includes('img-1.png')||s.includes('img-2.png')?600:10;this.onload?.()}},clearTimeout,setTimeout};
vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/RaptorHomeDesign.js'),'utf8'),context);
vm.runInContext(`
const project=fresh(),lamp=project.objects.find(o=>o.type==='lamp'),shutter=obj('shutter',1,1);project.objects.push(shutter);
const prefix='/local/raptorhome-test/',crop={x:10,y:15,w:10,h:10,src:prefix+'img-3.png'};
const view=i=>({angle:i*Math.PI/2,base:{day:prefix+'img-1.png',night:prefix+'img-2.png'},anchors:[{id:lamp.id,x:.4,y:.5},{id:shutter.id,x:.6,y:.4}],layers:[{id:lamp.id,kind:'light',day:{100:crop},night:{100:crop}},{id:shutter.id,kind:'cover',day:{0:crop,25:crop,50:crop,75:crop},night:{0:crop,25:crop,50:crop,75:crop}}]});
project.fixedView={version:1,width:800,height:600,views:Array.from({length:4},(_,i)=>view(i))};
const cfg=cleanConfig({project,renderMode:'fixed',bindings:{[lamp.id]:'light.test',[shutter.id]:'cover.test'},additionalFloors:[{project:fresh(),floorName:'Étage 1'}]});
if(cfg.project.fixedView.views.length!==4||cfg.additionalFloors.length!==1)throw Error('views/floors stripped');
if(fixedLevel(cfg.project.fixedView.views[0].layers[1],'day',{available:true,position:100})!==null)throw Error('open cover should use base');
if(!fixedLevel(cfg.project.fixedView.views[0].layers[1],'day',{available:true,position:40}))throw Error('cover layer missing');
if(fixedLevel(cfg.project.fixedView.views[0].layers[0],'day',{available:false,on:true})!==null)throw Error('unavailable state lit');
const card=new RaptorHomeCard();card.setConfig(cfg);card.hass={connected:true,states:{'light.test':{state:'on',attributes:{brightness:128,rgb_color:[255,180,90]}},'cover.test':{state:'closed',attributes:{current_position:0}}}};
card.isConnected=true;card.connectedCallback();card._draw();
if(card._actualMode!=='fixed'||card._renderer!==null)throw Error('fixed mode uses WebGL');
if(card._markers.children.length!==2)throw Error('markers on fixed view missing');
card._turn(1);card._draw();if(card._fixedIndex!==1)throw Error('quarter-turn failed');
card._turn(-1);card._turn(-1);card._draw();if(card._fixedIndex!==3)throw Error('rotation wrap failed');
card._selectFloor(1);card._draw();if(card._config.floorName!=='Étage 1'||card._actualMode!=='plan')throw Error('floor selection / fallback failed');
card._selectFloor(0);card._draw();if(card._actualMode!=='fixed'||card._fixedIndex!==0)throw Error('return to floor failed');
let invalid=copy(project);invalid.fixedView.views[0].base.day='https://invalid.example/a.png';let rejected=false;try{safeProject(invalid)}catch{rejected=true}if(!rejected)throw Error('external URL allowed');
card.disconnectedCallback();
`,context);
assert.equal(webgl,0,'fixed mode must not request WebGL');assert(paint>0&&lightPaint>0,'PNG layers not composited');
console.log('PASS: fixed image mode, four-view rotation, light/cover compositing, markers, separate floors, URL validation, zero WebGL calls (mocked Canvas/DOM)');
