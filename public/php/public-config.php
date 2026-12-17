<?php

declare(strict_types=1);

/**
 * Hands the browser the PUBLIC form settings from config.php (same folder) as JSON:
 * Supabase URL + publishable key (CRM) and the Google Apps Script URL + form token (Sheets backup).
 * Website forms fetch it on submit. Never add a service_role key or any other secret here.
 * config.php is placed by hand on the server (public_html/php/config.php) and is never in git or out/.
 */

$path = __DIR__ . '/config.php';
$config = is_file($path) ? require $path : [];

$public = [
    'supabaseUrl' => (string) ($config['supabase_url'] ?? ''),
    'supabasePublishableKey' => (string) ($config['supabase_publishable_key'] ?? ''),
    'sheetsUrl' => (string) ($config['google_script_url'] ?? ''),
    'sheetsToken' => (string) ($config['forms_token'] ?? ''),
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
echo json_encode($public, JSON_UNESCAPED_SLASHES);
