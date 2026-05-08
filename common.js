/*
 * Anzar Digital — Shared JavaScript
 * Used by: index.html, services.html
 *
 * Features:
 *   1. PostHog analytics
 *   2. Navbar scroll effect (shadow on scroll)
 *   3. Mobile menu toggle (hamburger)
 *   4. Scroll reveal (IntersectionObserver)
 *   5. Smooth scroll for anchor links
 *   6. Parallax on hero blobs (desktop only)
 *   7. Contact form reset on load
 *   8. Service tabs (services.html)
 *   8. Form validation before submit
 */


/* =========================================================
   1. PostHog analytics (free, 1M events/mo)
   Change api_host + api key if you use a different project.
   ========================================================= */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init('phc_kTTMJGHFCtaasGtgCXtgfed9NxGsN6RzV6h3LYnWDBbT', {
    api_host: 'https://eu.i.posthog.com',
    person_profiles: 'identified_only'
})


/* =========================================================
   2. Navbar: add "scrolled" class on scroll > 50px
   CSS handles the shadow + smaller padding.
   ========================================================= */
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    });
}


/* =========================================================
   3. Mobile menu: hamburger toggle + keyboard support
   Opens/closes .nav-links, animates hamburger to X.
   ========================================================= */
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

function toggleMenu(forceClose) {
    const isOpen = forceClose ? false : !navLinks.classList.contains('mobile-open');
    navLinks.classList.toggle('mobile-open', isOpen);
    mobileToggle.setAttribute('aria-expanded', isOpen);

    const spans = mobileToggle.querySelectorAll('span');
    if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
}

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => toggleMenu());

    mobileToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(true));
    });
}


/* =========================================================
   4. Scroll reveal: fade-in on elements with class "reveal"
   Uses IntersectionObserver with 100ms stagger delay.
   ========================================================= */
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
}


/* =========================================================
   5. Smooth scroll for anchor links (href="#section")
   Only affects same-page links, not cross-page (services.html#x).
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = navbar ? navbar.offsetHeight : 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});


/* =========================================================
   6. Parallax: hero blobs follow mouse (desktop only)
   ========================================================= */
const heroMesh = document.querySelector('.hero-mesh');

if (heroMesh && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroMesh.style.transform = `translate(${x}px, ${y}px)`;
    });
}


const contactForm = document.querySelector('.contact-form');

/* =========================================================
   7. Service tabs (services.html)
   Buttons with data-tab map to sections with matching id.
   URL hash updates so you can link to a specific tab.
   ========================================================= */
const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.service-section');

function activateTab(tabId) {
    tabs.forEach(t => t.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    const targetTab = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const targetSection = document.getElementById(tabId);

    if (targetTab && targetSection) {
        targetTab.classList.add('active');
        targetSection.classList.add('active');
    }
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        activateTab(tab.dataset.tab);
        history.replaceState(null, '', '#' + tab.dataset.tab);
    });
});

const hash = window.location.hash.replace('#', '');
if (hash) {
    activateTab(hash);
}


/* =========================================================
   8. Form validation + background submit via hidden iframe
   Submits to formsubmit.co in a hidden iframe, then redirects
   to thanks.html so the user never sees the formsubmit page.
   ========================================================= */
if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');

        let isValid = true;

        if (nameInput && nameInput.value.trim() === '') {
            isValid = false;
            alert('Please enter your name.');
            nameInput.focus();
        }

        if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            isValid = false;
            alert('Please enter a valid email address.');
            emailInput.focus();
        }

        if (messageInput && messageInput.value.trim().length < 10) {
            isValid = false;
            alert('Please enter a message with at least 10 characters.');
            messageInput.focus();
        }

        if (!isValid) return;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
        }

        // Create hidden iframe for background submission
        let iframe = document.getElementById('formsubmit-iframe');
        if (!iframe) {
            iframe = document.createElement('iframe');
            iframe.id = 'formsubmit-iframe';
            iframe.name = 'formsubmit-iframe';
            iframe.style.cssText = 'display:none;position:absolute;width:0;height:0;border:0;';
            document.body.appendChild(iframe);
        }

        const savedTarget = contactForm.target;
        const nextInput = contactForm.querySelector('input[name="_next"]');

        // Remove _next so formsubmit.co doesn't redirect the hidden iframe
        if (nextInput) nextInput.remove();

        // Submit to the hidden iframe (bypasses this event listener)
        contactForm.target = 'formsubmit-iframe';
        contactForm.submit();
        contactForm.target = savedTarget;

        // Restore _next for non-JS fallback compatibility
        if (nextInput) contactForm.appendChild(nextInput);

        // Give the browser time to fire the request, then redirect
        setTimeout(() => {
            window.location.href = 'thanks.html';
        }, 1200);
    });
}