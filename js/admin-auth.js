/**
 * RAIL RADAR — Admin Auth Guard
 * Include this script FIRST on every admin page.
 * Redirects to login if no valid session found.
 */
(function() {
  const SESSION_KEY = 'rr_admin_session';
  const LOGIN_PAGE  = 'login.html';

  // Credentials (in production these would be verified server-side)
  const VALID_USERS = [
    { username: 'admin',        password: 'railradar@2025', name: 'Ritvik Raj',     role: 'Super Admin'     },
    { username: 'station_mgr',  password: 'station@123',    name: 'Rajesh Mishra',  role: 'Station Manager' },
  ];

  window.RR_AUTH = {
    LOGIN_PAGE,
    SESSION_KEY,
    VALID_USERS,

    login(username, password) {
      const user = VALID_USERS.find(
        u => u.username === username && u.password === password
      );
      if (!user) return false;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        username: user.username,
        name:     user.name,
        role:     user.role,
        loginAt:  Date.now(),
      }));
      return true;
    },

    logout() {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.href = LOGIN_PAGE;
    },

    getSession() {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    },

    guard() {
      // Call this at the top of every admin page
      const session = this.getSession();
      if (!session) {
        window.location.replace(LOGIN_PAGE);
        throw new Error('Redirecting to login…'); // stop page execution
      }
      return session;
    },

    renderUserInfo(nameEl, roleEl) {
      const s = this.getSession();
      if (!s) return;
      if (nameEl) nameEl.textContent = s.name;
      if (roleEl) roleEl.textContent = s.role;
    },
  };

  // Auto-guard: if we're NOT on the login page, enforce auth
  if (!window.location.pathname.endsWith('login.html')) {
    window.RR_AUTH.guard();
  }
})();
