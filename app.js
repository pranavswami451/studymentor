// AetherStudy - Core JavaScript Logic

// ----------------- STATE & STORAGE MANAGEMENT -----------------
const DEFAULT_STATE = {
    tasks: [],
    decks: [
        {
            id: 'deck-default-1',
            name: 'Web Dev Essentials',
            description: 'Core concepts of CSS Grid, JavaScript closures, and Web APIs.',
            cards: [
                { front: 'What is a Closure in JavaScript?', back: 'A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment).' },
                { front: 'Explain CSS Box-Sizing: Border-Box', back: 'It includes padding and border in the element\'s total width and height, making layout sizing much easier.' },
                { front: 'What is the purpose of LocalStorage?', back: 'It allows web applications to store key-value pairs in a web browser with no expiration date.' }
            ]
        }
    ],
    quizzes: [
        {
            id: 'quiz-default-1',
            title: 'Web Dev & JS Foundations Challenge',
            description: 'Test your understanding of modern web standards, HTML5 APIs, CSS layouts, and core JavaScript concepts.',
            timeLimit: 10, // 10 minutes
            questions: [
                {
                    question: 'Which HTML5 element is used to display self-contained content like illustrations, diagrams, or photos?',
                    options: ['<section>', '<article>', '<figure>', '<aside>'],
                    correct: 2,
                    explanation: 'The <figure> tag specifies self-contained content, often with a caption (<figcaption>).'
                },
                {
                    question: 'What is the correct value of box-sizing to make width and height include padding and borders?',
                    options: ['content-box', 'border-box', 'padding-box', 'fill-box'],
                    correct: 1,
                    explanation: 'border-box ensures padding and borders are included in the element\'s declared width/height.'
                },
                {
                    question: 'Which of the following describes JavaScript Closures correctly?',
                    options: [
                        'A function inside an object that can only access object variables.',
                        'The bundle of a function and its surrounding lexical environment reference.',
                        'An active network connection to external database tables.',
                        'A mechanism that immediately destroys unused variables.'
                    ],
                    correct: 1,
                    explanation: 'A closure gives a nested function access to its outer scope even after the outer function has returned.'
                },
                {
                    question: 'What is the difference between "==" and "===" in JavaScript?',
                    options: [
                        '== compares types only; === compares value only.',
                        '== performs type coercion before comparing; === compares value and type strictly.',
                        '== is used for assignment; === is used for equivalence.',
                        'There is no difference between them.'
                    ],
                    correct: 1,
                    explanation: '== compares for equality after doing necessary type conversions, whereas === checks value and type strictly.'
                },
                {
                    question: 'Which method is used to add one or more elements to the end of an array and return the new length?',
                    options: ['shift()', 'unshift()', 'push()', 'pop()'],
                    correct: 2,
                    explanation: 'push() appends items to the end. unshift() adds items to the start.'
                },
                {
                    question: 'Which Web API is used to execute background scripts without blocking the user interface?',
                    options: ['Web Workers API', 'Fetch API', 'History API', 'Canvas API'],
                    correct: 0,
                    explanation: 'Web Workers run scripts in background threads, enabling heavy processing without freezing the UI page.'
                },
                {
                    question: 'How do you prevent a form from submitting and refreshing the page when a submit button is clicked?',
                    options: [
                        'event.stopImmediatePropagation()',
                        'event.stopPropagation()',
                        'event.preventDefault()',
                        'return false;'
                    ],
                    correct: 2,
                    explanation: 'event.preventDefault() cancels the default browser action (such as form submission reloading the browser).'
                },
                {
                    question: 'What does the "defer" attribute do in a <script> tag?',
                    options: [
                        'Loads script synchronously, halting HTML parsing.',
                        'Downloads script in parallel and executes it after HTML parsing completes.',
                        'Delays script download until user hovers on page.',
                        'Runs script inside a sandboxed secure context.'
                    ],
                    correct: 1,
                    explanation: 'defer downloads the file asynchronously and waits for the HTML parser to finish before executing.'
                },
                {
                    question: 'In CSS Flexbox, which property aligns flex items along the main axis?',
                    options: ['align-items', 'justify-content', 'align-content', 'flex-direction'],
                    correct: 1,
                    explanation: 'justify-content aligns items on the main axis. align-items aligns them on the cross axis.'
                },
                {
                    question: 'Which Promise method runs when a promise is successfully resolved?',
                    options: ['.catch()', '.finally()', '.then()', '.resolve()'],
                    correct: 2,
                    explanation: '.then() registers callbacks for successful resolution, whereas .catch() handles rejections.'
                }
            ]
        }
    ],
    timer: {
        focusDur: 25,
        shortDur: 5,
        longDur: 15,
        currentMode: 'focus', // focus, shortBreak, longBreak
        timeRemaining: 1500, // 25 * 60
        cyclesCompleted: 0
    },
    studyLogs: {
        totalMinutes: 0,
        weeklyMinutes: [0, 0, 0, 0, 0, 0, 0], // Sun - Sat
        quizHistory: [] // { quizId, quizTitle, score, total, date }
    },
    settings: {
        audioEnabled: true,
        ambientVol: 50,
        reminderTime: '20:00',
        notificationsEnabled: false
    }
};

let state = JSON.parse(localStorage.getItem('aetherstudy_state')) || JSON.parse(JSON.stringify(DEFAULT_STATE));

function saveStateToStorage() {
    localStorage.setItem('aetherstudy_state', JSON.stringify(state));
}

// ----------------- MOTIVATIONAL QUOTES SEED -----------------
const MOTIVATIONAL_QUOTES = [
    { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
    { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Focus is a muscle, and you build it by using it.", author: "Deep Work" },
    { text: "Do not wait; the time will never be 'just right.' Start where you stand.", author: "Napoleon Hill" },
    { text: "Mastery is not a function of genius or talent, but one of intense focus.", author: "Robert Greene" }
];

// ----------------- APP INITIALIZATION & NAVIGATION -----------------
document.addEventListener('DOMContentLoaded', () => {
    // Inject custom CSS background grid for decoration (Aesthetics)
    const decor = document.createElement('div');
    decor.className = 'grid-decor';
    decor.innerHTML = `
        <div class="glow-orb orb-1"></div>
        <div class="glow-orb orb-2"></div>
    `;
    document.body.prepend(decor);
    
    // Setup Navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view-section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetView = btn.dataset.view;
            
            navButtons.forEach(b => b.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));

            btn.classList.add('active');
            const targetEl = document.getElementById(`${targetView}-view`);
            if (targetEl) targetEl.classList.add('active');

            // Trigger view specific rendering
            if (targetView === 'dashboard') {
                renderDashboard();
            } else if (targetView === 'tasks') {
                renderTasks();
            } else if (targetView === 'pomodoro') {
                updateTimerUI();
                populateTaskLinkDropdown();
            } else if (targetView === 'flashcards') {
                renderDecks();
            } else if (targetView === 'quizzes') {
                renderQuizzes();
            } else if (targetView === 'settings') {
                renderSettings();
            }
        });
    });

    // Header date display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('header-date').innerText = new Date().toLocaleDateString('en-US', dateOptions);

    // Initial triggers
    lucide.createIcons();
    initThemeOrbsStyles();
    initAnalyticsChart();
    renderDashboard();
    initQuickAddTask();
    initNotificationCenter();
    
    // Start interval checking for daily notifications
    setInterval(checkDailyReminder, 60000); 
    
    // Register settings event handlers
    initSettingsHandlers();
    
    // Core Modals generic dismiss
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
});

