// Function to toggle content visibility
function toggleContent(id) {
    const element = document.getElementById(id).querySelector('.hidden');
    if (element.style.display === 'none' || element.style.display === '') {
        element.style.display = 'block';
    } else {
        element.style.display = 'none';
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced quiz with multiple questions
let currentQuestion = 0;
const questions = [
    {
        question: "Вопрос 1: Что такое SQL?",
        answers: {
            a: "Язык запросов к базам данных",
            b: "Язык разметки",
            c: "Операционная система"
        },
        correct: "a"
    },
    {
        question: "Вопрос 2: Какой язык используется для веб-разработки?",
        answers: {
            a: "Python",
            b: "JavaScript",
            c: "C++"
        },
        correct: "b"
    },
    {
        question: "Вопрос 3: Что такое алгоритм?",
        answers: {
            a: "Программа на компьютере",
            b: "Последовательность шагов для решения задачи",
            c: "Тип данных"
        },
        correct: "b"
    },
    {
        question: "Вопрос 4: Что такое ООП?",
        answers: {
            a: "Объектно-ориентированное программирование",
            b: "Операционная система",
            c: "Оптимизация производительности"
        },
        correct: "a"
    }
];

function loadQuestion() {
    if (currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        document.getElementById('question').textContent = q.question;
        document.querySelectorAll('#quiz-container button').forEach((btn, index) => {
            const key = ['a', 'b', 'c'][index];
            btn.textContent = key + ') ' + q.answers[key];
        });
        document.getElementById('result').textContent = '';
    } else {
        document.getElementById('question').textContent = 'Тест завершен!';
        document.querySelectorAll('#quiz-container button').forEach(btn => btn.style.display = 'none');
        document.getElementById('result').textContent = 'Поздравляем! Вы прошли тест.';
        document.getElementById('result').style.color = '#00d4ff';

        // Add restart button
        const restartButton = document.createElement('button');
        restartButton.textContent = 'Пройти тест заново';
        restartButton.className = 'quiz-button';
        restartButton.onclick = restartQuiz;
        document.getElementById('quiz-container').appendChild(restartButton);
    }
}

function answerQuiz(answer) {
    const correct = questions[currentQuestion].correct;
    const result = document.getElementById('result');
    if (answer === correct) {
        result.textContent = 'Правильно!';
        result.style.color = '#00d4ff';
        currentQuestion++;
        setTimeout(loadQuestion, 1500);
    } else {
        result.textContent = 'Неправильно. Попробуйте еще раз!';
        result.style.color = '#ff6b6b';
    }
}

function restartQuiz() {
    currentQuestion = 0;
    document.querySelectorAll('#quiz-container button').forEach(btn => btn.style.display = 'inline-block');
    const restartBtn = document.querySelector('#quiz-container button:last-child');
    if (restartBtn && restartBtn.textContent === 'Пройти тест заново') {
        restartBtn.remove();
    }
    loadQuestion();
}

// Modal for contact form
function showModal(message) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: linear-gradient(135deg, #1e1e2e, #2a2a3e);
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    `;

    const messageElement = document.createElement('p');
    messageElement.textContent = message;
    messageElement.style.cssText = `
        color: #e0e0e0;
        font-size: 1.1rem;
        margin-bottom: 1.5rem;
    `;

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Закрыть';
    closeButton.style.cssText = `
        background: linear-gradient(135deg, #00d4ff, #007bff);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    `;

    closeButton.onclick = () => {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => document.body.removeChild(modal), 300);
    };

    modalContent.appendChild(messageElement);
    modalContent.appendChild(closeButton);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}

// Enhanced contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.email || !data.message) {
            showModal('Пожалуйста, заполните все обязательные поля.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showModal('Пожалуйста, введите корректный email адрес.');
            return;
        }

        // Success message
        showModal('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
        this.reset();
    });
}

// Add scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.topic-card, .resource-item, .faq-item, .news-item, .testimonial');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}

// Throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(handleScrollAnimations, 10);
});

// Initialize animations on load
window.addEventListener('load', function() {
    loadQuestion();
    handleScrollAnimations();
});
