document.addEventListener('DOMContentLoaded', () => {
    const historyList = document.getElementById('history-list');

    const renderHistory = () => {
        const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];

        if (purchaseHistory.length === 0) {
            historyList.innerHTML = '<p>Anda belum memiliki histori pembelian.</p>';
            return;
        }

        historyList.innerHTML = ''; 
        
        purchaseHistory.forEach(purchase => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-detail">
                    <p><strong>Produk:</strong> ${purchase.productName}</p>
                    <p><strong>Jenis:</strong> ${purchase.productType}</p>
                    <p><strong>Tanggal Pembelian:</strong> ${purchase.purchaseDate}</p>
                    <p><strong>Harga Dibayar:</strong> ${purchase.pricePaid}</p>
                    <p><strong>Status Pembayaran:</strong> <span class="status-${purchase.paymentStatus.toLowerCase()}">${purchase.paymentStatus}</span></p>
                </div>
            `;
            historyList.appendChild(historyItem);
        });
    };

    renderHistory();
});