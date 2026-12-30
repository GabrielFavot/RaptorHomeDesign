const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
class Element{
 constructor(){this.children=[];this.style={};this.events={};this.classList={toggle(){}};this.isConnected=false}
 attachShadow(){return this.shadowRoot=new Element()}
 append(...a){this.children.push(...a)} replaceChildren(...a){this.children=a} insertBefore(a,b){this.children.splice(this.children.indexOf(b),0,a)}
 setAttribute(){} addEventListener(n,f){this.events[n]=f}
 dispatchEvent(e){this.lastEvent=e;return true} getBoundingClientRect(){return{width:800,height:500}}
 getContext(t){return t==='webgl'?gl:null}
}
let drawCount=0;const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,getAttribLocation:()=>0,drawArrays:(a,b,c)=>{drawCount=c},bufferData:(t,v)=>assert(v.every(Number.isFinite))},{get:(t,k)=>t[k]??(()=>{})});
const customElements={registry:{},get(n){return this.registry[n]},define(n,v){this.registry[n]=v}};
const context={console,HTMLElement:Element,customElements,window:{},Option:class{constructor(t,v){this.textContent=t;this.value=v}},CustomEvent:class{constructor(type,v){this.type=type;Object.assign(this,v)}},document:{createElement:n=>new(customElements.get(n)||Element)},requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{},confirm:()=>true,ResizeObserver:class{observe(){}disconnect(){}},devicePixelRatio:1};
vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/RaptorHomeDesign.js'),'utf8'),context);
(async()=>{await vm.runInContext(`
(async()=>{
 const p=fresh(),lamp=p.objects.find(o=>o.type==='lamp');lamp.entity='light.private_test';
 const s={state:'on',attributes:{brightness:128,rgb_color:[255,45,20],supported_color_modes:['rgb']}};
 p.annotations=[{id:'a',title:'Temperature',targetId:p.rooms[0].id,dx:0,dy:0,leader:false,rows:[{label:'Temperature',entity:'sensor.test',value:'22',unit:'°C'}]}];lamp.parts={shade:'#ff0000'};lamp.lightRange=4.2;
 const cfg=cleanConfig({project:p,bindings:{[lamp.id]:'light.test',junk:'switch.bad'},controls:true});
 if(cfg.project.annotations.length!==1||cfg.project.objects.find(o=>o.id===lamp.id).lightRange!==4.2)throw Error('new data stripped');if(Object.keys(cfg.bindings).length!==1)throw Error('invalid binding retained');
 if(entityFor(cleanConfig({project:p}),lamp)!==null)throw Error('suggestion auto-bound');
 if(cleanConfig({project:p}).controls)throw Error('controls enabled by default');
 if(visualState(s).color!=='#ff2d14')throw Error('RGB conversion failed');
 if(!visualState({state:'playing'},'media_player.demo').on||visualState({state:'off'},'media_player.demo').on||visualState({state:'unavailable'},'media_player.demo').on||visualState({state:'playing'},'sensor.demo').on)throw Error('screen state mapping');
 if(visualState({state:'unavailable'}).on)throw Error('unavailable light enabled');
 if(actionFor('script.bad',s,'on')!==null)throw Error('script execution allowed');
 if(actionFor('light.test',{state:'unknown'},'on')!==null)throw Error('unknown state allowed');
 if(actionFor('light.test',s,'brightness',120)[2].brightness_pct!==100)throw Error('brightness clamp failed');
 if(actionFor('light.test',s,'color','#112233')[2].rgb_color.join(',')!=='17,34,51')throw Error('RGB action failed');
 if(actionFor('cover.test',{state:'open',attributes:{supported_features:4}},'close')!==null)throw Error('unsupported cover action allowed');
 if(actionFor('cover.test',{state:'open',attributes:{supported_features:4}},'position',-5)[2].position!==0)throw Error('position clamp failed');
 const calls=[];let card=new RaptorHomeCard();card.setConfig(cfg);card.hass={connected:true,states:{'light.test':s},callService:async(...a)=>calls.push(a)};
 card.isConnected=true;card.connectedCallback();card._draw();
 if(calls.length)throw Error('automatic device command');
 await card._act(lamp.id,'off');if(calls.length!==1||calls[0][1]!=='turn_off')throw Error('expected command missing');
 card.preview=true;await card._act(lamp.id,'on');if(calls.length!==1)throw Error('preview command allowed');
 card.preview=false;card.hass={...card._hass,connected:false};await card._act(lamp.id,'on');if(calls.length!==1)throw Error('offline command allowed');
 card.disconnectedCallback();
 let ed=new RaptorHomeEditor();ed.setConfig(cfg);ed.hass={states:{'light.test':s}};ed.isConnected=true;ed.connectedCallback();ed._selected=lamp.id;ed._render();
 let invalid=copy(p);invalid.objects[0].w=-1;let rejected=false;try{safeProject(invalid)}catch{rejected=true}if(!rejected)throw Error('invalid project accepted');
})()`,context);assert(drawCount>0);console.log('PASS: card registration, import validation, shared WebGL mesh, RGB/cover capabilities, no automatic commands, read-only preview, disconnected protection, simulated explicit command and config UI (mock DOM/WebGL/HA)')})().catch(e=>{console.error(e);process.exit(1)});
