const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('.tab')];
function showTab(id){document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id===id));tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===id));}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
$('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('light');document.body.style.filter=document.body.classList.contains('light')?'brightness(1.18)':'none';});
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

// Device/browser speech synthesis
let availableVoices=[];
function loadVoices(){availableVoices=speechSynthesis.getVoices();const sel=$('voiceList');sel.innerHTML='<option value="">Default voice</option>';availableVoices.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${v.name} · ${v.lang}`;sel.appendChild(o);});}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
$('voiceRate').addEventListener('input',e=>$('rateOut').textContent=Number(e.target.value).toFixed(2)+'×');
$('voicePitch').addEventListener('input',e=>$('pitchOut').textContent=Number(e.target.value).toFixed(2));
$('speakBtn').addEventListener('click',()=>{
 const text=$('voiceText').value.trim();if(!text)return alert('Please enter text first.');
 if(!('speechSynthesis' in window))return alert('Speech synthesis is not supported in this browser.');
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=$('voiceLang').value;u.rate=Number($('voiceRate').value);u.pitch=Number($('voicePitch').value);
 const idx=$('voiceList').value;if(idx!==''&&availableVoices[idx])u.voice=availableVoices[idx];
 u.onstart=()=>$('voiceStatus').textContent='Speaking…';u.onend=()=>$('voiceStatus').textContent='Finished.';u.onerror=()=> $('voiceStatus').textContent='Could not play this voice. Try another installed voice.';
 speechSynthesis.speak(u);
});
$('stopSpeak').addEventListener('click',()=>{if('speechSynthesis'in window)speechSynthesis.cancel();$('voiceStatus').textContent='Stopped.';});

// Auto Director: prompt-to-storyboard draft, not false claim of generative rendering
$('makePlan').addEventListener('click',()=>{
 const prompt=$('directorPrompt').value.trim();if(!prompt)return alert('Describe your video first.');
 const long=$('directorLength').value==='long';const scenes=long?8:5;
 const lang=$('directorLang').value;const langName={ur:'Urdu',en:'English',hi:'Hindi',ar:'Arabic'}[lang];
 const lines=[`PROJECT: ${prompt}`,`STYLE: ${$('directorStyle').value}`,`LENGTH: ${long?'2–10 minutes':'15–60 seconds'}`,`NARRATION: ${langName}`,`SUBTITLES: ${$('directorCaption').value}`,'','STORYBOARD'];
 for(let i=1;i<=scenes;i++)lines.push(`Scene ${i}: ${i===1?'Opening hook':i===scenes?'Closing / call to action':'Develop the story'}\nVisual prompt: ${prompt}. ${$('directorStyle').value} style, scene ${i} of ${scenes}, coherent visual continuity, vertical 9:16.\nNarration: Write a concise ${langName} narration for this scene.\n`);
 lines.push('NEXT: Generate each scene image, create motion clips with a video provider, record narration in Voice Studio, then assemble clips in Video Studio. Provider integration is not enabled in this starter build.');
 const out=$('directorResult');out.textContent=lines.join('\n');out.classList.remove('hidden');
});

// Poster canvas: local designed graphic from user's text
$('makePoster').addEventListener('click',()=>{
 const c=$('posterCanvas'),ctx=c.getContext('2d');const ratio=$('imageRatio').value;
 c.width=ratio==='16:9'?1280:720;c.height=ratio==='1:1'?720:ratio==='16:9'?720:1280;
 const w=c.width,h=c.height;const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#171126');g.addColorStop(.55,'#44305f');g.addColorStop(1,'#0d0b15');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(let i=0;i<32;i++){ctx.beginPath();ctx.arc(Math.random()*w,Math.random()*h,Math.random()*3+1,0,Math.PI*2);ctx.fillStyle='rgba(231,204,255,.22)';ctx.fill();}
 ctx.strokeStyle='#e8c77a';ctx.lineWidth=3;ctx.strokeRect(35,35,w-70,h-70);
 ctx.fillStyle='#e8c77a';ctx.font=`bold ${Math.round(w*.025)}px Arial`;ctx.fillText($('imageStyle').value.toUpperCase(),w*.09,h*.22);
 const words=$('imagePrompt').value.trim()||'YOUR CREATIVE IDEA';ctx.fillStyle='#fff';ctx.font=`bold ${Math.round(w*.075)}px Arial`;
 const max=w*.82;let y=h*.43;const wrap=words.split(/\s+/);let line='';
 for(const word of wrap){const test=line?line+' '+word:word;if(ctx.measureText(test).width>max&&line){ctx.fillText(line,w*.09,y);line=word;y+=Math.round(w*.095);}else line=test;}
 if(line)ctx.fillText(line,w*.09,y);
 ctx.fillStyle='#d8c9eb';ctx.font=`${Math.round(w*.026)}px Arial`;ctx.fillText('AI CREATOR STUDIO · CONCEPT DESIGN',w*.09,h*.88);
 $('downloadPoster').classList.remove('hidden');
});
$('downloadPoster').addEventListener('click',()=>downloadBlob($('posterCanvas').toDataURL('image/png'),'creator-studio-poster.png'));

// Subtitle SRT with simple placeholder timing
function srtTime(sec){const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=Math.floor(sec%60),ms=Math.round((sec-Math.floor(sec))*1000);return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')},${String(ms).padStart(3,'0')}`;}
$('makeSubs').addEventListener('click',()=>{
 const parts=$('subtitleText').value.split(/\n+/).map(x=>x.trim()).filter(Boolean);if(!parts.length)return alert('Enter at least one subtitle line.');
 const srt=parts.map((line,i)=>`${i+1}\n${srtTime(i*3)} --> ${srtTime(i*3+3)}\n${line}`).join('\n\n');
 const out=$('subtitleResult');out.textContent=srt;out.classList.remove('hidden');
 const b=document.createElement('button');b.className='secondary wide';b.textContent='Download SRT';b.onclick=()=>downloadBlob(new Blob([srt],{type:'text/plain;charset=utf-8'}),'subtitles.srt');out.appendChild(b);
});

// Video slideshow recorder (user photos only; browser WebM support dependent)
let selectedImages=[], rafId=null, recording=false;
const vc=$('videoCanvas'),vctx=vc.getContext('2d');
$('videoImages').addEventListener('change',async e=>{
 selectedImages=[];for(const f of e.target.files){if(!f.type.startsWith('image/'))continue;const url=URL.createObjectURL(f);const img=new Image();img.src=url;await img.decode();selectedImages.push({img,url});}
 $('videoStatus').textContent=selectedImages.length?`${selectedImages.length} photo(s) ready.`:'No photos selected.';
});
function drawFrame(index,elapsed=0){
 const w=vc.width,h=vc.height;vctx.fillStyle='#100d19';vctx.fillRect(0,0,w,h);
 if(!selectedImages.length){vctx.fillStyle='#fff';vctx.font='36px Arial';vctx.fillText('Add photos to create a video',40,h/2);return;}
 const item=selectedImages[index%selectedImages.length],im=item.img;
 const scale=Math.max(w/im.width,h/im.height)*1.08;const iw=im.width*scale,ih=im.height*scale;
 const drift=Math.sin(elapsed/1200)*12;vctx.drawImage(im,(w-iw)/2+drift,(h-ih)/2,iw,ih);
 const grad=vctx.createLinearGradient(0,h*.55,0,h);grad.addColorStop(0,'transparent');grad.addColorStop(1,'rgba(0,0,0,.82)');vctx.fillStyle=grad;vctx.fillRect(0,0,w,h);
 const title=$('videoTitle').value.trim();if(title){vctx.fillStyle='#fff';vctx.font='bold 44px Arial';vctx.textAlign='center';vctx.fillText(title.slice(0,48),w/2,h*.84,w*.82);}
 vctx.textAlign='left';
}
function previewLoop(start){const duration=Math.max(2,Math.min(12,Number($('videoSeconds').value)||4))*1000;function frame(t){if(!selectedImages.length)return;const elapsed=t-start;const idx=Math.floor(elapsed/duration)%selectedImages.length;drawFrame(idx,elapsed);rafId=requestAnimationFrame(frame);}cancelAnimationFrame(rafId);rafId=requestAnimationFrame(frame);}
$('previewVideo').addEventListener('click',()=>{if(!selectedImages.length)return alert('Choose photos first.');previewLoop(performance.now());$('videoStatus').textContent='Preview running on canvas.';});
$('recordVideo').addEventListener('click',async()=>{
 if(!selectedImages.length)return alert('Choose photos first.');
 if(!vc.captureStream||!window.MediaRecorder)return alert('Video recording is not supported by this browser. Try a current Chrome version.');
 const seconds=Math.max(2,Math.min(12,Number($('videoSeconds').value)||4));const total=seconds*selectedImages.length;
 const stream=vc.captureStream(24);let mime='video/webm;codecs=vp9';if(!MediaRecorder.isTypeSupported(mime))mime='video/webm';
 let rec;try{rec=new MediaRecorder(stream,{mimeType:mime});}catch(e){return alert('This device cannot start video recording.');}
 const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 rec.onstop=()=>{const blob=new Blob(chunks,{type:mime});const url=URL.createObjectURL(blob);$('videoPreview').src=url;$('videoPreview').classList.remove('hidden');const a=document.createElement('a');a.href=url;a.download='creator-studio-video.webm';a.click();$('videoStatus').textContent='Export ready. WebM format; convert to MP4 with a trusted editor if required.';};
 rec.start();const start=performance.now();
 function tick(now){const elapsed=now-start;const idx=Math.min(selectedImages.length-1,Math.floor(elapsed/(seconds*1000)));drawFrame(idx,elapsed);if(elapsed>=total){rec.stop();stream.getTracks().forEach(t=>t.stop());return;}requestAnimationFrame(tick);}
 requestAnimationFrame(tick);$('videoStatus').textContent='Recording slideshow… keep this tab open.';
});

// Local projects
function getProjects(){try{return JSON.parse(localStorage.getItem('acs_projects')||'[]')}catch{return[]}}
function renderProjects(){const list=$('projectList');list.innerHTML='';getProjects().forEach((p,i)=>{const card=document.createElement('div');card.className='project-card';const title=document.createElement('strong');title.textContent=p.name;const body=document.createElement('p');body.textContent=p.notes;const del=document.createElement('button');del.className='secondary';del.textContent='Delete';del.style.marginTop='10px';del.onclick=()=>{const arr=getProjects();arr.splice(i,1);localStorage.setItem('acs_projects',JSON.stringify(arr));renderProjects();};card.append(title,body,del);list.append(card);});}
$('saveProject').addEventListener('click',()=>{const name=$('projectName').value.trim();if(!name)return alert('Enter a project name.');const arr=getProjects();arr.unshift({name,notes:$('projectNotes').value,created:new Date().toISOString()});localStorage.setItem('acs_projects',JSON.stringify(arr));$('projectName').value='';$('projectNotes').value='';renderProjects();});
renderProjects();
$('installHelp').addEventListener('click',()=>alert('Open this app in Chrome → tap ⋮ → Add to Home screen / Install app. If you are opening files directly, service worker installation may not work; host the folder on a secure HTTPS static host first.'));
function downloadBlob(blob,name){const a=document.createElement('a');a.href=typeof blob==='string'?blob:URL.createObjectURL(blob);a.download=name;a.click();if(typeof blob!=='string')setTimeout(()=>URL.revokeObjectURL(a.href),3000);}
