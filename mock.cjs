const assert=require("node:assert/strict");
let toggle,update,photo=false,present=true;
Object.assign(global,{location:{pathname:"/example"},innerWidth:900,innerHeight:700,scrollY:0,
chrome:{runtime:{onMessage:{addListener(f){toggle=()=>f("toggleViewer",{},()=>{})}}}},
MutationObserver:class {constructor(fn){update=()=>fn([{type:"attributes"}])}observe(){}},
getComputedStyle:e=>e,requestAnimationFrame:f=>f()});
function element(parentElement,position="static"){return {parentElement,position,children:[],isConnected:true,
setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},matches(){return false},querySelector(){return null},
getBoundingClientRect(){return {width:900,height:700}},getClientRects(){return [{}]},contains(el){return el===this}}}
const html=element(null),body=element(html),main=element(body),wall=element(body,"fixed"),box=element(wall),other=element(body);
const portal=element(body),shade=element(body,'absolute'),nested=element(body,'fixed'),content=element(body,'fixed');
wall.parentElement=portal;portal.children=[wall];body.children=[portal,shade,main,content];
shade.childElementCount=2;shade.textContent='';nested.textContent='';content.textContent='Post';box.matches=s=>s.includes("dialog");box.querySelector=s=>s.startsWith("input");wall.contains=e=>e===box||e===wall;
global.document={elementsFromPoint:()=>[nested,main],documentElement:html,body,querySelectorAll(s){return s.startsWith('input')?(present?[{closest:()=>box}]:[]):s.startsWith('main')?[main]:photo?[box,other]:[box]}};
require("./viewer.js");
function check(on){
  for (const el of [shade,nested]) assert.equal(el["data-ppv"],on?"hide":undefined);
  assert.equal(content["data-ppv"],undefined);assert.equal(wall["data-ppv"],on?"hide":undefined);assert.equal(body["data-ppv"],on?"scroll":undefined)}
check(true);toggle();check(false);toggle();check(true);
present=false;update();check(false);present=true;update();check(true);
photo=true;update();check(false);photo=false;location.pathname="/login";update();check(false);
console.log("7 mock DOM checks passed");


