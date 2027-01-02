/* Journal of His Faithfulness: layout and sleep upgrade */
(() => {
  const $ = id => document.getElementById(id);
  const fieldsToAdd = ['timeSleep','timeUp'];
  for (const f of fieldsToAdd) if (!fields.includes(f)) fields.push(f);
  const title = document.querySelector('header h1');
  if (title) title.textContent = 'Journal of His Faithfulness';
  document.title = 'Journal of His Faithfulness';
  const makeTime = (id, caption) => {
    const label = document.createElement('label'); label.textContent = caption;
    const input = document.createElement('input'); input.type='time'; input.id=id; input.setAttribute('aria-label',caption);
    label.append(input); return {label,input};
  };
  const sleep=makeTime('timeSleep','Time to Sleep');
  const daySlider=$('mood');
  if(daySlider){const label=daySlider.closest('label'); if(label) label.after(sleep.label);}
  const up=makeTime('timeUp','Time Up');
  const result=document.createElement('p');result.id='sleepDuration';result.className='hint';result.setAttribute('aria-live','polite');
  const morning=$('morning');
  if(morning){const card=morning.querySelector('.card'); if(card){card.prepend(result);card.prepend(up.label);}}
  // Also show Time Up in the combined Today screen.
  const todayUp=makeTime('timeUpToday','Time Up');
  const morningHeading=[...document.querySelectorAll('#today h3')].find(x=>x.textContent.trim()==='Morning');
  if(morningHeading)morningHeading.after(todayUp.label);
  const dateValue=()=> $('date')?.value;
  const previousDay=d=>{const [y,m,day]=d.split('-').map(Number);const x=new Date(y,m-1,day-1);return [x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-')};
  const formatDuration=mins=>`${(mins/60).toFixed(1)} hours`;
  const updateDuration=()=>{
    const d=dateValue(), prior=d?entries[previousDay(d)]:null, bedtime=prior?.timeSleep||'', wake=up.input.value;
    if(!bedtime||!wake){result.textContent='Time at Sleep: enter yesterday’s Time to Sleep and today’s Time Up.';return;}
    const [bh,bm]=bedtime.split(':').map(Number),[wh,wm]=wake.split(':').map(Number);
    if([bh,bm,wh,wm].some(x=>!Number.isFinite(x))){result.textContent='Time at Sleep: invalid time.';return;}
    // A bedtime before noon is interpreted as after midnight of the wake-up day.
    const start=bh*60+bm+(bh<12?1440:0),end=1440+wh*60+wm;
    const minutes=end-start;
    result.textContent=minutes>=0&&minutes<=1440?'Time at Sleep: '+formatDuration(minutes):'Time at Sleep: check the entered times.';
  };
  const hydrate=()=>{
    const e=entries[dateValue()]||{};
    sleep.input.value=e.timeSleep||'';up.input.value=e.timeUp||'';todayUp.input.value=e.timeUp||'';
    updateDuration();
  };
  const markDirty=()=>{dirty=true;if($('saved'))$('saved').textContent='Unsaved changes'};
  sleep.input.addEventListener('input',()=>{markDirty();updateDuration()});
  up.input.addEventListener('input',()=>{todayUp.input.value=up.input.value;markDirty();updateDuration()});
  todayUp.input.addEventListener('input',()=>{up.input.value=todayUp.input.value;markDirty();updateDuration()});
  // Save() and load() from the existing app use the fields array, so timeUpToday mirrors timeUp.
  $('date')?.addEventListener('change',()=>setTimeout(hydrate,0));
  hydrate();
  // Keep a screen's heading and its Save button together in a sticky toolbar.
  const moveSave=(screenId, button)=>{
    const screen=$(screenId);if(!screen||!button||button.dataset.stickyMoved)return;
    const h=screen.querySelector('h2');if(!h)return;
    const bar=document.createElement('div');bar.className='journal-screen-bar';
    h.parentNode.insertBefore(bar,h);bar.append(h,button);button.dataset.stickyMoved='1';
  };
  moveSave('today',$('save'));
  for(const name of ['morning','distress']){
    const b=[...($(name)?.querySelectorAll('button')||[])].find(x=>x.textContent.trim().startsWith('Save '));
    moveSave(name,b);
  }
  // Review uses the new five-level day format and includes the new sections and sleep fields.
  const dayLabels=['','Only sleep will help','Very Hard','An okay day','A very pleasant day','A rapturous day'];
  const renderReview=()=>{
    const list=$('reviewList');if(!list)return;
    const a=$('from')?.value||'',b=$('to')?.value||'';
    const matches=Object.values(entries).filter(e=>(!a||e.date>=a)&&(!b||e.date<=b)).sort((x,y)=>y.date.localeCompare(x.date));
    list.replaceChildren();if(!matches.length){list.textContent='No matching entries.';return;}
    for(const e of matches.slice(0,500)){
      const article=document.createElement('article');article.className='entry';
      const heading=document.createElement('h3');heading.textContent=e.date;article.append(heading);
      const summary=document.createElement('p');
      summary.textContent=`How was today? ${dayLabels[e.mood]||'Legacy rating '+(e.mood??'not set')}`;
      article.append(summary);
      const detail=document.createElement('details'),toggle=document.createElement('summary');toggle.textContent='Read full entry';detail.append(toggle);
      const rows=[['How has YAHWEH been good to me today?',e.gratitude],['What happened?',e.events],['What went well?',e.wins],['What could have gone better?',e.improve],['Additional thoughts',e.thoughts],['Distress Today',e.distressToday],['What are you feeling?',e.distressFeeling],['Why are you feeling it?',e.distressWhy],['What is the solution?',e.distressSolution],['Rested',({1:'Bad',2:'Okay',3:'Good'})[e.morningRested]],['Anxious?',e.morningAnxious],['Morning thanks',e.morningThanks],['Time to Sleep',e.timeSleep],['Time Up',e.timeUp]];
      for(const [label,value] of rows){if(value===undefined||value===null||value==='')continue;const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(String(value)));detail.append(p)}
      article.append(detail);
      const edit=document.createElement('button');edit.textContent='Edit this day';edit.addEventListener('click',()=>{if(dirty&&!confirm('Discard unsaved changes?'))return;$('date').value=e.date;load();hydrate();show('today')});article.append(edit);list.append(article);
    }
  };
  document.querySelector('[data-tab="review"]')?.addEventListener('click',()=>setTimeout(renderReview,0));
  $('filter')?.addEventListener('click',()=>setTimeout(renderReview,0));
  const style=document.createElement('style');style.textContent=`
    header h1{white-space:nowrap;font-size:clamp(16px,3.9vw,34px);letter-spacing:-.025em;margin:0}
    header{position:sticky;top:0;z-index:30;background:#f5f7f2;padding:10px 0;box-shadow:0 2px 7px #245a5410}
    .journal-screen-bar{position:sticky;top:65px;z-index:25;display:flex;justify-content:space-between;align-items:center;gap:12px;background:#f5f7f2;padding:8px 0;border-bottom:1px solid #dce5de}
    .journal-screen-bar h2{margin:0;font-size:clamp(20px,4vw,29px)}
    .journal-screen-bar button{flex-shrink:0}
    #today .card .row:empty{display:none}
    @media(max-width:520px){header{gap:6px}#status{font-size:10px;padding:4px}.journal-screen-bar{top:57px}}
  `;document.head.append(style);
})();
