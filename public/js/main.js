// Shared JS - loads navbar user info on every page
async function loadNav() {
  try {
    const res = await fetch('/api/me');
    const data = await res.json();
    const authLinks = document.getElementById('auth-links');
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = data.cartCount || 0;

    if (authLinks) {
      if (data.user) {
        authLinks.innerHTML = `
          <span>Hi, ${data.user.name}</span>
          <a href="#" id="logout-link">Logout</a>
        `;
        document.getElementById('logout-link').addEventListener('click', async (e) => {
          e.preventDefault();
          await fetch('/api/auth/logout', { method: 'POST' });
          window.location.href = '/';
        });
      } else {
        authLinks.innerHTML = `
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        `;
      }
    }
  } catch (err) {
    console.log('nav load error', err);
  }
}

document.addEventListener('DOMContentLoaded', loadNav);
