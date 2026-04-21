document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const navbar = document.querySelector(".navbar");
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const themeToggle = document.querySelector(".theme-toggle");
    const sections = document.querySelectorAll("main section[id]");
    const storedTheme = window.localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (theme) => {
        const isDark = theme === "dark";
        root.setAttribute("data-theme", theme);

        if (themeToggle) {
            themeToggle.setAttribute("aria-pressed", String(isDark));
            themeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun"></i><span class="theme-toggle-label">Light</span>'
                : '<i class="fas fa-moon"></i><span class="theme-toggle-label">Dark</span>';
        }
    };

    applyTheme(storedTheme || (systemPrefersDark.matches ? "dark" : "light"));

    systemPrefersDark.addEventListener("change", (event) => {
        if (window.localStorage.getItem("theme")) {
            return;
        }

        applyTheme(event.matches ? "dark" : "light");
    });

    themeToggle?.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        window.localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });

    const setNavbarState = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 12);
    };

    setNavbarState();
    window.addEventListener("scroll", setNavbarState);

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navToggle?.classList.remove("active");
            navMenu?.classList.remove("active");
        });
    });

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const id = entry.target.getAttribute("id");
                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            });
        },
        {
            rootMargin: "-35% 0px -45% 0px",
            threshold: 0
        }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const revealTargets = document.querySelectorAll(
        ".signal, .aside-card, .project-card, .impact-card, .skill-group, .contact-card"
    );

    revealTargets.forEach((node) => node.setAttribute("data-reveal", ""));

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.16
        }
    );

    revealTargets.forEach((node) => revealObserver.observe(node));
});
