document.addEventListener('DOMContentLoaded', () => {
  const scenes = {
    envelope: document.getElementById('sceneEnvelope'),
    letter: document.getElementById('sceneLetter'),
    note: document.getElementById('sceneNote'),
  };

  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const backToEnvelopeBtn = document.getElementById('backToEnvelopeBtn');
  const candleBtn = document.getElementById('candleBtn');
  const backToLetterBtn = document.getElementById('backToLetterBtn');

  // Musik
  const musicBtn = document.getElementById('musicBtn');
  const musicIcon = document.getElementById('musicIcon');
  const bgMusic = document.getElementById('bgMusic');

  // Stack 3 foto saling tindih
  const photoStack = document.getElementById('photoStack');
  const stackCards = Array.from(document.querySelectorAll('.stack-card'));
  const stackCaption = document.getElementById('stackCaption');
  let frontIndex = 0;

  function showScene(name) {
    Object.values(scenes).forEach((el) => el?.classList.remove('is-active'));
    scenes[name]?.classList.add('is-active');
  }

  function renderStack() {
    stackCards.forEach((card, idx) => {
      card.classList.toggle('is-front', idx === frontIndex);
      if (idx === frontIndex) {
        stackCaption.textContent = card.dataset.caption || '';
      }
    });
  }

  photoStack?.addEventListener('click', () => {
    frontIndex = (frontIndex + 1) % stackCards.length;
    renderStack();
  });

  renderStack();

  openEnvelopeBtn?.addEventListener('click', () => {
    openEnvelopeBtn.classList.add('is-opening');
    window.setTimeout(() => {
      showScene('letter');
      openEnvelopeBtn.classList.remove('is-opening');
    }, 450);
  });

  backToEnvelopeBtn?.addEventListener('click', () => showScene('envelope'));
  candleBtn?.addEventListener('click', () => showScene('note'));
  backToLetterBtn?.addEventListener('click', () => showScene('letter'));

  musicBtn?.addEventListener('click', async () => {
    if (!bgMusic) return;

    if (bgMusic.paused) {
      try {
        await bgMusic.play();
        musicBtn.classList.add('is-playing');
        musicBtn.setAttribute('aria-pressed', 'true');
        if (musicIcon) musicIcon.textContent = '❚❚';
      } catch {
        stackCaption.textContent = 'File audio belum ditemukan di audio/slipping-through-my-fingers.mp3';
      }
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('is-playing');
      musicBtn.setAttribute('aria-pressed', 'false');
      if (musicIcon) musicIcon.textContent = '▶';
    }
  });
});