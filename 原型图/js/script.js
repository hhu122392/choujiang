// 状态管理
const state = {
    hasJoined: false,
    isEnded: false
};

// DOM 元素
const drawBtn = document.getElementById('draw-action-btn');
const debugStatus = document.getElementById('debug-status');

// 参与抽奖逻辑
function handleDraw() {
    if (state.hasJoined) return;

    // 模拟API请求延迟
    drawBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        state.hasJoined = true;
        updateUI();
        drawBtn.style.transform = 'scale(1)';
        alert('参与成功！');
    }, 200);
}

// 更新 UI 显示
function updateUI() {
    const btnText = drawBtn.querySelector('.btn-text');
    const btnSub = drawBtn.querySelector('.btn-sub');

    if (state.hasJoined) {
        drawBtn.style.backgroundColor = '#5cb85c';
        // 绿色表示已参与
        btnText.textContent = '待开奖';
        btnSub.textContent = '已参与';
        debugStatus.textContent = '已参与';
    } else {
        drawBtn.style.backgroundColor = '#d9534f';
        // 红色表示未参与
        btnText.textContent = '参与抽奖';
        btnSub.textContent = '免费参与';
        debugStatus.textContent = '未参与';
    }
}

// Debug 面板逻辑
function toggleDebug() {
    const content = document.getElementById('debug-content');
    content.classList.toggle('active');
}

function setDebugState(type) {
    if (type === 'joined') {
        state.hasJoined = true;
    } else if (type === 'default') {
        state.hasJoined = false;
    }
    updateUI();
}

// 初始化倒计时模拟
setInterval(() => {
    // 这里仅做简单的静态倒计时演示
    const timer = document.getElementById('countdown-timer');
    // 实际开发需计算时间差
}, 1000);
