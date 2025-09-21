document.addEventListener('DOMContentLoaded', () => {
    const calculateButton = document.getElementById('calculatePremium');
    const checkoutButton = document.getElementById('checkoutButton');
    const premiumResult = document.getElementById('premiumResult');
    const premiumAmount = document.getElementById('premiumAmount');
    const healthForm = document.getElementById('healthForm');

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
        const dob = document.getElementById('dob').value;
        const isSmoker = document.querySelector('input[name="smoker"]:checked');
        const hasHypertension = document.querySelector('input[name="hypertension"]:checked');
        const hasDiabetes = document.querySelector('input[name="diabetes"]:checked');

        if (!dob || !isSmoker || !hasHypertension || !hasDiabetes) {
            showMessage('Silakan isi semua data yang diperlukan.');
            return;
        }

        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        const P = 2000000; 
        let m; 
        const k1 = isSmoker.value === 'yes' ? 1 : 0; 
        const k2 = hasHypertension.value === 'yes' ? 1 : 0;
        const k3 = hasDiabetes.value === 'yes' ? 1 : 0; 

        if (age <= 20) {
            m = 0.1;
        } else if (age > 20 && age <= 35) {
            m = 0.2;
        } else if (age > 35 && age <= 50) {
            m = 0.25;
        } else {
            m = 0.4;
        }

        const finalPremium = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P);

        premiumAmount.textContent = `Rp${finalPremium.toLocaleString('id-ID')}`;
        premiumResult.style.display = 'block';
        checkoutButton.style.display = 'block';
    });

    healthForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const finalPremium = premiumAmount.textContent.replace(/[Rp,.]/g, '');
        window.location.href = `checkout.html?product=Asuransi Kesehatan&premium=${finalPremium}`;
    });

    checkoutButton.addEventListener('click', (event) => {
        event.preventDefault();
        const premiumAmountValue = premiumAmount.textContent;

        const purchase = {
            productName: 'Asuransi Kesehatan',
            productType: 'Proteksi Komprehensif',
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
