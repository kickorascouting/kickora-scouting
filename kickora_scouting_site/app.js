const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰';});
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const cards=[...document.querySelectorAll('.player-card')];
function filterPlayers(){const q=document.getElementById('playerSearch').value.toLowerCase().trim();const pos=document.getElementById('positionFilter').value;const country=document.getElementById('countryFilter').value;let shown=0;cards.forEach(card=>{const match=(!q||(card.dataset.name+' '+card.dataset.position+' '+card.dataset.country+' '+card.innerText).toLowerCase().includes(q))&&(!pos||card.dataset.position===pos)&&(!country||card.dataset.country===country);card.hidden=!match;if(match)shown++;});document.getElementById('resultCount').textContent=shown;document.getElementById('emptyState').hidden=shown!==0;}
document.getElementById('searchButton').addEventListener('click',filterPlayers);
document.getElementById('playerSearch').addEventListener('keydown',e=>{if(e.key==='Enter')filterPlayers();});
document.getElementById('positionFilter').addEventListener('change',filterPlayers);
document.getElementById('countryFilter').addEventListener('change',filterPlayers);
const backdrop=document.getElementById('modalBackdrop');
function openModal(){backdrop.hidden=false;document.body.style.overflow='hidden';document.getElementById('formFeedback').textContent='';}
function closeModal(){backdrop.hidden=true;document.body.style.overflow='';}
document.querySelectorAll('[data-open="register"]').forEach(b=>b.addEventListener('click',openModal));
document.getElementById('modalClose').addEventListener('click',closeModal);
backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!backdrop.hidden)closeModal();});
document.getElementById('previewForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('formFeedback').textContent='Preview only: your information has not been sent or saved. The real registration system will be connected in a later build.';});
document.querySelectorAll('.profile-button').forEach(b=>b.addEventListener('click',()=>{const toast=document.getElementById('toast');toast.textContent=b.dataset.player+' is a fictional demo profile. Player profile pages will be added in the next build.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200);}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
