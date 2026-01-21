<?php
// db.php — подключение к PostgreSQL

$host = 'localhost';
$port = '5432';
$dbname = 'memory_game';
$user = 'memory_user';
$password = 'mem0ryP@ss2025!';

try {
    $dsn = "pgsql:host=$host;port=$port;dbname=$dbname;options='--client_encoding=UTF8'";
    $pdo = new PDO($dsn, $user, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $pdo->exec("SET search_path TO game, public");
} catch (PDOException $e) {
    error_log("DB Error: " . $e->getMessage());
    http_response_code(500);
    die(json_encode(['error' => 'Ошибка подключения к базе данных']));
}