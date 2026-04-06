document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky Navbar & Scroll Effects ---
  const navbar = document.querySelector('.navbar');
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  const checkScroll = () => {
    // Navbar background
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Animations
    animateElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 50) {
        el.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Trigger on load

  // --- Mobile Menu Toggle ---
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // --- Form Validation (Membership) ---
  const memberForm = document.getElementById('membershipForm');
  if (memberForm) {
    memberForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const inputs = memberForm.querySelectorAll('input[required], select[required]');

      inputs.forEach(input => {
        const errorSpan = input.nextElementSibling;
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ef4444';
          if(errorSpan && errorSpan.classList.contains('form-error')) {
            errorSpan.style.display = 'block';
            errorSpan.textContent = 'This field is required';
          }
        } else {
          input.style.borderColor = 'var(--border-color)';
          if(errorSpan && errorSpan.classList.contains('form-error')) errorSpan.style.display = 'none';
        }
      });

      // Simple email format check
      const email = document.getElementById('email');
      if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
          isValid = false;
          email.style.borderColor = '#ef4444';
          const err = email.nextElementSibling;
          if(err) {
            err.style.display = 'block';
            err.textContent = 'Please enter a valid email address';
          }
        }
      }

      // Passwords match check
      const pwd = document.getElementById('password');
      const cpwd = document.getElementById('confirmPassword');
      if (pwd && cpwd && pwd.value !== cpwd.value) {
        isValid = false;
        cpwd.style.borderColor = '#ef4444';
        const err = cpwd.nextElementSibling;
        if(err) {
          err.style.display = 'block';
          err.textContent = 'Passwords do not match';
        }
      }

      if (isValid) {
        alert('Registration Successful! Welcome to Sanjay Health Club.');
        window.location.href = 'login.html';
      }
    });
  }

  // --- Form Validation (Login) ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;
      const errorMsg = document.getElementById('loginError');

      // Basic dummy validation
      if (user.trim() !== '' && pass.trim() !== '') {
        // Successful login simulation
        localStorage.setItem('currentUser', user); // Store for dashboard
        window.location.href = 'dashboard.html';
      } else {
        errorMsg.style.display = 'block';
        errorMsg.textContent = 'Please enter both username and password';
      }
    });
  }

  // --- Dashboard Logic ---
  const dashboardUser = document.getElementById('dashboardUser');
  const logoutBtn = document.getElementById('logoutBtn');
  if (dashboardUser) {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      window.location.href = 'login.html'; // Redirect if not logged in
    } else {
      dashboardUser.textContent = user;
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('currentUser');
      window.location.href = 'index.html';
    });
  }

  // --- Dynamic Active Navbar Link ---
  const currentPath = window.location.pathname.split('/').pop();
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    if (item.getAttribute('href') === currentPath || (currentPath === '' && item.getAttribute('href') === 'index.html')) {
      item.classList.add('active');
    }
  });

});
