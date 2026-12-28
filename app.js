'use strict';
const $=id=>document.getElementById(id);
const fmt=(n,d=0)=>n.toFixed(d).replace('.',',');
const wave=$('wave');
let art='<defs><linearGradient id="l"><stop stop-color="#081940" stop-opacity="0"/><stop offset=".29" stop-color="#225aff"/><stop offset=".64" stop-color="#418dff"/><stop offset="1" stop-color="#82eeff"/></linearGradient></defs>';
for(let i=0;i<60;i++){
 const v=i/59;
 art+='<path d="M0 '+(270-v*90)+' C190 '+(168+v*300)+' 260 '+(395-340*v)+' 454 '+(218+v*95)+' S690 '+(108+v*425)+' 810 '+(-75+v*370)+'" stroke="url(#l)" opacity="'+(.98-.55*v)+'" stroke-width="1.5" fill="none"/>';
}
wave.innerHTML=art;
function tabs(selector,fn){
 const buttons=document.querySelectorAll(selector+' .tabs button');
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(i)});
}
const months=['Июнь','Июль','Август'];
let month=2;
function flow(i){
 month=i;
 const [w,h]=model.flow[i];
 $('warm').textContent=w;$('hot').textContent=h;
 $('ratio').textContent=months[i]+' — на одну горячую заявку приходится '+fmt(w/h,1)+' тёплого контакта. За лето поток тёплых контактов вырос на 91,3%, горячих заявок — вдвое.';
 plot();
}
function plot(){
 const width=$('graph').clientWidth, height=$('graph').clientHeight;
 const span=(width-32)/3,b=Math.min(42,span*.29),bottom=height-32;
 let svg='<svg aria-hidden="true">';
 const label=(x,y,n,c='#566781',size=13,weight=400)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+c+'">'+n+'</text>';
 for(let k=0;k<=200;k+=50){
 const y=bottom-k*(bottom-14)/200;
 svg+='<path d="M32 '+y+'H'+width+'" stroke="#e0e6f0" stroke-dasharray="'+(k?'3 4':'none')+'"/>'+label(13,y+4,k);
 }
 model.flow.forEach((items,i)=>{
 const mid=32+span*(i+.5);
 svg+=label(mid,bottom+23,months[i],i===month?'#2556ed':'#57637b',14,i===month?700:400);
 items.forEach((n,j)=>{
 const x=mid+(j?1:-1)*(b/2+3),y=bottom-n*(bottom-14)/200;
 svg+='<rect x="'+(x-b/2)+'" y="'+y+'" width="'+b+'" height="'+(bottom-y)+'" rx="3" fill="'+(j?'#ee7131':'#2958eb')+'" opacity="'+(i===month?1:.45)+'"/>';
 svg+=label(x,y-7,n,'#172541',14,700);
 });
 });
 $('graph').innerHTML=svg+'</svg>';
}
tabs('#flow',flow);flow(2);
new ResizeObserver(plot).observe($('graph'));
const stages=['Обращения','Начали диалог','Оформили заказ или внесли деньги','Оплатили полностью за 14 дней'];
function funnel(i){
 $('population').textContent='Из 100 '+(i?'горячих заявок':'тёплых контактов')+' за весь период';
 $('stages').innerHTML=model.funnel[i].map((n,j)=>'<div class="speedrow"><span>'+stages[j]+'</span><b>'+n+'%</b></div><div class="track"><i style="width:'+n+'%;background:'+(i?'#e56b2c':'#2958eb')+'"></i></div>').join('');
}
tabs('#funnel',funnel);funnel(0);
const shift=$('shift');
function staff(){
 const n=Number(shift.value),v=model.calc(n);
 $('num').value=n;shift.style.setProperty('--progress',((n-4)*10)+'%');
 $('minus').disabled=n===4;$('plus').disabled=n===14;
 $('load').textContent=fmt(v.hours,2)+' ч';
 $('marginLabel').textContent=v.delta<0?'Не хватает за день':'Запас за день';
 $('margin').textContent=Math.abs(v.delta)+' ч';
 $('base').textContent=v.base+' чел.';$('buffer').textContent=v.reserve+' чел.';
 $('status').textContent=v.status;$('status').dataset.state=n<7?'low':n>7?'high':'ok';
 $('method').textContent='В выбранном сценарии '+n+' × 7 = '+(7*n)+' выходов в неделю. При пяти сменах на человека потребуется '+v.base+' чел., при шести — '+v.six+' чел. Штат округляем вверх.';
 $('choice').textContent='Ваш сценарий — '+n+' в смене. '+(v.delta<0?'Не хватает '+(-v.delta)+' ч в день. Увеличьте смену минимум до 7 человек.':'Запас за день — '+v.delta+' ч. При 5/2 потребуется '+v.base+' чел., с резервом — '+v.reserve+'.');
}
shift.oninput=staff;
$('minus').onclick=()=>{shift.stepDown();staff()};
$('plus').onclick=()=>{shift.stepUp();staff()};
staff();
$('advice').onclick=()=>$('rec').showModal();
document.querySelector('.close').onclick=()=>$('rec').close();
$('rec').onclick=e=>{if(e.target===$('rec'))$('rec').close()};
