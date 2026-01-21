document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault(); // не отправлять форму по умолчанию
  
    const email = document.getElementById('input_email').value.trim();
    const password = document.getElementById('input_pass').value;
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Пожалуйста, введите корректный email.');
        return;
    }
  
    if (password.length < 8) {
        alert('Пароль должен содержать не менее 8 символов.');
        return;
    }

    try {
        const response = await fetch('login.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
    
        const data = await response.json();
    
        if (!response.ok) {
          alert('Ошибка: ' + (data.error || 'Не удалось войти'));
          return;
        }
    
        // Сохраняем пользователя
        sessionStorage.setItem('currentUser', JSON.stringify(data));
        window.location.href = 'game_account.html';
    
    } catch (err) {
        console.error(err);
        alert('Ошибка подключения к серверу');
    }
});