// RU Player Interactive Scripts, OS Detection & Studio Interactions

let currentPlatform = 'windows';
let userManuallySelected = false;

const WINDOWS_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>';
const ANDROID_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67c-.19-.29-.55-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C3.52 11.09 1.65 14 1.5 17.5h21c-.15-3.5-2.02-6.41-4.9-8.02zM8.5 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>';

// 1. Intelligent OS & Device Detection
function detectPlatform() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('platform') === 'android' || urlParams.has('android')) return 'android';
        if (urlParams.get('platform') === 'windows' || urlParams.has('windows')) return 'windows';

        const hash = (window.location.hash || '').toLowerCase();
        if (hash.includes('android')) return 'android';
        if (hash.includes('windows')) return 'windows';
    } catch (e) {}

    const ua = (navigator.userAgent || navigator.vendor || window.opera || '').toLowerCase();

    if (ua.includes('android')) {
        return 'android';
    }

    if (navigator.userAgentData) {
        if (navigator.userAgentData.mobile === true) {
            return 'android';
        }
        if (navigator.userAgentData.platform) {
            const p = navigator.userAgentData.platform.toLowerCase();
            if (p.includes('android')) return 'android';
        }
    }

    const isMobileWidth = window.innerWidth <= 768;
    const hasTouch = (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) || ('ontouchstart' in window);
    const isMobileDevice = /mobi|tablet|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua);

    if (isMobileWidth || (hasTouch && window.innerWidth <= 1024) || isMobileDevice) {
        return 'android';
    }

    if (ua.includes('windows') || ua.includes('win32') || ua.includes('win64')) {
        return 'windows';
    }

    return window.innerWidth <= 900 ? 'android' : 'windows';
}

// 2. Toggle Platform (Windows <-> Android)
function togglePlatform() {
    const nextPlatform = (currentPlatform === 'windows') ? 'android' : 'windows';
    switchPlatform(nextPlatform, true);
}

// 3. Switch all visual states on the website
function switchPlatform(platform, isManual) {
    if (!platform) platform = 'windows';
    currentPlatform = platform;

    if (isManual === true) {
        userManuallySelected = true;
    }

    const badgeIcon = document.getElementById('os-badge-icon');
    const badgeText = document.getElementById('os-badge-text');
    const switchBtnText = document.getElementById('os-switch-text');
    const heroPlatformName = document.getElementById('hero-platform-name');
    const gallerySubtitle = document.getElementById('gallery-subtitle');
    const heroWinCta = document.getElementById('hero-win-cta');
    const heroMsBadge = document.getElementById('hero-ms-badge');
    const heroPlayBadge = document.getElementById('hero-play-badge');
    const heroAndroidApkBtn = document.getElementById('hero-android-apk-btn');
    const altBox = document.getElementById('switch-alternative-box');

    if (platform === 'android') {
        if (badgeIcon) badgeIcon.innerHTML = ANDROID_SVG;
        if (badgeText) badgeText.textContent = 'Android Mobile Edition';
        if (switchBtnText) switchBtnText.textContent = 'Switch to Windows';
        if (heroPlatformName) heroPlatformName.textContent = 'Android Mobile';
        if (gallerySubtitle) gallerySubtitle.textContent = 'Showing official Android 4K & Mobile screenshots.';
        if (heroWinCta) heroWinCta.style.display = 'none';
        if (heroMsBadge) heroMsBadge.style.display = 'none';
        if (heroPlayBadge) heroPlayBadge.style.display = 'inline-flex';
        if (heroAndroidApkBtn) heroAndroidApkBtn.style.display = 'inline-flex';
        if (altBox) {
            altBox.innerHTML = 'Looking for desktop? <a href="javascript:void(0)" onclick="togglePlatform()">Switch to Windows 11 / 10 version &rarr;</a>';
        }
    } else {
        if (badgeIcon) badgeIcon.innerHTML = WINDOWS_SVG;
        if (badgeText) badgeText.textContent = 'Windows 11 / 10 Edition';
        if (switchBtnText) switchBtnText.textContent = 'Switch to Android';
        if (heroPlatformName) heroPlatformName.textContent = 'Windows 11 & 10';
        if (gallerySubtitle) gallerySubtitle.textContent = 'Showing official Windows 11 / 10 high-resolution desktop screenshots.';
        if (heroWinCta) heroWinCta.style.display = 'inline-flex';
        if (heroMsBadge) heroMsBadge.style.display = 'inline-flex';
        if (heroPlayBadge) heroPlayBadge.style.display = 'none';
        if (heroAndroidApkBtn) heroAndroidApkBtn.style.display = 'none';
        if (altBox) {
            altBox.innerHTML = 'Looking for mobile? <a href="javascript:void(0)" onclick="togglePlatform()">Switch to Android Mobile version &rarr;</a>';
        }
    }

    // Hero showcase views
    const winView = document.getElementById('windows-view');
    const andView = document.getElementById('android-view');
    if (platform === 'android') {
        if (winView) winView.classList.remove('active');
        if (andView) andView.classList.add('active');
    } else {
        if (andView) andView.classList.remove('active');
        if (winView) winView.classList.add('active');
    }

    // Gallery showcase views
    const winGal = document.getElementById('windows-gallery');
    const andGal = document.getElementById('android-gallery');
    if (platform === 'android') {
        if (winGal) { winGal.classList.remove('active'); winGal.style.display = 'none'; }
        if (andGal) { andGal.classList.add('active'); andGal.style.display = 'grid'; }
    } else {
        if (andGal) { andGal.classList.remove('active'); andGal.style.display = 'none'; }
        if (winGal) { winGal.classList.add('active'); winGal.style.display = 'grid'; }
    }

    // Download Hub panels
    const winDl = document.getElementById('windows-downloads');
    const andDl = document.getElementById('android-downloads');
    if (platform === 'android') {
        if (winDl) winDl.style.display = 'none';
        if (andDl) andDl.style.display = 'block';
    } else {
        if (andDl) andDl.style.display = 'none';
        if (winDl) winDl.style.display = 'block';
    }
}

// 4. Mobile Menu Controls
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
        mobileNav.classList.toggle('open');
    }
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
        mobileNav.classList.remove('open');
    }
}

// 5. Lightbox preview for screenshots
function openLightbox(src, caption) {
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const modalCaption = document.getElementById('lightbox-caption');
    if (modal && modalImg) {
        modalImg.src = src;
        if (modalCaption) modalCaption.textContent = caption || '';
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// 6. Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    const initialPlatform = detectPlatform();
    switchPlatform(initialPlatform, false);

    // Navbar scroll state
    const navbar = document.getElementById('navbar');
    const updateNavbar = () => {
        if (!navbar) return;
        if (window.scrollY > 18) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });

    // Cursor-reactive spotlight effect on cards
    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });

    // Scroll Reveal with IntersectionObserver
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('visible'));
    }

    // Responsive Auto-Switch on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        if (!userManuallySelected) {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                const resizedPlatform = detectPlatform();
                switchPlatform(resizedPlatform, false);
            }, 150);
        }
    });

    // Smooth navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});
