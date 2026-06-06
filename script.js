// ========== LOADER ==========
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 2200);
});

// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    const scrollTop = document.getElementById('scrollTop');
    if (window.scrollY > 300) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ========== SCROLL TO TOP ==========
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== SET MIN DATE ==========
const dateInput = document.getElementById('appointmentDate');
if (dateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().split('T')[0];
}

// ========== SERVICE MODAL DATA ==========
const serviceData = {
    haircut: {
        emoji: '💇‍♀️',
        name: 'Hair Cut & Style',
        price: '₹299 onwards',
        duration: '45-60 minutes',
        description: 'Our expert stylists provide precision cuts tailored to your face shape and lifestyle.',
        includes: ['Consultation', 'Shampoo & Conditioning', 'Professional Cut', 'Blow Dry & Styling', 'Style Tips'],
        images: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400'
    },
    color: {
        emoji: '🎨',
        name: 'Hair Coloring',
        price: '₹799 onwards',
        duration: '2-3 hours',
        description: 'Transform your look with our premium hair coloring services using international products.',
        includes: ['Color Consultation', 'Strand Test', 'Global/Highlight/Balayage', 'Toning', 'Post Color Treatment'],
        images: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400'
    },
    facial: {
        emoji: '💆‍♀️',
        name: 'Facial & Skincare',
        price: '₹499 onwards',
        duration: '60-90 minutes',
        description: 'Revive your skin with our customized facial treatments for all skin types.',
        includes: ['Skin Analysis', 'Deep Cleansing', 'Exfoliation', 'Face Massage', 'Mask & Moisturizing'],
        images: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400'
    },
    nails: {
        emoji: '💅',
        name: 'Nail Art & Care',
        price: '₹399 onwards',
        duration: '45-90 minutes',
        description: 'Express yourself with beautiful nail designs from our certified nail artists.',
        includes: ['Nail Shaping', 'Cuticle Care', 'Base Coat', 'Nail Art Design', 'Top Coat & Finish'],
        images: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400'
    },
    makeup: {
        emoji: '💄',
        name: 'Bridal Makeup',
        price: '₹2999 onwards',
        duration: '3-4 hours',
        description: 'Look your absolute best on your special day with our expert bridal team.',
        includes: ['Pre-bridal Consultation', 'Skin Prep', 'HD Foundation', 'Eye Makeup', 'Hair Styling', 'Touch-up Kit'],
        images: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400'
    },
    spa: {
        emoji: '🌿',
        name: 'Spa & Massage',
        price: '₹999 onwards',
        duration: '60-120 minutes',
        description: 'Relax, rejuvenate and refresh with our holistic spa and massage therapies.',
        includes: ['Welcome Ritual', 'Body Scrub', 'Aromatherapy', 'Full Body Massage', 'Steam & Relaxation'],
        images: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400'
    }
};

