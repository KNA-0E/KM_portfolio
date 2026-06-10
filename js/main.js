
const projectData = [
  {
    category: 'illustration',
    title: 'DIAMONDHEAD MKII',
    image: 'assets/images/diamondhead.png',
    description: 'Part of my Ben 10 redesign series. I wanted to play around with the idea of these fictional aliens and explore the possibilites of their appearances. This particular degins took the longest to iterate and it taught me to take pride in trial and error.'
  },
  {
    category: 'game-design',
    title: 'SUBJECT X',
    image: 'assets/images/title.png',
    description: ' My first ever 3D game. Worked in a group for a few months to complete for school. It is a first person shooter but with telekinesis. This experience really refined my leadership, programming and design ability.'

  },
  {
    category: 'ui-ux',
    title: 'PRD PAGE MOCK-UP',
    image: 'assets/images/ui.png',
    description: 'An assignment where we were asked to iterate mock-up for this site. First time experiencing figma UI project.'
  },
  {
    category: '3d',
    title: 'Omnitrix Model',
    image: 'assets/images/omnitrix.png',
    description: 'A blender experiment I did to get used to the software and challenge myself. Watched a lot tutorials and eventually it suceeded.'
  },
  {
    category: 'comic-art',
    title: 'Concept Comic',
    image: 'assets/images/comic.jpeg',
    description: 'A 10-page comic I made to conceptualise an idea I had. It was my first time iterating thumbnailing into my practice.'
  },
  {
    category: 'illustration',
    title: 'Durden',
    image: 'assets/images/negative durden.png',
    description: 'My week day on krita, testing out the paint brushes and colour study. The figure is a character from the movie fight club.'
  },
];

function initModals() {
  const modal      = document.getElementById('project-modal');

  if (!modal) return;

  const modalImg   = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalCat   = document.getElementById('modal-category');
  const modalDesc  = document.getElementById('modal-description');
  const closeBtn   = document.querySelector('.modal-close');
  const overlay    = document.querySelector('.modal-overlay');
  const cards      = document.querySelectorAll('.project-card');

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      const data = projectData[index];

      modalImg.src         = data.image;
      modalImg.alt         = data.title;
      modalTitle.textContent = data.title;
      modalCat.textContent   = data.category;
      modalDesc.textContent  = data.description;

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', closeModal);


  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = ''; 
  }
}

document.addEventListener('DOMContentLoaded', initModals);