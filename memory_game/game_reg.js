// Функция проверки email
async function checkEmailExists(email) {
  const res = await fetch('check_email.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  const data = await res.json();
  return data.exists;
}

// Проверка при потере фокуса
document.getElementById('input_email').addEventListener('blur', async function () {
  const email = this.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  const errorEl = document.getElementById('email-error');
  if (errorEl) errorEl.remove();

  if (!email || !emailRegex.test(email)) return;

  const exists = await checkEmailExists(email);
  if (exists) {
    const err = document.createElement('div');
    err.id = 'email-error';
    err.style.color = 'red';
    err.style.marginTop = '5px';
    err.textContent = 'Этот email уже зарегистрирован.';
    this.parentNode.appendChild(err);
  }
});

// Отправка формы
document.getElementById('registerForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const firstName = document.getElementById('input_first_name').value.trim();
  const lastName = document.getElementById('input_last_name').value.trim();
  const patronymic = document.getElementById('input_patronymic').value.trim() || null;
  const email = document.getElementById('input_email').value.trim();
  const pass1 = document.getElementById('input_pass1').value;
  const pass2 = document.getElementById('input_pass2').value;

  if (!firstName || !lastName) {
    alert('Имя и фамилия обязательны.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Введите корректный email.');
    return;
  }

  if (pass1.length < 8) {
    alert('Пароль должен содержать не менее 8 символов.');
    return;
  }
  if (pass1 !== pass2) {
    alert('Пароли не совпадают.');
    return;
  }

  // Проверка уникальности перед отправкой
  const exists = await checkEmailExists(email);
  if (exists) {
    alert('Этот email уже используется.');
    return;
  }

  try {
    const response = await fetch('reg.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        patronymic: patronymic,
        email: email,
        password: pass1
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert('Ошибка: ' + (data.error || 'Не удалось зарегистрироваться'));
      return;
    }

    sessionStorage.setItem('currentUser', JSON.stringify(data));
    window.location.href = 'game_account.html';

  } catch (err) {
    console.error(err);
    alert('Ошибка подключения к серверу');
  }
});