class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentInput = '';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetDisplay = false;
        this.memory = 0;
        this.themeBtn = document.getElementById('theme-btn');
        this.init();
    }

    init() {
        // Button event listeners
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const value = e.target.dataset.value;
                this.handleInput(value);
                this.animateButton(e.target);
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            const key = e.key;
            if (key >= '0' && key <= '9') {
                this.handleInput(key);
            } else if (key === '.') {
                this.handleInput('.');
            } else if (key === '+' || key === '-' || key === '*' || key === '/') {
                this.handleInput(key);
            } else if (key === 'Enter' || key === '=') {
                this.handleInput('=');
            } else if (key === 'Backspace') {
                this.handleInput('C');
            } else if (key === '(') {
                this.handleInput('(');
            } else if (key === ')') {
                this.handleInput(')');
            }
        });

        // Theme toggle
        this.themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            this.themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
        });
    }

    handleInput(value) {
        if (value === 'C') {
            this.clear();
        } else if (value === '=') {
            this.calculate();
        } else if (['+', '-', '*', '/', '(', ')', '^'].includes(value)) {
            this.handleOperator(value);
        } else if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'sqrt', 'exp', 'pi', 'e', 'fact', 'inv', 'deg'].includes(value)) {
            this.handleScientific(value);
        } else {
            this.appendNumber(value);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetDisplay) {
            this.currentInput = '';
            this.shouldResetDisplay = false;
        }
        if (number === '.' && this.currentInput.includes('.')) return;
        this.currentInput += number;
    }

    handleOperator(operator) {
        if (this.currentInput === '' && operator !== '(' && operator !== ')') return;
        if (this.shouldResetDisplay) {
            this.shouldResetDisplay = false;
        }
        this.currentInput += operator;
    }

    handleScientific(func) {
        if (this.shouldResetDisplay) {
            this.shouldResetDisplay = false;
        }
        this.currentInput += func + '(';
    }

    calculate() {
        try {
            // Basic validation
            if (this.currentInput === '') return;

            // Replace × and ÷ with * and /
            let expression = this.currentInput.replace(/×/g, '*').replace(/÷/g, '/');

            // Evaluate the expression
            const result = this.evaluateExpression(expression);

            if (isNaN(result) || !isFinite(result)) {
                throw new Error('Invalid calculation');
            }

            this.currentInput = result.toString();
            this.shouldResetDisplay = true;
        } catch (error) {
            this.currentInput = 'Error';
            this.shouldResetDisplay = true;
        }
    }

    evaluateExpression(expression) {
        // Replace scientific functions with Math equivalents
        expression = expression.replace(/sin\(/g, 'Math.sin(');
        expression = expression.replace(/cos\(/g, 'Math.cos(');
        expression = expression.replace(/tan\(/g, 'Math.tan(');
        expression = expression.replace(/asin\(/g, 'Math.asin(');
        expression = expression.replace(/acos\(/g, 'Math.acos(');
        expression = expression.replace(/atan\(/g, 'Math.atan(');
        expression = expression.replace(/log\(/g, 'Math.log10(');
        expression = expression.replace(/ln\(/g, 'Math.log(');
        expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
        expression = expression.replace(/exp\(/g, 'Math.exp(');
        expression = expression.replace(/pi/g, 'Math.PI');
        expression = expression.replace(/e/g, 'Math.E');
        expression = expression.replace(/\^/g, '**');

        // Handle factorial and inverse
        expression = this.handleFactorial(expression);
        expression = this.handleInverse(expression);

        // Simple evaluation using Function constructor for safety
        // This is safer than eval for basic arithmetic
        try {
            return Function('"use strict"; return (' + expression + ')')();
        } catch {
            throw new Error('Invalid expression');
        }
    }

    handleFactorial(expression) {
        // Replace fact(n) with factorial calculation
        return expression.replace(/fact\((\d+)\)/g, (match, n) => {
            n = parseInt(n);
            if (n < 0) return 'NaN';
            let result = 1;
            for (let i = 2; i <= n; i++) {
                result *= i;
            }
            return result.toString();
        });
    }

    handleInverse(expression) {
        // Replace inv(n) with 1/n
        return expression.replace(/inv\(([^)]+)\)/g, '(1/($1))');
    }

    clear() {
        this.currentInput = '';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetDisplay = false;
    }

    updateDisplay() {
        this.display.value = this.currentInput || '0';
    }

    animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 100);
    }
}

// Liquid Background Animation
class LiquidBackground {
    constructor() {
        this.canvas = document.getElementById('liquid-bg');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.numParticles = 50;
        this.init();
        this.animate();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 100 + 50,
                color: this.getRandomColor(),
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    getRandomColor() {
        const colors = [
            'rgba(102, 126, 234, 0.3)',
            'rgba(118, 75, 162, 0.3)',
            'rgba(74, 144, 226, 0.3)',
            'rgba(155, 89, 182, 0.3)',
            'rgba(52, 152, 219, 0.3)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < -particle.size) particle.x = this.canvas.width + particle.size;
            if (particle.x > this.canvas.width + particle.size) particle.x = -particle.size;
            if (particle.y < -particle.size) particle.y = this.canvas.height + particle.size;
            if (particle.y > this.canvas.height + particle.size) particle.y = -particle.size;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.fill();

            // Add some wave-like movement
            particle.vx += (Math.random() - 0.5) * 0.1;
            particle.vy += (Math.random() - 0.5) * 0.1;

            // Dampen velocity
            particle.vx *= 0.99;
            particle.vy *= 0.99;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize calculator and liquid background
const calculator = new Calculator();
const liquidBg = new LiquidBackground();
