class LoveTracker {
    constructor() {
        this.startDate = null;
        this.timerInterval = null;
        this.initializeApp();
    }

    initializeApp() {
        this.loadSavedDate();
        this.setupEventListeners();
        this.createFloatingHearts();
        this.startTimer();
    }

    setupEventListeners() {
        document.getElementById('saveDate').addEventListener('click', () => {
            this.saveStartDate();
        });

        document.getElementById('startDate').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveStartDate();
            }
        });
    }

    loadSavedDate() {
        const savedDate = localStorage.getItem('relationshipStartDate');
        if (savedDate) {
            this.startDate = new Date(savedDate);
            document.getElementById('startDate').value = this.formatDateForInput(this.startDate);
            this.showTimerSection();
        }
    }

    saveStartDate() {
        const dateInput = document.getElementById('startDate').value;
        
        if (!dateInput) {
            alert('Пожалуйста, выберите дату начала отношений');
            return;
        }

        this.startDate = new Date(dateInput);
        
        if (this.startDate > new Date()) {
            alert('Дата не может быть в будущем!');
            return;
        }

        localStorage.setItem('relationshipStartDate', this.startDate.toISOString());
        this.showTimerSection();
        this.updateTimer();
    }

    showTimerSection() {
        document.getElementById('timerSection').style.display = 'block';
        document.querySelector('.date-input-section').style.marginBottom = '20px';
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            if (this.startDate) {
                this.updateTimer();
            }
        }, 1000);
    }

    updateTimer() {
        if (!this.startDate) return;

        const now = new Date();
        const diff = now - this.startDate;

        this.updateTimeUnits(diff);
        this.updateTotalDays(diff);
        this.updateMilestones();
    }

    updateTimeUnits(diff) {
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        const years = Math.floor(days / 365);
        const remainingDays = days % 365;
        const months = Math.floor(remainingDays / 30);
        const finalDays = remainingDays % 30;

        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = finalDays;
        document.getElementById('hours').textContent = hours % 24;
        document.getElementById('minutes').textContent = minutes % 60;
        document.getElementById('seconds').textContent = seconds % 60;
    }

    updateTotalDays(diff) {
        const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById('totalDays').textContent = `${totalDays.toLocaleString()} дней`;
    }

    updateMilestones() {
        const milestones = [
            { days: 100, name: '100 дней вместе' },
            { days: 365, name: '1 год отношений' },
            { days: 500, name: '500 дней любви' },
            { days: 730, name: '2 года вместе' },
            { days: 1000, name: '1000 счастливых дней' },
            { days: 1825, name: '5 лет отношений' }
        ];

        const currentDays = Math.floor((new Date() - this.startDate) / (1000 * 60 * 60 * 24));
        const milestoneList = document.getElementById('milestoneList');
        milestoneList.innerHTML = '';

        for (const milestone of milestones) {
            if (milestone.days > currentDays) {
                const daysLeft = milestone.days - currentDays;
                const milestoneDate = new Date(this.startDate.getTime() + milestone.days * 24 * 60 * 60 * 1000);
                
                const milestoneElement = document.createElement('div');
                milestoneElement.className = 'milestone-item';
                milestoneElement.innerHTML = `
                    <div class="milestone-date">${milestone.name}</div>
                    <div class="milestone-days">
                        Через ${daysLeft} дней • ${this.formatDate(milestoneDate)}
                    </div>
                `;
                milestoneList.appendChild(milestoneElement);
            }
        }

        if (milestoneList.children.length === 0) {
            milestoneList.innerHTML = '<div class="milestone-item">Все вехи пройдены! Поздравляем! 🎉</div>';
        }
    }

    formatDate(date) {
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    formatDateForInput(date) {
        return date.toISOString().split('T')[0];
    }

    createFloatingHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        const heartCount = 15;

        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                this.createHeart(heartsContainer);
            }, i * 500);
        }

        setInterval(() => {
            this.createHeart(heartsContainer);
        }, 2000);
    }

    createHeart(container) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.className = 'heart';
        
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        heart.style.left = `${left}vw`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }
}

// Цитаты о любви для ротации
const loveQuotes = [
    "Любовь измеряется не временем, а моментами, которые делают время стоящим",
    "Самое главное в отношениях - это не количество времени, а его качество",
    "Истинная любовь не знает срока годности",
    "Каждая секунда с тобой - это подарок судьбы",
    "Любовь - это когда обычные дни становятся особенными",
    "Вместе мы пишем историю нашей любви с каждой прожитой секундой",
    "Настоящая любовь только крепнет с течением времени"
];

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    new LoveTracker();
    
    // Ротация цитат
    const quoteElement = document.getElementById('quoteText');
    let quoteIndex = 0;
    
    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % loveQuotes.length;
        quoteElement.style.opacity = '0';
        
        setTimeout(() => {
            quoteElement.textContent = loveQuotes[quoteIndex];
            quoteElement.style.opacity = '1';
        }, 500);
    }, 5000);
});