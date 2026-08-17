// levels.js - 关卡数据（三段式：知识点讲解 → 选择题 → 代码实战）
// 第一阶段：基础语法（新手村）共 7 关
const levels = [
    // ============ 1-1 Hello World ============
    {
        id: "1-1",
        chapter: "第一章：基础语法",
        title: "1-1 Hello World",
        difficulty: "⭐",
        knowledge: {
            content: `
                <h3>你的第一个 C++ 程序</h3>
                <p>每个 C++ 程序都需要遵循基本结构：</p>
                <pre>#include &lt;iostream&gt;
using namespace std;
int main() {
    cout &lt;&lt; "Hello World" &lt;&lt; endl;
    return 0;
}</pre>
                <h3>逐行解析</h3>
                <table class="kbd-table">
                    <tr><th>代码</th><th>作用</th></tr>
                    <tr><td><code>#include &lt;iostream&gt;</code></td><td>引入输入输出库</td></tr>
                    <tr><td><code>using namespace std;</code></td><td>使用标准命名空间（简化写法）</td></tr>
                    <tr><td><code>int main()</code></td><td>程序入口，从这里开始执行</td></tr>
                    <tr><td><code>cout &lt;&lt;</code></td><td>输出内容到屏幕</td></tr>
                    <tr><td><code>endl</code></td><td>换行（相当于按 Enter）</td></tr>
                    <tr><td><code>return 0;</code></td><td>程序正常结束的标志</td></tr>
                </table>
                <h3>⚠️ 重要提示</h3>
                <ul>
                    <li>每行代码结尾要加 <code>;</code>（分号）</li>
                    <li>C++ 区分大小写，<code>Main</code> 和 <code>main</code> 不同</li>
                    <li>字符串要用双引号 <code>""</code> 包裹</li>
                </ul>
            `
        },
        quiz: [
            { question: "C++ 程序从哪个函数开始执行？", options: ["start()", "main()", "begin()", "run()"], correctIndex: 1, explanation: "main() 是 C++ 程序的固定入口" },
            { question: "下面哪个是正确的输出语句？", options: ["cout << \"Hello\";", "cout >> \"Hello\";", "print(\"Hello\");", "cout(\"Hello\");"], correctIndex: 0, explanation: "cout 配合 << 输出内容" },
            { question: "C++ 语句结尾需要加什么符号？", options: ["冒号 :", "分号 ;", "逗号 ,", "不需要"], correctIndex: 1, explanation: "每条语句结尾必须加分号" }
        ],
        code: {
            desc: "完成代码，让程序输出 'Hello World'",
            template: `#include <iostream>
using namespace std;
int main() {
    cout << ___ << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "Hello World",
            hint: "把 ___ 替换成 \"Hello World\"（记得加引号）",
            expectedOutput: "Hello World",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/cout\s*<<\s*("Hello World"|'Hello World')\s*<<\s*endl\s*;/);
                if (!m) return { pass: false, err: '应该是 cout << "Hello World" << endl;' };
                return { pass: true, expectedOutput: "Hello World\n" };
            }
        }
    },

    // ============ 1-2 变量与数据类型 ============
    {
        id: "1-2",
        chapter: "第一章：基础语法",
        title: "1-2 变量与数据类型",
        difficulty: "⭐",
        knowledge: {
            content: `
                <h3>什么是变量？</h3>
                <p>变量就像一个"盒子"，用来存储数据，方便后续使用。</p>
                <h3>声明变量的语法</h3>
                <pre>数据类型 变量名 = 值;</pre>
                <p>例如：</p>
                <pre>int age = 18;
double price = 9.99;</pre>
                <h3>常见的数据类型</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>说明</th><th>示例</th></tr>
                    <tr><td><code>int</code></td><td>整数</td><td>18, -5, 100</td></tr>
                    <tr><td><code>double</code></td><td>小数(双精度)</td><td>3.14, 0.5</td></tr>
                    <tr><td><code>char</code></td><td>单个字符</td><td>'A', 'x'</td></tr>
                    <tr><td><code>string</code></td><td>字符串</td><td>"Hello"</td></tr>
                    <tr><td><code>bool</code></td><td>布尔值</td><td>true, false</td></tr>
                </table>
                <h3>⚠️ 命名规则</h3>
                <ul>
                    <li>变量名只能包含字母、数字、下划线</li>
                    <li>不能以数字开头</li>
                    <li>不能使用 C++ 关键字（如 int、return 等）</li>
                </ul>
            `
        },
        quiz: [
            { question: "存储 3.14 应该用哪种数据类型？", options: ["int", "double", "char", "bool"], correctIndex: 1, explanation: "double 用于存储带小数点的数字" },
            { question: "下面哪个是正确的变量声明？", options: ["int 2age = 18;", "int age = 18;", "int age == 18;", "age int = 18;"], correctIndex: 1, explanation: "正确格式是：数据类型 变量名 = 值; 且变量名不能以数字开头" },
            { question: "存储单个字符 'A' 应该用哪种类型？", options: ["string", "char", "int", "bool"], correctIndex: 1, explanation: "char 专门用于存储单个字符，注意用单引号" },
            { question: "下面哪个变量名是不合法的？", options: ["myAge", "_score", "int", "user_name"], correctIndex: 2, explanation: "int 是 C++ 关键字，不能用作变量名" }
        ],
        code: {
            desc: "声明一个 int 变量 age，赋值为 18，并输出",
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
            expectedOutput: "18",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/int\s+age\s*=\s*18\s*;/);
                if (!m) return { pass: false, err: '应该声明 int age = 18;' };
                return { pass: true, expectedOutput: "18\n" };
            }
        }
    },

    // ============ 1-3 常量与 const ============
    {
        id: "1-3",
        chapter: "第一章：基础语法",
        title: "1-3 常量与 const",
        difficulty: "⭐",
        knowledge: {
            content: `
                <h3>什么是常量？</h3>
                <p>常量是<strong>值不能被修改</strong>的量。一旦赋值，就不能再改变。</p>
                <h3>声明常量的语法</h3>
                <pre>const 数据类型 常量名 = 值;</pre>
                <p>例如：</p>
                <pre>const double PI = 3.14159;
const int MAX_AGE = 100;</pre>
                <h3>为什么要用常量？</h3>
                <ul>
                    <li><strong>防止意外修改</strong>：像圆周率 PI 这种值不应该被改变</li>
                    <li><strong>提高代码可读性</strong>：MAX_AGE 比直接写 100 更清晰</li>
                    <li><strong>方便统一修改</strong>：只需改一处，处处生效</li>
                </ul>
                <h3>常量命名习惯</h3>
                <p>通常用<strong>全大写</strong>字母表示常量，单词间用下划线连接：</p>
                <pre>const int MAX_SCORE = 100;
const double TAX_RATE = 0.08;</pre>
                <h3>⚠️ 注意</h3>
                <p>如果尝试修改 const 变量，编译器会报错：</p>
                <pre>const int x = 10;
x = 20;  // ❌ 错误！不能修改常量</pre>
            `
        },
        quiz: [
            { question: "const 关键字的作用是什么？", options: ["声明变量", "声明函数", "声明不可修改的常量", "声明数组"], correctIndex: 2, explanation: "const 用于声明常量，值一旦确定就不能修改" },
            { question: "下面代码会发生什么？\\nconst int x = 5;\\nx = 10;", options: ["正常运行，x 变成 10", "编译报错", "x 保持 5 不变，无报错", "程序崩溃"], correctIndex: 1, explanation: "尝试修改 const 常量会导致编译错误" },
            { question: "常量命名的习惯通常是？", options: ["全小写", "全大写", "首字母大写", "没有固定习惯"], correctIndex: 1, explanation: "常量通常用全大写字母命名，如 MAX_SIZE" }
        ],
        code: {
            desc: "声明一个常量 PI，赋值为 3.14，并输出",
            template: `#include <iostream>
using namespace std;
int main() {
    ___
    cout << PI << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "3.14",
            hint: "试试: const double PI = 3.14;",
            expectedOutput: "3.14",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/const\s+double\s+PI\s*=\s*3\.14\s*;/);
                if (!m) return { pass: false, err: '应该声明：const double PI = 3.14;' };
                return { pass: true, expectedOutput: "3.14\n" };
            }
        }
    },

    // ============ 1-4 输入输出 cin/cout ============
    {
        id: "1-4",
        chapter: "第一章：基础语法",
        title: "1-4 输入输出 (cin/cout)",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>cout：输出到屏幕</h3>
                <pre>cout &lt;&lt; "内容" &lt;&lt; endl;</pre>
                <p>可以连续输出多个内容：</p>
                <pre>int age = 18;
cout &lt;&lt; "年龄是: " &lt;&lt; age &lt;&lt; endl;</pre>
                <h3>cin：从键盘获取输入</h3>
                <pre>int age;
cin &gt;&gt; age;  // 等待用户输入并存入 age</pre>
                <h3>完整示例</h3>
                <pre>#include &lt;iostream&gt;
using namespace std;
int main() {
    int age;
    cout &lt;&lt; "请输入你的年龄: ";
    cin &gt;&gt; age;
    cout &lt;&lt; "你的年龄是: " &lt;&lt; age &lt;&lt; endl;
    return 0;
}</pre>
                <h3>⚠️ 注意方向</h3>
                <table class="kbd-table">
                    <tr><th>符号</th><th>方向</th><th>用途</th></tr>
                    <tr><td><code>&lt;&lt;</code></td><td>数据 → 屏幕</td><td>配合 cout 输出</td></tr>
                    <tr><td><code>&gt;&gt;</code></td><td>键盘 → 变量</td><td>配合 cin 输入</td></tr>
                </table>
            `
        },
        quiz: [
            { question: "从键盘获取用户输入应该用什么？", options: ["cout", "cin", "input()", "read()"], correctIndex: 1, explanation: "cin 用于从键盘获取用户输入" },
            { question: "下面哪个符号方向是正确的输入语句？", options: ["cin << age;", "cin >> age;", "cout >> age;", "age >> cin;"], correctIndex: 1, explanation: "cin 配合 >> 符号，数据从键盘流向变量" },
            { question: "如果要连续输出多个内容，应该怎么写？", options: ["cout << a, b, c;", "cout << a << b << c;", "cout(a, b, c);", "cout << a; << b; << c;"], correctIndex: 1, explanation: "用多个 << 符号连接，可以连续输出" }
        ],
        code: {
            desc: "让程序接收一个整数输入，并输出该数字（测试时会自动输入 42）",
            template: `#include <iostream>
using namespace std;
int main() {
    int num;
    ___
    cout << num << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "42",
            hint: "试试: cin >> num;",
            expectedOutput: "42",
            testInput: "42",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/cin\s*>>\s*num\s*;/);
                if (!m) return { pass: false, err: '应该是 cin >> num;' };
                return { pass: true, expectedOutput: "42\n" };
            }
        }
    },

    // ============ 1-5 运算符 ============
    {
        id: "1-5",
        chapter: "第一章：基础语法",
        title: "1-5 运算符",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>算术运算符</h3>
                <table class="kbd-table">
                    <tr><th>符号</th><th>说明</th><th>示例</th></tr>
                    <tr><td><code>+</code></td><td>加法</td><td>5 + 3 = 8</td></tr>
                    <tr><td><code>-</code></td><td>减法</td><td>5 - 3 = 2</td></tr>
                    <tr><td><code>*</code></td><td>乘法</td><td>5 * 3 = 15</td></tr>
                    <tr><td><code>/</code></td><td>除法</td><td>10 / 3 = 3（整数除法）</td></tr>
                    <tr><td><code>%</code></td><td>取余数</td><td>10 % 3 = 1</td></tr>
                </table>
                <h3>⚠️ 整数除法陷阱</h3>
                <pre>int a = 10;
int b = 3;
cout &lt;&lt; a / b;  // 输出 3，不是 3.33！</pre>
                <p>因为两个 int 相除，结果自动变成 int（舍去小数）</p>
                <h3>比较运算符</h3>
                <table class="kbd-table">
                    <tr><th>符号</th><th>说明</th></tr>
                    <tr><td><code>==</code></td><td>等于（注意是两个等号！）</td></tr>
                    <tr><td><code>!=</code></td><td>不等于</td></tr>
                    <tr><td><code>&gt; &lt; &gt;= &lt;=</code></td><td>大于 / 小于 / 大于等于 / 小于等于</td></tr>
                </table>
                <h3>逻辑运算符</h3>
                <ul>
                    <li><code>&amp;&amp;</code> - 并且（两者都为真才为真）</li>
                    <li><code>||</code> - 或者（有一个为真就为真）</li>
                    <li><code>!</code> - 非（取反）</li>
                </ul>
            `
        },
        quiz: [
            { question: "10 / 3 在 C++ 中（两个都是 int）结果是多少？", options: ["3.33", "3", "4", "编译错误"], correctIndex: 1, explanation: "两个 int 相除，结果自动截断为 int，丢弃小数部分" },
            { question: "10 % 3 的结果是多少？", options: ["3", "1", "3.33", "0"], correctIndex: 1, explanation: "% 是取余运算符，10 除以 3 余 1" },
            { question: "判断两个数是否相等，应该用哪个符号？", options: ["=", "==", "equals()", "==="], correctIndex: 1, explanation: "== 用于比较是否相等，= 是赋值符号，容易混淆！" },
            { question: "if(a > 5 && b < 10) 这个条件的含义是？", options: ["a 大于 5 或者 b 小于 10", "a 大于 5 并且 b 小于 10", "a 大于 5 不等于 b 小于 10", "以上都不对"], correctIndex: 1, explanation: "&& 表示并且，两个条件都要满足" }
        ],
        code: {
            desc: "计算 17 除以 5 的余数，并输出结果",
            template: `#include <iostream>
using namespace std;
int main() {
    int result = ___;
    cout << result << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "2",
            hint: "试试: 17 % 5",
            expectedOutput: "2",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/int\s+result\s*=\s*17\s*%\s*5\s*;/);
                if (!m) return { pass: false, err: '取余运算：int result = 17 % 5;' };
                return { pass: true, expectedOutput: "2\n" };
            }
        }
    },

    // ============ 1-6 类型转换 ============
    {
        id: "1-6",
        chapter: "第一章：基础语法",
        title: "1-6 类型转换",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>什么是类型转换？</h3>
                <p>把一种数据类型转换成另一种类型，比如把 int 变成 double。</p>
                <h3>隐式转换（自动进行）</h3>
                <pre>int a = 5;
double b = a;  // int 自动转成 double，b = 5.0</pre>
                <h3>显式转换（手动指定）</h3>
                <pre>double pi = 3.14;
int x = (int)pi;  // 强制转换，x = 3（小数部分被截断）</pre>
                <h3>常见转换场景</h3>
                <table class="kbd-table">
                    <tr><th>转换</th><th>示例</th><th>结果</th></tr>
                    <tr><td>int → double</td><td><code>double d = 5;</code></td><td>5.0（安全）</td></tr>
                    <tr><td>double → int</td><td><code>int i = 3.99;</code></td><td>3（丢失小数）</td></tr>
                    <tr><td>char → int</td><td><code>int i = 'A';</code></td><td>65（ASCII 码）</td></tr>
                </table>
                <h3>💡 实用技巧：如何得到精确除法结果</h3>
                <pre>int a = 10, b = 3;
double result = (double)a / b;  // 先转换再除法
cout &lt;&lt; result;  // 输出 3.33333</pre>
                <h3>⚠️ 常见陷阱</h3>
                <pre>int a = 10, b = 3;
double result = a / b;  // ❌ 错误！先做整数除法得到 3，再转成 3.0
cout &lt;&lt; result;  // 输出 3，不是 3.33！</pre>
            `
        },
        quiz: [
            { question: "int x = 3.99; 之后 x 的值是多少？", options: ["3.99", "4", "3", "编译错误"], correctIndex: 2, explanation: "double 转 int 会直接截断小数部分，不是四舍五入" },
            { question: "要得到精确的除法结果（带小数），应该怎么做？", options: ["两个 int 直接相除", "先转换其中一个为 double 再相除", "使用 % 运算符", "无法得到精确结果"], correctIndex: 1, explanation: "需要先用 (double) 强制转换，再进行除法运算" },
            { question: "下面代码的输出结果是？\\nint a=10, b=3;\\ndouble result = a / b;\\ncout << result;", options: ["3.33333", "3", "3.0", "10"], correctIndex: 2, explanation: "a/b 先做整数除法得到 3，再转成 double 变成 3.0" }
        ],
        code: {
            desc: "计算 10 除以 3 的精确结果（保留小数），并输出",
            template: `#include <iostream>
using namespace std;
int main() {
    int a = 10, b = 3;
    double result = ___;
    cout << result << endl;
    return 0;
}`,
            checkOutput: (output) => Math.abs(parseFloat(output) - 3.33333) < 0.01,
            hint: "试试: (double)a / b",
            expectedOutput: "3.33333",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/\(\s*double\s*\)\s*a\s*\/\s*b|double\s*\(\s*a\s*\)\s*\/\s*b/);
                if (!m) return { pass: false, err: '先转换再除法：(double)a / b' };
                return { pass: true, expectedOutput: "3.33333\n" };
            }
        }
    },

    // ============ BOSS: 综合练习 - 简单计算器 ============
    {
        id: "1-BOSS",
        chapter: "第一章：基础语法",
        title: "👑 BOSS 战：简单计算器",
        difficulty: "⭐⭐⭐",
        isBoss: true,
        knowledge: {
            content: `
                <h3>🎯 挑战说明</h3>
                <p>恭喜你完成了第一章的所有学习！现在来一个综合挑战，检验你掌握的知识：</p>
                <h3>本关会用到的知识点</h3>
                <ul>
                    <li>✅ 变量声明</li>
                    <li>✅ cin 输入</li>
                    <li>✅ 算术运算符</li>
                    <li>✅ cout 输出</li>
                    <li>✅ 类型转换</li>
                </ul>
                <h3>💪 你需要做的</h3>
                <p>编写一个程序，实现：</p>
                <ol>
                    <li>读取两个整数</li>
                    <li>计算它们的和、差、积</li>
                    <li>计算它们的精确除法结果（保留小数）</li>
                    <li>依次输出所有结果</li>
                </ol>
            `
        },
        quiz: [
            { question: "如果要计算两数之和并保存，应该怎么写？", options: ["int sum = a + b;", "int sum == a + b;", "sum = a + b int;", "int sum a + b;"], correctIndex: 0, explanation: "先声明类型和变量名，再用 = 赋值" },
            { question: "读取两个整数，正确的语句是？", options: ["cin >> a, b;", "cin >> a >> b;", "cin >> a; >> b;", "cin(a, b);"], correctIndex: 1, explanation: "可以连续使用 >> 读取多个变量" }
        ],
        code: {
            desc: "读取两个整数 a 和 b，依次输出它们的和、差、积、精确除法结果（每个结果一行，测试时输入 10 3）",
            template: `#include <iostream>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;

    // 计算并输出和
    ___

    // 计算并输出差
    ___

    // 计算并输出积
    ___

    // 计算并输出精确除法结果
    ___

    return 0;
}`,
            checkOutput: (output) => {
                const lines = output.trim().split('\n');
                return lines.length === 4 &&
                       lines[0].trim() === "13" &&
                       lines[1].trim() === "7" &&
                       lines[2].trim() === "30" &&
                       Math.abs(parseFloat(lines[3]) - 3.33333) < 0.01;
            },
            hint: "分别用 cout << a+b << endl; cout << a-b << endl; cout << a*b << endl; cout << (double)a/b << endl;",
            expectedOutput: "13\n7\n30\n3.33333",
            testInput: "10 3",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasSum = /cout\s*<<\s*a\s*\+\s*b/.test(code);
                const hasDiff = /cout\s*<<\s*a\s*-\s*b/.test(code);
                const hasProd = /cout\s*<<\s*a\s*\*\s*b/.test(code);
                const hasDiv = /\(\s*double\s*\)\s*a\s*\/\s*b|double\s*\(\s*a\s*\)\s*\/\s*b/.test(code);
                if (!hasSum) return { pass: false, err: '需要输出和：cout << a+b << endl;' };
                if (!hasDiff) return { pass: false, err: '需要输出差：cout << a-b << endl;' };
                if (!hasProd) return { pass: false, err: '需要输出积：cout << a*b << endl;' };
                if (!hasDiv) return { pass: false, err: '需要输出精确除法：cout << (double)a/b << endl;' };
                return { pass: true, expectedOutput: "13\n7\n30\n3.33333\n" };
            }
        }
    },

    // ============================================
    // 第二章：控制流程
    // ============================================

    // ============ 2-1 if/else 条件判断 ============
    {
        id: "2-1",
        chapter: "第二章：控制流程",
        title: "2-1 if/else 条件判断",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>什么是条件判断？</h3>
                <p>让程序根据不同情况做出不同反应，这是编程的核心逻辑。</p>
                <h3>基本语法</h3>
                <pre>if (条件) {
    // 条件为 true 时执行
} else {
    // 条件为 false 时执行
}</pre>
                <h3>实际示例</h3>
                <pre>int age = 18;
if (age >= 18) {
    cout &lt;&lt; "成年人";
} else {
    cout &lt;&lt; "未成年人";
}</pre>
                <h3>多条件判断：else if</h3>
                <pre>int score = 85;
if (score >= 90) {
    cout &lt;&lt; "优秀";
} else if (score >= 60) {
    cout &lt;&lt; "及格";
} else {
    cout &lt;&lt; "不及格";
}</pre>
                <h3>⚠️ 常见错误</h3>
                <table class="kbd-table">
                    <tr><th>错误写法</th><th>问题</th></tr>
                    <tr><td><code>if (a = 5)</code></td><td>用了 = 而不是 ==，这是赋值不是判断</td></tr>
                    <tr><td><code>if (a &gt; 5);</code></td><td>多加了分号，导致 if 语句失效</td></tr>
                </table>
            `
        },
        quiz: [
            { question: "if 语句的条件为 false 时，会执行什么？", options: ["if 里的代码", "else 里的代码（如果有）", "什么都不执行", "程序报错"], correctIndex: 1, explanation: "条件为 false 时，跳过 if 代码块，执行 else 代码块（如果存在）" },
            { question: "下面代码有什么问题？\\nif (age = 18) { ... }", options: ["没有问题", "应该用 == 而不是 =", "缺少大括号", "age 应该是字符串"], correctIndex: 1, explanation: "= 是赋值符号，== 才是比较符号，这是极常见的 bug" },
            { question: "多个条件判断应该用什么关键字连接？", options: ["and if", "else if", "elif", "then if"], correctIndex: 1, explanation: "C++ 中用 else if 连接多个条件分支" }
        ],
        code: {
            desc: "判断数字是否为正数：如果大于 0 输出 '正数'，否则输出 '非正数'（num = -5）",
            template: `#include <iostream>
using namespace std;
int main() {
    int num = -5;
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "非正数",
            hint: "试试: if(num > 0) { cout << \"正数\"; } else { cout << \"非正数\"; }",
            expectedOutput: "非正数",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasIf = /if\s*\(\s*num\s*>\s*0\s*\)/.test(code);
                const hasElse = /else/.test(code);
                const hasPos = /cout\s*<<\s*"正数"/.test(code);
                const hasNonPos = /cout\s*<<\s*"非正数"/.test(code);
                if (!hasIf) return { pass: false, err: '需要 if(num > 0) 判断' };
                if (!hasElse) return { pass: false, err: '需要 else 分支' };
                if (!hasPos || !hasNonPos) return { pass: false, err: '正数输出"正数"，否则输出"非正数"' };
                return { pass: true, expectedOutput: "非正数\n" };
            }
        }
    },

    // ============ 2-2 switch 语句 ============
    {
        id: "2-2",
        chapter: "第二章：控制流程",
        title: "2-2 switch 语句",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>什么时候用 switch？</h3>
                <p>当需要判断<strong>一个变量的多种可能取值</strong>时，switch 比一堆 else if 更清晰。</p>
                <h3>基本语法</h3>
                <pre>switch (变量) {
    case 值1:
        // 代码
        break;
    case 值2:
        // 代码
        break;
    default:
        // 默认情况
}</pre>
                <h3>实际示例</h3>
                <pre>int day = 3;
switch (day) {
    case 1:
        cout &lt;&lt; "星期一";
        break;
    case 2:
        cout &lt;&lt; "星期二";
        break;
    case 3:
        cout &lt;&lt; "星期三";
        break;
    default:
        cout &lt;&lt; "其他";
}</pre>
                <h3>⚠️ 重要：不要忘记 break！</h3>
                <p>如果没有 break，程序会继续执行下一个 case（这叫"穿透"）：</p>
                <pre>int x = 1;
switch(x) {
    case 1:
        cout &lt;&lt; "A";
        // 忘记 break！
    case 2:
        cout &lt;&lt; "B";
        break;
}
// 输出：AB（穿透到了 case 2）</pre>
                <h3>switch vs if-else</h3>
                <table class="kbd-table">
                    <tr><th>场景</th><th>推荐使用</th></tr>
                    <tr><td>判断范围（如分数段）</td><td>if-else</td></tr>
                    <tr><td>判断固定的几个值</td><td>switch</td></tr>
                </table>
            `
        },
        quiz: [
            { question: "switch 语句中，如果忘记写 break 会发生什么？", options: ["编译报错", "自动跳出 switch", "继续执行下一个 case（穿透）", "什么都不执行"], correctIndex: 2, explanation: "忘记 break 会导致'穿透'现象，继续执行后面的 case 代码" },
            { question: "switch 语句适合用在什么场景？", options: ["判断数字范围", "判断固定的几个值", "判断浮点数大小", "循环遍历数组"], correctIndex: 1, explanation: "switch 适合判断变量等于哪个固定值，不适合判断范围" },
            { question: "default 在 switch 中的作用是？", options: ["必须写的关键字", "所有情况都不匹配时执行", "程序的默认入口", "没有实际作用"], correctIndex: 1, explanation: "default 类似 else，当所有 case 都不匹配时执行" }
        ],
        code: {
            desc: "根据数字 1-3 输出对应月份英文缩写（1=Jan, 2=Feb, 3=Mar），month = 2",
            template: `#include <iostream>
using namespace std;
int main() {
    int month = 2;
    switch(month) {
        ___
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "Feb",
            hint: "试试: case 1: cout<<\"Jan\"; break; case 2: cout<<\"Feb\"; break; case 3: cout<<\"Mar\"; break;",
            expectedOutput: "Feb",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasCase1 = /case\s+1\s*:/.test(code);
                const hasCase2 = /case\s+2\s*:/.test(code);
                const hasCase3 = /case\s+3\s*:/.test(code);
                const hasFeb = /cout\s*<<\s*"Feb"/.test(code);
                const hasBreak = /break\s*;/.test(code);
                if (!hasCase1 || !hasCase2 || !hasCase3) return { pass: false, err: '需要 case 1/2/3 三个分支' };
                if (!hasFeb) return { pass: false, err: 'case 2 需要输出 "Feb"' };
                if (!hasBreak) return { pass: false, err: '每个 case 后面记得加 break;' };
                return { pass: true, expectedOutput: "Feb\n" };
            }
        }
    },

    // ============ 2-3 for 循环 ============
    {
        id: "2-3",
        chapter: "第二章：控制流程",
        title: "2-3 for 循环",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>为什么需要循环？</h3>
                <p>当需要重复执行某段代码时，循环能避免写大量重复代码。</p>
                <h3>for 循环语法</h3>
                <pre>for (初始化; 条件; 更新) {
    // 循环体
}</pre>
                <h3>三个部分详解</h3>
                <table class="kbd-table">
                    <tr><th>部分</th><th>作用</th><th>示例</th></tr>
                    <tr><td>初始化</td><td>只执行一次，设置起始值</td><td><code>int i = 0</code></td></tr>
                    <tr><td>条件</td><td>每次循环前检查，true 才继续</td><td><code>i &lt; 10</code></td></tr>
                    <tr><td>更新</td><td>每次循环结束后执行</td><td><code>i++</code></td></tr>
                </table>
                <h3>实际示例：输出 1 到 5</h3>
                <pre>for (int i = 1; i &lt;= 5; i++) {
    cout &lt;&lt; i &lt;&lt; " ";
}
// 输出: 1 2 3 4 5</pre>
                <h3>执行流程</h3>
                <pre>初始化(i=1)
    ↓
检查条件(i&lt;=5)? → false → 结束循环
    ↓ true
执行循环体
    ↓
更新(i++)
    ↓
回到检查条件</pre>
                <h3>💡 i++ 和 ++i 的区别</h3>
                <ul>
                    <li><code>i++</code>：先使用 i 的值，再加 1（后置）</li>
                    <li><code>++i</code>：先加 1，再使用 i 的值（前置）</li>
                    <li>在 for 循环的更新部分，两者效果相同</li>
                </ul>
            `
        },
        quiz: [
            { question: "for(int i=0; i<5; i++) 循环会执行多少次？", options: ["4 次", "5 次", "6 次", "无限次"], correctIndex: 1, explanation: "i 从 0 到 4，满足 i<5 的条件，共执行 5 次（0,1,2,3,4）" },
            { question: "for 循环中，哪个部分只执行一次？", options: ["条件判断", "初始化", "循环体", "更新语句"], correctIndex: 1, explanation: "初始化部分只在循环开始前执行一次" },
            { question: "如果想要输出 0,2,4,6,8，for 循环的更新部分应该写什么？", options: ["i++", "i--", "i+=2", "i*2"], correctIndex: 2, explanation: "i+=2 表示每次增加 2，实现跳跃式递增" }
        ],
        code: {
            desc: "用 for 循环输出 1 到 5（用空格隔开）",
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
            expectedOutput: "1 2 3 4 5",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const m = code.match(/for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*5\s*;\s*i\+\+\s*\)/);
                if (!m) return { pass: false, err: '应该是 for(int i=1; i<=5; i++)' };
                return { pass: true, expectedOutput: "1 2 3 4 5 \n" };
            }
        }
    },

    // ============ 2-4 while 循环 ============
    {
        id: "2-4",
        chapter: "第二章：控制流程",
        title: "2-4 while 循环",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>while 循环语法</h3>
                <pre>while (条件) {
    // 循环体
}</pre>
                <h3>与 for 循环的区别</h3>
                <p>while 更简洁，适合<strong>不知道确切循环次数</strong>的场景。</p>
                <h3>实际示例</h3>
                <pre>int i = 1;
while (i &lt;= 5) {
    cout &lt;&lt; i &lt;&lt; " ";
    i++;  // 别忘了更新，否则死循环！
}
// 输出: 1 2 3 4 5</pre>
                <h3>⚠️ 死循环陷阱</h3>
                <pre>int i = 1;
while (i &lt;= 5) {
    cout &lt;&lt; i;
    // 忘记 i++，这会导致死循环！
}</pre>
                <p>程序会一直输出 1，永远不会停止，最终导致程序卡死或崩溃。</p>
                <h3>while 循环的典型应用场景</h3>
                <ul>
                    <li>不确定循环次数，直到满足某条件才停止</li>
                    <li>例如：读取用户输入直到输入 "quit"</li>
                    <li>例如：验证密码直到输入正确</li>
                </ul>
                <h3>for vs while 选择建议</h3>
                <table class="kbd-table">
                    <tr><th>场景</th><th>推荐</th></tr>
                    <tr><td>已知循环次数（如 1 到 10）</td><td>for</td></tr>
                    <tr><td>不确定次数，依赖条件</td><td>while</td></tr>
                </table>
            `
        },
        quiz: [
            { question: "下面代码会发生什么？\\nint i=1;\\nwhile(i<=5){ cout<<i; }", options: ["正常输出 12345", "死循环", "只输出 1", "编译错误"], correctIndex: 1, explanation: "循环体内没有更新 i 的值，i 永远是 1，条件永远为 true，导致死循环" },
            { question: "while 循环更适合用在什么场景？", options: ["已知精确循环次数", "不确定循环次数的场景", "只能用于数字", "不能用于字符串判断"], correctIndex: 1, explanation: "while 适合循环次数不确定，取决于某个条件是否满足的场景" },
            { question: "要避免死循环，最重要的是什么？", options: ["使用 for 代替 while", "在循环体内更新条件变量", "不使用 while 循环", "增加更多条件"], correctIndex: 1, explanation: "必须确保循环体内有代码能改变条件，让循环最终能够结束" }
        ],
        code: {
            desc: "用 while 循环计算 1 到 5 的累加和，并输出结果",
            template: `#include <iostream>
using namespace std;
int main() {
    int i = 1;
    int sum = 0;
    ___
    cout << sum << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "15",
            hint: "试试: while(i<=5) { sum += i; i++; }",
            expectedOutput: "15",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasWhile = /while\s*\(\s*i\s*<=\s*5\s*\)/.test(code);
                const hasSum = /sum\s*\+=\s*i|sum\s*=\s*sum\s*\+\s*i/.test(code);
                const hasInc = /i\+\+|\+\+\s*i/.test(code);
                if (!hasWhile) return { pass: false, err: '需要 while(i<=5) 循环' };
                if (!hasSum) return { pass: false, err: '需要累加：sum += i;' };
                if (!hasInc) return { pass: false, err: '别忘了 i++ 否则死循环！' };
                return { pass: true, expectedOutput: "15\n" };
            }
        }
    },

    // ============ 2-5 do-while 循环 ============
    {
        id: "2-5",
        chapter: "第二章：控制流程",
        title: "2-5 do-while 循环",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>do-while 语法</h3>
                <pre>do {
    // 循环体
} while (条件);</pre>
                <h3>核心区别：先执行，后判断</h3>
                <p>do-while<strong>至少执行一次</strong>循环体，即使条件一开始就是 false！</p>
                <h3>对比示例</h3>
                <pre>// while 循环：可能一次都不执行
int i = 10;
while (i &lt; 5) {
    cout &lt;&lt; i;  // 这里永远不会执行，因为 10 不小于 5
}
// do-while 循环：至少执行一次
int j = 10;
do {
    cout &lt;&lt; j;  // 这里会执行一次！输出 10
} while (j &lt; 5);</pre>
                <h3>执行流程对比</h3>
                <table class="kbd-table">
                    <tr><th>循环类型</th><th>判断时机</th><th>最少执行次数</th></tr>
                    <tr><td>while</td><td>先判断</td><td>0 次</td></tr>
                    <tr><td>do-while</td><td>后判断</td><td>1 次</td></tr>
                </table>
                <h3>典型应用场景</h3>
                <p>需要"先做一次，再检查是否继续"的场景，比如：</p>
                <ul>
                    <li>菜单显示（至少显示一次给用户选择）</li>
                    <li>密码验证（至少让用户输入一次）</li>
                </ul>
                <h3>⚠️ 注意语法细节</h3>
                <p>do-while 结尾的 while 后面<strong>要加分号</strong>！</p>
                <pre>do {
    // ...
} while (条件);  // 别忘了这个分号</pre>
            `
        },
        quiz: [
            { question: "do-while 循环和 while 循环最大的区别是？", options: ["语法不同但效果相同", "do-while 至少执行一次循环体", "do-while 不能使用条件判断", "while 更快"], correctIndex: 1, explanation: "do-while 先执行后判断，所以至少执行一次；while 先判断后执行，可能 0 次执行" },
            { question: "int i=100; do{cout<<i;}while(i<5); 会输出什么？", options: ["什么都不输出", "输出 100", "无限循环", "编译错误"], correctIndex: 1, explanation: "即使条件 i<5 为 false，do-while 也会先执行一次循环体，输出 100" },
            { question: "do-while 语句结尾容易忘记什么？", options: ["大括号", "while 后的分号", "循环变量", "条件表达式"], correctIndex: 1, explanation: "do-while(条件); 后面必须加分号，这是常见的语法错误" }
        ],
        code: {
            desc: "用 do-while 循环输出数字 5（即使条件不满足也要执行一次）",
            template: `#include <iostream>
using namespace std;
int main() {
    int i = 5;
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "5",
            hint: "试试: do { cout << i; } while(i < 5);",
            expectedOutput: "5",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDo = /do\s*\{/.test(code);
                const hasCout = /cout\s*<<\s*i/.test(code);
                const hasWhile = /while\s*\(\s*i\s*<\s*5\s*\)\s*;/.test(code);
                if (!hasDo) return { pass: false, err: '需要 do { ... } 结构' };
                if (!hasCout) return { pass: false, err: '需要输出 i：cout << i;' };
                if (!hasWhile) return { pass: false, err: '需要 while(i < 5);（别忘了分号！）' };
                return { pass: true, expectedOutput: "5\n" };
            }
        }
    },

    // ============ 2-6 break 与 continue ============
    {
        id: "2-6",
        chapter: "第二章：控制流程",
        title: "2-6 break 与 continue",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>break：跳出循环</h3>
                <p>立即终止整个循环，不再执行剩余的循环。</p>
                <pre>for (int i = 1; i &lt;= 10; i++) {
    if (i == 5) {
        break;  // 当 i=5 时，直接跳出循环
    }
    cout &lt;&lt; i &lt;&lt; " ";
}
// 输出: 1 2 3 4（5 及之后都不会输出）</pre>
                <h3>continue：跳过本次循环</h3>
                <p>跳过当前这一次循环，但会继续下一次循环。</p>
                <pre>for (int i = 1; i &lt;= 5; i++) {
    if (i == 3) {
        continue;  // 跳过 i=3 这次，但继续循环
    }
    cout &lt;&lt; i &lt;&lt; " ";
}
// 输出: 1 2 4 5（只有 3 被跳过）</pre>
                <h3>break vs continue 对比</h3>
                <table class="kbd-table">
                    <tr><th>关键字</th><th>效果</th><th>循环是否继续</th></tr>
                    <tr><td>break</td><td>完全终止循环</td><td>❌ 不继续</td></tr>
                    <tr><td>continue</td><td>跳过当前这次</td><td>✅ 继续下一次</td></tr>
                </table>
                <h3>实用场景</h3>
                <ul>
                    <li><strong>break</strong>：找到目标后立即停止搜索（如查找数组中的某个值）</li>
                    <li><strong>continue</strong>：跳过不符合条件的数据，处理其余的（如跳过负数只处理正数）</li>
                </ul>
                <h3>💡 记忆技巧</h3>
                <p>break 像是"break up"（分手），彻底结束关系；continue 像是"继续前进"，跳过障碍继续走。</p>
            `
        },
        quiz: [
            { question: "for(i=1;i<=5;i++){ if(i==3) break; cout<<i; } 输出什么？", options: ["1 2", "1 2 4 5", "1 2 3", "3 4 5"], correctIndex: 0, explanation: "当 i=3 时 break 跳出整个循环，所以只输出 1 和 2" },
            { question: "for(i=1;i<=5;i++){ if(i==3) continue; cout<<i; } 输出什么？", options: ["1 2", "1 2 4 5", "1 2 3", "3 4 5"], correctIndex: 1, explanation: "continue 只跳过 i=3 这一次，其他都正常输出：1 2 4 5" },
            { question: "如果要在找到目标后立即停止整个循环，应该用什么？", options: ["continue", "break", "return", "exit"], correctIndex: 1, explanation: "break 用于完全终止循环，适合找到目标后停止搜索" }
        ],
        code: {
            desc: "输出 1 到 10 中除了 5 以外的所有数字（用空格隔开）",
            template: `#include <iostream>
using namespace std;
int main() {
    for(int i = 1; i <= 10; i++) {
        ___
        cout << i << " ";
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "1 2 3 4 6 7 8 9 10",
            hint: "试试: if(i == 5) continue;",
            expectedOutput: "1 2 3 4 6 7 8 9 10",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasIf = /if\s*\(\s*i\s*==\s*5\s*\)/.test(code);
                const hasContinue = /continue\s*;/.test(code);
                if (!hasIf) return { pass: false, err: '需要 if(i == 5) 判断' };
                if (!hasContinue) return { pass: false, err: '需要 continue; 跳过 5' };
                return { pass: true, expectedOutput: "1 2 3 4 6 7 8 9 10 \n" };
            }
        }
    },

    // ============ 2-7 嵌套循环 ============
    {
        id: "2-7",
        chapter: "第二章：控制流程",
        title: "2-7 嵌套循环",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是嵌套循环？</h3>
                <p>在一个循环内部，再放一个循环，就叫嵌套循环。</p>
                <h3>基本结构</h3>
                <pre>for (外层循环) {
    for (内层循环) {
        // 每次外层循环，内层都会完整跑一遍
    }
}</pre>
                <h3>实际示例：打印矩形</h3>
                <pre>for (int i = 1; i &lt;= 3; i++) {       // 外层：控制行数
    for (int j = 1; j &lt;= 4; j++) {   // 内层：控制列数
        cout &lt;&lt; "* ";
    }
    cout &lt;&lt; endl;  // 每行结束后换行
}
// 输出：
// * * * *
// * * * *
// * * * * </pre>
                <h3>执行次数计算</h3>
                <p>如果外层循环 3 次，内层循环 4 次，总共执行内层代码 <strong>3×4=12 次</strong></p>
                <h3>典型应用：打印三角形</h3>
                <pre>for (int i = 1; i &lt;= 5; i++) {
    for (int j = 1; j &lt;= i; j++) {  // 注意：内层条件依赖外层变量 i
        cout &lt;&lt; "* ";
    }
    cout &lt;&lt; endl;
}
// 输出：
// *
// * *
// * * *
// * * * *
// * * * * * </pre>
                <h3>💡 理解技巧</h3>
                <p>把外层循环想象成"行"，内层循环想象成"列"：</p>
                <ul>
                    <li>外层循环控制<strong>重复多少行</strong></li>
                    <li>内层循环控制<strong>每行内部重复多少次</strong></li>
                </ul>
                <h3>⚠️ 常见错误</h3>
                <ul>
                    <li>忘记内层循环变量要用不同的名字（比如 i 和 j）</li>
                    <li>忘记每行结束后要输出 endl 换行</li>
                </ul>
            `
        },
        quiz: [
            { question: "外层循环 3 次，内层循环 5 次，内层代码总共执行多少次？", options: ["3 次", "5 次", "8 次", "15 次"], correctIndex: 3, explanation: "嵌套循环执行次数是外层×内层 = 3×5 = 15 次" },
            { question: "打印矩形图案时，什么时候应该输出 endl 换行？", options: ["每次内层循环后", "每次外层循环后", "开始之前", "不需要换行"], correctIndex: 1, explanation: "每完成一行（即一次外层循环结束）后才需要换行，进入下一行" },
            { question: "要打印三角形（每行星号数递增），内层循环的条件应该依赖什么？", options: ["固定的数字", "外层循环变量 i", "内层变量 j 自身", "不需要条件"], correctIndex: 1, explanation: "内层循环次数要根据外层变量 i 变化，才能实现递增效果" }
        ],
        code: {
            desc: "打印一个 3 行 4 列的星号矩形",
            template: `#include <iostream>
using namespace std;
int main() {
    for(int i = 1; i <= 3; i++) {
        ___
        cout << endl;
    }
    return 0;
}`,
            checkOutput: (output) => {
                const expected = "* * * * \n* * * * \n* * * * \n";
                return output.trim() === expected.trim();
            },
            hint: "试试内层: for(int j=1; j<=4; j++) { cout << \"* \"; }",
            expectedOutput: "* * * * \n* * * * \n* * * * ",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasInnerFor = /for\s*\(\s*int\s+j\s*=\s*1\s*;\s*j\s*<=\s*4\s*;\s*j\+\+\s*\)/.test(code);
                const hasStar = /cout\s*<<\s*"\*\s"/.test(code);
                if (!hasInnerFor) return { pass: false, err: '需要内层循环 for(int j=1; j<=4; j++)' };
                if (!hasStar) return { pass: false, err: '需要输出 "* "' };
                return { pass: true, expectedOutput: "* * * * \n* * * * \n* * * * \n" };
            }
        }
    },

    // ============ 2-BOSS 九九乘法表 ============
    {
        id: "2-boss",
        chapter: "第二章：控制流程",
        title: "👑 BOSS战：九九乘法表",
        difficulty: "⭐⭐⭐",
        isBoss: true,
        knowledge: {
            content: `
                <h3>🎯 挑战说明</h3>
                <p>第二章的终极挑战：打印经典的九九乘法表！</p>
                <h3>本关会用到的知识点</h3>
                <ul>
                    <li>✅ 嵌套循环</li>
                    <li>✅ for 循环</li>
                    <li>✅ 运算符（乘法）</li>
                    <li>✅ 条件判断（控制格式）</li>
                </ul>
                <h3>目标效果</h3>
                <pre>1*1=1
1*2=2 2*2=4
1*3=3 2*3=6 3*3=9
1*4=4 2*4=8 3*4=12 4*4=16
1*5=5 2*5=10 3*5=15 4*5=20 5*5=25
...(以此类推到 9*9)</pre>
                <h3>💡 解题思路</h3>
                <ol>
                    <li>外层循环控制<strong>行数</strong>（1 到 9，代表被乘数的最大值）</li>
                    <li>内层循环控制<strong>每行打印几个式子</strong>（从 1 到外层当前行数）</li>
                    <li>每次内层循环，输出格式：<code>数字1*数字2=结果</code></li>
                    <li>每完成一行后换行</li>
                </ol>
                <h3>🔑 关键点</h3>
                <p>内层循环的上限<strong>不是固定的 9</strong>，而是等于外层循环当前的值 i！</p>
                <p>这样才能形成"三角形"的乘法表，而不是"矩形"。</p>
            `
        },
        quiz: [
            { question: "九九乘法表的内层循环条件应该是什么？", options: ["j <= 9（固定）", "j <= i（依赖外层）", "j <= 10", "没有限制"], correctIndex: 1, explanation: "每行的算式数量等于当前行数 i，所以内层循环条件依赖外层变量" },
            { question: "如何在输出中同时显示两个数字相乘的表达式和结果？", options: ["cout << i << \"*\" << j << \"=\" << i*j;", "cout << i*j;", "cout << i << j;", "cout << \"i*j=\" << 结果;"], correctIndex: 0, explanation: "需要分别输出 i、符号 *、j、符号 =、以及 i*j 的计算结果" }
        ],
        code: {
            desc: "打印九九乘法表的前 3 行（1 到 3），格式为: j*i=结果，用空格分隔，每行结束换行",
            template: `#include <iostream>
using namespace std;
int main() {
    for(int i = 1; i <= 3; i++) {
        ___
        cout << endl;
    }
    return 0;
}`,
            checkOutput: (output) => {
                const expected = "1*1=1 \n1*2=2 2*2=4 \n1*3=3 2*3=6 3*3=9 \n";
                return output.trim() === expected.trim();
            },
            hint: "内层循环: for(int j=1; j<=i; j++) { cout << j << \"*\" << i << \"=\" << j*i << \" \"; }",
            expectedOutput: "1*1=1 \n1*2=2 2*2=4 \n1*3=3 2*3=6 3*3=9",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasInnerFor = /for\s*\(\s*int\s+j\s*=\s*1\s*;\s*j\s*<=\s*i\s*;\s*j\+\+\s*\)/.test(code);
                const hasMul = /j\s*\*\s*i|i\s*\*\s*j/.test(code);
                const hasCout = /cout\s*<<\s*j/.test(code);
                if (!hasInnerFor) return { pass: false, err: '需要内层循环 for(int j=1; j<=i; j++)（上限是 i 不是固定值）' };
                if (!hasMul) return { pass: false, err: '需要输出乘法结果 j*i' };
                if (!hasCout) return { pass: false, err: '需要输出 j 的值' };
                return { pass: true, expectedOutput: "1*1=1 \n1*2=2 2*2=4 \n1*3=3 2*3=6 3*3=9 \n" };
            }
        }
    },

    // ============ 3-1 函数定义与调用 ============
    {
        id: "3-1",
        chapter: "第三章：函数与数组",
        title: "3-1 函数定义与调用",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>什么是函数？</h3>
                <p>函数是一段<strong>可以重复使用</strong>的代码块，就像一个"工具"，可以随时调用。</p>
                <h3>为什么需要函数？</h3>
                <ul>
                    <li>避免重复写相同的代码</li>
                    <li>让代码结构更清晰</li>
                    <li>方便修改和维护（改一处，处处生效）</li>
                </ul>
                <h3>函数定义语法</h3>
                <pre>返回类型 函数名(参数列表) {
    // 函数体
    return 返回值;
}</pre>
                <h3>实际示例</h3>
                <pre>// 定义一个函数
void sayHello() {
    cout &lt;&lt; "Hello!" &lt;&lt; endl;
}
int main() {
    sayHello();  // 调用函数
    sayHello();  // 可以重复调用
    return 0;
}</pre>
                <h3>void 是什么意思？</h3>
                <p><code>void</code> 表示这个函数<strong>没有返回值</strong>，只是执行一些操作。</p>
                <h3>函数必须写在 main 之前（或者提前声明）</h3>
                <pre>#include &lt;iostream&gt;
using namespace std;
// 函数定义要在 main 之前
void greet() {
    cout &lt;&lt; "你好！";
}
int main() {
    greet();  // 这时才能调用
    return 0;
}</pre>
                <h3>⚠️ 常见错误</h3>
                <p>忘记加括号 <code>()</code> 调用函数：</p>
                <pre>sayHello;   // ❌ 错误，这样不会执行函数
sayHello(); // ✅ 正确，这样才会调用函数</pre>
            `
        },
        quiz: [
            { question: "函数的主要作用是什么？", options: ["让程序运行更快", "封装可重复使用的代码", "只能用一次的代码块", "程序的入口"], correctIndex: 1, explanation: "函数用于封装代码，方便重复调用，提高代码复用性" },
            { question: "void 在函数定义中表示什么？", options: ["函数名", "函数没有返回值", "函数必须返回 0", "函数不能被调用"], correctIndex: 1, explanation: "void 表示函数执行完后不返回任何值" },
            { question: "调用一个名为 greet 的函数，正确的写法是？", options: ["greet;", "greet();", "call greet;", "run(greet);"], correctIndex: 1, explanation: "调用函数需要加括号 ()，即使没有参数也要写空括号" }
        ],
        code: {
            desc: "定义一个名为 sayHi 的函数，输出 'Hi there!'，并在 main 中调用它",
            template: `#include <iostream>
using namespace std;
___
int main() {
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "Hi there!",
            hint: "定义: void sayHi() { cout << \"Hi there!\"; } 调用: sayHi();",
            expectedOutput: "Hi there!",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDef = /void\s+sayHi\s*\(\s*\)\s*\{/.test(code);
                const hasCout = /cout\s*<<\s*"Hi there!"/.test(code);
                const hasCall = /sayHi\s*\(\s*\)\s*;/.test(code);
                if (!hasDef) return { pass: false, err: '需要定义函数 void sayHi() { ... }' };
                if (!hasCout) return { pass: false, err: '函数内需要输出 "Hi there!"' };
                if (!hasCall) return { pass: false, err: 'main 中需要调用 sayHi();' };
                return { pass: true, expectedOutput: "Hi there!\n" };
            }
        }
    },

    // ============ 3-2 函数参数与返回值 ============
    {
        id: "3-2",
        chapter: "第三章：函数与数组",
        title: "3-2 函数参数与返回值",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>带参数的函数</h3>
                <p>参数让函数能够接收外部传入的数据，处理不同的情况。</p>
                <pre>void greet(string name) {
    cout &lt;&lt; "Hello, " &lt;&lt; name &lt;&lt; "!";
}
int main() {
    greet("张三");  // 传入参数
    greet("李四");  // 可以传不同的值
    return 0;
}</pre>
                <h3>带返回值的函数</h3>
                <p>返回值让函数能把计算结果"返回"给调用者。</p>
                <pre>int add(int a, int b) {
    return a + b;  // 返回计算结果
}
int main() {
    int result = add(3, 5);  // 接收返回值
    cout &lt;&lt; result;  // 输出 8
    return 0;
}</pre>
                <h3>多个参数</h3>
                <pre>int add(int a, int b, int c) {
    return a + b + c;
}
int main() {
    cout &lt;&lt; add(1, 2, 3);  // 输出 6
    return 0;
}</pre>
                <h3>返回类型必须匹配</h3>
                <table class="kbd-table">
                    <tr><th>函数声明</th><th>说明</th></tr>
                    <tr><td><code>int func()</code></td><td>必须返回一个 int 值</td></tr>
                    <tr><td><code>double func()</code></td><td>必须返回一个 double 值</td></tr>
                    <tr><td><code>void func()</code></td><td>不能有 return 带值（或者不写 return）</td></tr>
                </table>
                <h3>⚠️ 常见错误</h3>
                <pre>int add(int a, int b) {
    a + b;  // ❌ 忘记写 return，函数不会返回值
}</pre>
            `
        },
        quiz: [
            { question: "函数参数的作用是什么？", options: ["装饰函数名", "让函数接收外部数据", "只能是数字", "函数必须要有参数"], correctIndex: 1, explanation: "参数让函数能够根据不同输入执行不同逻辑，提高函数的通用性" },
            { question: "int multiply(int a, int b) { a * b; } 这段代码有什么问题？", options: ["没有问题", "缺少 return 语句", "参数类型错误", "函数名不合法"], correctIndex: 1, explanation: "计算了 a*b 但没有 return，函数不会返回任何有效值" },
            { question: "如何接收函数的返回值？", options: ["函数调用后自动显示", "用一个同类型变量接收", "不需要接收，直接使用", "只能用 cout 直接输出"], correctIndex: 1, explanation: "通常用一个变量来接收返回值，如: int result = func();" }
        ],
        code: {
            desc: "定义一个函数 square，接收一个 int 参数，返回它的平方值。在 main 中调用并输出 square(5) 的结果",
            template: `#include <iostream>
using namespace std;
___
int main() {
    cout << square(5) << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "25",
            hint: "试试: int square(int x) { return x * x; }",
            expectedOutput: "25",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDef = /int\s+square\s*\(\s*int\s+\w+\s*\)\s*\{/.test(code);
                const hasReturn = /return\s+\w+\s*\*\s*\w+/.test(code);
                if (!hasDef) return { pass: false, err: '需要定义 int square(int x) { ... }' };
                if (!hasReturn) return { pass: false, err: '需要 return x * x;' };
                return { pass: true, expectedOutput: "25\n" };
            }
        }
    },

    // ============ 3-3 函数重载 ============
    {
        id: "3-3",
        chapter: "第三章：函数与数组",
        title: "3-3 函数重载",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是函数重载？</h3>
                <p>函数重载允许<strong>多个函数使用相同的名字</strong>，但参数不同（类型或数量不同）。</p>
                <h3>为什么需要重载？</h3>
                <p>让功能相似的函数共用一个直观的名字，不用记很多不同的函数名。</p>
                <h3>实际示例：不同参数类型</h3>
                <pre>int add(int a, int b) {
    return a + b;
}
double add(double a, double b) {
    return a + b;
}
int main() {
    cout &lt;&lt; add(3, 5);        // 调用 int 版本，输出 8
    cout &lt;&lt; add(3.5, 2.5);    // 调用 double 版本，输出 6
    return 0;
}</pre>
                <h3>实际示例：不同参数数量</h3>
                <pre>int add(int a, int b) {
    return a + b;
}
int add(int a, int b, int c) {
    return a + b + c;
}
int main() {
    cout &lt;&lt; add(1, 2);      // 调用两参数版本，输出 3
    cout &lt;&lt; add(1, 2, 3);   // 调用三参数版本，输出 6
    return 0;
}</pre>
                <h3>编译器如何区分？</h3>
                <p>编译器根据<strong>调用时传入的参数类型和数量</strong>，自动选择匹配的函数版本。</p>
                <h3>⚠️ 重载的规则</h3>
                <table class="kbd-table">
                    <tr><th>规则</th><th>是否允许重载</th></tr>
                    <tr><td>参数类型不同</td><td>✅ 可以</td></tr>
                    <tr><td>参数数量不同</td><td>✅ 可以</td></tr>
                    <tr><td>只有返回类型不同</td><td>❌ 不可以</td></tr>
                </table>
                <h3>❌ 错误示例</h3>
                <pre>int getValue() { return 1; }
double getValue() { return 1.5; }  // 错误！只有返回类型不同不算重载</pre>
            `
        },
        quiz: [
            { question: "函数重载的关键是什么不同？", options: ["函数名不同", "参数（类型或数量）不同", "返回类型不同", "函数体不同"], correctIndex: 1, explanation: "重载要求函数名相同，但参数列表（类型/数量）必须不同" },
            { question: "下面哪种情况不算合法的函数重载？", options: ["参数类型不同（int vs double）", "参数数量不同（2 个 vs 3 个）", "只有返回类型不同，参数完全相同", "参数顺序不同（int,double vs double,int）"], correctIndex: 2, explanation: "仅返回类型不同而参数完全相同，不构成合法的重载，会导致编译错误" },
            { question: "int add(int a, int b) 和 int add(int a, int b, int c) 是否构成重载？", options: ["是，参数数量不同", "不是，函数名相同", "不确定", "会导致编译错误"], correctIndex: 0, explanation: "参数数量不同（2 个 vs 3 个），这是合法的函数重载" }
        ],
        code: {
            desc: "定义一个 printValue 的重载函数，接收 double 参数并输出。已有 int 版本，main 中会调用 printValue(10) 和 printValue(3.14)",
            template: `#include <iostream>
using namespace std;
void printValue(int x) {
    cout << x << endl;
}
___
int main() {
    printValue(10);
    printValue(3.14);
    return 0;
}`,
            checkOutput: (output) => {
                const lines = output.trim().split('\n');
                return lines[0] === "10" && lines[1] === "3.14";
            },
            hint: "试试: void printValue(double x) { cout << x << endl; }",
            expectedOutput: "10\n3.14",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDef = /void\s+printValue\s*\(\s*double\s+\w+\s*\)\s*\{/.test(code);
                const hasCout = /cout\s*<<\s*\w+/.test(code);
                if (!hasDef) return { pass: false, err: '需要定义 void printValue(double x) { ... }' };
                if (!hasCout) return { pass: false, err: '函数内需要 cout 输出参数值' };
                return { pass: true, expectedOutput: "10\n3.14\n" };
            }
        }
    },

    // ============ 3-4 递归函数 ============
    {
        id: "3-4",
        chapter: "第三章：函数与数组",
        title: "3-4 递归函数",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是递归？</h3>
                <p>递归是指<strong>函数调用自己本身</strong>，用来解决可以拆解成"更小的相同问题"的场景。</p>
                <h3>递归的两个必要条件</h3>
                <ol>
                    <li><strong>基准情况（Base Case）</strong>：递归停止的条件，否则会无限递归</li>
                    <li><strong>递归情况</strong>：函数调用自己，处理更小的子问题</li>
                </ol>
                <h3>经典示例：计算阶乘</h3>
                <p>5! = 5×4×3×2×1 = 120</p>
                <pre>int factorial(int n) {
    if (n &lt;= 1) {
        return 1;  // 基准情况：停止递归
    }
    return n * factorial(n - 1);  // 递归情况
}</pre>
                <h3>执行过程可视化</h3>
                <pre>factorial(5)
= 5 * factorial(4)
= 5 * (4 * factorial(3))
= 5 * (4 * (3 * factorial(2)))
= 5 * (4 * (3 * (2 * factorial(1))))
= 5 * (4 * (3 * (2 * 1)))
= 5 * 4 * 3 * 2 * 1
= 120</pre>
                <h3>另一个例子：斐波那契数列</h3>
                <pre>int fibonacci(int n) {
    if (n &lt;= 1) {
        return n;  // 基准情况
    }
    return fibonacci(n-1) + fibonacci(n-2);  // 递归情况
}</pre>
                <h3>⚠️ 没有基准情况会怎样？</h3>
                <pre>int badFunc(int n) {
    return n * badFunc(n - 1);  // ❌ 没有停止条件！
}
// 会一直递归下去，最终导致"栈溢出"崩溃</pre>
                <h3>💡 递归 vs 循环</h3>
                <table class="kbd-table">
                    <tr><th>对比项</th><th>递归</th><th>循环</th></tr>
                    <tr><td>代码简洁度</td><td>通常更简洁</td><td>可能更冗长</td></tr>
                    <tr><td>性能</td><td>可能较慢（函数调用开销）</td><td>通常更快</td></tr>
                    <tr><td>适用场景</td><td>树形结构、分治问题</td><td>简单重复操作</td></tr>
                </table>
            `
        },
        quiz: [
            { question: "递归函数必须包含什么，否则会无限递归？", options: ["循环语句", "基准情况（停止条件）", "返回值", "参数"], correctIndex: 1, explanation: "基准情况是递归停止的条件，没有它函数会无限调用自己直到崩溃" },
            { question: "factorial(3) 的计算结果是多少？（3 的阶乘）", options: ["3", "6", "9", "1"], correctIndex: 1, explanation: "3! = 3×2×1 = 6" },
            { question: "没有基准情况的递归函数会导致什么后果？", options: ["正常运行", "编译错误", "栈溢出，程序崩溃", "自动停止"], correctIndex: 2, explanation: "无限递归会不断消耗内存栈空间，最终导致'栈溢出'错误" }
        ],
        code: {
            desc: "用递归方法计算 4 的阶乘，并输出结果",
            template: `#include <iostream>
using namespace std;
___
int main() {
    cout << factorial(4) << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "24",
            hint: "试试: int factorial(int n) { if(n<=1) return 1; return n * factorial(n-1); }",
            expectedOutput: "24",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDef = /int\s+factorial\s*\(\s*int\s+\w+\s*\)\s*\{/.test(code);
                const hasBase = /if\s*\(\s*\w+\s*<=\s*1\s*\)/.test(code);
                const hasRecur = /factorial\s*\(\s*\w+\s*-\s*1\s*\)/.test(code);
                if (!hasDef) return { pass: false, err: '需要定义 int factorial(int n) { ... }' };
                if (!hasBase) return { pass: false, err: '需要基准情况 if(n<=1) return 1;' };
                if (!hasRecur) return { pass: false, err: '需要递归调用 factorial(n-1)' };
                return { pass: true, expectedOutput: "24\n" };
            }
        }
    },

    // ============ 3-5 一维数组 ============
    {
        id: "3-5",
        chapter: "第三章：函数与数组",
        title: "3-5 一维数组",
        difficulty: "⭐⭐",
        knowledge: {
            content: `
                <h3>什么是数组？</h3>
                <p>数组是一组<strong>相同类型</strong>数据的集合，存储在连续的内存空间中。</p>
                <h3>声明数组</h3>
                <pre>数据类型 数组名[数组大小];</pre>
                <p>例如：</p>
                <pre>int scores[5];  // 声明一个能存 5 个 int 的数组</pre>
                <h3>初始化数组</h3>
                <pre>int scores[5] = {90, 85, 77, 92, 88};
// 也可以只声明大小，不初始化（值不确定）
int arr[5];
// 也可以省略大小，让编译器自动计算
int nums[] = {1, 2, 3};  // 自动识别为大小 3</pre>
                <h3>访问数组元素：使用索引</h3>
                <p><strong>重要：数组索引从 0 开始！</strong></p>
                <pre>int scores[5] = {90, 85, 77, 92, 88};
cout &lt;&lt; scores[0];  // 输出 90（第一个元素）
cout &lt;&lt; scores[4];  // 输出 88（最后一个元素）</pre>
                <h3>数组索引对照表</h3>
                <table class="kbd-table">
                    <tr><th>索引</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
                    <tr><td>值</td><td>90</td><td>85</td><td>77</td><td>92</td><td>88</td></tr>
                </table>
                <h3>用循环遍历数组</h3>
                <pre>int scores[5] = {90, 85, 77, 92, 88};
for (int i = 0; i &lt; 5; i++) {
    cout &lt;&lt; scores[i] &lt;&lt; " ";
}
// 输出: 90 85 77 92 88</pre>
                <h3>修改数组元素</h3>
                <pre>scores[0] = 100;  // 把第一个元素改成 100</pre>
                <h3>⚠️ 数组越界（非常危险！）</h3>
                <pre>int arr[5] = {1,2,3,4,5};
cout &lt;&lt; arr[10];  // ❌ 越界访问！结果不可预测，可能导致程序崩溃</pre>
                <p>数组有效索引范围是 <strong>0 到（大小-1）</strong>，超出这个范围就是越界。</p>
            `
        },
        quiz: [
            { question: "数组的第一个元素的索引是多少？", options: ["1", "0", "-1", "取决于数组大小"], correctIndex: 1, explanation: "C++ 数组索引从 0 开始，这是新手最容易搞错的地方" },
            { question: "int arr[5] = {1,2,3,4,5}; arr[5] 的值是什么？", options: ["5", "0", "数组越界，值不确定", "编译错误"], correctIndex: 2, explanation: "有效索引是 0-4，arr[5] 已经越界，是未定义行为，非常危险" },
            { question: "遍历数组的常用方法是什么？", options: ["while 循环", "for 循环配合索引", "递归", "直接输出数组名"], correctIndex: 1, explanation: "for 循环配合索引 i 从 0 到数组大小-1，是遍历数组的经典方法" }
        ],
        code: {
            desc: "声明一个数组 nums={10,20,30,40,50}，用循环输出所有元素（用空格隔开）",
            template: `#include <iostream>
using namespace std;
int main() {
    int nums[] = {10, 20, 30, 40, 50};
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "10 20 30 40 50",
            hint: "试试: for(int i=0; i<5; i++) { cout << nums[i] << \" \"; }",
            expectedOutput: "10 20 30 40 50",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasFor = /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*5\s*;\s*i\+\+\s*\)/.test(code);
                const hasCout = /cout\s*<<\s*nums\s*\[\s*i\s*\]/.test(code);
                if (!hasFor) return { pass: false, err: '需要 for(int i=0; i<5; i++) 循环' };
                if (!hasCout) return { pass: false, err: '需要输出 nums[i]' };
                return { pass: true, expectedOutput: "10 20 30 40 50 \n" };
            }
        }
    },

    // ============ 3-6 二维数组 ============
    {
        id: "3-6",
        chapter: "第三章：函数与数组",
        title: "3-6 二维数组",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是二维数组？</h3>
                <p>二维数组可以理解为"数组的数组"，像一个<strong>表格</strong>，有行和列。</p>
                <h3>声明语法</h3>
                <pre>数据类型 数组名[行数][列数];</pre>
                <p>例如：</p>
                <pre>int matrix[3][4];  // 3 行 4 列的矩阵</pre>
                <h3>初始化二维数组</h3>
                <pre>int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};</pre>
                <h3>可视化理解</h3>
                <pre>       列0  列1  列2
行0  [  1,   2,   3  ]
行1  [  4,   5,   6  ]</pre>
                <h3>访问二维数组元素</h3>
                <pre>cout &lt;&lt; matrix[0][0];  // 输出 1（第 0 行第 0 列）
cout &lt;&lt; matrix[1][2];  // 输出 6（第 1 行第 2 列）</pre>
                <h3>用嵌套循环遍历二维数组</h3>
                <pre>int matrix[2][3] = {{1,2,3}, {4,5,6}};
for (int i = 0; i &lt; 2; i++) {        // 外层：遍历行
    for (int j = 0; j &lt; 3; j++) {    // 内层：遍历列
        cout &lt;&lt; matrix[i][j] &lt;&lt; " ";
    }
    cout &lt;&lt; endl;  // 每行结束换行
}
// 输出:
// 1 2 3
// 4 5 6</pre>
                <h3>实际应用场景</h3>
                <ul>
                    <li>存储表格数据（如学生成绩表：行=学生，列=科目）</li>
                    <li>矩阵运算</li>
                    <li>棋盘游戏（如井字棋、扫雷）</li>
                </ul>
                <h3>💡 记忆技巧</h3>
                <p>可以把 matrix[i][j] 理解为：<strong>先找到第 i 行，再找到那一行的第 j 个元素</strong></p>
            `
        },
        quiz: [
            { question: "int arr[3][4] 表示什么？", options: ["3 个元素的数组", "3 行 4 列的二维数组", "4 行 3 列的二维数组", "12 个独立数组"], correctIndex: 1, explanation: "第一个 [] 是行数，第二个 [] 是列数" },
            { question: "matrix[1][2] 表示访问什么位置的元素？", options: ["第 1 个和第 2 个元素", "第 1 行第 2 列", "第 2 行第 1 列", "第 1 列第 2 行"], correctIndex: 1, explanation: "第一个索引是行，第二个索引是列，注意都是从 0 开始" },
            { question: "遍历二维数组通常需要几层循环？", options: ["1 层", "2 层（嵌套）", "3 层", "不需要循环"], correctIndex: 1, explanation: "外层循环遍历行，内层循环遍历列，需要嵌套循环" }
        ],
        code: {
            desc: "声明一个 2 行 3 列的二维数组 {{1,2,3},{4,5,6}}，用嵌套循环输出所有元素，每行输出后换行",
            template: `#include <iostream>
using namespace std;
int main() {
    int matrix[2][3] = {{1,2,3}, {4,5,6}};
    ___
    return 0;
}`,
            checkOutput: (output) => {
                const expected = "1 2 3 \n4 5 6 \n";
                return output.trim() === expected.trim();
            },
            hint: "试试: for(int i=0;i<2;i++){ for(int j=0;j<3;j++){ cout<<matrix[i][j]<<\" \"; } cout<<endl; }",
            expectedOutput: "1 2 3 \n4 5 6",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasOuterFor = /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*2\s*;\s*i\+\+\s*\)/.test(code);
                const hasInnerFor = /for\s*\(\s*int\s+j\s*=\s*0\s*;\s*j\s*<\s*3\s*;\s*j\+\+\s*\)/.test(code);
                const hasCout = /cout\s*<<\s*matrix\s*\[\s*i\s*\]\s*\[\s*j\s*\]/.test(code);
                if (!hasOuterFor) return { pass: false, err: '需要外层循环 for(int i=0; i<2; i++)' };
                if (!hasInnerFor) return { pass: false, err: '需要内层循环 for(int j=0; j<3; j++)' };
                if (!hasCout) return { pass: false, err: '需要输出 matrix[i][j]' };
                return { pass: true, expectedOutput: "1 2 3 \n4 5 6 \n" };
            }
        }
    },

    // ============ 3-7 数组与函数结合 ============
    {
        id: "3-7",
        chapter: "第三章：函数与数组",
        title: "3-7 数组与函数结合",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>把数组传递给函数</h3>
                <p>函数可以接收数组作为参数，对数组进行处理。</p>
                <h3>基本语法</h3>
                <pre>void printArray(int arr[], int size) {
    for (int i = 0; i &lt; size; i++) {
        cout &lt;&lt; arr[i] &lt;&lt; " ";
    }
}</pre>
                <h3>为什么需要传递 size？</h3>
                <p>数组传递给函数后，<strong>函数内部无法知道数组的实际大小</strong>，所以要额外传入 size 参数。</p>
                <h3>完整示例</h3>
                <pre>void printArray(int arr[], int size) {
    for (int i = 0; i &lt; size; i++) {
        cout &lt;&lt; arr[i] &lt;&lt; " ";
    }
}
int sumArray(int arr[], int size) {
    int sum = 0;
    for (int i = 0; i &lt; size; i++) {
        sum += arr[i];
    }
    return sum;
}
int main() {
    int nums[5] = {1, 2, 3, 4, 5};
    printArray(nums, 5);           // 输出: 1 2 3 4 5
    cout &lt;&lt; endl;
    cout &lt;&lt; sumArray(nums, 5);    // 输出: 15
    return 0;
}</pre>
                <h3>⚠️ 重要特性：数组是"引用传递"</h3>
                <p>普通变量传递给函数时是<strong>复制</strong>一份，但数组不同！数组传递时，函数操作的是<strong>原数组本身</strong>。</p>
                <pre>void modifyArray(int arr[], int size) {
    arr[0] = 999;  // 这会修改原数组！
}
int main() {
    int nums[3] = {1, 2, 3};
    modifyArray(nums, 3);
    cout &lt;&lt; nums[0];  // 输出 999，原数组被修改了！
    return 0;
}</pre>
                <h3>常见函数模式</h3>
                <table class="kbd-table">
                    <tr><th>功能</th><th>函数示例</th></tr>
                    <tr><td>求和</td><td><code>sumArray(arr, size)</code></td></tr>
                    <tr><td>找最大值</td><td><code>findMax(arr, size)</code></td></tr>
                    <tr><td>排序</td><td><code>sortArray(arr, size)</code></td></tr>
                </table>
            `
        },
        quiz: [
            { question: "为什么把数组传给函数时，通常还要额外传一个 size 参数？", options: ["为了美观", "函数内部无法自动知道数组大小", "size 是必须的语法要求", "为了提高性能"], correctIndex: 1, explanation: "数组传递给函数后会'退化'，函数内部无法获取原始大小信息，必须额外传入" },
            { question: "在函数内修改传入的数组元素，会影响原数组吗？", options: ["不会，数组也是复制传递", "会，数组是引用传递", "取决于数组类型", "会导致编译错误"], correctIndex: 1, explanation: "与普通变量不同，数组传递给函数时操作的是原数组本身" },
            { question: "下面函数声明中，size 参数的作用是？\\nvoid printArr(int arr[], int size)", options: ["数组的类型", "数组的起始地址", "数组包含的元素个数", "数组的最大容量"], correctIndex: 2, explanation: "size 告诉函数应该遍历多少个元素，避免越界或遍历不完整" }
        ],
        code: {
            desc: "定义一个函数 findMax，接收数组和大小，返回数组中的最大值。用数组 {3,7,2,9,4} 测试",
            template: `#include <iostream>
using namespace std;
___
int main() {
    int nums[] = {3, 7, 2, 9, 4};
    cout << findMax(nums, 5) << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "9",
            hint: "试试: int findMax(int arr[], int size) { int max=arr[0]; for(int i=1;i<size;i++){ if(arr[i]>max) max=arr[i]; } return max; }",
            expectedOutput: "9",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDef = /int\s+findMax\s*\(\s*int\s+arr\s*\[\s*\]\s*,\s*int\s+\w+\s*\)/.test(code);
                const hasFor = /for\s*\(\s*int\s+\w+\s*=\s*1\s*;\s*\w+\s*<\s*size\s*;\s*\w+\+\+\s*\)/.test(code);
                const hasIf = /if\s*\(\s*arr\s*\[\s*\w+\s*\]\s*>\s*max\s*\)/.test(code);
                const hasReturn = /return\s+max\s*;/.test(code);
                if (!hasDef) return { pass: false, err: '需要定义 int findMax(int arr[], int size)' };
                if (!hasFor) return { pass: false, err: '需要 for 循环遍历数组' };
                if (!hasIf) return { pass: false, err: '需要 if(arr[i]>max) 比较找最大值' };
                if (!hasReturn) return { pass: false, err: '需要 return max;' };
                return { pass: true, expectedOutput: "9\n" };
            }
        }
    },

    // ============ 3-8 字符串处理 ============
    {
        id: "3-8",
        chapter: "第三章：函数与数组",
        title: "3-8 字符串处理",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>C++ 中的 string 类型</h3>
                <p>string 是 C++ 提供的强大字符串类型，比 C 语言的字符数组更方便使用。</p>
                <h3>基本使用</h3>
                <pre>#include &lt;string&gt;  // 需要引入这个头文件
using namespace std;
string name = "张三";
cout &lt;&lt; name;  // 输出: 张三</pre>
                <h3>字符串拼接</h3>
                <pre>string firstName = "张";
string lastName = "三";
string fullName = firstName + lastName;  // 用 + 拼接
cout &lt;&lt; fullName;  // 输出: 张三</pre>
                <h3>常用 string 方法</h3>
                <table class="kbd-table">
                    <tr><th>方法</th><th>作用</th><th>示例</th></tr>
                    <tr><td><code>.length()</code></td><td>获取字符串长度</td><td><code>name.length()</code></td></tr>
                    <tr><td><code>.substr(起始,长度)</code></td><td>获取子字符串</td><td><code>name.substr(0,2)</code></td></tr>
                    <tr><td><code>.find(字符)</code></td><td>查找字符位置</td><td><code>name.find('三')</code></td></tr>
                    <tr><td><code>[]</code></td><td>访问单个字符</td><td><code>name[0]</code></td></tr>
                </table>
                <h3>示例：遍历字符串</h3>
                <pre>string word = "Hello";
for (int i = 0; i &lt; word.length(); i++) {
    cout &lt;&lt; word[i] &lt;&lt; " ";
}
// 输出: H e l l o</pre>
                <h3>字符串比较</h3>
                <pre>string a = "apple";
string b = "banana";
if (a == b) {
    cout &lt;&lt; "相同";
} else {
    cout &lt;&lt; "不同";
}
// 输出: 不同</pre>
                <h3>与 cin 配合读取字符串</h3>
                <pre>string name;
cin &gt;&gt; name;  // 注意：这样只能读取一个单词（不含空格）
// 如果要读取包含空格的整行，用 getline
string fullLine;
getline(cin, fullLine);</pre>
                <h3>💡 string vs char 数组</h3>
                <p>C++ 推荐使用 string 而不是老式的 char 数组，因为 string 更安全、更方便（自动管理内存，支持 + 拼接等）。</p>
            `
        },
        quiz: [
            { question: "获取字符串长度应该用什么方法？", options: [".size()", ".length()", "两者都可以", "len()"], correctIndex: 2, explanation: ".length() 和 .size() 都可以获取字符串长度，效果相同" },
            { question: "string a=\"Hello\"; a[0] 的值是什么？", options: ["Hello", "H", "e", "报错"], correctIndex: 1, explanation: "字符串索引从 0 开始，a[0] 是第一个字符 'H'" },
            { question: "两个字符串用什么符号拼接？", options: ["&", "+", ".", ","], correctIndex: 1, explanation: "string 支持用 + 号进行拼接，非常方便" }
        ],
        code: {
            desc: "声明一个字符串 name=\"World\"，输出 \"Hello \" 和 name 拼接的结果",
            template: `#include <iostream>
#include <string>
using namespace std;
int main() {
    string name = "World";
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "Hello World",
            hint: "试试: cout << \"Hello \" + name;",
            expectedOutput: "Hello World",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasCout = /cout\s*<<\s*"Hello\s*"\s*\+\s*name/.test(code) || /cout\s*<<\s*"Hello\s*"\s*<<\s*name/.test(code);
                if (!hasCout) return { pass: false, err: '需要输出 "Hello " + name 拼接结果' };
                return { pass: true, expectedOutput: "Hello World\n" };
            }
        }
    },

    // ============ 3-BOSS 学生成绩管理系统 ============
    {
        id: "3-boss",
        chapter: "第三章：函数与数组",
        title: "👑 BOSS战：学生成绩管理系统",
        difficulty: "⭐⭐⭐⭐",
        isBoss: true,
        knowledge: {
            content: `
                <h3>🎯 挑战说明</h3>
                <p>第三章的终极挑战：编写一个简化版学生成绩管理系统！</p>
                <h3>本关会用到的知识点</h3>
                <ul>
                    <li>✅ 数组存储数据</li>
                    <li>✅ 函数封装功能</li>
                    <li>✅ 循环遍历</li>
                    <li>✅ 条件判断</li>
                </ul>
                <h3>💪 你需要实现</h3>
                <ol>
                    <li>定义一个函数 <code>calculateAverage</code>，计算数组的平均分</li>
                    <li>定义一个函数 <code>findMaxScore</code>，找出最高分</li>
                    <li>在 main 中调用这些函数并输出结果</li>
                </ol>
                <h3>数据说明</h3>
                <p>给定 5 个学生的成绩：{85, 92, 78, 95, 88}</p>
                <p>需要输出：</p>
                <ul>
                    <li>平均分（保留小数）</li>
                    <li>最高分</li>
                </ul>
            `
        },
        quiz: [
            { question: "计算平均分需要用到哪些操作？", options: ["只需要求和", "求和后除以元素个数", "找最大值", "排序数组"], correctIndex: 1, explanation: "平均分 = 总和 / 元素个数" },
            { question: "如果要让平均分显示小数，函数返回类型应该是什么？", options: ["int", "double", "string", "void"], correctIndex: 1, explanation: "int 会丢失小数部分，double 才能保留精确的小数结果" }
        ],
        code: {
            desc: "完成 calculateAverage 和 findMaxScore 两个函数，计算并输出学生成绩数组 {85,92,78,95,88} 的平均分和最高分",
            template: `#include <iostream>
using namespace std;
double calculateAverage(int arr[], int size) {
    ___
}
int findMaxScore(int arr[], int size) {
    ___
}
int main() {
    int scores[] = {85, 92, 78, 95, 88};
    int size = 5;

    cout << calculateAverage(scores, size) << endl;
    cout << findMaxScore(scores, size) << endl;

    return 0;
}`,
            checkOutput: (output) => {
                const lines = output.trim().split('\n');
                const avg = parseFloat(lines[0]);
                const max = parseInt(lines[1]);
                return Math.abs(avg - 87.6) < 0.1 && max === 95;
            },
            hint: "平均分: int sum=0; for(...){sum+=arr[i];} return (double)sum/size;  最高分: int max=arr[0]; for(...){if(arr[i]>max) max=arr[i];} return max;",
            expectedOutput: "87.6\n95",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasAvgDef = /double\s+calculateAverage\s*\(\s*int\s+arr\s*\[\s*\]\s*,\s*int\s+\w+\s*\)/.test(code);
                const hasMaxDef = /int\s+findMaxScore\s*\(\s*int\s+arr\s*\[\s*\]\s*,\s*int\s+\w+\s*\)/.test(code);
                const hasAvgReturn = /return\s*\(?\s*double\s*\)?\s*\w+\s*\/\s*size/.test(code) || /return\s*\(?\s*double\s*\)?\s*\w+\s*\/\s*\w+/.test(code);
                const hasMaxReturn = /return\s+max\s*;/.test(code);
                if (!hasAvgDef) return { pass: false, err: '需要定义 double calculateAverage(int arr[], int size)' };
                if (!hasMaxDef) return { pass: false, err: '需要定义 int findMaxScore(int arr[], int size)' };
                if (!hasAvgReturn) return { pass: false, err: '平均分需要 return (double)sum/size;' };
                if (!hasMaxReturn) return { pass: false, err: '最高分需要 return max;' };
                return { pass: true, expectedOutput: "87.6\n95\n" };
            }
        }
    },

    // ============ 4-1 指针基础概念 ============
    {
        id: "4-1",
        chapter: "第四章：指针与内存",
        title: "4-1 指针基础概念",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>🏠 用"门牌号"理解指针</h3>
                <p>想象一下：每个变量都住在内存中的一个"房子"里，这个房子有唯一的<strong>门牌号（地址）</strong>。</p>
                <p><strong>指针就是记录门牌号的纸条</strong>，通过这张纸条，你能找到对应的房子。</p>
                <h3>两个核心符号</h3>
                <table class="kbd-table">
                    <tr><th>符号</th><th>名称</th><th>作用</th></tr>
                    <tr><td><code>&</code></td><td>取地址符</td><td>获取变量的内存地址</td></tr>
                    <tr><td><code>*</code></td><td>解引用符</td><td>通过地址访问实际存储的值</td></tr>
                </table>
                <h3>基础语法</h3>
                <pre>int x = 10;        // 声明一个普通变量
int* p = &x;        // p 是指针，存储 x 的地址
                     // * 在这里表示"p 是指针类型"

cout &lt;&lt; x;          // 输出 10（变量的值）
cout &lt;&lt; &x;         // 输出一个地址，如 0x7ffee4（x 的地址）
cout &lt;&lt; p;          // 输出同样的地址（p 存储的就是 x 的地址）
cout &lt;&lt; *p;         // 输出 10（通过指针访问 x 的值，* 这里表示"解引用"）</pre>
                <h3>🎯 图解理解</h3>
                <pre>内存示意图：

  地址: 0x7ffee4        地址: 0x7ffee8
  ┌─────────┐           ┌─────────────┐
  │   10    │           │  0x7ffee4   │
  └─────────┘           └─────────────┘
    变量 x                  指针 p（存的是 x 的地址）

x 的值是 10
p 的值是 x 的地址（0x7ffee4）
*p 表示"去 p 指向的地址，取出那里的值" = 10</pre>
                <h3>⚠️ 关键点：* 的两种含义</h3>
                <p>这是新手最容易混淆的地方！<code>*</code> 在不同位置意思不同：</p>
                <pre>int* p = &x;   // 这里 * 表示"声明一个指针类型"
cout &lt;&lt; *p;    // 这里 * 表示"解引用，取出指向的值"</pre>
                <h3>指针的声明方式（三种写法效果相同）</h3>
                <pre>int* p;   // 推荐写法
int *p;   // 也常见
int * p;  // 也可以，但较少用</pre>
                <h3>💡 为什么需要指针？</h3>
                <ul>
                    <li>可以让函数修改外部变量的值（后面会讲）</li>
                    <li>可以动态分配内存（后面会讲）</li>
                    <li>操作数组更灵活</li>
                    <li>是 C++ 高级编程（如链表、树）的基础</li>
                </ul>
            `
        },
        quiz: [
            { question: "int x=10; int* p=&x; 那么p存储的是什么？", options: ["10这个值", "x的内存地址", "一个字符串", "无法确定"], correctIndex: 1, explanation: "指针p存储的是变量x的内存地址，不是x的值本身" },
            { question: "&符号在指针语法中的作用是？", options: ["逻辑与运算", "取变量的地址", "声明指针类型", "解引用"], correctIndex: 1, explanation: "&是取地址符，用于获取变量在内存中的地址" },
            { question: "已知int* p = &x; 如何通过p获取x的值？", options: ["直接用p", "使用&p", "使用*p", "使用p[0]"], correctIndex: 2, explanation: "*p表示解引用，即通过地址找到并访问实际存储的值" },
            { question: "下面代码中，两个*的含义相同吗？\\nint* p = &x;\\ncout << *p;", options: ["相同，都表示解引用", "不同，第一个是声明指针，第二个是解引用", "都表示乘法", "不确定"], correctIndex: 1, explanation: "这是新手常见困惑点：位置不同，*的含义完全不同" }
        ],
        code: {
            desc: "声明一个int变量x=100，再声明一个指针p指向x，最后通过指针p输出x的值",
            template: `#include <iostream>
using namespace std;

int main() {
    int x = 100;
    ___
    cout << *p << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "100",
            hint: "试试: int* p = &x;",
            expectedOutput: "100",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasPtr = /int\s*\*\s*\w+\s*=\s*&\s*x\s*;/.test(code);
                if (!hasPtr) return { pass: false, err: '需要声明指针: int* p = &x;' };
                return { pass: true, expectedOutput: "100\n" };
            }
        }
    },

    // ============ 4-2 指针与数组 ============
    {
        id: "4-2",
        chapter: "第四章：指针与内存",
        title: "4-2 指针与数组",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>数组名其实是一个指针！</h3>
                <p>这是 C++ 的一个重要特性：<strong>数组名本质上代表数组第一个元素的地址</strong>。</p>
                <pre>int arr[5] = {10, 20, 30, 40, 50};
cout &lt;&lt; arr;      // 输出一个地址（第一个元素的地址）
cout &lt;&lt; &arr[0];   // 输出同样的地址！证明 arr 就是 &arr[0]</pre>
                <h3>用指针访问数组元素</h3>
                <pre>int arr[5] = {10, 20, 30, 40, 50};
int* p = arr;  // p 指向数组第一个元素，等价于 p = &arr[0]

cout &lt;&lt; *p;       // 输出 10（第一个元素）
cout &lt;&lt; *(p+1);   // 输出 20（第二个元素）
cout &lt;&lt; *(p+2);   // 输出 30（第三个元素）</pre>
                <h3>🎯 图解：指针的移动</h3>
                <pre>数组 arr 在内存中：
地址:    1000   1004   1008   1012   1016
值:      [10]   [20]   [30]   [40]   [50]
索引:     [0]    [1]    [2]    [3]    [4]

p 指向 arr[0]，地址是 1000
p+1 不是 1001，而是 1004！（自动跳过一个 int 的大小 = 4 字节）
p+2 是 1008，指向 arr[2]</pre>
                <h3>💡 指针运算的智能之处</h3>
                <p>指针 +1，会根据数据类型<strong>自动计算</strong>正确的偏移量：</p>
                <table class="kbd-table">
                    <tr><th>类型</th><th>占用字节</th><th>p+1 实际增加</th></tr>
                    <tr><td><code>int*</code></td><td>4 字节</td><td>地址 +4</td></tr>
                    <tr><td><code>double*</code></td><td>8 字节</td><td>地址 +8</td></tr>
                    <tr><td><code>char*</code></td><td>1 字节</td><td>地址 +1</td></tr>
                </table>
                <h3>用指针遍历数组</h3>
                <pre>int arr[5] = {10, 20, 30, 40, 50};
int* p = arr;

for (int i = 0; i &lt; 5; i++) {
    cout &lt;&lt; *(p + i) &lt;&lt; " ";
}
// 输出: 10 20 30 40 50</pre>
                <h3>两种写法效果相同</h3>
                <pre>arr[i]     等价于     *(arr + i)
p[i]       等价于     *(p + i)</pre>
                <h3>⚠️ 注意：数组名不能被修改</h3>
                <pre>int arr[5] = {1,2,3,4,5};
arr = arr + 1;  // ❌ 错误！数组名是常量指针，不能修改

int* p = arr;
p = p + 1;      // ✅ 正确！普通指针可以移动</pre>
            `
        },
        quiz: [
            { question: "数组名 arr 代表什么？", options: ["数组的元素个数", "数组第一个元素的地址", "一个随机值", "数组的最后一个元素"], correctIndex: 1, explanation: "数组名本质上是指向第一个元素的指针（地址）" },
            { question: "int arr[5]; int* p=arr; p+1 实际上地址增加了多少？", options: ["增加1", "增加4（int的字节数）", "增加5", "取决于系统"], correctIndex: 1, explanation: "指针运算会根据数据类型自动计算偏移量，int 占 4 字节" },
            { question: "*(p+2) 和下面哪个写法等价？", options: ["p[2]", "p*2", "2*p", "p+2"], correctIndex: 0, explanation: "*(p+i) 和 p[i] 是完全等价的两种写法" }
        ],
        code: {
            desc: "用指针遍历数组 {5,10,15,20,25} 并输出所有元素（用空格隔开）",
            template: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {5, 10, 15, 20, 25};
    int* p = arr;
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "5 10 15 20 25",
            hint: "试试: for(int i=0; i<5; i++) { cout << *(p+i) << \" \"; }",
            expectedOutput: "5 10 15 20 25",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasFor = /for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*5\s*;\s*\w+\+\+\s*\)/.test(code);
                const hasDeref = /\*\s*\(\s*\w+\s*\+\s*\w+\s*\)/.test(code) || /\w+\s*\[\s*\w+\s*\]/.test(code);
                if (!hasFor) return { pass: false, err: '需要 for(int i=0; i<5; i++) 循环' };
                if (!hasDeref) return { pass: false, err: '需要用 *(p+i) 或 p[i] 访问元素' };
                return { pass: true, expectedOutput: "5 10 15 20 25 \n" };
            }
        }
    },

    // ============ 4-3 指针与函数（传值vs传引用）============
    {
        id: "4-3",
        chapter: "第四章：指针与内存",
        title: "4-3 指针与函数",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>🔑 核心问题：函数能修改外部变量吗？</h3>
                <p>先看一个"失败"的例子：</p>
                <pre>void addOne(int x) {
    x = x + 1;  // 只是修改了函数内部的副本
}

int main() {
    int num = 5;
    addOne(num);
    cout &lt;&lt; num;  // 输出仍然是 5！没有被修改
}</pre>
                <h3>为什么会这样？——传值调用</h3>
                <p>普通参数传递是<strong>"传值"</strong>：函数收到的是变量的<strong>副本</strong>，不是原变量本身。</p>
                <pre>调用 addOne(num) 时：
  main 中的 num（值=5）
        ↓ 复制一份
  函数内的 x（值=5，独立的副本）
        ↓ 修改 x
  函数内的 x（值=6），但 main 中的 num 还是 5！</pre>
                <h3>✅ 解决方案：使用指针</h3>
                <pre>void addOne(int* x) {
    *x = *x + 1;  // 通过指针修改原变量
}

int main() {
    int num = 5;
    addOne(&num);   // 传入 num 的地址
    cout &lt;&lt; num;    // 输出 6！真的被修改了
}</pre>
                <h3>🎯 图解：指针传递的原理</h3>
                <pre>调用 addOne(&num) 时：
  main 中的 num（地址 1000, 值=5）
        ↓ 传递地址 1000
  函数内的 x（存储地址 1000）
        ↓ *x 找到地址 1000 的位置，修改那里的值
  地址 1000 处的值变成 6
        ↓
  main 中的 num 也变成 6！（因为是同一个地址）</pre>
                <h3>经典应用：交换两个变量的值</h3>
                <pre>void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    swap(&x, &y);
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y;  // 输出: 20 10
}</pre>
                <h3>传值 vs 传指针对比</h3>
                <table class="kbd-table">
                    <tr><th>方式</th><th>函数收到什么</th><th>能否修改原变量</th></tr>
                    <tr><td>传值 <code>void f(int x)</code></td><td>变量的副本</td><td>❌ 不能</td></tr>
                    <tr><td>传指针 <code>void f(int* x)</code></td><td>变量的地址</td><td>✅ 能</td></tr>
                </table>
                <h3>💡 什么时候需要传指针？</h3>
                <ul>
                    <li>需要在函数内部修改外部的原始变量</li>
                    <li>需要通过一个函数返回多个值（用多个指针参数）</li>
                    <li>处理大型数据时避免复制的开销（如大数组）</li>
                </ul>
            `
        },
        quiz: [
            { question: "void func(int x) { x = 100; } 这种传参方式能修改外部变量吗？", options: ["能", "不能，因为是传值（副本）", "有时能有时不能", "会报错"], correctIndex: 1, explanation: "传值调用只传递副本，函数内的修改不会影响外部原变量" },
            { question: "如何让函数能够修改外部变量的值？", options: ["使用 return 语句", "使用指针参数", "使用更多参数", "无法实现"], correctIndex: 1, explanation: "通过传递变量的地址（指针），函数可以直接操作原始内存位置" },
            { question: "调用一个指针参数的函数时，应该传入什么？", options: ["变量的值", "变量的地址（用 & 获取）", "变量的类型", "任意数字"], correctIndex: 1, explanation: "需要用 & 操作符获取变量地址，再传给指针参数" }
        ],
        code: {
            desc: "编写一个函数 doubleValue，通过指针参数把传入的 int 值变为原来的 2 倍（直接修改原变量）",
            template: `#include <iostream>
using namespace std;

void doubleValue(int* x) {
    ___
}

int main() {
    int num = 5;
    doubleValue(&num);
    cout << num << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "10",
            hint: "试试: *x = *x * 2;",
            expectedOutput: "10",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasDeref = /\*\s*x\s*=/.test(code);
                const hasMultiply = /\*\s*x\s*\*\s*2/.test(code) || /\*2\s*\*\s*\*\s*x/.test(code) || /2\s*\*\s*\*\s*x/.test(code);
                if (!hasDeref) return { pass: false, err: '需要通过 *x = ... 修改原变量' };
                if (!hasMultiply) return { pass: false, err: '需要 *x * 2 进行翻倍计算' };
                return { pass: true, expectedOutput: "10\n" };
            }
        }
    },

    // ============ 4-4 引用基础 ============
    {
        id: "4-4",
        chapter: "第四章：指针与内存",
        title: "4-4 引用基础",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是引用？</h3>
                <p>引用是变量的<strong>另一个名字（别名）</strong>，操作引用就相当于直接操作原变量。</p>
                <h3>声明引用的语法</h3>
                <pre>数据类型& 引用名 = 原变量;</pre>
                <pre>int x = 10;
int& ref = x;  // ref 是 x 的引用（别名）

cout &lt;&lt; ref;   // 输出 10（和 x 的值相同）
ref = 20;       // 修改 ref
cout &lt;&lt; x;      // 输出 20！x 也被修改了，因为 ref 就是 x 的别名</pre>
                <h3>🎯 图解：引用的本质</h3>
                <pre>没有引用时:
  x ──────► [值:10]

有引用后:
  x ──────► [值:10]
              ▲
  ref ────────┘

x 和 ref 指向同一块内存，是同一个东西的两个名字！</pre>
                <h3>⚠️ 注意：这里的 & 和取地址符不是一回事！</h3>
                <table class="kbd-table">
                    <tr><th>位置</th><th>&的含义</th><th>示例</th></tr>
                    <tr><td>声明变量类型时</td><td>表示"这是一个引用"</td><td><code>int& ref = x;</code></td></tr>
                    <tr><td>变量前面</td><td>取地址</td><td><code>int* p = &x;</code></td></tr>
                </table>
                <h3>引用最重要的应用：函数参数</h3>
                <pre>void addOne(int& x) {  // 使用引用参数
    x = x + 1;  // 直接修改 x，不需要 *
}

int main() {
    int num = 5;
    addOne(num);   // 直接传 num，不需要 &
    cout &lt;&lt; num;   // 输出 6！被修改了
}</pre>
                <h3>💡 引用 vs 指针：函数参数对比</h3>
                <table class="kbd-table">
                    <tr><th>对比项</th><th>指针方式</th><th>引用方式</th></tr>
                    <tr><td>函数声明</td><td><code>void f(int* x)</code></td><td><code>void f(int& x)</code></td></tr>
                    <tr><td>调用方式</td><td><code>f(&num)</code></td><td><code>f(num)</code></td></tr>
                    <tr><td>函数内部访问</td><td><code>*x</code></td><td><code>x</code>（更简洁！）</td></tr>
                </table>
                <h3>⚠️ 引用的限制</h3>
                <ul>
                    <li>引用必须在声明时就初始化，不能先声明后赋值</li>
                    <li>引用一旦绑定就不能改变指向（不像指针可以重新指向别的变量）</li>
                </ul>
                <pre>int& ref;       // ❌ 错误！引用必须立即初始化
int x=5, y=10;
int& ref2 = x;
ref2 = y;       // 这不是让 ref2 指向 y，而是把 y 的值赋给 x！</pre>
            `
        },
        quiz: [
            { question: "引用的本质是什么？", options: ["一个新的独立变量", "原变量的别名", "一种特殊的数组", "一个函数"], correctIndex: 1, explanation: "引用是原变量的另一个名字，两者指向同一块内存" },
            { question: "int& ref = x; 之后修改 ref 会发生什么？", options: ["只影响 ref 自己", "x 也会同步改变", "会报错", "不确定"], correctIndex: 1, explanation: "因为 ref 就是 x 的别名，修改 ref 等同于修改 x" },
            { question: "用引用作为函数参数，调用时需要用 & 取地址吗？", options: ["需要", "不需要，直接传变量名即可", "有时需要", "必须用指针代替"], correctIndex: 1, explanation: "引用参数调用时直接传变量名，编译器自动处理引用绑定" }
        ],
        code: {
            desc: "编写一个函数 addTen，通过引用参数把传入的 int 值加 10（直接修改原变量）",
            template: `#include <iostream>
using namespace std;

void addTen(int& x) {
    ___
}

int main() {
    int num = 5;
    addTen(num);
    cout << num << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "15",
            hint: "试试: x = x + 10;",
            expectedOutput: "15",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasAdd = /x\s*=\s*x\s*\+\s*10/.test(code) || /x\s*\+=\s*10/.test(code);
                if (!hasAdd) return { pass: false, err: '需要 x = x + 10; 或 x += 10;' };
                return { pass: true, expectedOutput: "15\n" };
            }
        }
    },

    // ============ 4-5 动态内存分配 ============
    {
        id: "4-5",
        chapter: "第四章：指针与内存",
        title: "4-5 动态内存分配",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>为什么需要动态内存分配？</h3>
                <p>之前学的数组，大小必须在编译时就确定：</p>
                <pre>int arr[5];  // 必须写死数字，不能用变量</pre>
                <p>但实际编程中，我们经常<strong>不知道需要多大的空间</strong>，直到程序运行时才能确定。这就需要"动态"分配内存。</p>
                <h3>new 关键字：申请内存</h3>
                <pre>int* p = new int;      // 申请一个 int 大小的空间
*p = 100;               // 通过指针使用这块内存
cout &lt;&lt; *p;             // 输出 100</pre>
                <h3>delete 关键字：释放内存</h3>
                <pre>int* p = new int;
*p = 100;
// 使用完毕后...
delete p;  // 释放这块内存，归还给系统</pre>
                <h3>⚠️ 为什么必须 delete？——内存泄漏</h3>
                <p>如果申请了内存却不释放，这块内存会一直被占用，程序运行越久，占用的内存越多，这就是<strong>"内存泄漏"</strong>。</p>
                <pre>void badFunction() {
    int* p = new int;  // 申请内存
    // 忘记 delete p;
}  // 函数结束，p 这个指针消失了，但它指向的内存没有被释放！
   // 这块内存永远"丢失"了，无法再访问也无法释放</pre>
                <h3>动态分配数组</h3>
                <pre>int size = 5;  // 可以是变量！运行时确定
int* arr = new int[size];  // 动态创建数组
for (int i = 0; i &lt; size; i++) {
    arr[i] = i * 10;
}
for (int i = 0; i &lt; size; i++) {
    cout &lt;&lt; arr[i] &lt;&lt; " ";
}
// 输出: 0 10 20 30 40
delete[] arr;  // 注意：释放数组要用 delete[]，不是 delete！</pre>
                <h3>new/delete 配对规则</h3>
                <table class="kbd-table">
                    <tr><th>申请方式</th><th>释放方式</th></tr>
                    <tr><td><code>new int</code></td><td><code>delete p</code></td></tr>
                    <tr><td><code>new int[size]</code></td><td><code>delete[] p</code></td></tr>
                </table>
                <h3>🎯 内存分配的两种区域</h3>
                <table class="kbd-table">
                    <tr><th>区域</th><th>特点</th><th>示例</th></tr>
                    <tr><td>栈（Stack）</td><td>自动分配释放，速度快，空间小</td><td><code>int x = 10;</code></td></tr>
                    <tr><td>堆（Heap）</td><td>手动分配释放，空间大，需要用 new/delete</td><td><code>int* p = new int;</code></td></tr>
                </table>
                <h3>💡 什么时候用动态内存？</h3>
                <ul>
                    <li>数组大小需要根据用户输入或运行时条件确定</li>
                    <li>需要的内存空间很大，超出栈的容量限制</li>
                    <li>需要在函数结束后仍保留数据（栈上的局部变量会被自动销毁）</li>
                </ul>
            `
        },
        quiz: [
            { question: "使用 new 申请的内存，如果不 delete 会发生什么？", options: ["自动释放", "内存泄漏", "程序崩溃", "没有影响"], correctIndex: 1, explanation: "不 delete 会导致内存泄漏，这块内存无法被再次使用" },
            { question: "用 new int[10] 分配的数组，应该用什么释放？", options: ["delete p", "delete[] p", "free(p)", "不需要释放"], correctIndex: 1, explanation: "数组类型的动态内存必须用 delete[] 释放，普通 delete 会导致问题" },
            { question: "动态内存分配的主要优势是什么？", options: ["速度比普通变量快", "数组大小可以在运行时确定", "不需要考虑释放问题", "占用内存更少"], correctIndex: 1, explanation: "普通数组大小编译时固定，动态内存可以根据运行时的实际需求分配" }
        ],
        code: {
            desc: "动态分配一个 int，赋值为 42 并输出，然后正确释放内存",
            template: `#include <iostream>
using namespace std;
int main() {
    ___
    cout << *p << endl;
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "42",
            hint: "第一空: int* p = new int; *p = 42;  第二空: delete p;",
            expectedOutput: "42",
            localValidate: (code) => {
                const blanks = (code.match(/___/g) || []).length;
                if (blanks >= 1) return { pass: false, err: '还有空白没有填写哦！（共2处）' };
                const hasNew = /new\s+int/.test(code);
                const hasAssign = /\*\s*p\s*=\s*42/.test(code);
                const hasDelete = /delete\s+p\s*;/.test(code);
                if (!hasNew) return { pass: false, err: '需要用 new int 申请内存' };
                if (!hasAssign) return { pass: false, err: '需要 *p = 42; 赋值' };
                if (!hasDelete) return { pass: false, err: '需要 delete p; 释放内存' };
                return { pass: true, expectedOutput: "42\n" };
            }
        }
    },

    // ============ 4-6 指针数组 ============
    {
        id: "4-6",
        chapter: "第四章：指针与内存",
        title: "4-6 指针数组",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是指针数组？</h3>
                <p>指针数组就是<strong>一个数组，里面每个元素都是指针</strong>，而不是普通的数值。</p>
                <h3>声明语法</h3>
                <pre>数据类型* 数组名[大小];</pre>
                <h3>基础示例</h3>
                <pre>int a = 10, b = 20, c = 30;
int* ptrArr[3];  // 声明一个能存 3 个 int 指针的数组
ptrArr[0] = &a;
ptrArr[1] = &b;
ptrArr[2] = &c;
cout &lt;&lt; *ptrArr[0];  // 输出 10
cout &lt;&lt; *ptrArr[1];  // 输出 20</pre>
                <h3>🎯 图解理解</h3>
                <pre>普通数组:              指针数组:
┌────┬────┬────┐       ┌──────┬──────┬──────┐
│ 10 │ 20 │ 30 │       │ &a   │ &b   │ &c   │
└────┴────┴────┘       └──────┴──────┴──────┘
直接存值                存储的是地址，指向别的变量</pre>
                <h3>实际应用：字符串数组</h3>
                <p>指针数组最常见的用法是存储多个字符串：</p>
                <pre>const char* fruits[3] = {"apple", "banana", "cherry"};
for (int i = 0; i &lt; 3; i++) {
    cout &lt;&lt; fruits[i] &lt;&lt; endl;
}
// 输出:
// apple
// banana
// cherry</pre>
                <h3>指针数组 vs 二维数组</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>存储内容</th><th>灵活性</th></tr>
                    <tr><td>二维数组</td><td>固定大小的表格数据</td><td>较低，大小固定</td></tr>
                    <tr><td>指针数组</td><td>指向不同大小/位置的数据</td><td>较高，更灵活</td></tr>
                </table>
                <h3>💡 应用场景</h3>
                <ul>
                    <li>存储多个字符串（如菜单选项、错误提示信息）</li>
                    <li>指向不同大小的动态分配数组</li>
                    <li>实现更复杂的数据结构（如链表的节点数组）</li>
                </ul>
            `
        },
        quiz: [
            { question: "指针数组中的每个元素存储的是什么？", options: ["普通数值", "地址（指针）", "字符串本身", "函数"], correctIndex: 1, explanation: "指针数组的每个元素都是一个指针，存储的是地址而非直接的值" },
            { question: "int* arr[3]; 这个声明表示什么？", options: ["3 个 int 变量的数组", "能存 3 个 int 指针的数组", "一个指向 int 数组的指针", "3 维数组"], correctIndex: 1, explanation: "这声明了一个数组，包含 3 个元素，每个元素都是 int* 类型（指针）" },
            { question: "指针数组常用于存储什么类型的数据？", options: ["单个整数", "多个字符串", "布尔值", "浮点数"], correctIndex: 1, explanation: "字符串数组是指针数组最常见的应用场景" }
        ],
        code: {
            desc: "创建一个指针数组，存储 3 个整数变量的地址（10,20,30），遍历并输出所有值（用空格隔开）",
            template: `#include <iostream>
using namespace std;
int main() {
    int a = 10, b = 20, c = 30;
    int* arr[3] = {&a, &b, &c};
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "10 20 30",
            hint: "试试: for(int i=0; i<3; i++) { cout << *arr[i] << \" \"; }",
            expectedOutput: "10 20 30",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasFor = /for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*3\s*;\s*\w+\+\+\s*\)/.test(code);
                const hasDeref = /\*\s*arr\s*\[\s*\w+\s*\]/.test(code);
                if (!hasFor) return { pass: false, err: '需要 for(int i=0; i<3; i++) 循环' };
                if (!hasDeref) return { pass: false, err: '需要用 *arr[i] 解引用输出值' };
                return { pass: true, expectedOutput: "10 20 30 \n" };
            }
        }
    },

    // ============ 4-7 空指针与野指针 ============
    {
        id: "4-7",
        chapter: "第四章：指针与内存",
        title: "4-7 空指针与野指针",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>🕳️ 什么是空指针（nullptr）？</h3>
                <p>空指针表示<strong>"这个指针目前不指向任何有效的东西"</strong>，是一种安全的"空"状态。</p>
                <pre>int* p = nullptr;  // C++11 标准写法，推荐使用
// 旧写法（不推荐）: int* p = NULL; 或 int* p = 0;
if (p == nullptr) {
    cout &lt;&lt; "指针为空，不能使用";
}</pre>
                <h3>为什么需要空指针？</h3>
                <p>声明指针但还不知道该指向哪里时，用 nullptr 初始化，避免指向"垃圾地址"。</p>
                <h3>💀 什么是野指针？——最危险的 bug 来源</h3>
                <p>野指针是指<strong>指向无效内存的指针</strong>，使用它会导致不可预测的后果（可能崩溃，可能"看似正常"但埋下隐患）。</p>
                <h3>野指针产生的常见原因</h3>
                <pre>// 原因1: 指针没有初始化
int* p;           // ❌ p 指向随机的未知地址
cout &lt;&lt; *p;        // 危险！可能崩溃
// 原因2: delete 后没有置空
int* p = new int;
delete p;          // 内存已释放
cout &lt;&lt; *p;         // ❌ 危险！p 现在是野指针
// 原因3: 函数返回局部变量的地址
int* dangerousFunc() {
    int x = 10;
    return &x;  // ❌ x 是局部变量，函数结束后就被销毁了
}</pre>
                <h3>✅ 安全实践：养成好习惯</h3>
                <pre>// 好习惯1: 声明指针时立即初始化
int* p = nullptr;
// 好习惯2: delete 后立即置空
int* p = new int;
delete p;
p = nullptr;  // 防止变成野指针
// 好习惯3: 使用前检查是否为空
if (p != nullptr) {
    cout &lt;&lt; *p;
}</pre>
                <h3>🎯 空指针 vs 野指针对比</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>状态</th><th>危险程度</th></tr>
                    <tr><td>空指针（nullptr）</td><td>明确指向"无"</td><td>安全，可以检测</td></tr>
                    <tr><td>野指针</td><td>指向未知/无效地址</td><td>危险，难以察觉</td></tr>
                </table>
                <h3>⚠️ 常见指针错误清单</h3>
                <ol>
                    <li>使用未初始化的指针</li>
                    <li>使用已经 delete 的指针（不置空）</li>
                    <li>返回局部变量的地址</li>
                    <li>数组越界访问</li>
                    <li>重复 delete 同一块内存（double free）</li>
                </ol>
                <h3>💡 记住这句口诀</h3>
                <p><strong>"申请就检查，用前先判空，用完就释放，释放就置空"</strong></p>
            `
        },
        quiz: [
            { question: "声明指针后不知道要指向哪里，应该怎么做？", options: ["不管它", "赋值为 nullptr", "赋值为随机数", "立即 delete"], correctIndex: 1, explanation: "用 nullptr 初始化是安全的做法，明确表示'暂时不指向任何东西'" },
            { question: "下面哪种情况会产生野指针？", options: ["int* p = nullptr;", "int* p = new int; delete p;（之后继续使用 p）", "int* p = &x;（x 是有效变量）", "int* p = nullptr; if(p!=nullptr) ..."], correctIndex: 1, explanation: "delete 后指针指向的内存已释放，但指针本身仍保留旧地址，继续使用就是野指针" },
            { question: "为什么函数不应该返回局部变量的地址？", options: ["语法不允许", "局部变量在函数结束后被销毁，地址变得无效", "会导致编译错误", "没有问题，可以这样做"], correctIndex: 1, explanation: "局部变量存储在栈上，函数结束后自动销毁，返回的地址会变成野指针" }
        ],
        code: {
            desc: "声明一个指针 p 并初始化为 nullptr，检查它是否为空，如果为空输出'指针为空'",
            template: `#include <iostream>
using namespace std;
int main() {
    ___
    if (___) {
        cout << "指针为空" << endl;
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "指针为空",
            hint: "第一空: int* p = nullptr;  第二空: p == nullptr",
            expectedOutput: "指针为空",
            localValidate: (code) => {
                const blanks = (code.match(/___/g) || []).length;
                if (blanks >= 1) return { pass: false, err: '还有空白没有填写哦！（共2处）' };
                const hasNullptr = /int\s*\*\s*\w+\s*=\s*nullptr\s*;/.test(code);
                const hasCheck = /\w+\s*==\s*nullptr/.test(code) || /\w+\s*!=\s*nullptr/.test(code);
                if (!hasNullptr) return { pass: false, err: '需要 int* p = nullptr; 初始化' };
                if (!hasCheck) return { pass: false, err: '需要 p == nullptr 条件判断' };
                return { pass: true, expectedOutput: "指针为空\n" };
            }
        }
    },

    // ============ 4-BOSS 动态数组实现 ============
    {
        id: "4-boss",
        chapter: "第四章：指针与内存",
        title: "4-BOSS 动态数组实现",
        difficulty: "⭐⭐⭐⭐⭐",
        isBoss: true,
        knowledge: {
            content: `
                <h3>🎯 挑战说明</h3>
                <p>第四章终极挑战：综合运用指针知识，实现一个简化版的动态数组操作！</p>
                <h3>本关会用到的知识点</h3>
                <ul>
                    <li>✅ 指针基础</li>
                    <li>✅ 动态内存分配（new/delete）</li>
                    <li>✅ 指针与数组</li>
                    <li>✅ 指针作为函数参数</li>
                </ul>
                <h3>💪 挑战任务</h3>
                <ol>
                    <li>动态分配一个大小为 5 的 int 数组</li>
                    <li>用循环给数组赋值（1,2,3,4,5）</li>
                    <li>编写一个函数，通过指针参数计算数组总和</li>
                    <li>输出计算结果</li>
                    <li>释放内存（避免内存泄漏）</li>
                </ol>
                <h3>🔑 这是对整个第四章的综合考验</h3>
                <p>如果你能顺利完成这一关，说明你已经真正理解了 C++ 指针的核心概念！这是很多人望而生畏的知识点，恭喜你坚持到这里！</p>
            `
        },
        quiz: [
            { question: "动态分配数组后，函数参数应该用什么类型接收？", options: ["普通 int", "int* 指针", "int[] 固定数组", "string"], correctIndex: 1, explanation: "动态数组本质上是指针，函数参数应该用 int* 来接收" },
            { question: "使用完动态分配的数组后，应该做什么？", options: ["不需要处理", "用 delete[] 释放", "用 delete 释放", "转换成静态数组"], correctIndex: 1, explanation: "数组类型的动态内存必须用 delete[] 释放，避免内存泄漏" }
        ],
        code: {
            desc: "动态分配一个大小为 5 的数组，赋值为 1-5，编写函数计算总和并输出，最后释放内存",
            template: `#include <iostream>
using namespace std;
int calculateSum(int* arr, int size) {
    ___
}
int main() {
    int size = 5;
    int* arr = new int[size];

    for (int i = 0; i < size; i++) {
        arr[i] = i + 1;
    }

    cout << calculateSum(arr, size) << endl;

    ___  // 释放内存

    return 0;
}`,
            checkOutput: (output) => output.trim() === "15",
            hint: "求和函数: int sum=0; for(int i=0;i<size;i++){sum+=arr[i];} return sum;  释放: delete[] arr;",
            expectedOutput: "15",
            localValidate: (code) => {
                const blanks = (code.match(/___/g) || []).length;
                if (blanks >= 1) return { pass: false, err: '还有空白没有填写哦！（共2处）' };
                const hasSum = /sum\s*\+=\s*arr\s*\[\s*\w+\s*\]/.test(code) || /sum\s*=\s*sum\s*\+\s*arr\s*\[\s*\w+\s*\]/.test(code);
                const hasReturn = /return\s+sum\s*;/.test(code);
                const hasDeleteArr = /delete\s*\[\s*\]\s*arr\s*;/.test(code);
                if (!hasSum) return { pass: false, err: '需要 sum += arr[i]; 累加' };
                if (!hasReturn) return { pass: false, err: '需要 return sum; 返回总和' };
                if (!hasDeleteArr) return { pass: false, err: '需要 delete[] arr; 释放数组内存' };
                return { pass: true, expectedOutput: "15\n" };
            }
        }
    },

    // ============ 5-1 类与对象基础 ============
    {
        id: "5-1",
        chapter: "第五章：面向对象",
        title: "5-1 类与对象基础",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>🏗️ 用"图纸和房子"理解类和对象</h3>
                <p><strong>类</strong>就像是房子的设计图纸，<strong>对象</strong>就是根据图纸建造出来的实际房子。</p>
                <p>一张图纸可以造出很多栋房子，一个类可以创建很多个对象！</p>
                <h3>为什么需要类？</h3>
                <p>之前的编程是"面向过程"：数据和操作是分离的。</p>
                <pre>// 面向过程的写法
string name = "张三";
int age = 18;
double score = 90.5;
// 数据分散，容易混乱，特别是有很多学生时</pre>
                <p>类可以把<strong>相关的数据和操作打包在一起</strong>：</p>
                <pre>class Student {
public:
    string name;
    int age;
    double score;
};</pre>
                <h3>类的基本语法</h3>
                <pre>class 类名 {
public:
    // 属性（数据）
    数据类型 属性名;
    // 方法（函数）
    返回类型 方法名() {
        // 函数体
    }
};</pre>
                <h3>完整示例</h3>
                <pre>class Student {
public:
    string name;
    int age;
    void introduce() {
        cout &lt;&lt; "我叫" &lt;&lt; name &lt;&lt; "，今年" &lt;&lt; age &lt;&lt; "岁";
    }
};

int main() {
    Student s1;           // 创建一个对象（实例化）
    s1.name = "张三";      // 用 . 访问属性
    s1.age = 18;
    s1.introduce();        // 调用方法
    return 0;
}</pre>
                <h3>🎯 关键术语对照</h3>
                <table class="kbd-table">
                    <tr><th>术语</th><th>含义</th><th>举例</th></tr>
                    <tr><td>类（class）</td><td>设计图纸/模板</td><td>Student</td></tr>
                    <tr><td>对象（object）</td><td>根据图纸创建的实例</td><td>s1, s2</td></tr>
                    <tr><td>属性（attribute）</td><td>对象的数据</td><td>name, age</td></tr>
                    <tr><td>方法（method）</td><td>对象的行为/功能</td><td>introduce()</td></tr>
                </table>
                <h3>💡 面向对象的核心思想</h3>
                <p>把现实世界的事物抽象成"类"，每个类描述一类事物<strong>共同的属性和行为</strong>。</p>
            `
        },
        quiz: [
            { question: "类和对象的关系类似于？", options: ["函数和变量", "图纸和实际建筑物", "数字和字符串", "循环和条件"], correctIndex: 1, explanation: "类是设计模板，对象是根据模板创建的具体实例" },
            { question: "如何访问对象的属性？", options: ["用 []", "用 ()", "用 .（点号）", "用 ->"], correctIndex: 2, explanation: "对象.属性名 是访问对象属性/方法的标准语法" },
            { question: "一个类可以创建多少个对象？", options: ["只能 1 个", "最多 2 个", "可以创建任意多个", "取决于类的大小"], correctIndex: 2, explanation: "一个类可以实例化出任意多个独立的对象，就像一张图纸可以建很多房子" }
        ],
        code: {
            desc: "定义一个 Dog 类，包含 name 属性和 bark 方法（输出'汪汪！'），创建一个对象并调用方法",
            template: `#include <iostream>
using namespace std;

class Dog {
public:
    string name;
    ___
};

int main() {
    Dog myDog;
    myDog.name = "旺财";
    myDog.bark();
    return 0;
}`,
            checkOutput: (output) => output.trim() === "汪汪！",
            hint: "试试: void bark() { cout << \"汪汪！\"; }",
            expectedOutput: "汪汪！",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasBark = /void\s+bark\s*\(\s*\)/.test(code);
                const hasCout = /cout\s*<<\s*"汪汪！"/.test(code);
                if (!hasBark) return { pass: false, err: '需要 void bark() 方法定义' };
                if (!hasCout) return { pass: false, err: '需要 cout << "汪汪！"; 输出' };
                return { pass: true, expectedOutput: "汪汪！\n" };
            }
        }
    },

    // ============ 5-2 构造函数与析构函数 ============
    {
        id: "5-2",
        chapter: "第五章：面向对象",
        title: "5-2 构造函数与析构函数",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是构造函数？</h3>
                <p>构造函数是<strong>创建对象时自动调用</strong>的特殊函数，用于初始化对象的属性。</p>
                <h3>构造函数的特点</h3>
                <ul>
                    <li>函数名必须<strong>与类名完全相同</strong></li>
                    <li>没有返回类型（连 void 都不写）</li>
                    <li>对象创建时自动调用，不需要手动调用</li>
                </ul>
                <h3>基本语法</h3>
                <pre>class Student {
public:
    string name;
    int age;
    // 构造函数
    Student(string n, int a) {
        name = n;
        age = a;
        cout &lt;&lt; "创建了一个学生对象" &lt;&lt; endl;
    }
};
int main() {
    Student s1("张三", 18);  // 创建时直接传参，自动调用构造函数
    cout &lt;&lt; s1.name &lt;&lt; " " &lt;&lt; s1.age;
    return 0;
}</pre>
                <h3>之前的"笨方法" vs 构造函数</h3>
                <pre>// 之前的写法（繁琐）
Student s1;
s1.name = "张三";
s1.age = 18;
// 使用构造函数（简洁）
Student s1("张三", 18);</pre>
                <h3>什么是析构函数？</h3>
                <p>析构函数是<strong>对象被销毁时自动调用</strong>的函数，用于清理资源（如释放动态内存）。</p>
                <h3>析构函数语法</h3>
                <pre>class Student {
public:
    string name;
    Student(string n) {
        name = n;
        cout &lt;&lt; name &lt;&lt; "被创建" &lt;&lt; endl;
    }
    ~Student() {  // 析构函数：类名前加 ~
        cout &lt;&lt; name &lt;&lt; "被销毁" &lt;&lt; endl;
    }
};
int main() {
    Student s1("张三");
    cout &lt;&lt; "程序运行中..." &lt;&lt; endl;
    return 0;
}  // 这里 s1 的生命周期结束，自动调用析构函数
// 输出:
// 张三被创建
// 程序运行中...
// 张三被销毁</pre>
                <h3>🎯 构造/析构函数对比</h3>
                <table class="kbd-table">
                    <tr><th>对比项</th><th>构造函数</th><th>析构函数</th></tr>
                    <tr><td>调用时机</td><td>对象创建时</td><td>对象销毁时</td></tr>
                    <tr><td>函数名</td><td>类名</td><td>~类名</td></tr>
                    <tr><td>参数</td><td>可以有参数</td><td>不能有参数</td></tr>
                    <tr><td>数量</td><td>可以有多个（重载）</td><td>只能有一个</td></tr>
                </table>
                <h3>💡 实际应用场景</h3>
                <p>析构函数常用于释放构造函数中分配的资源，特别是配合前面学的动态内存：</p>
                <pre>class DynamicArray {
public:
    int* data;
    DynamicArray(int size) {
        data = new int[size];  // 构造时分配内存
    }
    ~DynamicArray() {
        delete[] data;  // 析构时释放内存，避免泄漏
    }
};</pre>
            `
        },
        quiz: [
            { question: "构造函数的函数名应该是什么？", options: ["随意命名", "必须与类名相同", "必须是 init", "必须是 constructor"], correctIndex: 1, explanation: "构造函数名必须与类名完全一致，这是 C++ 的固定语法规则" },
            { question: "构造函数什么时候被调用？", options: ["手动调用时", "创建对象时自动调用", "程序结束时", "永远不会自动调用"], correctIndex: 1, explanation: "构造函数在对象被创建的那一刻自动执行，无需手动调用" },
            { question: "析构函数的语法特点是什么？", options: ["函数名前加 &", "函数名前加 ~", "必须有返回值", "必须有参数"], correctIndex: 1, explanation: "析构函数是类名前加 ~ 符号，比如 ~Student()" }
        ],
        code: {
            desc: "为 Person 类编写构造函数，接收 name 参数并赋值给属性，创建对象时输出'创建了张三'",
            template: `#include <iostream>
using namespace std;

class Person {
public:
    string name;
    ___
};

int main() {
    Person p("张三");
    return 0;
}`,
            checkOutput: (output) => output.trim() === "创建了张三",
            hint: "试试: Person(string n) { name = n; cout << \"创建了\" << name; }",
            expectedOutput: "创建了张三",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasCtor = /Person\s*\(\s*string\s+\w+\s*\)/.test(code);
                const hasAssign = /name\s*=\s*\w+/.test(code);
                const hasCout = /cout\s*<<\s*"创建了"/.test(code);
                if (!hasCtor) return { pass: false, err: '需要 Person(string n) 构造函数' };
                if (!hasAssign) return { pass: false, err: '需要 name = n; 赋值' };
                if (!hasCout) return { pass: false, err: '需要 cout << "创建了" << name; 输出' };
                return { pass: true, expectedOutput: "创建了张三\n" };
            }
        }
    },

    // ============ 5-3 封装 ============
    {
        id: "5-3",
        chapter: "第五章：面向对象",
        title: "5-3 封装",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是封装？</h3>
                <p>封装是指<strong>隐藏内部实现细节，只暴露必要的接口</strong>给外部使用，就像手机——你不需要知道内部电路如何工作，只需要通过按钮和屏幕操作。</p>
                <h3>public vs private</h3>
                <table class="kbd-table">
                    <tr><th>访问修饰符</th><th>含义</th><th>外部能否访问</th></tr>
                    <tr><td>public</td><td>公开的</td><td>✅ 可以</td></tr>
                    <tr><td>private</td><td>私有的</td><td>❌ 不可以</td></tr>
                </table>
                <h3>为什么需要 private？——防止随意修改</h3>
                <pre>class BankAccount {
public:
    double balance;  // 公开的，任何人都能直接修改！
};
int main() {
    BankAccount account;
    account.balance = 1000;
    account.balance = -999999;  // ❌ 危险！可以随意改成负数
}</pre>
                <h3>用 private 保护数据</h3>
                <pre>class BankAccount {
private:
    double balance;  // 私有，外部不能直接访问
public:
    BankAccount(double initial) {
        balance = initial;
    }
    // 提供公开方法来"安全地"操作私有数据
    void deposit(double amount) {
        if (amount &gt; 0) {  // 加入验证逻辑
            balance += amount;
        }
    }
    double getBalance() {
        return balance;  // 只读，不能直接修改
    }
};
int main() {
    BankAccount account(1000);
    account.deposit(500);           // ✅ 通过方法安全操作
    cout &lt;&lt; account.getBalance();   // 输出 1500
    account.balance = -999;  // ❌ 编译错误！balance 是 private
}</pre>
                <h3>🎯 Getter 和 Setter 模式</h3>
                <p>常见做法：属性设为 private，提供 public 的 get/set 方法访问：</p>
                <pre>class Student {
private:
    int age;
public:
    // Setter: 设置值，可以加验证逻辑
    void setAge(int a) {
        if (a &gt; 0 && a &lt; 150) {  // 验证合理性
            age = a;
        }
    }
    // Getter: 获取值
    int getAge() {
        return age;
    }
};</pre>
                <h3>💡 封装的好处</h3>
                <ul>
                    <li><strong>数据安全</strong>：防止外部随意修改，可以加入验证逻辑</li>
                    <li><strong>降低耦合</strong>：内部实现可以修改，只要接口不变，外部代码不受影响</li>
                    <li><strong>代码更清晰</strong>：明确区分"内部细节"和"外部接口"</li>
                </ul>
                <h3>类的默认访问权限</h3>
                <p>如果不写 public/private，class 默认是<strong>private</strong>：</p>
                <pre>class Test {
    int x;  // 默认是 private！
public:
    void setX(int val) { x = val; }
};</pre>
            `
        },
        quiz: [
            { question: "private 修饰的属性，可以在类外部直接访问吗？", options: ["可以", "不可以", "取决于类型", "只能读不能写"], correctIndex: 1, explanation: "private 成员只能在类内部访问，外部代码无法直接访问" },
            { question: "为什么要把重要数据设为 private？", options: ["让代码运行更快", "防止外部随意修改，可以加入验证逻辑", "减少内存占用", "没有实际意义，只是规范"], correctIndex: 1, explanation: "封装可以保护数据安全，并允许在 setter 方法中加入合理性验证" },
            { question: "class 默认的访问权限是什么？", options: ["public", "private", "protected", "没有默认值，必须显式声明"], correctIndex: 1, explanation: "如果不写修饰符，class 的成员默认是 private" }
        ],
        code: {
            desc: "定义一个 Circle 类，radius 为 private 属性，提供 setRadius（验证>0才设置）和 getRadius 方法",
            template: `#include <iostream>
using namespace std;

class Circle {
private:
    double radius;
public:
    ___
    ___
};

int main() {
    Circle c;
    c.setRadius(5);
    cout << c.getRadius() << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "5",
            hint: "setter: void setRadius(double r) { if(r>0) radius=r; }  getter: double getRadius() { return radius; }",
            expectedOutput: "5",
            localValidate: (code) => {
                const blanks = (code.match(/___/g) || []).length;
                if (blanks >= 1) return { pass: false, err: '还有空白没有填写哦！（共2处）' };
                const hasSetter = /void\s+setRadius\s*\(\s*double\s+\w+\s*\)/.test(code);
                const hasGetter = /double\s+getRadius\s*\(\s*\)/.test(code);
                const hasReturn = /return\s+radius\s*;/.test(code);
                if (!hasSetter) return { pass: false, err: '需要 void setRadius(double r) 方法' };
                if (!hasGetter) return { pass: false, err: '需要 double getRadius() 方法' };
                if (!hasReturn) return { pass: false, err: '需要 return radius; 返回值' };
                return { pass: true, expectedOutput: "5\n" };
            }
        }
    },

    // ============ 5-4 this 指针 ============
    {
        id: "5-4",
        chapter: "第五章：面向对象",
        title: "5-4 this 指针",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是 this 指针？</h3>
                <p><code>this</code> 是一个特殊的指针，<strong>指向当前调用方法的对象自己</strong>。</p>
                <h3>为什么需要 this？——解决命名冲突</h3>
                <pre>class Student {
public:
    string name;
    void setName(string name) {  // 参数名和属性名相同！
        name = name;  // ❌ 这样写会有歧义，实际上是参数赋值给自己
    }
};</pre>
                <p>上面代码的问题：<code>name = name</code>，编译器会认为都是指参数 name，属性 name 根本没被赋值！</p>
                <h3>用 this 解决歧义</h3>
                <pre>class Student {
public:
    string name;
    void setName(string name) {
        this-&gt;name = name;  // this->name 明确指的是"对象的属性"
    }                        // 右边的 name 是参数
};
int main() {
    Student s;
    s.setName("张三");
    cout &lt;&lt; s.name;  // 输出: 张三
}</pre>
                <h3>🎯 图解 this 的含义</h3>
                <pre>调用 s.setName("张三") 时：
this 就相当于 &s (指向 s 这个对象的指针)
this->name  等价于  s.name (对象的属性)
name(参数)  就是    传入的"张三"</pre>
                <h3>this 的常见用法</h3>
                <table class="kbd-table">
                    <tr><th>用法</th><th>说明</th></tr>
                    <tr><td><code>this-&gt;属性名</code></td><td>解决参数与属性重名问题</td></tr>
                    <tr><td><code>return *this;</code></td><td>返回对象自身（用于链式调用）</td></tr>
                </table>
                <h3>进阶：链式调用（Method Chaining）</h3>
                <pre>class Builder {
public:
    string result = "";
    Builder& add(string text) {
        result += text;
        return *this;  // 返回自身，可以继续调用其他方法
    }
};
int main() {
    Builder b;
    b.add("Hello ").add("World").add("!");  // 链式调用！
    cout &lt;&lt; b.result;  // 输出: Hello World!
}</pre>
                <h3>💡 什么时候必须用 this？</h3>
                <ul>
                    <li>参数名与属性名相同时，必须用 this-&gt; 区分</li>
                    <li>需要返回对象自身以支持链式调用时</li>
                    <li>如果没有命名冲突，其实可以省略 this，直接写属性名</li>
                </ul>
                <h3>如果不需要 this 呢？</h3>
                <pre>class Student {
public:
    string name;
    void setName(string newName) {  // 换个参数名，避免冲突
        name = newName;  // 这样就不需要 this 了
    }
};</pre>
            `
        },
        quiz: [
            { question: "this 指针指向什么？", options: ["类本身", "当前调用方法的对象", "父类对象", "一个随机地址"], correctIndex: 1, explanation: "this 指向调用该方法的具体对象实例" },
            { question: "什么情况下必须使用 this 来区分？", options: ["任何时候都必须使用", "参数名和属性名相同时", "只在构造函数中使用", "从不需要使用 this"], correctIndex: 1, explanation: "当函数参数名与类的属性名相同时，需要用 this-&gt; 明确指代属性" },
            { question: "return *this; 的作用是什么？", options: ["返回一个新对象", "返回对象自身，支持链式调用", "删除当前对象", "报错"], correctIndex: 1, explanation: "*this 解引用得到对象本身，返回后可以继续调用其他方法" }
        ],
        code: {
            desc: "为 Rectangle 类编写 setWidth 方法，参数名与属性名相同（width），用 this 正确赋值",
            template: `#include <iostream>
using namespace std;
class Rectangle {
public:
    int width;
    void setWidth(int width) {
        ___
    }
};
int main() {
    Rectangle r;
    r.setWidth(10);
    cout << r.width << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "10",
            hint: "试试: this->width = width;",
            expectedOutput: "10",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasThis = /this\s*->\s*width\s*=\s*width/.test(code);
                if (!hasThis) return { pass: false, err: '需要 this->width = width; 赋值' };
                return { pass: true, expectedOutput: "10\n" };
            }
        }
    },

    // ============ 5-5 继承 ============
    {
        id: "5-5",
        chapter: "第五章：面向对象",
        title: "5-5 继承",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是继承？</h3>
                <p>继承允许一个类<strong>获得另一个类的属性和方法</strong>，避免重复代码。就像孩子继承父母的特征一样。</p>
                <h3>基本语法</h3>
                <pre>class 父类 {
    // ...
};
class 子类 : public 父类 {
    // 子类自动拥有父类的所有 public 成员
};</pre>
                <h3>实际示例</h3>
                <pre>class Animal {  // 父类（基类）
public:
    string name;
    void eat() {
        cout &lt;&lt; name &lt;&lt; "正在吃东西" &lt;&lt; endl;
    }
};
class Dog : public Animal {  // 子类（派生类）继承 Animal
public:
    void bark() {
        cout &lt;&lt; name &lt;&lt; "汪汪叫" &lt;&lt; endl;
    }
};
int main() {
    Dog myDog;
    myDog.name = "旺财";  // 继承来的属性
    myDog.eat();           // 继承来的方法
    myDog.bark();          // 自己的方法
    return 0;
}
// 输出:
// 旺财正在吃东西
// 旺财汪汪叫</pre>
                <h3>🎯 图解继承关系</h3>
                <pre>      Animal(父类)
       ├── name
       └── eat()
           │
           │ 继承
           ▼
       Dog(子类)
       ├── name(继承)
       ├── eat()(继承)
       └── bark()(自己新增)</pre>
                <h3>术语对照</h3>
                <table class="kbd-table">
                    <tr><th>术语1</th><th>术语2</th><th>含义</th></tr>
                    <tr><td>父类</td><td>基类</td><td>被继承的类</td></tr>
                    <tr><td>子类</td><td>派生类</td><td>继承别人的类</td></tr>
                </table>
                <h3>子类可以扩展和重写</h3>
                <pre>class Animal {
public:
    void makeSound() {
        cout &lt;&lt; "动物发出声音";
    }
};
class Cat : public Animal {
public:
    void makeSound() {  // 重写父类方法
        cout &lt;&lt; "喵喵喵";
    }
};
int main() {
    Cat cat;
    cat.makeSound();  // 输出: 喵喵喵（调用的是子类重写后的版本）
}</pre>
                <h3>继承中的构造函数</h3>
                <pre>class Animal {
public:
    string name;
    Animal(string n) {
        name = n;
        cout &lt;&lt; "Animal 构造函数被调用" &lt;&lt; endl;
    }
};
class Dog : public Animal {
public:
    Dog(string n) : Animal(n) {  // 调用父类构造函数
        cout &lt;&lt; "Dog 构造函数被调用" &lt;&lt; endl;
    }
};
int main() {
    Dog myDog("旺财");
    // 输出:
    // Animal 构造函数被调用
    // Dog 构造函数被调用
}</pre>
                <h3>💡 继承的好处</h3>
                <ul>
                    <li><strong>代码复用</strong>：公共功能写一次，子类直接使用</li>
                    <li><strong>易于扩展</strong>：子类可以添加自己特有的功能</li>
                    <li><strong>体现"is-a"关系</strong>：Dog is an Animal（狗是一种动物）</li>
                </ul>
            `
        },
        quiz: [
            { question: "继承的主要好处是什么？", options: ["让程序运行更快", "代码复用，避免重复", "减少内存占用", "让语法更复杂"], correctIndex: 1, explanation: "继承让子类自动获得父类的功能，避免重复编写相同代码" },
            { question: "class Dog : public Animal 表示什么关系？", options: ["Dog 包含 Animal", "Dog 继承 Animal", "Animal 继承 Dog", "两者无关"], correctIndex: 1, explanation: "这个语法表示 Dog 类继承自 Animal 类，冒号后是父类名" },
            { question: "子类重写父类的方法后，调用时会执行哪个版本？", options: ["总是父类版本", "总是子类版本", "取决于调用方式", "会报错"], correctIndex: 1, explanation: "子类重写方法后，通过子类对象调用会执行子类的新版本" }
        ],
        code: {
            desc: "定义 Animal 父类含 eat 方法，Cat 子类继承并新增 meow 方法，创建 Cat 对象调用两个方法",
            template: `#include <iostream>
using namespace std;
class Animal {
public:
    void eat() {
        cout << "吃东西 ";
    }
};
class Cat ___ {
public:
    void meow() {
        cout << "喵喵叫";
    }
};
int main() {
    Cat cat;
    cat.eat();
    cat.meow();
    return 0;
}`,
            checkOutput: (output) => output.trim() === "吃东西 喵喵叫",
            hint: "试试: : public Animal",
            expectedOutput: "吃东西 喵喵叫",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasInherit = /:\s*public\s+Animal/.test(code);
                if (!hasInherit) return { pass: false, err: '需要 : public Animal 继承语法' };
                return { pass: true, expectedOutput: "吃东西 喵喵叫\n" };
            }
        }
    },

    // ============ 5-6 多态与虚函数 ============
    {
        id: "5-6",
        chapter: "第五章：面向对象",
        title: "5-6 多态与虚函数",
        difficulty: "⭐⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是多态？</h3>
                <p>多态意味着<strong>同一个操作，作用在不同对象上会有不同的表现</strong>。比如"发出声音"这个动作，猫是喵喵叫，狗是汪汪叫。</p>
                <h3>先看一个问题：普通继承的局限</h3>
                <pre>class Animal {
public:
    void makeSound() {
        cout &lt;&lt; "动物的声音";
    }
};
class Cat : public Animal {
public:
    void makeSound() {
        cout &lt;&lt; "喵喵喵";
    }
};
int main() {
    Animal* ptr = new Cat();  // 用父类指针指向子类对象
    ptr-&gt;makeSound();          // 输出什么？
}
// 结果: "动物的声音" (调用的是父类版本，不是我们期望的Cat版本！)</pre>
                <h3>✅ 用virtual关键字实现真正的多态</h3>
                <pre>class Animal {
public:
    virtual void makeSound() {  // 加上virtual！
        cout &lt;&lt; "动物的声音";
    }
};
class Cat : public Animal {
public:
    void makeSound() override {  // override是可选的，但建议写
        cout &lt;&lt; "喵喵喵";
    }
};
int main() {
    Animal* ptr = new Cat();
    ptr-&gt;makeSound();  // 现在输出: 喵喵喵 (真正调用了子类的版本！)
}</pre>
                <h3>🎯 多态的强大之处：统一处理不同类型</h3>
                <pre>class Animal {
public:
    virtual void makeSound() {
        cout &lt;&lt; "某种声音" &lt;&lt; endl;
    }
};
class Cat : public Animal {
public:
    void makeSound() override {
        cout &lt;&lt; "喵喵" &lt;&lt; endl;
    }
};
class Dog : public Animal {
public:
    void makeSound() override {
        cout &lt;&lt; "汪汪" &lt;&lt; endl;
    }
};
int main() {
    Animal* animals[3];
    animals[0] = new Cat();
    animals[1] = new Dog();
    animals[2] = new Animal();

    for (int i = 0; i &lt; 3; i++) {
        animals[i]-&gt;makeSound();  // 每个都自动调用正确的版本！
    }
}
// 输出:
// 喵喵
// 汪汪
// 某种声音</pre>
                <h3>虚函数 vs 普通函数对比</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>用父类指针调用子类对象</th></tr>
                    <tr><td>普通函数</td><td>调用父类版本(静态绑定)</td></tr>
                    <tr><td>虚函数(virtual)</td><td>调用子类版本(动态绑定)</td></tr>
                </table>
                <h3>💡 为什么多态很重要？</h3>
                <p>可以写出<strong>更通用的代码</strong>，不需要为每种类型写不同的处理逻辑：</p>
                <pre>// 不用多态：需要逐个判断类型(繁琐)
if (type == "Cat") { ... }
else if (type == "Dog") { ... }
// 使用多态：统一调用，自动执行正确版本(简洁)
animal-&gt;makeSound();</pre>
                <h3>虚析构函数(重要！)</h3>
                <p>如果类可能被继承，析构函数也应该声明为virtual，否则可能导致内存泄漏：</p>
                <pre>class Animal {
public:
    virtual ~Animal() {  // 虚析构函数
        cout &lt;&lt; "Animal被销毁";
    }
};</pre>
            `
        },
        quiz: [
            { question: "什么是多态？", options: ["多个类可以同时存在", "同一操作在不同对象上有不同表现", "一个类可以有多个对象", "程序运行速度更快"], correctIndex: 1, explanation: "多态指相同的方法调用，根据实际对象类型执行不同的具体实现" },
            { question: "如何让父类指针调用子类重写的方法？", options: ["不需要特殊处理", "在父类方法前加virtual关键字", "使用static关键字", "不可能实现"], correctIndex: 1, explanation: "virtual关键字启用动态绑定，让程序运行时才决定调用哪个版本" },
            { question: "为什么可能被继承的类，析构函数也要声明为virtual？", options: ["没有特殊原因，只是习惯", "避免通过父类指针删除子类对象时内存泄漏", "让代码运行更快", "这是语法强制要求"], correctIndex: 1, explanation: "虚析构函数确保删除时能正确调用子类的析构函数，避免资源泄漏" }
        ],
        code: {
            desc: "定义Shape父类含虚函数draw，Circle子类重写draw输出'画圆形'，用父类指针调用",
            template: `#include <iostream>
using namespace std;
class Shape {
public:
    ___
};
class Circle : public Shape {
public:
    void draw() override {
        cout << "画圆形";
    }
};
int main() {
    Shape* s = new Circle();
    s->draw();
    return 0;
}`,
            checkOutput: (output) => output.trim() === "画圆形",
            hint: "试试: virtual void draw() { cout << \"画形状\"; }",
            expectedOutput: "画圆形",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasVirtual = /virtual\s+void\s+draw\s*\(\s*\)/.test(code);
                if (!hasVirtual) return { pass: false, err: '需要虚函数: virtual void draw() { ... }' };
                return { pass: true, expectedOutput: "画圆形\n" };
            }
        }
    },

    // ============ 5-7 抽象类与接口 ============
    {
        id: "5-7",
        chapter: "第五章：面向对象",
        title: "5-7 抽象类与接口",
        difficulty: "⭐⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是纯虚函数？</h3>
                <p>纯虚函数是<strong>没有具体实现，强制要求子类必须重写</strong>的函数。</p>
                <h3>语法：在虚函数后加 = 0</h3>
                <pre>class Shape {
public:
    virtual void draw() = 0;  // 纯虚函数，没有函数体
};</pre>
                <h3>什么是抽象类？</h3>
                <p>包含至少一个纯虚函数的类，叫做<strong>抽象类</strong>。抽象类<strong>不能被实例化</strong>(不能直接创建对象)。</p>
                <pre>class Shape {
public:
    virtual void draw() = 0;  // 纯虚函数
};
int main() {
    Shape s;  // ❌ 编译错误！不能实例化抽象类
}</pre>
                <h3>抽象类的作用：强制规范子类行为</h3>
                <pre>class Shape {
public:
    virtual double getArea() = 0;  // 强制子类必须实现"计算面积"
    virtual void draw() = 0;        // 强制子类必须实现"绘制"
};
class Circle : public Shape {
private:
    double radius;
public:
    Circle(double r) : radius(r) {}

    double getArea() override {  // 必须实现，否则编译错误
        return 3.14159 * radius * radius;
    }

    void draw() override {
        cout &lt;&lt; "画一个半径为" &lt;&lt; radius &lt;&lt; "的圆";
    }
};
class Square : public Shape {
private:
    double side;
public:
    Square(double s) : side(s) {}

    double getArea() override {
        return side * side;
    }

    void draw() override {
        cout &lt;&lt; "画一个边长为" &lt;&lt; side &lt;&lt; "的正方形";
    }
};</pre>
                <h3>🎯 抽象类的实际价值：统一接口</h3>
                <pre>int main() {
    Shape* shapes[2];
    shapes[0] = new Circle(5);
    shapes[1] = new Square(4);

    for (int i = 0; i &lt; 2; i++) {
        shapes[i]-&gt;draw();
        cout &lt;&lt; " 面积: " &lt;&lt; shapes[i]-&gt;getArea() &lt;&lt; endl;
    }
}
// 输出:
// 画一个半径为5的圆 面积: 78.5
// 画一个边长为4的正方形 面积: 16</pre>
                <h3>抽象类 vs 普通类</h3>
                <table class="kbd-table">
                    <tr><th>对比项</th><th>普通类</th><th>抽象类</th></tr>
                    <tr><td>能否实例化</td><td>✅ 能</td><td>❌ 不能</td></tr>
                    <tr><td>包含纯虚函数</td><td>否</td><td>是(至少一个)</td></tr>
                    <tr><td>用途</td><td>直接使用</td><td>作为基类，定义规范</td></tr>
                </table>
                <h3>💡 为什么需要抽象类？</h3>
                <ul>
                    <li>定义<strong>统一的接口规范</strong>，强制子类必须实现特定功能</li>
                    <li>可以用父类指针/引用<strong>统一处理不同的子类对象</strong></li>
                    <li>体现"是什么"而非"如何做"的设计理念</li>
                </ul>
            `
        },
        quiz: [
            { question: "纯虚函数的语法特征是什么？", options: ["函数名前加virtual", "函数声明后加=0", "函数体为空{}", "不能有参数"], correctIndex: 1, explanation: "纯虚函数语法：virtual 返回类型 函数名() = 0;" },
            { question: "包含纯虚函数的类能否直接创建对象？", options: ["能", "不能", "取决于编译器", "只能创建一次"], correctIndex: 1, explanation: "抽象类(包含纯虚函数)不能被实例化，只能作为基类被继承" },
            { question: "抽象类的主要作用是什么？", options: ["让程序运行更快", "定义接口规范，强制子类实现特定功能", "节省内存", "简化代码书写"], correctIndex: 1, explanation: "抽象类通过纯虚函数定义规范，确保所有子类都实现必要的功能" }
        ],
        code: {
            desc: "定义抽象类Animal含纯虚函数makeSound，Dog子类实现该函数输出'汪汪'",
            template: `#include <iostream>
using namespace std;
class Animal {
public:
    ___
};
class Dog : public Animal {
public:
    void makeSound() override {
        cout << "汪汪";
    }
};
int main() {
    Animal* a = new Dog();
    a->makeSound();
    return 0;
}`,
            checkOutput: (output) => output.trim() === "汪汪",
            hint: "试试: virtual void makeSound() = 0;",
            expectedOutput: "汪汪",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasPureVirtual = /virtual\s+void\s+makeSound\s*\(\s*\)\s*=\s*0/.test(code);
                if (!hasPureVirtual) return { pass: false, err: '需要纯虚函数: virtual void makeSound() = 0;' };
                return { pass: true, expectedOutput: "汪汪\n" };
            }
        }
    },

    // ============ 5-8 运算符重载 ============
    {
        id: "5-8",
        chapter: "第五章：面向对象",
        title: "5-8 运算符重载",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是运算符重载？</h3>
                <p>让自定义的类<strong>支持使用+、-、==等运算符</strong>，就像操作基本数据类型一样直观。</p>
                <h3>为什么需要运算符重载？</h3>
                <pre>class Point {
public:
    int x, y;
};
int main() {
    Point p1 = {1, 2};
    Point p2 = {3, 4};
    Point p3 = p1 + p2;  // ❌ 错误！Point不支持+运算
}</pre>
                <h3>重载+运算符</h3>
                <pre>class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}

    // 重载+运算符
    Point operator+(const Point& other) {
        Point result(x + other.x, y + other.y);
        return result;
    }
};
int main() {
    Point p1(1, 2);
    Point p2(3, 4);
    Point p3 = p1 + p2;  // ✅ 现在可以了！
    cout &lt;&lt; p3.x &lt;&lt; " " &lt;&lt; p3.y;  // 输出: 4 6
}</pre>
                <h3>🎯 语法解析</h3>
                <pre>Point operator+(const Point& other) {
    //   ↑ 重载的是+运算符
    //           ↑ other是右边的操作数
    //   函数内: this是左边的对象(p1)
}</pre>
                <h3>常见可重载的运算符</h3>
                <table class="kbd-table">
                    <tr><th>运算符</th><th>用途</th></tr>
                    <tr><td>+ - * /</td><td>算术运算</td></tr>
                    <tr><td>== !=</td><td>比较是否相等</td></tr>
                    <tr><td>&lt;&lt;</td><td>配合cout输出(常用！)</td></tr>
                </table>
                <h3>重载==运算符</h3>
                <pre>class Point {
public:
    int x, y;

    bool operator==(const Point& other) {
        return (x == other.x && y == other.y);
    }
};
int main() {
    Point p1(1, 2);
    Point p2(1, 2);
    if (p1 == p2) {  // 现在可以直接比较了！
        cout &lt;&lt; "两点相同";
    }
}</pre>
                <h3>重载&lt;&lt;运算符(特殊写法)</h3>
                <p>这个稍微特殊，通常写成非成员函数：</p>
                <pre>class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}
};
// 注意：这里不是类的成员函数
ostream& operator&lt;&lt;(ostream& os, const Point& p) {
    os &lt;&lt; "(" &lt;&lt; p.x &lt;&lt; ", " &lt;&lt; p.y &lt;&lt; ")";
    return os;
}
int main() {
    Point p(3, 4);
    cout &lt;&lt; p;  // 输出: (3, 4)  直接cout输出自定义对象！
}</pre>
                <h3>💡 运算符重载的意义</h3>
                <ul>
                    <li>让自定义类型的操作更符合直觉，代码更易读</li>
                    <li>比调用普通方法(如p1.add(p2))更简洁自然</li>
                    <li>常用于数学相关的类(向量、矩阵、复数等)</li>
                </ul>
                <h3>⚠️ 注意事项</h3>
                <p>运算符重载应该保持运算符<strong>原本的语义</strong>，比如+应该表示"相加"的概念，不要用来做无关的操作，否则代码会难以理解。</p>
            `
        },
        quiz: [
            { question: "运算符重载的主要目的是什么？", options: ["让程序运行更快", "让自定义类型支持像+、==这样的运算符操作", "减少代码量", "只是语法糖，没有实际作用"], correctIndex: 1, explanation: "运算符重载让自定义类的对象可以像基本类型一样使用运算符，更直观自然" },
            { question: "重载+运算符的函数名应该是什么？", options: ["add", "plus", "operator+", "sum"], correctIndex: 2, explanation: "C++规定运算符重载函数名固定为operator加上对应符号" },
            { question: "重载运算符时应该注意什么？", options: ["可以随意定义运算符的行为", "应该保持运算符原本的语义直觉", "只能重载算术运算符", "重载后不能使用其原本功能"], correctIndex: 1, explanation: "为了代码可读性，重载后的运算符行为应该符合大家对该符号的直觉理解" }
        ],
        code: {
            desc: "为Point类重载+运算符，实现两个Point对象的x和y分别相加",
            template: `#include <iostream>
