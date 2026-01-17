/**
 * 密码分析器
 * 核心模块，负责分析密码强度并生成改进建议
 */

// 强度等级定义
const STRENGTH_LEVELS = {
    VERY_WEAK: {
        id: 1,
        name: { zh: '极弱', en: 'Very Weak' },
        color: '#EF4444',
        class: 'strength-very-weak',
        progressClass: 'progress-very-weak'
    },
    WEAK: {
        id: 2,
        name: { zh: '弱', en: 'Weak' },
        color: '#F97316',
        class: 'strength-weak',
        progressClass: 'progress-weak'
    },
    MEDIUM: {
        id: 3,
        name: { zh: '中等', en: 'Medium' },
        color: '#EAB308',
        class: 'strength-medium',
        progressClass: 'progress-medium'
    },
    STRONG: {
        id: 4,
        name: { zh: '强', en: 'Strong' },
        color: '#22C55E',
        class: 'strength-strong',
        progressClass: 'progress-strong'
    },
    VERY_STRONG: {
        id: 5,
        name: { zh: '极强', en: 'Very Strong' },
        color: '#3B82F6',
        class: 'strength-very-strong',
        progressClass: 'progress-very-strong'
    }
};

/**
 * 密码分析器类
 */
class PasswordAnalyzer {
    constructor() {
        this.currentLang = 'zh';
    }

    setLanguage(lang) {
        this.currentLang = lang;
    }

    /**
     * 分析密码
     * @param {string} password - 待分析的密码
     * @returns {Object} 分析结果
     */
    analyze(password) {
        if (!password || password.length === 0) {
            return this._getEmptyResult();
        }

        const analysis = {
            password: password,
            length: password.length,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumbers: /[0-9]/.test(password),
            hasSymbols: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
            characterTypes: 0,
            entropy: this._calculateEntropy(password),
            isCommonPassword: isCommonPassword(password),
            hasCommonPattern: hasCommonPattern(password),
            keyboardPatterns: detectKeyboardPatterns(password),
            hasRepeatedChars: this._hasRepeatedChars(password)
        };

        // 计算字符类型数量
        if (analysis.hasUppercase) analysis.characterTypes++;
        if (analysis.hasLowercase) analysis.characterTypes++;
        if (analysis.hasNumbers) analysis.characterTypes++;
        if (analysis.hasSymbols) analysis.characterTypes++;

        // 计算各维度得分
        analysis.scores = this._calculateScores(analysis);

        // 计算总分
        analysis.totalScore = this._calculateTotalScore(analysis);

        // 判定强度等级
        analysis.strength = this._determineStrength(analysis);

        // 生成建议
        analysis.suggestions = this._generateSuggestions(analysis);

        return analysis;
    }

    /**
     * 计算密码熵值
     * @param {string} password - 密码
     * @returns {number} 熵值
     */
    _calculateEntropy(password) {
        let charsetSize = 0;
        
        if (/[a-z]/.test(password)) charsetSize += 26;
        if (/[A-Z]/.test(password)) charsetSize += 26;
        if (/[0-9]/.test(password)) charsetSize += 10;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) charsetSize += 32;
        
        if (charsetSize === 0) return 0;
        
