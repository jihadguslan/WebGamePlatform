
function loadNews() {
    const newsListContainer = document.getElementById('news-box');
    let imageHTML = '';
    newsDatabase.forEach((news, index) => {
        if (news.image && news.image.length > 0) {
            const galleryClass = news.image.length > 1 ? 'news-gallery multi' : 'news-gallery single';
            const imageTags = news.image.map(img => `<img src="${img}" alt="${news.title} Image" loading="lazy">`).join('');
            imageHTML = `<div class="${galleryClass}">${imageTags}</div>`;
        }

        const gameData = gamesDatabase.find(game => game.id === news.gameId) || '';
        newsListContainer.innerHTML += `
            <div class="news-item" id="news-${index}"
            data-aos="fade-up" data-aos-duration="1000" data-tilt>
            <h2 class="news-title">${news.title}</h2>
            <h3 class="game-title">${gameData.title || news.gameId} ${news.version}</h3>
            <p class="news-date">${news.date}</p>
            <p class="news-summary">${news.summary}</p>
            ${imageHTML}
            <p class="news-content">${news.content}</p>
        </div>
    `;});


    VanillaTilt.init(document.querySelectorAll(".news-item"), {
            max: 10,
            speed: 900,
            glare: true,
            reverse: true,
            "max-glare": 0.1,
        });
    }


function applyDominantColor(index) {
    const img = document.getElementById(`game-image-${index}`);
    const card = document.getElementById(`card-${index}`);

    // Pastikan gambar sudah benar-benar ter-load & bisa diakses
    if (img.complete) {
        try {
        const rgb = colorThief.getColor(img); // Mengembalikan array [r, g, b]
        
        // Pasang warna dominan ke background kartu (atau bagian border/tombol)
        card.style.backgroundColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        
        // Opsional: Bikin aksen warna transparan / lebih gelap untuk teks/overlay
        card.style.borderColor = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.8)`;
        } catch (e) {
        console.log("Gagal mengambil warna gambar:", e);
        }
    }
}



