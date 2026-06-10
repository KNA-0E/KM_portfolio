
const projectData = [
  {
    category: 'illustration',
    title: 'Project Title One',
    image: 'assets/images/project1.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
  },
  {
    category: 'game-design',
    title: 'Project Title Two',
    image: 'assets/images/project2.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
  },
  {
    category: 'ui-ux',
    title: 'Project Title Three',
    image: 'assets/images/project3.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
  },
  {
    category: '3d',
    title: 'Project Title Four',
    image: 'assets/images/project4.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
  },
  {
    category: 'comic-art',
    title: 'Project Title Five',
    image: 'assets/images/project5.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
  },
  {
    category: 'illustration',
    title: 'Project Title Six',
    image: 'assets/images/project6.jpg',
    description: 'A description of this project. What was it, why did you make it, what tools did you use, what did you learn.'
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