        return Math.round(password.length * Math.log2(charsetSize));
    }

    /**
     * 检查是否有重复字符
     * @param {string} password - 密码
     * @returns {boolean} 是否有重复字符
     */
    _hasRepeatedChars(password) {
        // 检查连续3个或更多相同字符
        return /(.)\1{2,}/.test(password);
    }

    /**
     * 计算各维度得分
     * @param {Object} analysis - 分析数据
     * @returns {Object} 各维度得分
     */
    _calculateScores(analysis) {
        const scores = {};

        // 长度得分（0-100）
        scores.length = Math.min(100, (analysis.length / 16) * 100);

        // 字符类型得分（0-100）
        scores.characterTypes = (analysis.characterTypes / 4) * 100;

        // 熵值得分（0-100）
        scores.entropy = Math.min(100, (analysis.entropy / 80) * 100);

        // 复杂度得分（考虑重复字符和模式）
        scores.complexity = 100;
        if (analysis.isCommonPassword) scores.complexity -= 50;
        if (analysis.hasCommonPattern) scores.complexity -= 30;
        if (analysis.hasRepeatedChars) scores.complexity -= 20;
        if (analysis.keyboardPatterns.hasPattern) {
            scores.complexity -= calculatePatternScore(analysis.keyboardPatterns) * 0.3;
        }
        scores.complexity = Math.max(0, scores.complexity);

        return scores;
    }

    /**
     * 计算总分
     * @param {Object} analysis - 分析数据
     * @returns {number} 总分（0-100）
     */
    _calculateTotalScore(analysis) {
        const weights = {
            length: 0.25,
            characterTypes: 0.25,
            entropy: 0.25,
            complexity: 0.25
        };

        const totalScore = 
            analysis.scores.length * weights.length +
            analysis.scores.characterTypes * weights.characterTypes +
            analysis.scores.entropy * weights.entropy +
            analysis.scores.complexity * weights.complexity;

        return Math.round(totalScore);
    }

    /**
     * 判定强度等级
     * @param {Object} analysis - 分析数据
     * @returns {Object} 强度等级
     */
    _determineStrength(analysis) {
        const score = analysis.totalScore;
        const length = analysis.length;
        const charTypes = analysis.characterTypes;

        // 如果是常见密码，直接判定为极弱
        if (analysis.isCommonPassword) {
            return STRENGTH_LEVELS.VERY_WEAK;
        }

        // 根据分数和长度综合判定
        if (score < 20 || length < 6) {
            return STRENGTH_LEVELS.VERY_WEAK;
        } else if (score < 40 || (length < 8 && charTypes < 2)) {
            return STRENGTH_LEVELS.WEAK;
        } else if (score < 60 || (length < 12 && charTypes < 3)) {
            return STRENGTH_LEVELS.MEDIUM;
        } else if (score < 80 || (length < 16 && charTypes < 4)) {
            return STRENGTH_LEVELS.STRONG;
        } else {
            return STRENGTH_LEVELS.VERY_STRONG;
        }
    }

    /**
     * 生成改进建议
     * @param {Object} analysis - 分析数据
     * @returns {Array} 建议列表
     */
    _generateSuggestions(analysis) {
        const suggestions = [];
        const lang = this.currentLang;

        // 常见密码建议
        if (analysis.isCommonPassword) {
            suggestions.push({
                text: lang === 'zh' 
                    ? '这是一个非常常见的弱密码，建议立即更换为更复杂的密码'
                    : 'This is a very common weak password, please change it to a more complex one immediately',
                priority: 'high',
                icon: '⚠️'
            });
        }

        // 长度建议
        if (analysis.length < 8) {
            suggestions.push({
                text: lang === 'zh'
                    ? `密码长度仅${analysis.length}位，建议至少增加到12位以上`
                    : `Password length is only ${analysis.length} characters, recommend increasing to at least 12 characters`,
                priority: 'high',
                icon: '📏'
            });
        } else if (analysis.length < 12) {
            suggestions.push({
                text: lang === 'zh'
                    ? '建议将密码长度增加到12位以上以提高安全性'
                    : 'Recommend increasing password length to at least 12 characters for better security',
                priority: 'medium',
                icon: '📏'
            });
        }

        // 大写字母建议
        if (!analysis.hasUppercase) {
            suggestions.push({
                text: lang === 'zh'
                    ? '建议添加大写字母（A-Z）以增加密码复杂度'
                    : 'Recommend adding uppercase letters (A-Z) to increase password complexity',
                priority: 'medium',
                icon: '🔠'
            });
        }

        // 小写字母建议
        if (!analysis.hasLowercase) {
            suggestions.push({
                text: lang === 'zh'
                    ? '建议添加小写字母（a-z）以增加密码复杂度'
                    : 'Recommend adding lowercase letters (a-z) to increase password complexity',
                priority: 'medium',
                icon: '🔡'
            });
        }

        // 数字建议
        if (!analysis.hasNumbers) {
            suggestions.push({
                text: lang === 'zh'
                    ? '建议添加数字（0-9）以增加密码复杂度'
                    : 'Recommend adding numbers (0-9) to increase password complexity',
                priority: 'medium',
                icon: '🔢'
            });
        }

        // 特殊符号建议
        if (!analysis.hasSymbols) {
            suggestions.push({
                text: lang === 'zh'
                    ? '建议添加特殊符号（如 !@#$%^&*）以大幅提高密码强度'
                    : 'Recommend adding special characters (e.g., !@#$%^&*) to significantly improve password strength',
                priority: 'high',
                icon: '✨'
            });
        }

        // 重复字符建议
        if (analysis.hasRepeatedChars) {
            suggestions.push({
                text: lang === 'zh'
                    ? '检测到连续重复字符，建议避免使用重复字符'
                    : 'Detected repeated characters, recommend avoiding repeated characters',
                priority: 'high',
                icon: '🔄'
            });
        }

        // 键盘模式建议
        if (analysis.keyboardPatterns.hasPattern) {
            const patternSuggestions = getPatternSuggestions(analysis.keyboardPatterns);
            suggestions.push(...patternSuggestions);
        }

        // 常见模式建议
        if (analysis.hasCommonPattern) {
            suggestions.push({
                text: lang === 'zh'
                    ? '检测到常见密码模式，建议使用随机字符组合'
                    : 'Detected common password pattern, recommend using random character combinations',
                priority: 'medium',
                icon: '🔍'
            });
        }

        return suggestions;
    }

    /**
     * 获取空结果
     * @returns {Object} 空结果对象
     */
    _getEmptyResult() {
        return {
            password: '',
            length: 0,
            hasUppercase: false,
            hasLowercase: false,
            hasNumbers: false,
            hasSymbols: false,
            characterTypes: 0,
            entropy: 0,
            isCommonPassword: false,
            hasCommonPattern: false,
            keyboardPatterns: { hasPattern: false, patterns: [], details: [] },
            hasRepeatedChars: false,
            scores: { length: 0, characterTypes: 0, entropy: 0, complexity: 0 },
            totalScore: 0,
            strength: null,
            suggestions: []
        };
    }

    /**
     * 生成强密码
     * @param {Object} options - 生成选项
     * @returns {string} 生成的密码
     */
    generateStrongPassword(options = {}) {
        const length = options.length || 16;
        const includeUppercase = options.includeUppercase !== false;
        const includeLowercase = options.includeLowercase !== false;
        const includeNumbers = options.includeNumbers !== false;
        const includeSymbols = options.includeSymbols !== false;

        let charset = '';
        if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (includeNumbers) charset += '0123456789';
        if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

        if (charset === '') {
            charset = 'abcdefghijklmnopqrstuvwxyz';
        }

        let password = '';
        const array = new Uint32Array(length);
        crypto.getRandomValues(array);

        for (let i = 0; i < length; i++) {
            password += charset[array[i] % charset.length];
        }

        // 确保包含所有选定的字符类型
        if (includeUppercase && !/[A-Z]/.test(password)) {
            const pos = Math.floor(Math.random() * length);
            password = password.substring(0, pos) + 
                'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)] + 
                password.substring(pos + 1);
        }
        if (includeLowercase && !/[a-z]/.test(password)) {
            const pos = Math.floor(Math.random() * length);
            password = password.substring(0, pos) + 
                'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)] + 
                password.substring(pos + 1);
        }
        if (includeNumbers && !/[0-9]/.test(password)) {
            const pos = Math.floor(Math.random() * length);
            password = password.substring(0, pos) + 
                '0123456789'[Math.floor(Math.random() * 10)] + 
                password.substring(pos + 1);
        }
        if (includeSymbols && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
            const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
            const pos = Math.floor(Math.random() * length);
            password = password.substring(0, pos) + 
                symbols[Math.floor(Math.random() * symbols.length)] + 
                password.substring(pos + 1);
        }

        return password;
    }
}

// 创建全局实例
const passwordAnalyzer = new PasswordAnalyzer();

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PasswordAnalyzer, passwordAnalyzer, STRENGTH_LEVELS };
}
