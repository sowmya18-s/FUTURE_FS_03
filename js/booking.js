/* 
=========================================
   ÉLAN BOUTIQUE - APPOINTMENT ENGINE
   Luxury Booking Form & Validation (2026)
=========================================
*/

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('elan-booking-form');
    const occasionGrid = document.getElementById('occasion-picker');
    const dateInput = document.getElementById('booking-date');
    const successOverlay = document.getElementById('booking-success-modal');
    const successContent = document.getElementById('booking-success-content');

    // 1. Minimum Date Constraint (Tomorrow onwards)
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Format to YYYY-MM-DD
        const yyyy = tomorrow.getFullYear();
        let mm = tomorrow.getMonth() + 1; // Months start at 0
        let dd = tomorrow.getDate();

        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;

        const minDate = `${yyyy}-${mm}-${dd}`;
        dateInput.setAttribute('min', minDate);
        dateInput.value = minDate; // Default to tomorrow
    }

    // 2. Custom Occasion Card Selector Behavior
    if (occasionGrid) {
        const cards = occasionGrid.querySelectorAll('.occasion-card');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Deactivate all cards
                cards.forEach(c => c.classList.remove('active'));
                
                // Activate current
                card.classList.add('active');
                
                // Select internal radio input
                const radio = card.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });
    }

    // 3. Deep Linking & Pre-filling Form fields
    parseUrlParams();

    function parseUrlParams() {
        const params = new URLSearchParams(window.location.search);
        
        // Check for product pre-fill
        const productName = params.get('product');
        const productSize = params.get('size');
        const messageBox = document.getElementById('booking-message');

        if (productName && messageBox) {
            // Set occasion to Personal Styling
            setOccasionValue('Personal Styling');
            
            // Write description
            let text = `Hello ÉLAN Atelier,\n\nI am highly interested in the "${productName}"`;
            if (productSize) {
                text += ` (Size: ${productSize})`;
            }
            text += `. I would love to schedule a personal styling session to try this garment and look at matching collections.`;
            
            messageBox.value = text;
        }

        // Check for general service pre-fill
        const serviceParam = params.get('service');
        if (serviceParam) {
            if (serviceParam === 'styling') {
                setOccasionValue('Personal Styling');
            } else if (serviceParam === 'tailoring') {
                setOccasionValue('Custom Stitching');
            }
        }
    }

    function setOccasionValue(value) {
        if (!occasionGrid) return;
        const cards = occasionGrid.querySelectorAll('.occasion-card');
        cards.forEach(card => {
            const radio = card.querySelector('input[type="radio"]');
            if (radio && radio.value === value) {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                radio.checked = true;
            }
        });
    }

    // 4. Form Validation & Simulation
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous errors
            clearFormErrors();

            // Inputs
            const nameEl = document.getElementById('booking-name');
            const phoneEl = document.getElementById('booking-phone');
            const emailEl = document.getElementById('booking-email');
            const dateEl = document.getElementById('booking-date');

            let isValid = true;

            // Name check
            if (nameEl.value.trim().length < 3) {
                showInputError(nameEl, "Please enter your full name (minimum 3 characters)");
                isValid = false;
            }

            // Phone check (10 digits)
            const phoneVal = phoneEl.value.trim().replace(/\D/g, '');
            if (phoneVal.length < 10) {
                showInputError(phoneEl, "Please enter a valid 10-digit mobile number");
                isValid = false;
            }

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailEl.value.trim())) {
                showInputError(emailEl, "Please enter a valid email address");
                isValid = false;
            }

            // Date check
            if (!dateEl.value) {
                showInputError(dateEl, "Please select an appointment date");
                isValid = false;
            }

            if (isValid) {
                // Simulate Luxury submission spinner loader
                const submitBtn = bookingForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Registering Request...';

                setTimeout(() => {
                    // Restore button
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;

                    // Retrieve selected values
                    const clientName = nameEl.value.trim();
                    const appointmentDate = formatDateReadable(dateEl.value);
                    const selectedOccasion = bookingForm.querySelector('input[name="occasion"]:checked').value;
                    
                    // Assign a personal designer dynamically
                    let designerName = "Aishwarya Rao (Creative Director)";
                    if (selectedOccasion === "Custom Stitching") designerName = "Master Tailor & Drape Specialist";
                    else if (selectedOccasion === "Festive Shopping") designerName = "Senior Atelier Consultant";

                    // Show Success Modal
                    triggerSuccessModal(clientName, appointmentDate, selectedOccasion, designerName);
                    
                    // Reset Form
                    bookingForm.reset();
                    setOccasionValue('Bridal Consultation'); // Reset occasion check
                    if (dateInput) {
                        // Reset tomorrow date
                        const today = new Date();
                        const tomorrow = new Date(today);
                        tomorrow.setDate(tomorrow.getDate() + 1);
                        let mm = tomorrow.getMonth() + 1;
                        let dd = tomorrow.getDate();
                        if (mm < 10) mm = '0' + mm;
                        if (dd < 10) dd = '0' + dd;
                        dateInput.value = `${tomorrow.getFullYear()}-${mm}-${dd}`;
                    }

                }, 1500);
            }
        });
    }

    // Helper functions for validation messages
    function showInputError(element, message) {
        element.style.borderColor = "#E85D44";
        
        // Check if message label already exists
        let errorMsg = element.parentNode.querySelector('.error-label');
        if (!errorMsg) {
            errorMsg = document.createElement('span');
            errorMsg.className = 'error-label';
            errorMsg.style.color = '#E85D44';
            errorMsg.style.fontSize = '1.1rem';
            errorMsg.style.marginTop = '0.5rem';
            errorMsg.style.display = 'block';
            errorMsg.style.letterSpacing = '0.05em';
            element.parentNode.appendChild(errorMsg);
        }
        errorMsg.textContent = message;
    }

    function clearFormErrors() {
        const controls = document.querySelectorAll('.form-control');
        controls.forEach(c => {
            c.style.borderColor = ''; // reset borders
        });

        const labels = document.querySelectorAll('.error-label');
        labels.forEach(l => l.remove());
    }

    // Format YYYY-MM-DD to e.g. "Thursday, June 18, 2026"
    function formatDateReadable(dateStr) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateObj = new Date(dateStr);
        return dateObj.toLocaleDateString('en-US', options);
    }

    // 5. Success Modal trigger & HTML assembly
    function triggerSuccessModal(name, date, occasion, stylist) {
        if (!successOverlay || !successContent) return;

        successContent.innerHTML = `
            <button class="modal-close" id="success-close-btn" aria-label="Close Modal"><i class="fa-solid fa-xmark"></i></button>
            <div class="success-icon">
                <i class="fa-solid fa-circle-check"></i>
            </div>
            <h2 class="success-title">Atelier Consultation Scheduled</h2>
            <p class="success-message" style="margin-bottom: 3rem;">
                Dear <strong>${name}</strong>, we are pleased to confirm that your booking request has been registered at our Jubilee Hills studio.
            </p>
            
            <div class="glass-card" style="text-align: left; padding: 2.5rem; margin-bottom: 3.5rem; border-color: var(--border-color);">
                <div style="margin-bottom: 1.5rem; font-size:1.4rem;">
                    <span style="color: var(--text-muted); text-transform: uppercase; letter-spacing:0.1em; display:block; font-size:1.1rem; margin-bottom:0.3rem;">Service Selection</span>
                    <strong>${occasion}</strong>
                </div>
                <div style="margin-bottom: 1.5rem; font-size:1.4rem;">
                    <span style="color: var(--text-muted); text-transform: uppercase; letter-spacing:0.1em; display:block; font-size:1.1rem; margin-bottom:0.3rem;">Date & Time</span>
                    <strong>${date} (Between 11:30 AM - 1:30 PM slot)</strong>
                </div>
                <div style="font-size:1.4rem;">
                    <span style="color: var(--text-muted); text-transform: uppercase; letter-spacing:0.1em; display:block; font-size:1.1rem; margin-bottom:0.3rem;">Assigned Consultant</span>
                    <strong style="color: var(--accent-gold);"><i class="fa-solid fa-feather"></i> ${stylist}</strong>
                </div>
            </div>
            
            <p class="success-message" style="font-size: 1.4rem; color: var(--text-muted);">
                A summary of guidelines and digital calendar link has been sent to your email. Our concierge desk will contact you shortly to confirm the exact hour slot.
            </p>
            
            <button class="btn btn-primary" id="success-btn-close" style="margin-top: 3rem; width: 100%;">Done</button>
        `;

        successOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling

        // Close functions
        const closeBtn = document.getElementById('success-close-btn');
        const doneBtn = document.getElementById('success-btn-close');

        const closeSuccess = () => {
            successOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeBtn.addEventListener('click', closeSuccess);
        doneBtn.addEventListener('click', closeSuccess);
        
        successOverlay.addEventListener('click', (e) => {
            if (e.target === successOverlay) closeSuccess();
        });
    }
});
