document.addEventListener('DOMContentLoaded', function () {

    const tableRows = document.querySelectorAll('table tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function () {
            this.style.backgroundColor = '#f0f8ff';
        });
        row.addEventListener('mouseleave', function () {
            this.style.backgroundColor = '';
        });
    });

    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    const checkboxes = document.querySelectorAll('.attendance-checkbox');
    const totalPresent = document.getElementById('totalPresent');
    if (checkboxes.length && totalPresent) {
        checkboxes.forEach(cb => {
            cb.addEventListener('change', function () {
                const count = Array.from(checkboxes).filter(c => c.checked).length;
                totalPresent.textContent = count;
            });
        });
    }

    const notifyBtn = document.getElementById('notifyBtn');
    if (notifyBtn) {
        notifyBtn.addEventListener('click', function () {
            const notification = document.createElement('div');
            notification.textContent = 'Action performed successfully!';
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.right = '20px';
            notification.style.background = '#4CAF50';
            notification.style.color = '#fff';
            notification.style.padding = '10px 20px';
            notification.style.borderRadius = '5px';
            notification.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
            document.body.appendChild(notification);
            setTimeout(() => document.body.removeChild(notification), 3000);
        });
    }
});
