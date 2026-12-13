
document.addEventListener('DOMContentLoaded', function () {
    var menuToggle = document.getElementById('menu-toggle');
    var navigation = document.getElementById('navigation');

    if (menuToggle && navigation) {
        menuToggle.addEventListener('click', function () {
            var isOpen = navigation.classList.toggle('open');

            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Закрыть меню' : 'Открыть меню'
            );
        });

        var navigationLinks = navigation.querySelectorAll('a');

        navigationLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navigation.classList.remove('open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Открыть меню');
            });
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 800) {
                navigation.classList.remove('open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    var filterButtons = document.querySelectorAll('.filter-button');
    var menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var selectedCategory = button.getAttribute('data-filter');

            filterButtons.forEach(function (item) {
                item.classList.remove('active');
            });

            button.classList.add('active');

            menuCards.forEach(function (card) {
                var category = card.getAttribute('data-category');

                if (selectedCategory === 'all' || category === selectedCategory) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    var bookingForm = document.getElementById('booking-form');
    var formMessage = document.getElementById('form-message');
    var dateInput = document.getElementById('booking-date');
    var phoneInput = document.getElementById('booking-phone');

    function getToday() {
        var today = new Date();
        var year = today.getFullYear();
        var month = String(today.getMonth() + 1).padStart(2, '0');
        var day = String(today.getDate()).padStart(2, '0');

        return year + '-' + month + '-' + day;
    }

    if (dateInput) {
        dateInput.min = getToday();
    }

    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            phoneInput.setCustomValidity('');

            var digits = phoneInput.value.replace(/\D/g, '');

            if (digits.length < 10) {
                phoneInput.setCustomValidity('Введите корректный номер телефона.');
            }
        });
    }

    if (bookingForm && formMessage) {
        bookingForm.addEventListener('submit', function (event) {
            event.preventDefault();

            var nameInput = document.getElementById('booking-name');
            var guestsInput = document.getElementById('booking-guests');

            if (!nameInput || !phoneInput || !dateInput || !guestsInput) {
                formMessage.textContent = 'Не удалось проверить форму. Попробуйте позже.';
                return;
            }

            var name = nameInput.value.trim();
            var phone = phoneInput.value.trim();
            var date = dateInput.value;
            var guests = guestsInput.value;

            if (!name) {
                formMessage.textContent = 'Пожалуйста, введите ваше имя.';
                nameInput.focus();
                return;
            }

            var digits = phone.replace(/\D/g, '');

            if (digits.length < 10) {
                formMessage.textContent = 'Проверьте правильность номера телефона.';
                phoneInput.focus();
                return;
            }

            if (!date) {
                formMessage.textContent = 'Выберите дату посещения.';
                dateInput.focus();
                return;
            }

            if (date < getToday()) {
                formMessage.textContent = 'Нельзя выбрать дату в прошлом.';
                dateInput.focus();
                return;
            }

            if (!guests) {
                formMessage.textContent = 'Выберите количество гостей.';
                guestsInput.focus();
                return;
            }

            formMessage.textContent =
                'Спасибо, ' + name + '! Демонстрационная заявка заполнена.';

            bookingForm.reset();
            dateInput.min = getToday();
        });
    }

    var animatedElements = document.querySelectorAll(
        '.intro-grid, .intro-image, .menu-card, .chef-image, .chef-content, .experience-item, .gallery-item, .review-card'
    );

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        animatedElements.forEach(function (element) {
            element.classList.add('reveal');
            observer.observe(element);
        });
    }

    var currentYear = document.querySelector('.footer-bottom');

    if (currentYear) {
        var yearText = currentYear.querySelector('span');

        if (yearText) {
            yearText.textContent = '© ' + new Date().getFullYear() + ' VERONA. DEMO PROJECT.';
        }
    }
});

