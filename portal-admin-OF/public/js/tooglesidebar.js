function setupSidebarToggle() {
    const sidebar = document.getElementById('default-sidebar');
    const toggleBtn = document.getElementById('drawer-toggle');
    const closeBtn = document.getElementById('close-sidebar');
  
    if (!sidebar) return;
  
    const toggleSidebar = () => {
      sidebar.classList.toggle('-translate-x-full');
    };
  
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
      });
    }
  
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
      });
    }
  
    document.addEventListener('click', (event) => {
      const target = event.target;
      const clickedInsideSidebar = sidebar.contains(target);
      const clickedToggle = toggleBtn && toggleBtn.contains(target);
  
      if (!clickedInsideSidebar && !clickedToggle && window.innerWidth < 640 && !sidebar.classList.contains('-translate-x-full')) {
        sidebar.classList.add('-translate-x-full');
      }
    });
  
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      const currentWidth = window.innerWidth;
      if (currentWidth !== lastWidth) {
        if (currentWidth >= 768) {
          sidebar.classList.remove('-translate-x-full');
        } else {
          sidebar.classList.add('-translate-x-full');
        }
        lastWidth = currentWidth;
      }
    });
  }
  
  window.addEventListener('DOMContentLoaded', setupSidebarToggle);
  
  document.addEventListener('astro:after-swap', () => {
    setupSidebarToggle();
  });
  