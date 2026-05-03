const conversationData = {
    eligibility: {
        message: "To be eligible to vote, you generally need to be a citizen, meet age requirements (usually 18+), and be registered in your district. Are you a citizen of the country?",
        display: {
            title: "Phase 1: Eligibility",
            text: "Eligibility is the first step. Most democracies require: \n• Citizenship\n• Minimum age (18)\n• Residency in the voting district\n• No disqualifying legal status.",
            step: 1
        },
        options: [
            { text: "Yes, I am a citizen", next: "citizen_yes" },
            { text: "No, I am not a citizen", next: "citizen_no" }
        ]
    },
    citizen_yes: {
        message: "Great! Next, are you 18 or older, or will you be 18 by the next election day?",
        display: {
            title: "Age Requirement",
            text: "The 'Golden Rule' of voting: You must be 18. Some places allow 17-year-olds to register if they will be 18 by Election Day.",
            step: 1
        },
        options: [
            { text: "Yes, I am/will be 18", next: "registration" },
            { text: "No, I am younger", next: "too_young" }
        ]
    },
    registration: {
        message: "You're eligible! The next step is Registration. Most districts require you to register at least 30 days before the election. Would you like to know how to register online?",
        display: {
            title: "Phase 2: Registration",
            text: "Registration ensures you are on the 'voter roll'.\n\nMethods:\n1. Online (Fastest)\n2. By Mail\n3. In Person (DMV/Post Office)",
            step: 2
        },
        options: [
            { text: "Show me online steps", next: "reg_online" },
            { text: "Check timeline instead", next: "timeline" }
        ]
    },
    timeline: {
        message: "Election timelines are crucial. Important dates usually include: Registration Deadline, Early Voting Period, and Election Day. Want to see a typical schedule?",
        display: {
            title: "Phase 3: Key Deadlines",
            text: `
                <div class="timeline-item">
                    <strong>T-minus 30 Days:</strong> Registration Deadline.
                </div>
                <div class="timeline-item">
                    <strong>T-minus 15 Days:</strong> Early Voting begins.
                </div>
                <div class="timeline-item">
                    <strong>Election Day:</strong> Your last chance to vote (7 AM - 7 PM).
                </div>
            `,
            step: 3
        },
        options: [
            { text: "How do I vote?", next: "voting" },
            { text: "Back to Registration", next: "registration" }
        ]
    },
    voting: {
        message: "Final step! On Election Day, you can vote in person or via mail-in ballot. Do you have a valid photo ID?",
        display: {
            title: "Phase 4: Casting Your Vote",
            text: "The big moment! You'll need:\n1. Proof of Identity (ID card)\n2. Your polling station location\n3. A few minutes of your time.",
            step: 4
        },
        options: [
            { text: "I have ID", next: "vote_final" },
            { text: "What IDs are accepted?", next: "id_info" }
        ]
    },
    vote_final: {
        message: "You're all set! Just find your local polling place, bring your ID, and cast your ballot. Congratulations on being an active participant in democracy!",
        display: {
            title: "Ready to Vote!",
            text: "You've successfully navigated the process. Remember: Your vote is your voice!",
            step: 4
        },
        options: [
            { text: "Start over", next: "start" }
        ]
    }
};

const chatHistory = document.getElementById('chat-history');
const optionsContainer = document.getElementById('options-container');
const displayTitle = document.getElementById('display-title');
const displayText = document.getElementById('display-text');
const displayVisual = document.getElementById('display-visual');
const resetBtn = document.getElementById('reset-btn');

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `<div class="bubble">${text}</div>`;
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function updateVisualizer(displayData) {
    displayTitle.innerText = displayData.title;
    
    if (displayData.text.includes('<div')) {
        displayText.innerHTML = displayData.text;
    } else {
        displayText.innerText = displayData.text;
    }

    // Update stepper
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNum = index + 1;
        if (stepNum < displayData.step) {
            step.classList.add('complete');
            step.classList.remove('active');
        } else if (stepNum === displayData.step) {
            step.classList.add('active');
            step.classList.remove('complete');
        } else {
            step.classList.remove('active', 'complete');
        }
    });

    // Add visual placeholder based on step
    displayVisual.innerHTML = `<div style="font-size: 3rem; opacity: 0.5;">${getIconForStep(displayData.step)}</div>`;
}

function getIconForStep(step) {
    const icons = ['👤', '📝', '📅', '🗳️'];
    return icons[step-1] || '✨';
}

function handleOptionClick(nextKey) {
    if (nextKey === 'start') {
        location.reload();
        return;
    }

    const data = conversationData[nextKey];
    if (!data) return;

    // Add user's choice to chat
    const chosenText = event.target.innerText;
    addMessage(chosenText, 'user');

    // Assistant response with delay
    setTimeout(() => {
        addMessage(data.message, 'assistant');
        updateVisualizer(data.display);
        renderOptions(data.options);
    }, 600);
}

function renderOptions(options) {
    optionsContainer.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        btn.onclick = (e) => handleOptionClick(opt.next);
        optionsContainer.appendChild(btn);
    });
}

// Initial setup for the fixed options in HTML
document.querySelectorAll('.option-btn').forEach(btn => {
    btn.onclick = () => handleOptionClick(btn.getAttribute('data-step'));
});

resetBtn.onclick = () => location.reload();
