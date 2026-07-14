// Portfolio Page Controller

document.addEventListener('DOMContentLoaded', () => {
  let projectsData = [];
  const grid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('project-modal');
  
  // 1. Fetch project data
  fetch('/src/data/projects.json')
    .then(response => response.json())
    .then(data => {
      projectsData = data;
      
      // Check query parameter for initial filter
      const urlParams = new URLSearchParams(window.location.search);
      const initialCat = urlParams.get('cat');
      
      if (initialCat) {
        // Set active button
        filterButtons.forEach(btn => {
          if (btn.getAttribute('data-filter').toLowerCase() === initialCat.toLowerCase()) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
        filterProjects(initialCat);
      } else {
        renderProjects(projectsData);
      }
    })
    .catch(error => {
      console.error('Error loading projects data:', error);
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--accent);">Failed to load portfolio. Please try reloading the page.</p>`;
    });

  // 2. Render cards to the grid
  function renderProjects(projects) {
    grid.innerHTML = '';
    
    if (projects.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--gray);">No projects found in this category.</p>`;
      return;
    }
    
    projects.forEach(proj => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.id = `project-${proj.id}`;
      card.style.cursor = 'pointer';
      
      card.innerHTML = `
        <div class="project-card-image">
          <span class="project-category">${proj.category}</span>
          <img src="${proj.image}" alt="${proj.title}">
        </div>
        <div class="project-card-content">
          <div class="project-location">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor; margin-right:4px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            ${proj.location}
          </div>
          <h3 class="project-card-title">${proj.title}</h3>
          <p class="project-card-desc">${proj.description}</p>
          <div class="project-card-footer">
            <div class="project-meta-item">
              <span class="project-meta-label">Completed</span>
              <span class="project-meta-val">${proj.year}</span>
            </div>
            <div class="project-meta-item">
              <span class="project-meta-label">Value</span>
              <span class="project-meta-val">${proj.value}</span>
            </div>
          </div>
        </div>
      `;
      
      // Click event to open details modal
      card.addEventListener('click', () => {
        openModal(proj);
      });
      
      grid.appendChild(card);
    });
  }

  // 3. Filter projects
  function filterProjects(category) {
    if (category === 'all') {
      renderProjects(projectsData);
    } else {
      const filtered = projectsData.filter(p => p.category.toLowerCase() === category.toLowerCase());
      renderProjects(filtered);
    }
  }

  // Bind filter button click events
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const category = btn.getAttribute('data-filter');
      filterProjects(category);
    });
  });

  // 4. Modal actions
  const closeBtn = document.getElementById('modal-close-btn');
  
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);
    // Close modal when clicking outside content area
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  function openModal(project) {
    const modalTitle = document.getElementById('modal-project-title');
    const modalLoc = document.getElementById('modal-project-location');
    const modalImg = document.getElementById('modal-project-img');
    const modalCat = document.getElementById('modal-project-category');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalFeatures = document.getElementById('modal-project-features');
    
    // Set text specs
    document.getElementById('modal-stat-area').innerText = project.area;
    document.getElementById('modal-stat-floors').innerText = project.floors;
    document.getElementById('modal-stat-value').innerText = project.value;
    document.getElementById('modal-stat-status').innerText = project.status;
    
    modalTitle.innerText = project.title;
    modalLoc.innerHTML = `
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      ${project.location}
    `;
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalCat.innerText = project.category;
    modalDesc.innerText = project.description;
    
    // Features list rendering
    modalFeatures.innerHTML = '';
    project.features.forEach(feat => {
      const li = document.createElement('div');
      li.className = 'modal-feature-item';
      li.innerHTML = `
        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        <span>${feat}</span>
      `;
      modalFeatures.appendChild(li);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
  }
});
