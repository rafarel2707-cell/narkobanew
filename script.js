// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animasi saat scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe semua card
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.info-card, .gallery-item, .content-box');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formMessage = document.getElementById('formMessage');
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validasi sederhana
        if (name && email && phone && subject && message) {
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.';
            contactForm.reset();

            // Sembunyikan pesan setelah 5 detik
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        } else {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Mohon lengkapi semua field yang diperlukan.';
        }
    });
}

// Gallery Image Upload Handler
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fileInput = document.getElementById('imageUpload');
        const titleInput = document.getElementById('imageTitle');
        const descInput = document.getElementById('imageDesc');
        const galleryGrid = document.getElementById('galleryGrid');

        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();

            reader.onload = function (e) {
                // Buat gallery item baru
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.style.opacity = '0';
                galleryItem.style.transform = 'translateY(30px)';

                galleryItem.innerHTML = `
                    <img src="${e.target.result}" alt="${titleInput.value}" class="gallery-image">
                    <div class="gallery-caption">
                        <h3>${titleInput.value}</h3>
                        <p>${descInput.value}</p>
                        <button class="delete-btn" onclick="deleteGalleryItem(this)">🗑️ Hapus</button>
                    </div>
                `;

                // Tambahkan ke awal gallery
                galleryGrid.insertBefore(galleryItem, galleryGrid.firstChild);

                // Animasi masuk
                setTimeout(() => {
                    galleryItem.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    galleryItem.style.opacity = '1';
                    galleryItem.style.transform = 'translateY(0)';
                }, 100);

                // Reset form
                uploadForm.reset();

                // Tampilkan notifikasi
                alert('✅ Gambar berhasil diupload!');
            };

            reader.readAsDataURL(fileInput.files[0]);
        }
    });
}

// Fungsi untuk hapus gallery item
function deleteGalleryItem(button) {
    if (confirm('Apakah Anda yakin ingin menghapus gambar ini?')) {
        const galleryItem = button.closest('.gallery-item');
        galleryItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        galleryItem.style.opacity = '0';
        galleryItem.style.transform = 'scale(0.8)';

        setTimeout(() => {
            galleryItem.remove();
        }, 300);
    }
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

// Counter Animation untuk emergency numbers
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
};

// Button Click Effects
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Console Message
console.log('%c Stop Narkoba! ', 'background: #667eea; color: white; font-size: 20px; padding: 10px;');
console.log('Website ini dibuat untuk kampanye anti narkoba. Mari bersama melawan narkoba!');