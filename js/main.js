
// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a'); // Seleccionar todos los enlaces dentro del menú móvil

    mobileMenuButton.addEventListener('click', () => {
        const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true' || false;
        mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.classList.toggle('hidden');
    });

    // Opcional: Cerrar el menú móvil al hacer clic en un enlace
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuButton.setAttribute('aria-expanded', 'false');
            mobileMenu.classList.add('hidden');
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobile-menu');
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
});

// Machinery table data
const machineryData = [
    { type: 'Excavadora', model: 'CAT 320', capacity: 'Mediana', hourly: '$120', monthly: '$15,000', location: 'Bogotá', status: 'Disponible' },
    { type: 'Buldócer', model: 'CAT D6', capacity: 'Mediana', hourly: '$95', monthly: '$12,000', location: 'Medellín', status: 'Disponible' },
    { type: 'Grúa', model: 'Liebherr LTM 1050', capacity: 'Grande', hourly: '$250', monthly: '$30,000', location: 'Cali', status: 'En Proyecto' },
    { type: 'Cargador', model: 'CAT 950', capacity: 'Mediana', hourly: '$85', monthly: '$10,500', location: 'Bogotá', status: 'Disponible' },
    { type: 'Motoniveladora', model: 'CAT 120', capacity: 'Pequeña', hourly: '$75', monthly: '$9,000', location: 'Barranquilla', status: 'Mantenimiento' },
    { type: 'Excavadora', model: 'Volvo EC220', capacity: 'Mediana', hourly: '$130', monthly: '$16,000', location: 'Medellín', status: 'Disponible' },
    { type: 'Buldócer', model: 'Komatsu D65', capacity: 'Grande', hourly: '$110', monthly: '$14,000', location: 'Bogotá', status: 'En Proyecto' },
    { type: 'Cargador', model: 'Volvo L120', capacity: 'Mediana', hourly: '$90', monthly: '$11,000', location: 'Cali', status: 'Disponible' }
];

