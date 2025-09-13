document.addEventListener('DOMContentLoaded', () => {
    const drawerToggle = document.getElementById('drawer-toggle');
    const closeSidebar = document.getElementById('close-sidebar');
    const sidebar = document.getElementById('default-sidebar');

    const toggleSidebar = () => {
        sidebar?.classList.toggle('-translate-x-full');
    };
    drawerToggle?.addEventListener('click', toggleSidebar);
    closeSidebar?.addEventListener('click', toggleSidebar);
    document.addEventListener('click', (event) => {
        const isClickInside = sidebar?.contains(event.target) || 
                            drawerToggle?.contains(event.target);
        
        if (!isClickInside && window.innerWidth < 640 && !sidebar?.classList.contains('-translate-x-full')) {
            sidebar?.classList.add('-translate-x-full');
        }
    });
});