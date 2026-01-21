<?php
header('Content-Type: application/json; charset=utf-8');

// Только POST-запросы
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Метод не разрешён']);
    exit;
}

// Подключаем БД
require 'db.php';

// Получаем email из тела запроса
$input = json_decode(file_get_contents('php://input'), true);
$email = trim($input['email'] ?? '');

// Валидация
if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['exists' => false]); // не валидный email → считаем, что не занят
    exit;
}

// Проверяем наличие в БД
$stmt = $pdo->prepare("SELECT 1 FROM game.game_user WHERE email = ?");
$stmt->execute([$email]);
$exists = (bool) $stmt->fetch();

echo json_encode(['exists' => $exists]);