// Home Assistant dashboard card, no backend access or credentials.
const ENTITY_RE=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function safeProject(input){
 if(!valid(input))throw Error('Projet .raptorhome invalide (schéma 1 attendu).');
 if(input.rooms.reduce((n,r)=>n+r.w*r.d,0)>1500)throw Error('Plan trop grand pour cette alpha (1500 m²).');
 if(input.objects.some(o=>o.w>30||o.d>30||o.h>10))throw Error('Dimensions de meuble trop grandes.');
 const select=(items,keys)=>items.map(o=>Object.fromEntries(keys.filter(k=>own(o,k)).map(k=>[k,o[k]])));
 return {schemaVersion:1,units:'m',name:input.name,rooms:select(input.rooms,['id','name','x','z','w','d','color','wallColor','floorMaterial','autoWalls']),walls:select(input.walls,['id','x1','z1','x2','z2','height','thickness']),openings:select(input.openings,['id','wallId','kind','t','width','sillHeight','windowHeight','sillOverhang','sillThickness','sillColor']),objects:select(input.objects,['id','type','name','x','z','w','d','h','rotation','color','elevation','entity','parts','lightRange','visible']),wallOptions:copy(input.wallOptions||{}),wallThickness:copy(input.wallThickness||{}),wallThicknessOverrides:copy(input.wallThicknessOverrides||{}),annotations:(input.annotations||[]).map(a=>({id:a.id,title:a.title.slice(0,100),targetId:a.targetId,dx:clamp(a.dx,-800,800),dy:clamp(a.dy,-800,800),leader:a.leader===true,visible:a.visible!==false,rows:a.rows.map(r=>({label:r.label.slice(0,100),entity:ENTITY_RE.test(r.entity)?r.entity:'',value:r.value.slice(0,100),unit:r.unit.slice(0,20)}))}))};
}
function cleanConfig(c){
 const project=safeProject(c.project||fresh(false));
 const bindings=Object.fromEntries(project.objects.flatMap(o=>{const v=c.bindings&&own(c.bindings,o.id)?c.bindings[o.id]:null;return typeof v==='string'&&ENTITY_RE.test(v)?[[o.id,v]]:[]}));
 return{type:'custom:raptor-home-design',project,bindings,title:typeof c.title==='string'?c.title.slice(0,100):project.name,controls:c.controls===true,night:c.night===true,angle:Number.isFinite(c.angle)?c.angle:(project.objects.some(o=>o.type==='creator_wall')?3*Math.PI/4:-Math.PI/4),height:Number.isFinite(c.height)?clamp(c.height,260,850):460};
}
function entityFor(config,o){return config.bindings&&own(config.bindings,o.id)?config.bindings[o.id]:null}
function domain(id){return id?.split('.')[0]||''}
function available(s){return !!s&&!['unavailable','unknown'].includes(s.state)}
function colorHex(a){if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))return '#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');return '#ffd49a'}
function visualState(s,id=s?.entity_id){
 const a=s?.attributes||{},ok=available(s),raw=a.current_position;
 return {on:ok&&(s.state==='on'||domain(id)==='media_player'&&['playing','paused','idle','buffering'].includes(s.state)),brightness:Number.isFinite(a.brightness)?clamp(a.brightness/255*100,0,100):100,color:colorHex(a.rgb_color),position:ok&&Number.isFinite(raw)?clamp(raw,0,100):ok&&s.state==='closed'?0:ok&&s.state==='open'?100:45};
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
.stage{position:relative;background:radial-gradient(ellipse at 50% 40%,#f6f3e7,#d9e3d6);overflow:hidden}.stage.night{background:radial-gradient(ellipse at 50% 40%,#4c6076,#222d40)}canvas{display:block;width:100%;height:100%;touch-action:pan-y}.markers{position:absolute;inset:0;pointer-events:none}.marker{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;border:2px solid #fff;box-shadow:0 2px 6px #0005;background:#34483e;color:white;border-radius:50%;min-width:32px;min-height:32px;padding:3px;font-size:15px}.marker.on{background:#e2af3e;color:#292b20}.marker.bad{background:#788184}.marker.selected{outline:3px solid #6fbd91}.readout{position:absolute;transform:translate(-50%,-50%);background:#fffffff0;color:#253f34;box-shadow:0 3px 12px #20352d33;border:1px solid #aebfb0;border-radius:8px;padding:7px 10px;min-width:100px;max-width:210px;font-size:12px}.readout strong{display:block}.readout-row{display:flex;justify-content:space-between;gap:12px}.leader{position:absolute;height:2px;background:#486f58;transform-origin:0 50%}.leader:before{content:'';position:absolute;left:0;top:-3px;border-right:7px solid #486f58;border-top:4px solid transparent;border-bottom:4px solid transparent}.notice{padding:10px 14px;font-size:12px}.panel{padding:12px 14px;border-top:1px solid var(--divider-color,#d7dfd1);display:grid;gap:8px}label{display:grid;gap:5px;font-size:13px}select,input:not([type=checkbox]){width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--divider-color,#d7dfd1);border-radius:7px;background:var(--card-background-color,#fff)}input[type=range]{accent-color:#5a8b6c;padding:0}input[type=color]{height:40px;padding:4px}p{margin:0}.error{color:var(--error-color,#b04938)}.editor{display:grid;gap:12px;padding:12px}.editor h3{margin:6px 0 0}.editor input[type=file]{font-size:12px}.editor button{justify-self:start}
`;
class RaptorHomeCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._view={angle:-Math.PI/4,zoom:1,night:false,fullWalls:false};this._selected=null;this._showInfo=true;this._pending=false;this._signature='';this._preview=false}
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
  actions.append(button('↶',()=>{this._view.angle-=Math.PI/2;this._schedule()}),button('↷',()=>{this._view.angle+=Math.PI/2;this._schedule()}),button('−',()=>{this._view.zoom=clamp(this._view.zoom/1.2,.4,3);this._schedule()}),button('+',()=>{this._view.zoom=clamp(this._view.zoom*1.2,.4,3);this._schedule()}),button('Centrer',()=>{this._view.zoom=1;this._view.angle=this._config.angle;this._schedule()}),button('Jour / Nuit',()=>{this._view.night=!this._view.night;this._schedule()}),button('Infos',()=>{this._showInfo=!this._showInfo;this._schedule()}));
  head.append(left,actions);this._stage=el('div');this._stage.className='stage';this._stage.style.height=this._config.height+'px';this._canvas=el('canvas');this._canvas.setAttribute('aria-label','Maquette interactive');this._markers=el('div');this._markers.className='markers';this._stage.append(this._canvas,this._markers);this._panel=el('div');this._panel.className='panel';this._status=el('div');this._status.className='notice';this._status.setAttribute('role','status');card.append(head,this._stage,this._panel,this._status);root.append(style,card);this._fallback=null;
  try{this._renderer=createRenderer(this._canvas)}catch{this._renderer=null}
  let drag=null;this._canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,a:this._view.angle};this._canvas.setPointerCapture?.(e.pointerId)});this._canvas.addEventListener('pointermove',e=>{if(drag&&Math.abs(e.clientX-drag.x)>4){this._view.angle=drag.a+(e.clientX-drag.x)*.012;this._schedule()}});for(const n of ['pointerup','pointercancel'])this._canvas.addEventListener(n,()=>drag=null);
  if(typeof ResizeObserver==='function'){this._resize=new ResizeObserver(()=>this._schedule());this._resize.observe(this._stage)}
  this._renderPanel();this._sync(true);
 }
 _sync(force=false){
  if(!this._canvas)return;const p=this._config.project,connected=this._hass?.connected!==false;const states=p.objects.map(o=>{let id=entityFor(this._config,o),s=connected&&id?this._hass?.states?.[id]:null;return [o.id,id,s?.state,s?.attributes]});
  const readouts=(p.annotations||[]).flatMap(a=>a.rows.map(r=>[r.entity,connected?this._hass?.states?.[r.entity]?.state:null]));let sig=JSON.stringify([states,readouts]);if(force||sig!==this._signature){this._signature=sig;this._renderPanel();this._schedule()}
 }
 _schedule(){if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=null;if(this.isConnected)this._draw()})}
 _draw(){
  const p=this._config.project,states=Object.create(null),bound=p.objects.filter(o=>o.visible!==false&&entityFor(this._config,o));for(let o of bound)states[o.id]=visualState(this._hass?.connected===false?null:this._hass?.states?.[entityFor(this._config,o)],entityFor(this._config,o));
  this._stage.classList.toggle('night',this._view.night);this._summary.textContent=p.rooms.length+' pièce(s) · '+bound.length+' entité(s) associée(s)';
  let rendered=false;try{rendered=!!this._renderer?.draw(p,states,this._view)}catch{rendered=false}
  if(!rendered){this._fallbackDraw(p);this._status.textContent='Vue 2D de secours · WebGL indisponible.'}
  this._markers.replaceChildren();
  for(let o of bound){let s=this._hass?.connected===false?null:this._hass?.states?.[entityFor(this._config,o)],pt=rendered?this._renderer.project(o):this._fallbackProject(o);if(!pt)continue;let d=domain(entityFor(this._config,o)),icon=({light:'✦',cover:'▤',climate:'♨',vacuum:'⦿',sensor:'ℹ',switch:'⏻',binary_sensor:'ℹ'})[d]||'•';let b=button(icon,()=>{this._selected=o.id;this._renderPanel();this._schedule()});b.className='marker'+(visualState(s,entityFor(this._config,o)).on?' on':'')+(!available(s)?' bad':'')+(o.id===this._selected?' selected':'');b.title=o.name+' · '+stateLabel(this._hass,s);b.setAttribute('aria-label',b.title);b.style.left=pt.x+'px';b.style.top=pt.y+'px';this._markers.append(b)}
  if(this._showInfo)for(let a of p.annotations||[]){if(a.visible===false)continue;let room=p.rooms.find(r=>r.id===a.targetId),obj=p.objects.find(o=>o.id===a.targetId);if(!room&&!obj||obj?.visible===false)continue;let anchor=room?{x:room.x+room.w/2,z:room.z+room.d/2,h:0,elevation:.25,type:'rug'}:obj,pt=rendered?this._renderer.project(anchor):this._fallbackProject(anchor);if(!pt)continue;let x=pt.x+a.dx,y=pt.y+a.dy;if(a.leader){let line=el('div');line.className='leader';line.style.left=pt.x+'px';line.style.top=pt.y+'px';line.style.width=Math.hypot(a.dx,a.dy)+'px';line.style.transform='rotate('+Math.atan2(a.dy,a.dx)+'rad)';this._markers.append(line)}let card=el('div');card.className='readout';card.style.left=x+'px';card.style.top=y+'px';if(a.title)card.append(el('strong',a.title));for(let r of a.rows){let row=el('div');row.className='readout-row';let st=this._hass?.connected===false?null:this._hass?.states?.[r.entity];let value=r.entity?(available(st)?stateLabel(this._hass,st):stateLabel(this._hass,st)):'—';row.append(el('span',r.label),el('b',value));card.append(row)}this._markers.append(card)}
 }
 _fallbackDraw(p){
  if(!this._fallback){this._fallback=el('canvas');this._stage.insertBefore(this._fallback,this._markers);this._canvas.style.display='none'}const c=this._fallback,r=this._stage.getBoundingClientRect();c.width=Math.max(1,Math.round(r.width));c.height=Math.max(1,Math.round(r.height));let g=c.getContext('2d');if(!g)return;let xs=p.rooms.flatMap(v=>[v.x,v.x+v.w]).concat(p.objects.map(v=>v.x)),zs=p.rooms.flatMap(v=>[v.z,v.z+v.d]).concat(p.objects.map(v=>v.z));let lx=Math.min(0,...xs),lz=Math.min(0,...zs),hx=Math.max(1,...xs),hz=Math.max(1,...zs),scale=Math.min((c.width-35)/Math.max(1,hx-lx),(c.height-35)/Math.max(1,hz-lz));this._fallbackFrame={scale,x:c.width/2-(lx+hx)/2*scale,z:c.height/2-(lz+hz)/2*scale};let f=this._fallbackFrame;
  g.clearRect(0,0,c.width,c.height);for(let r of p.rooms){g.fillStyle=r.color;g.strokeStyle='#777b70';g.fillRect(f.x+r.x*scale,f.z+r.z*scale,r.w*scale,r.d*scale);g.strokeRect(f.x+r.x*scale,f.z+r.z*scale,r.w*scale,r.d*scale);g.fillStyle='#283c32';g.font='12px system-ui';g.fillText(r.name,f.x+r.x*scale+6,f.z+r.z*scale+15)}
  for(let o of p.objects){g.save();g.translate(f.x+o.x*scale,f.z+o.z*scale);g.rotate(o.rotation*Math.PI/180);g.fillStyle=o.color;g.fillRect(-o.w*scale/2,-o.d*scale/2,o.w*scale,o.d*scale);g.restore()}
 }
 _fallbackProject(o){const f=this._fallbackFrame;return f?{x:f.x+o.x*f.scale,y:f.z+o.z*f.scale}:null}
 _canControl(){return this._config?.controls===true&&!this._preview&&this._hass?.connected!==false&&typeof this._hass?.callService==='function'}
 _renderPanel(){
  if(!this._panel||!this._config)return;let p=this._panel;p.replaceChildren();let objs=this._config.project.objects.filter(o=>o.visible!==false&&entityFor(this._config,o));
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
  if(!this._canControl()||this._pending)return;const o=this._config.project.objects.find(o=>o.id===objectId);if(!o||o.visible===false)return;const id=entityFor(this._config,o),s=this._hass?.states?.[id],cmd=actionFor(id,s,action,value);if(!cmd)return;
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
