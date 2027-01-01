/* Journal-RoHF Today customization */
(() => {
  const el=id=>document.getElementById(id);
  const prefix='YAHWEH Jesus, thank you ';
  const dayLabels=['','Only sleep will help','Very Hard','An okay day','A very pleasant day','A rapturous day'];
  const mood=el('mood'), moodOut=el('moodOut');
  if(mood&&moodOut){
    mood.min='1';mood.max='5';mood.step='1';
    // Existing values 6-10 belong to the previous scale; display the nearest new value without overwriting until Save.
    const normalize=()=>{let n=Math.max(1,Math.min(5,+mood.value||3));mood.value=String(n);moodOut.textContent=dayLabels[n]};
    normalize();mood.addEventListener('input',normalize);el('date')?.addEventListener('change',()=>setTimeout(normalize,0));
    const label=mood.closest('label');if(label){
      for(const node of label.childNodes){if(node.nodeType===Node.TEXT_NODE&&(node.textContent.includes('Mood')||node.textContent.includes('How was your day?')))node.textContent='How was today? '}
    }
  }
  // Change gratitude question while retaining the existing data key for OneDrive compatibility.
  const gratitude=el('gratitude');
  if(gratitude){
    const label=gratitude.closest('label');
    if(label){for(const node of label.childNodes){if(node.nodeType===Node.TEXT_NODE&&(node.textContent.includes('What are you grateful for?')||node.textContent.includes('How has YAHWEH been good to me today?')))node.textContent='How has YAHWEH been good to me today?'}}
    const fill=()=>{if(!gratitude.value){gratitude.value=prefix;dirty=true;el('saved').textContent='Unsaved changes'}};
    fill();
    el('date')?.addEventListener('change',()=>setTimeout(fill,0));
  }
  // Rest scale text without numerical prefixes, in both Today and Morning.
  const restLabels=['','Bad','Okay','Good'];
  const updateRest=()=>{
    ['restedDescription'].forEach(id=>{const o=el(id),input=el('morningRested');if(o&&input)o.textContent=restLabels[+input.value]||'Okay'});
    document.querySelectorAll('#morning output').forEach(o=>{const input=el('morning-morningRested');if(input)o.textContent=restLabels[+input.value]||'Okay'});
  };
  updateRest();
  document.addEventListener('input',e=>{if(e.target.id==='morningRested'||e.target.id==='morning-morningRested')setTimeout(updateRest,0)});
  // Add a Distress Today Yes/No field to the combined daily entry and OneDrive sync.
  const distressHeading=[...document.querySelectorAll('#today h3')].find(h=>h.textContent.trim()==='Distress');
  const parent=distressHeading?.parentElement||el('today')?.querySelector('.card');
  if(parent&&!el('distressToday')){
    const label=document.createElement('label');label.textContent='Distress Today';
    const select=document.createElement('select');select.id='distressToday';
    [['','Choose Yes or No'],['yes','Yes'],['no','No']].forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)});
    label.append(select);distressHeading?distressHeading.after(label):parent.append(label);
    fields.push('distressToday');
    const loadDistress=()=>{select.value=entries[el('date').value]?.distressToday||''};
    loadDistress();el('date').addEventListener('change',()=>setTimeout(loadDistress,0));
    select.addEventListener('change',()=>{dirty=true;el('saved').textContent='Unsaved changes'});
  }
  const style=document.createElement('style');
  style.textContent='textarea,input[type="text"],input[type="search"],select{font-weight:400!important}#today textarea,#morning textarea,#distress textarea{font-weight:400!important}';
  document.head.append(style);
})();