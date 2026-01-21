// Получаем данные пользователя из sessionStorage
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

// Если пользователя нет — перенаправляем на вход
if (!currentUser) {
  alert('Пожалуйста, войдите в систему.');
  window.location.href = 'index.html';
}

// Отображаем приветствие
const fullName = [currentUser.first_name, currentUser.last_name, currentUser.patronymic]
  .filter(Boolean) // убираем null/undefined
  .join(' ');

document.getElementById('welcomeText').textContent = `Привет, ${fullName}!`;
document.getElementById('winsText').textContent = `Побед: ${currentUser.wins}`;

// Обработчики кнопок
document.getElementById('playBtn').addEventListener('click', () => {
  window.location.href = 'game_in.html';
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  // Очищаем данные пользователя
  sessionStorage.removeItem('currentUser');
  window.location.href = 'index.html';
});