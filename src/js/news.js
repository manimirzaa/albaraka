// News & Updates Wall Controller

document.addEventListener('DOMContentLoaded', () => {
  let updatesData = [];
  const timeline = document.getElementById('news-timeline');
  const searchInput = document.getElementById('news-search');
  const catPills = document.querySelectorAll('.news-cat-pill');

  let activeCategory = 'all';
  let searchQuery = '';

  // 1. Fetch updates database
  fetch('/src/data/updates.json')
    .then(response => response.json())
    .then(data => {
      updatesData = data;
      
      renderUpdates();
      
      // Handle page load hash scroll
      handleHashLink();
    })
    .catch(error => {
      console.error('Error fetching updates data:', error);
      timeline.innerHTML = `<p style="text-align: center; color: var(--accent);">Failed to load company updates. Please try reloading the page.</p>`;
    });

  // 2. Render updates to the wall
  function renderUpdates() {
    timeline.innerHTML = '';
    
    // Filter updates
    const filtered = updatesData.filter(upd => {
      const matchCat = activeCategory === 'all' || upd.category.toLowerCase() === activeCategory.toLowerCase();
      const matchSearch = searchQuery === '' || 
                          upd.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          upd.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          upd.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      timeline.innerHTML = `<p style="text-align: center; color: var(--gray); margin: 40px 0;">No updates found matching your filters.</p>`;
      return;
    }

    filtered.forEach(upd => {
      const wrapper = document.createElement('div');
      wrapper.className = 'timeline-card-wrapper';
      
      // Node for timeline design
      wrapper.innerHTML = `
        <div class="timeline-node"></div>
        <article class="news-card" id="${upd.id}">
          ${upd.image ? `
            <div class="news-card-image">
              <img src="${upd.image}" alt="${upd.title}">
            </div>
          ` : ''}
          <div class="news-card-body">
            <div class="news-card-header">
              <div class="news-card-date">
                <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor; margin-right:4px;"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
                ${upd.date}
              </div>
              <span class="news-card-category">${upd.category}</span>
            </div>
            <h3 class="news-card-title">${upd.title}</h3>
            <p class="news-card-content">${highlightText(upd.content, searchQuery)}</p>
            <div class="news-card-tags">
              ${upd.tags.map(tag => `<span class="news-tag-chip">#${tag}</span>`).join('')}
            </div>
          </div>
        </article>
      `;
      
      timeline.appendChild(wrapper);
    });
  }

  // Helper function to highlight text matching search
  function highlightText(text, search) {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, 'gi');
    return text.replace(regex, `<mark style="background-color: rgba(198, 27, 33, 0.2); color: var(--dark);">$1</mark>`);
  }

  // 3. Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderUpdates();
    });
  }

  // 4. Category pill handler
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      catPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      
      activeCategory = pill.getAttribute('data-cat');
      renderUpdates();
    });
  });

  // 5. Scroll to targeted card from hash
  function handleHashLink() {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        // Wait briefly for browser layout calculations
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlighted');
          
          // Remove highlighting on hover
          element.addEventListener('mouseover', () => {
            element.classList.remove('highlighted');
          }, { once: true });
        }, 300);
      }
    }
  }

  // Listen for hash changes on the same page
  window.addEventListener('hashchange', handleHashLink);
});
