// 导航菜单切换
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 点击导航链接后关闭菜单
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 平滑滚动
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

// 垃圾分类测试题库
const quizData = [
    {
        item: '矿泉水瓶',
        icon: 'fa-bottle-water',
        type: 'recyclable',
        reason: '塑料瓶可以回收再利用，制成新的塑料制品。'
    },
    {
        item: '废电池',
        icon: 'fa-battery-full',
        type: 'hazardous',
        reason: '电池含有重金属和有害化学物质，必须特殊处理。'
    },
    {
        item: '苹果核',
        icon: 'fa-apple-whole',
        type: 'kitchen',
        reason: '果核属于易腐烂的生物质垃圾，应投入厨余垃圾桶。'
    },
    {
        item: '烟蒂',
        icon: 'fa-smoking',
        type: 'other',
        reason: '烟蒂难以回收且有污染，属于其他垃圾。'
    },
    {
        item: '旧报纸',
        icon: 'fa-newspaper',
        type: 'recyclable',
        reason: '纸张可以回收再造，减少树木砍伐。'
    },
    {
        item: '过期药品',
        icon: 'fa-pills',
        type: 'hazardous',
        reason: '药品含有化学成分，需要特殊处理，避免污染环境。'
    },
    {
        item: '剩饭剩菜',
        icon: 'fa-bowl-food',
        type: 'kitchen',
        reason: '食物残渣易腐烂，可以堆肥或转化为有机肥料。'
    },
    {
        item: '陶瓷碗碎片',
        icon: 'fa-mug-saucer',
        type: 'other',
        reason: '陶瓷制品无法回收利用，应投入其他垃圾。'
    },
    {
        item: '易拉罐',
        icon: 'fa-can-food',
        type: 'recyclable',
        reason: '金属易拉罐可以无限次回收再利用。'
    },
    {
        item: '荧光灯管',
        icon: 'fa-lightbulb',
        type: 'hazardous',
        reason: '灯管含有汞等有害物质，属于有害垃圾。'
    },
    {
        item: '香蕉皮',
        icon: 'fa-seedling',
        type: 'kitchen',
        reason: '果皮是天然有机物，可以堆肥处理。'
    },
    {
        item: '破损塑料袋',
        icon: 'fa-bag-shopping',
        type: 'other',
        reason: '污损的塑料袋难以回收，应投入其他垃圾。'
    },
    {
        item: '玻璃酒瓶',
        icon: 'fa-wine-bottle',
        type: 'recyclable',
        reason: '玻璃可以多次回收利用，节约资源。'
    },
    {
        item: '温度计',
        icon: 'fa-temperature-three-quarters',
        type: 'hazardous',
        reason: '水银温度计含有有毒物质，需特殊处理。'
    },
    {
        item: '茶叶渣',
        icon: 'fa-mug-hot',
        type: 'kitchen',
        reason: '茶叶渣是有机垃圾，可以堆肥。'
    },
    {
        item: '尘土',
        icon: 'fa-broom',
        type: 'other',
        reason: '尘土属于其他垃圾，无法回收。'
    },
    {
        item: '旧衣服',
        icon: 'fa-shirt',
        type: 'recyclable',
        reason: '织物可以回收再利用或捐赠。'
    },
    {
        item: '油漆桶',
        icon: 'fa-paint-roller',
        type: 'hazardous',
        reason: '油漆含有有害化学物质，需特殊处理。'
    },
    {
        item: '西瓜皮',
        icon: 'fa-lemon',
        type: 'kitchen',
        reason: '瓜果皮是易腐烂的有机物。'
    },
    {
        item: '一次性筷子',
        icon: 'fa-utensils',
        type: 'other',
        reason: '使用过的一次性餐具难以回收。'
    }
];

// 测试状态
let currentQuestion = null;
let correctCount = 0;
let wrongCount = 0;
let isAnswered = false;

// DOM 元素
const itemIcon = document.getElementById('itemIcon');
const itemName = document.getElementById('itemName');
const quizResult = document.getElementById('quizResult');
const startQuizBtn = document.getElementById('startQuiz');
const nextQuestionBtn = document.getElementById('nextQuestion');
const correctCountSpan = document.getElementById('correctCount');
const wrongCountSpan = document.getElementById('wrongCount');
const quizButtons = document.querySelectorAll('.quiz-btn');

// 图标映射
const iconMap = {
    'recyclable': 'fa-recycle',
    'hazardous': 'fa-skull-crossbones',
    'kitchen': 'fa-apple-whole',
    'other': 'fa-trash'
};

// 类型名称映射
const typeNameMap = {
    'recyclable': '可回收垃圾',
    'hazardous': '有害垃圾',
    'kitchen': '厨余垃圾',
    'other': '其他垃圾'
};

// 获取随机题目
function getRandomQuestion() {
    const randomIndex = Math.floor(Math.random() * quizData.length);
    return quizData[randomIndex];
}