using namespace std;
class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}

    ___
};
int main() {
    Point p1(1, 2);
    Point p2(3, 4);
    Point p3 = p1 + p2;
    cout << p3.x << " " << p3.y << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "4 6",
            hint: "试试: Point operator+(const Point& other) { return Point(x+other.x, y+other.y); }",
            expectedOutput: "4 6",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasOperator = /operator\s*\+/.test(code);
                if (!hasOperator) return { pass: false, err: '需要重载+运算符: Point operator+(const Point& other)' };
                return { pass: true, expectedOutput: "4 6\n" };
            }
        }
    },

    // ============ 5-BOSS 图形类继承体系 ============
    {
        id: "5-boss",
        chapter: "第五章：面向对象",
        title: "👑 BOSS战：图形类继承体系",
        difficulty: "⭐⭐⭐⭐⭐",
        isBoss: true,
        knowledge: {
            content: `
                <h3>🎯 挑战说明</h3>
                <p>第五章终极挑战：构建一个完整的图形类继承体系，综合运用面向对象的所有核心概念！</p>
                <h3>本关会用到的知识点</h3>
                <ul>
                    <li>✅ 类与对象</li>
                    <li>✅ 构造函数</li>
                    <li>✅ 继承</li>
                    <li>✅ 虚函数与多态</li>
                    <li>✅ 封装(private属性)</li>
                </ul>
                <h3>💪 挑战任务</h3>
                <ol>
                    <li>定义抽象基类<code>Shape</code>，包含纯虚函数<code>getArea()</code></li>
                    <li>定义<code>Rectangle</code>子类，继承Shape，实现getArea计算矩形面积</li>
                    <li>定义<code>Triangle</code>子类，继承Shape，实现getArea计算三角形面积</li>
                    <li>在main中用父类指针，多态调用不同子类的getArea方法</li>
                </ol>
                <h3>公式提示</h3>
                <ul>
                    <li>矩形面积 = 宽 × 高</li>
                    <li>三角形面积 = 底 × 高 / 2</li>
                </ul>
                <h3>🏆 完成这一关，你就真正掌握了OOP的核心思想！</h3>
            `
        },
        quiz: [
            { question: "抽象基类中的纯虚函数，子类必须怎么做？", options: ["可以选择不实现", "必须重写实现，否则子类也变成抽象类", "自动继承父类实现", "会导致编译警告但不报错"], correctIndex: 1, explanation: "纯虚函数强制要求子类必须提供具体实现，这是抽象类的设计目的" },
            { question: "使用父类指针数组存储不同子类对象，调用虚函数时会发生什么？", options: ["总是调用父类版本", "根据实际对象类型调用对应子类版本(多态)", "编译报错", "随机选择版本"], correctIndex: 1, explanation: "这就是多态的核心价值：统一接口，自动执行正确的具体实现" }
        ],
        code: {
            desc: "完成Shape抽象类和两个子类，在main中用多态方式计算并输出矩形(5,3)和三角形(6,4)的面积",
            template: `#include <iostream>
using namespace std;
class Shape {
public:
    virtual double getArea() = 0;
};
class Rectangle : public Shape {
private:
    double width, height;
public:
    Rectangle(double w, double h) : width(w), height(h) {}
    ___
};
class Triangle : public Shape {
private:
    double base, height;
public:
    Triangle(double b, double h) : base(b), height(h) {}
    ___
};
int main() {
    Shape* shapes[2];
    shapes[0] = new Rectangle(5, 3);
    shapes[1] = new Triangle(6, 4);

    for (int i = 0; i < 2; i++) {
        cout << shapes[i]->getArea() << endl;
    }

    return 0;
}`,
            checkOutput: (output) => {
                const lines = output.trim().split('\n');
                return parseFloat(lines[0]) === 15 && parseFloat(lines[1]) === 12;
            },
            hint: "Rectangle: double getArea() override { return width*height; }  Triangle: double getArea() override { return base*height/2; }",
            expectedOutput: "15\n12",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有2处空白没有填写哦！' };
                const hasRectArea = /width\s*\*\s*height/.test(code);
                const hasTriArea = /base\s*\*\s*height\s*\/\s*2/.test(code);
                if (!hasRectArea) return { pass: false, err: 'Rectangle的getArea应返回 width*height' };
                if (!hasTriArea) return { pass: false, err: 'Triangle的getArea应返回 base*height/2' };
                return { pass: true, expectedOutput: "15\n12\n" };
            }
        }
    },

    // ============ 6-1 vector容器 ============
    {
        id: "6-1",
        chapter: "第六章：STL标准库",
        title: "6-1 vector容器",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>vector是什么？——"智能数组"</h3>
                <p>vector可以理解为<strong>能自动调整大小的数组</strong>，解决了普通数组大小固定的痛点。</p>

                <h3>普通数组的痛点回顾</h3>
                <pre>int arr[5];  // 必须写死大小，不能动态增加</pre>

                <h3>vector的解决方案</h3>
                <pre>#include &lt;vector&gt;  // 需要引入头文件
using namespace std;

vector&lt;int&gt; nums;  // 声明一个int类型的vector
nums.push_back(10);  // 添加元素，自动扩容！
nums.push_back(20);
nums.push_back(30);

cout &lt;&lt; nums[0];  // 访问方式和数组一样：输出10</pre>

                <h3>vector的初始化方式</h3>
                <pre>vector&lt;int&gt; v1;                    // 空vector
vector&lt;int&gt; v2(5);                  // 5个元素，默认值0
vector&lt;int&gt; v3(5, 100);             // 5个元素，都是100
vector&lt;int&gt; v4 = {1, 2, 3, 4, 5};   // 直接初始化</pre>

                <h3>常用方法</h3>
                <table class="kbd-table">
                    <tr><th>方法</th><th>作用</th></tr>
                    <tr><td>.push_back(x)</td><td>在末尾添加元素</td></tr>
                    <tr><td>.pop_back()</td><td>删除最后一个元素</td></tr>
                    <tr><td>.size()</td><td>获取元素个数</td></tr>
                    <tr><td>.empty()</td><td>判断是否为空</td></tr>
                    <tr><td>.clear()</td><td>清空所有元素</td></tr>
                </table>

                <h3>遍历vector</h3>
                <pre>vector&lt;int&gt; nums = {10, 20, 30};

// 方法1: 传统for循环
for (int i = 0; i &lt; nums.size(); i++) {
    cout &lt;&lt; nums[i] &lt;&lt; " ";
}

// 方法2: 范围for循环(更简洁，推荐！)
for (int num : nums) {
    cout &lt;&lt; num &lt;&lt; " ";
}
// 两种方法都输出: 10 20 30</pre>

                <h3>🎯 vector vs 普通数组</h3>
                <table class="kbd-table">
                    <tr><th>对比项</th><th>普通数组</th><th>vector</th></tr>
                    <tr><td>大小</td><td>固定，编译时确定</td><td>动态，可以随时增减</td></tr>
                    <tr><td>获取长度</td><td>需要额外记录</td><td>.size()直接获取</td></tr>
                    <tr><td>内存管理</td><td>手动(如果动态分配)</td><td>自动管理</td></tr>
                </table>

                <h3>💡 什么时候用vector？</h3>
                <p>现代C++编程中，<strong>大部分场景都推荐用vector代替普通数组</strong>，除非有特殊的性能要求。</p>
            `
        },
        quiz: [
            { question: "vector最大的优势是什么？", options: ["速度比数组快", "可以动态调整大小", "占用内存更少", "只能存储整数"], correctIndex: 1, explanation: "vector可以在运行时自动扩容，不需要提前确定固定大小" },
            { question: "向vector末尾添加元素，用什么方法？", options: [".add()", ".push_back()", ".insert()", ".append()"], correctIndex: 1, explanation: "push_back()是vector添加元素的标准方法" },
            { question: "获取vector中元素的个数，用什么方法？", options: [".length()", ".count()", ".size()", ".length"], correctIndex: 2, explanation: "size()方法返回vector当前存储的元素数量" }
        ],
        code: {
            desc: "创建一个vector，依次添加10,20,30三个元素，用范围for循环输出所有元素",
            template: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums;
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "10 20 30",
            hint: "试试: nums.push_back(10); nums.push_back(20); nums.push_back(30); for(int n:nums){cout<<n<<\" \";}",
            expectedOutput: "10 20 30",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasPush = /push_back/.test(code);
                if (!hasPush) return { pass: false, err: '需要用 push_back 添加元素' };
                const hasFor = /for\s*\(/.test(code);
                if (!hasFor) return { pass: false, err: '需要用 for 循环输出元素' };
                return { pass: true, expectedOutput: "10 20 30\n" };
            }
        }
    },

    // ============ 6-2 map/unordered_map ============
    {
        id: "6-2",
        chapter: "第六章：STL标准库",
        title: "6-2 map/unordered_map",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>map是什么？——"键值对"字典</h3>
                <p>map存储<strong>键(key)-值(value)对</strong>，就像现实中的字典：通过"单词"(key)查找"含义"(value)。</p>

                <h3>基本使用</h3>
                <pre>#include &lt;map&gt;
using namespace std;

map&lt;string, int&gt; ages;  // key是string，value是int

ages["张三"] = 18;   // 添加/修改键值对
ages["李四"] = 20;

cout &lt;&lt; ages["张三"];  // 输出18</pre>

                <h3>🎯 图解map结构</h3>
                <pre>map就像一个查询表:

  Key(键)      Value(值)
  ────────    ────────
  "张三"   →     18
  "李四"   →     20
  "王五"   →     22

通过键快速找到对应的值！</pre>

                <h3>常用方法</h3>
                <table class="kbd-table">
                    <tr><th>方法/语法</th><th>作用</th></tr>
                    <tr><td>map[key] = value</td><td>添加或修改键值对</td></tr>
                    <tr><td>.count(key)</td><td>检查key是否存在(返回0或1)</td></tr>
                    <tr><td>.erase(key)</td><td>删除指定key的元素</td></tr>
                    <tr><td>.size()</td><td>获取键值对数量</td></tr>
                </table>

                <h3>检查key是否存在(重要！)</h3>
                <pre>map&lt;string, int&gt; ages;
ages["张三"] = 18;

if (ages.count("张三") &gt; 0) {
    cout &lt;&lt; "存在，值为: " &lt;&lt; ages["张三"];
} else {
    cout &lt;&lt; "不存在";
}

// ⚠️ 注意：直接用ages["李四"]查询不存在的key
// 会自动创建一个新的键值对(值为0)，这可能不是你想要的！</pre>

                <h3>遍历map</h3>
                <pre>map&lt;string, int&gt; ages = {{"张三", 18}, {"李四", 20}};

for (auto pair : ages) {
    cout &lt;&lt; pair.first &lt;&lt; ": " &lt;&lt; pair.second &lt;&lt; endl;
}
// 输出(按key字典序排列):
// 李四: 20
// 张三: 18</pre>

                <h3>map vs unordered_map</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>排序</th><th>速度</th></tr>
                    <tr><td>map</td><td>按key自动排序</td><td>较慢</td></tr>
                    <tr><td>unordered_map</td><td>无序</td><td>更快(推荐大多数场景使用)</td></tr>
                </table>

                <h3>💡 实际应用场景</h3>
                <ul>
                    <li>统计单词出现的次数</li>
                    <li>用姓名查找对应的电话号码</li>
                    <li>存储配置信息(key为配置项，value为配置值)</li>
                </ul>
            `
        },
        quiz: [
            { question: "map存储的数据结构是什么？", options: ["单纯的值列表", "键值对(key-value)", "只能存数字", "固定大小的数组"], correctIndex: 1, explanation: "map存储的是键值对，通过唯一的key来关联对应的value" },
            { question: "如何检查一个key是否存在于map中？", options: [".exist(key)", ".count(key)", ".find(key)==true", "直接用map[key]判断"], correctIndex: 1, explanation: "count()方法返回该key出现的次数(0表示不存在，1表示存在)" },
            { question: "map和unordered_map的主要区别是？", options: ["语法完全不同", "map按key排序，unordered_map无序但更快", "unordered_map不能存储字符串", "没有区别，可以互换"], correctIndex: 1, explanation: "map会自动按key排序但速度较慢，unordered_map无序排列但查询更快" }
        ],
        code: {
            desc: "创建一个map存储三个学生的分数(张三:90,李四:85,王五:95)，输出李四的分数",
            template: `#include <iostream>
#include <map>
using namespace std;

int main() {
    map<string, int> scores;
    ___
    cout << scores["李四"] << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "85",
            hint: "试试: scores[\"张三\"]=90; scores[\"李四\"]=85; scores[\"王五\"]=95;",
            expectedOutput: "85",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasLiSi = /scores\s*\[\s*"李四"\s*\]\s*=\s*85/.test(code);
                if (!hasLiSi) return { pass: false, err: '需要设置 scores["李四"] = 85' };
                return { pass: true, expectedOutput: "85\n" };
            }
        }
    },

    // ============ 6-3 set容器 ============
    {
        id: "6-3",
        chapter: "第六章：STL标准库",
        title: "6-3 set容器",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>set是什么？——"自动去重"的集合</h3>
                <p>set存储<strong>唯一(不重复)</strong>的元素，并且会<strong>自动排序</strong>。</p>
                <h3>基本使用</h3>
                <pre>#include &lt;set&gt;
using namespace std;
set&lt;int&gt; nums;
nums.insert(30);
nums.insert(10);
nums.insert(20);
nums.insert(10);  // 重复插入10，会被忽略！
for (int n : nums) {
    cout &lt;&lt; n &lt;&lt; " ";
}
// 输出: 10 20 30 (自动排序，且10只出现一次)</pre>
                <h3>🎯 set的核心特性</h3>
                <table class="kbd-table">
                    <tr><th>特性</th><th>说明</th></tr>
                    <tr><td>自动去重</td><td>重复插入相同元素不会真正添加</td></tr>
                    <tr><td>自动排序</td><td>元素按升序自动排列</td></tr>
                </table>
                <h3>常用方法</h3>
                <table class="kbd-table">
                    <tr><th>方法</th><th>作用</th></tr>
                    <tr><td>.insert(x)</td><td>插入元素(重复会被忽略)</td></tr>
                    <tr><td>.erase(x)</td><td>删除指定元素</td></tr>
                    <tr><td>.count(x)</td><td>检查元素是否存在(0或1)</td></tr>
                    <tr><td>.size()</td><td>获取元素个数</td></tr>
                </table>
                <h3>实际应用：去重</h3>
                <pre>vector&lt;int&gt; nums = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3};
set&lt;int&gt; uniqueNums;
for (int n : nums) {
    uniqueNums.insert(n);  // 自动去重
}
for (int n : uniqueNums) {
    cout &lt;&lt; n &lt;&lt; " ";
}
// 输出: 1 2 3 4 5 6 9 (去重且排序后)</pre>
                <h3>检查元素是否存在</h3>
                <pre>set&lt;int&gt; s = {1, 2, 3};
if (s.count(2) &gt; 0) {
    cout &lt;&lt; "2存在于集合中";
}</pre>
                <h3>💡 什么时候用set？</h3>
                <ul>
                    <li>需要自动去除重复元素</li>
                    <li>需要保持元素有序</li>
                    <li>需要快速判断某个元素是否存在</li>
                </ul>
            `
        },
        quiz: [
            { question: "set的两大核心特性是什么？", options: ["支持索引访问，速度快", "自动去重，自动排序", "可以存储任意类型，速度慢", "只能存字符串"], correctIndex: 1, explanation: "set会自动过滤重复元素，并按顺序排列存储的元素" },
            { question: "向set插入一个已存在的元素会发生什么？", options: ["报错", "覆盖原有元素", "被忽略，不会重复添加", "自动删除原元素"], correctIndex: 2, explanation: "set保证元素唯一性，插入重复元素时会静默忽略" },
            { question: "set最适合用于什么场景？", options: ["需要保持插入顺序", "需要自动去重和排序", "需要索引访问", "存储大量重复数据"], correctIndex: 1, explanation: "set的设计目的就是维护一个唯一且有序的元素集合" }
        ],
        code: {
            desc: "创建一个set，插入元素5,3,5,1,3(注意有重复)，用范围for输出所有元素",
            template: `#include <iostream>
#include <set>
using namespace std;
int main() {
    set<int> s;
    ___
    for (int n : s) {
        cout << n << " ";
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "1 3 5",
            hint: "试试: s.insert(5); s.insert(3); s.insert(5); s.insert(1); s.insert(3);",
            expectedOutput: "1 3 5",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasInsert = /\.insert\s*\(/.test(code);
                if (!hasInsert) return { pass: false, err: '需要用 s.insert() 插入元素' };
                return { pass: true, expectedOutput: "1 3 5\n" };
            }
        }
    },

    // ============ 6-4 迭代器 ============
    {
        id: "6-4",
        chapter: "第六章：STL标准库",
        title: "6-4 迭代器",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是迭代器？</h3>
                <p>迭代器是一种<strong>通用的"指针"</strong>，可以用来遍历各种STL容器(vector, map, set等)，不需要记住每种容器具体的遍历方式。</p>
                <h3>基本语法</h3>
                <pre>容器类型::iterator 迭代器名 = 容器.begin();</pre>
                <h3>vector的迭代器示例</h3>
                <pre>vector&lt;int&gt; nums = {10, 20, 30};
vector&lt;int&gt;::iterator it = nums.begin();
while (it != nums.end()) {
    cout &lt;&lt; *it &lt;&lt; " ";  // *it 解引用，获取当前值
    it++;                  // 移动到下一个位置
}
// 输出: 10 20 30</pre>
                <h3>🎯 begin()和end()的含义</h3>
                <pre>begin() 指向第一个元素
end()   指向"最后一个元素的下一个位置"(不是最后一个元素本身！)
vector: [10] [20] [30]
          ↑              ↑
       begin()         end()</pre>
                <h3>用auto简化写法(推荐！)</h3>
                <pre>vector&lt;int&gt; nums = {10, 20, 30};
for (auto it = nums.begin(); it != nums.end(); it++) {
    cout &lt;&lt; *it &lt;&lt; " ";
}
// auto自动推断类型，不需要写冗长的vector&lt;int&gt;::iterator</pre>
                <h3>迭代器操作符</h3>
                <table class="kbd-table">
                    <tr><th>操作</th><th>作用</th></tr>
                    <tr><td>*it</td><td>获取当前指向的值</td></tr>
                    <tr><td>it++</td><td>移动到下一个位置</td></tr>
                    <tr><td>it == other</td><td>比较两个迭代器是否指向同一位置</td></tr>
                </table>
                <h3>map的迭代器(访问键值对)</h3>
                <pre>map&lt;string, int&gt; ages = {{"张三", 18}, {"李四", 20}};
for (auto it = ages.begin(); it != ages.end(); it++) {
    cout &lt;&lt; it-&gt;first &lt;&lt; ": " &lt;&lt; it-&gt;second &lt;&lt; endl;
    // it->first 是key, it->second 是value
}</pre>
                <h3>范围for循环 vs 迭代器</h3>
                <table class="kbd-table">
                    <tr><th>方式</th><th>优点</th><th>缺点</th></tr>
                    <tr><td>范围for(for(auto x:container))</td><td>简洁</td><td>无法获取位置信息，不能同时遍历删除</td></tr>
                    <tr><td>迭代器</td><td>更灵活，可以做更复杂操作</td><td>语法稍复杂</td></tr>
                </table>
                <h3>💡 为什么需要迭代器？</h3>
                <p>不同容器内部存储方式不同(vector是连续内存，map是树结构)，但迭代器提供了<strong>统一的访问方式</strong>，让不同容器可以用相似的代码遍历。</p>
            `
        },
        quiz: [
            { question: "end()指向的是什么位置？", options: ["最后一个元素", "最后一个元素的下一个位置", "第一个元素", "容器的中间位置"], correctIndex: 1, explanation: "end()是一个'边界标记'，指向最后元素之后，本身不是有效元素" },
            { question: "*it 的作用是什么？", options: ["移动迭代器", "获取迭代器指向的实际值", "删除当前元素", "比较两个迭代器"], correctIndex: 1, explanation: "*操作符解引用迭代器，获取当前位置存储的值" },
            { question: "使用auto声明迭代器的好处是什么？", options: ["运行更快", "自动推断类型，简化代码书写", "可以遍历任意类型", "没有实际作用"], correctIndex: 1, explanation: "auto让编译器自动推断迭代器的具体类型，避免写冗长的类型名" }
        ],
        code: {
            desc: "使用迭代器遍历vector{100,200,300}并输出所有元素",
            template: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    vector<int> nums = {100, 200, 300};
    ___
    return 0;
}`,
            checkOutput: (output) => output.trim() === "100 200 300",
            hint: "试试: for(auto it=nums.begin(); it!=nums.end(); it++) { cout << *it << \" \"; }",
            expectedOutput: "100 200 300",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasBegin = /\.begin\(\)/.test(code);
                const hasEnd = /\.end\(\)/.test(code);
                if (!hasBegin || !hasEnd) return { pass: false, err: '需要用 begin() 和 end() 遍历' };
                const hasDeref = /\*it/.test(code);
                if (!hasDeref) return { pass: false, err: '需要用 *it 解引用获取值' };
                return { pass: true, expectedOutput: "100 200 300\n" };
            }
        }
    },

    // ============ 6-5 常用算法(sort/find) ============
    {
        id: "6-5",
        chapter: "第六章：STL标准库",
        title: "6-5 常用算法",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>STL提供的强大算法库</h3>
                <p>不用自己写排序、查找等算法，STL的<code>&lt;algorithm&gt;</code>库已经帮你实现好了！</p>
                <h3>sort()：排序</h3>
                <pre>#include &lt;algorithm&gt;
using namespace std;
vector&lt;int&gt; nums = {5, 2, 8, 1, 9};
sort(nums.begin(), nums.end());  // 从小到大排序
for (int n : nums) cout &lt;&lt; n &lt;&lt; " ";
// 输出: 1 2 5 8 9</pre>
                <h3>降序排序</h3>
                <pre>sort(nums.begin(), nums.end(), greater&lt;int&gt;());
// 输出: 9 8 5 2 1</pre>
                <h3>find()：查找</h3>
                <pre>vector&lt;int&gt; nums = {10, 20, 30, 40};
auto it = find(nums.begin(), nums.end(), 30);
if (it != nums.end()) {
    cout &lt;&lt; "找到了，值为: " &lt;&lt; *it;
} else {
    cout &lt;&lt; "没有找到";
}
// 输出: 找到了，值为: 30</pre>
                <h3>🎯 常用算法一览</h3>
                <table class="kbd-table">
                    <tr><th>算法</th><th>作用</th><th>示例</th></tr>
                    <tr><td>sort()</td><td>排序</td><td>sort(v.begin(),v.end())</td></tr>
                    <tr><td>find()</td><td>查找元素</td><td>find(v.begin(),v.end(),x)</td></tr>
                    <tr><td>max_element()</td><td>找最大值位置</td><td>*max_element(v.begin(),v.end())</td></tr>
                    <tr><td>min_element()</td><td>找最小值位置</td><td>*min_element(v.begin(),v.end())</td></tr>
                    <tr><td>reverse()</td><td>反转顺序</td><td>reverse(v.begin(),v.end())</td></tr>
                </table>
                <h3>找最大值/最小值示例</h3>
                <pre>vector&lt;int&gt; nums = {5, 2, 8, 1, 9};
int maxVal = *max_element(nums.begin(), nums.end());
int minVal = *min_element(nums.begin(), nums.end());
cout &lt;&lt; "最大值: " &lt;&lt; maxVal;  // 9
cout &lt;&lt; "最小值: " &lt;&lt; minVal;  // 1</pre>
                <h3>反转数组</h3>
                <pre>vector&lt;int&gt; nums = {1, 2, 3, 4, 5};
reverse(nums.begin(), nums.end());
// nums现在是: {5, 4, 3, 2, 1}</pre>
                <h3>💡 为什么用STL算法而不是自己写？</h3>
                <ul>
                    <li><strong>省时间</strong>：不用重复实现常见算法</li>
                    <li><strong>更可靠</strong>：STL经过大量测试，bug更少</li>
                    <li><strong>性能优化</strong>：STL内部实现通常经过高度优化</li>
                    <li><strong>代码更简洁</strong>：一行代码解决问题</li>
                </ul>
                <h3>⚠️ 常见错误</h3>
                <pre>// 忘记引入头文件
#include &lt;algorithm&gt;  // 别忘了这行！
// find返回的是迭代器，不是bool值
if (find(v.begin(), v.end(), x)) { }  // ❌ 错误理解
if (find(v.begin(), v.end(), x) != v.end()) { }  // ✅ 正确</pre>
            `
        },
        quiz: [
            { question: "sort(v.begin(), v.end()) 默认按什么顺序排序？", options: ["降序", "升序(从小到大)", "随机顺序", "保持原顺序不变"], correctIndex: 1, explanation: "sort默认按升序(从小到大)排列元素" },
            { question: "find()没有找到目标元素时，返回什么？", options: ["返回-1", "返回nullptr", "返回end()迭代器", "程序报错"], correctIndex: 2, explanation: "find没找到时返回end()，需要用it != end()来判断是否找到" },
            { question: "使用这些STL算法前需要引入哪个头文件？", options: ["<vector>", "<algorithm>", "<iostream>", "<string>"], correctIndex: 1, explanation: "sort、find等算法定义在<algorithm>头文件中" }
        ],
        code: {
            desc: "将vector{5,2,8,1,9}排序后输出所有元素",
            template: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    vector<int> nums = {5, 2, 8, 1, 9};
    ___
    for (int n : nums) {
        cout << n << " ";
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "1 2 5 8 9",
            hint: "试试: sort(nums.begin(), nums.end());",
            expectedOutput: "1 2 5 8 9",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasSort = /sort\s*\(/.test(code);
                if (!hasSort) return { pass: false, err: '需要用 sort() 排序' };
                return { pass: true, expectedOutput: "1 2 5 8 9\n" };
            }
        }
    },

    // ============ 6-6 pair与tuple ============
    {
        id: "6-6",
        chapter: "第六章：STL标准库",
        title: "6-6 pair与tuple",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>pair：一对数据的组合</h3>
                <p>pair可以把<strong>两个不同类型的值</strong>打包在一起，方便一起传递或存储。</p>
                <h3>基本使用</h3>
                <pre>#include &lt;utility&gt;  // pair所在头文件(有时不需要显式引入)
using namespace std;
pair&lt;string, int&gt; person("张三", 18);
cout &lt;&lt; person.first;   // 输出: 张三
cout &lt;&lt; person.second;  // 输出: 18</pre>
                <h3>另一种创建方式</h3>
                <pre>pair&lt;string, int&gt; p = make_pair("李四", 20);
// 或者用大括号
pair&lt;string, int&gt; p2 = {"李四", 20};</pre>
                <h3>🎯 pair常见应用场景</h3>
                <pre>// 场景1: 函数需要返回两个值
pair&lt;int, int&gt; findMinMax(vector&lt;int&gt;& nums) {
    int minVal = *min_element(nums.begin(), nums.end());
    int maxVal = *max_element(nums.begin(), nums.end());
    return {minVal, maxVal};  // 同时返回两个值！
}
int main() {
    vector&lt;int&gt; nums = {5, 2, 8, 1, 9};
    pair&lt;int, int&gt; result = findMinMax(nums);
    cout &lt;&lt; "最小: " &lt;&lt; result.first &lt;&lt; " 最大: " &lt;&lt; result.second;
}</pre>
                <h3>vector配合pair</h3>
                <pre>vector&lt;pair&lt;string, int&gt;&gt; students;
students.push_back({"张三", 90});
students.push_back({"李四", 85});
for (auto& s : students) {
    cout &lt;&lt; s.first &lt;&lt; ": " &lt;&lt; s.second &lt;&lt; endl;
}</pre>
                <h3>tuple：更多元素的组合</h3>
                <p>如果需要打包<strong>3个或更多</strong>值，用tuple：</p>
                <pre>#include &lt;tuple&gt;
using namespace std;
tuple&lt;string, int, double&gt; student("张三", 18, 90.5);
cout &lt;&lt; get&lt;0&gt;(student);  // 输出: 张三
cout &lt;&lt; get&lt;1&gt;(student);  // 输出: 18
cout &lt;&lt; get&lt;2&gt;(student);  // 输出: 90.5</pre>
                <h3>pair vs tuple</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>元素数量</th><th>访问方式</th></tr>
                    <tr><td>pair</td><td>固定2个</td><td>.first / .second</td></tr>
                    <tr><td>tuple</td><td>任意个数</td><td>get&lt;索引&gt;()</td></tr>
                </table>
                <h3>💡 使用建议</h3>
                <ul>
                    <li>只有2个值：优先使用pair(更简洁直观)</li>
                    <li>3个或更多值：使用tuple，或者考虑定义一个struct/class(更清晰)</li>
                </ul>
            `
        },
        quiz: [
            { question: "访问pair的两个元素，应该用什么？", options: [".x和.y", ".first和.second", "[0]和[1]", "get(0)和get(1)"], correctIndex: 1, explanation: "pair固定用.first访问第一个元素，.second访问第二个元素" },
            { question: "什么场景应该考虑用tuple而不是pair？", options: ["永远用pair更好", "需要打包3个或更多值时", "只有1个值时", "存储字符串时"], correctIndex: 1, explanation: "pair只能存2个值，需要更多元素组合时应该用tuple" },
            { question: "获取tuple中的元素，正确语法是？", options: ["tuple.first", "tuple[0]", "get<0>(tuple)", "tuple.get(0)"], correctIndex: 2, explanation: "tuple用get<索引>()的方式访问指定位置的元素" }
        ],
        code: {
            desc: "创建一个pair存储姓名'王五'和年龄25，输出这两个值(用空格分隔)",
            template: `#include <iostream>
#include <utility>
using namespace std;
int main() {
    ___
    cout << p.first << " " << p.second << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "王五 25",
            hint: "试试: pair<string,int> p(\"王五\", 25);",
            expectedOutput: "王五 25",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasPair = /pair\s*</.test(code);
                if (!hasPair) return { pass: false, err: '需要用 pair 创建对象' };
                return { pass: true, expectedOutput: "王五 25\n" };
            }
        }
    },

    // ============ 7-1 异常处理(try/catch) ============
    {
        id: "7-1",
        chapter: "第七章：进阶特性",
        title: "7-1 异常处理",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是异常？</h3>
                <p>异常是程序运行时发生的<strong>意外错误</strong>，比如除以0、数组越界、文件找不到等。</p>

                <h3>没有异常处理的问题</h3>
                <pre>int divide(int a, int b) {
    return a / b;  // 如果b是0，程序直接崩溃！
}

int main() {
    cout &lt;&lt; divide(10, 0);  // 💥 程序崩溃
}</pre>

                <h3>try-catch基本语法</h3>
                <pre>try {
    // 可能出错的代码
} catch (异常类型 变量名) {
    // 处理异常
}</pre>

                <h3>使用throw抛出异常</h3>
                <pre>int divide(int a, int b) {
    if (b == 0) {
        throw runtime_error("除数不能为0!");  // 抛出异常
    }
    return a / b;
}

int main() {
    try {
        cout &lt;&lt; divide(10, 0);
    } catch (runtime_error& e) {
        cout &lt;&lt; "捕获到异常: " &lt;&lt; e.what();  // 输出错误信息
    }
    cout &lt;&lt; endl &lt;&lt; "程序继续运行！";  // 程序不会崩溃
}
// 输出:
// 捕获到异常: 除数不能为0!
// 程序继续运行！</pre>

                <h3>🎯 执行流程图</h3>
                <pre>try块中的代码
     │
     ├─ 正常执行完毕 → 跳过catch，继续后续代码
     │
     └─ 发生异常(throw) → 跳转到匹配的catch块
                              │
                              ▼
                         执行catch中的处理代码
                              │
                              ▼
                         继续执行catch之后的代码</pre>

                <h3>常见异常类型</h3>
                <table class="kbd-table">
                    <tr><th>异常类型</th><th>用途</th></tr>
                    <tr><td>runtime_error</td><td>运行时一般错误</td></tr>
                    <tr><td>invalid_argument</td><td>参数不合法</td></tr>
                    <tr><td>out_of_range</td><td>访问超出范围</td></tr>
                </table>

                <h3>捕获所有类型异常</h3>
                <pre>try {
    // 可能出错的代码
} catch (...) {  // 三个点表示捕获任何类型的异常
    cout &lt;&lt; "发生了未知异常";
}</pre>

                <h3>💡 为什么要用异常处理？</h3>
                <ul>
                    <li>防止程序因为一个小错误直接崩溃</li>
                    <li>可以优雅地提示用户错误信息</li>
                    <li>让错误处理逻辑和正常逻辑分离，代码更清晰</li>
                </ul>
            `
        },
        quiz: [
            { question: "throw关键字的作用是什么？", options: ["抛出一个异常", "捕获异常", "结束程序", "定义异常类型"], correctIndex: 0, explanation: "throw用于主动抛出一个异常，触发异常处理机制" },
            { question: "如果try块中没有发生异常，catch块会执行吗？", options: ["会执行", "不会执行，直接跳过", "取决于代码", "会报错"], correctIndex: 1, explanation: "只有发生异常时才会进入catch块，正常执行则跳过catch" },
            { question: "catch (...) 表示什么？", options: ["捕获特定类型异常", "捕获任何类型的异常", "语法错误", "不捕获任何异常"], correctIndex: 1, explanation: "三个点是通用捕获语法，可以捕获任意类型的异常" }
        ],
        code: {
            desc: "编写一个函数checkAge，如果年龄小于0则抛出异常'年龄不能为负数'，用try-catch捕获并输出错误信息",
            template: `#include <iostream>
#include <stdexcept>
using namespace std;

void checkAge(int age) {
    if (age < 0) {
        ___
    }
    cout << "年龄有效: " << age;
}

int main() {
    try {
        checkAge(-5);
    } catch (runtime_error& e) {
        cout << "捕获到异常: " << e.what();
    }
    return 0;
}`,
            checkOutput: (output) => output.trim() === "捕获到异常: 年龄不能为负数",
            hint: "试试: throw runtime_error(\"年龄不能为负数\");",
            expectedOutput: "捕获到异常: 年龄不能为负数",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasThrow = /throw\s+runtime_error/.test(code);
                if (!hasThrow) return { pass: false, err: '需要用 throw runtime_error(...) 抛出异常' };
                return { pass: true, expectedOutput: "捕获到异常: 年龄不能为负数\n" };
            }
        }
    },

    // ============ 7-2 模板函数与模板类 ============
    {
        id: "7-2",
        chapter: "第七章：进阶特性",
        title: "7-2 模板",
        difficulty: "⭐⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>问题：函数重载的局限</h3>
                <p>之前学过函数重载，但如果要支持很多类型，需要写很多份重复的代码：</p>
                <pre>int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
float add(float a, float b) { return a + b; }
// ... 逻辑完全相同，只是类型不同，很繁琐！</pre>

                <h3>✅ 模板：写一次，支持所有类型</h3>
                <pre>template &lt;typename T&gt;
T add(T a, T b) {
    return a + b;
}

int main() {
    cout &lt;&lt; add(3, 5);        // T自动推断为int，输出8
    cout &lt;&lt; add(3.5, 2.5);    // T自动推断为double，输出6
    cout &lt;&lt; add(string("Hello "), string("World"));  // 甚至支持字符串拼接！
}</pre>

                <h3>🎯 模板语法解析</h3>
                <pre>template &lt;typename T&gt;   // 声明这是一个模板，T是"占位符类型"
T add(T a, T b) {         // 函数中用T代替具体类型
    return a + b;
}</pre>
                <p><code>typename T</code>就像一个变量，但它代表的是<strong>类型</strong>而不是数值。</p>

                <h3>模板类</h3>
                <p>不仅函数可以是模板，类也可以！</p>
                <pre>template &lt;typename T&gt;
class Box {
private:
    T value;
public:
    Box(T v) : value(v) {}

    T getValue() {
        return value;
    }
};

int main() {
    Box&lt;int&gt; intBox(100);
    cout &lt;&lt; intBox.getValue();  // 输出100

    Box&lt;string&gt; strBox("Hello");
    cout &lt;&lt; strBox.getValue();  // 输出Hello
}</pre>

                <h3>模板 vs 函数重载</h3>
                <table class="kbd-table">
                    <tr><th>方式</th><th>代码量</th><th>支持类型</th></tr>
                    <tr><td>函数重载</td><td>每种类型写一份</td><td>有限，需提前定义</td></tr>
                    <tr><td>模板</td><td>写一次</td><td>通用，支持任何符合要求的类型</td></tr>
                </table>

                <h3>💡 STL的秘密</h3>
                <p>其实前面学的<code>vector&lt;int&gt;</code>、<code>map&lt;string,int&gt;</code>都是模板类的应用！这也是为什么vector能支持任意类型的原因。</p>

                <h3>⚠️ 模板的限制</h3>
                <p>模板要求所使用的操作，对应的类型必须支持。比如上面的add函数，要求T类型支持+运算符。</p>
            `
        },
        quiz: [
            { question: "模板的主要作用是什么？", options: ["让程序运行更快", "写一次代码支持多种数据类型", "减少内存占用", "简化语法"], correctIndex: 1, explanation: "模板允许用同一份代码逻辑处理不同的数据类型，避免重复编写" },
            { question: "template <typename T> 中的T代表什么？", options: ["一个具体的变量", "一个类型占位符", "固定的int类型", "函数名"], correctIndex: 1, explanation: "T是类型参数，编译时会被替换成实际使用的具体类型" },
            { question: "vector<int> 和 vector<string> 是什么关系？", options: ["两个完全无关的类", "都是vector模板类的不同实例化", "int版本是string版本的父类", "语法错误，不能这样写"], correctIndex: 1, explanation: "vector本身是模板类，<int>和<string>是用不同类型参数实例化的结果" }
        ],
        code: {
            desc: "编写一个模板函数getMax，返回两个值中较大的一个，分别用int和double测试",
            template: `#include <iostream>
using namespace std;

___
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << getMax(3, 7) << endl;
    cout << getMax(3.5, 2.1) << endl;
    return 0;
}`,
            checkOutput: (output) => {
                const lines = output.trim().split('\n');
                return lines[0] === "7" && parseFloat(lines[1]) === 3.5;
            },
            hint: "试试: template <typename T>",
            expectedOutput: "7\n3.5",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasTemplate = /template\s*<\s*(typename|class)\s+T\s*>/.test(code);
                if (!hasTemplate) return { pass: false, err: '需要模板声明: template <typename T>' };
                return { pass: true, expectedOutput: "7\n3.5\n" };
            }
        }
    },

    // ============ 7-3 Lambda表达式 ============
    {
        id: "7-3",
        chapter: "第七章：进阶特性",
        title: "7-3 Lambda表达式",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>什么是Lambda表达式？</h3>
                <p>Lambda是一种<strong>"匿名函数"</strong>——不需要提前定义函数名，可以直接在需要的地方写一个简短的函数。</p>

                <h3>基本语法</h3>
                <pre>[捕获列表](参数列表) -&gt; 返回类型 {
    函数体
};</pre>

                <h3>最简单的示例</h3>
                <pre>auto greet = []() {
    cout &lt;&lt; "Hello Lambda!";
};

greet();  // 调用，就像调用普通函数一样</pre>

                <h3>带参数的Lambda</h3>
                <pre>auto add = [](int a, int b) {
    return a + b;
};

cout &lt;&lt; add(3, 5);  // 输出8</pre>

                <h3>🎯 为什么需要Lambda？——配合算法使用</h3>
                <p>Lambda最大的价值是配合STL算法，写<strong>自定义逻辑</strong>：</p>
                <pre>vector&lt;int&gt; nums = {5, 2, 8, 1, 9};

// 用Lambda自定义排序规则(降序)
sort(nums.begin(), nums.end(), [](int a, int b) {
    return a &gt; b;  // 返回true表示a应该排在b前面
});

for (int n : nums) cout &lt;&lt; n &lt;&lt; " ";
// 输出: 9 8 5 2 1 (降序排列)</pre>

                <h3>捕获外部变量：[]中的内容</h3>
                <pre>int threshold = 5;

// 用[threshold]捕获外部变量，Lambda内部可以使用它
auto isGreater = [threshold](int x) {
    return x &gt; threshold;
};

cout &lt;&lt; isGreater(10);  // 输出1(true)
cout &lt;&lt; isGreater(3);   // 输出0(false)</pre>

                <h3>捕获方式对比</h3>
                <table class="kbd-table">
                    <tr><th>语法</th><th>含义</th></tr>
                    <tr><td>[]</td><td>不捕获任何外部变量</td></tr>
                    <tr><td>[x]</td><td>按值捕获变量x</td></tr>
                    <tr><td>[&x]</td><td>按引用捕获变量x(可修改原值)</td></tr>
                    <tr><td>[=]</td><td>按值捕获所有用到的外部变量</td></tr>
                </table>

                <h3>实际应用：配合find_if查找</h3>
                <pre>vector&lt;int&gt; nums = {1, 5, 8, 12, 3};

// 找第一个大于10的数
auto it = find_if(nums.begin(), nums.end(), [](int x) {
    return x &gt; 10;
});

if (it != nums.end()) {
    cout &lt;&lt; "找到: " &lt;&lt; *it;  // 输出: 找到: 12
}</pre>

                <h3>💡 Lambda的优势</h3>
                <ul>
                    <li>代码更简洁，不需要额外定义一个函数</li>
                    <li>逻辑就近书写，代码更易读(不用跳转去看函数定义)</li>
                    <li>是现代C++函数式编程风格的基础</li>
                </ul>
            `
        },
        quiz: [
            { question: "Lambda表达式的主要特点是什么？", options: ["必须有函数名", "可以匿名定义简短函数", "只能用于数学运算", "不能有参数"], correctIndex: 1, explanation: "Lambda允许不用命名就直接定义一个简短的函数，常用于临时逻辑" },
            { question: "[]() {} 中的方括号[]的作用是什么？", options: ["定义参数", "捕获外部变量", "指定返回类型", "没有实际作用"], correctIndex: 1, explanation: "方括号是捕获列表，用于指定Lambda内部能访问哪些外部变量" },
            { question: "Lambda最常见的应用场景是什么？", options: ["定义全局函数", "配合STL算法自定义逻辑(如排序规则)", "替代所有普通函数", "只用于打印"], correctIndex: 1, explanation: "Lambda常用于sort、find_if等算法中，临时定义自定义的比较或判断逻辑" }
        ],
        code: {
            desc: "用Lambda表达式定义一个判断是否为偶数的函数，测试判断4和7",
            template: `#include <iostream>
using namespace std;

int main() {
    ___
    cout << isEven(4) << " " << isEven(7) << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "1 0",
            hint: "试试: auto isEven = [](int x) { return x % 2 == 0; };",
            expectedOutput: "1 0",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasLambda = /\[\s*\]\s*\(/.test(code);
                if (!hasLambda) return { pass: false, err: '需要用 Lambda: [](int x) { ... }' };
                const hasIsEven = /isEven/.test(code);
                if (!hasIsEven) return { pass: false, err: '需要定义 isEven 函数' };
                return { pass: true, expectedOutput: "1 0\n" };
            }
        }
    },

    // ============ 7-4 智能指针 ============
    {
        id: "7-4",
        chapter: "第七章：进阶特性",
        title: "7-4 智能指针",
        difficulty: "⭐⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>回顾问题：普通指针的痛点</h3>
                <p>之前学过new/delete，但手动管理内存很容易出错：</p>
                <pre>void riskyFunction() {
    int* p = new int(100);
    // ... 一堆逻辑代码 ...
    if (someCondition) {
        return;  // ❌ 忘记delete p，内存泄漏！
    }
    delete p;
}</pre>

                <h3>✅ 智能指针：自动管理内存</h3>
                <p>智能指针会在<strong>离开作用域时自动释放内存</strong>，不需要手动delete！</p>

                <h3>unique_ptr：独占所有权</h3>
                <pre>#include &lt;memory&gt;
using namespace std;

void safeFunction() {
    unique_ptr&lt;int&gt; p = make_unique&lt;int&gt;(100);
    cout &lt;&lt; *p;  // 使用方式和普通指针一样：解引用
    // 函数结束时，p自动释放内存，不需要delete！
}</pre>

                <h3>🎯 unique_ptr的核心特性：独占</h3>
                <pre>unique_ptr&lt;int&gt; p1 = make_unique&lt;int&gt;(100);
unique_ptr&lt;int&gt; p2 = p1;  // ❌ 编译错误！不能复制unique_ptr

unique_ptr&lt;int&gt; p3 = move(p1);  // ✅ 可以"移动"所有权
// 移动后，p1变成空(nullptr)，p3拥有这块内存</pre>

                <h3>shared_ptr：共享所有权</h3>
                <pre>shared_ptr&lt;int&gt; p1 = make_shared&lt;int&gt;(100);
shared_ptr&lt;int&gt; p2 = p1;  // ✅ 可以复制！两者共享同一块内存

cout &lt;&lt; p1.use_count();  // 输出2，表示有2个指针共同管理这块内存

// 只有当所有shared_ptr都销毁后，内存才会被释放</pre>

                <h3>🎯 图解shared_ptr的引用计数</h3>
                <pre>shared_ptr管理的内存 [100]
        ▲    ▲
        │    │
       p1    p2

引用计数: 2

当p1销毁后:
        ▲
        │
       p2

引用计数: 1 (内存还没释放，因为p2还在用)

当p2也销毁后:
引用计数: 0 → 自动释放内存！</pre>

                <h3>unique_ptr vs shared_ptr</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>所有权</th><th>能否复制</th><th>性能</th></tr>
                    <tr><td>unique_ptr</td><td>独占</td><td>❌ 不能</td><td>更快，开销小</td></tr>
                    <tr><td>shared_ptr</td><td>共享</td><td>✅ 能</td><td>稍慢，需维护引用计数</td></tr>
                </table>

                <h3>访问智能指针的方式和普通指针一样</h3>
                <pre>unique_ptr&lt;int&gt; p = make_unique&lt;int&gt;(100);
cout &lt;&lt; *p;   // 解引用，输出100

// 如果是自定义对象
unique_ptr&lt;Student&gt; s = make_unique&lt;Student&gt;("张三");
cout &lt;&lt; s-&gt;name;  // 用->访问成员，和普通指针一样</pre>

                <h3>💡 为什么现代C++推荐用智能指针？</h3>
                <ul>
                    <li><strong>自动释放</strong>：不用担心忘记delete导致内存泄漏</li>
                    <li><strong>异常安全</strong>：即使中途抛出异常，内存也能正确释放</li>
                    <li><strong>代码更简洁</strong>：不需要写delete语句</li>
                </ul>

                <h3>⚠️ 选择建议</h3>
                <p>默认优先使用<strong>unique_ptr</strong>(性能更好)，只有确实需要多个指针共享同一资源时才用<strong>shared_ptr</strong>。</p>
            `
        },
        quiz: [
            { question: "智能指针相比普通指针最大的优势是什么？", options: ["速度更快", "自动管理内存释放，避免内存泄漏", "占用内存更少", "语法更简单"], correctIndex: 1, explanation: "智能指针在离开作用域时自动调用析构释放内存，不需要手动delete" },
            { question: "unique_ptr的核心特性是什么？", options: ["可以随意复制", "独占所有权，不能复制", "自动增加引用计数", "只能指向数组"], correctIndex: 1, explanation: "unique_ptr保证只有一个指针拥有资源，不支持复制，只能移动" },
            { question: "shared_ptr的use_count()方法返回什么？", options: ["内存大小", "共享该资源的指针数量", "对象的值", "内存地址"], correctIndex: 1, explanation: "use_count返回当前有多少个shared_ptr共同管理这块内存" }
        ],
        code: {
            desc: "使用unique_ptr创建一个int(值为42)，通过解引用输出该值",
            template: `#include <iostream>
#include <memory>
using namespace std;

int main() {
    ___
    cout << *p << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "42",
            hint: "试试: unique_ptr<int> p = make_unique<int>(42);",
            expectedOutput: "42",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasMakeUnique = /make_unique/.test(code);
                if (!hasMakeUnique) return { pass: false, err: '需要用 make_unique<int>(42) 创建智能指针' };
                return { pass: true, expectedOutput: "42\n" };
            }
        }
    },

    // ============ 7-5 命名空间 ============
    {
        id: "7-5",
        chapter: "第七章：进阶特性",
        title: "7-5 命名空间",
        difficulty: "⭐⭐⭐",
        knowledge: {
            content: `
                <h3>为什么需要命名空间？——解决命名冲突</h3>
                <p>当项目变大，或者使用多个库时，容易出现<strong>同名函数/变量冲突</strong>的问题。</p>
                <pre>// 两个不同的库都定义了print函数
void print() { cout &lt;&lt; "Library A"; }
void print() { cout &lt;&lt; "Library B"; }  // ❌ 编译错误！重复定义</pre>

                <h3>用命名空间隔离</h3>
                <pre>namespace LibraryA {
    void print() {
        cout &lt;&lt; "来自LibraryA";
    }
}
namespace LibraryB {
    void print() {
        cout &lt;&lt; "来自LibraryB";
    }
}
int main() {
    LibraryA::print();  // 输出: 来自LibraryA
    LibraryB::print();  // 输出: 来自LibraryB
}</pre>

                <h3>🎯 ::是什么？——作用域解析符</h3>
                <p><code>::</code>用于指明要访问<strong>哪个命名空间</strong>中的内容。</p>

                <h3>之前一直在用的using namespace std</h3>
                <pre>using namespace std;  // 这行代码的作用是什么？
// 没有这行时，必须这样写：
std::cout &lt;&lt; "Hello";  // 明确指定用std命名空间的cout
// 有了using namespace std后：
cout &lt;&lt; "Hello";  // 可以省略std::前缀</pre>

                <h3>自定义命名空间的实际应用</h3>
                <pre>namespace MathUtils {
    int add(int a, int b) {
        return a + b;
    }

    int multiply(int a, int b) {
        return a * b;
    }
}
int main() {
    cout &lt;&lt; MathUtils::add(3, 5);       // 输出8
    cout &lt;&lt; MathUtils::multiply(3, 5);  // 输出15
}</pre>

                <h3>using声明：只引入需要的部分</h3>
                <pre>using MathUtils::add;  // 只引入add函数
int main() {
    cout &lt;&lt; add(3, 5);              // 可以直接用，不需要MathUtils::
    cout &lt;&lt; MathUtils::multiply(3, 5);  // multiply仍需要完整路径
}</pre>

                <h3>💡 命名空间的价值</h3>
                <table class="kbd-table">
                    <tr><th>场景</th><th>好处</th></tr>
                    <tr><td>大型项目</td><td>避免不同模块间命名冲突</td></tr>
                    <tr><td>使用多个第三方库</td><td>各库独立，不互相干扰</td></tr>
                    <tr><td>代码组织</td><td>相关功能分组，结构更清晰</td></tr>
                </table>

                <h3>⚠️ 为什么很多教程建议少用using namespace std？</h3>
                <p>在大型项目中，<code>using namespace std;</code>可能导致std库的名字和你自己代码的名字冲突。更规范的做法是只用需要的部分：</p>
                <pre>using std::cout;
using std::endl;
// 而不是 using namespace std;</pre>
            `
        },
        quiz: [
            { question: "命名空间的主要作用是什么？", options: ["让程序运行更快", "避免不同模块间的命名冲突", "减少代码量", "只是装饰性语法"], correctIndex: 1, explanation: "命名空间将标识符分组隔离，防止大型项目中出现重名冲突" },
            { question: "::符号的作用是什么？", options: ["取地址", "指定访问哪个命名空间的内容", "逻辑运算", "解引用"], correctIndex: 1, explanation: "作用域解析符::用于明确指定要访问的命名空间中的具体内容" },
            { question: "using namespace std; 这行代码的作用是？", options: ["定义一个新的命名空间", "让后续代码可以省略std::前缀", "删除std命名空间", "没有实际作用"], correctIndex: 1, explanation: "这行代码引入了整个std命名空间，之后可以直接用cout而不用std::cout" }
        ],
        code: {
            desc: "创建一个命名空间MyMath，包含函数square(返回平方值)，在main中调用并输出square(5)",
            template: `#include <iostream>
using namespace std;
___
int main() {
    cout << MyMath::square(5) << endl;
    return 0;
}`,
            checkOutput: (output) => output.trim() === "25",
            hint: "试试: namespace MyMath { int square(int x) { return x*x; } }",
            expectedOutput: "25",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasNamespace = /namespace\s+MyMath/.test(code);
                if (!hasNamespace) return { pass: false, err: '需要定义 namespace MyMath' };
                const hasSquare = /square/.test(code);
                if (!hasSquare) return { pass: false, err: '需要在 MyMath 中定义 square 函数' };
                return { pass: true, expectedOutput: "25\n" };
            }
        }
    },

    // ============ 7-6 文件读写(fstream) ============
    {
        id: "7-6",
        chapter: "第七章：进阶特性",
        title: "7-6 文件读写",
        difficulty: "⭐⭐⭐⭐",
        knowledge: {
            content: `
                <h3>为什么需要文件操作？</h3>
                <p>程序运行结束后，内存中的数据都会消失。如果想<strong>永久保存数据</strong>，需要写入文件。</p>

                <h3>需要引入的头文件</h3>
                <pre>#include &lt;fstream&gt;
using namespace std;</pre>

                <h3>写入文件：ofstream</h3>
                <pre>ofstream outFile("data.txt");  // 创建/打开文件用于写入
if (outFile.is_open()) {  // 检查文件是否成功打开
    outFile &lt;&lt; "Hello File!" &lt;&lt; endl;
    outFile &lt;&lt; "第二行内容" &lt;&lt; endl;
    outFile.close();  // 用完记得关闭！
}</pre>

                <h3>读取文件：ifstream</h3>
                <pre>ifstream inFile("data.txt");  // 打开文件用于读取
if (inFile.is_open()) {
    string line;
    while (getline(inFile, line)) {  // 逐行读取
        cout &lt;&lt; line &lt;&lt; endl;
    }
    inFile.close();
}</pre>

                <h3>🎯 三种文件流类型</h3>
                <table class="kbd-table">
                    <tr><th>类型</th><th>用途</th></tr>
                    <tr><td>ofstream</td><td>只写(output)</td></tr>
                    <tr><td>ifstream</td><td>只读(input)</td></tr>
                    <tr><td>fstream</td><td>既可读也可写</td></tr>
                </table>

                <h3>检查文件操作是否成功</h3>
                <pre>ifstream inFile("不存在的文件.txt");
if (!inFile.is_open()) {
    cout &lt;&lt; "文件打开失败！";
}</pre>

                <h3>写入多种数据类型</h3>
                <pre>ofstream outFile("student.txt");
string name = "张三";
int age = 18;
outFile &lt;&lt; name &lt;&lt; " " &lt;&lt; age &lt;&lt; endl;  // 类似cout的用法
outFile.close();</pre>

                <h3>逐个读取数据(而不是整行)</h3>
                <pre>ifstream inFile("student.txt");
string name;
int age;
inFile &gt;&gt; name &gt;&gt; age;  // 类似cin的用法
cout &lt;&lt; name &lt;&lt; " " &lt;&lt; age;</pre>

                <h3>💡 文件操作的最佳实践</h3>
                <ul>
                    <li>操作前检查<code>is_open()</code>确保文件成功打开</li>
                    <li>用完后调用<code>close()</code>释放资源(虽然对象销毁时会自动关闭，但显式关闭更规范)</li>
                    <li>用<code>getline()</code>读取整行，用<code>&gt;&gt;</code>读取按空格分隔的单个数据</li>
                </ul>

                <h3>⚠️ 常见错误</h3>
                <pre>ofstream outFile("data.txt");
outFile &lt;&lt; "内容";
// 忘记close()，虽然通常不会立即出问题，但是不规范的做法</pre>
            `
        },
        quiz: [
            { question: "写入文件应该使用哪种流类型？", options: ["ifstream", "ofstream", "cin", "cout"], correctIndex: 1, explanation: "ofstream(output file stream)专门用于向文件写入数据" },
            { question: "使用文件流前，应该检查什么？", options: ["文件大小", "is_open()是否成功打开", "系统内存", "文件权限设置"], correctIndex: 1, explanation: "打开文件可能因为路径错误等原因失败，应该先检查is_open()确保成功" },
            { question: "getline()和>>读取文件的区别是什么？", options: ["没有区别", "getline读取整行，>>按空格分隔读取", "getline更快", ">>只能用于数字"], correctIndex: 1, explanation: "getline获取一整行(包括空格)，>>则以空白符为分隔符读取单个数据" }
        ],
        code: {
            desc: "创建文件写入'Learning C++'，然后读取该文件并输出内容",
            template: `#include <iostream>
#include <fstream>
using namespace std;
int main() {
    ___
    
    string content;
    ifstream inFile("test.txt");
    getline(inFile, content);
    cout << content << endl;
    
    return 0;
}`,
            checkOutput: (output) => output.trim() === "Learning C++",
            hint: "试试: ofstream outFile(\"test.txt\"); outFile << \"Learning C++\" << endl; outFile.close();",
            expectedOutput: "Learning C++",
            localValidate: (code) => {
                if (code.includes('___')) return { pass: false, err: '还有空白没有填写哦！' };
                const hasOfstream = /ofstream/.test(code);
                if (!hasOfstream) return { pass: false, err: '需要用 ofstream 写入文件' };
                const hasClose = /\.close\(\)/.test(code);
                if (!hasClose) return { pass: false, err: '记得用完后调用 close() 关闭文件' };
                return { pass: true, expectedOutput: "Learning C++\n" };
            }
        }
    }
]; // 第七章结束(无BOSS关，作为选修进阶内容)