// Styling extra glows dynamically
function initThemeOrbsStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        .grid-decor {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            overflow: hidden;
            z-index: 0;
        }
        .glow-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(120px);
            opacity: 0.12;
            mix-blend-mode: screen;
        }
        .orb-1 {
            width: 400px;
            height: 400px;
            background: var(--primary);
            top: -100px;
            right: 10%;
        }
        .orb-2 {
            width: 500px;
            height: 500px;
            background: var(--accent-cyan);
            bottom: -150px;
            left: 5%;
        }
    `;
    document.head.appendChild(style);
}

// ----------------- TOAST / IN-APP NOTIFICATIONS -----------------
function showToast(title, message, isCyan = false) {
    const toast = document.getElementById('app-toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg = document.getElementById('toast-message');
    const iconBox = document.getElementById('toast-icon-box');

    toastTitle.innerText = title;
    toastMsg.innerText = message;
    
    if (isCyan) {
        toast.style.borderLeftColor = 'var(--accent-cyan)';
        iconBox.style.color = 'var(--accent-cyan)';
        iconBox.style.background = 'rgba(6, 182, 212, 0.12)';
        iconBox.innerHTML = '<i data-lucide="check-circle-2"></i>';
    } else {
        toast.style.borderLeftColor = 'var(--primary)';
        iconBox.style.color = 'var(--primary)';
        iconBox.style.background = 'rgba(147, 51, 234, 0.12)';
        iconBox.innerHTML = '<i data-lucide="bell"></i>';
    }
    lucide.createIcons({ attrs: { class: 'lucide-icon-toast' } });

    toast.classList.remove('hidden');
    
    // Auto dismiss after 4 seconds
    const dismissTimer = setTimeout(dismissToast, 4000);
    
    document.getElementById('toast-close-btn').onclick = () => {
        clearTimeout(dismissTimer);
        dismissToast();
    };
}

function dismissToast() {
    const toast = document.getElementById('app-toast');
    toast.classList.add('hidden');
}

// ----------------- BROWSER DESKTOP NOTIFICATIONS -----------------
function triggerDesktopNotification(title, message) {
    if (state.settings.notificationsEnabled && Notification.permission === "granted") {
        new Notification(title, {
            body: message,
            icon: "https://cdn-icons-png.flaticon.com/512/3254/3254050.png"
        });
    }
}

// Check if daily study reminder time is met
let lastCheckedReminderDate = null;
function checkDailyReminder() {
    const now = new Date();
    const timeString = now.toTimeString().substring(0, 5); // HH:MM
    const todayString = now.toDateString();

    if (timeString === state.settings.reminderTime && lastCheckedReminderDate !== todayString) {
        lastCheckedReminderDate = todayString;
        const msg = "Time to level up your knowledge! Dive back into your study sessions and tasks.";
        showToast("Daily Study Reminder", msg);
        triggerDesktopNotification("Study Call!", msg);
        
        // Ring custom reminder chime if audio enabled
        if (state.settings.audioEnabled) {
            playAlertChime();
        }
    }
}

// ----------------- DASHBOARD VIEW CONTROLLER -----------------
let studyChartInstance = null;

function initAnalyticsChart() {
    const ctx = document.getElementById('weeklyStudyChart').getContext('2d');
    
    // Custom gradient for Chart bars
    const gradient = ctx.createLinearGradient(0, 0, 0, 240);
    gradient.addColorStop(0, 'rgba(147, 51, 234, 0.85)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.15)');

    const data = {
        labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
            label: 'Minutes Focused',
            data: state.studyLogs.weeklyMinutes,
            backgroundColor: gradient,
            borderColor: 'rgba(147, 51, 234, 1)',
            borderWidth: 1,
            borderRadius: 6,
            hoverBackgroundColor: 'rgba(6, 182, 212, 0.8)'
        }]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8', font: { family: 'Outfit' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.04)' },
                    ticks: { color: '#94a3b8', font: { family: 'Outfit' } },
                    beginAtZero: true
                }
            }
        }
    };
    
    studyChartInstance = new Chart(ctx, config);
}

function updateAnalyticsChart() {
    if (studyChartInstance) {
        studyChartInstance.data.datasets[0].data = state.studyLogs.weeklyMinutes;
        studyChartInstance.update();
    }
}

function renderDashboard() {
    // 1. Update general stats
    document.getElementById('stat-study-time').innerText = `${state.studyLogs.totalMinutes}m`;
    document.getElementById('stat-study-sessions').innerText = `${state.timer.cyclesCompleted} completed cycles`;

    // Tasks Completed Stats
    const completedTasks = state.tasks.filter(t => t.completed).length;
    const totalTasks = state.tasks.length;
    document.getElementById('stat-tasks-done').innerText = `${completedTasks}/${totalTasks}`;
    const pct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    document.getElementById('stat-tasks-pct').innerText = `${pct}% completion rate`;

    // Quiz scores averages
    const quizHist = state.studyLogs.quizHistory || [];
    if (quizHist.length > 0) {
        const totalPct = quizHist.reduce((acc, q) => acc + (q.score / q.total), 0);
        const avgPct = Math.round((totalPct / quizHist.length) * 100);
        document.getElementById('stat-quiz-score').innerText = `${avgPct}%`;
        document.getElementById('stat-quizzes-taken').innerText = `${quizHist.length} challenges taken`;
    } else {
        document.getElementById('stat-quiz-score').innerText = 'N/A';
        document.getElementById('stat-quizzes-taken').innerText = '0 quizzes taken';
    }

    // Flashcard mastery count
    // Calculated as total flashcards inside all decks
    const totalCards = state.decks.reduce((acc, d) => acc + d.cards.length, 0);
    document.getElementById('stat-cards-count').innerText = `${totalCards} cards available`;
    
    // Retrieve card reviews (count is persisted or simple calculation)
    const cardReviews = parseInt(localStorage.getItem('aetherstudy_card_reviews') || '0');
    document.getElementById('stat-flashcards-mastered').innerText = cardReviews;

    // 2. Today's high priority list
    const tasksWidget = document.getElementById('dashboard-today-tasks');
    tasksWidget.innerHTML = '';
    
    // Sort and filter tasks (top 4 incomplete priority items)
    const incompleteTasks = state.tasks
        .filter(t => !t.completed)
        .sort((a, b) => {
            const priorities = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return priorities[b.priority] - priorities[a.priority];
        })
        .slice(0, 4);

    if (incompleteTasks.length === 0) {
        tasksWidget.innerHTML = `
            <div class="no-task-linked" style="border: none;">
                <i data-lucide="info"></i>
                <p>No pending targets for today. Enjoy focus or add tasks in Study Planner!</p>
            </div>
        `;
    } else {
        incompleteTasks.forEach(task => {
            const row = document.createElement('div');
            row.className = 'widget-task-item';
            
            const prioClass = `tag-${task.priority.toLowerCase()}`;
            
            row.innerHTML = `
                <div class="task-item-left">
                    <span class="badge-tag ${prioClass}">${task.priority}</span>
                    <span class="widget-task-title">${escapeHTML(task.title)}</span>
                </div>
                <div class="task-item-right flex-between" style="gap: 10px;">
                    <span class="stat-subtext">${task.category}</span>
                    <button class="circle-btn circle-btn-mini play-focus-link-btn" data-task-id="${task.id}" title="Focus on this task">
                        <i data-lucide="play" style="width: 12px; height: 12px;"></i>
                    </button>
                </div>
            `;
            tasksWidget.appendChild(row);
        });

        // Add task focus quick listeners
        tasksWidget.querySelectorAll('.play-focus-link-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = btn.dataset.taskId;
                // Link task
                state.timer.linkedTaskId = taskId;
                saveStateToStorage();
                
                // Route to Pomodoro timer
                document.querySelector('.nav-btn[data-view="pomodoro"]').click();
            });
        });
    }

    // 3. Motivational quote
    renderQuote(false);

    // 4. Update the analytical activity graph
    updateAnalyticsChart();
    
    // Setup Navigation hooks on widgets
    document.getElementById('dashboard-to-tasks-btn').onclick = () => {
        document.querySelector('.nav-btn[data-view="tasks"]').click();
    };
    document.getElementById('dashboard-to-timer-btn').onclick = () => {
        document.querySelector('.nav-btn[data-view="pomodoro"]').click();
    };
    document.getElementById('refresh-quote-btn').onclick = () => renderQuote(true);

    lucide.createIcons();
}

function renderQuote(shuffle = false) {
    const savedQuote = JSON.parse(localStorage.getItem('aetherstudy_quote')) || MOTIVATIONAL_QUOTES[0];
    let quote = savedQuote;
    
    if (shuffle) {
        const filtered = MOTIVATIONAL_QUOTES.filter(q => q.text !== savedQuote.text);
        quote = filtered[Math.floor(Math.random() * filtered.length)];
        localStorage.setItem('aetherstudy_quote', JSON.stringify(quote));
    }
    
    document.getElementById('quote-content').innerText = `"${quote.text}"`;
    document.getElementById('quote-author').innerText = `— ${quote.author}`;
}

// ----------------- TODO / TASK LIST MODULE -----------------
const taskModal = document.getElementById('task-modal');
const taskForm = document.getElementById('task-form');

function initQuickAddTask() {
    const qBtn = document.getElementById('quick-add-task-btn');
    const aBtn = document.getElementById('add-task-view-btn');
    const cancelBtn = document.getElementById('task-modal-cancel');
    const closeBtn = document.getElementById('task-modal-close');

    const openModal = () => {
        // Reset form
        taskForm.reset();
        document.getElementById('task-edit-id').value = '';
        document.getElementById('task-modal-title').innerText = 'New Study Target';
        document.getElementById('task-modal-submit').innerText = 'Register Task';
        
        // Set today's date as default due date
        const today = new Date().toISOString().substring(0, 10);
        document.getElementById('task-due-date').value = today;
        
        taskModal.classList.add('active');
    };

    if (qBtn) qBtn.onclick = openModal;
    if (aBtn) aBtn.onclick = openModal;
    
    cancelBtn.onclick = () => taskModal.classList.remove('active');
    closeBtn.onclick = () => taskModal.classList.remove('active');

    // Filter Listeners
    document.getElementById('task-filter-category').onchange = renderTasks;
    document.getElementById('task-filter-status').onchange = renderTasks;

    // Form Submission
    taskForm.onsubmit = (e) => {
        e.preventDefault();
        
        const taskId = document.getElementById('task-edit-id').value;
        const title = document.getElementById('task-title').value;
        const category = document.getElementById('task-category').value;
        const priority = document.getElementById('task-priority').value;
        const pomodoros = parseInt(document.getElementById('task-pomodoros').value);
        const dueDate = document.getElementById('task-due-date').value;

        if (taskId) {
            // Edit mode
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                task.title = title;
                task.category = category;
                task.priority = priority;
                task.estPomodoros = pomodoros;
                task.dueDate = dueDate;
                showToast("Task Updated", `Successfully modified "${title}"`, true);
            }
        } else {
            // New mode
            const newTask = {
                id: 'task-' + Date.now(),
                title,
                category,
                priority,
                estPomodoros: pomodoros,
                completedPomodoros: 0,
                dueDate,
                completed: false
            };
            state.tasks.push(newTask);
            showToast("Task Created", `Successfully scheduled "${title}"`, true);
        }

        saveStateToStorage();
        taskModal.classList.remove('active');
        
        // Refresh whichever view is currently active
        const activeNav = document.querySelector('.nav-btn.active').dataset.view;
        if (activeNav === 'dashboard') {
            renderDashboard();
        } else {
            renderTasks();
        }
    };
}

function renderTasks() {
    const listContainer = document.getElementById('tasks-list-container');
    listContainer.innerHTML = '';

    const catFilter = document.getElementById('task-filter-category').value;
    const statusFilter = document.getElementById('task-filter-status').value;

    // Filtering tasks
    const filteredTasks = state.tasks.filter(task => {
        const matchesCat = (catFilter === 'all' || task.category === catFilter);
        const matchesStatus = (statusFilter === 'all' || 
            (statusFilter === 'completed' && task.completed) || 
            (statusFilter === 'pending' && !task.completed));
        return matchesCat && matchesStatus;
    });

    // Update Planner Progress Bar
    const completedTasks = state.tasks.filter(t => t.completed).length;
    const totalTasks = state.tasks.length;
    const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    document.getElementById('planner-progress-percentage').innerText = `${progressPct}% (${completedTasks} of ${totalTasks} targets)`;
    document.getElementById('planner-progress-fill').style.width = `${progressPct}%`;

    if (filteredTasks.length === 0) {
        listContainer.innerHTML = `
            <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
                <i data-lucide="check-square" style="width: 48px; height: 48px; margin-bottom: 12px; color: var(--text-muted);"></i>
                <p>No study tasks matched your search filters. Add one above to get organized!</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    filteredTasks.forEach(task => {
        const card = document.createElement('div');
        const prioClass = task.priority.toLowerCase();
        
        card.className = `glass-card task-card ${prioClass}-prio ${task.completed ? 'is-completed' : ''}`;
        
        // Priority tag styling
        const prioTagClass = `tag-${prioClass}`;
        
        card.innerHTML = `
            <div class="task-card-header">
                <span class="task-card-cat">${task.category}</span>
                <div class="task-card-actions">
                    <button class="task-action-icon-btn edit-task-btn" data-task-id="${task.id}" title="Edit Target">
                        <i data-lucide="edit-3"></i>
                    </button>
                    <button class="task-action-icon-btn delete-task-btn" data-task-id="${task.id}" title="Delete Target">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
            
            <h4 class="task-card-title ${task.completed ? 'completed' : ''}">${escapeHTML(task.title)}</h4>
            
            <div class="task-card-details">
                <div class="task-card-detail-item">
                    <i data-lucide="calendar"></i>
                    <span>Due: ${formatDate(task.dueDate)}</span>
                </div>
                <div class="task-card-detail-item">
                    <i data-lucide="flame"></i>
                    <span>Focus Sessions: ${task.completedPomodoros} / ${task.estPomodoros} cycles</span>
                </div>
            </div>

            <div class="task-card-footer">
                <label class="task-card-checkbox-label">
                    <input type="checkbox" class="task-checkbox-input toggle-status-btn" data-task-id="${task.id}" ${task.completed ? 'checked' : ''}>
                    <span class="checkbox-custom"></span>
                    <span>Done</span>
                </label>
                ${!task.completed ? `
                    <button class="task-focus-btn select-task-focus-btn" data-task-id="${task.id}">
                        <i data-lucide="play"></i> Focus
                    </button>
                ` : ''}
            </div>
        `;
        listContainer.appendChild(card);
    });

    // Wire up events
    listContainer.querySelectorAll('.toggle-status-btn').forEach(input => {
        input.addEventListener('change', () => {
            const taskId = input.dataset.taskId;
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = input.checked;
                saveStateToStorage();
                renderTasks();
                showToast("Planner Sync", `"${task.title}" marked as ${task.completed ? 'Completed' : 'Pending'}`, true);
            }
        });
    });

    listContainer.querySelectorAll('.select-task-focus-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const taskId = btn.dataset.taskId;
            state.timer.linkedTaskId = taskId;
            saveStateToStorage();
            // Go to timer
            document.querySelector('.nav-btn[data-view="pomodoro"]').click();
        });
    });

    listContainer.querySelectorAll('.edit-task-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const taskId = btn.dataset.taskId;
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                // Populate edit values
                document.getElementById('task-edit-id').value = task.id;
                document.getElementById('task-title').value = task.title;
                document.getElementById('task-category').value = task.category;
                document.getElementById('task-priority').value = task.priority;
                document.getElementById('task-pomodoros').value = task.estPomodoros;
                document.getElementById('task-due-date').value = task.dueDate;
                
                document.getElementById('task-modal-title').innerText = 'Modify Study Target';
                document.getElementById('task-modal-submit').innerText = 'Save Changes';
                taskModal.classList.add('active');
            }
        });
    });

    listContainer.querySelectorAll('.delete-task-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const taskId = btn.dataset.taskId;
            const task = state.tasks.find(t => t.id === taskId);
            if (task && confirm(`Delete study task "${task.title}"?`)) {
                state.tasks = state.tasks.filter(t => t.id !== taskId);
                if (state.timer.linkedTaskId === taskId) {
                    state.timer.linkedTaskId = null;
                }
                saveStateToStorage();
                renderTasks();
                showToast("Task Erased", "Target successfully deleted", false);
            }
        });
    });

    lucide.createIcons();
}

