
    // Disable right-click and keyboard shortcuts
    document.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return false;
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
        return false;
      }
      if (e.key === 'F12') {
        e.preventDefault();
        return false;
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        return false;
      }
    });

    document.addEventListener('contextmenu', function(e) {
      e.preventDefault();
      return false;
    });

    // ==================== RESPONSIVE CAROUSEL: 4 DESKTOP, 2 MOBILE ====================
    const trackEl = document.getElementById('carouselTrack');
    const slidesArr = Array.from(document.querySelectorAll('.carousel-slide'));
    const prevBtnCar = document.getElementById('prevBtn');
    const nextBtnCar = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentIdx = 0;
    let slidesToShowCount = 4;
    let totalSlidesCount = slidesArr.length;
    let maxIndex = 0;
    let slideWidth = 0;
    let gap = 24;
    
    function updateSlidesToShow() {
      const width = window.innerWidth;
      if (width <= 1024) {
        slidesToShowCount = 2;
      } else {
        slidesToShowCount = 4;
      }
      
      maxIndex = Math.max(0, totalSlidesCount - slidesToShowCount);
      if (currentIdx > maxIndex) currentIdx = maxIndex;
      
      const containerWidth = trackEl.parentElement.clientWidth;
      const totalGapWidth = gap * (slidesToShowCount - 1);
      slideWidth = (containerWidth - totalGapWidth) / slidesToShowCount;
      
      slidesArr.forEach(slide => {
        slide.style.width = `${slideWidth}px`;
        slide.style.flex = `0 0 ${slideWidth}px`;
      });
      
      trackEl.style.gap = `${gap}px`;
      updateCarouselTransform();
      updateDotsUI();
    }
    
    function updateCarouselTransform() {
      const offset = currentIdx * (slideWidth + gap);
      trackEl.style.transform = `translateX(-${offset}px)`;
    }
    
    function goToSlide(index) {
      currentIdx = Math.min(Math.max(0, index), maxIndex);
      updateCarouselTransform();
      updateDotsUI();
    }
    
    function nextSlideFn() {
      if (currentIdx < maxIndex) {
        currentIdx++;
      } else {
        currentIdx = 0;
      }
      updateCarouselTransform();
      updateDotsUI();
    }
    
    function prevSlideFn() {
      if (currentIdx > 0) {
        currentIdx--;
      } else {
        currentIdx = maxIndex;
      }
      updateCarouselTransform();
      updateDotsUI();
    }
    
    function updateDotsUI() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === currentIdx) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }
    
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateSlidesToShow();
      }, 150);
    });
    
    function initCarousel() {
      updateSlidesToShow();
      const galleryVids = document.querySelectorAll('.carousel-slide video');
      galleryVids.forEach(vid => {
        vid.play().catch(e => console.log('Video autoplay muted'));
      });
    }
    
    prevBtnCar.addEventListener('click', prevSlideFn);
    nextBtnCar.addEventListener('click', nextSlideFn);
    
    // Modal functionality
    const modalImg = document.getElementById('imageModal');
    const modalImageEl = document.getElementById('modalImage');
    const closeModalBtn = document.getElementById('closeModal');
    const blurOverlayDiv = document.getElementById('blurOverlay');

    function openImageModal(src) {
      modalImageEl.src = src;
      modalImg.classList.add('active');
      blurOverlayDiv.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeImageModal() {
      modalImg.classList.remove('active');
      blurOverlayDiv.classList.remove('active');
      document.body.style.overflow = '';
      modalImageEl.src = '';
    }

    closeModalBtn.addEventListener('click', closeImageModal);
    blurOverlayDiv.addEventListener('click', closeImageModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalImg.classList.contains('active')) {
        closeImageModal();
      }
    });

    // Video modal
    const videoModalDiv = document.getElementById('videoModal');
    const modalVideoEl = document.getElementById('modalVideo');
    const closeVideoBtn = document.getElementById('closeVideoModal');
    
    function openVideoModal(src) {
      modalVideoEl.src = src;
      videoModalDiv.classList.add('active');
      blurOverlayDiv.classList.add('active');
      document.body.style.overflow = 'hidden';
      modalVideoEl.play();
    }
    
    function closeVideoModalFunc() {
      modalVideoEl.pause();
      modalVideoEl.src = '';
      videoModalDiv.classList.remove('active');
      blurOverlayDiv.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    if (closeVideoBtn) {
      closeVideoBtn.addEventListener('click', closeVideoModalFunc);
    }
    
    if (videoModalDiv) {
      videoModalDiv.addEventListener('click', function(e) {
        if (e.target === videoModalDiv) {
          closeVideoModalFunc();
        }
      });
    }
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && videoModalDiv.classList.contains('active')) {
        closeVideoModalFunc();
      }
    });
    
    // Gallery click handlers
    document.querySelectorAll('.carousel-slide').forEach(slide => {
      slide.addEventListener('click', (e) => {
        e.stopPropagation();
        const type = slide.getAttribute('data-type');
        const src = slide.getAttribute('data-src');
        if (type === 'video' && src) {
          openVideoModal(src);
        } else {
          const img = slide.querySelector('img');
          if (img && img.src) {
            openImageModal(img.src);
          }
        }
      });
    });
    
    // Hackathon links
    const hackathon1 = document.getElementById('hackathon1');
    const hackathon2 = document.getElementById('hackathon2');
    const hackathon3 = document.getElementById('hackathon3');
    const hackathon4 = document.getElementById('hackathon4');

    if (hackathon1) {
      hackathon1.addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://www.facebook.com/share/v/1Aq8rk7hHs/', '_blank');
      });
    }

    if (hackathon2) {
      hackathon2.addEventListener('click', (e) => {
        e.preventDefault();
        openImageModal('assets/image/tigercommando1.jpg');
      });
    }

    if (hackathon3) {
      hackathon3.addEventListener('click', (e) => {
        e.preventDefault();
        openImageModal('assets/image/hack4gov.jpg');
      });
    }

    if (hackathon4) {
      hackathon4.addEventListener('click', (e) => {
        e.preventDefault();
        openImageModal('assets/image/devcon2.jpg');
      });
    }

    // Starfield animation
    const canvas = document.getElementById('starCanvas');
    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStars = [];
    let isDarkMode = false;
    const profileImg = document.getElementById('profileImg');
    let shootingStarInterval = null;

    if (profileImg) {
      profileImg.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      profileImg.style.opacity = '1';
      profileImg.style.transform = 'scale(1)';
    }

    const moonElement = document.createElement('div');
    moonElement.id = 'moon-element';
    moonElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 0px;
      width: 350px;
      height: 350px;
      background-image: url('assets/image/moon.png');
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
      z-index: 5;
      opacity: 0;
      transition: opacity 5s ease;
      pointer-events: none;
      filter: drop-shadow(0 0 20px rgba(255, 255, 200, 0.6));
    `;
    document.body.appendChild(moonElement);

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initStars() {
      stars = [];
      for (let i = 0; i < 150; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2,
          alpha: Math.random() * 0.5 + 0.3,
          speed: 0.002 + Math.random() * 0.003,
          direction: Math.random() > 0.5 ? 1 : -1
        });
      }
    }

    class ShootingStar {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * (canvas.height * 0.3);
        this.length = Math.random() * 120 + 100;
        this.speedX = Math.random() * 2 + 1.2;
        this.speedY = Math.random() * 0.8 + 0.5;
        this.opacity = 1;
        this.size = Math.random() * 1.5 + 1;
        this.trail = [];
        this.life = 1;
        this.fadeSpeed = 0.003;
      }
      
      update() {
        this.trail.unshift({ x: this.x, y: this.y, opacity: this.opacity });
        if (this.trail.length > 40) this.trail.pop();
        
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fadeSpeed;
        this.life -= this.fadeSpeed;
        return this.life > 0 && this.x < canvas.width + this.length && this.y < canvas.height + this.length;
      }
      
      draw() {
        for (let i = 0; i < this.trail.length; i++) {
          const point = this.trail[i];
          const trailOpacity = point.opacity * (1 - i / this.trail.length);
          if (trailOpacity > 0) {
            ctx.beginPath();
            ctx.arc(point.x, point.y, this.size * (1 - i / this.trail.length), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${trailOpacity * 0.4})`;
            ctx.fill();
          }
        }
        
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x - this.length, this.y - this.length * 0.5);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(0.4, `rgba(255, 255, 200, ${this.opacity * 0.8})`);
        gradient.addColorStop(0.7, `rgba(255, 200, 150, ${this.opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(255, 200, 150, 0)`);
        
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.length, this.y - this.length * 0.5);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.size * 1.5;
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
        const headGradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
        headGradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        headGradient.addColorStop(0.5, `rgba(255, 255, 200, ${this.opacity * 0.7})`);
        headGradient.addColorStop(1, `rgba(255, 200, 150, 0)`);
        ctx.fillStyle = headGradient;
        ctx.fill();
      }
    }

    function createShootingStar() {
      if (isDarkMode && Math.random() < 0.7) {
        shootingStars.push(new ShootingStar());
      }
    }

    function drawStars() {
      if (!isDarkMode) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        star.alpha += star.speed * star.direction;
        if (star.alpha >= 0.8) star.direction = -1;
        if (star.alpha <= 0.2) star.direction = 1;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
      });
      
      shootingStars = shootingStars.filter(shootingStar => {
        const keep = shootingStar.update();
        shootingStar.draw();
        return keep;
      });
      
      requestAnimationFrame(drawStars);
    }

    function startStars() { 
      if (isDarkMode) { 
        resizeCanvas(); 
        initStars(); 
        drawStars();
        if (shootingStarInterval) clearInterval(shootingStarInterval);
        shootingStarInterval = setInterval(createShootingStar, 5000);
      } 
    }

    function stopStars() { 
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      shootingStars = [];
      if (shootingStarInterval) {
        clearInterval(shootingStarInterval);
        shootingStarInterval = null;
      }
    }

    window.addEventListener('resize', () => { 
      if (isDarkMode) { 
        resizeCanvas(); 
        initStars(); 
      } 
    });
    resizeCanvas();

    // Music player
    const musicVideo = document.getElementById('backgroundMusic');
    const musicControl = document.getElementById('musicControl');
    const musicStatus = document.getElementById('musicStatus');
    let isMusicPlaying = false;

    function startMusic() {
      musicVideo.play().then(() => {
        isMusicPlaying = true;
        musicControl.style.display = 'flex';
        musicStatus.textContent = 'Music Playing';
      }).catch(() => {
        musicControl.style.display = 'flex';
        musicStatus.textContent = 'Click to Play';
      });
    }

    function stopMusic() {
      musicVideo.pause();
      isMusicPlaying = false;
      musicStatus.textContent = 'Music Paused';
    }

    musicControl.addEventListener('click', () => {
      if (isMusicPlaying) stopMusic();
      else { musicVideo.play(); isMusicPlaying = true; musicStatus.textContent = 'Music Playing'; }
    });

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function setTheme(theme) {
      if (theme === 'light') {
        document.body.classList.remove('dark');
        document.body.classList.add('light');
        themeIcon.className = 'fas fa-moon';
        themeText.textContent = 'Dark';
        localStorage.setItem('theme', 'light');
        isDarkMode = false;
        stopStars();
        if (isMusicPlaying) stopMusic();
        musicControl.style.opacity = '0.5';
        if (profileImg) {
          profileImg.style.transform = 'scale(0.95)';
          profileImg.style.opacity = '0';
          setTimeout(() => {
            profileImg.src = 'assets/image/profile-light.jpg';
            profileImg.onload = function() {
              profileImg.style.opacity = '1';
              profileImg.style.transform = 'scale(1)';
            };
            if (profileImg.complete) {
              profileImg.style.opacity = '1';
              profileImg.style.transform = 'scale(1)';
            }
          }, 400);
        }
        if (moonElement) {
          moonElement.style.transition = 'none';
          moonElement.style.opacity = '0';
          setTimeout(() => {
            moonElement.style.transition = 'opacity 5s ease';
          }, 50);
        }
      } else {
        document.body.classList.remove('light');
        document.body.classList.add('dark');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light';
        localStorage.setItem('theme', 'dark');
        isDarkMode = true;
        startStars();
        startMusic();
        musicControl.style.opacity = '1';
        if (profileImg) {
          profileImg.style.transform = 'scale(0.95)';
          profileImg.style.opacity = '0';
          setTimeout(() => {
            profileImg.src = 'assets/image/profile-night.jpg';
            profileImg.onload = function() {
              profileImg.style.opacity = '1';
              profileImg.style.transform = 'scale(1)';
            };
            if (profileImg.complete) {
              profileImg.style.opacity = '1';
              profileImg.style.transform = 'scale(1)';
            }
          }, 400);
        }
        if (moonElement) {
          moonElement.style.transition = 'opacity 5s ease';
          moonElement.style.opacity = '1';
        }
      }
    }

    setTheme('light');

    themeToggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light');
      setTheme(isLight ? 'dark' : 'light');
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = this.getAttribute('href');
        if (target && target !== '#') {
          e.preventDefault();
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Initialize carousel on load
    window.addEventListener('load', () => { 
      initCarousel();
    });
  