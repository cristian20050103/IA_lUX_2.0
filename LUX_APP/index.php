<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LuxBot</title>

  <!-- Bootstrap 5 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <!-- Estilo personalizado -->
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<?php session_start(); ?>
 <?php if (isset($_GET['registro']) && $_GET['registro'] === 'exitoso'): ?>
  <div class="alert alert-success mensaje-flotante">✅ ¡Registro exitoso!</div>
<?php endif; ?>

<?php if (isset($_GET['login']) && $_GET['login'] === 'exitoso'): ?>
  <div class="alert alert-success mensaje-flotante">✅ ¡Inicio de sesión exitoso!</div>
<?php endif; ?>

<?php if (isset($_GET['logout']) && $_GET['logout'] === 'exitoso'): ?>
  <div class="alert alert-info mensaje-flotante">✅ ¡Sesión cerrada correctamente!</div>
<?php endif; ?>

<?php if (isset($_GET['error']) && $_GET['error'] === 'login'): ?>
  <div class="alert alert-danger mensaje-flotante">❌ Usuario o contraseña incorrectos.</div>
<?php endif; ?>



<div class="chat-layout">
<aside class="chat-sidebar" id="sidebar">
  <div class="sidebar-header">
    <span class="titulo">Menú</span>
    <button id="colapsar-sidebar" class="collapse-button" aria-label="Colapsar menú">
      <svg id="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
        <path fill-rule="evenodd" d="M12.354 1.646a.5.5 0 0 1 0 .708L5.707 9l6.647 6.646a.5.5 0 0 1-.708.708l-7-7a.5.5 0 0 1 0-.708l7-7a.5.5 0 0 1 .708 0z"/>
      </svg>
    </button>
  </div>



  <ul class="sidebar-menu">
  <li>
    <button id="nuevo-chat">
      <span class="icono">📝</span>
      <span class="texto" data-i18n="nuevo_chat">Nuevo Chat</span>
    </button>
  </li>
  <li>
    <button>
      <span class="icono">📄</span>
      <span class="texto" data-i18n="historial">Historial</span>
    </button>
  </li>
  <?php if (isset($_SESSION['id'])): ?>
    <li>
      <button id="btn-config">
        <span class="icono">⚙️</span>
        <span class="texto" data-i18n="configuracion">Configuración</span>
      </button>
    </li>
    <li>
      <button id="btn-perfil">
        <span class="icono">👤</span>
        <span class="texto" data-i18n="perfil">Perfil</span>
      </button>
      <div id="perfil-toggle" class="perfil-card oculto">
        <h3 data-i18n="mi_perfil">👤 Mi perfil</h3>
        <p><strong data-i18n="usuario">Usuario:</strong> <span id="perfil-usuario"></span></p>
        <p><strong data-i18n="correo">Correo:</strong> <span id="perfil-correo"></span></p>
      </div>
    </li>
    <li>
      <a href="./php/logout.php" class="btn btn-link cerrar-sesion">
        <span class="icono">🚪</span>
        <span class="texto" data-i18n="cerrar_sesion">Cerrar sesión</span>
      </a>
    </li>
  <?php else: ?>
    <li>
      <a href="#login" class="btn-login personalizado">
        <span class="icono">🔐</span>
        <span class="texto" data-i18n="iniciar_sesion">Iniciar sesión</span>
      </a>
    </li>
    <li>
      <a href="#register" class="btn-register personalizado">
        <span class="icono">📝</span>
        <span class="texto" data-i18n="registrarse">Registrarse</span>
      </a>
    </li>
  <?php endif; ?>
</ul>
</aside>

  <div class="container py-4 d-flex justify-content-center">
    <div class="w-100" style="max-width: 640px;">
      <div class="card shadow rounded-4 overflow-hidden border-0">

        <!-- Encabezado del chat -->
        <div class="card-header  text-center">
          <h1 class="h5 mb-0" data-i18n="titulo">🤖 LuxBot</h1>
        </div>

        <!-- Cuerpo del chat -->
        <div id="chat-box" class="card-body overflow-auto d-flex flex-column gap-2" style="height: 65vh;">
          <!-- Aquí se insertan los mensajes dinámicamente -->
        </div>

        <!-- Input de mensaje -->
        <div class="card-footer  d-flex gap-2 p-3">
          <div class="chat-input">
            <input
              type="text"
              id="mensaje"
              placeholder="Escribe tu mensaje..."
              data-i18n-placeholder="escribe_mensaje"
              autocomplete="off"
            >
            <button id="enviar">
              <span data-i18n="enviar">Enviar</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M15.854.146a.5.5 0 0 1 .11.54l-5 13a.5.5 0 0 1-.948-.09l-1.5-5.51-5.51-1.5a.5.5 0 0 1-.09-.948l13-5a.5.5 0 0 1 .938.408z"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>

