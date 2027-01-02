/* Journal of His Faithfulness: title-bar Save and review presets */
(() => {
  const $ = id => document.getElementById(id);
  const header=document.querySelector('header');
  if(!header)return;
  // Remove the small eyebrow label, but preserve the app title.
  header.querySelectorAll('small').forEach(x=>{if(x.textContent.trim().toLowerCase()==='personal journal')x.remove()});
  const h1=header.querySelector('h1');if(h1)h1.textContent='Journal of His Faithfulness';
  document.title='Journal of His Faithfulness';
  const status=$('status');
  const button=document.createElement('button');button.type='button';button.className='primary journal-header-save';button.textContent='Save';button.setAttribute('aria-label','Save current journal screen');
  if(status)header.insertBefore(button,status);else header.append(button);
  const saveFor=id=>{
    if(id==='today')return $('save');
    if(!['morning','distress'].includes(id))return null;
    return [...($(id)?.querySelectorAll('button')||[])].find(b=>b.textContent.trim()==='Save '+id.charAt(0).toUpperCase()+id.slice(1));
  };
  const activeScreen=()=>[...document.querySelectorAll('section')].find(s=>!s.hidden)?.id||'today';
  const refreshSave=()=>{
    const id=activeScreen(),target=saveFor(id);
    button.hidden=!target;
    document.querySelectorAll('.journal-screen-bar button').forEach(b=>{if(b!==button&&b.dataset.stickyMoved==='1')b.classList.add('journal-original-save')});
  };
  button.addEventListener('click',()=>{const target=saveFor(activeScreen());if(target)target.click()});
  document.querySelectorAll('nav [data-tab]').forEach(b=>b.addEventListener('click',()=>setTimeout(refreshSave,0)));
  refreshSave();
  // Calendar-quarter and year presets. Dates use local calendar, not UTC.
  const review=$('review'),from=$('from'),to=$('to'),filter=$('filter');
  if(review&&from&&to&&filter){
    const group=document.createElement('div');group.className='journal-review-presets';group.setAttribute('role','group');group.setAttribute('aria-label','Review date presets');
    const iso=(y,m,d)=>`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const lastOfMonth=(y,m)=>new Date(y,m,0).getDate();
    const range=kind=>{
      const now=new Date(),y=now.getFullYear(),q=Math.floor(now.getMonth()/3);
      if(kind==='This Quarter'){const m=q*3+1;return [iso(y,m,1),iso(y,m+2,lastOfMonth(y,m+2))]}
      if(kind==='Last Quarter'){let yy=y,qq=q-1;if(qq<0){qq=3;yy--}const m=qq*3+1;return [iso(yy,m,1),iso(yy,m+2,lastOfMonth(yy,m+2))]}
      if(kind==='This Year')return [iso(y,1,1),iso(y,12,31)];
      return [iso(y-1,1,1),iso(y-1,12,31)];
    };
    for(const name of ['This Quarter','This Year','Last Quarter','Last Year']){
      const b=document.createElement('button');b.type='button';b.textContent=name;
      b.addEventListener('click',()=>{const [a,z]=range(name);from.value=a;to.value=z;filter.click();group.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
      b.setAttribute('aria-pressed','false');group.append(b);
    }
    const card=review.querySelector('.card');if(card)review.insertBefore(group,card);else review.append(group);
  }
  const css=document.createElement('style');css.textContent=`
    header{display:flex;align-items:center;justify-content:space-between;gap:8px}
    header>div:first-child{flex:1;min-width:0}
    header h1{white-space:nowrap;font-size:clamp(13px,3.5vw,32px);line-height:1.1;margin:0;letter-spacing:-.035em}
    .journal-header-save{flex-shrink:0;padding:8px 12px;font-size:13px}
    .journal-header-save[hidden]{display:none}
    .journal-original-save{display:none!important}
    .journal-review-presets{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
    .journal-review-presets button{padding:9px 12px;font-size:13px}
    .journal-review-presets button[aria-pressed="true"]{background:#245a54;color:white}
    @media(max-width:420px){header h1{font-size:clamp(12px,3.3vw,17px)}.journal-header-save{padding:7px 9px;font-size:12px}#status{font-size:9px;padding:4px 5px}}
  `;document.head.append(css);
})();
