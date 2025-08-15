// Random cocktail button animation
document.querySelector('.random-btn')?.addEventListener('click', function(e) {
    e.preventDefault();
    this.textContent = 'Mixing...';
    setTimeout(() => {
        window.location.href = '/random';
    }, 1000);
});

// Form submission animation
document.querySelector('.filter-form form')?.addEventListener('submit', function(e) {
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = 'Searching...';
    btn.disabled = true;
});

// Responsive navigation
const header = document.querySelector('header');
const nav = document.querySelector('nav');

if (window.innerWidth < 768) {
    const menuBtn = document.createElement('button');
    menuBtn.innerHTML = '☰';
    menuBtn.className = 'menu-btn';
    header.insertBefore(menuBtn, nav);
    nav.style.display = 'none';
   
    menuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });
   
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            nav.style.display = 'block';
            if (document.querySelector('.menu-btn')) {
                header.removeChild(document.querySelector('.menu-btn'));
            }
        } else {
            if (!document.querySelector('.menu-btn')) {
                const menuBtn = document.createElement('button');
                menuBtn.innerHTML = '☰';
                menuBtn.className = 'menu-btn';
                header.insertBefore(menuBtn, nav);
                nav.style.display = 'none';
               
                menuBtn.addEventListener('click', () => {
                    nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
                });
            }
        }
    });
} 