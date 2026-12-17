<?php

/**
 * Template only. Copy to public_html/php/config.php on Hostinger (never into public/) and fill in the values.
 * Never commit config.php. Every value here reaches the browser: never add a secret.
 * Supabase → Project Settings → API: project URL and publishable key (sb_publishable_…).
 * Google Sheets backup: Apps Script web-app URL (ends in /exec) and TOKEN from docs/forms/google-apps-script.js.
 */
return [
    'supabase_url' => 'https://YOUR_PROJECT.supabase.co',
    'supabase_publishable_key' => 'sb_publishable_...',
    'google_script_url' => 'https://script.google.com/macros/s/.../exec',
    'forms_token' => '',
];
