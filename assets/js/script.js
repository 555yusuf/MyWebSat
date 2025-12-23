document.addEventListener('DOMContentLoaded', () => {

    // --- Typewriter Effect ---
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const text = typewriterElement.getAttribute('data-text');
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typewriterElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50); // Speed in ms
            }
        }
        // Start after 1 second
        setTimeout(typeWriter, 1000);
    }

    // --- Translations Data ---
    const translations = {
        en: {
            nav: {
                home: "Home",
                about: "About",
                education: "Education",
                skills: "Skills",
                experience: "Experience",
                projects: "Projects",
                contact: "Contact"
            },
            hero: {
                title: "Computer Engineering Student | Programming Tutor | Embedded Systems Enthusiast",
                subtitle: "Building the bridge between Software and Hardware."
            },
            about: {
                heading: "About Me",
                text: "I am a second-year Computer Engineering student at Zonguldak Bülent Ecevit University with a strong passion for software development and embedded systems. Alongside my studies, I work as a programming tutor."
            },
            buttons: {
                contact: "Contact Me",
                download: "Download CV"
            },
            experience: {
                tutor: {
                    title: "Programming Tutor",
                    date: "Current",
                    desc: "Teaching core engineering subjects (Algorithms, Math, Electronics). Simplifying complex logic for students."
                },
                accountant: {
                    title: "Accountant at Beko",
                    date: "1 Year",
                    desc: "Managed financial records."
                }
            },
            projects: {
                bionic: {
                    status: "In Progress",
                    title: "Bionic Hand (Smart Prosthetic Prototype)",
                    role: "Lead Developer / Hardware Designer",
                    desc: "Developing a smart bionic hand designed to mimic human gestures using embedded systems. This project bridges the gap between biological mechanics and digital control."
                }
            },
            contact: {
                getInTouch: "Get In Touch",
                desc: "Have a project in mind or just want to say hi? Feel free to reach out!",
                send: "Send Message"
            },
            footer: {
                text: "Built with Code and Coffee."
            }
        },
        tr: {
            nav: {
                home: "Ana Sayfa",
                about: "Hakkımda",
                education: "Eğitim",
                skills: "Yetenekler",
                experience: "Deneyim",
                projects: "Projeler",
                contact: "İletişim"
            },
            hero: {
                title: "Bilgisayar Mühendisliği Öğrencisi | Yazılım Eğitmeni | Gömülü Sistemler Tutkunu",
                subtitle: "Yazılım ve Donanım arasındaki köprüyü kuruyorum."
            },
            about: {
                heading: "Hakkımda",
                text: "Zonguldak Bülent Ecevit Üniversitesi'nde yazılım geliştirme ve gömülü sistemlere tutkulu 2. sınıf Bilgisayar Mühendisliği öğrencisiyim. Çalışmalarımın yanı sıra programlama eğitimi veriyorum."
            },
            buttons: {
                contact: "İletişime Geç",
                download: "CV İndir"
            },
            experience: {
                tutor: {
                    title: "Yazılım Eğitmeni",
                    date: "Güncel",
                    desc: "Temel mühendislik derslerini (Algoritmalar, Matematik, Elektronik) öğretiyorum. Karmaşık mantığı öğrenciler için basitleştiriyorum."
                },
                accountant: {
                    title: "Muhasebeci - Beko",
                    date: "1 Yıl",
                    desc: "Finansal kayıtları yönettim."
                }
            },
            projects: {
                bionic: {
                    status: "Devam Ediyor",
                    title: "Biyonik El (Akıllı Protez Prototipi)",
                    role: "Baş Geliştirici / Donanım Tasarımcısı",
                    desc: "İnsan jestlerini taklit etmek için tasarlanmış akıllı bir biyonik el geliştiriyorum. Bu proje, biyolojik mekanik ile dijital kontrol arasındaki boşluğu dolduruyor."
                }
            },
            contact: {
                getInTouch: "İletişime Geçin",
                desc: "Aklınızda bir proje mi var ya da sadece merhaba demek mi istiyorsunuz? Bana ulaşın!",
                send: "Mesaj Gönder"
            },
            footer: {
                text: "Kod ve Kahve ile yapılmıştır."
            }
        },
        ar: {
            nav: {
                home: "الرئيسية",
                about: "نبذة عني",
                education: "التعليم",
                skills: "المهارات",
                experience: "الخبرة",
                projects: "المشاريع",
                contact: "اتصل بي"
            },
            hero: {
                title: "طالب هندسة حاسوب | مدرس برمجة | شغوف بالأنظمة المدمجة",
                subtitle: "بناء الجسور بين البرمجيات والعتاد الصلب."
            },
            about: {
                heading: "نبذة عني",
                text: "أنا طالب سنة ثانية في هندسة الحاسوب بجامعة بولنت أجاويد، لدي شغف كبير بتطوير البرمجيات والأنظمة المدمجة. بجانب دراستي، أعمل كمدرس للبرمجة لمساعدة الطلاب."
            },
            buttons: {
                contact: "تواصل معي",
                download: "تحميل السيرة الذاتية"
            },
            experience: {
                tutor: {
                    title: "مدرس برمجة",
                    date: "حالياً",
                    desc: "تدريس المواد الهندسية الأساسية (الخوارزميات، الرياضيات، الإلكترونيات). تبسيط المنطق المعقد للطلاب."
                },
                accountant: {
                    title: "محاسب في Beko",
                    date: "سنة واحدة",
                    desc: "إدارة السجلات المالية."
                }
            },
            projects: {
                bionic: {
                    status: "قيد التنفيذ",
                    title: "يد بيونية (نموذج طرف صناعي ذكي)",
                    role: "المطور الرئيسي / مصمم الأجهزة",
                    desc: "تطوير يد بيونية ذكية مصممة لمحاكاة إيماءات الإنسان باستخدام الأنظمة المدمجة."
                }
            },
            contact: {
                getInTouch: "تواصل معنا",
                desc: "هل لديك مشروع في ذهنك أو تريد فقط أن تقول مرحبا؟ لا تتردد في التواصل!",
                send: "إرسال رسالة"
            },
            footer: {
                text: "تم التصميم بالكود والقهوة."
            }
        }
    };

    // --- Language Switcher Logic ---
    const langSelect = document.getElementById('lang-select');

    // Function to change language and correct direction (RTL)
    function updateLanguage(lang) {
        // 1. Update Texts
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            // Split key logic explicitly for nested objects (nav.home, hero.title)
            const keys = key.split('.');
            let translation = translations[lang];
            keys.forEach(k => {
                if (translation) translation = translation[k];
            });

            if (translation) {
                element.textContent = translation;
            }
        });

        // 2. Update Page Direction for Arabic
        const htmlTag = document.documentElement;
        if (lang === 'ar') {
            htmlTag.setAttribute('dir', 'rtl');
            htmlTag.setAttribute('lang', 'ar');
        } else {
            htmlTag.setAttribute('dir', 'ltr');
            htmlTag.setAttribute('lang', lang);
        }

        // Save preference
        localStorage.setItem('preferred-lang', lang);
    }

    // Initialize Language
    const savedLang = localStorage.getItem('preferred-lang') || 'en';
    langSelect.value = savedLang;
    updateLanguage(savedLang);

    langSelect.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });

    // --- Theme Switcher Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    function updateTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        if (theme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }

        localStorage.setItem('preferred-theme', theme);
    }

    // Initialize Theme
    const savedTheme = localStorage.getItem('preferred-theme') || 'dark';
    updateTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        updateTheme(newTheme);
    });


    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // --- Navbar Glass Effect on Scroll ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'var(--nav-bg-scrolled)';
            navbar.style.padding = '1rem 5%';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'transparent'; // Use transparent initially or var(--glass-bg)
            // Actually, let's keep the glass effect consistent but just change padding/opacity
            navbar.style.background = 'rgba(0, 0, 0, 0.3)'; // Fallback/Initial
            if (document.documentElement.getAttribute('data-theme') === 'light') {
                navbar.style.background = 'rgba(255, 255, 255, 0.5)';
            }
            navbar.style.padding = '1.5rem 5%';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Smooth Scrolling for Navigation Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky navbar
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Simple animation for mobile menu
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--nav-bg-scrolled)';
                navLinks.style.padding = '2rem';
                navLinks.style.textAlign = 'center';
            } else {
                navLinks.style.display = ''; // Revert to CSS
            }
        });
    }

    // --- 3D Tilt Effect for Cards ---
    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // --- Secure Email Logic ---
    const emailLink = document.getElementById('contact-email');
    if (emailLink) {
        emailLink.addEventListener('click', (e) => {
            e.preventDefault();
            const user = 'yusufmaras2005';
            const domain = 'gmail.com';
            window.location.href = `mailto:${user}@${domain}`;
        });
    }

    // --- Security: Disable Right Click & Inspector Shortcuts ---
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('keydown', (e) => {
        // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
        if (
            e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
            (e.ctrlKey && e.key === 'U')
        ) {
            e.preventDefault();
        }
    });
});
