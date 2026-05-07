const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const successModal = document.getElementById('successModal');
const joinForm = document.getElementById('joinForm');
const pageName = document.body.dataset.page || '';

window.addEventListener('scroll', () => {
    if (!navbar) {
        return;
    }

    if (window.scrollY > 50 || document.body.classList.contains('inner-page')) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

if (document.body.classList.contains('inner-page') && navbar) {
    navbar.classList.add('scrolled');
}

menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');

    const icon = menuToggle.querySelector('i');
    if (!navLinks || !icon) {
        return;
    }

    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        navLinks.style.cssText = `
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            padding: 1rem;
            box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        `;
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        navLinks.style.cssText = '';
    }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href) {
            return;
        }

        const target = document.querySelector(href);
        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        navLinks?.classList.remove('active');
        if (menuToggle) {
            const icon = menuToggle.querySelector('i');
            icon?.classList.remove('fa-times');
            icon?.classList.add('fa-bars');
        }
        if (navLinks) {
            navLinks.style.cssText = '';
        }
    });
});

document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('active');
        if (navLinks) {
            navLinks.style.cssText = '';
        }
        const icon = menuToggle?.querySelector('i');
        icon?.classList.remove('fa-times');
        icon?.classList.add('fa-bars');
    });
});

const kegiatanTabs = document.querySelectorAll('.kegiatan-tab');
const kegiatanPanels = document.querySelectorAll('.kegiatan-panel');

kegiatanTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        if (!tabId) {
            return;
        }

        kegiatanTabs.forEach((item) => item.classList.remove('active'));
        kegiatanPanels.forEach((panel) => panel.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tabId)?.classList.add('active');
    });
});

if (joinForm) {
    joinForm.addEventListener('submit', handleSubmit);
}

function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);

    successModal?.classList.add('active');
    event.target.reset();
}

function closeModal() {
    successModal?.classList.remove('active');
}

window.closeModal = closeModal;

