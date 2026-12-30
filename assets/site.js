const menu=document.querySelector('#menu'),nav=document.querySelector('nav'),services=nav.querySelector('details');
function closeMenu(){services.open=false;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.onclick=()=>{if(nav.classList.contains('open'))return closeMenu();nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')};
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const focus=nav.classList.contains('open')?menu:services.querySelector('summary');closeMenu();focus.focus()}});
document.querySelector('form')?.addEventListener('submit',e=>{e.preventDefault();const parts=['Driver enquiry'];for(const el of e.target.elements){if(!el.name||el.disabled)continue;const value=el.value.replace(/[<>\x00-\x1f]/g,' ').trim();if(el.required&&!value){el.setCustomValidity('Please enter your details.');el.reportValidity();el.oninput=()=>el.setCustomValidity('');return}if(value)parts.push(el.name+': '+value)}location.href='https://wa.me/'+(window.PRIMESAFE_CONTACT?.whatsapp||'971559691075')+'?text='+encodeURIComponent(parts.join('\n'))});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('seen');observer.unobserve(entry.target)}}));document.querySelectorAll('.card,.guide,.band,.story,.extra').forEach(el=>observer.observe(el));

const planner=document.getElementById('planner');
if(planner){
 const service=planner.elements.Service;
 const recurring=document.getElementById('repeat');
 const hints=['Include the pickup entrance and destination.','Include the meeting point and appointment time.','List your stops in order and specify your expected finish.','Share your regular travel days, times and start date.','Share the weekdays, pickup points and hours for your weekly plan.'];
 const requested=new URLSearchParams(location.search).get('service');
 if(requested!==null && /^[0-4]$/.test(requested))service.selectedIndex=Number(requested);
 function updatePlanner(){
   const recurringService=service.selectedIndex===3 || service.selectedIndex===4;
   recurring.hidden=!recurringService;
   planner.elements.Schedule.disabled=!recurringService;
   planner.elements.Schedule.required=recurringService;
   if(!recurringService)planner.elements.Schedule.value='';
   document.getElementById('hint').textContent=hints[service.selectedIndex];
 }
 service.addEventListener('change',updatePlanner);
 updatePlanner();
}