// ----------------- POMODORO TIMER MODULE -----------------
let timerInterval = null;
let isTimerRunning = false;

// Audio synth context and noise variables
let audioCtx = null;
let noiseNode = null;
let noiseGainNode = null;

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Sound synthesized - Beep alert
function playAlertChime() {
    try {
        initAudioContext();
        if (!state.settings.audioEnabled) return;
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, audioCtx.currentTime); // E5 note
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        
        osc.start();
        
        // Double pulse chime
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        
        setTimeout(() => {
            osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
            gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
        }, 150);
        
        osc.stop(audioCtx.currentTime + 0.6);
    } catch(err) {
        console.error("Web Audio synth alert issue: ", err);
    }
}

// Ambient Noise Generator
function updateAmbientNoise() {
    try {
        if (!isTimerRunning) {
            stopAmbientNoise();
            return;
        }

        const scape = document.getElementById('timer-audio-scape').value;
        if (scape === 'none') {
            stopAmbientNoise();
            return;
        }

        initAudioContext();
        if (!state.settings.audioEnabled) return;

        // Stop current noise node if running
        stopAmbientNoise();

        const bufferSize = 2 * audioCtx.sampleRate;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        let lastOut = 0.0;
        
        // Synthesize noise signals programmatically (White / Pink Noise)
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            if (scape === 'whiteNoise') {
                output[i] = white;
            } else if (scape === 'pinkNoise') {
                // Pink noise pinking filter approximation
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
            } else {
                output[i] = 0; // Empty (ticking is synthetic pulse on ticks)
            }
        }
        
        noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;
        
        noiseGainNode = audioCtx.createGain();
        
        const userVol = document.getElementById('settings-ambient-vol').value / 100;
        // Keep ambient noise extremely subtle and non-intrusive
        noiseGainNode.gain.setValueAtTime(userVol * 0.1, audioCtx.currentTime);
        
        noiseNode.connect(noiseGainNode);
        noiseGainNode.connect(audioCtx.destination);
        noiseNode.start();
    } catch (e) {
        console.error("Could not run ambient synth audio scape: ", e);
    }
}

