document.addEventListener('DOMContentLoaded', () => {
    const calculateButton = document.getElementById('calculatePremium');
    const checkoutButton = document.getElementById('checkoutButton');
    const premiumResult = document.getElementById('premiumResult');
    const premiumAmount = document.getElementById('premiumAmount');
    const lifeForm = document.getElementById('lifeForm');

    const messageBox = document.getElementById('messageBox');
    const messageContent = document.getElementById('messageContent');
    const closeMessageButton = document.getElementById('closeMessage');

    const showMessage = (message, isError = true) => {
        messageContent.textContent = message;
        messageBox.classList.add('visible');
        if (isError) {
            messageBox.classList.add('error');
        } else {
            messageBox.classList.remove('error');
        }
    };

    closeMessageButton.addEventListener('click', () => {
        messageBox.classList.remove('visible');
    });

    calculateButton.addEventListener('click', () => {
        const age = parseInt(document.getElementById('age').value);
        const coverage = parseInt(document.getElementById('coverage').value);

        if (isNaN(age) || isNaN(coverage) || age < 17 || age > 65 || coverage < 10000000) {
            showMessage('Silakan isi data dengan benar. Usia antara 17-65 dan uang pertanggungan minimal Rp 10.000.000.');
            return;
        }

        let ageFactor;
        if (age <= 30) {
            ageFactor = 0.005;
        } else if (age <= 50) {
            ageFactor = 0.008;
        } else {
            ageFactor = 0.012;
        }
        
        let coverageFactor;
        if (coverage <= 500000000) {
            coverageFactor = 1;
        } else if (coverage <= 1000000000) {
            coverageFactor = 1.1;
        } else {
            coverageFactor = 1.25;
        }

        const premi = (coverage * ageFactor * coverageFactor);

        premiumAmount.textContent = `Rp${premi.toLocaleString('id-ID')}`;
        premiumResult.style.display = 'block';
        checkoutButton.style.display = 'block';
    });

    checkoutButton.addEventListener('click', (event) => {
        event.preventDefault();
        const premiumAmountValue = premiumAmount.textContent;

        const purchase = {
            productName: 'Asuransi Jiwa',
            productType: 'Jaminan Seumur Hidup',
            purchaseDate: new Date().toLocaleDateString('id-ID'),
            pricePaid: premiumAmountValue,
            paymentStatus: 'Lunas'
        };

        const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
        purchaseHistory.push(purchase);
        localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));

        showMessage('Pembelian Berhasil! Riwayat pembelian sudah tersimpan.', false);

        setTimeout(() => {
            window.location.href = 'histori-pembelian.html';
        }, 1500);
    });
});