successModal?.addEventListener('click', (event) => {
    if (event.target === successModal) {
        closeModal();
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.struktur-card, .sie-card, .kegiatan-card, .penghargaan-card, .materi-card, .filosofi-card').forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(element);
});

createGalleryLightbox();
createFloatingAssistant();
createScrollTopButton();

function createGalleryLightbox() {
    const galleryImages = document.querySelectorAll('.galeri-item img, .piagam-item img');
    if (!galleryImages.length) {
        return;
    }

    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" type="button" aria-label="Tutup foto">
                <i class="fas fa-times"></i>
            </button>
            <img class="lightbox-image" src="" alt="">
            <div class="lightbox-caption">
                <h3></h3>
                <p></p>
            </div>
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxTitle = lightbox.querySelector('.lightbox-caption h3');
    const lightboxText = lightbox.querySelector('.lightbox-caption p');

    galleryImages.forEach((image) => {
        image.addEventListener('click', () => {
            const wrapper = image.closest('.galeri-item, .piagam-item');
            const title = wrapper?.querySelector('h4')?.textContent || image.alt || 'Galeri Laskar Hijau';
            const description = wrapper?.querySelector('p')?.textContent || 'Dokumentasi kegiatan Laskar Hijau.';

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightboxTitle.textContent = title;
            lightboxText.textContent = description;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

function createFloatingAssistant() {
    const tools = document.createElement('div');
    tools.className = 'floating-tools';

    const assistant = document.createElement('div');
    assistant.className = 'assistant-widget';
    assistant.innerHTML = `
        <div class="assistant-panel" id="assistantPanel">
            <div class="assistant-header">
                <h3>Asisten Pemandu</h3>
                <p>Tanyakan hal singkat seputar halaman, menu, atau kegiatan Laskar Hijau.</p>
            </div>
            <div class="assistant-messages" id="assistantMessages">
                <div class="assistant-message bot">Halo, saya siap membantu. Coba tanya tentang galeri, cara gabung, materi, atau profil Laskar Hijau.</div>
            </div>
            <div class="assistant-suggestions">
                <button class="assistant-chip" type="button">Cara gabung</button>
                <button class="assistant-chip" type="button">Apa isi galeri?</button>
                <button class="assistant-chip" type="button">Materi apa saja?</button>
            </div>
            <form class="assistant-form" id="assistantForm">
                <input class="assistant-input" id="assistantInput" type="text" placeholder="Tulis pertanyaan Anda..." />
                <button class="assistant-send" type="submit" aria-label="Kirim pertanyaan">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </form>
        </div>
        <button class="assistant-toggle" id="assistantToggle" type="button" aria-label="Buka asisten pemandu">
            <i class="fas fa-comments"></i>
        </button>
    `;

    tools.appendChild(assistant);
    document.body.appendChild(tools);

    const panel = document.getElementById('assistantPanel');
    const toggle = document.getElementById('assistantToggle');
    const form = document.getElementById('assistantForm');
    const input = document.getElementById('assistantInput');
    const messages = document.getElementById('assistantMessages');

    const addMessage = (text, type) => {
        const message = document.createElement('div');
        message.className = `assistant-message ${type}`;
        message.textContent = text;
        messages?.appendChild(message);
        if (messages) {
            messages.scrollTop = messages.scrollHeight;
        }
    };

    const getAssistantReply = (question) => {
        const text = question.toLowerCase();

        if (text.includes('gabung') || text.includes('daftar') || text.includes('join')) {
            return 'Untuk bergabung, buka menu Join. Di sana ada informasi kegiatan dan formulir pendaftaran yang bisa langsung diisi.';
        }
        if (text.includes('galeri') || text.includes('foto') || text.includes('gambar')) {
            return pageName === 'gallery'
                ? 'Di halaman ini Anda bisa klik foto agar tampil lebih besar. Galeri berisi dokumentasi kegiatan, briefing, presentasi, dan pengelolaan sampah.'
                : 'Galeri ada di menu Gallery. Di sana tersedia dokumentasi kegiatan Laskar Hijau dan sekarang foto bisa diklik untuk diperbesar.';
        }
        if (text.includes('materi') || text.includes('belajar')) {
            return 'Materi Laskar Hijau mencakup hidroponik, 4R, ecobrick, zero waste, eco enzyme, biopori, TOGA, dan materi lingkungan lainnya.';
        }
        if (text.includes('profil') || text.includes('visi') || text.includes('misi') || text.includes('divisi')) {
            return 'Menu Profile memuat visi, misi, struktur organisasi, serta divisi seperti Sie 4R, Komposter, Kreatif, PKWU, dan Satpol PP.';
        }
        if (text.includes('kegiatan') || text.includes('program')) {
            return 'Menu Activities berisi program kerja primer dan sekunder, seperti Green Camp, Jumat Bersih, workshop pupuk, recycle shop, dan bakti sosial.';
        }
        if (text.includes('kontak') || text.includes('alamat')) {
            return 'Kontak dan alamat organisasi ada di bagian footer website, yaitu SMKN 1 Banyuwangi, Jl. Wijaya Kusuma No. 1.';
        }

        return 'Saya bisa bantu arahkan ke menu Profile, Activities, Materials, Join, atau Gallery. Coba tulis kebutuhan Anda dengan kata kunci seperti "cara gabung" atau "materi".';
    };

    toggle?.addEventListener('click', () => {
        panel?.classList.toggle('active');
    });

    form?.addEventListener('submit', (event) => {
        event.preventDefault();
        const question = input?.value.trim();
        if (!question) {
            return;
        }

        addMessage(question, 'user');
        addMessage(getAssistantReply(question), 'bot');
        input.value = '';
    });

    document.querySelectorAll('.assistant-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            const question = chip.textContent?.trim() || '';
            addMessage(question, 'user');
            addMessage(getAssistantReply(question), 'bot');
        });
    });
}

function createScrollTopButton() {
    const tools = document.querySelector('.floating-tools');
    if (!tools) {
        return;
    }

    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-top-btn';
    scrollButton.type = 'button';
    scrollButton.setAttribute('aria-label', 'Kembali ke atas');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    tools.appendChild(scrollButton);

    const toggleScrollButton = () => {
        if (window.scrollY > 320) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    };

    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', toggleScrollButton);
    toggleScrollButton();
}
