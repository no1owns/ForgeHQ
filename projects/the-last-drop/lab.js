import {studies,tasks,pathways} from './lab-data.mjs?v=6';
const $=id=>document.getElementById(id);
const lab=$('waterAiLab'),host=document.querySelector('.space'),visual=$('labVisual');
let study='google',task='answer',path='cooling',active=false;
const studyChoices=$('studyChoices'),taskChoices=$('labTasks');
for(const [key,item] of Object.entries(studies)){
  const button=document.createElement('button');button.type='button';button.dataset.study=key;
  const number=document.createElement('strong');number.textContent=item.value;
  const name=document.createElement('span');name.textContent=item.name;
  const scope=document.createElement('small');scope.textContent=item.label;
  button.append(number,name,scope);button.onclick=()=>{study=key;render()};studyChoices.append(button);
}
for(const [key,item] of Object.entries(tasks)){
  const button=document.createElement('button');button.type='button';button.dataset.task=key;button.textContent=item.name;
  button.onclick=()=>{task=key;render()};taskChoices.append(button);
}
document.querySelectorAll('[data-path]').forEach(button=>button.onclick=()=>{path=button.dataset.path;render()});
function addText(parent,tag,value,cls){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=value;parent.append(el);return el}
function render(){const s=studies[study],t=tasks[task],p=pathways[path];
  document.querySelectorAll('[data-study]').forEach(b=>{const selected=b.dataset.study===study;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});
  document.querySelectorAll('[data-task]').forEach(b=>{const selected=b.dataset.task===task;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});
  document.querySelectorAll('[data-path]').forEach(b=>{const selected=b.dataset.path===path;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});
  const detail=$('studyDetail');detail.replaceChildren();addText(detail,'h3',`${s.value} · ${s.label}`);addText(detail,'p',`${s.name} · ${s.period}`,'scope');addText(detail,'p',s.scope);if(s.energy)addText(detail,'p',s.energy);addText(detail,'p',s.method);
  const source=document.createElement('a');source.href=s.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent='Read the published source ↗';detail.append(source);
  const explanation=$('pathExplanation');explanation.replaceChildren();addText(explanation,'h3',p.title);addText(explanation,'p',p.copy);
  const insight=$('taskInsight');insight.replaceChildren();addText(insight,'h3',t.name);addText(insight,'p',t.detail);addText(insight,'p','The selected study is a published example, not a calculation for this task.');
  $('labTakeaway').textContent=t.choice;
  visual.dataset.path=path;visual.dataset.activity=t.effort;
  visual.style.setProperty('--lab-tempo',t.effort==='extended'?'1.2s':t.effort==='involved'?'1.8s':'2.6s');
  $('labVisualTitle').textContent=`${p.title} · ${t.name}`;
  $('labVessel').textContent=study==='google'&&path==='electricity'?'Electricity water value not published':study==='google'?`${s.value} on-site cooling only · ${s.name}`:`${s.value} life-cycle total · pathway split not published`;
  document.dispatchEvent(new CustomEvent('last-drop-lab',{detail:{active,study,task,path,effort:t.effort,visualText:`${p.title}. ${p.copy} Selected example: ${s.value} ${s.label} for ${s.name}. ${t.name} is not measured by this example.`}}));
}
function syncVisible(){const r=lab.getBoundingClientRect(),mobile=innerWidth<850,story=document.querySelector('.story'),bounds=mobile?story.getBoundingClientRect():{top:0,bottom:innerHeight},anchor=bounds.top+(bounds.bottom-bounds.top)*.45;
  const next=r.top<=anchor&&r.bottom>=anchor;
  if(next===active)return;active=next;visual.hidden=!active;host.classList.toggle('lab-active',active);$('mobileFocus').classList.toggle('lab-suppressed',active);render();
}
addEventListener('scroll',syncVisible,{passive:true});document.querySelector('.story').addEventListener('scroll',syncVisible,{passive:true});addEventListener('resize',syncVisible);
render();syncVisible();
