// confetti.js - simple triggerConfetti() utility
function triggerConfetti({count=40, spread=90, colors} = {}){
  const container = document.querySelector('.confetti-container') || createConfettiContainer();
  const ccolors = colors || ['#ff4b6e','#ffd166','#06d6a0','#118ab2','#5a32fa','#ff6b6b'];
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const w = 8 + Math.round(Math.random()*12);
    const h = 10 + Math.round(Math.random()*18);
    el.style.width = w+'px'; el.style.height = h+'px';
    el.style.background = ccolors[Math.floor(Math.random()*ccolors.length)];
    // random start position across the top
    el.style.left = (Math.random()*100)+'%';
    el.style.top = (-20 - Math.random()*80) + 'px';
    // random x-velocity simulated by translateX in keyframes using CSS variables
    const drift = (Math.random()*spread - spread/2);
    el.style.setProperty('--drift', drift + 'px');
    // random rotation and animation delay/duration
    const delay = Math.random()*0.2;
    const dur = 1.2 + Math.random()*1.2;
    el.style.animation = `confetti-fall ${dur}s cubic-bezier(.2,.6,.2,1) ${delay}s both`;
    // add slight tilt
    el.style.transform = `rotate(${Math.floor(Math.random()*360)}deg)`;
    container.appendChild(el);
    // remove after animation
    setTimeout(()=>{ try{ el.remove(); }catch(e){} }, (dur+delay)*1000 + 250);
  }
}

function createConfettiContainer(){
  const c = document.createElement('div');
  c.className = 'confetti-container';
  document.body.appendChild(c);
  return c;
}

// convenience: auto-expose to window
window.triggerConfetti = triggerConfetti;

// optional small helper to burst confetti at center
function burstAt(xPercent=50){
  triggerConfetti({count:28, colors:['#0055A4','#ffffff','#EF4135','#ffd166']});
}
window.burstAt = burstAt;

// small helper to create and show a level-up modal
function showLevelUp(options={title:'Level Complete!', subtitle:'Great job!', xpGain:50, nextLevel: null}){
  const overlay = document.createElement('div'); overlay.className='modal-overlay show';
  const card = document.createElement('div'); card.className='level-up results-animate';
  card.innerHTML = `<h3>${options.title}</h3><p>${options.subtitle}</p><div class="xp-meter"><div class="xp-meter-fill" style="width:0%"></div></div><div class="modal-actions"><button class="btn btn-primary">Continue</button><button class="btn btn-ghost">Close</button></div>`;
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  // animate meter
  requestAnimationFrame(()=>{
    const fill = card.querySelector('.xp-meter-fill');
    fill.style.width = Math.min(100, (options.xpGain||50) / (options.xpCap||150) * 100) + '%';
  });
  // button handlers
  card.querySelector('.btn-primary').addEventListener('click', ()=>{ overlay.remove(); if(options.onContinue) options.onContinue(); });
  card.querySelector('.btn-ghost').addEventListener('click', ()=>overlay.remove());
  return overlay;
}
window.showLevelUp = showLevelUp;
