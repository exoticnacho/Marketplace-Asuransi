document.addEventListener('DOMContentLoaded', () => {
    const productNameSpan = document.getElementById('productName');
    const premiumPriceSpan = document.getElementById('premiumPrice');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const backToHomeButton = document.getElementById('backToHome');

    const params = new URLSearchParams(window.location.search);
    const product = params.get('product');
    const premium = params.get('premium');

    if (product && premium && !isNaN(premium)) {
        productNameSpan.textContent = product;
        premiumPriceSpan.textContent = `Rp${Number(premium).toLocaleString('id-ID')}`;
        thankYouMessage.textContent = '✅ Pembelian berhasil! Terima kasih telah menggunakan layanan kami.';
    } else {
        productNameSpan.textContent = '❌ Data tidak ditemukan.';
        premiumPriceSpan.textContent = '';
        thankYouMessage.textContent = 'Terjadi kesalahan saat memproses pesanan Anda.';
    }

    backToHomeButton.addEventListener('click', () => {
        window.location.href = '535240111.html';
    });
});
