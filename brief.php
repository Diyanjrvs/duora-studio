<?php
declare(strict_types=1);

// Standalone project brief example. No external delivery.
function studioBrief(string $service, string $email, string $message): array
{
    $message = trim($message);
    if (!in_array($service, ['website', 'identity', 'both'], true)) {
        throw new InvalidArgumentException('Choose a service');
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new InvalidArgumentException('Invalid email');
    }
    if ($message === '' || strlen($message) > 4000) {
        throw new InvalidArgumentException('Brief must fit within 4000 bytes');
    }
    return ['service' => $service, 'reply_to' => $email, 'brief' => $message];
}

if (PHP_SAPI === 'cli') {
    $request = studioBrief('both', 'buyer@example.org', 'We need a bilingual catalog and a logo.');
    echo json_encode($request, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT), PHP_EOL;
}
