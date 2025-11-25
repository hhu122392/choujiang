/**
 * Debug Panel Logic
 * Handles state simulation and debug controls
 */
(function () {
    // 1. Initialize State from LocalStorage
    const DEFAULT_STATE = {
        userStatus: 'guest', // guest, logged_in, joined, winner, loser
        eventStatus: 'ongoing', // not_started, ongoing, ended
    };

    let currentState = JSON.parse(localStorage.getItem('DEBUG_STATE')) || DEFAULT_STATE;

    // 2. Expose to Global Scope
    window.DEBUG_CONFIG = currentState;

    // 3. Render Debug Panel
    function renderPanel() {
        const panel = document.createElement('div');
        panel.id = 'debug-panel';
        panel.innerHTML = `
            <h4 id="debug-header">
                Debug Control 
                <span class="debug-toggle-icon">▼</span>
            </h4>
            
            <div class="debug-content">
                <div class="debug-section">
                    <span class="debug-label">User Status</span>
                    <div class="debug-actions">
                        ${renderBtn('userStatus', 'guest', 'Guest')}
                        ${renderBtn('userStatus', 'logged_in', 'User')}
                        ${renderBtn('userStatus', 'joined', 'Joined')}
                        ${renderBtn('userStatus', 'winner', 'Win')}
                    </div>
                </div>

                <div class="debug-section">
                    <span class="debug-label">Event Status</span>
                    <div class="debug-actions">
                        ${renderBtn('eventStatus', 'not_started', 'Wait')}
                        ${renderBtn('eventStatus', 'ongoing', 'Live')}
                        ${renderBtn('eventStatus', 'ended', 'End')}
                    </div>
                </div>

                <div class="debug-section">
                    <span class="debug-label">Actions</span>
                    <div class="debug-actions">
                        <button class="debug-btn danger" id="btn-reset">Reset All</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(panel);

        // Event Listeners
        document.getElementById('debug-header').addEventListener('click', () => {
            panel.classList.toggle('open');
        });

        panel.querySelectorAll('[data-key]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const key = e.target.dataset.key;
                const value = e.target.dataset.value;
                updateState(key, value);
            });
        });

        document.getElementById('btn-reset').addEventListener('click', () => {
            localStorage.removeItem('DEBUG_STATE');
            location.reload();
        });
    }

    function renderBtn(key, value, label) {
        const isActive = currentState[key] === value;
        return `<button class="debug-btn ${isActive ? 'active' : ''}" data-key="${key}" data-value="${value}">${label}</button>`;
    }

    function updateState(key, value) {
        currentState[key] = value;
        localStorage.setItem('DEBUG_STATE', JSON.stringify(currentState));
        location.reload();
    }

    // Initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderPanel);
    } else {
        renderPanel();
    }
})();
