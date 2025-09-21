document.addEventListener('DOMContentLoaded', () => {
    const calculateButton = document.getElementById('calculatePremium');
    const checkoutButton = document.getElementById('checkoutButton');
    const premiumResult = document.getElementById('premiumResult');
    const premiumAmount = document.getElementById('premiumAmount');
    const carForm = document.getElementById('carForm');
    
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
        const carValue = document.getElementById('carValue').value;
        const carYear = document.getElementById('carYear').value;
        const coverageType = document.querySelector('input[name="coverage"]:checked');

        if (!carValue || !carYear || !coverageType) {
            showMessage('Silakan isi semua data kendaraan.');
            return;
        }

        const nilaiJual = parseInt(carValue);
        const tahunSekarang = new Date().getFullYear();
        const usiaKendaraan = tahunSekarang - parseInt(carYear);

        let premiDasar;
        if (nilaiJual >= 100000000 && nilaiJual <= 200000000) {
            premiDasar = 0.01 * nilaiJual;
        } else if (nilaiJual > 200000000 && nilaiJual <= 500000000) {
            premiDasar = 0.008 * nilaiJual;
        } else {
            premiDasar = 0.005 * nilaiJual;
        }

        let pengaliUsia;
        if (usiaKendaraan <= 5) {
            pengaliUsia = 1;
        } else if (usiaKendaraan > 5 && usiaKendaraan <= 10) {
            pengaliUsia = 1.2;
        } else {
            pengaliUsia = 1.5;
        }

        let pengaliPerlindungan = coverageType.value === 'allrisk' ? 1.5 : 1.0;

        const finalPremium = premiDasar * pengaliUsia * pengaliPerlindungan;
        
        premiumAmount.textContent = `Rp${finalPremium.toLocaleString('id-ID')}`;
        premiumResult.style.display = 'block';
        checkoutButton.style.display = 'block';
    });

    carForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const finalPremium = premiumAmount.textContent.replace(/[Rp,.]/g, '');
        window.location.href = `checkout.html?product=Asuransi Mobil&premium=${finalPremium}`;
    });

    checkoutButton.addEventListener('click', (event) => {
        event.preventDefault();
        const premiumAmountValue = premiumAmount.textContent;
        const coverageType = document.querySelector('input[name="coverage"]:checked').value === 'allrisk' ? 'All Risk' : 'Komprehensif';

        const purchase = {
            productName: 'Asuransi Mobil',
            productType: coverageType,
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
