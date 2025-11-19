

document.addEventListener('DOMContentLoaded', () => {

    
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('main > section');
   
    const ctaButton = document.querySelector('.cta-button'); 

   
    function showSection(targetId) {
        
       
        sections.forEach(section => {
            section.classList.remove('active');
        });

        
        navLinks.forEach(link => {
            link.classList.remove('nav-active');
        });

       
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

   
        const activeLink = document.querySelector(`nav a[href="#${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('nav-active');
        }
    }

   
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
          
            event.preventDefault(); 
            
          
            const targetId = link.getAttribute('href').substring(1); 
            
            showSection(targetId);

            
            window.scrollTo(0, 0);
        });
    });

    
    if (ctaButton) {
        ctaButton.addEventListener('click', (event) => {
            event.preventDefault();
            
            const targetId = ctaButton.getAttribute('href').substring(1); 
            showSection(targetId);
        });
    }

    
    showSection('inicio');

});