// --- Modal Functions (Used on ALL Pages) ---

function showContactPopup() {
    document.getElementById('contact-modal').style.display = 'block';
}

function hideContactPopup() {
    document.getElementById('contact-modal').style.display = 'none';
}

// Close the modal if the user clicks anywhere outside of it
window.onclick = function(event) {
    const modal = document.getElementById('contact-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}