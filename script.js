const music=document.getElementById('music'),btn=document.getElementById('musicBtn'),label=document.getElementById('musicLabel');let playing=false;
btn.addEventListener('click',async()=>{if(!playing){try{await music.play();playing=true;label.textContent='Pause our song';}catch(e){label.textContent='Audio unavailable';}}else{music.pause();playing=false;label.textContent='Play our song';}});
document.querySelectorAll('.clips video').forEach(v=>v.addEventListener('play',()=>{if(playing)music.pause();}));
document.querySelectorAll('.photos img').forEach(img=>img.addEventListener('click',()=>{const box=document.getElementById('lightbox');box.querySelector('img').src=img.src;box.classList.add('show');}));
const box=document.getElementById('lightbox');box.addEventListener('click',()=>box.classList.remove('show'));document.addEventListener('keydown',e=>{if(e.key==='Escape')box.classList.remove('show');});