function stopAmbientNoise() {
    if (noiseNode) {
        try {
            noiseNode.stop();
        } catch (e) {}
        noiseNode = null;
    }
    noiseGainNode = null;
}

// Tick Click Sound
function playTickClick() {
    try {
        if (!state.settings.audioEnabled) return;
        const scape = document.getElementById('timer-audio-scape').value;
        if (scape !== 'ticking') return;
        
        initAudioContext();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.03);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
    } catch(err) {}
}

function populateTaskLinkDropdown() {
    const selector = document.getElementById('task-link-selector');
    const linkedContainer = document.getElementById('linked-task-container');
    
    // Clear list
    selector.innerHTML = '<option value="">-- Choose Task --</option>';
    
    const incompleteTasks = state.tasks.filter(t => !t.completed);
    
    incompleteTasks.forEach(task => {
        const option = document.createElement('option');
        option.value = task.id;
        option.innerText = `[${task.category}] ${task.title}`;
        
        if (state.timer.linkedTaskId === task.id) {
            option.selected = true;
        }
        selector.appendChild(option);
    });

    // Render active linked task box
    const linkedTask = state.tasks.find(t => t.id === state.timer.linkedTaskId);
    
    if (linkedTask) {
        linkedContainer.innerHTML = `
            <div class="linked-task-active-box">
                <div>
                    <h5 class="linked-task-title">${escapeHTML(linkedTask.title)}</h5>
                    <span class="linked-task-meta">${linkedTask.category} • Target priority: ${linkedTask.priority}</span>
                </div>
                <button class="circle-btn" id="unlink-task-btn" title="Unlink Task" style="width: 28px; height: 28px;">
                    <i data-lucide="unlink" style="width: 12px; height: 12px;"></i>
                </button>
            </div>
        `;
        
        document.getElementById('unlink-task-btn').onclick = () => {
            state.timer.linkedTaskId = null;
            saveStateToStorage();
            populateTaskLinkDropdown();
        };
        lucide.createIcons();
    } else {
        linkedContainer.innerHTML = `
            <div class="no-task-linked">
                <i data-lucide="alert-circle"></i>
                <p>No active study task linked. Link one below to track focus intervals!</p>
            </div>
        `;
        lucide.createIcons();
    }
}

// Timer Config Settings Event listeners
function initSettingsHandlers() {
    const inputFocus = document.getElementById('input-focus-dur');
    const inputShort = document.getElementById('input-short-dur');
    const inputLong = document.getElementById('input-long-dur');
    const selectorSound = document.getElementById('timer-audio-scape');
    const testAudioBtn = document.getElementById('test-audio-btn');

    // Settings slider callbacks
    inputFocus.oninput = () => {
        document.getElementById('label-focus-dur').innerText = `${inputFocus.value} min`;
        state.timer.focusDur = parseInt(inputFocus.value);
        if (state.timer.currentMode === 'focus' && !isTimerRunning) {
            state.timer.timeRemaining = state.timer.focusDur * 60;
            updateTimerUI();
        }
        saveStateToStorage();
    };

    inputShort.oninput = () => {
        document.getElementById('label-short-dur').innerText = `${inputShort.value} min`;
        state.timer.shortDur = parseInt(inputShort.value);
        if (state.timer.currentMode === 'shortBreak' && !isTimerRunning) {
            state.timer.timeRemaining = state.timer.shortDur * 60;
            updateTimerUI();
        }
        saveStateToStorage();
    };

    inputLong.oninput = () => {
        document.getElementById('label-long-dur').innerText = `${inputLong.value} min`;
        state.timer.longDur = parseInt(inputLong.value);
        if (state.timer.currentMode === 'longBreak' && !isTimerRunning) {
            state.timer.timeRemaining = state.timer.longDur * 60;
            updateTimerUI();
        }
        saveStateToStorage();
    };

    selectorSound.onchange = () => {
        updateAmbientNoise();
    };

    testAudioBtn.onclick = () => {
        playAlertChime();
        showToast("Audio Test", "Synthesized study chime successfully triggered!", true);
    };

    // Link Task dropdown change handler
    document.getElementById('task-link-selector').onchange = (e) => {
        state.timer.linkedTaskId = e.target.value || null;
        saveStateToStorage();
        populateTaskLinkDropdown();
    };

    // Mode Buttons Listeners
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            switchTimerMode(mode);
        });
    });

    // Control triggers
    document.getElementById('timer-toggle-btn').onclick = toggleTimer;
    document.getElementById('timer-reset-btn').onclick = resetTimer;
    document.getElementById('timer-skip-btn').onclick = skipTimerCycle;
    
    // Mini clock widget bindings
    document.getElementById('mini-timer-play').onclick = toggleTimer;
    document.getElementById('mini-timer-reset').onclick = resetTimer;
}

function switchTimerMode(mode) {
    if (isTimerRunning) {
        if (!confirm("Study session in progress. Switch interval modes and reset current progress?")) {
            return;
        }
    }
    
    isTimerRunning = false;
    clearInterval(timerInterval);
    stopAmbientNoise();

    state.timer.currentMode = mode;
    
    // Set duration
    let minutes = state.timer.focusDur;
    if (mode === 'shortBreak') minutes = state.timer.shortDur;
    if (mode === 'longBreak') minutes = state.timer.longDur;

    state.timer.timeRemaining = minutes * 60;
    saveStateToStorage();
    
    // Update Mode active button UI
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    updateTimerUI();
    showToast("Focus Chamber Mode", `Switched to ${mode === 'focus' ? 'Study Focus' : 'Break'} interval`, true);
}

function updateTimerUI() {
    const minutes = Math.floor(state.timer.timeRemaining / 60);
    const seconds = state.timer.timeRemaining % 60;
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // Large dial text
    document.getElementById('timer-clock').innerText = timeStr;
    
    // Header page title timer
    document.title = `${timeStr} | AetherStudy Focus`;

    // Mini timer widgets
    document.getElementById('mini-timer-clock').innerText = timeStr;
    
    // Status text labels
    let label = 'FOCUSING';
    let miniLabel = 'Study Session Active';
    
    if (state.timer.currentMode === 'shortBreak') {
        label = 'SHORT BREAK';
        miniLabel = 'Relax and Recharge';
    } else if (state.timer.currentMode === 'longBreak') {
        label = 'LONG BREAK';
        miniLabel = 'Extended Chill Period';
    } else if (!isTimerRunning) {
        miniLabel = 'Ready to Focus';
    }

    document.getElementById('timer-state-label').innerText = label;
    document.getElementById('mini-timer-label').innerText = miniLabel;

    // Toggle button icons
    const toggleIcon = document.getElementById('timer-play-icon');
    const toggleLabel = document.getElementById('timer-toggle-label');
    const miniPlayBtn = document.getElementById('mini-timer-play');

    if (isTimerRunning) {
        toggleIcon.setAttribute('data-lucide', 'pause');
        toggleLabel.innerText = 'Pause Session';
        miniPlayBtn.innerHTML = '<i data-lucide="pause"></i>';
    } else {
        toggleIcon.setAttribute('data-lucide', 'play');
        toggleLabel.innerText = 'Start Focus';
        miniPlayBtn.innerHTML = '<i data-lucide="play"></i>';
    }
    lucide.createIcons();

    // Radial Progress Calculation
    // Total duration of current interval
    let totalSecs = state.timer.focusDur * 60;
    if (state.timer.currentMode === 'shortBreak') totalSecs = state.timer.shortDur * 60;
    if (state.timer.currentMode === 'longBreak') totalSecs = state.timer.longDur * 60;

    const percentage = totalSecs > 0 ? (state.timer.timeRemaining / totalSecs) : 0;
    
    // Dash offset of circle: 2 * PI * r (90) = ~565.48
    const maxOffset = 565.48;
    const progressOffset = maxOffset * (1 - percentage);
    
    const ring = document.getElementById('timer-progress-ring');
    if (ring) {
        ring.style.strokeDashoffset = progressOffset;
    }
}

