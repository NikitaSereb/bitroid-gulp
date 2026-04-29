// ----- Мобильное меню и бургер -----
const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.header__mobile--menu');

if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('active');

        // Переключаем классы
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        // Обновляем aria-expanded
        burger.setAttribute('aria-expanded', !isOpen);
    });

    // Закрытие мобильного меню при клике на любую ссылку внутри него
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    }); 
}

// Аккордеон для FAQ
document.querySelectorAll('.section__question--item--title').forEach(button => {
  button.addEventListener('click', () => {
    const parentItem = button.closest('.section__question--item');
    const isExpanded = button.getAttribute('aria-expanded') === 'true';

    // Закрываем все остальные (опционально – если нужен аккордеон с одним открытым)
    // Если нужно, чтобы было несколько открытых – закомментируйте этот блок
    document.querySelectorAll('.section__question--item').forEach(item => {
      if (item !== parentItem && item.classList.contains('section__question--item--open')) {
        item.classList.remove('section__question--item--open');
        const otherButton = item.querySelector('.section__question--item--title');
        if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
      }
    });

    // Переключаем текущий
    parentItem.classList.toggle('section__question--item--open');
    button.setAttribute('aria-expanded', !isExpanded);
  });
});

// PHONE
function validatePhone(phone) {
    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    
    if (!phone || phone.trim() === '') {
        return { isValid: false, message: 'Поле телефона обязательно для заполнения' };
    }
    
    if (!phoneRegex.test(phone)) {
        return { isValid: false, message: 'Введите телефон в формате: +7 (999) 999-00-00' };
    }
    
    return { isValid: true, message: '' };
}

// Функция форматирования телефона
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length === 0) {
        input.value = '';
        return;
    }
    
    if (value[0] !== '7' && value[0] !== '8') {
        value = '7' + value;
    }
    
    if (value[0] === '8') {
        value = '7' + value.slice(1);
    }
    
    value = value.slice(0, 11);
    
    let formatted = '';
    if (value.length > 0) {
        formatted = '+7';
        if (value.length > 1) {
            formatted += ' (' + value.slice(1, 4);
        }
        if (value.length > 4) {
            formatted += ') ' + value.slice(4, 7);
        }
        if (value.length > 7) {
            formatted += '-' + value.slice(7, 9);
        }
        if (value.length > 9) {
            formatted += '-' + value.slice(9, 11);
        }
    }
    
    input.value = formatted;
}

// Функция обновления состояния валидации для конкретного поля
function updateValidation(input) {
    const result = validatePhone(input.value);
    
    if (result.isValid) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        
    } else {
        input.classList.remove('valid');
        input.classList.add('invalid'); 
    }
    
    return result;
}

// Находим ВСЕ поля с name="phone"
const phoneInputs = document.querySelectorAll('input[name="phone"]');

// Применяем валидацию к каждому полю
phoneInputs.forEach(phoneInput => {
    // Добавляем класс
    phoneInput.classList.add('phone-input');
    
    // Автоформатирование при вводе
    phoneInput.addEventListener('input', function(e) {
        formatPhoneNumber(this);
        updateValidation(this);
    });
    
    // Проверка при потере фокуса
    phoneInput.addEventListener('blur', function() {
        updateValidation(this);
    });
    
    // Очистка стилей при фокусе
    phoneInput.addEventListener('focus', function() {
        this.classList.remove('invalid');
        this.classList.remove('valid');
        const errorSpan = this.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('phone-error')) {
            errorSpan.textContent = '';
        }
    });
    
    // Инициализация (опционально, если поле уже заполнено)
    if (phoneInput.value) {
        updateValidation(phoneInput);
    }
});

// Перехватываем отправку ВСЕХ форм на странице
const allForms = document.querySelectorAll('form');

allForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        let isFormValid = true;
        
        // Находим все поля с name="phone" внутри этой формы
        const phonesInForm = this.querySelectorAll('input[name="phone"]');
        
        phonesInForm.forEach(phoneInput => {
            const result = updateValidation(phoneInput);
            if (!result.isValid) {
                isFormValid = false;
                phoneInput.focus();
            }
        });
        
        if (!isFormValid) {
            e.preventDefault();
            alert('Пожалуйста, исправьте ошибки в поле(ях) телефона');
            return false;
        }
        
        // Можно добавить дополнительную логику при успешной отправке
        console.log('Форма отправлена, телефоны валидны');
    });
});

// Дополнительная утилита: ручная проверка всех телефонов
window.checkAllPhones = function() {
    const results = [];
    phoneInputs.forEach(phoneInput => {
        const result = validatePhone(phoneInput.value);
        results.push({
            element: phoneInput,
            value: phoneInput.value,
            isValid: result.isValid,
            message: result.message
        });
    });
    console.table(results);
    return results;
};

// Утилита для программного получения значений
window.getAllPhoneValues = function() {
    const phones = [];
    phoneInputs.forEach(phoneInput => {
        phones.push({
            value: phoneInput.value,
            isValid: validatePhone(phoneInput.value).isValid
        });
    });
    return phones;
};

// Утилита для очистки всех полей
window.clearAllPhones = function() {
    phoneInputs.forEach(phoneInput => {
        phoneInput.value = '';
        updateValidation(phoneInput);
    });
};