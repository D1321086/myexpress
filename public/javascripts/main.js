document.addEventListener('DOMContentLoaded', () => {
    const priceForm = document.getElementById('priceForm');
    const priceTableBody = document.querySelector('#priceTable tbody');
    const searchInput = document.getElementById('search');

    // 初始化日期
    document.getElementById('date').valueAsDate = new Date();

    // 載入資料 (Spec B4: Fetch API)
    const loadPrices = async (query = '') => {
        try {
            const response = await fetch(`/api/prices?q=${query}`);
            const data = await response.json();
            renderTable(data);
        } catch (error) {
            console.error('Error loading prices:', error);
        }
    };

    // 渲染表格 (Spec A5)
    const renderTable = (prices) => {
        priceTableBody.innerHTML = '';
        prices.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.date}</td>
                <td>${item.name}</td>
                <td><span style="color: #fbbf24; font-weight: 600;">${item.price.toFixed(4)}</span> 元/度</td>
            `;
            priceTableBody.appendChild(row);
        });
    };

    // 提交表單 (Spec A3 & A4)
    priceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const date = document.getElementById('date').value;
        const name = document.getElementById('name').value;
        const price = document.getElementById('price').value;

        try {
            const response = await fetch('/api/prices', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ date, name, price })
            });

            if (response.ok) {
                priceForm.reset();
                document.getElementById('date').valueAsDate = new Date();
                loadPrices();
                alert('資料儲存成功！');
            }
        } catch (error) {
            console.error('Error adding price:', error);
        }
    });

    // 搜尋功能
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            loadPrices(searchInput.value);
        }, 300);
    });

    // 初次載入
    loadPrices();
});
