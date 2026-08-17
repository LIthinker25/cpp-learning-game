// script.js - C++ 学习闯关游戏（三段式：学习 → 测试 → 实战）
// levels 数组来自 levels.js（全局）

// ========== 初始化编辑器 ==========
const editor = ace.edit("editor");
editor.setTheme("ace/theme/monokai");
editor.session.setMode("ace/mode/c_cpp");
editor.setFontSize(16);
editor.setOptions({
    showPrintMargin: false,
    tabSize: 4,
    useSoftTabs: false
});

// ========== 游戏状态 ==========
let currentLevel = 0;
let currentStage = 'knowledge'; // knowledge → quiz → code
let quizAnswers = {};            // { 题号: 选中选项索引 }
let gameState = {
    level: 1,
    exp: 0,
    life: 3
};

// ========== 通关记录 ==========
let levelRecords = {};      // { "0": {passed, bestAttempts, bestTime, stars, totalAttempts}, ... }
let levelStartTime = null;  // 当前关卡进入代码阶段的时间戳
let levelCodeAttempts = 0;   // 本次进入该关卡的代码尝试次数

// ========== DOM 引用 ==========
const levelEl = document.getElementById('level');
const expEl = document.getElementById('exp');
const lifeEl = document.getElementById('life');
const outputEl = document.getElementById('output');
const outputPanelEl = outputEl.parentElement;
const levelPanelEl = document.querySelector('#code-panel .level-panel');
const runBtn = document.getElementById('run-btn');
const hintBtn = document.getElementById('hint-btn');
const nextToQuizBtn = document.getElementById('next-to-quiz-btn');
const nextToCodeBtn = document.getElementById('next-to-code-btn');
const quizFeedbackEl = document.getElementById('quiz-feedback');

// ========== 切换显示阶段 ==========
function showStage(stage) {
    document.getElementById('knowledge-panel').classList.add('hidden');
    document.getElementById('quiz-panel').classList.add('hidden');
    document.getElementById('code-panel').classList.add('hidden');
    document.getElementById(`${stage}-panel`).classList.remove('hidden');

    // 更新步骤指示器
    const stepMap = { knowledge: 1, quiz: 2, code: 3 };
    const curIdx = stepMap[stage];
    document.querySelectorAll('.step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 < curIdx) s.classList.add('completed');
        else if (i + 1 === curIdx) s.classList.add('active');
    });

    // 切到实战阶段时刷新编辑器尺寸
    if (stage === 'code') {
        try { editor.resize(true); editor.focus(); } catch (e) {}
    }
    currentStage = stage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== 阶段1：加载知识讲解 ==========
function loadKnowledgeStage() {
    const level = levels[currentLevel];
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('knowledge-content').innerHTML = level.knowledge.content;
    // 重置本次关卡的追踪变量
    levelCodeAttempts = 0;
    levelStartTime = null;
    showStage('knowledge');
}

