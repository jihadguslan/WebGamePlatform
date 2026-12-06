
function loadNews() {
    const newsListContainer = document.getElementById('news-box');
    let imageHTML = '';
    let htmlNews = "";
    newsDatabase.forEach((news, index) => {
        if (news.image && news.image.length > 0) {
            const galleryClass = news.image.length > 1 ? 'news-gallery-multi' : 'news-gallery-single';
            const imageTags = news.image.map(img => `<img src="${img}" alt="${news.title} Image" loading="lazy">`).join('');
            imageHTML = `<div class="${galleryClass}">${imageTags}</div>`;
        }

        const gameData = gamesDatabase.find(game => game.id === news.gameId) || '';
        htmlNews += `
            <div class="news-item" id="news-${index}"
            data-aos="fade-up" data-aos-duration="1000">
                <div class="news-detail">
                    <h2 class="news-title">${news.title}</h2>
                    <h3 class="game-title">${gameData.title || news.gameId} ${news.version}</h3>
                    <p class="news-date">${news.date}</p>
                </div>
                ${imageHTML}
                <p class="news-summary">${news.summary}</p>
                <p class="news-content">${news.content}</p>
            </div>
    `;});

    newsListContainer.innerHTML = htmlNews;
    }

loadNews()



