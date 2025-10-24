const baseUrl = "/api/auth";

function showMessage(text, type='info') {
  const msg = document.getElementById('message');
  msg.innerText = text;
  msg.className = type === 'error' ? 'text-danger' : (type === 'success' ? 'text-success' : 'text-info');
}

async function register() {
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  if (!username || !password) { showMessage('Completa todos los campos', 'error'); return; }
  try {
    const res = await fetch(baseUrl + '/register', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    const text = await res.text();
    showMessage(text, text.includes('exitos') ? 'success' : 'error');
    if (text.includes('Registro exitoso')) {
      var loginTab = new bootstrap.Tab(document.querySelector('#login-tab'));
      loginTab.show();
      document.getElementById('regUsername').value = '';
      document.getElementById('regPassword').value = '';
      listUsers();
    }
  } catch (err) { showMessage('Error de conexión', 'error'); }
}

async function login() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  if (!username || !password) { showMessage('Completa todos los campos', 'error'); return; }
  try {
    const res = await fetch(baseUrl + '/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    const text = await res.text();
    if (text.includes('Autenticación satisfactoria')) {
      showMessage('Inicio de sesión exitoso', 'success');
      document.getElementById('usersList').style.display = 'block';
      listUsers();
    } else {
      showMessage(text, 'error');
    }
  } catch (err) { showMessage('Error de conexión', 'error'); }
}

async function listUsers() {
  try {
    const res = await fetch(baseUrl + '/users');
    const users = await res.json();
    const list = document.getElementById('list');
    list.innerHTML = '';
    users.forEach(u => {
      const li = document.createElement('li');
      li.className = 'list-group-item';
      li.innerText = u.username;
      list.appendChild(li);
    });
  } catch (err) { console.error(err); }
}