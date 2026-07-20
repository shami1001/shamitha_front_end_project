// js/booking.js

// This function runs only on the Booking Page
if (window.location.pathname.includes("booking.html")) {
    
    function bookAppointment(serviceName, date, time) {
        const user = db.getCurrentUser();
        
        if (!user) {
            alert("Please login first!");
            return;
        }

        const newAppointment = {
            id: Date.now(), // Unique ID
            userId: user.email,
            service: serviceName,
            date: date,
            time: time,
            status: "Pending"
        };

        // Get existing appointments, add new one, and save back
        const appointments = db.get('appointments');
        appointments.push(newAppointment);
        db.save('appointments', appointments);
        
        alert("Appointment booked successfully!");
    }
}