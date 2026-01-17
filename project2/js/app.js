/**
 * 弱密码识别工具 - 主应用逻辑
 */

// 全局变量
let currentLang = 'zh';
let isPasswordVisible = false;

// DOM元素
const elements = {
    passwordInput: null,
    togglePassword: null,
    analyzeBtn: null,
    clearBtn: null,
    generateBtn: null,
    resultSection: null,
    strengthLevel: null,
    progressBar: null,
    strengthScore: null,
    suggestionsList: null,
    langToggle: null,
    helpBtn: null,
    generateModal: null,
    closeModal: null,
    generateActionBtn: null,
    passwordLength: null,
    lengthDisplay: null,
    includeUppercase: null,
    includeLowercase: null,
    includeNumbers: null,
    includeSymbols: null,
    generatedPassword: null,
    copyPassword: null,
    helpModal: null,
    closeHelpModal: null
};

// 初始化应用
function initApp() {
    // 获取DOM元素
    elements.passwordInput = document.getElementById('passwordInput');
    elements.togglePassword = document.getElementById('togglePassword');
    elements.analyzeBtn = document.getElementById('analyzeBtn');
    elements.clearBtn = document.getElementById('clearBtn');
    elements.generateBtn = document.getElementById('generateBtn');
    elements.resultSection = document.getElementById('resultSection');
    elements.strengthLevel = document.getElementById('strengthLevel');
    elements.progressBar = document.getElementById('progressBar');
    elements.strengthScore = document.getElementById('strengthScore');
    elements.suggestionsList = document.getElementById('suggestionsList');
    elements.langToggle = document.getElementById('langToggle');
    elements.helpBtn = document.getElementById('helpBtn');
    elements.generateModal = document.getElementById('generateModal');
    elements.closeModal = document.getElementById('closeModal');
    elements.generateActionBtn = document.getElementById('generateActionBtn');
    elements.passwordLength = document.getElementById('passwordLength');
    elements.lengthDisplay = document.getElementById('lengthDisplay');
    elements.includeUppercase = document.getElementById('includeUppercase');
    elements.includeLowercase = document.getElementById('includeLowercase');
    elements.includeNumbers = document.getElementById('includeNumbers');
    elements.includeSymbols = document.getElementById('includeSymbols');
    elements.generatedPassword = document.getElementById('generatedPassword');
    elements.copyPassword = document.getElementById('copyPassword');
    elements.helpModal = document.getElementById('helpModal');
    elements.closeHelpModal = document.getElementById('closeHelpModal');

    // 绑定事件
    bindEvents();

    // 初始化语言
    updateLanguage(currentLang);
}

// 绑定事件
function bindEvents() {
    // 密码输入框事件
    elements.passwordInput.addEventListener('input', handlePasswordInput);
    elements.passwordInput.addEventListener('keypress', handleKeyPress);

    // 切换密码显示/隐藏
    elements.togglePassword.addEventListener('click', togglePasswordVisibility);

    // 检测按钮
    elements.analyzeBtn.addEventListener('click', analyzePassword);

    // 清除按钮
    elements.clearBtn.addEventListener('click', clearAll);

    // 生成密码按钮
    elements.generateBtn.addEventListener('click', openGenerateModal);

    // 语言切换
    elements.langToggle.addEventListener('click', toggleLanguage);

    // 帮助按钮
    elements.helpBtn.addEventListener('click', openHelpModal);

    // 生成密码模态框
    elements.closeModal.addEventListener('click', closeGenerateModal);
    elements.generateActionBtn.addEventListener('click', generatePassword);
    elements.passwordLength.addEventListener('input', updateLengthDisplay);

    // 复制密码
    elements.copyPassword.addEventListener('click', copyToClipboard);

    // 帮助模态框
    elements.closeHelpModal.addEventListener('click', closeHelpModal);

    // 点击模态框外部关闭
    elements.generateModal.addEventListener('click', handleModalClick);
    elements.helpModal.addEventListener('click', handleModalClick);
}

// 处理密码输入
function handlePasswordInput() {
    const password = elements.passwordInput.value;
    if (password.length > 0) {
        // 可以在这里添加实时预览功能
    }
}

// 处理键盘按键
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        analyzePassword();
    }
}

// 切换密码显示/隐藏
function togglePasswordVisibility() {
    isPasswordVisible = !isPasswordVisible;
    elements.passwordInput.type = isPasswordVisible ? 'text' : 'password';
    elements.togglePassword.querySelector('.eye-icon').textContent = isPasswordVisible ? '🙈' : '👁️';
}

