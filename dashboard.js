// ============================
// GES Platform - Dashboard Script
// ============================

document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initNotifications();
});

// --- Sidebar toggle (mobile) ---
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const sidebarClose = document.getElementById('sidebarClose');

    if (!sidebar) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    function openSidebar() {
        sidebar.classList.add('open');
        overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    if (menuToggle) menuToggle.addEventListener('click', openSidebar);
    if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    // Close on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSidebar();
    });
}

// --- Notification panel placeholder ---
function initNotifications() {
    const notifBtn = document.getElementById('notifBtn');
    if (!notifBtn) return;

    notifBtn.addEventListener('click', () => {
        alert('Bildirimler yaklnda aktif olacak!');
    });
}
