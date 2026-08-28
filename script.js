// Get HTML elements

const messageInput = document.getElementById("message");

const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");

const result = document.getElementById("result");

const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

const scoreBox = document.getElementById("scoreBox");
const score = document.getElementById("score");

const progressBar = document.getElementById("progressBar");

const warnings = document.getElementById("warnings");
const warningList = document.getElementById("warningList");

const charCount = document.getElementById("charCount");

const spamExample = document.getElementById("spamExample");
const safeExample = document.getElementById("safeExample");


// Spam Detection Rules

const spamPatterns = [

    {
        words: ["congratulations", "congrats"],
        points: 20,
        warning: "Prize or congratulation language detected"
    },

    {
        words: ["you won", "winner", "won a prize"],
        points: 25,
        warning: "Unexpected prize or winner claim detected"
    },

    {
        words: ["free", "free gift", "free money"],
        points: 15,
        warning: "Free offer detected"
    },

    {
        words: ["click here", "click now", "click the link"],
        points: 20,
        warning: "Suspicious click request detected"
    },

    {
        words: ["urgent", "act now", "limited time", "immediately"],
        points: 15,
        warning: "Urgency language detected"
    },

    {
        words: ["lottery", "jackpot"],
        points: 25,
        warning: "Lottery or jackpot language detected"
    },

    {
        words: ["claim your", "claim now"],
        points: 15,
        warning: "Prize claiming language detected"
    },

    {
        words: ["verify your account", "verify account"],
        points: 20,
        warning: "Account verification request detected"
    },

    {
        words: ["password", "bank details", "credit card"],
        points: 20,
        warning: "Sensitive information request detected"
    },

    {
        words: ["guaranteed money", "100% guaranteed"],
        points: 20,
        warning: "Suspicious money guarantee detected"
    },

    {
        words: ["cash prize", "cash reward"],
        points: 20,
        warning: "Cash reward language detected"
    },

    {
        words: ["investment opportunity"],
        points: 15,
        warning: "Investment opportunity detected"
    }

];


// Analyze Message

function analyzeMessage(message) {

    const text = message.toLowerCase();

    let spamScore = 0;

    let detectedWarnings = [];


    // Check spam keywords

    spamPatterns.forEach(pattern => {

        const found = pattern.words.some(word =>
            text.includes(word)
        );

        if (found) {

            spamScore += pattern.points;

            detectedWarnings.push(
                pattern.warning
            );
        }

    });


    // Check excessive !

    const exclamationCount =
        (message.match(/!/g) || []).length;

    if (exclamationCount >= 3) {

        spamScore += 10;

        detectedWarnings.push(
            "Excessive exclamation marks detected"
        );
    }


    // Check URL

    const hasURL =
        /(https?:\/\/|www\.)/i.test(message);

    if (hasURL) {

        spamScore += 15;

        detectedWarnings.push(
            "Website or link detected"
        );
    }


    // Check money symbols

    const hasMoney =
        /[$₹€£]\s?\d+/i.test(message);

    if (hasMoney) {

        spamScore += 15;

        detectedWarnings.push(
            "Money or reward amount detected"
        );
    }


    // Check capital letters

    const capitalWords =
        message.match(/\b[A-Z]{4,}\b/g);

    if (
        capitalWords &&
        capitalWords.length >= 2
    ) {

        spamScore += 10;

        detectedWarnings.push(
            "Excessive capital letters detected"
        );
    }


    // Check phone numbers

    const phoneNumber =
        /\b\d{10}\b/.test(message);

    if (phoneNumber) {

        spamScore += 5;

        detectedWarnings.push(
            "Phone number detected"
        );
    }


    // Maximum score = 100

    spamScore = Math.min(
        spamScore,
        100
    );


    return {
        score: spamScore,
        warnings: detectedWarnings
    };

}


// Show Result

function showResult(message) {

    if (!message.trim()) {

        alert(
            "Please enter a message first."
        );

        return;
    }


    const analysis =
        analyzeMessage(message);


    // Show result

    result.classList.remove(
        "hidden",
        "spam-result",
        "suspicious-result",
        "safe-result"
    );

    scoreBox.classList.remove(
        "hidden"
    );


    // Set score

    score.textContent =
        `${analysis.score}%`;

    progressBar.style.width =
        `${analysis.score}%`;


    // Spam

    if (analysis.score >= 50) {

        result.classList.add(
            "spam-result"
        );

        resultIcon.textContent =
            "🚨";

        resultTitle.textContent =
            "Likely Spam";

        resultText.textContent =
            "This message contains several characteristics commonly associated with spam or scams.";

        progressBar.style.background =
            "#ef4444";

    }


    // Suspicious

    else if (analysis.score >= 25) {

        result.classList.add(
            "suspicious-result"
        );

        resultIcon.textContent =
            "⚠️";

        resultTitle.textContent =
            "Suspicious Message";

        resultText.textContent =
            "This message contains some suspicious characteristics. Be careful before responding.";

        progressBar.style.background =
            "#f59e0b";

    }


    // Safe

    else {

        result.classList.add(
            "safe-result"
        );

        resultIcon.textContent =
            "✅";

        resultTitle.textContent =
            "Likely Safe";

        resultText.textContent =
            "No major spam indicators were detected in this message.";

        progressBar.style.background =
            "#22c55e";
    }


    // Show warnings

    if (analysis.warnings.length > 0) {

        warnings.classList.remove(
            "hidden"
        );

        warningList.innerHTML = "";


        analysis.warnings.forEach(
            warning => {

                const li =
                    document.createElement(
                        "li"
                    );

                li.textContent =
                    warning;

                warningList.appendChild(
                    li
                );
            }
        );

    } else {

        warnings.classList.add(
            "hidden"
        );

        warningList.innerHTML = "";
    }

}


// Clear Everything

function clearMessage() {

    messageInput.value = "";

    charCount.textContent = "0";

    result.classList.add(
        "hidden"
    );

    scoreBox.classList.add(
        "hidden"
    );

    warnings.classList.add(
        "hidden"
    );

    progressBar.style.width =
        "0%";

    warningList.innerHTML = "";
}


// Character Counter

messageInput.addEventListener(
    "input",
    () => {

        charCount.textContent =
            messageInput.value.length;

    }
);


// Check Button

checkBtn.addEventListener(
    "click",
    () => {

        showResult(
            messageInput.value
        );

    }
);


// Clear Button

clearBtn.addEventListener(
    "click",
    clearMessage
);


// Spam Example

spamExample.addEventListener(
    "click",
    () => {

        messageInput.value =
            "Congratulations! You won a FREE $1000 cash prize!!! Click here now to claim your reward!";

        charCount.textContent =
            messageInput.value.length;

        showResult(
            messageInput.value
        );

    }
);


// Safe Example

safeExample.addEventListener(
    "click",
    () => {

        messageInput.value =
            "Hey, are we still meeting for lunch tomorrow?";

        charCount.textContent =
            messageInput.value.length;

        showResult(
            messageInput.value
        );

    }
);