// ========== 阶段2：加载选择题 ==========
function loadQuizStage() {
    const level = levels[currentLevel];
    const quizContent = document.getElementById('quiz-content');

    quizContent.innerHTML = '';
    quizAnswers = {};
    quizFeedbackEl.innerHTML = '';
    quizFeedbackEl.className = '';
    quizFeedbackEl.style.cssText = '';
    nextToCodeBtn.classList.add('hidden');

    level.quiz.forEach((q, qIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <h4>${qIndex + 1}. ${q.question}</h4>
            <div class="quiz-options"></div>
            <div class="quiz-explanation" id="explanation-${qIndex}">💡 ${q.explanation}</div>
        `;

        const optsBox = questionDiv.querySelector('.quiz-options');
        q.options.forEach((opt, optIndex) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-option';
            btn.dataset.question = qIndex;
            btn.dataset.option = optIndex;
            btn.textContent = opt;
            btn.addEventListener('click', () => selectAnswer(qIndex, optIndex));
            optsBox.appendChild(btn);
        });

        quizContent.appendChild(questionDiv);
    });

    // 提交按钮
    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'submit-quiz-btn';
    submitBtn.textContent = '✅ 提交答案';
    submitBtn.addEventListener('click', checkQuizAnswers);
    quizContent.appendChild(submitBtn);

    showStage('quiz');
}

// 选择答案（单选切换高亮）
function selectAnswer(questionIndex, optionIndex) {
    quizAnswers[questionIndex] = optionIndex;
    document.querySelectorAll(`.quiz-option[data-question="${questionIndex}"]`).forEach(btn => {
        btn.classList.remove('selected');
    });
    const target = document.querySelector(`.quiz-option[data-question="${questionIndex}"][data-option="${optionIndex}"]`);
    if (target) target.classList.add('selected');
}

// 检查选择题答案
function checkQuizAnswers() {
    const level = levels[currentLevel];
    let allCorrect = true;
    const answeredCount = Object.keys(quizAnswers).length;

    if (answeredCount < level.quiz.length) {
        alert('⚠️ 请回答所有题目！');
        return;
    }

    level.quiz.forEach((q, qIndex) => {
        const userAnswer = quizAnswers[qIndex];
        const isCorrect = userAnswer === q.correctIndex;
        if (!isCorrect) allCorrect = false;

        // 标记对错
        const options = document.querySelectorAll(`.quiz-option[data-question="${qIndex}"]`);
        options.forEach((btn, idx) => {
            btn.disabled = true;
            btn.classList.remove('selected');
            if (idx === q.correctIndex) btn.classList.add('correct');
            if (idx === userAnswer && !isCorrect) btn.classList.add('wrong');
        });
        // 显示解析
        const exp = document.getElementById(`explanation-${qIndex}`);
        if (exp) exp.classList.add('show');
    });

    // 禁用提交按钮
    const submitBtn = document.querySelector('.submit-quiz-btn');
    if (submitBtn) submitBtn.disabled = true;

    // 延迟后进入下一阶段
    setTimeout(() => {
        if (allCorrect) {
            gameState.exp += 10;
            updateStatus();
            playSuccessSound();
            alert('🎉 全部答对！获得10经验值，进入代码实战！');
            loadCodeStage();
        } else {
            playFailSound();
            alert('😅 有答错的题目，请查看解析。1秒后进入实战环节。');
            setTimeout(() => loadCodeStage(), 1000);
        }
    }, 500);
}

// ========== 阶段3：代码实战 ==========
function loadCodeStage() {
    const level = levels[currentLevel];
    document.getElementById('code-level-title').textContent = level.title;
    document.getElementById('level-desc').textContent = level.code.desc;
    editor.setValue(level.code.template, -1);
    outputEl.textContent = "等待运行...";
    outputEl.className = '';
    outputPanelEl.className = 'output-panel';
    if (levelPanelEl) levelPanelEl.classList.remove('success', 'shake');
    // 记录进入代码阶段的时间（用于通关用时统计）
    levelStartTime = Date.now();
    showStage('code');
}

// ========== 运行代码：Piston v1 API + 本地校验降级 ==========
// 注：Piston v2 公共 API 已于 2026/2/15 改为白名单制，只保留 v1 可用
async function runCode() {
    const code = editor.getValue();
    const lv = levels[currentLevel].code;

    if (code.includes('___')) {
        outputEl.textContent = "❌ 代码还没填写完整，请把所有 ___ 替换为正确内容";
        outputEl.className = 'error';
        outputPanelEl.className = 'output-panel';
        return;
    }

    // 记录本次代码尝试次数（用于星数评定）
    levelCodeAttempts++;

    outputEl.textContent = "⏳ 运行中...";
    outputEl.className = '';
    outputPanelEl.className = 'output-panel';
    runBtn.disabled = true;

    const stdin = lv.code.testInput || '';

    // 直接调用 Piston v1 API（原生 fetch，简化风格）
    let executionResult;
    try {
        const response = await fetch('https://emkc.org/api/v1/piston/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language: 'cpp',
                source: code,
                stdin: stdin || ''
            })
        });
        const result = await response.json();
        const output = result.stdout || result.stderr || result.message || '无输出';
        executionResult = { mode: 'cloud', output };
    } catch (error) {
        executionResult = { mode: 'cloud', err: error.message || '网络错误' };
    }

    // 云端失败：本地校验降级
    let useLocal = false;
    if (executionResult.err) {
        outputEl.textContent = "⏳ 云端不可用，使用本地校验...";
        const local = lv.localValidate(code);
        if (local.pass) {
            executionResult = {
                mode: 'local',
                output: '[本地校验模式] 代码结构正确，模拟输出：\n' + (local.expectedOutput || lv.expectedOutput)
            };
            useLocal = true;
        } else {
            executionResult = {
                mode: 'local',
                output: '[本地校验模式] 云端 API 不可用，本地检查结果：\n❌ ' + (local.err || '代码有误') +
                        '\n\n(云端原错误：' + executionResult.err + ')'
            };
        }
    }

    runBtn.disabled = false;
    outputEl.textContent = executionResult.output;
    checkLevelComplete(executionResult.output, useLocal);
}

// ========== 通关判定 ==========
function checkLevelComplete(output, useLocal) {
    const level = levels[currentLevel];
    const passed = useLocal ? output.includes('[本地校验模式]') && !output.includes('❌')
                            : level.code.checkOutput(output);

    if (passed) {
        outputPanelEl.classList.add('success');
        if (levelPanelEl) {
            levelPanelEl.classList.remove('shake');
            levelPanelEl.classList.add('success');
            setTimeout(() => levelPanelEl.classList.remove('success'), 700);
        }
        playSuccessSound();

        // 记录通关数据 & 星数
        const result = recordLevelClear(currentLevel, levelCodeAttempts, levelStartTime);

        gameState.exp += 30;
        updateStatus();

        setTimeout(() => showLevelClearModal(result), 400);
    } else {
        outputEl.classList.add('error');
        if (levelPanelEl) {
            levelPanelEl.classList.remove('success');
            levelPanelEl.classList.add('shake');
            setTimeout(() => levelPanelEl.classList.remove('shake'), 500);
        }
        playFailSound();

        gameState.life--;
        updateStatus();

        if (gameState.life <= 0) {
            setTimeout(() => {
                alert("💔 生命值耗尽！即将重新开始");
                gameState.life = 3;
                gameState.level = 1;
                gameState.exp = 0;
                currentLevel = 0;
                updateStatus();
                loadKnowledgeStage();
            }, 250);
        }
    }
}

// ========== 通关记录计算 ==========
// 记录单关通关数据，返回 { stars, timeSec }
function recordLevelClear(idx, attempts, startTime) {
    const timeSec = startTime ? Math.max(1, Math.round((Date.now() - startTime) / 1000)) : 0;
    // 星数：3星=1次过；2星=2~3次；1星=4+次
    let stars = 1;
    if (attempts <= 1) stars = 3;
    else if (attempts <= 3) stars = 2;

    const prev = levelRecords[idx] || { passed: false, bestAttempts: 999, bestTime: 999999, stars: 0, totalAttempts: 0 };
    levelRecords[idx] = {
        passed: true,
        bestAttempts: Math.min(prev.bestAttempts === 999 ? attempts : prev.bestAttempts, attempts),
        bestTime: Math.min(prev.bestTime === 999999 ? timeSec : prev.bestTime, timeSec),
        stars: Math.max(prev.stars || 0, stars),
        totalAttempts: (prev.totalAttempts || 0) + attempts
    };
    saveProgress();
    return { stars, timeSec };
}

// ========== 通关结算弹窗 ==========
let clearModalNextLevel = -1; // 弹窗点击"下一关"时跳转的目标关卡索引
function showLevelClearModal(result) {
    const modal = document.getElementById('clear-modal');
    if (!modal) {
        // 兜底：原生 alert
        alert(`🎉 恭喜通关！获得30经验值！\n${'⭐'.repeat(result.stars)}${'☆'.repeat(3 - result.stars)} ${result.stars}星\n⏱️ 用时 ${result.timeSec}秒 | 尝试 ${levelCodeAttempts}次`);
        return;
    }
    const stars = result.stars || 1;
    document.getElementById('clear-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('clear-time').textContent = formatTime(result.timeSec || 0);
    document.getElementById('clear-attempts').textContent = (levelCodeAttempts || 0) + '次';
    document.getElementById('clear-exp').textContent = '+30 EXP';

    const isLast = currentLevel >= levels.length - 1;
    const nextBtn = document.getElementById('clear-next');
    const titleEl = document.getElementById('clear-title');
    if (isLast) {
        nextBtn.classList.add('hidden');
        titleEl.textContent = '🏆 全部通关！';
        clearModalNextLevel = -1;
    } else {
        nextBtn.classList.remove('hidden');
        titleEl.textContent = '🎉 恭喜通关！';
        clearModalNextLevel = currentLevel + 1;
        // 预先推进 currentLevel，"下一关"按钮直接加载
        currentLevel = clearModalNextLevel;
        saveProgress();
    }
    modal.classList.add('show');
}
function closeLevelClearModal() {
    const modal = document.getElementById('clear-modal');
    if (modal) modal.classList.remove('show');
}

// ========== 存档管理：导出 / 导入 / 重置 / 统计 ==========
// 导出存档为文本码（Base64 编码 JSON）
function exportSave() {
    const data = {
        v: 1,
        state: gameState,
        currentLevel: currentLevel,
        records: levelRecords
    };
    try {
        return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    } catch (e) { return ''; }
}

// 从文本码导入存档
function importSave(code) {
    try {
        const json = decodeURIComponent(escape(atob(code.trim())));
        const data = JSON.parse(json);
        if (!data || typeof data !== 'object') throw new Error('数据格式错误');
        if (data.state) gameState = Object.assign({ level: 1, exp: 0, life: 3 }, data.state);
        if (typeof data.currentLevel === 'number' && data.currentLevel >= 0 && data.currentLevel < levels.length) {
            currentLevel = data.currentLevel;
        }
        levelRecords = data.records || {};
        saveProgress();
        return true;
    } catch (e) {
        return false;
    }
}

// 重置全部进度
function resetProgress() {
    gameState = { level: 1, exp: 0, life: 3 };
    currentLevel = 0;
    levelRecords = {};
    quizAnswers = {};
    try {
        localStorage.removeItem('cppGame_state');
        localStorage.removeItem('cppGame_currentLevel');
        localStorage.removeItem('cppGame_records');
    } catch (e) {}
}

// 打开统计弹窗
function openStatsModal() {
    const modal = document.getElementById('stats-modal');
    if (!modal) return;
    renderStatsContent();
    modal.classList.add('show');
}
function closeStatsModal() {
    const modal = document.getElementById('stats-modal');
    if (modal) modal.classList.remove('show');
}

// 渲染统计内容
function renderStatsContent() {
    const box = document.getElementById('stats-content');
    if (!box) return;
    const TOTAL = levels.length;
    const records = levelRecords;
    const passedList = Object.keys(records).filter(k => records[k].passed);
    const completed = passedList.length;
    const totalStars = passedList.reduce((s, k) => s + (records[k].stars || 0), 0);
    const totalTime = passedList.reduce((s, k) => s + (records[k].bestTime || 0), 0);
    const totalAttempts = passedList.reduce((s, k) => s + (records[k].totalAttempts || 0), 0);
    const avgStars = completed ? (totalStars / completed).toFixed(1) : '0.0';

    // 统计概览
    let html = '<div class="stats-overview">';
    html += statCard('🏆', '通关数', `${completed}/${TOTAL}`);
    html += statCard('⭐', '总星数', `${totalStars}/${TOTAL * 3}`);
    html += statCard('📈', '平均星', avgStars);
    html += statCard('⏱️', '总用时', formatTime(totalTime));
    html += statCard('🔄', '总尝试', `${totalAttempts}`);
    html += statCard('🎮', '玩家等级', `Lv.${gameState.level}`);
    html += '</div>';

    // 每关记录列表（仅已通关的）
    if (completed > 0) {
        html += '<h3 class="stats-section-title">📋 关卡记录</h3>';
        html += '<div class="level-records-list">';
        passedList.sort((a, b) => Number(a) - Number(b)).forEach(k => {
            const r = records[k];
            const lv = levels[Number(k)];
            const meta = LEVEL_META[Number(k)] || { icon: '❓', title: lv.title };
            const starStr = '⭐'.repeat(r.stars || 0) + '☆'.repeat(3 - (r.stars || 0));
            html += `<div class="level-record-row">
                <span class="lr-icon">${meta.icon}</span>
                <span class="lr-title">${lv.title}</span>
                <span class="lr-stars">${starStr}</span>
                <span class="lr-time">⏱️${formatTime(r.bestTime || 0)}</span>
                <span class="lr-attempts">🔄${r.totalAttempts || 0}次</span>
            </div>`;
        });
        html += '</div>';
    }

    box.innerHTML = html;
}

function statCard(icon, label, value) {
    return `<div class="stat-card"><div class="sc-icon">${icon}</div><div class="sc-value">${value}</div><div class="sc-label">${label}</div></div>`;
}
function formatTime(sec) {
    if (sec < 60) return `${sec}秒`;
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${m}分${s}秒`;
}

// ========== 状态栏与存档 ==========
function updateStatus() {
    levelEl.textContent = gameState.level;
    expEl.textContent = gameState.exp;
    lifeEl.textContent = gameState.life;

    if (gameState.exp >= 100) {
        gameState.level++;
        gameState.exp = 0;
        levelEl.textContent = gameState.level;
        expEl.textContent = gameState.exp;
    }
    saveProgress();
}

function saveProgress() {
    try {
        localStorage.setItem('cppGame_state', JSON.stringify(gameState));
        localStorage.setItem('cppGame_currentLevel', String(currentLevel));
        localStorage.setItem('cppGame_records', JSON.stringify(levelRecords));
    } catch (e) {}
}

function loadProgress() {
    try {
        const stateStr = localStorage.getItem('cppGame_state');
        const lvStr = localStorage.getItem('cppGame_currentLevel');
        if (stateStr) {
            const parsed = JSON.parse(stateStr);
            if (parsed && typeof parsed === 'object') {
                gameState = Object.assign({ level: 1, exp: 0, life: 3 }, parsed);
            }
        }
        if (lvStr !== null && lvStr !== undefined) {
            const lv = parseInt(lvStr, 10);
            if (!isNaN(lv) && lv >= 0 && lv < levels.length) {
                currentLevel = lv;
            }
        }
        const recStr = localStorage.getItem('cppGame_records');
        if (recStr) { const r = JSON.parse(recStr); if (r && typeof r === 'object') levelRecords = r; }
    } catch (e) {}
}

// 显示提示
function showHint() {
    alert("💡 提示：" + levels[currentLevel].code.hint);
}

// ========== 音效 ==========
// 浏览器策略：首次必须由用户手势触发音频，否则后续 play() 会被静音拦截。
// 这里在首次 click/keydown/touchstart 时静默预热 AudioContext + 空音频，解锁后续播放。
let audioUnlocked = false;
function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
        // 1) 预热 AudioContext
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
            const ctx = new Ctx();
            if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
        }
        // 2) 播放一个静音 Audio 解锁 HTMLMediaElement 通道
        const silent = new Audio();
        silent.volume = 0;
        const p = silent.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
}
document.addEventListener('click', unlockAudio);
document.addEventListener('keydown', unlockAudio);
document.addEventListener('touchstart', unlockAudio);