function toggleTimer() {
    if (isTimerRunning) {
        // PAUSE
        isTimerRunning = false;
        clearInterval(timerInterval);
        stopAmbientNoise();
        updateTimerUI();
        showToast("Session Paused", "Clock temporarily suspended", false);
    } else {
        // PLAY
        isTimerRunning = true;
        initAudioContext();
        
        timerInterval = setInterval(() => {
            if (state.timer.timeRemaining > 0) {
                state.timer.timeRemaining--;
                playTickClick();
                updateTimerUI();
            } else {
                handleTimerCompletion();
            }
        }, 1000);

        updateAmbientNoise();
        updateTimerUI();
        showToast("Focus Commenced", "Eliminate distractions and absorb!", true);
    }
}

function resetTimer() {
    isTimerRunning = false;
    clearInterval(timerInterval);
    stopAmbientNoise();

    let minutes = state.timer.focusDur;
    if (state.timer.currentMode === 'shortBreak') minutes = state.timer.shortDur;
    if (state.timer.currentMode === 'longBreak') minutes = state.timer.longDur;

    state.timer.timeRemaining = minutes * 60;
    saveStateToStorage();
    updateTimerUI();
    showToast("Timer Reset", "Interval restored to initial duration", false);
}

function skipTimerCycle() {
    if (confirm("Skip the remainder of this study cycle?")) {
        handleTimerCompletion();
    }
}

function handleTimerCompletion() {
    isTimerRunning = false;
    clearInterval(timerInterval);
    stopAmbientNoise();
    playAlertChime();

    const previousMode = state.timer.currentMode;
    let titleStr = "Interval Finished";
    let bodyStr = "";

    if (previousMode === 'focus') {
        state.timer.cyclesCompleted++;
        
        // Log study time (adds FocusDuration amount in minutes to today)
        const loggedMins = state.timer.focusDur;
        state.studyLogs.totalMinutes += loggedMins;
        
        // Add to current day of week in weekly logs
        const dayIdx = new Date().getDay();
        state.studyLogs.weeklyMinutes[dayIdx] += loggedMins;

        // Check if there is an active linked task to credit
        const linkedTask = state.tasks.find(t => t.id === state.timer.linkedTaskId);
        if (linkedTask) {
            linkedTask.completedPomodoros++;
            bodyStr = `Excellent job! Linked task "${linkedTask.title}" focus updated.`;
        } else {
            bodyStr = "Awesome focus session completed. Take a break!";
        }

        titleStr = "Focus Session Complete!";
        triggerDesktopNotification(titleStr, bodyStr);
        showToast(titleStr, bodyStr, true);

        // Auto transition to short break (or long break every 4 cycles)
        if (state.timer.cyclesCompleted % 4 === 0) {
            state.timer.currentMode = 'longBreak';
            state.timer.timeRemaining = state.timer.longDur * 60;
        } else {
            state.timer.currentMode = 'shortBreak';
            state.timer.timeRemaining = state.timer.shortDur * 60;
        }
    } else {
        // Was on break
        titleStr = "Break Finished";
        bodyStr = "Ready to build deep focus again? Select a target task to begin.";
        
        triggerDesktopNotification(titleStr, bodyStr);
        showToast(titleStr, bodyStr, true);
        
        state.timer.currentMode = 'focus';
        state.timer.timeRemaining = state.timer.focusDur * 60;
    }

    saveStateToStorage();
    
    // Switch active state button classes
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === state.timer.currentMode);
    });

    updateTimerUI();
    populateTaskLinkDropdown();
}

// ----------------- FLASHCARDS MODULE -----------------
const deckModal = document.getElementById('deck-modal');
const cardModal = document.getElementById('card-modal');
let activeDeckId = null;
let activeStudyCards = [];
let currentStudyIndex = 0;

