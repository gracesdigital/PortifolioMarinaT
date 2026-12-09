
// ==========================================
// NOTIFICAÇÕES (TOAST)
// ==========================================

const toast = document.getElementById('toast');

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    window.clearTimeout(showToast.timer);

    showToast.timer = window.setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}


// ==========================================
// NAVEGAÇÃO E ROLAGEM
// ==========================================

document.querySelectorAll('[data-scroll]').forEach(button => {
    button.addEventListener('click', () => {
        const target = document.querySelector(button.dataset.scroll);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// BOTÃO MENU INICIAR

const startButton = document.getElementById('startButton');

if (startButton) {
    startButton.addEventListener('click', () => {
        showToast('Bem-vinda ao portfólio da Marina! ✦');
    });
}


// ==========================================
// FILTROS DOS PROJETOS
// ==========================================

const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('[data-project]');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        const filter = button.dataset.filter;

        // Atualiza o botão selecionado
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        // Filtra os projetos
        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldHide =
                filter !== 'all' && category !== filter;

            card.classList.toggle('hidden', shouldHide);

        });
    });
});


// ==========================================
// ELEMENTOS DA JANELA DE VISUALIZAÇÃO
// ==========================================

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalPreview = document.getElementById('modalPreview');
const modalCaption = document.getElementById('modalCaption');


// ==========================================
// ABRIR PROJETOS
// ==========================================

projectCards.forEach(card => {

    card.addEventListener('click', event => {

        const kind = card.dataset.kind;

        // ----------------------------------
        // JOGOS E APLICATIVOS
        // ----------------------------------

        if (kind === 'link') {

            event.preventDefault();

            const url = card.dataset.url;

            if (url) {
                window.open(
                    url,
                    '_blank',
                    'noopener,noreferrer'
                );
            } else {
                showToast('Link do projeto não informado.');
            }

            return;
        }


        // ----------------------------------
        // IMAGENS, VÍDEOS E PDFs
        // ----------------------------------

        event.preventDefault();

        if (!modal || !modalTitle || !modalPreview || !modalCaption) {
            console.error('Elementos da janela de projetos não encontrados.');
            return;
        }

        modalTitle.textContent =
            card.dataset.title || 'Visualização do projeto';

        // Limpa o conteúdo anterior
        modalPreview.innerHTML = '';


        // ----------------------------------
        // PROJETOS DE IMAGEM
        // ----------------------------------

        if (kind === 'image') {

            const imagePath = card.dataset.image;

            if (!imagePath) {
                showToast('Imagem do projeto não encontrada.');
                return;
            }

            const img = document.createElement('img');

            img.src = imagePath;
            img.alt = card.dataset.title || 'Projeto';

            img.style.cssText = `
                max-width: 100%;
                max-height: 65vh;
                object-fit: contain;
                display: block;
                margin: auto;
            `;

            img.onerror = () => {
                modalPreview.innerHTML =
                    '<span>Não foi possível carregar a imagem.</span>';
            };

            modalPreview.appendChild(img);
        }


        // ----------------------------------
        // PROJETOS DE VÍDEO
        // ----------------------------------

        else if (kind === 'video') {

            const videoPath = card.dataset.src;

            if (!videoPath) {
                showToast('Vídeo do projeto não encontrado.');
                return;
            }

            const video = document.createElement('video');

            video.src = videoPath;
            video.controls = true;
            video.playsInline = true;
            video.preload = 'metadata';

            video.style.cssText = `
                width: 100%;
                max-height: 65vh;
                display: block;
                background: #000;
            `;

            video.onerror = () => {
                showToast('Não foi possível carregar o vídeo.');
            };

            modalPreview.appendChild(video);
        }


        // ----------------------------------
        // TRABALHOS EM PDF
        // ----------------------------------

        else if (kind === 'pdf') {

            const pdfPath = card.dataset.src;

            if (!pdfPath) {
                showToast('Arquivo PDF não encontrado.');
                return;
            }

            const pdf = document.createElement('iframe');

            pdf.src = pdfPath;
            pdf.title = card.dataset.title || 'Documento PDF';

            pdf.style.cssText = `
                width: 100%;
                height: 65vh;
                border: none;
                background: white;
            `;

            modalPreview.appendChild(pdf);
        }


        // ----------------------------------
        // TIPO DE PROJETO NÃO IDENTIFICADO
        // ----------------------------------

        else {
            showToast('Tipo de projeto não reconhecido.');
            return;
        }


        // Abre a janela
        modalCaption.textContent =
            'Clique fora da janela ou no X para fechar.';

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');

    });

});


// ==========================================
// FECHAR JANELA DE VISUALIZAÇÃO
// ==========================================

function closeModal() {

    if (!modal) return;

    // Interrompe vídeos e remove o conteúdo aberto
    if (modalPreview) {
        modalPreview.innerHTML = '';
    }

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}


// BOTÃO X

const modalClose = document.getElementById('modalClose');

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}


// CLIQUE FORA DA JANELA

if (modal) {
    modal.addEventListener('click', event => {

        if (event.target === modal) {
            closeModal();
        }

    });
}


// TECLA ESC

document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
        closeModal();
    }

});


// ==========================================
// BOTÃO NO DO CONTATO
// ==========================================

const noButton = document.getElementById('noButton');

if (noButton) {
    noButton.addEventListener('click', () => {
        showToast('Tudo bem! As janelas continuam abertas por aqui. ♡');
    });
}
