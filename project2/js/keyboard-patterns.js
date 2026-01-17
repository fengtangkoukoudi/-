/**
 * 键盘模式库
 * 用于检测密码中是否包含键盘连续字符模式
 */

// QWERTY键盘布局
const KEYBOARD_PATTERNS = {
    // QWERTY第一行
    qwerty: {
        forward: 'qwertyuiop',
        backward: 'poiuytrewq'
    },
    // QWERTY第二行
    asdfgh: {
        forward: 'asdfghjkl',
        backward: 'lkjhgfdsa'
    },
    // QWERTY第三行
    zxcvbn: {
        forward: 'zxcvbnm',
        backward: 'mnbvcxz'
    },
    // 数字键盘
    numbers: {
        forward: '1234567890',
        backward: '0987654321'
    },
    // 数字键盘（小键盘）
    numpad: {
        forward: '123456789',
        backward: '987654321'
    }
};

// 常见的键盘序列模式
const COMMON_SEQUENCES = [
    // QWERTY序列
    'qwerty', 'asdfgh', 'zxcvbn', 'qazwsx', 'edcrfv', 'tgbnhy',
    '1qaz', '2wsx', '3edc', '4rfv', '5tgb', '6yhn', '7ujm', '8ik,', '9ol.', '0p;/',
    'qwer', 'asdf', 'zxcv', 'qaz', 'wsx', 'edc', 'rfv', 'tgb', 'yhn', 'ujm', 'ik,', 'ol.',
    'erty', 'sdfg', 'xcvb', 'wer', 'sdf', 'xcv', 'ert', 'dfg', 'cvb',
    'rtyu', 'dfgh', 'vbnm', 'rty', 'dfg', 'vbn', 'tyu', 'fgh', 'bnm',
    'tyui', 'fghj', 'bnm,', 'tyu', 'fgh', 'bnm', 'yui', 'ghj', 'nm,',
    'yuio', 'ghjk', 'nm,.', 'yui', 'ghj', 'nm,', 'uio', 'hjk', 'm,.',
    'uiop', 'hjkl', 'm,./', 'uio', 'hjk', 'nm,.', 'iop', 'jkl', ',./',
    
    // 数字序列
    '123456', '234567', '345678', '456789', '567890',
    '654321', '765432', '876543', '987654', '098765',
    '12345', '23456', '34567', '45678', '56789',
    '54321', '65432', '76543', '87654', '98765',
    '1234', '2345', '3456', '4567', '5678', '6789',
    '4321', '5432', '6543', '7654', '8765', '9876',
    '123', '234', '345', '456', '567', '678', '789',
    '321', '432', '543', '654', '765', '876', '987',
    '12', '23', '34', '45', '56', '67', '78', '89', '90',
    '21', '32', '43', '54', '65', '76', '87', '98', '09',
    
    // 特殊符号序列
    '!@#$%', '@#$%^', '#$%^&', '$%^&*', '%^&*(',
    '!@#', '@#$', '#$%', '$%^', '%^&', '^&*', '&*(',
    '!@', '@#', '#$', '$%', '%^', '^&', '&*', '*(',
    
    // 斜向键盘模式
    'qaz', 'wsx', 'edc', 'rfv', 'tgb', 'yhn', 'ujm', 'ik,', 'ol.', 'p;/',
    '1qaz', '2wsx', '3edc', '4rfv', '5tgb', '6yhn', '7ujm', '8ik,', '9ol.', '0p;/',
    'zaq', 'xsw', 'cde', 'vfr', 'bgt', 'nhy', 'mju', ',ki', '.lo', ';/p',
    
    // 重复字符模式
    'aaa', 'bbb', 'ccc', 'ddd', 'eee', 'fff', 'ggg', 'hhh', 'iii', 'jjj',
    'kkk', 'lll', 'mmm', 'nnn', 'ooo', 'ppp', 'qqq', 'rrr', 'sss', 'ttt',
    'uuu', 'vvv', 'www', 'xxx', 'yyy', 'zzz',
    '111', '222', '333', '444', '555', '666', '777', '888', '999', '000',
    
    // 常见日期格式
    '1990', '1991', '1992', '1993', '1994', '1995', '1996', '1997', '1998', '1999',
    '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008', '2009',
    '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019',
    '2020', '2021', '2022', '2023', '2024', '2025',
    '0101', '0202', '0303', '0404', '0505', '0606', '0707', '0808', '0909', '1010',
    '1111', '1212', '0102', '0203', '0304', '0405', '0506', '0607', '0708', '0809',
    
    // 常见拼音模式
    'woaini', 'zhongguo', 'beijing', 'shanghai', 'guangzhou', 'shenzhen',
    'nihao', 'xiexie', 'zaijian', 'haha', 'hehe', 'lala', 'baba', 'mama'
];

/**
 * 检测密码中是否包含键盘连续字符
 * @param {string} password - 待检测的密码
 * @returns {Object} 包含检测结果的对象
 */