function renderDecks() {
    // Show deck layout container, hide others
    document.getElementById('decks-container-state').classList.remove('hidden');
    document.getElementById('deck-detail-state').classList.add('hidden');
    document.getElementById('deck-study-state').classList.add('hidden');

    const container = document.getElementById('decks-grid-container');
    container.innerHTML = '';

    state.decks.forEach(deck => {
        const card = document.createElement('div');
        card.className = 'glass-card deck-card';
        card.innerHTML = `
            <div class="deck-card-content flex-grow-1" style="display: flex; flex-direction: column;">
                <h3 class="deck-card-title">${escapeHTML(deck.name)}</h3>
                <p class="deck-card-desc">${escapeHTML(deck.description || 'No description provided')}</p>
                <div class="deck-card-footer">
                    <span class="deck-card-badge">${deck.cards.length} cards</span>
                    <button class="deck-trash-btn delete-deck-btn" data-deck-id="${deck.id}" title="Delete Deck">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Open deck detail when clicking card (except trash icon)
        card.addEventListener('click', (e) => {
            if (e.target.closest('.delete-deck-btn')) return;
            openDeckDetail(deck.id);
        });

        container.appendChild(card);
    });

    // Delete Deck listeners
    container.querySelectorAll('.delete-deck-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.deckId;
            const deck = state.decks.find(d => d.id === id);
            if (deck && confirm(`Are you sure you want to delete deck "${deck.name}" and all its flashcards?`)) {
                state.decks = state.decks.filter(d => d.id !== id);
                saveStateToStorage();
                renderDecks();
                showToast("Deck Deleted", `"${deck.name}" has been removed`, false);
            }
        });
    });

    // Create Deck Event bindings
    document.getElementById('create-deck-btn').onclick = () => {
        document.getElementById('deck-form').reset();
        deckModal.classList.add('active');
    };

    document.getElementById('deck-modal-close').onclick = () => deckModal.classList.remove('active');
    document.getElementById('deck-modal-cancel').onclick = () => deckModal.classList.remove('active');
    
    document.getElementById('deck-form').onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('deck-name').value;
        const description = document.getElementById('deck-description').value;

        const newDeck = {
            id: 'deck-' + Date.now(),
            name,
            description,
            cards: []
        };

        state.decks.push(newDeck);
        saveStateToStorage();
        deckModal.classList.remove('active');
        renderDecks();
        showToast("Deck Created", `Successfully built deck "${name}"`, true);
    };

    lucide.createIcons();
}

function openDeckDetail(deckId) {
    activeDeckId = deckId;
    const deck = state.decks.find(d => d.id === deckId);
    if (!deck) return;

    // View toggling
    document.getElementById('decks-container-state').classList.add('hidden');
    document.getElementById('deck-detail-state').classList.remove('hidden');
    document.getElementById('deck-study-state').classList.add('hidden');

    document.getElementById('deck-detail-title').innerText = deck.name;
    document.getElementById('deck-detail-desc').innerText = deck.description || 'No description';

    renderCardsList();

    // Bind Deck details page buttons
    document.getElementById('back-to-decks-btn').onclick = renderDecks;
    document.getElementById('deck-study-btn').onclick = () => startStudySession(deckId);
    
    document.getElementById('deck-add-card-btn').onclick = () => {
        document.getElementById('card-form').reset();
        document.getElementById('card-edit-index').value = '';
        cardModal.classList.add('active');
    };

    document.getElementById('card-modal-close').onclick = () => cardModal.classList.remove('active');
    document.getElementById('card-modal-cancel').onclick = () => cardModal.classList.remove('active');

    // Card Form submission
    document.getElementById('card-form').onsubmit = (e) => {
        e.preventDefault();
        const front = document.getElementById('card-front').value;
        const back = document.getElementById('card-back').value;
        const editIdxStr = document.getElementById('card-edit-index').value;

        const targetDeck = state.decks.find(d => d.id === activeDeckId);
        if (!targetDeck) return;

        if (editIdxStr) {
            // Edit card
            const idx = parseInt(editIdxStr);
            targetDeck.cards[idx] = { front, back };
            showToast("Card Modified", "Successfully updated flashcard contents", true);
        } else {
            // Add card
            targetDeck.cards.push({ front, back });
            showToast("Card Added", "Successfully loaded card into deck", true);
        }

        saveStateToStorage();
        cardModal.classList.remove('active');
        renderCardsList();
    };
}

function renderCardsList() {
    const deck = state.decks.find(d => d.id === activeDeckId);
    const tbody = document.getElementById('deck-cards-tbody');
    const notice = document.getElementById('empty-cards-notice');
    
    tbody.innerHTML = '';
    
    if (!deck || deck.cards.length === 0) {
        notice.classList.remove('hidden');
        document.getElementById('deck-study-btn').disabled = true;
        document.getElementById('deck-study-btn').style.opacity = 0.5;
        return;
    }

    notice.classList.add('hidden');
    document.getElementById('deck-study-btn').disabled = false;
    document.getElementById('deck-study-btn').style.opacity = 1;

    deck.cards.forEach((card, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(card.front)}</td>
            <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(card.back)}</td>
            <td class="actions-cell">
                <div class="card-row-actions">
                    <button class="task-action-icon-btn edit-card-btn" data-card-idx="${index}" title="Edit Card">
                        <i data-lucide="edit-3"></i>
                    </button>
                    <button class="task-action-icon-btn delete-card-btn" data-card-idx="${index}" title="Delete Card">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Cards actions event bindings
    tbody.querySelectorAll('.edit-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.cardIdx);
            const card = deck.cards[idx];
            if (card) {
                document.getElementById('card-edit-index').value = idx;
                document.getElementById('card-front').value = card.front;
                document.getElementById('card-back').value = card.back;
                cardModal.classList.add('active');
            }
        });
    });

    tbody.querySelectorAll('.delete-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.cardIdx);
            if (confirm("Remove this flashcard from deck?")) {
                deck.cards.splice(idx, 1);
                saveStateToStorage();
                renderCardsList();
                showToast("Card Erased", "Flashcard successfully removed", false);
            }
        });
    });

    lucide.createIcons();
}

// ----------------- FLASHCARD STUDY ENGINE -----------------
function startStudySession(deckId) {
    const deck = state.decks.find(d => d.id === deckId);
    if (!deck || deck.cards.length === 0) return;

    activeStudyCards = JSON.parse(JSON.stringify(deck.cards));
    
    // Shuffle cards for spaced study flow
    activeStudyCards.sort(() => Math.random() - 0.5);
    
    currentStudyIndex = 0;

    // View transition
    document.getElementById('decks-container-state').classList.add('hidden');
    document.getElementById('deck-detail-state').classList.add('hidden');
    document.getElementById('deck-study-state').classList.remove('hidden');

    setupActiveStudyCard();

    // 3D Box Flipping triggers
    const flipBox = document.getElementById('flashcard-flip-box');
    flipBox.classList.remove('flipped');
    
    flipBox.onclick = () => {
        flipBox.classList.toggle('flipped');
        document.getElementById('card-ratings-panel').classList.toggle('hidden', !flipBox.classList.contains('flipped'));
    };

    // Assessment Ratings trigger listeners
    document.querySelectorAll('.rating-btn').forEach(btn => {
        // Clone button to clear old event listeners
        const clone = btn.cloneNode(true);
        btn.parentNode.replaceChild(clone, btn);

        clone.addEventListener('click', (e) => {
            e.stopPropagation();
            const diff = clone.dataset.difficulty;
            handleCardReviewRating(diff);
        });
    });

    // Listen to Spacebar for card flip
    document.onkeydown = (e) => {
        const studyState = document.getElementById('deck-study-state');
        if (!studyState.classList.contains('hidden')) {
            if (e.code === 'Space') {
                e.preventDefault();
                flipBox.click();
            }
        }
    };

    document.getElementById('exit-study-btn').onclick = () => {
        document.onkeydown = null;
        openDeckDetail(deckId);
    };
}

function setupActiveStudyCard() {
    const card = activeStudyCards[currentStudyIndex];
    document.getElementById('study-front-text').innerText = card.front;
    document.getElementById('study-back-text').innerText = card.back;

    // Progress details
    const total = activeStudyCards.length;
    document.getElementById('study-progress-nums').innerText = `Card ${currentStudyIndex + 1} of ${total}`;
    
    const pct = ((currentStudyIndex) / total) * 100;
    document.getElementById('study-bar-progress-fill').style.width = `${pct}%`;

    // Reset rotation UI
    const flipBox = document.getElementById('flashcard-flip-box');
    flipBox.classList.remove('flipped');
    document.getElementById('card-ratings-panel').classList.add('hidden');
}

function handleCardReviewRating(difficulty) {
    // Save review mastery stat
    let reviews = parseInt(localStorage.getItem('aetherstudy_card_reviews') || '0');
    reviews++;
    localStorage.setItem('aetherstudy_card_reviews', reviews);

    // Proceed to next card
    if (currentStudyIndex < activeStudyCards.length - 1) {
        currentStudyIndex++;
        setupActiveStudyCard();
        showToast("Rating Saved", "Proceeding to next concept...", true);
    } else {
        // Session ended
        document.onkeydown = null;
        document.getElementById('study-bar-progress-fill').style.width = `100%`;
        showToast("Review Complete!", "You have reviewed all cards in this session", true);
        setTimeout(() => {
            openDeckDetail(activeDeckId);
        }, 1000);
    }
}

// ----------------- QUIZ ARENA SYSTEM -----------------
const quizCreateModal = document.getElementById('quiz-create-modal');
const quizCreateForm = document.getElementById('quiz-create-form');
let activeQuiz = null;
let quizQuestions = [];
let quizUserAnswers = [];
let quizTimerInterval = null;
let quizTimeRemaining = 0;
let quizCurrentQuestionIdx = 0;

function renderQuizzes() {
    // Show listing state
    document.getElementById('quizzes-list-state').classList.remove('hidden');
    document.getElementById('quiz-taker-state').classList.add('hidden');
    document.getElementById('quiz-results-state').classList.add('hidden');

    const container = document.getElementById('quizzes-grid-container');
    container.innerHTML = '';

    state.quizzes.forEach(quiz => {
        const card = document.createElement('div');
        card.className = 'glass-card quiz-card';
        
        card.innerHTML = `
            <div style="display: flex; flex-direction: column; flex-grow: 1;">
                <h3 class="quiz-card-title">${escapeHTML(quiz.title)}</h3>
                <p class="quiz-card-desc">${escapeHTML(quiz.description || 'No description')}</p>
                <div class="quiz-card-meta">
                    <div class="quiz-card-meta-item">
                        <i data-lucide="help-circle"></i>
                        <span>${quiz.questions.length} Questions</span>
                    </div>
                    <div class="quiz-card-meta-item">
                        <i data-lucide="clock"></i>
                        <span>Time Limit: ${quiz.timeLimit} minutes</span>
                    </div>
                </div>
                <div class="quiz-card-footer">
                    <button class="quiz-card-btn start-quiz-run-btn" data-quiz-id="${quiz.id}">
                        Start Exam
                    </button>
                    ${quiz.id !== 'quiz-default-1' ? `
                        <button class="quiz-trash-btn delete-quiz-btn" data-quiz-id="${quiz.id}" title="Delete Quiz">
                            <i data-lucide="trash-2"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    // Start Quiz Taker Event
    container.querySelectorAll('.start-quiz-run-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.quizId;
            startQuizTaker(id);
        });
    });

    // Delete Quiz Event
    container.querySelectorAll('.delete-quiz-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.quizId;
            const quiz = state.quizzes.find(q => q.id === id);
            if (quiz && confirm(`Delete quiz "${quiz.title}"?`)) {
                state.quizzes = state.quizzes.filter(q => q.id !== id);
                saveStateToStorage();
                renderQuizzes();
                showToast("Quiz Deleted", `Challenge has been removed`, false);
            }
        });
    });

    // Setup Create Quiz Modals trigger
    document.getElementById('create-quiz-btn').onclick = () => {
        quizCreateForm.reset();
        document.getElementById('quiz-questions-fields-container').innerHTML = '';
        addQuestionFormFields(); // Start with at least one question field
        quizCreateModal.classList.add('active');
    };

    document.getElementById('quiz-create-close').onclick = () => quizCreateModal.classList.remove('active');
    document.getElementById('quiz-create-cancel').onclick = () => quizCreateModal.classList.remove('active');

    // Add Question to Form button handler
    document.getElementById('btn-add-question-to-form').onclick = () => addQuestionFormFields();

    // Form submit for building a quiz
    quizCreateForm.onsubmit = handleQuizFormCreation;

    lucide.createIcons();
}

function addQuestionFormFields() {
    const container = document.getElementById('quiz-questions-fields-container');
    const qCount = container.children.length;
    
    const card = document.createElement('div');
    card.className = 'form-question-card';
    card.innerHTML = `
        <button type="button" class="btn-remove-question delete-q-form-btn" title="Remove question">
            <i data-lucide="trash-2"></i>
        </button>
        <div class="form-group">
            <label>Question ${qCount + 1}</label>
            <input type="text" class="glass-input field-q-text" placeholder="e.g. Which keyword defines block-scoped constants?" required>
        </div>
        <div class="form-group">
            <label>Choices (Select the correct one on the left radio circle)</label>
            <div class="input-option-row">
                <input type="radio" name="correct-choice-r-${qCount}" value="0" class="input-option-check" checked>
                <input type="text" class="glass-input field-q-opt-0" placeholder="Option A" required>
            </div>
            <div class="input-option-row">
                <input type="radio" name="correct-choice-r-${qCount}" value="1" class="input-option-check">
                <input type="text" class="glass-input field-q-opt-1" placeholder="Option B" required>
            </div>
            <div class="input-option-row">
                <input type="radio" name="correct-choice-r-${qCount}" value="2" class="input-option-check">
                <input type="text" class="glass-input field-q-opt-2" placeholder="Option C" required>
            </div>
            <div class="input-option-row">
                <input type="radio" name="correct-choice-r-${qCount}" value="3" class="input-option-check">
                <input type="text" class="glass-input field-q-opt-3" placeholder="Option D" required>
            </div>
        </div>
        <div class="form-group">
            <label>Explanation (Optional)</label>
            <input type="text" class="glass-input field-q-exp" placeholder="Explanation why this option is correct...">
        </div>
    `;

    card.querySelector('.delete-q-form-btn').onclick = () => {
        card.remove();
        // Re-number labels
        container.querySelectorAll('.form-question-card').forEach((qc, idx) => {
            qc.querySelector('label').innerText = `Question ${idx + 1}`;
            // Correct radio names
            qc.querySelectorAll('.input-option-check').forEach(radio => {
                radio.name = `correct-choice-r-${idx}`;
            });
        });
    };

    container.appendChild(card);
    lucide.createIcons();
}

function handleQuizFormCreation(e) {
    e.preventDefault();
    const title = document.getElementById('quiz-title').value;
    const timeLimit = parseInt(document.getElementById('quiz-time-limit').value);
    const description = document.getElementById('quiz-desc').value;

    const cards = document.getElementById('quiz-questions-fields-container').children;
    if (cards.length === 0) {
        alert("Please add at least one question to the quiz.");
        return;
    }

    const questions = [];
    for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const qText = c.querySelector('.field-q-text').value;
        const opt0 = c.querySelector('.field-q-opt-0').value;
        const opt1 = c.querySelector('.field-q-opt-1').value;
        const opt2 = c.querySelector('.field-q-opt-2').value;
        const opt3 = c.querySelector('.field-q-opt-3').value;
        const explanation = c.querySelector('.field-q-exp').value || "No explanation provided.";

        // Correct choice selector
        const radios = c.querySelectorAll('.input-option-check');
        let correctIdx = 0;
        radios.forEach((r, index) => {
            if (r.checked) correctIdx = index;
        });

        questions.push({
            question: qText,
            options: [opt0, opt1, opt2, opt3],
            correct: correctIdx,
            explanation
        });
    }

    const newQuiz = {
        id: 'quiz-' + Date.now(),
        title,
        description,
        timeLimit,
        questions
    };

    state.quizzes.push(newQuiz);
    saveStateToStorage();
    quizCreateModal.classList.remove('active');
    renderQuizzes();
    showToast("Quiz Created", `"${title}" has been successfully added to Arena!`, true);
}

// ----------------- QUIZ RUNNER INTERFACE -----------------
function startQuizTaker(quizId) {
    const quiz = state.quizzes.find(q => q.id === quizId);
    if (!quiz || quiz.questions.length === 0) return;

    activeQuiz = quiz;
    quizQuestions = JSON.parse(JSON.stringify(quiz.questions));
    quizUserAnswers = Array(quizQuestions.length).fill(null);
    quizCurrentQuestionIdx = 0;
    quizTimeRemaining = quiz.timeLimit * 60;

    // View Toggles
    document.getElementById('quizzes-list-state').classList.add('hidden');
    document.getElementById('quiz-taker-state').classList.remove('hidden');
    document.getElementById('quiz-results-state').classList.add('hidden');

    // UI setup
    document.getElementById('quiz-taker-title').innerText = quiz.title;
    setupQuizQuestion();
    updateQuizTimerDisplay();

    // Start timer loop
    clearInterval(quizTimerInterval);
    quizTimerInterval = setInterval(() => {
        if (quizTimeRemaining > 0) {
            quizTimeRemaining--;
            updateQuizTimerDisplay();
        } else {
            handleQuizTimeout();
        }
    }, 1000);

    // Bind navigation buttons
    document.getElementById('quiz-prev-btn').onclick = () => {
        if (quizCurrentQuestionIdx > 0) {
            quizCurrentQuestionIdx--;
            setupQuizQuestion();
        }
    };

    document.getElementById('quiz-next-btn').onclick = () => {
        if (quizCurrentQuestionIdx < quizQuestions.length - 1) {
            quizCurrentQuestionIdx++;
            setupQuizQuestion();
        }
    };

    document.getElementById('quiz-submit-btn').onclick = () => {
        if (confirm("Are you sure you want to submit your exam now?")) {
            submitQuizResults();
        }
    };
}

function updateQuizTimerDisplay() {
    const mins = Math.floor(quizTimeRemaining / 60);
    const secs = quizTimeRemaining % 60;
    document.getElementById('quiz-taker-timer').innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function setupQuizQuestion() {
    const q = quizQuestions[quizCurrentQuestionIdx];
    document.getElementById('quiz-taker-counter').innerText = `Question ${quizCurrentQuestionIdx + 1} of ${quizQuestions.length}`;
    document.getElementById('quiz-question-text').innerText = q.question;

    const optContainer = document.getElementById('quiz-options-container');
    optContainer.innerHTML = '';

    // Set progress bar
    const progressPct = ((quizCurrentQuestionIdx + 1) / quizQuestions.length) * 100;
    document.getElementById('quiz-taker-bar-fill').style.width = `${progressPct}%`;

    q.options.forEach((opt, idx) => {
        const item = document.createElement('div');
        const isSelected = quizUserAnswers[quizCurrentQuestionIdx] === idx;
        
        item.className = `quiz-option-item ${isSelected ? 'selected' : ''}`;
        item.innerHTML = `
            <input type="radio" name="taker-options" class="quiz-option-radio-input" ${isSelected ? 'checked' : ''}>
            <div class="quiz-option-dot"></div>
            <span class="quiz-option-text">${escapeHTML(opt)}</span>
        `;

        item.addEventListener('click', () => {
            // Select index
            quizUserAnswers[quizCurrentQuestionIdx] = idx;
            
            // Render select UI
            optContainer.querySelectorAll('.quiz-option-item').forEach(el => el.classList.remove('selected'));
            item.classList.add('selected');
        });

        optContainer.appendChild(item);
    });

    // Control navigation buttons
    document.getElementById('quiz-prev-btn').disabled = (quizCurrentQuestionIdx === 0);
    
    const isLast = (quizCurrentQuestionIdx === quizQuestions.length - 1);
    document.getElementById('quiz-next-btn').classList.toggle('hidden', isLast);
    document.getElementById('quiz-submit-btn').classList.toggle('hidden', !isLast);
}

function handleQuizTimeout() {
    clearInterval(quizTimerInterval);
    showToast("Time Expired!", "Your exam session completed due to limit. Submitting responses...", false);
    submitQuizResults();
}

function submitQuizResults() {
    clearInterval(quizTimerInterval);
    
    // Calculations
    let correctCount = 0;
    const breakdown = [];

    quizQuestions.forEach((q, idx) => {
        const userChoice = quizUserAnswers[idx];
        const isCorrect = (userChoice === q.correct);
        if (isCorrect) correctCount++;

        breakdown.push({
            question: q.question,
            options: q.options,
            userChoice,
            correctChoice: q.correct,
            isCorrect,
            explanation: q.explanation
        });
    });

    const scorePct = quizQuestions.length > 0 ? (correctCount / quizQuestions.length) : 0;
    const finalScore = Math.round(scorePct * 100);

    // Save history logs
    const completedLog = {
        quizId: activeQuiz.id,
        quizTitle: activeQuiz.title,
        score: correctCount,
        total: quizQuestions.length,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    state.studyLogs.quizHistory.push(completedLog);
    saveStateToStorage();

    // Render results view page
    document.getElementById('quiz-taker-state').classList.add('hidden');
    document.getElementById('quiz-results-state').classList.remove('hidden');

    document.getElementById('result-gauge-pct').innerText = `${finalScore}%`;
    
    // Status text labels
    let label = 'Needs Improvement';
    if (finalScore >= 80) label = 'Excellent Mastery!';
    else if (finalScore >= 50) label = 'Satisfactory Pass';
    document.getElementById('result-gauge-label').innerText = label;

    // Stat sheets
    document.getElementById('result-stat-total').innerText = quizQuestions.length;
    document.getElementById('result-stat-correct').innerText = correctCount;
    
    // Calculate elapsed duration
    const elapsedSecs = (activeQuiz.timeLimit * 60) - quizTimeRemaining;
    const elapsedMins = Math.floor(elapsedSecs / 60);
    const remainingSecsStr = (elapsedSecs % 60).toString().padStart(2, '0');
    document.getElementById('result-stat-time').innerText = `${elapsedMins}m ${remainingSecsStr}s`;

    // Rank badges
    let rank = 'Bronze Scholar';
    if (finalScore === 100) rank = 'Valedictorian';
    else if (finalScore >= 85) rank = 'Gold Scholar';
    else if (finalScore >= 70) rank = 'Silver Scholar';
    document.getElementById('result-stat-mastery').innerText = rank;

    // Render breakdown items
    const breakdownContainer = document.getElementById('quiz-breakdown-container');
    breakdownContainer.innerHTML = '';

    breakdown.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = `result-breakdown-item ${item.isCorrect ? 'correct-bg' : 'incorrect-bg'}`;
        
        let choiceMarkup = '';
        item.options.forEach((opt, optIdx) => {
            let classStr = '';
            let prefix = '';
            
            if (optIdx === item.correctChoice) {
                classStr = 'correct-ans';
                prefix = '✓ Correct Answer: ';
            } else if (optIdx === item.userChoice) {
                classStr = 'wrong-ans';
                prefix = '✗ Your Choice: ';
            }
            
            choiceMarkup += `
                <div class="breakdown-choice-line ${classStr}">
                    <strong>${prefix}</strong>${escapeHTML(opt)}
                </div>
            `;
        });

        div.innerHTML = `
            <div class="breakdown-question-text">
                <span class="breakdown-badge ${item.isCorrect ? 'correct' : 'incorrect'}">${item.isCorrect ? 'Correct' : 'Incorrect'}</span>
                Question ${index + 1}: ${escapeHTML(item.question)}
            </div>
            <div class="breakdown-choices">
                ${choiceMarkup}
            </div>
            ${item.explanation ? `
                <p class="stat-subtext" style="margin-top: 8px;"><strong>Explanation:</strong> ${escapeHTML(item.explanation)}</p>
            ` : ''}
        `;
        breakdownContainer.appendChild(div);
    });

    document.getElementById('quiz-exit-results-btn').onclick = renderQuizzes;
    
    showToast("Challenge Completed", `Result recorded with score: ${finalScore}%`, true);
}

// ----------------- SETTINGS & LOGS CONTROLLER -----------------
function renderSettings() {
    const isAllowed = (Notification.permission === "granted");
    document.getElementById('btn-request-notifications').classList.toggle('hidden', isAllowed);
    document.getElementById('noti-status-allowed').classList.toggle('hidden', !isAllowed);
    
    // Load config states
    document.getElementById('input-reminder-time').value = state.settings.reminderTime;
    document.getElementById('settings-audio-enabled').checked = state.settings.audioEnabled;
    document.getElementById('settings-ambient-vol').value = state.settings.ambientVol;

    // Toggle Notifications
    document.getElementById('btn-request-notifications').onclick = () => {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                state.settings.notificationsEnabled = true;
                saveStateToStorage();
                renderSettings();
                showToast("Permissions Approved", "Browser desktop notifications enabled", true);
                triggerDesktopNotification("Study planner connected!", "Focus alerts will sound here.");
            }
        });
    };

    // Save Daily Reminder schedule
    document.getElementById('btn-save-reminder-time').onclick = () => {
        const timeInput = document.getElementById('input-reminder-time').value;
        state.settings.reminderTime = timeInput;
        saveStateToStorage();
        showToast("Settings Sync", `Daily study alarm configured for ${timeInput}`, true);
    };

    // Toggle audio sound effects
    document.getElementById('settings-audio-enabled').onchange = (e) => {
        state.settings.audioEnabled = e.target.checked;
        saveStateToStorage();
        showToast("Settings Updated", `System Audio Alerts ${state.settings.audioEnabled ? 'Active' : 'Muted'}`, true);
    };

    // Sound Vol slider
    document.getElementById('settings-ambient-vol').oninput = (e) => {
        state.settings.ambientVol = parseInt(e.target.value);
        saveStateToStorage();
        
        // Live adjustment if noise active
        if (noiseGainNode && audioCtx) {
            const val = state.settings.ambientVol / 100;
            noiseGainNode.gain.setValueAtTime(val * 0.1, audioCtx.currentTime);
        }
    };

    // Backup Export JSON
    document.getElementById('btn-export-data').onclick = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `aetherstudy_backup_${Date.now()}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToast("Backup Success", "Backup package generated and downloaded", true);
    };

    // Backup Import JSON
    const fileImport = document.getElementById('file-import-data');
    fileImport.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(event.target.result);
                // Validate structure
                if (parsed.tasks && parsed.decks && parsed.quizzes) {
                    state = parsed;
                    saveStateToStorage();
                    showToast("Sync Successful", "App successfully restored from backup! Rebooting...", true);
                    setTimeout(() => {
                        window.location.reload();
                    }, 1200);
                } else {
                    alert("Invalid backup file structure. Ensure it is a valid AetherStudy export.");
                }
            } catch (err) {
                alert("Failed to parse JSON file.");
            }
        };
        reader.readAsText(file);
    };

    // Dangerous reset
    document.getElementById('btn-reset-data').onclick = () => {
        if (confirm("IRREVERSIBLE DATA LOSS: Reset all study planner metrics, custom decks, and quizzes to default values?")) {
            localStorage.removeItem('aetherstudy_state');
            localStorage.removeItem('aetherstudy_card_reviews');
            state = JSON.parse(JSON.stringify(DEFAULT_STATE));
            saveStateToStorage();
            showToast("System Reset", "Application restored to factory configurations", false);
            setTimeout(() => {
                window.location.reload();
            }, 1200);
        }
    };
}

// ----------------- NOTIFICATION CENTER DRAWER -----------------
function initNotificationCenter() {
    const btn = document.getElementById('noti-center-btn');
    const dot = document.getElementById('noti-dot');
    
    // Check if browser notifications are already granted
    if (Notification.permission === "granted") {
        state.settings.notificationsEnabled = true;
        saveStateToStorage();
    }

    btn.onclick = () => {
        // Clear badge dot
        dot.classList.add('hidden');
        
        // Show status details
        const status = state.settings.notificationsEnabled ? "Enabled" : "Disabled";
        showToast("Notification Center", `AetherStudy reminders are currently ${status}. Configure them in Settings.`, true);
    };
}

// ----------------- HELPERS / FORMATTERS -----------------
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
