let birthdayData = null;

// Backup data in case JSON fetch fails on Vercel
const backupData = {
    birthday: "2007-04-29",
    anniversaryDate: "2024-05-20T00:00:00"
};

async function initApp() {
    try {
        // Fetching without './' is usually more stable on Vercel
        const response = await fetch('data.json');
        if (!response.ok) throw new Error("JSON not found");
        birthdayData = await response.json();
    } catch (error) {
        console.warn("Using backup data because JSON could not be loaded.");
        birthdayData = backupData;
    }
    
    // Start the timer if you have a #timer element in your HTML
    if (document.getElementById('timer')) {
        startTimer(birthdayData.anniversaryDate);
    }
}

function checkDate() {
    const inputDate = document.getElementById('birthdate-input').value;
    
    if (!birthdayData) {
        alert("Loading... please try again in a second.");
        return;
    }

    // Exact string comparison for April 29, 2007
    if (inputDate === birthdayData.birthday) {
        unlockSurprise();
    } else {
        alert("Incorrect date! Hint: April 29, 2007 ❤️");
    }
}

function unlockSurprise() {
    const unlockScreen = document.getElementById('unlock-screen');
    const mainContent = document.getElementById('main-content');

    if (unlockScreen && mainContent) {
        // We use both class and direct style to ensure it hides/shows
        unlockScreen.classList.add('hidden');
        unlockScreen.style.display = 'none';
        
        mainContent.classList.remove('hidden');
        mainContent.style.display = 'block';
        window.scrollTo(0, 0);
    }
}

function startTimer(dateString) {
    const target = new Date(dateString).getTime();
    const timerElement = document.getElementById('timer');

    setInterval(() => {
        const now = new Date().getTime();
        const diff = now - target;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        if (timerElement) {
            timerElement.innerText = `${d}d : ${h}h : ${m}m : ${s}s`;
        }
    }, 1000);
}

// Initialize on load
initApp();