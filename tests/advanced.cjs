const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const customElements={registry:{},get(n){return this.registry[n]},define(n,v){this.registry[n]=v}};
const ctx={console,HTMLElement:class{},customElements,window:{}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/RaptorHomeDesign.js'),'utf8'),ctx);
vm.runInContext(`
const check=(x,m)=>{if(!x)throw Error(m)};
const p=fresh(),f=obj('americanfridge',1,1),person=obj('person_child',2,2),button1=obj('control_button',2,1),spot=obj('spot',1,2);
person.presenceEntities=['person.demo_a','person.demo_b'];person.presenceRule='one';
button1.controlEntities=['light.demo_b','light.demo_a'];spot.modelVisible=false;spot.lightEffect=true;spot.showMarker=false;
p.objects.push(f,person,button1,spot);const cfg=cleanConfig({type:'custom:raptor-home-design-v15',project:p,bindings:{[f.id]:'binary_sensor.demo_fridge',[button1.id]:'light.demo_a',[spot.id]:'light.demo_spot'}});
const h={connected:true,states:{'binary_sensor.demo_fridge':{state:'on'},'person.demo_a':{state:'home'},'person.demo_b':{state:'not_home'},'light.demo_a':{state:'off'},'light.demo_b':{state:'on'},'light.demo_spot':{state:'on'}}};
check(cfg.type==='custom:raptor-home-design-v15','version alias lost');
check(customElements.get('raptor-home-design-v15')&&customElements.get('raptor-home-design-v15-editor'),'version aliases absent');
check(entitiesFor(cfg,button1).length===2,'duplicate group command');
check(objectVisual(button1,cfg,h).on,'group visual status');
check(objectVisual(f,cfg,h).on,'fridge contact');
check(objectVisual(person,cfg,h).on,'one present');
h.states['person.demo_b'].state='unknown';check(!objectVisual(person,cfg,h).on,'unknown presence must not imply exactly one');
check(layerKind(spot)==='light','hidden lamp must still have light layer');
check(cfg.project.objects.find(o=>o.id===spot.id).modelVisible===false,'hidden body lost');
check(historyValue([{last_changed:'2026-01-01T00:00:00Z',state:'20'},{last_changed:'2026-01-01T00:30:00Z',state:'40'}],new Date('2026-01-01T00:00:00Z'),new Date('2026-01-01T01:00:00Z'),'power')===30,'weighted history mean');
`,ctx);
if(process.argv[2]){ctx.input=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));vm.runInContext("safeProject(input);",ctx)}
console.log('PASS: version isolation, grouped controls, fridge contact, presence rules, hidden illuminator, weighted history, optional real fixed project validation');
