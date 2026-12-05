document.addEventListener("DOMContentLoaded", () => {
    // Get the current page's filename
    const isSubFolder = window.location.pathname.includes('/HTML/');
    const currentPage = window.location.pathname.split('/').pop();

    const navbarTarget = document.getElementById('navbar-placeholder');

    navbarTarget.innerHTML = `
        <header class="navbar">
        <a href="index.html">
        <img src="../Aset/omo-logo.png"alt="OMO Studio">
        </a>
        <nav>
        <a href="index.html">HOME</a>
        <a href="news.html">NEWS</a>
        <a href="game-list.html">GAMES</a>
        <a href="merch.html">MERCH</a>
        <a href="career.html">CAREER</a>
        <a href="about.html">ABOUT</a>
        </nav>
        </header>`;

    const socialLinks = {
        discord: "https://discord.gg/your-discord-link",
        youtube: "https://www.youtube.com/channel/your-youtube-channel",
        instagram: "https://www.instagram.com/your-instagram-profile",
        tiktok: "https://www.tiktok.com/@your-tiktok-profile"
    }

    const footerTarget = document.getElementById('footer-placeholder');

    footerTarget.innerHTML = `
        <footer class="footer">
        <div class="footer-top">
        <img src="../Aset/omo-logo.png" alt="OMO Studio" class="footer-logo">
        <span class="footer-title">FOLLOW OUR JOURNEY!</span>
        </div>
        <div class="social-links" aos-all>
        <a href="${socialLinks.discord}" class="social-btn" data-aos="zoom-out" data-aos-duration="500" data-aos-delay="100" data-tilt>DISCORD</a>
        <a href="${socialLinks.youtube}" class="social-btn" data-aos="zoom-out" data-aos-duration="500" data-aos-delay="200" data-tilt>YOUTUBE</a>
        <a href="${socialLinks.instagram}" class="social-btn" data-aos="zoom-out" data-aos-duration="500" data-aos-delay="300" data-tilt>INSTAGRAM</a>
        <a href="${socialLinks.tiktok}" class="social-btn" data-aos="zoom-out" data-aos-duration="500" data-aos-delay="400" data-tilt>TIKTOK</a>
        </div>
        <p class="copyright">&copy; 2026 OMO Studio. All rights reserved.</p>
        </footer>`;

    const navbar = document.querySelector(".navbar");
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
        if (!navbar) return;
        const currentScrollY = window.scrollY;

        if (currentScrollY <= 80) {
        navbar.classList.remove("nav-hidden");
        } else if (currentScrollY > lastScrollY) {
        navbar.classList.add("nav-hidden");
        } else {
        navbar.classList.remove("nav-hidden");
        }

        lastScrollY = currentScrollY;
    });
})