// Populate machinery table
function populateMachineryTable(data) {
    const tableBody = document.getElementById('machinery-table-body');
    tableBody.innerHTML = '';
    
    data.forEach(item => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-all';
        
        let statusClass = '';
        if (item.status === 'Disponible') {
            statusClass = 'text-green-600';
        } else if (item.status === 'En Proyecto') {
            statusClass = 'text-yellow-600';
        } else {
            statusClass = 'text-red-600';
        }
        
        row.innerHTML = `
            <td class="px-6 py-4">${item.type}</td>
            <td class="px-6 py-4">${item.model}</td>
            <td class="px-6 py-4">${item.capacity}</td>
            <td class="px-6 py-4">${item.hourly}</td>
            <td class="px-6 py-4">${item.monthly}</td>
            <td class="px-6 py-4">${item.location}</td>
            <td class="px-6 py-4 ${statusClass}">${item.status}</td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Filter machinery
document.getElementById('machine-type-filter').addEventListener('change', filterMachinery);
document.getElementById('capacity-filter').addEventListener('change', filterMachinery);
document.getElementById('location-filter').addEventListener('change', filterMachinery);
document.getElementById('reset-filters').addEventListener('click', resetFilters);

function filterMachinery() {
    const typeFilter = document.getElementById('machine-type-filter').value;
    const capacityFilter = document.getElementById('capacity-filter').value;
    const locationFilter = document.getElementById('location-filter').value;
    
    const filteredData = machineryData.filter(item => {
        return (typeFilter === '' || item.type === typeFilter) &&
               (capacityFilter === '' || item.capacity.includes(capacityFilter)) &&
               (locationFilter === '' || item.location === locationFilter);
    });
    
    populateMachineryTable(filteredData);
}

function resetFilters() {
    document.getElementById('machine-type-filter').value = '';
    document.getElementById('capacity-filter').value = '';
    document.getElementById('location-filter').value = '';
    populateMachineryTable(machineryData);
}

// Initialize machinery table
populateMachineryTable(machineryData);

// Project filtering
document.querySelectorAll('.project-filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.project-filter-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Add active class to clicked button
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        filterProjects(filter);
    });
});

function filterProjects(filter) {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Project modal
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const projectsGrid = document.getElementById('projects-grid');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Eliminar 'active' de todos los botones
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-blue-700', 'text-white', 'shadow-md');
                btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
            });

            // Añadir 'active' al botón clicado
            button.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
            button.classList.add('bg-blue-700', 'text-white', 'shadow-md');

            const filter = button.dataset.filter;

            projectCards.forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('fade-in'); // Re-aplicar fade-in si quieres la animación al filtrar
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('fade-in');
                }
            });
        });
    });
});


const projectModal = document.getElementById('project-modal');
const closeModal = document.getElementById('close-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        showProjectModal(projectId);
    });
});

closeModal.addEventListener('click', hideProjectModal);
closeModalBtn.addEventListener('click', hideProjectModal);

function showProjectModal(projectId) {
    // En una implementación real, se obtendrían los detalles del proyecto según el projectId
    // Para esta demostración, usaremos datos de marcador de posición
    
    const projectData = {
        title: 'Proyecto ' + projectId,
        location: 'Ubicación ' + projectId,
        date: 'Fecha ' + projectId,
        duration: 'Duración ' + projectId,
        description: 'Descripción detallada del Proyecto ' + projectId + '. Esto incluiría toda la información relevante sobre el proyecto, los desafíos enfrentados, las soluciones implementadas y los resultados logrados. La descripción tendría varios párrafos, proporcionando detalles completos sobre este proyecto en particular.'
    };
    
    document.getElementById('modal-project-title').textContent = projectData.title;
    document.getElementById('modal-project-location').textContent = projectData.location;
    document.getElementById('modal-project-date').textContent = projectData.date;
    document.getElementById('modal-project-duration').textContent = projectData.duration;
    document.getElementById('modal-project-description').textContent = projectData.description;
    
    projectModal.classList.remove('opacity-0', 'invisible');
    projectModal.classList.add('opacity-100', 'visible');
    document.body.style.overflow = 'hidden';
}

function hideProjectModal() {
    projectModal.classList.remove('opacity-100', 'visible');
    projectModal.classList.add('opacity-0', 'invisible');
    document.body.style.overflow = 'auto';
}

// Timeline interaction
document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('click', function() {
        // Remove active class from all items
        document.querySelectorAll('.timeline-item').forEach(i => {
            i.classList.remove('active');
        });
        
        // Add active class to clicked item
        this.classList.add('active');
        
        // En una implementación real, se actualizaría el contenido según el año
        const year = this.getAttribute('data-year');
        // console.log('Año seleccionado:', year);
    });
});

// Scroll animations
function checkScroll() {
    const elements = document.querySelectorAll('.fade-in, .slide-up');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('animate');
        }
    });
}

// Initial check
checkScroll();

// Check on scroll
window.addEventListener('scroll', checkScroll);


document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineContents = document.querySelectorAll('.timeline-content');

    // Función para actualizar el contenido y el estado activo
    function updateTimeline(selectedYear) {
        // Ocultar todo el contenido de la línea de tiempo
        timelineContents.forEach(content => {
            content.classList.add('hidden');
            content.classList.remove('fade-in'); 
        });

        // Remover el estado activo de todos los elementos de la línea de tiempo
        timelineItems.forEach(item => {
            item.classList.remove('bg-blue-700', 'text-white', 'shadow-md');
            item.classList.add('bg-white', 'text-blue-700', 'hover:bg-blue-100');
            item.setAttribute('aria-selected', 'false'); 
        });

        // Mostrar el contenido correspondiente al año seleccionado
        const activeContent = document.getElementById(`timeline-content-${selectedYear}`);
        if (activeContent) {
            activeContent.classList.remove('hidden');
            activeContent.classList.add('fade-in'); 
        }

        // Establecer el estado activo en el elemento de la línea de tiempo clicado
        const activeItem = document.querySelector(`.timeline-item[data-year="${selectedYear}"]`);
        if (activeItem) {
            activeItem.classList.remove('bg-white', 'text-blue-700', 'hover:bg-blue-100');
            activeItem.classList.add('bg-blue-700', 'text-white', 'shadow-md');
            activeItem.setAttribute('aria-selected', 'true'); 
        }
    }

    // Asignar event listeners a cada elemento de la línea de tiempo
    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            const year = item.dataset.year;
            updateTimeline(year);
        });
        // Habilitar activación con teclado (Enter/Space)
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault(); 
                const year = item.dataset.year;
                updateTimeline(year);
            }
        });
    });

    // Inicializar la línea de tiempo para mostrar el contenido de 2017 por defecto
    updateTimeline('2017'); 
});


document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los elementos que quieres animar al hacer scroll
    // Puedes usar una clase específica para esto, por ejemplo, 'animate-on-scroll'
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');

    // Opciones para Intersection Observer
    // rootMargin: Permite definir un margen alrededor del viewport.
    //             Por ejemplo, '0px 0px -100px 0px' significa que el elemento
    //             se considera visible cuando está a 100px del borde inferior del viewport.
    // threshold: Porcentaje de visibilidad del elemento para que se active el callback.
    //            0.1 significa que cuando el 10% del elemento es visible.
    const observerOptions = {
        root: null, // El viewport es el root
        rootMargin: '0px',
        threshold: 0.05 // Activa cuando el 10% del elemento es visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento está intersectando (es decir, es visible)
            if (entry.isIntersecting) {
                // Añade la clase de animación.
                // Usaremos 'slide-up' como ejemplo, pero podría ser 'fade-in'
                // O incluso podrías leer una data-attribute para saber qué animación aplicar
                
                // Opción 1: Todos los elementos obtienen 'slide-up'
                entry.target.classList.add('slide-up'); 
                

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observa cada elemento que queremos animar
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});