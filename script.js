const toast = document.getElementById('toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');window.clearTimeout(showToast.timer);showToast.timer=window.setTimeout(()=>toast.classList.remove('show'),2600)}
document.querySelectorAll('[data-scroll]').forEach(button=>button.addEventListener('click',()=>{const target=document.querySelector(button.dataset.scroll);if(target)target.scrollIntoView({behavior:'smooth',block:'start'})}));
document.getElementById('startButton').addEventListener('click',()=>showToast('Bem-vinda ao portfólio da Marina! ✦'));
const modal=document.getElementById('projectModal'),modalTitle=document.getElementById('modalTitle'),modalPreview=document.getElementById('modalPreview'),modalCaption=document.getElementById('modalCaption');
document.querySelectorAll('[data-project]').forEach(card=>card.addEventListener('click',event=>{
  const kind=card.dataset.kind;
  if(kind==='link'){
    const url=card.dataset.url;
    if(url){event.preventDefault();window.open(url,'_blank','noopener,noreferrer');}
    else {event.preventDefault();showToast('Inclua o endereço do jogo ou aplicativo no atributo data-url do HTML.');}
    return;
  }
  event.preventDefault();
  modalTitle.textContent=card.dataset.title||'Visualizador de imagens';
  const file=card.dataset.image;
  modalPreview.innerHTML=`<img src="${file}" alt="${card.dataset.title}">`;
  const previewImage=modalPreview.querySelector('img');
  previewImage.style.cssText='max-width:100%;max-height:65vh;object-fit:contain;display:block';
  previewImage.onerror=()=>{modalPreview.innerHTML='<span>ADICIONE A IMAGEM<br>NA PASTA /assets</span>';};
  modalCaption.textContent='Visualização do projeto. Para trocar a imagem, edite o atributo data-image deste projeto no HTML.';
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');
}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.getElementById('modalClose').addEventListener('click',closeModal);modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal()});
document.getElementById('noButton').addEventListener('click',()=>showToast('Tudo bem! As janelas continuam abertas por aqui. ♡'));
