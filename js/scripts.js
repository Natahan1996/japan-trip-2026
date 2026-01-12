document.addEventListener('DOMContentLoaded', () => {
    const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    const body = document.body;

    // 1. Initialize Theme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
        if (currentTheme === 'autumn-mode') {
            toggleSwitch.checked = true;
        }
    } else {
        body.classList.add('spring-mode'); // Default
    }

    // 2. Render content based on initial state
    renderAllContent();

    // 3. Theme Switch Event
    toggleSwitch.addEventListener('change', function (e) {
        if (e.target.checked) {
            body.classList.replace('spring-mode', 'autumn-mode');
            localStorage.setItem('theme', 'autumn-mode');
        } else {
            body.classList.replace('autumn-mode', 'spring-mode');
            localStorage.setItem('theme', 'spring-mode');
        }
        renderAllContent(); // Re-render dynamic components
    });
});

function getActiveSeason() {
    return document.body.classList.contains('autumn-mode') ? 'autumn' : 'spring';
}

function renderAllContent() {
    const seasonKey = getActiveSeason();
    const data = tripData[seasonKey]; // from data.js

    // A. Countdown Logic
    const countdownEl = document.getElementById('countdown-timer');
    if (countdownEl) {
        updateCountdown(data.startDate, seasonKey);
    }

    // B. Itinerary Render
    const itineraryContainer = document.getElementById('itinerary-container');
    const modeLabel = document.getElementById('itinerary-mode-label');
    if (itineraryContainer && data.itinerary) {
        modeLabel.innerText = seasonKey === 'spring' ? '🌸 Spring Route' : '🍁 Autumn Route';
        itineraryContainer.innerHTML = ''; // Clear previous

        const borderColor = seasonKey === 'spring' ? 'border-info' : 'border-danger';
        const badgeColor = seasonKey === 'spring' ? 'bg-info text-dark' : 'bg-danger';

        data.itinerary.forEach(day => {
            const card = document.createElement('div');
            card.className = `card mb-4 border-start border-4 ${borderColor}`;
            card.innerHTML = `
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h5 class="card-title m-0">Day ${day.day}: ${day.title}</h5>
                        <span class="badge ${badgeColor}">${day.highlight}</span>
                    </div>
                    <p class="card-text">${day.description}</p>
                </div>
            `;
            itineraryContainer.appendChild(card);
        });
    }

    // C. Costs Render
    const costTableBody = document.getElementById('cost-table-body');
    const totalDisplay = document.getElementById('total-cost-display');
    if (costTableBody && data.costs) {
        costTableBody.innerHTML = '';
        let total = 0;

        data.costs.forEach(item => {
            total += item.amount;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.category}</td>
                <td>${item.daily ? 'Daily Avg' : 'One-time'}</td>
                <td class="text-end">$${item.amount.toLocaleString()}</td>
                <td><small class="text-muted">${item.note}</small></td>
            `;
            costTableBody.appendChild(row);
        });

        totalDisplay.innerText = `$${total.toLocaleString()}`;
    }
}

// Countdown Helper
let countdownInterval;
function updateCountdown(dateString, season) {
    const countdownEl = document.getElementById('countdown-timer');
    const targetDate = new Date(dateString + ' 00:00:00').getTime();

    if (countdownInterval) clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownEl.innerHTML = "TRIP STARTED!";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        countdownEl.innerHTML = `${days}d ${hours}h until ${season === 'spring' ? 'Sakura' : 'Momiji'}`;
    }, 1000);
}