// 分析密码
function analyzePassword() {
    const password = elements.passwordInput.value.trim();

    if (!password) {
        showNotification(currentLang === 'zh' ? '请输入密码' : 'Please enter a password', 'warning');
        return;
    }

    // 显示加载状态
    elements.analyzeBtn.disabled = true;
    elements.analyzeBtn.textContent = currentLang === 'zh' ? '分析中...' : 'Analyzing...';

    // 模拟异步处理（实际是同步的，但为了用户体验）
    setTimeout(() => {
        // 分析密码
        const analysis = passwordAnalyzer.analyze(password);

        // 显示结果
        displayResults(analysis);

        // 恢复按钮状态
        elements.analyzeBtn.disabled = false;
        elements.analyzeBtn.textContent = currentLang === 'zh' ? '🔍 检测密码强度' : '🔍 Analyze Password';
    }, 300);
}

// 显示分析结果
function displayResults(analysis) {
    // 显示结果区域
    elements.resultSection.classList.remove('hidden');

    // 显示强度等级
    const strengthName = analysis.strength.name[currentLang];
    elements.strengthLevel.textContent = `${analysis.strength.id} - ${strengthName}`;
    elements.strengthLevel.className = `strength-level ${analysis.strength.class}`;

    // 更新进度条
    elements.progressBar.style.width = `${analysis.totalScore}%`;
    elements.progressBar.className = `progress-bar ${analysis.strength.progressClass}`;

    // 显示分数
    elements.strengthScore.textContent = analysis.totalScore;

    // 更新详细分析
    updateAnalysisDetails(analysis);

    // 显示建议
    displaySuggestions(analysis.suggestions);

    // 滚动到结果区域
    elements.resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 更新详细分析
function updateAnalysisDetails(analysis) {
    // 长度
    updateAnalysisItem('length', analysis.length, analysis.length >= 12);
    
    // 大写字母
    updateAnalysisItem('uppercase', 
        analysis.hasUppercase ? (currentLang === 'zh' ? '包含' : 'Included') : (currentLang === 'zh' ? '不包含' : 'Not Included'),
        analysis.hasUppercase
    );
    
    // 小写字母
    updateAnalysisItem('lowercase',
        analysis.hasLowercase ? (currentLang === 'zh' ? '包含' : 'Included') : (currentLang === 'zh' ? '不包含' : 'Not Included'),
        analysis.hasLowercase
    );
    
    // 数字
    updateAnalysisItem('number',
        analysis.hasNumbers ? (currentLang === 'zh' ? '包含' : 'Included') : (currentLang === 'zh' ? '不包含' : 'Not Included'),
        analysis.hasNumbers
    );
    
    // 特殊符号
    updateAnalysisItem('symbol',
        analysis.hasSymbols ? (currentLang === 'zh' ? '包含' : 'Included') : (currentLang === 'zh' ? '不包含' : 'Not Included'),
        analysis.hasSymbols
    );
    
    // 重复字符
    updateAnalysisItem('repeat',
        analysis.hasRepeatedChars ? (currentLang === 'zh' ? '存在' : 'Present') : (currentLang === 'zh' ? '无' : 'None'),
        !analysis.hasRepeatedChars
    );
    
    // 键盘模式
    updateAnalysisItem('pattern',
        analysis.keyboardPatterns.hasPattern ? (currentLang === 'zh' ? '存在' : 'Present') : (currentLang === 'zh' ? '无' : 'None'),
        !analysis.keyboardPatterns.hasPattern
    );
    
    // 熵值
    updateAnalysisItem('entropy', `${analysis.entropy} bits`, analysis.entropy >= 60);
}

// 更新单个分析项
function updateAnalysisItem(type, value, isSuccess) {
    const valueEl = document.getElementById(`${type}Value`);
    const statusEl = document.getElementById(`${type}Status`);
    
    if (valueEl) valueEl.textContent = value;
    if (statusEl) {
        statusEl.textContent = isSuccess ? '✓' : '✗';
        statusEl.className = `item-status ${isSuccess ? 'status-success' : 'status-danger'}`;
    }
}

// 显示建议
function displaySuggestions(suggestions) {
    elements.suggestionsList.innerHTML = '';

    if (suggestions.length === 0) {
        const noSuggestion = document.createElement('li');
        noSuggestion.className = 'suggestion-item';
        noSuggestion.innerHTML = `
            <span class="suggestion-icon">✅</span>
            <span class="suggestion-text">${currentLang === 'zh' ? '您的密码非常安全，无需改进！' : 'Your password is very secure, no improvements needed!'}</span>
        `;
        elements.suggestionsList.appendChild(noSuggestion);
        return;
    }

    suggestions.forEach(suggestion => {
        const li = document.createElement('li');
        li.className = 'suggestion-item';
        li.innerHTML = `
            <span class="suggestion-icon">${suggestion.icon}</span>
            <span class="suggestion-text">${suggestion.text}</span>
            <span class="suggestion-priority priority-${suggestion.priority}">${getPriorityText(suggestion.priority)}</span>
        `;
        elements.suggestionsList.appendChild(li);
    });
}

// 获取优先级文本
function getPriorityText(priority) {
    const priorityTexts = {
        high: { zh: '高', en: 'High' },
        medium: { zh: '中', en: 'Medium' },
        low: { zh: '低', en: 'Low' }
    };
    return priorityTexts[priority][currentLang];
}

// 清除所有
function clearAll() {
    elements.passwordInput.value = '';
    elements.resultSection.classList.add('hidden');
    isPasswordVisible = false;
    elements.passwordInput.type = 'password';
    elements.togglePassword.querySelector('.eye-icon').textContent = '👁️';
}

// 切换语言
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    elements.langToggle.textContent = currentLang === 'zh' ? 'EN' : '中';
    passwordAnalyzer.setLanguage(currentLang);
    updateLanguage(currentLang);
}