function detectKeyboardPatterns(password) {
    const lowerPassword = password.toLowerCase();
    const results = {
        hasPattern: false,
        patterns: [],
        details: []
    };
    
    // 检查常见序列
    for (const sequence of COMMON_SEQUENCES) {
        if (lowerPassword.includes(sequence)) {
            results.hasPattern = true;
            results.patterns.push(sequence);
            results.details.push({
                type: 'sequence',
                pattern: sequence,
                description: `检测到键盘连续字符: "${sequence}"`
            });
        }
    }
    
    // 检查键盘行模式
    for (const [rowName, rowPatterns] of Object.entries(KEYBOARD_PATTERNS)) {
        // 检查正向序列
        if (lowerPassword.includes(rowPatterns.forward)) {
            results.hasPattern = true;
            results.patterns.push(rowPatterns.forward);
            results.details.push({
                type: 'keyboard_row',
                pattern: rowPatterns.forward,
                description: `检测到键盘${rowName}行连续字符: "${rowPatterns.forward}"`
            });
        }
        
        // 检查反向序列
        if (lowerPassword.includes(rowPatterns.backward)) {
            results.hasPattern = true;
            results.patterns.push(rowPatterns.backward);
            results.details.push({
                type: 'keyboard_row',
                pattern: rowPatterns.backward,
                description: `检测到键盘${rowName}行反向连续字符: "${rowPatterns.backward}"`
            });
        }
    }
    
    // 检查连续重复字符（3个或更多）
    const repeatPattern = /(.)\1{2,}/g;
    let match;
    while ((match = repeatPattern.exec(lowerPassword)) !== null) {
        results.hasPattern = true;
        results.patterns.push(match[0]);
        results.details.push({
            type: 'repeat',
            pattern: match[0],
            description: `检测到连续重复字符: "${match[0]}"`
        });
    }
    
    // 检查递增/递减序列
    const increasingPattern = /(?:012|123|234|345|456|567|678|789|890|abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz)/gi;
    const decreasingPattern = /(?:210|321|432|543|654|765|876|987|098|cba|dcb|edc|fed|gfe|hgf|ihg|jih|kji|lkj|mlk|nml|onm|pon|qpo|rqp|srq|tsr|uts|vut|wvu|xwv|yxw|zyx)/gi;
    
    match = increasingPattern.exec(lowerPassword);
    if (match) {
        results.hasPattern = true;
        results.patterns.push(match[0]);
        results.details.push({
            type: 'increasing',
            pattern: match[0],
            description: `检测到递增序列: "${match[0]}"`
        });
    }
    
    match = decreasingPattern.exec(lowerPassword);
    if (match) {
        results.hasPattern = true;
        results.patterns.push(match[0]);
        results.details.push({
            type: 'decreasing',
            pattern: match[0],
            description: `检测到递减序列: "${match[0]}"`
        });
    }
    
    return results;
}

/**
 * 计算键盘模式对密码强度的影响分数
 * @param {Object} patternResult - detectKeyboardPatterns的返回结果
 * @returns {number} 影响分数（0-100，越低表示影响越大）
 */
function calculatePatternScore(patternResult) {
    if (!patternResult.hasPattern) {
        return 100; // 无模式，满分
    }
    
    let score = 100;
    
    // 根据检测到的模式数量扣分
    score -= patternResult.patterns.length * 10;
    
    // 根据模式类型扣分
    for (const detail of patternResult.details) {
        if (detail.type === 'repeat') {
            score -= 15; // 重复字符扣分更多
        } else if (detail.type === 'keyboard_row') {
            score -= 10;
        } else {
            score -= 5;
        }
    }
    
    return Math.max(0, score);
}

/**
 * 获取键盘模式相关的改进建议
 * @param {Object} patternResult - detectKeyboardPatterns的返回结果
 * @returns {Array} 建议列表
 */
function getPatternSuggestions(patternResult) {
    const suggestions = [];
    
    if (!patternResult.hasPattern) {
        return suggestions;
    }
    
    for (const detail of patternResult.details) {
        let suggestion = '';
        let priority = 'medium';
        
        switch (detail.type) {
            case 'repeat':
                suggestion = `避免使用连续重复字符 "${detail.pattern}"，这会大大降低密码安全性`;
                priority = 'high';
                break;
            case 'keyboard_row':
                suggestion = `避免使用键盘连续字符 "${detail.pattern}"，这是常见的弱密码模式`;
                priority = 'high';
                break;
            case 'sequence':
                suggestion = `避免使用连续序列 "${detail.pattern}"，建议使用随机字符组合`;
                priority = 'medium';
                break;
            case 'increasing':
            case 'decreasing':
                suggestion = `避免使用递增/递减序列 "${detail.pattern}"，这容易被猜测`;
                priority = 'medium';
                break;
            default:
                suggestion = `避免使用可预测的字符模式 "${detail.pattern}"`;
                priority = 'low';
        }
        
        suggestions.push({
            text: suggestion,
            priority: priority,
            icon: '⌨️'
        });
    }
    
    return suggestions;
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        KEYBOARD_PATTERNS,
        COMMON_SEQUENCES,
        detectKeyboardPatterns,
        calculatePatternScore,
        getPatternSuggestions
    };
}
