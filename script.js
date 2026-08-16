// 初始化代码编辑器
const editor = ace.edit("editor");
editor.setTheme("ace/theme/monokai");
editor.session.setMode("ace/mode/c_cpp");
editor.setFontSize(16);
editor.setOptions({
    showPrintMargin: false,
    tabSize: 4,
    useSoftTabs: false
});

// DOM 元素
const outputEl = document.getElementById('output');
const outputPanelEl = outputEl.parentElement;
const levelPanelEl = document.querySelector('.level-panel');
const levelEl = document.getElementById('level');
const expEl = document.getElementById('exp');
const lifeEl = document.getElementById('life');
const levelTitleEl = document.getElementById('level-title');
const levelDescEl = document.getElementById('level-desc');
const runBtn = document.getElementById('run-btn');
const hintBtn = document.getElementById('hint-btn');

// 游戏状态
let gameState = {
    level: 1,
    exp: 0,
    life: 3
};

// 关卡数据（核心！可扩展更多关）
// localValidate: 本地代码结构校验，返回 { pass, err?, expectedOutput? }
// checkOutput: 云端真实运行后校验输出
const levels = [
    {
        title: "第1关：Hello World",
        desc: "修改代码，让它输出 'Hello World'",
        template: `#include <iostream>
using namespace std;
int main() {
    cout << ___ << endl;
    return 0;
}`,
        checkOutput: (output) => output.trim() === "Hello World",
        hint: "把 ___ 替换成 \"Hello World\"（记得加引号）",
        expected: "Hello World",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const m = code.match(/cout\s*<<\s*("Hello World"|'Hello World')\s*<<\s*endl\s*;/);
            if (!m) return { pass: false, err: '应该是 cout << "Hello World" << endl;' };
            return { pass: true, expectedOutput: "Hello World\n" };
        }
    },
    {
        title: "第2关：变量声明",
        desc: "声明一个int类型变量age，赋值为18，并输出",
        template: `#include <iostream>
using namespace std;
int main() {
    // 在这里声明变量
    ___
    cout << age << endl;
    return 0;
}`,
        checkOutput: (output) => output.trim() === "18",
        hint: "试试: int age = 18;",
        expected: "18",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const m = code.match(/int\s+age\s*=\s*18\s*;/);
            if (!m) return { pass: false, err: '应该声明 int age = 18; （注意分号和空格）' };
            return { pass: true, expectedOutput: "18\n" };
        }
    },
    {
        title: "第3关：循环大冒险",
        desc: "用for循环输出1到5（空格分隔）",
        template: `#include <iostream>
using namespace std;
int main() {
    for(___) {
        cout << i << " ";
    }
    return 0;
}`,
        checkOutput: (output) => output.trim() === "1 2 3 4 5",
        hint: "试试: int i=1; i<=5; i++",
        expected: "1 2 3 4 5",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const head = code.match(/for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*5\s*;\s*i\s*\+\+\s*\)/);
            const headAlt = code.match(/for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<\s*6\s*;\s*i\s*\+\+\s*\)/);
            if (!head && !headAlt) return { pass: false, err: 'for 头不对，应为 int i=1; i<=5; i++' };
            return { pass: true, expectedOutput: "1 2 3 4 5 " };
        }
    },
    {
        title: "第4关：函数入门",
        desc: "补全 add 函数，使它返回两个整数的和，并输出 add(3, 4)",
        template: `#include <iostream>
using namespace std;
___ add(int a, int b) {
    return a ___ b;
}
int main() {
    cout << add(3, 4) << endl;
    return 0;
}`,
        checkOutput: (output) => output.trim() === "7",
        hint: "第一空填 int，第二空填 +",
        expected: "7",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const f1 = code.match(/int\s+add\s*\(\s*int\s+a\s*,\s*int\s+b\s*\)/);
            const f2 = code.match(/return\s+a\s*\+\s*b\s*;/);
            if (!f1) return { pass: false, err: '函数返回类型应该是 int：int add(int a, int b)' };
            if (!f2) return { pass: false, err: '求和用 +：return a + b;' };
            return { pass: true, expectedOutput: "7\n" };
        }
    },
    {
        title: "第5关：if-else 判断奇偶",
        desc: "n = 7，判断 n 是奇数还是偶数：奇数输出 odd，偶数输出 even",
        template: `#include <iostream>
using namespace std;
int main() {
    int n = 7;
    ___ (n % 2 == 0) {
        cout << "even" << endl;
    } ___ {
        cout << "odd" << endl;
    }
    return 0;
}`,
        checkOutput: (output) => output.trim() === "odd",
        hint: "第一空填 if，第二空填 else",
        expected: "odd",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const f1 = code.match(/if\s*\(\s*n\s*%\s*2\s*==\s*0\s*\)/);
            const f2 = code.match(/\}\s*else\s*\{/);
            if (!f1) return { pass: false, err: '第一空应为 if' };
            if (!f2) return { pass: false, err: '第二空应为 else' };
            return { pass: true, expectedOutput: "odd\n" };
        }
    },
    {
        title: "第6关：数组遍历求和",
        desc: "补全代码，求数组 arr 的元素之和并输出",
        template: `#include <iostream>
using namespace std;
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int sum = ___;
    for(int i = 0; i < 5; i++) {
        sum ___ arr[i];
    }
    cout << sum << endl;
    return 0;
}`,
        checkOutput: (output) => output.trim() === "15",
        hint: "sum 初始值填 0，累加用 sum += arr[i] 或 sum = sum + arr[i]",
        expected: "15",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const f1 = code.match(/int\s+sum\s*=\s*0\s*;/);
            const f2 = code.match(/sum\s*\+=\s*arr\[i\]|sum\s*=\s*sum\s*\+\s*arr\[i\]/);
            if (!f1) return { pass: false, err: 'sum 应该初始化为 0' };
            if (!f2) return { pass: false, err: '累加应该是 sum += arr[i]' };
            return { pass: true, expectedOutput: "15\n" };
        }
    },
    {
        title: "第7关：while 循环求阶乘",
        desc: "用 while 循环求 5 的阶乘（5! = 1*2*3*4*5 = 120）并输出",
        template: `#include <iostream>
using namespace std;
int main() {
    int n = 5;
    int fact = ___;
    int i = 1;
    while(i ___ n) {
        fact = fact ___ i;
        i++;
    }
    cout << fact << endl;
    return 0;
}`,
        checkOutput: (output) => output.trim() === "120",
        hint: "fact 初值 1；while 条件 i<=n；累乘用 fact * i",
        expected: "120",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const f1 = code.match(/int\s+fact\s*=\s*1\s*;/);
            const f2 = code.match(/while\s*\(\s*i\s*<=\s*n\s*\)/);
            const f3 = code.match(/fact\s*=\s*fact\s*\*\s*i|fact\s*\*=\s*i/);
            if (!f1) return { pass: false, err: 'fact 应该初始化为 1（乘法单位元）' };
            if (!f2) return { pass: false, err: 'while 条件应该是 i <= n' };
            if (!f3) return { pass: false, err: '累乘用 fact = fact * i 或 fact *= i' };
            return { pass: true, expectedOutput: "120\n" };
        }
    },
    {
        title: "第8关：嵌套循环打印三角形",
        desc: "用两层 for 循环输出 3 行星号，第1行 1 颗，第2行 2 颗，第3行 3 颗",
        template: `#include <iostream>
using namespace std;
int main() {
    for(int i = 1; i ___ 3; i++) {
        for(int j = 1; j ___ i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
        checkOutput: (output) => {
            const t = output.replace(/\r/g, '').trimEnd();
            return t === "*\n**\n***" || t === "* \n** \n*** ";
        },
        hint: "外层 i <= 3；内层 j <= i",
        expected: "*\n**\n***",
        localValidate: (code) => {
            if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
            const f1 = code.match(/for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*3\s*;\s*i\s*\+\+\s*\)/);
            const f2 = code.match(/for\s*\(\s*int\s+j\s*=\s*1\s*;\s*j\s*<=\s*i\s*;\s*j\s*\+\+\s*\)/);
            if (!f1) return { pass: false, err: '外层循环条件应该是 i <= 3' };
            if (!f2) return { pass: false, err: '内层循环条件应该是 j <= i' };
            return { pass: true, expectedOutput: "*\n**\n***\n" };
        }
    }
];

let currentLevel = 0;

// 加载关卡
function loadLevel(index) {
    const level = levels[index];
    levelTitleEl.textContent = level.title;
    levelDescEl.textContent = level.desc;
    editor.setValue(level.template, -1);
    outputEl.textContent = "等待运行...";
    outputEl.className = '';
    outputPanelEl.className = 'output-panel';
    if (levelPanelEl) levelPanelEl.classList.remove('success', 'shake');
}

// ========== 音效与动画反馈 ==========

// 成功音效
function playSuccessSound() {
    try {
        const audio = new Audio('https://www.myinstants.com/media/sounds/success.mp3');
        audio.volume = 0.6;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
            // 浏览器自动播放策略限制，静默吞错
            p.catch(() => {});
        }
    } catch (e) {
        // 资源加载失败也不影响游戏
    }
}

// 失败音效
function playFailSound() {
    try {
        const audio = new Audio('https://www.myinstants.com/media/sounds/error_beep_2.mp3');
        audio.volume = 0.55;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {
        // 忽略
    }
}

// ========== 执行引擎：云端 API (v2 -> v1) -> 本地校验 ==========
async function runCode() {
    const code = editor.getValue();
    const lv = levels[currentLevel];

    // 前置基础检查
    if (code.includes('___')) {
        outputEl.textContent = "❌ 代码还没填写完整，请把所有 ___ 替换为正确内容";
        outputEl.className = 'error';
        outputPanelEl.className = 'output-panel';
        return;
    }

    outputEl.textContent = "⏳ 运行中...";
    outputEl.className = '';
    outputPanelEl.className = 'output-panel';
    runBtn.disabled = true;

    let executionResult = null; // { mode: 'cloud'|'local', output, err? }

    // 1) 先尝试 Piston v2
    try {
        executionResult = await runByPistonV2(code);
    } catch (e) {
        executionResult = { mode: 'cloud', err: e.message };
    }

    // 2) v2 失败（常见 401 需要 key），尝试 v1
    if (executionResult.err) {
        try {
            executionResult = await runByPistonV1(code);
        } catch (e) {
            executionResult = { mode: 'cloud', err: e.message };
        }
    }

    // 3) 云端都失败：降级本地校验
    let useLocal = false;
    if (executionResult.err) {
        const local = lv.localValidate(code);
        if (local.pass) {
            executionResult = {
                mode: 'local',
                output: '[本地校验模式] 代码结构正确，模拟输出：\n' + (local.expectedOutput || lv.expected)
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

// Piston v2（需要 API Key，很容易 401）
async function runByPistonV2(code) {
    const resp = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            language: 'cpp',
            version: '10.2.0',
            files: [{ content: code }]
        })
    });
    if (!resp.ok) throw new Error('Piston v2: HTTP ' + resp.status);
    const data = await resp.json();
    const output = ((data.run && data.run.stdout) || '') + ((data.run && data.run.stderr) || '');
    return { mode: 'cloud', output: output || (data.message || '') };
}

// Piston v1（老版本公开接口，通常无需 key）
async function runByPistonV1(code) {
    const resp = await fetch('https://emkc.org/api/v1/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            language: 'cpp',
            source: code,
            stdin: ''
        })
    });
    if (!resp.ok) throw new Error('Piston v1: HTTP ' + resp.status);
    const data = await resp.json();
    const output = (data.stdout || '') + (data.stderr || '');
    return { mode: 'cloud', output: output || (data.message || '') };
}

// 检查关卡完成
// useLocal=true 时，本地校验通过即视为通关（因为 API 不可用）
function checkLevelComplete(output, useLocal) {
    const level = levels[currentLevel];

    const passed = useLocal ? output.includes('[本地校验模式]') && !output.includes('❌')
                            : level.checkOutput(output);

    if (passed) {
        // 成功！
        outputPanelEl.classList.add('success');
        if (levelPanelEl) {
            levelPanelEl.classList.remove('shake');
            levelPanelEl.classList.add('success');
            setTimeout(() => levelPanelEl.classList.remove('success'), 700);
        }
        playSuccessSound();

        gameState.exp += 30;
        updateStatus();

        setTimeout(() => {
            alert(`🎉 恭喜通关！获得30经验值！`);

            if (currentLevel < levels.length - 1) {
                currentLevel++;
                saveProgress();
                setTimeout(() => loadLevel(currentLevel), 300);
            } else {
                alert("🏆 太棒了！你已经完成所有关卡！");
            }
        }, 400);
    } else {
        // 失败，扣生命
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
                loadLevel(currentLevel);
            }, 250);
        }
    }
}

// 更新状态栏
function updateStatus() {
    levelEl.textContent = gameState.level;
    expEl.textContent = gameState.exp;
    lifeEl.textContent = gameState.life;

    // 升级检测
    if (gameState.exp >= 100) {
        gameState.level++;
        gameState.exp = 0;
        levelEl.textContent = gameState.level;
        expEl.textContent = gameState.exp;
    }

    // 每次状态变化后保存进度
    saveProgress();
}

// 保存进度到 localStorage
function saveProgress() {
    try {
        localStorage.setItem('cppGame_state', JSON.stringify(gameState));
        localStorage.setItem('cppGame_currentLevel', String(currentLevel));
    } catch (e) {
        // 部分浏览器隐身模式会抛错，忽略即可
    }
}

// 从 localStorage 读取进度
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
    } catch (e) {
        // 数据损坏/被篡改，忽略存档，使用默认进度
    }
}

// 显示提示
function showHint() {
    alert("💡 提示：" + levels[currentLevel].hint);
}

// =============== 视图切换（游戏 / 关卡地图） ===============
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
        // 切回游戏时确保编辑器尺寸正确
        try { editor.resize(true); } catch (e) {}
    }
    // 滚回顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 关卡元数据（与 levels 数组保持一一对应）
const LEVEL_META = [
    { icon: '👋', title: 'Hello World' },
    { icon: '📦', title: '变量声明' },
    { icon: '🔁', title: 'for 循环' },
    { icon: '🔧', title: '函数入门' },
    { icon: '⚖️', title: '奇偶判断' },
    { icon: '🗂️', title: '数组求和' },
    { icon: '🔂', title: 'while 阶乘' },
    { icon: '🎄', title: '嵌套循环' },
];

function getLevelStatus(index, currentLv) {
    if (index <  currentLv)     return 'passed';
    if (index === currentLv)    return 'current';
    if (index === currentLv + 1) return 'unlocked';
    return 'locked';
}

// 从地图进入某关：校验解锁 → 写存档 → 切回游戏视图 → 加载对应关
function goToLevel(index) {
    const status = getLevelStatus(index, currentLevel);
    if (status === 'locked') {
        alert('🔒 本关尚未解锁，先完成前面的关卡吧！');
        return;
    }
    currentLevel = index;
    saveProgress();
    loadLevel(currentLevel);
    updateStatus();
    showView(GAME_VIEW_ID);
}

// 渲染关卡地图节点
function renderMap() {
    const container = document.getElementById('map-container');
    if (!container) return;
    container.innerHTML = '';

    const TOTAL_LEVELS = levels.length;

    // 状态栏（地图页）
    const mapLvEl  = document.getElementById('map-level');
    const mapExpEl = document.getElementById('map-exp');
    const mapLifeEl= document.getElementById('map-life');
    const mapProgEl= document.getElementById('map-progress');
    const mapTotEl = document.getElementById('map-total');
    if (mapLvEl)   mapLvEl.textContent  = gameState.level;
    if (mapExpEl)  mapExpEl.textContent = gameState.exp;
    if (mapLifeEl) mapLifeEl.textContent= gameState.life;
    if (mapProgEl) mapProgEl.textContent= Math.min(currentLevel, TOTAL_LEVELS);
    if (mapTotEl)  mapTotEl.textContent = TOTAL_LEVELS;

    for (let i = 0; i < TOTAL_LEVELS; i++) {
        const status = getLevelStatus(i, currentLevel);
        const meta = LEVEL_META[i] || { icon: '❓', title: '第' + (i + 1) + '关' };

        const node = document.createElement('div');
        node.className = 'level-node ' + status;

        let content = '';
        if (status === 'passed') {
            content = `<span class="check">✅</span><span class="lvl">第${i + 1}关</span>`;
        } else if (status === 'locked') {
            content = `<span class="lock">🔒</span><span class="lvl">第${i + 1}关</span>`;
        } else {
            content = `<span class="icon">${meta.icon}</span><span class="lvl">第${i + 1}关</span>`;
        }
        content += `<span class="title">${meta.title}</span>`;
        node.innerHTML = content;
        node.title = meta.title;

        if (status !== 'locked') {
            node.addEventListener('click', () => goToLevel(i));
        }
        container.appendChild(node);
    }
}

// 绑定事件
runBtn.addEventListener('click', runCode);
hintBtn.addEventListener('click', showHint);

const openMapBtn  = document.getElementById('open-map-btn');
const openGameBtn = document.getElementById('open-game-btn');
if (openMapBtn)  openMapBtn.addEventListener('click',  () => showView(MAP_VIEW_ID));
if (openGameBtn) openGameBtn.addEventListener('click', () => showView(GAME_VIEW_ID));

// 根据 URL ?level=X 覆盖当前关卡（优先级高于 localStorage）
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
    } catch (e) {
        // 老浏览器不支持 URLSearchParams，忽略
    }
}

// 页面加载时先读取存档，再应用 URL 关卡覆盖，最后加载
loadProgress();
applyUrlLevelOverride();
loadLevel(currentLevel);
updateStatus();
