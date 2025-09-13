    function handleSidebarLogout() {
        localStorage.clear();
        window.location.href = '/Login';
    }
    function updateSidebarUserInfo() {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = JSON.parse(atob(token.split('.')[1]));
                const email = decoded.sub;
                const fullName = localStorage.getItem('fullName') || 'Usuario';
                const role = localStorage.getItem('role') || 'Rol';
                
                const initialElement = document.getElementById('sidebar-user-initial');
                const nameElement = document.getElementById('sidebar-user-name');
                const roleElement = document.getElementById('sidebar-user-role');
                
                if (initialElement) initialElement.textContent = fullName.charAt(0).toUpperCase();
                if (nameElement) nameElement.textContent = fullName;
                if (roleElement) roleElement.textContent = role;
            } catch (error) {
                console.error('Error parsing token:', error);
            }
        }
    }
    document.addEventListener('DOMContentLoaded', updateSidebarUserInfo);