<!-- MODAL LOGIN -->
<div id="modal-login" class="modal hidden">
  <div class="modal-content">
    <span class="close" onclick="cerrarModal('modal-login')">&times;</span>
    <h2>Iniciar Sesión</h2>
    <form method="POST" action="php/login.php">
      <input type="text" name="usuario" placeholder="Usuario" required>
      <div class="campo-clave">
  <input type="password" name="clave" id="clave" placeholder="Contraseña" required>
  <span class="toggle-password" onclick="togglePassword(this)">👁️</span>
</div>
      <button type="submit">Entrar</button>
    </form>
  </div>
</div>

<!-- MODAL REGISTRO -->
<div id="modal-register" class="modal hidden">
  <div class="modal-content">
    <span class="close" onclick="cerrarModal('modal-register')">&times;</span>
    <h2>Registrarse</h2>
    <form method="POST" action="php/register.php">
      <input type="text" name="usuario" placeholder="Usuario" required>
      <input type="email" name="correo" placeholder="Correo" required>
      <div class="campo-clave">
  <input type="password" name="clave" id="clave" placeholder="Contraseña" required>
  <span class="toggle-password" onclick="togglePassword(this)">👁️</span>
</div>
      <button type="submit">Registrar</button>
    </form>
  </div>
</div>

<div id="modal-config" class="modal-config oculto">
  <div class="config-contenido">
    <h2>⚙️ Configuración avanzada</h2>

    <div class="config-seccion">
      <h4 data-i18n="apariencia">Apariencia</h4>
      <div class="config-item">
        <label for="modo" data-i18n="modo_oscuro">Modo Oscuro</label>
        <input type="checkbox" id="modo">
      </div>
    </div>

    <div class="config-seccion">
      <h4 data-i18n="preferencias">Preferencias</h4>
      <div class="config-item">
        <label for="idioma" data-i18n="idioma">Idioma</label>
        <select id="idioma">
          <option value="es" data-i18n="espanol">Español</option>
          <option value="en" data-i18n="ingles">Inglés</option>
          <option value="pt" data-i18n="portugues">Portugués</option>
        </select>
      </div>
      <div class="config-item">
        <label for="notificaciones" data-i18n="notificaciones">Notificaciones</label>
        <input type="checkbox" id="notificaciones" checked>
      </div>
    </div>

    <div class="config-seccion">
      <h4 data-i18n="cuenta">Cuenta</h4>
      <div class="config-item">
        <label for="actualizar-email" data-i18n="actualizar_correo">Actualizar correo</label>
        <input type="email" id="actualizar-email" placeholder="Nuevo correo">
        <button class="btn-actualizar" data-action="email" data-i18n="actualizar">Actualizar</button>
      </div>
      <div class="config-item">
        <label for="actualizar-clave" data-i18n="nueva_contrasena">Nueva contraseña</label>
        <input type="password" id="actualizar-clave" placeholder="********">
        <button class="btn-actualizar" data-action="password" data-i18n="actualizar">Actualizar</button>
      </div>
    </div>

    <!-- Modal de confirmación -->
<div id="modal-confirmacion" class="modal-confirmacion oculto">
  <div class="modal-caja">
    <p id="mensaje-confirmacion"></p>
    <div class="modal-botones">
      <button id="btn-confirmar" class="btn-si">Sí</button>
      <button id="btn-cancelar" class="btn-no">No</button>
    </div>
  </div>
</div>



    <div class="botones-config">
      <button onclick="cerrarConfiguracion()" data-i18n="cancelar">Cancelar</button>
      <button onclick="guardarConfiguracion()" data-i18n="guardar">Guardar</button>
    </div>
  </div>
</div>

<!-- Notificaciones flotantes -->
<div class="notif-bell" id="notifBell" style="position: fixed; top: 24px; right: 32px; z-index: 1000; cursor: pointer;">
  🔔
  <span class="notif-count" id="notifCount" style="display: none;">0</span>
</div>

<!-- Panel de notificaciones (oculto por defecto) -->
<div class="notif-panel oculto" id="notifPanel" style="position: fixed; top: 60px; right: 32px; width: 320px; background: #fff; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12); z-index: 1000; padding: 16px;">
  <h4 style="font-size: 1.1rem; margin-bottom: 12px;">📢 Notificaciones</h4>
  <ul id="notifList" style="list-style: none; padding: 0; margin: 0; max-height: 220px; overflow-y: auto;">
    <li class="no-notif" style="color: #888;">No hay notificaciones</li>
  </ul>
</div>


<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- Script del chat -->
<script src="js/script.js"></script>
<?php if (isset($_SESSION['id'])): ?>
<script>
  window.PERFIL_USUARIO = <?php echo json_encode($_SESSION['usuario'] ?? ''); ?>;
  window.PERFIL_CORREO = <?php echo json_encode($_SESSION['correo'] ?? ''); ?>;
</script>
<?php endif; ?>
</body>
</html>
