/**
 * Scroll Reveal Animation System
 * Triggers fade-in + slide-up/left/right animations as elements enter the viewport.
 */
(function () {
    'use strict';

    // Elements to observe — any element with a [data-animate] attribute
    // Values: 'fade-up' | 'fade-left' | 'fade-right' | 'fade-in' | 'zoom-in'
    function initScrollReveal() {
        const elements = document.querySelectorAll('[data-animate]');

        if (!elements.length) return;

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const delay = el.getAttribute('data-delay') || '0';
                        setTimeout(function () {
                            el.classList.add('sr-visible');
                        }, parseInt(delay, 10));
                        observer.unobserve(el);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        elements.forEach(function (el) {
            const type = el.getAttribute('data-animate') || 'fade-up';
            el.classList.add('sr-hidden', 'sr-' + type);
            observer.observe(el);
        });
    }

    // Mobile hamburger menu toggle
    function initMobileMenu() {
        const hamburger = document.getElementById('hamburger-btn');
        const navLinks = document.querySelector('.nav-links');
        if (!hamburger || !navLinks) return;

        hamburger.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('nav-open');
            hamburger.setAttribute('aria-expanded', isOpen);
            hamburger.classList.toggle('is-active', isOpen);
        });

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('nav-open');
                hamburger.classList.remove('is-active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initScrollReveal();
        initMobileMenu();
    });
})();
