const query=document.querySelector('#query');
const rows=[...document.querySelectorAll('.row')];
const buttons=[...document.querySelectorAll('[data-filter]')];
function apply(){
 const terms=query.value.toLowerCase().trim().split(/\s+/);
 const category=buttons.find(b=>b.getAttribute('aria-pressed')==='true').dataset.filter;
 let total=0;
 for(const row of rows){
  row.hidden=!!((category && row.dataset.kind!==category)||!terms.every(t=>(row.textContent+' '+(row.dataset.terms||'')).toLowerCase().includes(t)));
  if(!row.hidden) total++;
 }
 document.querySelector('#empty').hidden=total>0;
 document.querySelector('#count').textContent=total+' of '+rows.length+' episodes';
}
buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));apply()});
query.oninput=apply;
document.querySelector('#reset').onclick=()=>{query.value='';buttons[0].click();query.focus()};
apply();
