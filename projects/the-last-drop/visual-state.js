// A compact explanation that stays beside the cropped planet on phones.
export function showFocus(kicker,title,detail,index=0,total=0,tone='blue'){
  const el=document.querySelector('#mobileFocus');
  el.hidden=false;
  document.querySelector('#focusKicker').textContent=kicker;
  document.querySelector('#focusTitle').textContent=title;
  document.querySelector('#focusDetail').textContent=detail;
  document.querySelector('.space').dataset.tone=tone;
  const track=document.querySelector('#focusTrack');
  track.replaceChildren();
  for(let i=0;i<total;i++){const segment=document.createElement('i');segment.classList.toggle('active',i===index);track.appendChild(segment)}
}
export function hideFocus(){document.querySelector('#mobileFocus').hidden=true;document.querySelector('.space').dataset.tone='blue'}