// 更新语言
function updateLanguage(lang) {
    // 更新所有带有 data-zh 和 data-en 属性的元素
    document.querySelectorAll('[data-zh][data-en]').forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });

    // 更新按钮文本
    if (elements.analyzeBtn) {
        elements.analyzeBtn.textContent = lang === 'zh' ? '🔍 检测密码强度' : '🔍 Analyze Password';
    }
    if (elements.clearBtn) {
        elements.clearBtn.textContent = lang === 'zh' ? '🔄 清除' : '🔄 Clear';
    }
    if (elements.generateBtn) {
        elements.generateBtn.textContent = lang === 'zh' ? '🎲 生成强密码' : '🎲 Generate Strong Password';
    }
    if (elements.generateActionBtn) {
        elements.generateActionBtn.textContent = lang === 'zh' ? '生成' : 'Generate';
    }
    if (elements.copyPassword) {
        elements.copyPassword.textContent = lang === 'zh' ? '复制' : 'Copy';
    }
}

// 打开生成密码模态框
function openGenerateModal() {
    elements.generateModal.classList.remove('hidden');
    generatePassword();
}

// 关闭生成密码模态框
function closeGenerateModal() {
    elements.generateModal.classList.add('hidden');
}

// 更新长度显示
function updateLengthDisplay() {
    elements.lengthDisplay.textContent = elements.passwordLength.value;
}

// 生成密码
function generatePassword() {
    const options = {
        length: parseInt(elements.passwordLength.value),
        includeUppercase: elements.includeUppercase.checked,
        includeLowercase: elements.includeLowercase.checked,
        includeNumbers: elements.includeNumbers.checked,
        includeSymbols: elements.includeSymbols.checked
    };

    // 至少选择一种字符类型
    if (!options.includeUppercase && !options.includeLowercase && 
        !options.includeNumbers && !options.includeSymbols) {
        showNotification(currentLang === 'zh' ? '请至少选择一种字符类型' : 'Please select at least one character type', 'warning');
        return;
    }

    const password = passwordAnalyzer.generateStrongPassword(options);
    elements.generatedPassword.value = password;
}

// 复制到剪贴板
function copyToClipboard() {
    const password = elements.generatedPassword.value;
    if (!password) return;

    navigator.clipboard.writeText(password).then(() => {
        showNotification(currentLang === 'zh' ? '密码已复制到剪贴板' : 'Password copied to clipboard', 'success');
    }).catch(() => {
        // 降级方案
        elements.generatedPassword.select();
        document.execCommand('copy');
        showNotification(currentLang === 'zh' ? '密码已复制到剪贴板' : 'Password copied to clipboard', 'success');
    });
}

// 打开帮助模态框
function openHelpModal() {
    elements.helpModal.classList.remove('hidden');
}

// 关闭帮助模态框
function closeHelpModal() {
    elements.helpModal.classList.add('hidden');
}

// 处理模态框点击
function handleModalClick(event) {
    if (event.target === event.currentTarget) {
        event.currentTarget.classList.add('hidden');
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#22C55E' : type === 'warning' ? '#EAB308' : '#3B82F6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;

    // 添加到页面
    document.body.appendChild(notification);

    // 3秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
