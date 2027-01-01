/* Daybook Morning + Distress extension, v4 */
(() => {
  const get=id=>document.getElementById(id);
  const journal=get('today'), card=journal?.querySelector('.card'), nav=document.querySelector('nav');
  if(!card||!nav)return;
  const todayDate=()=>get('date').value;
  const prompt='YAHWEH Jesus, thank you';
  const config=[
    {key:'distress',label:'Distress',fields:[
      ['distressFeeling','What are you feeling?'],
      ['distressWhy','Why are you feeling it?'],
      ['distressSolution','What is the solution?']]},
    {key:'morning',label:'Morning',fields:[
      ['morningRested','How rested do you feel?'],
      ['morningAnxious','Do you feel anxious?'],
      ['morningThanks','What are you thankful for this morning?']]}
  ];
  const fieldNames=config.flatMap(c=>c.fields.map(f=>f[0]));
  const control=(id)=>{
    let el;
    if(id==='morningRested'||id.endsWith('-morningRested')){
      el=document.createElement('input');el.type='range';el.min='1';el.max='3';el.step='1';el.value='2';
    }else if(id==='morningAnxious'||id.endsWith('-morningAnxious')){
      el=document.createElement('select');
      [['','Choose an answer'],['yes','Yes'],['no','No']].forEach(([v,t])=>{let o=document.createElement('option');o.value=v;o.textContent=t;el.append(o)});
    }else{el=document.createElement('textarea');el.rows=4;if(id==='morningThanks'||id.endsWith('-morningThanks'))el.placeholder=prompt}
    el.id=id;el.setAttribute('aria-label',id);return el;
  };
  // Add the two combined sections to the bottom of Today, Distress first, Morning second.
  const combined={};
  config.forEach(c=>{
    const wrap=document.createElement('div');wrap.className='daybook-subsection';
    const heading=document.createElement('h3');heading.textContent=c.label;wrap.append(heading);
    c.fields.forEach(([id,label])=>{
      const holder=document.createElement('label');holder.textContent=label;
      const el=control(id);holder.append(el);wrap.append(holder);combined[id]=el;
      if(id==='morningRested'||id.endsWith('-morningRested')){
        const out=document.createElement('output');out.id='restedDescription';out.textContent='2 Â· Okay';holder.append(out);
        el.addEventListener('input',()=>out.textContent=el.value+' Â· '+['','Bad','Okay','Good'][+el.value]);
      }
      el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{dirty=true;get('saved').textContent='Unsaved changes'});
    });
    const actions=card.querySelector('.row:last-child');card.insertBefore(wrap,actions);
  });
  // Existing Daybook save, load, Review and OneDrive sync iterate over fields.
  fields.push(...fieldNames);
  const hydrate=()=>{
    const entry=entries[todayDate()]||{};
    fieldNames.forEach(id=>{
      const el=combined[id];
      el.value=entry[id]??(id==='morningRested'?'2':id==='morningThanks'?prompt:'');
    });
    get('restedDescription').textContent=combined.morningRested.value+' Â· '+['','Bad','Okay','Good'][+combined.morningRested.value];
  };
  hydrate();
  get('date').addEventListener('change',()=>setTimeout(hydrate,0));
  // Dedicated screens mirror the combined Today controls, not separate records.
  const editors={};
  const addScreen=(c,after)=>{
    const tab=document.createElement('button');tab.type='button';tab.dataset.tab=c.key;tab.textContent=c.label;
    after.after(tab);
    const screen=document.createElement('section');screen.id=c.key;screen.hidden=true;
    const title=document.createElement('h2');title.textContent=c.label;screen.append(title);
    const dateLabel=document.createElement('p');dateLabel.className='hint';screen.append(dateLabel);
    const pane=document.createElement('div');pane.className='card';screen.append(pane);
    c.fields.forEach(([id,label])=>{
      const holder=document.createElement('label');holder.textContent=label;
      const editor=control(c.key+'-'+id);
      if(id==='morningRested'||id.endsWith('-morningRested')){
        const out=document.createElement('output');holder.append(editor,out);
        const update=()=>out.textContent=editor.value+' Â· '+['','Bad','Okay','Good'][+editor.value];editor.addEventListener('input',update);update();
      }else holder.append(editor);
      pane.append(holder);editors[id]=editor;
      editor.addEventListener(editor.tagName==='SELECT'?'change':'input',()=>{combined[id].value=editor.value;dirty=true;get('saved').textContent='Unsaved changes';if(id==='morningRested')get('restedDescription').textContent=editor.value+' Â· '+['','Bad','Okay','Good'][+editor.value]});
    });
    const saveBtn=document.createElement('button');saveBtn.className='primary';saveBtn.textContent='Save '+c.label;saveBtn.addEventListener('click',()=>{c.fields.forEach(([id])=>combined[id].value=editors[id].value);save();});pane.append(saveBtn);
    journal.parentNode.insertBefore(screen,journal.nextSibling);
    tab.addEventListener('click',()=>{if(dirty&&!confirm('You have unsaved changes. Continue?'))return;dateLabel.textContent='Journal date: '+todayDate();c.fields.forEach(([id])=>editors[id].value=combined[id].value);show(c.key)});
    return tab;
  };
  const morning=addScreen(config[1],nav.querySelector('[data-tab="today"]'));
  addScreen(config[0],morning);
  const css=document.createElement('style');css.textContent='.daybook-subsection{border-top:1px solid #dce5de;margin-top:26px;padding-top:16px}.daybook-subsection output{display:block;margin-top:8px;color:#245a54;font-weight:700}select{width:100%;padding:11px;margin-top:8px;border:1px solid #cfdbd3;border-radius:8px;background:#fbfcfa;color:#253e38;font:inherit}';document.head.append(css);
})();