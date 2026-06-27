document.addEventListener('DOMContentLoaded', () => {
  
  /* --- 1. Fixed Header on Scroll --- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* --- 2. Mobile Nav Menu Toggle --- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinksList = document.querySelectorAll('.nav-links a');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  /* --- 3. ScrollSpy (Active Section Highlighting) --- */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a:not(.btn-nav)');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger active state when section takes up middle of page
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  /* --- 4. Hero Typewriter Effect --- */
  const typewriterElement = document.getElementById('typewriter');
  const words = ["AI & ML Solutions", "Full-Stack Web Apps", "Relational Systems", "Intelligent Workflows"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Erasing text
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Speed up erasing
    } else {
      // Typing text
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Default typing speed
    }

    // Checking states
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of typing
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Move to next word
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing if element is found
  if (typewriterElement) {
    type();
  }

  /* --- 5. Projects Filter --- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active states
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
          card.classList.add('show');
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });

  /* --- 6. Contact Copy-to-Clipboard --- */
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const textToCopy = button.getAttribute('data-clipboard');
      
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          // Success State
          button.classList.add('copied');
          const originalIcon = button.innerHTML;
          button.innerHTML = '<i class="fas fa-check"></i>';
          
          // Revert after 2 seconds
          setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = originalIcon;
          }, 2000);
        })
        .catch(err => {
          console.error('Could not copy text: ', err);
        });
    });
  });

  /* --- 7. Form Submission Handler --- */
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('form-status-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate form sending
      formStatus.textContent = "Sending message...";
      formStatus.className = "form-status success"; // Temporarily styling
      
      setTimeout(() => {
        formStatus.textContent = "Thank you! Your message has been sent successfully. I will get back to you soon.";
        formStatus.className = "form-status success";
        contactForm.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }

  /* --- 8. Mouse Coordinate Card Glow Overlay --- */
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* --- 9. Automated Scroll Reveal Injections --- */
  // We dynamically add the scroll reveal class to major section items
  const revealTargets = document.querySelectorAll('section > .container, .skills-category, .project-card, .cert-card, .timeline-item, .edu-card');
  revealTargets.forEach(el => {
    el.classList.add('reveal');
  });

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px', // Trigger reveal when element is 80px from the bottom viewport
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, revealObserverOptions);

  revealTargets.forEach(target => {
    revealObserver.observe(target);
  });
});
