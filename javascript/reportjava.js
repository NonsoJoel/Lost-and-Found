// --- PHOTO PREVIEW ---
const fileInput = document.getElementById('file-input');
const photoPreview = document.getElementById('photo-preview');
let photoBase64 = null; // will hold the base64 string of the uploaded image

fileInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            photoBase64 = e.target.result; // save base64 for storage
            photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
});

// --- FORM SUBMISSION & LOCALSTORAGE SAVE ---
const reportForm = document.getElementById('reportForm');

reportForm.addEventListener('submit', function (e) {
    e.preventDefault(); // stop normal form submission

    // Collect all field values
    const inputs   = reportForm.querySelectorAll('input[type="text"]');
    const itemName = inputs[0].value.trim();
    const location = inputs[1].value.trim();
    const description = reportForm.querySelector('textarea').value.trim();
    const itemreporter = inputs[2].value.trim();
    const itemcontacts = inputs[3].value.trim();
    const itemstatus = document.getElementById("id-select").value;

    if (!itemName || !location) {
        alert('Please fill in all required fields.');
        return;
    }

    // Build a single item object
    const newItem = {
        id: Date.now(),                          // unique ID based on timestamp
        name: itemName,
        description: description,
        location: location,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        photo: photoBase64 || null,            // base64 image or null
        reporter: itemreporter,
        contacts: itemcontacts,
        status: itemstatus
    };


    // Load existing items array from localStorage (or start fresh)
    const existingItems = JSON.parse(localStorage.getItem('lostFoundItems') || "[]") ;

    // Add the new item and save back
    existingItems.push(newItem);
    localStorage.setItem('lostFoundItems', JSON.stringify(existingItems));

    // Feedback to user
    alert(`✅ "${itemName}" has been reported successfully!`);
    reportForm.reset();
    photoPreview.innerHTML = '<span class="plus-icon">+</span>';
    photoBase64 = null;
});