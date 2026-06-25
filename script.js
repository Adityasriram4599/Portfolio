/**
 * Namana Lalith Aditya Sriram - Professional Recruitment Handshake Pipeline
 * Calibration: 5 - 9 Second Immersive Boot Animation Protocol
 */

const terminalLogs = [
    { type: 'cmd', text: './init_recruitment_handshake.sh --target=top_tier_recruiters' },
    { type: 'text', text: 'Initializing secure handshake on port 443...' },
    { type: 'text', text: 'Mapping remote client authorization signatures... [OK]' },
    { type: 'cmd', text: 'curl -s https://api.lalithaditya.dev/profile/resume_ingest' },
    { type: 'text', text: 'Downloading candidate asset matrix: Fire.pdf...' },
    { type: 'text', text: 'Parsing binary streams [████████████████████] 100%' },
    { type: 'success', text: '[SUCCESS] Core Signature Verified: NAMANA LALITH ADITYA SRIRAM' },
    { type: 'text', text: 'Injecting primary competencies: [AR/VR Engine, AI Deep Learning, 3D Graphics]' },
    { type: 'cmd', text: 'python3 -m model_loader --weights=prompt_eng_v2.6.ckpt' },
    { type: 'text', text: 'Loading custom Large Language Model configuration...' },
    { type: 'text', text: 'Setting contextual hyper-parameters (temperature=0.15, top_p=0.9)...' },
    { type: 'success', text: '[SUCCESS] Prompt Model initialized. Processing live introduction...' },
    { type: 'gold', text: '>>> "Hi Recruiter! Welcome to my system workspace."' },
    { type: 'gold', text: '>>> "I am an AI-focused Computer Science Graduate specializing in high-fidelity immersive interactive systems."' },
    { type: 'gold', text: '>>> "I build hyper-optimized real-time 3D modules using Unreal Engine 5, Blender graphics, and custom prompt workflows."' },
    { type: 'cmd', text: 'cat ./achievements_telemetry.log' },
    { type: 'text', text: 'Querying competitive historical logs from Pragati Engine Lab...' },
    { type: 'success', text: '[RECORD FOUND] Best Project Presentation Award secured out of 31 competing engineering teams.' },
    { type: 'text', text: 'Synchronizing zero-trust virtual networking records (EduSkills, Fortinet, AWS, Zscaler)...' },
    { type: 'success', text: 'All security credentials cryptographically verified.' },
    { type: 'cmd', text: 'systemctl start portfolio-interface.service' },
    { type: 'text', text: 'Allocating dynamic UI layout tokens and loading canvas nodes...' },
    { type: 'warn', text: '[NOTICE] Bypassing standard layout restrictions to maximize aesthetic presentation.' },
    { type: 'text', text: 'Unlocking primary recruiter command dashboard...' },
    { type: 'success', text: 'STARTUP SEQUENCE VERIFIED. NODE ONLINE.' }
];

document.addEventListener("DOMContentLoaded", () => {
    runCalibratedTerminalSequence();
});

/**
 * Runs a timed execution sequence designed to last ~7.5 seconds
 */
function runCalibratedTerminalSequence() {
    const logBox = document.getElementById('terminal-log');
    if (!logBox) return;

    let lineIndex = 0;

    function printNextLine() {
        if (lineIndex < terminalLogs.length) {
            const line = terminalLogs[lineIndex];
            const p = document.createElement('div');
            
            // Apply corresponding technical syntax colors
            if (line.type === 'cmd') p.className = 't-cmd';
            else if (line.type === 'success') p.className = 't-success';
            else if (line.type === 'warn') p.className = 't-warn';
            else if (line.type === 'gold') p.className = 't-gold';
            else p.className = 't-text';

            // Shell character insertion
            p.innerHTML = line.type === 'cmd' ? `<span>$ </span>${line.text}` : line.text;
            
            logBox.insertBefore(p, logBox.lastElementChild);
            logBox.scrollTop = logBox.scrollHeight;

            lineIndex++;

            // DYNAMIC DELAY ENGINE: Intentionally spaces out logs to reach target execution window
            let delay = 200; // Baseline fast text speed
            if (line.type === 'cmd') delay = 420;      // Typing pause
            if (line.type === 'gold') delay = 500;     // Code output printing delay
            if (line.text.includes('Parsing binary')) delay = 650; // Heavy simulated network load

            setTimeout(printNextLine, delay);
        } else {
            // Sequence finishes beautifully, unlocking view
            setTimeout(terminateIntroLayover, 600);
        }
    }

    // Small delay prior to the first command output line execution
    setTimeout(printNextLine, 350);
}

function terminateIntroLayover() {
    const layover = document.getElementById('terminal-intro');
    const mainPortfolio = document.getElementById('main-portfolio');

    if (layover) layover.classList.add('fade-out');
    
    if (mainPortfolio) {
        mainPortfolio.classList.remove('hidden');
        setTimeout(() => {
            // Safe, decoupled execution of portfolio metric widgets
            initCounters();
            renderSkills();
        }, 150);
    }
}

/**
 * Increments statistical records counter views
 */
function initCounters() {
    animateCount('c1', 2);   // Core Projects Built
    animateCount('c2', 4);   // Virtual Internships Complete
    animateCount('c3', 31);  // Competing Teams Defeated
    animateCount('c4', 7);   // Months Commercial Experience
}

function animateCount(id, targetValue) {
    const element = document.getElementById(id);
    if (!element) return;

    let current = 0;
    const totalSteps = 50;
    const increment = targetValue / totalSteps;

    const interval = setInterval(() => {
        current = Math.min(current + increment, targetValue);
        element.textContent = Math.floor(current);
        if (current >= targetValue) clearInterval(interval);
    }, 25);
}

/**
 * Renders technical skill progress bar metrics
 */
function renderSkills() {
    const grid = document.getElementById('skill-grid');
    if (!grid) return;

    const coreProficiencies = [
        { name: 'AR/VR Systems & Unreal Engine 5', rate: 92 },
        { name: 'Digital Art & Visual Storytelling', rate: 95 },
        { name: 'Prompt Engineering Configurations', rate: 88 },
        { name: 'Python Engineering & AI Datasets', rate: 85 },
        { name: '3D Mesh Processing (Blender/OpenGL)', rate: 90 },
        { name: 'Network Protocol Matrix Systems', rate: 80 }
    ];

    grid.innerHTML = coreProficiencies.map(skill => `
        <div class="skill-row">
            <div class="skill-top">
                <span class="skill-name-l">${skill.name}</span>
                <span class="skill-pct">${skill.rate}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-fill" style="width: 0%" data-target="${skill.rate}%"></div>
            </div>
        </div>
    `).join('');

    // Trigger transitions
    setTimeout(() => {
        document.querySelectorAll('.skill-fill').forEach(bar => {
            bar.style.width = bar.getAttribute('data-target');
        });
    }, 200);
}