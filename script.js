(function () {
    'use strict';

    // ----- Mobile navigation toggle -----
    var navToggle = document.querySelector('.nav-toggle');
    var navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isOpen);
            navMenu.classList.toggle('is-open', !isOpen);
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });

        // Close menu when clicking a nav link (for single-page scroll)
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });

        // Close menu on escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            }
        });
    }

    // ----- Contact form -----
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameInput = form.querySelector('#name');
    var emailInput = form.querySelector('#email');
    var queryInput = form.querySelector('#query');
    var nameError = document.getElementById('name-error');
    var emailError = document.getElementById('email-error');
    var queryError = document.getElementById('query-error');
    var formSuccess = document.getElementById('form-success');

    function showError(el, message) {
        if (!el) return;
        el.textContent = message;
        el.closest('.form-group').classList.add('has-error');
    }

    function clearError(el) {
        if (!el) return;
        el.textContent = '';
        var group = el.closest('.form-group');
        if (group) group.classList.remove('has-error');
    }

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        clearError(nameError);
        clearError(emailError);
        clearError(queryError);
        formSuccess.hidden = true;

        var name = (nameInput && nameInput.value) ? nameInput.value.trim() : '';
        var email = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
        var query = (queryInput && queryInput.value) ? queryInput.value.trim() : '';

        var valid = true;

        if (!name) {
            showError(nameError, 'Please enter your name.');
            valid = false;
        }

        if (!email) {
            showError(emailError, 'Please enter your email.');
            valid = false;
        } else if (!validateEmail(email)) {
            showError(emailError, 'Please enter a valid email address.');
            valid = false;
        }

        if (!query) {
            showError(queryError, 'Please enter your query or message.');
            valid = false;
        }

        if (!valid) {
            (nameError || emailError || queryError).closest('.form-group').querySelector('input, textarea').focus();
            return;
        }

        // Static site: show success message (no server submission)
        formSuccess.hidden = false;
        form.reset();
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Clear field errors on input
    [nameInput, emailInput, queryInput].forEach(function (input) {
        if (input) {
            input.addEventListener('input', function () {
                var err = input.nextElementSibling || input.parentElement.querySelector('.form-error');
                if (err) clearError(err);
            });
        }
    });
})();
