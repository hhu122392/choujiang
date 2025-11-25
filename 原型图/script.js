/**
 * Lottery Tool Prototype - Main Script
 * Task 2.4 Version (Before Activity Description)
 */

// ========================================
// MOCK Configuration
// ========================================

const MOCK_CONFIG = {
    initiator: {
        name: "科技数码专卖店",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    },
    menuItems: [
        { icon: "🏠", label: "首页" },
        { icon: "🎁", label: "我的奖品", badge: "2" },
        { icon: "📋", label: "参与记录" },
        { icon: "⚙️", label: "设置" }
    ],
    bannerImages: [
        "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop"
    ],
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000).getTime(), // 2 days 14h from now
    marqueeUsers: [
        { name: "Alice", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice" },
        { name: "Bob", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
        { name: "Charlie", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie" },
        { name: "David", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
        { name: "Eve", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eve" }
    ]
};

// Apply Debug Configuration
if (window.DEBUG_CONFIG) {
    if (window.DEBUG_CONFIG.eventStatus === 'not_started') {
        MOCK_CONFIG.endTime = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).getTime(); // 7 days from now
    } else if (window.DEBUG_CONFIG.eventStatus === 'ended') {
        MOCK_CONFIG.endTime = new Date(Date.now() - 1000).getTime(); // Already ended
    } else {
        // Default fallback
        MOCK_CONFIG.endTime = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000).getTime();
    }
}

// ========================================
// Initialize Application
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Lottery Tool Prototype Initialized');

    // Initialize Components
    initNavigation();
    initBanner();
    initCountdown();
    initTasks();
});

// ========================================
// Navigation & Sidebar
// ========================================

/**
 * Initialize Top Navigation & Menu
 */
function initNavigation() {
    console.log('Navigation initialized');

    // 1. Render Organizer Info
    const avatarImg = document.getElementById('organizer-avatar-img');
    const nameEl = document.getElementById('organizer-name');

    if (avatarImg && nameEl) {
        avatarImg.src = MOCK_CONFIG.initiator.avatar;
        nameEl.textContent = MOCK_CONFIG.initiator.name;
    }

    // 2. Render Sidebar Menu
    const menuContainer = document.getElementById('sidebar-menu');
    if (menuContainer) {
        menuContainer.innerHTML = MOCK_CONFIG.menuItems.map(item => `
            <div class="menu-item">
                <span class="menu-icon">${item.icon}</span>
                <span>${item.label}</span>
                ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
            </div>
        `).join('');
    }

    // 2.1 Handle Debug User Status
    if (window.DEBUG_CONFIG && window.DEBUG_CONFIG.userStatus !== 'guest') {
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        if (userAvatar && userName) {
            userAvatar.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=User123";
            userName.textContent = "测试用户";
            const subText = userName.nextElementSibling;
            if (subText) subText.textContent = "ID: 888888";
        }
    }

    // 3. Sidebar Toggle Logic
    const btnMenu = document.getElementById('btn-menu');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    function toggleSidebar(show) {
        if (show) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (btnMenu) {
        btnMenu.addEventListener('click', () => toggleSidebar(true));
    }

    if (overlay) {
        overlay.addEventListener('click', () => toggleSidebar(false));
    }

    // 4. Subscribe Button Logic
    const btnSubscribe = document.getElementById('btn-subscribe');
    if (btnSubscribe) {
        if (!('Notification' in window)) {
            btnSubscribe.style.display = 'none';
        } else if (Notification.permission === 'granted') {
            setSubscribedState(btnSubscribe);
        }

        btnSubscribe.addEventListener('click', () => {
            if (Notification.permission === 'granted') return;

            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    setSubscribedState(btnSubscribe);
                    alert('订阅成功! 开奖结果将第一时间通知您。');
                }
            });
        });
    }
}

function setSubscribedState(btn) {
    btn.textContent = '已订阅';
    btn.classList.add('subscribed');
}

// ========================================
// Banner Carousel & Marquee
// ========================================

/**
 * Initialize Banner Carousel & Marquee
 */
function initBanner() {
    const container = document.getElementById('banner-carousel');
    if (!container) return;

    // Render Slides
    container.innerHTML = MOCK_CONFIG.bannerImages.map((src, index) => `
        <div class="carousel-slide ${index === 0 ? 'active' : ''}">
            <img src="${src}" alt="Banner ${index + 1}">
        </div>
    `).join('');

    // Auto Play
    let currentIndex = 0;
    const slides = container.querySelectorAll('.carousel-slide');

    if (slides.length > 1) {
        setInterval(() => {
            slides[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.add('active');
        }, 5000); // 5 seconds
    }

    // Initialize Marquee
    initMarquee();
}

function initMarquee() {
    const marqueeEl = document.getElementById('marquee-overlay');
    if (!marqueeEl) return;

    const users = MOCK_CONFIG.marqueeUsers;
    let userIndex = 0;

    function updateMarquee() {
        const user = users[userIndex];

        // Slide Out
        marqueeEl.classList.add('slide-out');

        setTimeout(() => {
            // Update Content
            marqueeEl.innerHTML = `
                <img src="${user.avatar}" class="marquee-avatar">
                <span class="marquee-text">${user.name} 参与了抽奖</span>
            `;

            // Reset position (invisible)
            marqueeEl.classList.remove('slide-out');
            marqueeEl.classList.add('slide-in');

            // Slide In
            requestAnimationFrame(() => {
                marqueeEl.classList.remove('slide-in');
            });

            userIndex = (userIndex + 1) % users.length;
        }, 300); // Wait for slide out animation
    }

    // Initial Render
    updateMarquee();

    // Interval
    setInterval(updateMarquee, 4000);
}

// ========================================
// Countdown Timer
// ========================================

/**
 * Initialize Countdown Timer
 */
function initCountdown() {
    const timerEl = document.getElementById('countdown-timer');
    if (!timerEl) return;

    function updateTimer() {
        const now = Date.now();
        const diff = MOCK_CONFIG.endTime - now;

        if (diff <= 0) {
            timerEl.textContent = "00d 00h 00m 00s";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        timerEl.textContent = `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// ========================================
// Task List
// ========================================

/**
 * Initialize Task List Logic
 */
function initTasks() {
    // Placeholder for future task logic
    console.log('Tasks initialized');
}
