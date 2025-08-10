<?php
session_start();
require_once "conexion.php";

header("Content-Type: application/json");

if (!isset($_SESSION['id'])) {
    echo json_encode(["estado" => false, "mensaje" => "No has iniciado sesión."]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$action = $data['action'] ?? '';
$valor = trim($data['valor'] ?? '');

if ($action === "email") {
    if (!filter_var($valor, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["estado" => false, "mensaje" => "Correo inválido."]);
        exit;
    }
    $stmt = $conn->prepare("UPDATE usuarios SET correo = ? WHERE id = ?");
    $stmt->execute([$valor, $_SESSION['id']]);
    echo json_encode(["estado" => true, "mensaje" => "Correo actualizado correctamente."]);

} elseif ($action === "password") {
    if (strlen($valor) < 6) {
        echo json_encode(["estado" => false, "mensaje" => "La contraseña debe tener al menos 6 caracteres."]);
        exit;
    }
    $hash = password_hash($valor, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("UPDATE usuarios SET clave = ? WHERE id = ?");
    $stmt->execute([$hash, $_SESSION['id']]);
    echo json_encode(["estado" => true, "mensaje" => "Contraseña actualizada correctamente."]);

} else {
    echo json_encode(["estado" => false, "mensaje" => "Acción no válida."]);
}

