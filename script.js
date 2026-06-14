
document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app-content');
  if (app) {
    app.innerHTML = `
      <p style="text-align:center;padding:2rem;color:#666;">Welcome to PassGen - Password Generator!<br>
      <small>This application is ready for your custom logic.</small></p>
    `;
  }
});
