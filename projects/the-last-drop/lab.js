import {presets,evidence} from './lab-data.mjs';
import {calculateWater,compareWater} from './lab-calc.mjs';

const $=id=>document.getElementById(id);
const lab=$('waterAiLab'),visual=$('labVisual'),host=document.querySelector('.space');
const numeric=id=>{const value=$(id).value.trim();return value===''?undefined:Number(value)};
const integer=(value,min,max)=>Number.isInteger(value)&&value>=min&&value<=max;
const fmt=value=>new Intl.NumberFormat(undefined,{maximumSignificantDigits:3}).format(value);
const preset=$('labPreset');
Object.entries(presets).forEach(([key,item])=>{const option=document.createElement('option');option.value=key;option.textContent=item.name;preset.append(option)});
let mode='explore',saved=null,active=false;
function applyPreset(){const p=presets[preset.value];$('presetDescription').textContent=p.description;$('labRequests').value=p.requests;$('labInput').value=p.input;$('labOutput').value=p.output;$('labRevisions').value=p.revisions;document.querySelector(`[name=labEffort][value=${p.effort}]`).checked=true;render()}
function snapshot(){const p=presets[preset.value];const requests=numeric('labRequests'),revisions=numeric('labRevisions');const valid=integer(requests,1,10000)&&integer(revisions,0,100);
  const effort=document.querySelector('[name=labEffort]:checked').value;
  const workload={task:p.name,modality:p.modality,requests,revisions,input:$('labInput').selectedOptions[0].textContent,output:$('labOutput').selectedOptions[0].textContent,effort};
  const inputs={energyWh:numeric('energyWh'),energyBoundary:$('energyBoundary').value,energySource:$('energySource').value.trim(),onSiteFactor:numeric('onSiteFactor'),onSiteDenominator:$('onSiteDenominator').value,onSiteSource:$('onSiteSource').value.trim(),electricFactor:numeric('electricFactor'),electricSource:$('electricSource').value.trim(),location:$('labLocation').value.trim(),period:$('labPeriod').value.trim(),pue:numeric('labPue')};
  const result=mode==='advanced'&&valid?calculateWater(inputs):{ok:false};
  if(result.ok)result.boundaryKey=[inputs.energyBoundary,inputs.onSiteDenominator,inputs.location.toLowerCase(),inputs.period.toLowerCase()].join('|');
  return {workload,inputs,result,mode,valid};
}
function sameWorkload(a,b){return JSON.stringify(a.workload)===JSON.stringify(b.workload)}
function resultValues(result){return [['On-site cooling',result.siteL],['Electricity generation',result.electricityL],['Operational total',result.totalL]].map(([label,l])=>`<div>${label}<strong>${fmt(l*1000)} mL</strong></div>`).join('')}
function render(){const s=snapshot(),{workload,result,valid}=s;
  $('labExample').hidden=mode!=='example';$('labAdvanced').hidden=mode!=='advanced';
  const ex=evidence[0];
  $('labExample').replaceChildren();
  const example=document.createElement('p');example.textContent=`${ex.provider} ${ex.modelOrService}, ${ex.period}: ${ex.value} ${ex.unit} of ${ex.metric}; ${ex.energyValue} ${ex.energyUnit} of ${ex.boundary.toLowerCase()}. This is a median text prompt, not a rate for ${workload.task.toLowerCase()}. Electricity-associated water is outside this measurement.`;
  const link=document.createElement('a');link.href=ex.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Read the published measurement';$('labExample').append(example,link);
  $('labEvidenceState').textContent=mode==='advanced'&&result.ok?'Conditional estimate':mode==='example'?'Published measurement · separate example':'Illustrative workload only';
  $('labResultTitle').textContent=result.ok?'Operational water consumption · conditional':'Water estimate unavailable';
  $('labValues').hidden=!result.ok;$('labValues').innerHTML=result.ok?resultValues(result):'';
  const n=valid?workload.requests:'an invalid number of';
  const runs=valid?workload.requests*(1+workload.revisions):'unknown';
  const profile=`${workload.task}: ${n} request${n===1?'':'s'}, ${workload.revisions??'invalid'} revision${workload.revisions===1?'':'s'} per request, ${runs} potential run${runs===1?'':'s'}; ${workload.input.toLowerCase()} input, ${workload.output.toLowerCase()} output, ${workload.effort} effort. ${workload.modality==='image'?'Image generation is outside the published text-prompt example. ':''}`;
  $('labResultCopy').textContent=profile+(mode==='advanced'?(result.ok?' The supplied operating values determine the conditional water figure.':` Water estimate unavailable: ${valid?result.missing.join(', '):'requests must be 1–10,000 and revisions 0–100'}.`):mode==='example'?' The published example above is independent of this selected task.':' No water amount can be inferred from this workload alone.');
  $('labMethodCopy').textContent=result.ok?`${result.method} Inputs: ${fmt(s.inputs.energyWh)} Wh per task (${s.inputs.energyBoundary} energy, ${s.inputs.energySource}); on-site ${s.inputs.onSiteFactor} L/kWh ${s.inputs.onSiteDenominator} (${s.inputs.onSiteSource}); electricity ${s.inputs.electricFactor} L/kWh facility energy (${s.inputs.electricSource}); ${s.inputs.location}, ${s.inputs.period}${s.inputs.pue?`; PUE ${s.inputs.pue}`:''}. Wh divided by 1,000 gives kWh. Each component is multiplied by its energy denominator, then added. These are supplied assumptions, not verified provider telemetry.`:mode==='example'?`${ex.method}. ${ex.workload}. ${ex.boundary}. Source: ${ex.sourceUrl}. This figure is displayed only as a published example; nothing is calculated from the task controls.`:'The task controls describe work but have no energy conversion rate. Operational water depends on measured energy, cooling and electricity factors, location, time, and compatible boundaries. No liters are calculated.';
  $('labVisualTitle').textContent=`${workload.effort} · ${workload.modality} · ${runs} run${runs===1?'':'s'}`;
  visual.dataset.activity=workload.effort;visual.style.setProperty('--lab-tempo',workload.effort==='extended'?'1.1s':workload.effort==='involved'?'1.8s':'2.6s');
  $('coolingPath').hidden=!$('showCooling').checked;$('electricityPath').hidden=!$('showElectricity').checked;
  $('labVessel').textContent=result.ok?`Conditional estimate · ${fmt(result.totalL*1000)} mL operational water consumption`:'Water estimate unavailable';
  const msg=saved?compare(s,saved):'Save this setup, then change one input to compare it with scenario B.';
  $('labCompare').textContent=msg;
  document.dispatchEvent(new CustomEvent('last-drop-lab',{detail:{active,effort:workload.effort,modality:workload.modality,visualText:`${workload.task}; ${runs} potential runs. Cooling ${$('showCooling').checked?'shown':'hidden'}, electricity ${$('showElectricity').checked?'shown':'hidden'}. ${result.ok?'Conditional operational consumption '+fmt(result.totalL*1000)+' mL.':'Water estimate unavailable.'}`}}));
}
function compare(now,original){const w=original.workload,b=now.workload;
  const before=`A: ${w.task}, ${w.requests} request${w.requests===1?'':'s'}, ${w.revisions} revisions, ${w.input.toLowerCase()} input, ${w.output.toLowerCase()} output, ${w.effort} effort.`;
  const after=`B: ${b.task}, ${b.requests} request${b.requests===1?'':'s'}, ${b.revisions} revisions, ${b.input.toLowerCase()} input, ${b.output.toLowerCase()} output, ${b.effort} effort.`;
  if(sameWorkload(original,now)&&JSON.stringify(original.inputs)===JSON.stringify(now.inputs))return `${before} Change a control to compare scenario B.`;
  if(!sameWorkload(original,now)&&original.result.ok&&now.result.ok&&original.inputs.energyWh===now.inputs.energyWh&&original.inputs.energySource===now.inputs.energySource)return `${before} ${after} Workload changed without a distinct measured energy input. Water difference unavailable.`;
  const c=compareWater(original.result,now.result);
  return `${before} ${after} ${c.ok?`Difference under these assumptions: ${fmt(Math.abs(c.differenceL)*1000)} mL ${c.differenceL>=0?'more in B':'less in B'}. This is not a measured saving.`:c.reason}`;
}
function syncVisible(){const r=lab.getBoundingClientRect(),mobile=innerWidth<850,story=document.querySelector('.story'),top=mobile?story.getBoundingClientRect().top:0,bottom=mobile?story.getBoundingClientRect().bottom:innerHeight;
  const next=r.top<bottom*.78&&r.bottom>top+Math.min((bottom-top)*.25,180);
  if(next===active)return;active=next;visual.hidden=!active;host.classList.toggle('lab-active',active);$('mobileFocus').classList.toggle('lab-suppressed',active);render();
}
['labPreset','labRequests','labInput','labOutput','labRevisions','showCooling','showElectricity','energyWh','energyBoundary','energySource','onSiteFactor','onSiteDenominator','onSiteSource','electricFactor','electricSource','labLocation','labPeriod','labPue'].forEach(id=>$(id).addEventListener('input',id==='labPreset'?applyPreset:render));
document.querySelectorAll('[name=labEffort],[name=labMode]').forEach(el=>el.addEventListener('change',()=>{mode=document.querySelector('[name=labMode]:checked').value;render()}));
$('labSave').onclick=()=>{saved=snapshot();$('labSave').textContent='Update scenario A';render()};
$('labPractice').onchange=()=>{const map={batch:'Collect related questions in one planned session. The water effect cannot be quantified here.',size:'Ask for an output that fits the decision you need to make.',review:'Inspect what worked before requesting another version.',repeat:'Review the workflow’s results and frequency before scheduling more runs.'};$('labPracticeCopy').textContent=map[$('labPractice').value]||'This stays in this browser. No account or provider connection is needed.';try{localStorage.setItem('last-drop-practice',$('labPractice').value)}catch{}};
try{$('labPractice').value=localStorage.getItem('last-drop-practice')||'';$('labPractice').dispatchEvent(new Event('change'))}catch{}
addEventListener('scroll',syncVisible,{passive:true});document.querySelector('.story').addEventListener('scroll',syncVisible,{passive:true});addEventListener('resize',syncVisible);
applyPreset();syncVisible();
