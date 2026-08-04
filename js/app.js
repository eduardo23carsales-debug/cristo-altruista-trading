/* ==========================================================================
   CRISTO ALTRUISTA TRADING - APLICACIÓN PRINCIPAL (APP CONTROLLER)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const coursesContainer = document.getElementById('courses-container');
    const searchInput = document.getElementById('course-search');
    const categoryTabs = document.getElementById('category-tabs');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    // Elementos del Modal de Video
    const videoModal = document.getElementById('video-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalVideoContainer = document.getElementById('modal-video-container');
    const modalCategory = document.getElementById('modal-category');
    const modalLevel = document.getElementById('modal-level');
    const modalDuration = document.getElementById('modal-duration');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    let currentCategory = 'todos';
    let currentSearchQuery = '';

    // Renderizar Tarjetas de Cursos
    function renderCourses() {
        if (!coursesContainer) return;

        const filteredCourses = COURSES_DATA.filter(course => {
            const matchesCategory = (currentCategory === 'todos') || (course.category === currentCategory);
            const matchesSearch = course.title.toLowerCase().includes(currentSearchQuery.toLowerCase()) || 
                                  course.description.toLowerCase().includes(currentSearchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filteredCourses.length === 0) {
            coursesContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
                    <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-dim);"></i>
                    <h3>No se encontraron lecciones</h3>
                    <p>Intenta con otros términos de búsqueda o cambia de categoría.</p>
                </div>
            `;
            return;
        }

        coursesContainer.innerHTML = filteredCourses.map(course => `
            <div class="course-card" data-id="${course.id}">
                <div class="card-thumb">
                    <img src="${course.thumbnail}" alt="${course.title}" loading="lazy">
                    <div class="play-overlay">
                        <div class="play-btn-circle">
                            <i class="fa-solid fa-play"></i>
                        </div>
                    </div>
                    <span class="badge-level">${course.level}</span>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-category"><i class="fa-solid fa-tag"></i> ${course.categoryLabel}</span>
                        <span class="card-duration"><i class="fa-regular fa-clock"></i> ${course.duration}</span>
                    </div>
                    <h3 class="card-title">${course.title}</h3>
                    <p class="card-desc">${course.description}</p>
                    <div class="card-footer">
                        <button class="btn btn-sm btn-primary btn-play-course" onclick="openVideoModal('${course.id}')">
                            <i class="fa-solid fa-play"></i> Ver Clase
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Filtrar por Categoría
    if (categoryTabs) {
        categoryTabs.addEventListener('click', (e) => {
            const tabBtn = e.target.closest('.tab-btn');
            if (!tabBtn) return;

            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            tabBtn.classList.add('active');

            currentCategory = tabBtn.dataset.category;
            renderCourses();
        });
    }

    // Búsqueda en tiempo real
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderCourses();
        });
    }

    // Menú Móvil Toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Abrir Modal de Video
    window.openVideoModal = function(courseId) {
        const course = COURSES_DATA.find(c => c.id === courseId);
        if (!course) return;

        modalCategory.textContent = course.categoryLabel;
        modalLevel.textContent = course.level;
        modalDuration.textContent = course.duration;
        modalTitle.textContent = course.title;
        modalDesc.textContent = course.description;

        modalVideoContainer.innerHTML = `
            <iframe src="${course.embedUrl}" title="${course.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        `;

        videoModal.classList.add('active');
    };

    // Cerrar Modal de Video
    function closeVideoModal() {
        videoModal.classList.remove('active');
        modalVideoContainer.innerHTML = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeVideoModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

    // Render Inicial
    renderCourses();
});
