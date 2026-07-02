# 🌌 AetherStudy (StudyMentor) — Premium Study & Focus Suite

AetherStudy (also known as **StudyMentor**) is a visually stunning, highly interactive, and premium browser-based productivity suite designed to elevate the academic experience. Built with a sleek dark-mode aesthetic, micro-animations, glassmorphic UI elements, and a responsive sidebar layout, it offers a distraction-free environment for focus, planning, and self-assessment.

---

## 🚀 Key Features

*   **📊 Dynamic Dashboard**: A central hub tracking daily study time, task completion metrics, flashcard mastery, and average quiz scores. Features interactive weekly study analytics (via Chart.js) and motivational quote rotation.
*   **📅 Study Planner (To-Do List)**: A structured planner to categorize tasks (Exam Prep, Homework, Reading, Project, Revision), prioritize deadlines, and track real-time completion progress.
*   **⏱️ Focus Chamber (Pomodoro Timer)**: A customized Pomodoro clock featuring circular progress animations, customizable focus/break intervals, and background ambient soundscapes (White Noise, Pink Ambient, Mechanical Ticking). Supports linking tasks directly to track active session durations.
*   **🎴 Flashcard Arena**: A 3D-flipping flashcard study tool with custom decks and self-assessment rating (Hard/Medium/Easy) to gauge retention scores.
*   **🏆 Quiz Arena**: An assessment creator where students can build custom tests with multiple-choice options, set time limits, and receive a comprehensive diagnostic report detailing scores, time elapsed, and correct-answer explanations.
*   **⚙️ Settings & System Controls**: System logs viewer, daily nudge study reminder scheduler, and desktop browser alerts toggles.

---

## 🗺️ System Workflow & Data Flow

Below is the architectural flow of how user interactions propagate through the dashboard, timers, tasks, and quizzes, persisting state to `LocalStorage`:

```mermaid
graph TD
    A[AetherStudy App Container] --> B[Sidebar Navigation]
    B --> C[Dashboard View]
    B --> D[Study Planner View]
    B --> E[Focus Chamber View]
    B --> F[Flashcard Arena View]
    B --> G[Quiz Arena View]
    B --> H[Settings & Logs]

    %% Data flow connections
    C -->|Reads State| LS[(LocalStorage: aetherstudy_state)]
    D -->|Add/Edit/Complete Tasks| LS
    E -->|Reads Tasks & Writes Session Logs| LS
    F -->|Create Decks & Evaluate Cards| LS
    G -->|Custom Quizzes & Results Logging| LS
    H -->|Schedules Alerts & Clears Data| LS

    %% Interaction dependencies
    D -.->|Provide Task List| E
    E -.->|Updates Study Stats| C
    G -.->|Updates Average Score| C
    F -.->|Updates Card Mastery Count| C
```

---

## 🔄 User Journey & Core Workflows

### 1. Planning a Study Session
```mermaid
sequenceDiagram
    autonumber
    actor User as Scholar
    participant Planner as Study Planner
    participant Timer as Focus Chamber
    participant State as Local Storage

    User->>Planner: Navigates to Planner & creates Study Task
    Planner->>State: Appends Task to task array and saves state
    User->>Timer: Opens Focus Chamber
    Timer->>User: Renders task options in "Link Study Task" dropdown
    User->>Timer: Selects the created task & clicks "Start Focus"
    Timer->>Timer: Starts countdown, increments active task study time
    Note over Timer: Focus session ends or pause clicked
    Timer->>State: Updates study stats & writes focus session log
```

### 2. Flashcard Retention Loop
```mermaid
flowchart TD
    A[Start Study Session] --> B[Show Card Front]
    B --> C{Do you know the answer?}
    C -->|Yes / No| D[Click Card to 3D Flip]
    D --> E[Show Card Back]
    E --> F[Select Retention Score]
    F -->|Hard| G[Score +1]
    F -->|Medium| H[Score +3]
    F -->|Easy| I[Score +5]
    G & H & I --> J[Update Deck Statistics]
    J --> K{More cards remaining?}
    K -->|Yes| L[Next Card] --> B
    K -->|No| M[Finish & Show Deck Overview]
```

### 3. Taking a Quiz & Diagnostic Review
```mermaid
sequenceDiagram
    autonumber
    actor User as Scholar
    participant Arena as Quiz Arena
    participant Timer as Quiz Timer
    participant Results as Diagnostic Report

    User->>Arena: Clicks "Start Quiz"
    Arena->>Timer: Starts exam countdown timer
    loop For each Question
        User->>Arena: Selects option & clicks "Next"
    end
    User->>Arena: Submits Exam (or time expires)
    Arena->>Timer: Stops Timer
    Arena->>Results: Grades answers, calculates completion time
    Results->>User: Displays score percentage, rank (e.g., Silver), and explanation for mistakes
```

---

## 🛠️ Detailed Component Guide

### 📂 File Structure
*   `index.html`: The HTML5 document structuring all views, components, modals, and importing Lucide Icons, Chart.js, and external styles.
*   `styles.css`: Fully custom stylesheet containing design tokens, animations (like the card flip keyframes), glassmorphic utilities, and responsiveness.
*   `app.js`: Core client-side controller containing the state machine, localStorage sync, chart configurations, soundscape synthesis (Web Audio API), and visual render updates.

### ⏱️ Web Audio Soundscape Synth
Instead of requesting external audio assets, the **Focus Chamber** utilizes the **HTML5 Web Audio API** to synthesize ambient soundscapes in real-time. This ensures fast load times and offline accessibility:
*   **White Noise**: Generated using custom audio buffers filled with random noise.
*   **Pink Noise**: Approximated using a pink noise filter algorithm on random buffer samples.
*   **Ticking**: Periodically schedules brief synthesized impulses mimicking a mechanical ticking watch.

---

## 💻 Local Setup & Installation

Since AetherStudy is a client-side Web App, setting it up is simple:

1.  **Clone the Repository**:
    ```bash
    git clone <your-repository-url>
    cd studymentor
    ```
2.  **Run the Web App**:
    *   **Option A (Direct)**: Double-click the `index.html` file to open it directly in any modern browser.
    *   **Option B (Local Dev Server)**: Use a lightweight HTTP server to serve the directory (recommended for full support of web workers/APIs):
        ```bash
        # If you have Node.js / npm:
        npx http-server .
        
        # If you have Python:
        python -m http.server 8000
        ```
    *   Open `http://localhost:8080` (or `http://localhost:8000`) in your browser.

---

## 🤝 Contributing & Customization

Feel free to fork this project and add custom features like:
1.  **AI Study Prompts**: Integration with LLM APIs for generating custom quiz cards.
2.  **Sync Service**: Backing up localStorage to a Firebase or Supabase instance.
```
