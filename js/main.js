(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var progress = document.getElementById("scrollProgress");
    var header = document.getElementById("siteHeader");
    var ticking = false;

    function onScroll() {
        var y = window.scrollY || document.documentElement.scrollTop;
        var max = document.documentElement.scrollHeight - window.innerHeight;

        if (progress) {
            progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        }
        if (header) {
            header.classList.toggle("is-scrolled", y > 12);
        }
        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(onScroll);
        }
    }, { passive: true });

    onScroll();

    var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
        var groups = new Map();
        revealEls.forEach(function (el) {
            var parent = el.parentElement;
            if (!groups.has(parent)) groups.set(parent, []);
            groups.get(parent).push(el);
        });

        groups.forEach(function (list) {
            list.forEach(function (el, i) {
                el.style.setProperty("--d", Math.min(i * 90, 540) + "ms");
            });
        });

        var revealObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -70px 0px" });

        revealEls.forEach(function (el) { revealObserver.observe(el); });
    }

    var nav = document.getElementById("mainNav");
    var navToggle = document.getElementById("navToggle");

    function closeNav() {
        if (nav && navToggle) {
            nav.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        }
    }

    if (navToggle && nav) {
        navToggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(open));
        });

        Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
            link.addEventListener("click", closeNav);
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeNav();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) closeNav();
        });
    }

    var navLinks = Array.prototype.slice.call(
        document.querySelectorAll('.main-nav a[href^="#"]')
    );
    var sections = navLinks
        .map(function (link) { return document.querySelector(link.getAttribute("href")); })
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

        sections.forEach(function (section) { spy.observe(section); });
    }
})();
