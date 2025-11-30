document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    console.log('Script loaded'); // Для отладки
    console.log('Burger element:', burger); // Для отладки
    console.log('Menu element:', navMenu); // Для отладки

    // Функция переключения меню
    function toggleMenu() {
        console.log('Toggle menu called'); // Для отладки
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
       
        // Блокировка прокрутки тела при открытом меню
        if (navMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }

    // Обработчик клика по бургер-иконке
    if (burger) {
        burger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Burger clicked'); // Для отладки
            toggleMenu();
        });
    } else {
        console.error('Burger element not found!');
    }

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Menu link clicked'); // Для отладки
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            body.style.overflow = '';
        });
    });

    // Закрытие меню при клике вне области
    document.addEventListener('click', function(event) {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(event.target) &&
            !burger.contains(event.target)) {
            console.log('Click outside menu'); // Для отладки
            toggleMenu();
        }
    });

    // Закрытие меню при нажатии Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            console.log('Escape pressed'); // Для отладки
            toggleMenu();
        }
    });
});