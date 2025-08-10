<?php
require 'conexion.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $usuario = trim($_POST['usuario']);
    $correo = trim($_POST['correo']);
    $clave = password_hash($_POST['clave'], PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO usuarios (usuario, correo, clave) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $usuario, $correo, $clave);

    if ($stmt->execute()) {
            header("Location: ../index.php?registro=exitoso");
        exit();
    } else {
        echo "Error al registrar usuario.";
    }

    $stmt->close();
}
?>