// ========== OPEN SERVICE MODAL ==========
function openServiceModal(type) {
    const data = serviceData[type];
    document.getElementById('modalContent').innerHTML = `
        <img src="${data.images}" style="width:100%;height:200px;object-fit:cover;border-radius:15px;margin-bottom:20px">
        <div style="font-size:3rem;text-align:center;margin-bottom:10px">${data.emoji}</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:1.8rem;text-align:center;margin-bottom:8px">${data.name}</h2>
        <p style="text-align:center;color:#6b6b6b;margin-bottom:20px">${data.description}</p>
        <div style="background:#fce8ef;padding:15px;border-radius:12px;margin-bottom:20px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px">
                <span style="font-weight:600">Price:</span>
                <span style="color:#d4849e;font-weight:700">${data.price}</span>
            </div>
            <div style="display:flex;justify-content:space-between">
                <span style="font-weight:600">Duration:</span>
                <span>${data.duration}</span>
            </div>
        </div>
        <h4 style="margin-bottom:12px;color:#2d2d2d">What's Included:</h4>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:25px">
            ${data.includes.map(item => `
                <li style="display:flex;align-items:center;gap:10px;font-size:0.9rem;color:#6b6b6b">
                    <i class="fas fa-check-circle" style="color:#e8a4b8"></i> ${item}
                </li>
            `).join('')}
        </ul>
        <button onclick="closeServiceModal();document.getElementById('booking').scrollIntoView({behavior:'smooth'})" 
            style="width:100%;padding:16px;background:linear-gradient(135deg,#e8a4b8,#f7c5d5,#dda0c0);color:white;border:none;border-radius:12px;font-size:1rem;font-weight:600;cursor:pointer">
            Book This Service
        </button>
    `;
    document.getElementById('serviceModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    document.getElementById('serviceModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========== UPDATE PRICE ==========
function updatePrice() {
    const select = document.getElementById('serviceSelect');
    const selected = select.options[select.selectedIndex];
    const price = selected.getAttribute('data-price');
    const priceDisplay = document.getElementById('priceDisplay');

    if (price) {
        document.getElementById('priceAmount').textContent = `₹${price}`;
        priceDisplay.style.display = 'flex';
    } else {
        priceDisplay.style.display = 'none';
    }
}

// ========== BOOKING FORM SUBMIT ==========
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('clientName').value;
    const phone = document.getElementById('clientPhone').value;
    const email = document.getElementById('clientEmail').value;
    const service = document.getElementById('serviceSelect');
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('timeSlot').value;
    const stylist = document.getElementById('stylistSelect').value;
    const selectedService = service.options[service.selectedIndex];
    const price = selectedService.getAttribute('data-price');

    if (!name || !phone || !email || !service.value || !date || !time) {
        showNotification('Please fill all required fields!');
        return;
    }

    // Store booking data
    window.bookingData = {
        name, phone, email,
        service: selectedService.text.split(' - ')[0],
        date: new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        time: formatTime(time),
        stylist: stylist === 'any' ? 'Any Available Stylist' : getStyleName(stylist),
        price: price ? `₹${price}` : 'TBD',
        priceNum: price || 0
    };

    // Show payment modal
    showPaymentModal();
});

function getStyleName(val) {
    const names = { priya: 'Priya Sharma', ananya: 'Ananya Patel', meera: 'Meera Nair', kavya: 'Kavya Reddy' };
    return names[val] || val;
}

