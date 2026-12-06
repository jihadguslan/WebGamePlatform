d
function loadMerch() {
    const newsListContainer = document.getElementById('news-box');
    let imageHTML = '';
    let htmlNews = "";
    merchandiseDatabase.forEach((merch, index) => {
        if (merch.image && merch.image.length > 0) {
            const galleryClass = merch.image.length > 1 ? 'news-gallery-multi' : 'news-gallery-single';
            const imageTags = merch.image.map(img => `<img src="${img}" alt="${merch.title} Image" loading="lazy">`).join('');
            imageHTML = `<div class="${galleryClass}">${imageTags}</div>`;
        }

        const merchData = merchandiseDatabase.find(game => game.id === merch.gameId) || '';
        htmlNews += `
            <div class="merch-item" id="merch-${index}"
            data-aos="fade-up" data-aos-duration="1000">
                <div class="merch-icon-box">
                    <div class="merch-background></div>
                    <div class="merch-name></div>
                    <div class="merch-icon></div>
                </div>
                <div class="merch-action">
                    <div class="merch-price></div>
                    <div class="merch-cart-button></div>
                    <div class="merch-buy-button></div>
                </div>
            </div>
    `;});

    newsListContainer.innerHTML = htmlNews;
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



