<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

$allowedOrigins = [
    'https://www.contabilizapsi.com.br',
    'https://contabilizapsi.com.br',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    if (!in_array($origin, $allowedOrigins, true)) {
        http_response_code(403);
        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => null,
            'error' => [
                'code' => -32003,
                'message' => 'Origin not allowed',
            ],
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id');
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => null,
        'error' => [
            'code' => -32600,
            'message' => 'Method Not Allowed. Use POST.',
        ],
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$rawBody = file_get_contents('php://input');
$request = json_decode($rawBody ?: '', true);

if (!is_array($request)) {
    http_response_code(400);
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => null,
        'error' => [
            'code' => -32700,
            'message' => 'Parse error',
        ],
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$jsonrpc = $request['jsonrpc'] ?? null;
$rpcMethod = $request['method'] ?? null;
$hasId = array_key_exists('id', $request);
$id = $hasId ? $request['id'] : null;
$params = isset($request['params']) && is_array($request['params']) ? $request['params'] : [];

if ($jsonrpc !== '2.0' || !is_string($rpcMethod) || $rpcMethod === '') {
    http_response_code(400);
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'error' => [
            'code' => -32600,
            'message' => 'Invalid Request',
        ],
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Notificações JSON-RPC (sem id) respondem 202 Accepted
if (!$hasId) {
    http_response_code(202);
    exit;
}

$allowedPages = [
    'inicio' => __DIR__ . '/index.md',
    'contato' => __DIR__ . '/contato.md',
    'sobre' => __DIR__ . '/sobre.md',
    'termos' => __DIR__ . '/termos.md',
    'privacidade' => __DIR__ . '/privacidade.md',
];

$routeAliases = [
    '/' => 'inicio',
    'index' => 'inicio',
    'home' => 'inicio',
    '/contato' => 'contato',
    '/sobre' => 'sobre',
    '/termos' => 'termos',
    '/privacidade' => 'privacidade',
];

$toolsList = [
    [
        'name' => 'informacoes_contabilizapsi',
        'description' => 'Retorna dados oficiais, canais de contato, endereço, CNPJ, responsável técnico e resumo dos planos da Contabiliza.PSI.',
        'inputSchema' => [
            'type' => 'object',
            'properties' => new stdClass(),
            'additionalProperties' => false,
        ],
        'annotations' => [
            'readOnlyHint' => true,
        ],
    ],
    [
        'name' => 'ler_pagina',
        'description' => 'Lê o conteúdo em Markdown de uma página do site Contabiliza.PSI.',
        'inputSchema' => [
            'type' => 'object',
            'properties' => [
                'pagina' => [
                    'type' => 'string',
                    'enum' => ['inicio', 'contato', 'sobre', 'termos', 'privacidade'],
                    'description' => 'Identificador da página: inicio, contato, sobre, termos ou privacidade.',
                ],
            ],
            'required' => ['pagina'],
            'additionalProperties' => false,
        ],
        'annotations' => [
            'readOnlyHint' => true,
        ],
    ],
];

$sendResult = static function ($result) use ($id): void {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => $result,
    ], JSON_UNESCAPED_UNICODE);
    exit;
};

$sendError = static function (int $code, string $message) use ($id): void {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'error' => [
            'code' => $code,
            'message' => $message,
        ],
    ], JSON_UNESCAPED_UNICODE);
    exit;
};

switch ($rpcMethod) {
    case 'initialize':
        $sendResult([
            'protocolVersion' => '2025-03-26',
            'capabilities' => [
                'tools' => new stdClass(),
            ],
            'serverInfo' => [
                'name' => 'contabilizapsi-mcp',
                'version' => '1.0.0',
            ],
        ]);
        break;

    case 'ping':
        $sendResult(new stdClass());
        break;

    case 'tools/list':
        $sendResult([
            'tools' => $toolsList,
        ]);
        break;

    case 'tools/call':
        $toolName = $params['name'] ?? '';
        $args = isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : [];

        if ($toolName === 'informacoes_contabilizapsi') {
            $llmsFile = __DIR__ . '/llms.txt';
            $text = is_readable($llmsFile)
                ? (string) file_get_contents($llmsFile)
                : "Contabiliza.PSI — Contabilidade digital para psicólogos.\nE-mail: contato@contabilizapsi.com.br\nTelefone: (13) 99749-1518\nWhatsApp: https://wa.me/message/LIZKZRGRXQFNF1\nCNPJ: 65.538.417/0001-58\nEndereço: Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP\nResponsável: Leonardo Tenório Pereira, Contador e Fundador, CRC-SP 351015/O-8";

            $sendResult([
                'content' => [
                    [
                        'type' => 'text',
                        'text' => $text,
                    ],
                ],
                'isError' => false,
            ]);
        }

        if ($toolName === 'ler_pagina') {
            $rawPage = isset($args['pagina']) && is_string($args['pagina']) ? strtolower(trim($args['pagina'])) : '';
            $pageKey = $routeAliases[$rawPage] ?? $rawPage;

            if (!isset($allowedPages[$pageKey])) {
                $sendResult([
                    'content' => [
                        [
                            'type' => 'text',
                            'text' => 'Página inválida. Opções permitidas: inicio, contato, sobre, termos, privacidade.',
                        ],
                    ],
                    'isError' => true,
                ]);
            }

            $filePath = $allowedPages[$pageKey];
            if (!is_readable($filePath)) {
                $sendResult([
                    'content' => [
                        [
                            'type' => 'text',
                            'text' => 'Conteúdo da página indisponível no momento.',
                        ],
                    ],
                    'isError' => true,
                ]);
            }

            $sendResult([
                'content' => [
                    [
                        'type' => 'text',
                        'text' => (string) file_get_contents($filePath),
                    ],
                ],
                'isError' => false,
            ]);
        }

        $sendError(-32602, 'Ferramenta desconhecida: ' . (string) $toolName);
        break;

    default:
        $sendError(-32601, 'Method not found');
}
