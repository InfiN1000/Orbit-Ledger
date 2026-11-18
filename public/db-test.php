<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/src/db.php';

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');

try {
    db()->query('SELECT 1');
    http_response_code(200);
    $status = 'Database connection successful.';
    $ok = true;
} catch (Throwable $error) {
    http_response_code(503);
    $status = 'Database connection failed. Check the private .env values, network access, and that PHP has pdo_pgsql enabled.';
    $ok = false;
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Database connection check</title>
  <style>
    body { margin: 3rem auto; max-width: 42rem; padding: 0 1rem; font: 16px system-ui, sans-serif; color: #212A31; }
    h1 { font-size: 1.5rem; }
    .status { border-left: 4px solid <?= $ok ? '#28734a' : '#a33' ?>; padding: 1rem; background: #f2f5f3; }
  </style>
</head>
<body>
  <h1>Database connection check</h1>
  <p class="status"><?= htmlspecialchars($status, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') ?></p>
</body>
</html>
