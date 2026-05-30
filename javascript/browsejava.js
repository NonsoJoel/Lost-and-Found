// --- LOAD & RENDER ITEMS FROM LOCALSTORAGE ---
const itemsGrid = document.getElementById('itemsGrid');

function renderStoredItems() {

    // Remove any previously rendered dynamic cards (avoids duplicates on refresh)
    document.querySelectorAll('.item-card.dynamic').forEach(c => c.remove());

    const storedItems = JSON.parse(localStorage.getItem('lostFoundItems') || "[]");

    storedItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card dynamic';

        // Use uploaded photo if available, otherwise show a placeholder colour block
        const imgContent = item.photo
        ? `<img src="${item.photo}" alt="${item.name}" class="item-image">`
        : `<div class="item-image" style="background:#dfe6ed;display:flex;align-items:center;justify-content:center;font-size:3rem;">📦</div>`;

        card.innerHTML = `
        ${imgContent}
        <div class="item-info">
            <h3 class="item-name">${item.name}</h3>
            <p class="item-details">
                <b>Date:</b> ${item.date}<br>
                <b>Location:</b> ${item.location}
                ${item.description ? `<br><b>Description:</b> ${item.description}` : ''}<br>
                <b>Reporter:</b> ${item.reporter}<br>
                <b>Contacts:</b> ${item.contacts}<br>
            </p>
            <div class="${item.status}-btn">${item.status}</div>
        </div>
        `;

        itemsGrid.appendChild(card);
    });

    // Re-run search filter so newly added cards respect any active search
    applySearch();
}

        // --- SEARCH FUNCTIONALITY ---
const searchInput = document.getElementById('searchInput');

function applySearch() {
    const value = searchInput.value.toLowerCase();
    document.querySelectorAll('.item-card').forEach(card => {
        const name    = card.querySelector('.item-name').innerText.toLowerCase();
        const details = card.querySelector('.item-details').innerText.toLowerCase();
        card.style.display = (name.includes(value) || details.includes(value)) ? 'block' : 'none';
    });
}

searchInput.addEventListener('input', applySearch);

// Run on page load
renderStoredItems();