function playSuccessSound() {
    try {
        const audio = new Audio('https://www.myinstants.com/media/sounds/success.mp3');
        audio.volume = 0.6;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
}

function playFailSound() {
    try {
        const audio = new Audio('https://www.myinstants.com/media/sounds/error_beep_2.mp3');
        audio.volume = 0.55;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
}

// ========== 视图切换（游戏 / 关卡地图） ==========
const GAME_VIEW_ID = 'game-view';
const MAP_VIEW_ID  = 'map-view';

function showView(viewId) {
    const gameView = document.getElementById(GAME_VIEW_ID);
    const mapView  = document.getElementById(MAP_VIEW_ID);
    if (!gameView || !mapView) return;
    if (viewId === MAP_VIEW_ID) {
        gameView.classList.remove('active');
        mapView.classList.add('active');
        renderMap();
    } else {
        mapView.classList.remove('active');
        gameView.classList.add('active');
        try { editor.resize(true); } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

const LEVEL_META = [
    { icon: '👋', title: 'Hello World' },
    { icon: '📦', title: '变量与数据类型' },
    { icon: '📌', title: '常量与 const' },
    { icon: '⌨️', title: '输入输出 cin/cout' },
    { icon: '➕', title: '运算符' },
    { icon: '🪄', title: '类型转换' },
    { icon: '🎮', title: 'BOSS：简单计算器' },
    { icon: '🔀', title: 'if/else 条件判断' },
    { icon: '🔘', title: 'switch 语句' },
    { icon: '🔁', title: 'for 循环' },
    { icon: '🔄', title: 'while 循环' },
    { icon: '🔂', title: 'do-while 循环' },
    { icon: '⏭️', title: 'break/continue' },
    { icon: '🎄', title: '嵌套循环' },
    { icon: '🎮', title: 'BOSS：九九乘法表' },
    { icon: '🔧', title: '函数定义与调用' },
    { icon: '📥', title: '函数参数与返回值' },
    { icon: '♻️', title: '函数重载' },
    { icon: '🔄', title: '递归函数' },
    { icon: '📦', title: '一维数组' },
    { icon: '🗂️', title: '二维数组' },
    { icon: '🔗', title: '数组与函数结合' },
    { icon: '📝', title: '字符串处理' },
    { icon: '🎓', title: 'BOSS：成绩管理系统' },
    { icon: '📍', title: '指针基础概念' },
    { icon: '🔗', title: '指针与数组' },
    { icon: '🔀', title: '指针与函数' },
    { icon: '📎', title: '引用基础' },
    { icon: '💾', title: '动态内存分配' },
    { icon: '🗂️', title: '指针数组' },
    { icon: '⚠️', title: '空指针与野指针' },
    { icon: '🏆', title: 'BOSS：动态数组实现' },
    { icon: '🏗️', title: '类与对象基础' },
    { icon: '🔧', title: '构造函数与析构函数' },
    { icon: '🔒', title: '封装' },
    { icon: '👆', title: 'this 指针' },
    { icon: '🧬', title: '继承' },
    { icon: '🎭', title: '多态与虚函数' },
    { icon: '📐', title: '抽象类与接口' },
    { icon: '➕', title: '运算符重载' },
    { icon: '👑', title: 'BOSS：图形类继承体系' },
    { icon: '📦', title: 'vector容器' },
    { icon: '🗂️', title: 'map/unordered_map' },
    { icon: '🎯', title: 'set容器' },
    { icon: '🧭', title: '迭代器' },
    { icon: '⚙️', title: '常用算法' },
    { icon: '🎁', title: 'pair与tuple' },
    { icon: '🛡️', title: '异常处理' },
    { icon: '🧩', title: '模板' },
    { icon: '⚡', title: 'Lambda表达式' },
    { icon: '🤖', title: '智能指针' },
    { icon: '🏷️', title: '命名空间' },
    { icon: '📁', title: '文件读写' },
];

function getLevelStatus(index, currentLv) {
    if (index <  currentLv)      return 'passed';
    if (index === currentLv)     return 'current';
    if (index === currentLv + 1) return 'unlocked';
    return 'locked';
}

function goToLevel(index) {
    const status = getLevelStatus(index, currentLevel);
    if (status === 'locked') {
        alert('🔒 本关尚未解锁，先完成前面的关卡吧！');
        return;
    }
    currentLevel = index;
    saveProgress();
    loadKnowledgeStage();
    updateStatus();
    showView(GAME_VIEW_ID);
}

// 地图当前激活的章节索引（章节标签切换用）
let activeChapterIdx = 0;

function renderMap() {
    const container = document.getElementById('map-container');
    if (!container) return;

    const TOTAL_LEVELS = levels.length;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('map-level', gameState.level);
    setText('map-exp', gameState.exp);
    setText('map-life', gameState.life);
    setText('map-progress', Math.min(currentLevel, TOTAL_LEVELS));
    setText('map-total', TOTAL_LEVELS);

    // 按 chapter 分组（保持出现顺序）
    const chapters = [];
    const chapterMap = {};
    levels.forEach((lv, i) => {
        const ch = lv.chapter || '未分类';
        if (!chapterMap[ch]) { chapterMap[ch] = []; chapters.push(ch); }
        chapterMap[ch].push({ level: lv, index: i });
    });

    // 默认激活"当前关卡"所在章节
    const curChapter = (levels[currentLevel] || {}).chapter || chapters[0];
    const curIdx = chapters.indexOf(curChapter);
    activeChapterIdx = curIdx >= 0 ? curIdx : 0;

    renderChapterTabs(chapters, chapterMap);
    renderActiveChapter(chapters, chapterMap);
}

// 渲染章节导航标签
function renderChapterTabs(chapters, chapterMap) {
    const tabsBox = document.getElementById('chapter-tabs');
    if (!tabsBox) return;
    tabsBox.innerHTML = '';
    chapters.forEach((ch, ci) => {
        const firstIdx = chapterMap[ch][0].index;
        const unlocked = firstIdx <= currentLevel + 1;
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'chapter-tab' + (ci === activeChapterIdx ? ' active' : '') + (unlocked ? '' : ' disabled');
        tab.textContent = ch;
        tab.title = unlocked ? ('查看 ' + ch) : '🔒 需完成前面的章节';
        if (unlocked) {
            tab.addEventListener('click', () => {
                activeChapterIdx = ci;
                renderChapterTabs(chapters, chapterMap);
                renderActiveChapter(chapters, chapterMap);
            });
        }
        tabsBox.appendChild(tab);
    });
}

// 渲染当前激活章节的关卡
function renderActiveChapter(chapters, chapterMap) {
    const container = document.getElementById('map-container');
    if (!container) return;
    container.innerHTML = '';
    const ch = chapters[activeChapterIdx] || chapters[0];
    const items = chapterMap[ch] || [];

    const chapterDiv = document.createElement('div');
    chapterDiv.className = 'map-chapter';

    const title = document.createElement('h3');
    title.className = 'chapter-title';
    title.textContent = ch;
    chapterDiv.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'map-grid';

    items.forEach(({ level, index }) => {
        const status = getLevelStatus(index, currentLevel);
        const meta = LEVEL_META[index] || { icon: '❓', title: level.title };
        const isBoss = level.isBoss || /boss/i.test(level.id);
        const node = document.createElement('div');
        node.className = 'level-node ' + status + (isBoss ? ' boss' : '');

        let content = '';
        if (status === 'passed')      content = `<span class="check">✅</span><span class="lvl">${level.id}</span>`;
        else if (status === 'locked') content = `<span class="lock">🔒</span><span class="lvl">${level.id}</span>`;
        else                          content = `<span class="icon">${meta.icon}</span><span class="lvl">${level.id}</span>`;
        content += `<span class="title">${meta.title}</span>`;
        node.innerHTML = content;
        node.title = meta.title;
        // 所有节点均可点：弹窗展示详情（locked 会提示未解锁）
        node.addEventListener('click', () => openLevelModal(index));
        grid.appendChild(node);
    });

    chapterDiv.appendChild(grid);
    container.appendChild(chapterDiv);
}

// ========== 关卡详情弹窗 ==========
let modalLevelIndex = -1;
function openLevelModal(index) {
    const lv = levels[index];
    if (!lv) return;
    modalLevelIndex = index;
    const status = getLevelStatus(index, currentLevel);
    const meta = LEVEL_META[index] || { icon: '❓', title: lv.title };
    document.getElementById('modal-difficulty').textContent = lv.difficulty || '';
    document.getElementById('modal-title').textContent = lv.title || meta.title;
    document.getElementById('modal-desc').textContent = (lv.code && lv.code.desc) || '点击下方按钮开始挑战！';
    const statusBox = document.getElementById('modal-status');
    statusBox.className = 'modal-status ' + status;
    const statusText = { passed: '✅ 已通关', current: '📍 当前关卡', unlocked: '🔓 已解锁', locked: '🔒 未解锁' };
    statusBox.textContent = statusText[status] || status;
    const startBtn = document.getElementById('start-level-btn');
    startBtn.disabled = (status === 'locked');
    startBtn.textContent = status === 'passed' ? '重新挑战 →' : '开始挑战 →';
    document.getElementById('level-modal').classList.add('show');
}
function closeLevelModal() {
    document.getElementById('level-modal').classList.remove('show');
    modalLevelIndex = -1;
}

// ========== 事件绑定 ==========
runBtn.addEventListener('click', runCode);
hintBtn.addEventListener('click', showHint);

// 知识 → 测试
nextToQuizBtn.addEventListener('click', loadQuizStage);
// 测试 → 实战（备用按钮，checkQuizAnswers 也会自动进入）
nextToCodeBtn.addEventListener('click', loadCodeStage);

// 视图切换
const openMapBtn  = document.getElementById('open-map-btn');
const openGameBtn = document.getElementById('open-game-btn');
if (openMapBtn)  openMapBtn.addEventListener('click',  () => showView(MAP_VIEW_ID));
if (openGameBtn) openGameBtn.addEventListener('click', () => showView(GAME_VIEW_ID));

// 关卡详情弹窗
const closeModalBtn   = document.getElementById('close-modal');
const startLevelBtn   = document.getElementById('start-level-btn');
const levelModal      = document.getElementById('level-modal');
if (closeModalBtn) closeModalBtn.addEventListener('click', closeLevelModal);
if (startLevelBtn) startLevelBtn.addEventListener('click', () => {
    if (modalLevelIndex < 0) return;
    const idx = modalLevelIndex;
    closeLevelModal();
    goToLevel(idx);
});
// 点击遮罩空白处关闭弹窗
if (levelModal) levelModal.addEventListener('click', (e) => {
    if (e.target === levelModal) closeLevelModal();
});
// ESC 关闭弹窗（关卡弹窗 + 通关弹窗 + 存档弹窗）
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (levelModal && levelModal.classList.contains('show')) closeLevelModal();
    const clearM = document.getElementById('clear-modal');
    if (clearM && clearM.classList.contains('show')) closeLevelClearModal();
    const statsM = document.getElementById('stats-modal');
    if (statsM && statsM.classList.contains('show')) closeStatsModal();
});

// 通关结算弹窗
const clearModal       = document.getElementById('clear-modal');
const closeClearBtn    = document.getElementById('close-clear');
const clearReplayBtn   = document.getElementById('clear-replay');
const clearMapBtn      = document.getElementById('clear-map');
const clearNextBtn     = document.getElementById('clear-next');
if (closeClearBtn) closeClearBtn.addEventListener('click', closeLevelClearModal);
if (clearReplayBtn) clearReplayBtn.addEventListener('click', () => {
    closeLevelClearModal();
    loadKnowledgeStage();
});
if (clearMapBtn) clearMapBtn.addEventListener('click', () => {
    closeLevelClearModal();
    showView(MAP_VIEW_ID);
});
if (clearNextBtn) clearNextBtn.addEventListener('click', () => {
    closeLevelClearModal();
    // currentLevel 已在 showLevelClearModal 中推进，直接加载即可
    loadKnowledgeStage();
});
if (clearModal) clearModal.addEventListener('click', (e) => {
    if (e.target === clearModal) closeLevelClearModal();
});

// 存档管理弹窗
const openStatsBtn  = document.getElementById('open-stats-btn');
const closeStatsBtn = document.getElementById('close-stats');
const statsModal    = document.getElementById('stats-modal');
if (openStatsBtn)  openStatsBtn.addEventListener('click', openStatsModal);
if (closeStatsBtn) closeStatsBtn.addEventListener('click', closeStatsModal);
if (statsModal) statsModal.addEventListener('click', (e) => {
    if (e.target === statsModal) closeStatsModal();
});
// 导出存档
const exportBtn = document.getElementById('export-btn');
if (exportBtn) exportBtn.addEventListener('click', () => {
    const code = exportSave();
    if (!code) { alert('❌ 导出失败'); return; }
    prompt('请复制下方存档码（妥善保存，可用于跨设备迁移）：', code);
});
// 导入存档
const importBtn = document.getElementById('import-btn');
if (importBtn) importBtn.addEventListener('click', () => {
    const code = prompt('请粘贴存档码：');
    if (!code || !code.trim()) return;
    if (importSave(code)) {
        alert('✅ 存档导入成功！');
        renderStatsContent();
        updateStatus();
    } else {
        alert('❌ 存档码无效，导入失败');
    }
});
// 重置进度
const resetBtn = document.getElementById('reset-btn');
if (resetBtn) resetBtn.addEventListener('click', () => {
    if (!confirm('⚠️ 确定要重置全部进度吗？\n（通关记录、成就、等级都将清空，无法恢复）')) return;
    resetProgress();
    alert('✅ 进度已重置');
    renderStatsContent();
    updateStatus();
    closeStatsModal();
    showView(GAME_VIEW_ID);
    loadKnowledgeStage();
});

// URL ?level=X 覆盖当前关卡
function applyUrlLevelOverride() {
    try {
        const params = new URLSearchParams(window.location.search);
        const raw = params.get('level');
        if (raw === null || raw === undefined) return;
        const lv = parseInt(raw, 10);
        if (isNaN(lv)) return;
        if (lv < 0 || lv >= levels.length) return;
        currentLevel = lv;
        saveProgress();
    } catch (e) {}
}

// ========== 初始化 ==========
loadProgress();
applyUrlLevelOverride();
loadKnowledgeStage();
updateStatus();