function formatTime(time) {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${hour12}:${m} ${ampm}`;
}

// ========== PAYMENT MODAL ==========
function showPaymentModal() {
    const d = window.bookingData;
    const summary = document.getElementById('bookingSummary');

    summary.innerHTML = `
        <div><span>👤 Name</span><span>${d.name}</span></div>
        <div><span>💇 Service</span><span>${d.service}</span></div>
        <div><span>📅 Date</span><span>${d.date}</span></div>
        <div><span>🕐 Time</span><span>${d.time}</span></div>
        <div><span>👩 Stylist</span><span>${d.stylist}</span></div>
        <div><span>💰 Total Amount</span><span>${d.price}</span></div>
    `;

    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========== PAYMENT TABS ==========
function showPayTab(tab, btn) {
    document.querySelectorAll('.pay-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(tab + 'Tab').classList.add('active');
    btn.classList.add('active');
}

// ========== CARD PREVIEW ==========
function formatCard(input) {
    let value = input.value.replace(/\D/g, '').substring(0, 16);
    input.value = value.replace(/(.{4})/g, '$1 ').trim();
    document.getElementById('previewNumber').textContent = input.value || '•••• •••• •••• ••••';
}

function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
    document.getElementById('previewExpiry').textContent = input.value || 'MM/YY';
}

function updatePreview() {
    const name = document.getElementById('cardName').value;
    document.getElementById('previewName').textContent = name.toUpperCase() || 'YOUR NAME';
}

// ========== SELECT UPI ==========
function selectUPI(el) {
    document.querySelectorAll('.upi-app').forEach(a => a.classList.remove('selected'));
    el.classList.add('selected');
}

// ========== PROCESS PAYMENT ==========
function processPayment() {
    const activeTab = document.querySelector('.pay-tab.active').textContent.trim();

    if (activeTab.includes('Card')) {
        const cardNum = document.getElementById('cardNumber').value;
        const cardName = document.getElementById('cardName').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCvv = document.getElementById('cardCvv').value;

        if (!cardNum || !cardName || !cardExpiry || !cardCvv) {
            showNotification('Please fill all card details!');
            return;
        }
    }

    if (activeTab.includes('UPI')) {
        const upiId = document.getElementById('upiId').value;
        const selectedApp = document.querySelector('.upi-app.selected');
        if (!upiId && !selectedApp) {
            showNotification('Please enter UPI ID or select UPI app!');
            return;
        }
    }

    // Simulate processing
    const btn = document.querySelector('#paymentModal .btn-primary');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    setTimeout(() => {
        closePaymentModal();
        showSuccessModal();
        document.getElementById('bookingForm').reset();
        document.getElementById('priceDisplay').style.display = 'none';
        btn.innerHTML = '<i class="fas fa-lock"></i> Pay Securely';
        btn.disabled = false;
    }, 2500);
}

// ========== SUCCESS MODAL ==========
function showSuccessModal() {
    const d = window.bookingData;
    const bookingId = 'GS' + Math.random().toString(36).substr(2, 8).toUpperCase();

    document.getElementById('successDetails').innerHTML = `
        <div><span>Booking ID</span><span style="color:#d4849e;font-weight:700">${bookingId}</span></div>
        <div><span>Name</span><span>${d.name}</span></div>
        <div><span>Service</span><span>${d.service}</span></div>
        <div><span>Date</span><span>${d.date}</span></div>
        <div><span>Time</span><span>${d.time}</span></div>
        <div><span>Stylist</span><span>${d.stylist}</span></div>
        <div><span>Amount Paid</span><span style="color:#d4849e;font-weight:700">${d.price}</span></div>
    `;

    window.bookingId = bookingId;
    document.getElementById('successModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function downloadReceipt() {
    const d = window.bookingData;
    const receipt = `
GLAMOUR STUDIO - BOOKING RECEIPT
================================
Booking ID: ${window.bookingId}
--------------------------------
Name: ${d.name}
Phone: ${d.phone}
Email: ${d.email}
--------------------------------
Service: ${d.service}
Date: ${d.date}
Time: ${d.time}
Stylist: ${d.stylist}
--------------------------------
Amount Paid: ${d.price}
================================
Thank you for choosing Glamour Studio!
Contact: +91 98765 43210
Address: 123 Beauty Lane, Bangalore
================================
    `;

    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GlamourStudio_Receipt_${window.bookingId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Receipt downloaded successfully!');
}

// ========== GALLERY FILTER ==========
function filterGallery(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.gallery-item').forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.4s ease';
        } else {
            item.style.display = 'none';
        }
    });
}

// ========== TESTIMONIAL SLIDER ==========
let currentSlide = 0;
const totalSlides = 4;
let autoSlideInterval;

function initSlider() {
    const dotsContainer = document.getElementById('sliderDots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
    startAutoSlide();
}

function slideTestimonial(direction) {
    currentSlide += direction;
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    updateSlider();
    resetAutoSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
    resetAutoSlide();
}

function updateSlider() {
    const isMobile = window.innerWidth <= 768;
    const slideWidth = isMobile ? 100 : 33.33;
    document.getElementById('testimonialTrack').style.transform = `translateX(-${currentSlide * slideWidth}%)`;
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function startAutoSlide() {
    autoSlideInterval = setInterval(() => slideTestimonial(1), 4000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

initSlider();

// ========== OFFERS ==========
function copyCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showNotification(`Code "${code}" copied to clipboard!`);
    });
}

function bookOffer() {
    document.getElementById('serviceSelect').value = 'package';
    updatePrice();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    showNotification('Beauty Package selected! Fill in your details to book.');
}

function shareOffer() {
    if (navigator.share) {
        navigator.share({
            title: 'Glamour Studio - Refer & Earn',
            text: 'Visit Glamour Studio and get amazing beauty treatments! Use my referral.',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        showNotification('Link copied! Share it with your friends.');
    }
}

// ========== CONTACT FORM ==========
function sendMessage(e) {
    e.preventDefault();
    showNotification('Message sent! We will get back to you soon.');
    e.target.reset();
}

// ========== NEWSLETTER ==========
function subscribe() {
    const input = document.querySelector('.newsletter-form input');
    if (input.value) {
        showNotification('Subscribed successfully! Welcome to Glamour Studio!');
        input.value = '';
    } else {
        showNotification('Please enter your email address!');
    }
}

// ========== NOTIFICATION ==========
function showNotification(message) {
    const notification = document.getElementById('notification');
    document.getElementById('notificationText').textContent = message;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3500);
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .team-card, .gallery-item, .offer-card, .why-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== CLOSE MODALS ON OUTSIDE CLICK ==========
document.getElementById('serviceModal').addEventListener('click', function(e) {
    if (e.target === this) closeServiceModal();
});

document.getElementById('paymentModal').addEventListener('click', function(e) {
    if (e.target === this) closePaymentModal();
});

document.getElementById('successModal').addEventListener('click', function(e) {
    if (e.target === this) closeSuccessModal();
});