// 显示题目
function showQuestion(question) {
    currentQuestion = question;
    isAnswered = false;
    
    // 更新图标和物品名称
    itemIcon.innerHTML = `<i class="fas ${question.icon}"></i>`;
    itemName.textContent = question.item;
    
    // 清空结果显示
    quizResult.querySelector('.result-text').textContent = '';
    quizResult.querySelector('.result-text').className = 'result-text';
    
    // 启用所有按钮
    quizButtons.forEach(btn => {
        btn.disabled = false;
    });
}

// 开始测试
function startQuiz() {
    const question = getRandomQuestion();
    showQuestion(question);
    startQuizBtn.style.display = 'none';
    nextQuestionBtn.style.display = 'inline-block';
}

// 下一题
function nextQuestion() {
    if (!isAnswered) {
        alert('请先选择一个答案！');
        return;
    }
    const question = getRandomQuestion();
    showQuestion(question);
}

// 重置测试
function resetQuiz() {
    correctCount = 0;
    wrongCount = 0;
    correctCountSpan.textContent = '0';
    wrongCountSpan.textContent = '0';
    currentQuestion = null;
    isAnswered = false;
    itemIcon.innerHTML = '<i class="fas fa-question"></i>';
    itemName.textContent = '点击"开始测试"';
    quizResult.querySelector('.result-text').textContent = '';
    quizResult.querySelector('.result-text').className = 'result-text';
    startQuizBtn.style.display = 'inline-block';
    nextQuestionBtn.style.display = 'none';
}

// 检查答案
function checkAnswer(selectedType) {
    if (!currentQuestion || isAnswered) return;
    
    isAnswered = true;
    const resultText = quizResult.querySelector('.result-text');
    
    // 禁用所有按钮
    quizButtons.forEach(btn => {
        btn.disabled = true;
    });
    
    if (selectedType === currentQuestion.type) {
        // 答对
        correctCount++;
        correctCountSpan.textContent = correctCount;
        resultText.textContent = `✓ 回答正确！${currentQuestion.reason}`;
        resultText.className = 'result-text correct';
        
        // 添加成功动画
        itemIcon.style.animation = 'none';
        setTimeout(() => {
            itemIcon.style.animation = 'fadeInDown 0.5s ease';
        }, 10);
    } else {
        // 答错
        wrongCount++;
        wrongCountSpan.textContent = wrongCount;
        resultText.textContent = `✗ 回答错误！正确答案是：${typeNameMap[currentQuestion.type]}。${currentQuestion.reason}`;
        resultText.className = 'result-text wrong';
        
        // 添加错误动画
        itemIcon.style.animation = 'none';
        setTimeout(() => {
            itemIcon.style.animation = 'fadeInUp 0.5s ease';
        }, 10);
    }
}

// 事件监听
if (startQuizBtn) {
    startQuizBtn.addEventListener('click', startQuiz);
}

if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', nextQuestion);
}

quizButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedType = btn.getAttribute('data-type');
        checkAnswer(selectedType);
    });
});

// 滚动时导航栏效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    }
    
    lastScroll = currentScroll;
});

// 观察元素进入视口动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease both';
        }
    });
}, observerOptions);

// 观察所有卡片元素
const cards = document.querySelectorAll('.category-card, .tip-card, .stat-card');
cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// 统计数字动画
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('%')) {
            element.textContent = Math.floor(current) + '%';
        } else if (element.textContent.includes('吨')) {
            element.textContent = '1吨';
        } else {
            element.textContent = Math.floor(current) + '%';
        }
    }, 16);
}

// 当统计区域进入视口时触发数字动画
const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(num => {
                const text = num.textContent;
                if (text.includes('%')) {
                    const value = parseInt(text);
                    num.textContent = '0%';
                    animateNumber(num, value);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// 添加键盘快捷键支持
document.addEventListener('keydown', (e) => {
    if (!currentQuestion) return;
    
    switch(e.key) {
        case '1':
            if (!isAnswered) checkAnswer('recyclable');
            break;
        case '2':
            if (!isAnswered) checkAnswer('hazardous');
            break;
        case '3':
            if (!isAnswered) checkAnswer('kitchen');
            break;
        case '4':
            if (!isAnswered) checkAnswer('other');
            break;
        case 'Enter':
            if (isAnswered) nextQuestion();
            break;
    }
});

// 添加提示：显示键盘快捷键
const quizContainer = document.querySelector('.quiz-container');
if (quizContainer) {
    const keyboardHint = document.createElement('p');
    keyboardHint.style.textAlign = 'center';
    keyboardHint.style.color = 'var(--text-light)';
    keyboardHint.style.fontSize = '0.9rem';
    keyboardHint.style.marginTop = '1rem';
    keyboardHint.innerHTML = '💡 提示：可使用键盘 1-4 选择答案，Enter 键进入下一题';
    quizContainer.appendChild(keyboardHint);
}

// 页面加载完成
console.log('垃圾分类环保网页加载完成！');
console.log('让我们一起保护环境，从垃圾分类做起！🌱');
