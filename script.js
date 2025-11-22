const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value
        };
        
        // Display confirmation
        showConfirmation(formData);
        
        // Reset form
        this.reset();
    });
}

function showConfirmation(data) {
    const confirmationDetails = document.getElementById('confirmationDetails');
    
    confirmationDetails.innerHTML = `
        <div class="confirmation-detail">
            <strong>Name:</strong> ${data.name}
        </div>
        <div class="confirmation-detail">
            <strong>Email:</strong> ${data.email}
        </div>
        <div class="confirmation-detail">
            <strong>Phone:</strong> ${data.phone}
        </div>
        <div class="confirmation-detail">
            <strong>Service:</strong> ${data.service}
        </div>
        <div class="confirmation-detail">
            <strong>Date:</strong> ${new Date(data.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
        <div class="confirmation-detail">
            <strong>Time:</strong> ${data.time}
        </div>
    `;
    
    document.getElementById('confirmationModal').classList.add('show');
}

function closeModal() {
    document.getElementById('confirmationModal').classList.remove('show');
}

function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('confirmationModal');
    if (event.target === modal) {
        closeModal();
    }
});
