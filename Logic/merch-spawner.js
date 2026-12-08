function loadMerch() {
    const merchContainer = document.getElementById("merch-box");
    if (!merchContainer) return;

    let htmlMerch = "";

    merchDatabase.forEach((merch, index) => {
        // Format harga otomatis jadi "Rp. 52.000"
        const formattedPrice = `Rp. ${merch.price.toLocaleString("id-ID")}`;

        // Cek status stok (opsional: kalau Sold Out tombolnya bisa beda tampilan)
        const isSoldOut = merch.status !== "Available";
        const buyText = isSoldOut ? "SOLD OUT" : "BUY";
        const disabledClass = isSoldOut ? "disabled" : "";

        htmlMerch += `
        <div class="merch-item" id="merch-${index}" data-aos="fade-up" data-aos-duration="1000">
            <div class="merch-icon-box">
            <div class="merch-background"></div>
            <div class="merch-name">${merch.category}</div>
            <img src="${merch.icon}" alt="${merch.name}" class="merch-icon" loading="lazy">
            </div>

            <p class="merch-product-title">${merch.name}</p>

            <div class="merch-action">
            <div class="merch-price">${formattedPrice}</div>
            <button class="merch-cart-button ${disabledClass}" onclick="addToCart('${merch.id}')" title="Add to Cart">
                🛒
            </button>
            <button class="merch-buy-button ${disabledClass}" onclick="buyMerch('${merch.id}')">
                ${buyText}
            </button>
            </div>
        </div>
        `;
    });

    merchContainer.innerHTML = htmlMerch;
}

// Jalankan otomatis saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", loadMerch);