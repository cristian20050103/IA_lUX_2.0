<?php
session_start();
require 'conexion.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $usuario = trim($_POST['usuario']);
    $clave = $_POST['clave'];

    // Buscar por usuario o correo
    $stmt = $conn->prepare("SELECT id, usuario, clave, correo FROM usuarios WHERE usuario = ? OR correo = ?");
    $stmt->bind_param("ss", $usuario, $usuario);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows === 1) {
        // Recibe 4 columnas: id, usuario, clave (hash), correo
        $stmt->bind_result($id, $usuario_db, $hash, $correo);
        $stmt->fetch();

        if (password_verify($clave, $hash)) {
            // Guardar usuario real desde base de datos
            $_SESSION['id'] = $id;
            $_SESSION['usuario'] = $usuario_db; // Cambiado a usuario_db
            $_SESSION['correo'] = $correo;  // Asegurando que el correo también se guarda

            header("Location: ../index.php?login=exitoso");
            exit;
        } else {
            echo "❌ Contraseña incorrecta.";
        }
    } else {
        echo "❌ Usuario no encontrado.";
    }

    $stmt->close();
}
?>
