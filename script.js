// ✅ Variable global para los botones delete
window.app = null;

class DecisionApp {
    constructor() {
        this.options = [];
        this.init();
    }

    init() {
        this.optionInput = document.getElementById('optionInput');
        this.addBtn = document.getElementById('addBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.decideBtn = document.getElementById('decideBtn');
        this.optionsList = document.getElementById('optionsList');
        this.resultSection = document.getElementById('resultSection');
        this.winnerText = document.getElementById('winnerText');
        this.winnerOption = document.getElementById('winnerOption');
        this.newDecisionBtn = document.getElementById('newDecisionBtn');

        this.bindEvents();
        window.app = this; // ✅ Hacer app global
    }

    bindEvents() {
        this.addBtn.onclick = () => this.addOption();
        this.clearBtn.onclick = () => this.clearAll();
        this.decideBtn.onclick = () => this.decide();
        this.newDecisionBtn.onclick = () => this.newDecision();
        
        this.optionInput.onkeypress = (e) => {
            if (e.key === 'Enter') this.addOption();
        };
        
        this.optionInput.oninput = () => this.toggleDecideBtn();
    }

    addOption() {
        const text = this.optionInput.value.trim();
        if (text && !this.options.includes(text)) {
            this.options.push(text);
            this.renderOptions();
            this.optionInput.value = '';
            this.optionInput.focus();
            this.toggleDecideBtn();
        }
    }

    removeOption(index) {
        this.options.splice(index, 1);
        this.renderOptions();
        this.toggleDecideBtn();
    }

    renderOptions() {
        this.optionsList.innerHTML = '';
        this.options.forEach((option, index) => {
            const div = document.createElement('div');
            div.className = 'option-item';
            div.innerHTML = `
                <span class="option-text">${option}</span>
                <button class="delete-btn" onclick="app.removeOption(${index})">✕</button>
            `;
            this.optionsList.appendChild(div);
        });
    }

    clearAll() {
        if (this.options.length === 0) return;
        this.options = [];
        this.renderOptions();
        this.toggleDecideBtn();
    }

    toggleDecideBtn() {
        const hasEnough = this.options.length >= 2;
        this.decideBtn.disabled = !hasEnough;
    }

    decide() {
        if (this.options.length < 2) return;
        
        this.decideBtn.innerHTML = '🎲 ¡Elijiendo...';
        this.decideBtn.disabled = true;
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * this.options.length);
            const winner = this.options[randomIndex];
            this.showResult(winner);
        }, 1500);
    }

    showResult(winner) {
        this.winnerText.textContent = '🎉 ¡Ganador!';
        this.winnerOption.textContent = winner;
        this.resultSection.classList.remove('hidden');
        this.resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    newDecision() {
        // ✅ RESETEO COMPLETO
        this.resultSection.classList.add('hidden');
        this.options = [];
        this.renderOptions();
        this.decideBtn.innerHTML = '🎯 Elegir al azar';
        this.decideBtn.disabled = true;
        this.optionInput.focus();
    }
}

// ✅ Inicializar cuando la página esté lista
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.app = new DecisionApp();
    });
} else {
    window.app = new DecisionApp();
}