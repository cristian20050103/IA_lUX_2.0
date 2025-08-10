// js/script.js (versión corregida y unificada)
document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------
     Elementos principales
     ------------------------------ */
  const input = document.getElementById("mensaje");
  const enviarBtn = document.getElementById("enviar");
  const sidebarToggleBtn = document.getElementById("colapsar-sidebar");
  const sidebar = document.getElementById("sidebar");
  const arrowIcon = document.getElementById("arrow-icon");

  /* ------------------------------
     CHAT: envío y rendering
     ------------------------------ */
  if (input && enviarBtn) {
    enviarBtn.addEventListener("click", enviarMensaje);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") enviarMensaje();
    });
  }

  function enviarMensaje() {
    const texto = input.value.trim();
    if (!texto) return;
    agregarMensaje(texto, "user");
    input.value = "";
    input.focus();

    // Simulación de respuesta del bot (reemplaza por fetch real si quieres)
    setTimeout(() => {
      const respuesta = `Procesando: "${texto}"`;
      agregarMensaje(respuesta, "bot");
    }, 800);
  }

  function agregarMensaje(texto, tipo) {
    const chatBox = document.getElementById("chat-box");
    if (!chatBox) return;
    const burbuja = document.createElement("div");
    burbuja.className = `chat-bubble ${tipo}`;
    burbuja.innerText = texto;
    chatBox.appendChild(burbuja);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  /* ------------------------------
     SIDEBAR: colapsar/expandir
     ------------------------------ */
  if (sidebarToggleBtn && sidebar && arrowIcon) {
    sidebarToggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      if (sidebar.classList.contains("collapsed")) {
        arrowIcon.style.transform = "rotate(180deg)";
      } else {
        arrowIcon.style.transform = "rotate(0deg)";
      }
    });
  }

  /* ------------------------------
     LOGIN / REGISTER modales
     ------------------------------ */
  const btnLogin = document.querySelector(".sidebar-menu a[href='#login']");
  const btnRegister = document.querySelector(".sidebar-menu a[href='#register']");
  if (btnLogin) {
    btnLogin.addEventListener("click", (e) => {
      e.preventDefault();
      abrirModal("modal-login");
    });
  }
  if (btnRegister) {
    btnRegister.addEventListener("click", (e) => {
      e.preventDefault();
      abrirModal("modal-register");
    });
  }

  // Cerrar alertas flash generadas por PHP
  const alertaSuccess = document.querySelector(".alert-success");
  if (alertaSuccess) {
    setTimeout(() => alertaSuccess.remove(), 5000);
  }

  /* ------------------------------
     TOGGLE PASSWORD (delegación)
     ------------------------------ */
  // Usa event delegation para funcionar con múltiples toggles
  document.addEventListener("click", (e) => {
    if (e.target && e.target.classList.contains("toggle-password")) {
      const icon = e.target;
      const input = icon.previousElementSibling;
      if (!input) return;
      if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈";
      } else {
        input.type = "password";
        icon.textContent = "👁️";
      }
    }
  });

  /* ------------------------------
     PERFIL (cargar datos)
     ------------------------------ */
  const btnPerfil = document.getElementById("btn-perfil");
  const perfilBox = document.getElementById("perfil-toggle");
  if (btnPerfil && perfilBox) {
    btnPerfil.addEventListener("click", () => {
      perfilBox.classList.toggle("oculto");
    });
    // Opcional: cerrar si haces clic fuera
    document.addEventListener("click", (e) => {
      if (!perfilBox.contains(e.target) && e.target !== btnPerfil) {
        perfilBox.classList.add("oculto");
      }
    });
  }

  // Mostrar datos de perfil en el panel
  const perfilUsuario = document.getElementById("perfil-usuario");
  const perfilCorreo = document.getElementById("perfil-correo");
  if (perfilUsuario && perfilCorreo && window.PERFIL_USUARIO !== undefined) {
    perfilUsuario.textContent = window.PERFIL_USUARIO;
    perfilCorreo.textContent = window.PERFIL_CORREO;
  }

  /* ------------------------------
     CONFIGURACIÓN (abrir/guardar)
     ------------------------------ */
  const configBtn = document.getElementById("btn-config");
  const modalConfig = document.getElementById("modal-config");
  if (configBtn) {
    configBtn.addEventListener("click", () => modalConfig?.classList.remove("oculto"));
  }

  window.abrirModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("hidden", "oculto");
  };

  window.cerrarModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden", "oculto");
  };

  window.cerrarConfiguracion = function () {
    modalConfig?.classList.add("oculto");
  };

  window.guardarConfiguracion = function () {
    const modoOscuro = document.getElementById("modo")?.checked || false;
    const idioma = document.getElementById("idioma")?.value || "es";
    const notificaciones = document.getElementById("notificaciones")?.checked || false;
    const contraste = document.getElementById("accesibilidad")?.checked || false;
    const colorEl = document.getElementById("tema-color");
    const color = colorEl ? colorEl.value : null;
    const nuevoCorreo = document.getElementById("actualizar-email")?.value || "";
    const nuevaClave = document.getElementById("actualizar-clave")?.value || "";

    // Guardar modo oscuro localmente
    if (modoOscuro) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("modoOscuro", "true");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("modoOscuro", "false");
    }

    // (Aquí podrías guardar config en DB mediante fetch si quieres)
    mostrarNotificacion("✔️ Configuración guardada correctamente", "exito");
    cerrarConfiguracion();
  };

  // Aplicar modo oscuro guardado
  if (localStorage.getItem("modoOscuro") === "true") {
    document.body.classList.add("dark-mode");
    const modoInput = document.getElementById("modo");
    if (modoInput) modoInput.checked = true;
  }

  /* ------------------------------
     ACTUALIZAR CORREO / CONTRASEÑA
     - Modal de confirmación y fetch
     ------------------------------ */
  // Selecciona todos los botones
  document.querySelectorAll(".btn-actualizar").forEach((boton) => {
    boton.addEventListener("click", () => {
      const action = boton.dataset.action;
      let valor = "";

      if (action === "email") {
        valor = document.getElementById("actualizar-email")?.value.trim() || "";
        if (!valor) return mostrarNotificacion("Por favor ingresa un correo válido.", "error");
      } else if (action === "password") {
        valor = document.getElementById("actualizar-clave")?.value.trim() || "";
        if (!valor) return mostrarNotificacion("Por favor ingresa una contraseña.", "error");
      } else {
        return;
      }

      mostrarModalConfirmacion(action, valor);
    });
  });

  function mostrarModalConfirmacion(action, valor) {
    const modal = document.getElementById("modal-confirmacion");
    const mensaje = document.getElementById("mensaje-confirmacion");
    const btnConfirmar = document.getElementById("btn-confirmar");
    const btnCancelar = document.getElementById("btn-cancelar");
    if (!modal || !mensaje || !btnConfirmar || !btnCancelar) {
      // Si faltan elementos, ejecuta sin confirmación (fallback)
      actualizarEnBD(action, valor);
      return;
    }

    mensaje.textContent =
      action === "email"
        ? "¿Estás seguro de cambiar tu correo?"
        : "¿Estás seguro de cambiar tu contraseña?";

    modal.classList.remove("oculto");

    // Remueve handlers anteriores para evitar acumulación
    btnConfirmar.onclick = null;
    btnCancelar.onclick = null;

    btnConfirmar.onclick = () => {
      modal.classList.add("oculto");
      actualizarEnBD(action, valor);
    };

    btnCancelar.onclick = () => {
      modal.classList.add("oculto");
      mostrarNotificacion("Operación cancelada.", "info");
    };
  }

  async function actualizarEnBD(action, valor) {
    try {
      const res = await fetch("php/actualizarUsuario.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, valor }),
      });
      const data = await res.json();
      // Espera que el backend retorne { estado: true/false, mensaje: "..." }
      mostrarNotificacion(data.mensaje || "Respuesta del servidor", data.estado ? "exito" : "error");

      // Si fue exitoso, agregar notificación interna y/o UI
      if (data.estado) {
        if (action === "email") correoActualizadoUI();
        if (action === "password") claveActualizadaUI();
      }
    } catch (err) {
      console.error("Error actualizarEnBD:", err);
      mostrarNotificacion("Error en la conexión con el servidor.", "error");
    }
  }

  /* ------------------------------
     SISTEMA DE NOTIFICACIONES UI (adaptado a panel flotante)
     ------------------------------ */
  const notifBellEl = document.getElementById("notifBell");
  const notifBadge = document.getElementById("notifCount");
  const notifPanel = document.getElementById("notifPanel");
  const notifList = document.getElementById("notifList");

  let unseenCount = 0;
  const notifications = [];

  // Mostrar/ocultar panel al hacer clic en la campana
  if (notifBellEl && notifPanel) {
    notifBellEl.addEventListener("click", () => {
      notifPanel.classList.toggle("oculto");
      // Al abrir, marcar todas como leídas
      unseenCount = 0;
      if (notifBadge) {
        notifBadge.textContent = "0";
        notifBadge.style.display = "none";
      }
    });
  }

  // Añade notificación al panel y actualiza badge
  function agregarNotificacionUI(mensaje) {
    if (!notifList || !notifBadge) return;

    // Elimina "No hay notificaciones" si existe
    const noNotifEl = notifList.querySelector(".no-notif");
    if (noNotifEl) noNotifEl.remove();

    // Crear item
    const li = document.createElement("li");
    li.textContent = mensaje;
    notifList.appendChild(li);

    notifications.push({ mensaje, fecha: new Date() });
    unseenCount++;
    notifBadge.textContent = unseenCount;
    notifBadge.style.display = "flex";
  }

  // Utilidades que ya usabas
  function correoActualizadoUI() {
    agregarNotificacionUI("📧 Correo actualizado correctamente");
  }
  function claveActualizadaUI() {
    agregarNotificacionUI("🔒 Contraseña actualizada correctamente");
  }

  // Exponer funciones globalmente si las usas fuera
  window.correoActualizadoUI = correoActualizadoUI;
  window.claveActualizadaUI = claveActualizadaUI;
  window.agregarNotificacionUI = agregarNotificacionUI;

  /* ------------------------------
     TOASTS / NOTIFICACIONES FLOTANTES (reemplaza alert)
     ------------------------------ */
  // si no existe un contenedor de toasts, crear uno
  let toastContainer = document.getElementById("toast-container-custom");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container-custom";
    Object.assign(toastContainer.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      zIndex: 99999,
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      pointerEvents: "none",
    });
    document.body.appendChild(toastContainer);
  }

  // mostrarNotificacion(mensaje, tipo) - tipo: 'exito'|'error'|'info'
  function mostrarNotificacion(mensaje, tipo = "info") {
    const colors = {
      exito: "#2e7d32",
      error: "#c62828",
      info: "#333",
    };
    const bg = colors[tipo] || colors.info;

    const toast = document.createElement("div");
    toast.textContent = mensaje;
    Object.assign(toast.style, {
      background: bg,
      color: "#fff",
      padding: "10px 14px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      pointerEvents: "auto",
      maxWidth: "320px",
      fontSize: "14px",
      opacity: "0",
      transform: "translateY(-6px)",
      transition: "opacity 0.25s ease, transform 0.25s ease",
    });
    toastContainer.appendChild(toast);

    // appear
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    });

    // auto remove
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-6px)";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Exponer mostrarNotificacion globalmente (si quieres usarla fuera)
  window.mostrarNotificacion = mostrarNotificacion;

  const notifCheckbox = document.getElementById("notificaciones");
  const notifBell = document.getElementById("notifBell");

  if (notifCheckbox && notifBell) {
    function actualizarCampanita() {
      notifBell.style.display = notifCheckbox.checked ? "flex" : "none";
    }
    actualizarCampanita();
    notifCheckbox.addEventListener("change", actualizarCampanita);
  }

  // Traducciones
  const traducciones = {
    es: {
      titulo: "🤖 LuxBot",
      nuevo_chat: "Nuevo Chat",
      historial: "Historial",
      configuracion: "Configuración",
      perfil: "Perfil",
      cerrar_sesion: "Cerrar sesión",
      iniciar_sesion: "Iniciar sesión",
      registrarse: "Registrarse",
      apariencia: "Apariencia",
      preferencias: "Preferencias",
      cuenta: "Cuenta",
      idioma: "Idioma",
      notificaciones: "Notificaciones",
      actualizar_correo: "Actualizar correo",
      nueva_contrasena: "Nueva contraseña",
      actualizar: "Actualizar",
      cancelar: "Cancelar",
      guardar: "Guardar",
      no_hay_notificaciones: "No hay notificaciones",
      enviar: "Enviar",
      escribe_mensaje: "Escribe tu mensaje...",
      // Agrega aquí todas las claves que necesites traducir
    },
    en: {
      titulo: "🤖 LuxBot",
      nuevo_chat: "New Chat",
      historial: "History",
      configuracion: "Settings",
      perfil: "Profile",
      cerrar_sesion: "Log out",
      iniciar_sesion: "Sign in",
      registrarse: "Register",
      apariencia: "Appearance",
      preferencias: "Preferences",
      cuenta: "Account",
      idioma: "Language",
      notificaciones: "Notifications",
      actualizar_correo: "Update email",
      nueva_contrasena: "New password",
      actualizar: "Update",
      cancelar: "Cancel",
      guardar: "Save",
      no_hay_notificaciones: "No notifications",
      enviar: "Send",
      escribe_mensaje: "Type your message...",
    },
    pt: {
      titulo: "🤖 LuxBot",
      nuevo_chat: "Novo Chat",
      historial: "Histórico",
      configuracion: "Configurações",
      perfil: "Perfil",
      cerrar_sesion: "Sair",
      iniciar_sesion: "Entrar",
      registrarse: "Registrar",
      apariencia: "Aparência",
      preferencias: "Preferências",
      cuenta: "Conta",
      idioma: "Idioma",
      notificaciones: "Notificações",
      actualizar_correo: "Atualizar e-mail",
      nueva_contrasena: "Nova senha",
      actualizar: "Atualizar",
      cancelar: "Cancelar",
      guardar: "Salvar",
      no_hay_notificaciones: "Sem notificações",
      enviar: "Enviar",
      escribe_mensaje: "Digite sua mensagem...",
    }
  };

  function traducirInterfaz(idioma) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const clave = el.getAttribute("data-i18n");
      if (traducciones[idioma] && traducciones[idioma][clave]) {
        el.textContent = traducciones[idioma][clave];
      }
    });
    // Traduce notificaciones vacías si existen
    const noNotif = document.querySelector(".no-notif");
    if (noNotif && traducciones[idioma].no_hay_notificaciones) {
      noNotif.textContent = traducciones[idioma].no_hay_notificaciones;
    }

    // Traduce placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const clave = el.getAttribute("data-i18n-placeholder");
      if (traducciones[idioma] && traducciones[idioma][clave]) {
        el.placeholder = traducciones[idioma][clave];
      }
    });
  }

  // Detecta cambio de idioma
  const selectIdioma = document.getElementById("idioma");
  if (selectIdioma) {
    // Cargar idioma guardado
    const idiomaGuardado = localStorage.getItem("idiomaLuxBot") || "es";
    selectIdioma.value = idiomaGuardado;
    traducirInterfaz(idiomaGuardado);

    selectIdioma.addEventListener("change", () => {
      const idioma = selectIdioma.value;
      localStorage.setItem("idiomaLuxBot", idioma);
      traducirInterfaz(idioma);
    });
  }
});


