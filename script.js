// Interactive Timeline JavaScript with AI-enhanced features

class Timeline {
    constructor() {
        this.currentIndex = 0;
        this.timelineData = [];
        this.filteredData = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.loadTimelineData();
        this.setupEventListeners();
        this.renderTimeline();
        this.updateProgress();
        this.setupIntersectionObserver();
    }

    loadTimelineData() {
        // Sample timeline data with diverse categories
        this.timelineData = [
            {
                id: 1,
                date: '1969',
                title: 'Moon Landing',
                description: 'Apollo 11 successfully lands on the moon, marking humanity\'s first steps on another celestial body. Neil Armstrong and Buzz Aldrin become the first humans to walk on the lunar surface.',
                category: 'history',
                icon: 'fas fa-rocket'
            },
            {
                id: 2,
                date: '1989',
                title: 'World Wide Web Invented',
                description: 'Tim Berners-Lee invents the World Wide Web at CERN, revolutionizing global communication and information sharing. This invention would transform how humanity connects and shares knowledge.',
                category: 'technology',
                icon: 'fas fa-globe'
            },
            {
                id: 3,
                date: '1953',
                title: 'DNA Structure Discovered',
                description: 'Watson, Crick, Franklin, and Wilkins discover the double helix structure of DNA, unlocking the secrets of genetic information and paving the way for modern biotechnology.',
                category: 'science',
                icon: 'fas fa-dna'
            },
            {
                id: 4,
                date: '2007',
                title: 'iPhone Launch',
                description: 'Apple releases the first iPhone, revolutionizing mobile technology and ushering in the smartphone era. This device would fundamentally change how people interact with technology.',
                category: 'technology',
                icon: 'fas fa-mobile-alt'
            },
            {
                id: 5,
                date: '1945',
                title: 'End of World War II',
                description: 'World War II officially ends with Japan\'s surrender, marking the beginning of a new era in global politics and the establishment of the United Nations for international cooperation.',
                category: 'history',
                icon: 'fas fa-peace'
            },
            {
                id: 6,
                date: '1990',
                title: 'Hubble Space Telescope',
                description: 'NASA launches the Hubble Space Telescope, providing unprecedented views of the universe and revolutionizing our understanding of cosmic phenomena and distant galaxies.',
                category: 'science',
                icon: 'fas fa-telescope'
            },
            {
                id: 7,
                date: '2003',
                title: 'Human Genome Project',
                description: 'The Human Genome Project is completed, mapping all human genes and opening new frontiers in personalized medicine, genetic therapy, and understanding human evolution.',
                category: 'science',
                icon: 'fas fa-microscope'
            },
            {
                id: 8,
                date: '2021',
                title: 'AI Language Models',
                description: 'Advanced AI language models like GPT-3 demonstrate remarkable capabilities in natural language processing, marking a significant milestone in artificial intelligence development.',
                category: 'technology',
                icon: 'fas fa-robot'
            }
        ];

        // Sort by date
        this.timelineData.sort((a, b) => parseInt(a.date) - parseInt(b.date));
        this.filteredData = [...this.timelineData];
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });

        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.navigatePrevious());
        document.getElementById('nextBtn').addEventListener('click', () => this.navigateNext());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Window resize
        window.addEventListener('resize', () => this.handleResize());
    }

    setupIntersectionObserver() {
        // Check if IntersectionObserver is supported
        if ('IntersectionObserver' in window) {
            const options = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        entry.target.classList.add('animate');
                    }
                });
            }, options);
        } else {
            // Fallback for browsers without IntersectionObserver
            this.observer = {
                observe: () => {},
                unobserve: () => {},
                disconnect: () => {}
            };
        }
    }

    renderTimeline() {
        const container = document.getElementById('timelineContainer');
        container.innerHTML = '';

        this.filteredData.forEach((item, index) => {
            const timelineItem = this.createTimelineItem(item, index);
            container.appendChild(timelineItem);
            
            // Observe for intersection if supported
            if (this.observer && this.observer.observe) {
                this.observer.observe(timelineItem);
            } else {
                // Fallback: immediately show items
                setTimeout(() => {
                    timelineItem.classList.add('visible');
                    timelineItem.classList.add('animate');
                }, index * 100);
            }
        });

        this.updateNavigationState();
    }

    createTimelineItem(item, index) {
        const isLeft = index % 2 === 0;
        const itemElement = document.createElement('div');
        itemElement.className = `timeline-item ${isLeft ? 'left' : 'right'}`;
        itemElement.setAttribute('data-category', item.category);
        itemElement.setAttribute('data-index', index);

        itemElement.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">
                    <i class="fas fa-calendar"></i>
                    ${item.date}
                </div>
                <h3 class="timeline-title-item">${item.title}</h3>
                <p class="timeline-description">${item.description}</p>
                <span class="timeline-category category-${item.category}">${item.category}</span>
            </div>
            <div class="timeline-marker">
                <i class="${item.icon}"></i>
            </div>
        `;

        // Add click event for focusing
        itemElement.addEventListener('click', () => {
            this.focusItem(index);
        });

        return itemElement;
    }

    handleFilter(e) {
        const category = e.target.dataset.category || 'all';
        this.currentFilter = category;

        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Filter data
        if (category === 'all') {
            this.filteredData = [...this.timelineData];
        } else {
            this.filteredData = this.timelineData.filter(item => item.category === category);
        }

        this.currentIndex = 0;
        this.renderTimeline();
        this.updateProgress();
        this.animateFilterChange();
    }

    animateFilterChange() {
        const items = document.querySelectorAll('.timeline-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = 'fadeInUp 0.6s ease forwards';
            }, index * 100);
        });
    }

    navigatePrevious() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.scrollToItem(this.currentIndex);
            this.updateProgress();
        }
    }

    navigateNext() {
        if (this.currentIndex < this.filteredData.length - 1) {
            this.currentIndex++;
            this.scrollToItem(this.currentIndex);
            this.updateProgress();
        }
    }

    scrollToItem(index) {
        const items = document.querySelectorAll('.timeline-item');
        if (items[index]) {
            items[index].scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            
            // Add highlight effect
            this.highlightItem(items[index]);
        }
    }

    highlightItem(item) {
        // Remove previous highlights
        document.querySelectorAll('.timeline-item').forEach(el => {
            el.style.transform = '';
            el.style.boxShadow = '';
        });

        // Highlight current item
        const content = item.querySelector('.timeline-content');
        content.style.transform = 'scale(1.02)';
        content.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
        
        setTimeout(() => {
            content.style.transform = '';
            content.style.boxShadow = '';
        }, 2000);
    }

    focusItem(index) {
        this.currentIndex = index;
        this.scrollToItem(index);
        this.updateProgress();
    }

    updateProgress() {
        const progress = this.filteredData.length > 0 ? 
            ((this.currentIndex + 1) / this.filteredData.length) * 100 : 0;
        
        document.getElementById('progressBar').style.width = `${progress}%`;
        this.updateNavigationState();
    }

    updateNavigationState() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.disabled = this.currentIndex === 0;
        nextBtn.disabled = this.currentIndex >= this.filteredData.length - 1;
    }

    handleKeyboard(e) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.navigatePrevious();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.navigateNext();
                break;
            case 'Home':
                e.preventDefault();
                this.currentIndex = 0;
                this.scrollToItem(0);
                this.updateProgress();
                break;
            case 'End':
                e.preventDefault();
                this.currentIndex = this.filteredData.length - 1;
                this.scrollToItem(this.currentIndex);
                this.updateProgress();
                break;
        }
    }

    handleResize() {
        // Re-render timeline on resize to ensure proper layout
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.renderTimeline();
        }, 250);
    }

    // Public methods for external control
    goToItem(index) {
        if (index >= 0 && index < this.filteredData.length) {
            this.focusItem(index);
        }
    }

    addTimelineItem(item) {
        this.timelineData.push({
            ...item,
            id: this.timelineData.length + 1
        });
        this.timelineData.sort((a, b) => parseInt(a.date) - parseInt(b.date));
        
        if (this.currentFilter === 'all' || this.currentFilter === item.category) {
            this.filteredData = this.currentFilter === 'all' ? 
                [...this.timelineData] : 
                this.timelineData.filter(item => item.category === this.currentFilter);
            this.renderTimeline();
        }
    }

    removeTimelineItem(id) {
        this.timelineData = this.timelineData.filter(item => item.id !== id);
        this.filteredData = this.currentFilter === 'all' ? 
            [...this.timelineData] : 
            this.timelineData.filter(item => item.category === this.currentFilter);
        this.renderTimeline();
        this.updateProgress();
    }
}

// Initialize timeline when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global timeline instance
    window.timeline = new Timeline();

    // Add some interactive enhancements
    addInteractiveEnhancements();
});

function addInteractiveEnhancements() {
    // Add smooth scrolling to navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation
    const timelineContainer = document.getElementById('timelineContainer');
    timelineContainer.style.opacity = '0';
    setTimeout(() => {
        timelineContainer.style.transition = 'opacity 0.5s ease';
        timelineContainer.style.opacity = '1';
    }, 100);

    // Add hover effects for timeline markers
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.timeline-marker')) {
            const marker = e.target.closest('.timeline-marker');
            marker.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.timeline-marker')) {
            const marker = e.target.closest('.timeline-marker');
            marker.style.transform = '';
        }
    });

    // Add parallax effect to timeline line
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const timelineLine = document.querySelector('.timeline-line');
        if (timelineLine) {
            timelineLine.style.transform = `translateX(-50%) translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Utility functions for external use
function addCustomTimelineItem(date, title, description, category, icon) {
    if (window.timeline) {
        window.timeline.addTimelineItem({
            date,
            title,
            description,
            category,
            icon: icon || 'fas fa-star'
        });
    }
}

function goToTimelineItem(index) {
    if (window.timeline) {
        window.timeline.goToItem(index);
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Timeline, addCustomTimelineItem, goToTimelineItem };
}