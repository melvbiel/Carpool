<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

$host    = 'mysql';
$db      = 'mydatabase';
$user    = 'user';
$pass    = 'password';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {

    $pdo = new PDO($dsn, $user, $pass, $options);

    $data = json_decode(file_get_contents("php://input"), true);

    $userId   = $data["userId"]   ?? null;
    $trajetId = $data["trajetId"] ?? null;

    if (!$userId || !$trajetId) {
        throw new Exception("Paramètres manquants");
    }

    $pdo->beginTransaction();

    // Vérifier si déjà réservé
    $stmt = $pdo->prepare("
        SELECT *
        FROM Faire
        WHERE Id_Utilisateur = :userId
        AND Id_Trajet = :trajetId
    ");

    $stmt->execute([
        ":userId"   => $userId,
        ":trajetId" => $trajetId
    ]);

    if ($stmt->fetch()) {
        throw new Exception("Vous avez déjà réservé ce trajet");
    }

    // Vérifier places disponibles
    $stmt = $pdo->prepare("
        SELECT trajet_places_disponibles
        FROM Trajet
        WHERE Id_Trajet = :trajetId
        FOR UPDATE
    ");

    $stmt->execute([
        ":trajetId" => $trajetId
    ]);

    $trajet = $stmt->fetch();

    if (!$trajet) {
        throw new Exception("Trajet introuvable");
    }

    if ((int)$trajet["trajet_places_disponibles"] <= 0) {
        throw new Exception("Plus de places disponibles");
    }

    // Ajouter réservation
    $stmt = $pdo->prepare("
        INSERT INTO Faire (Id_Utilisateur, Id_Trajet)
        VALUES (:userId, :trajetId)
    ");

    $stmt->execute([
        ":userId"   => $userId,
        ":trajetId" => $trajetId
    ]);

    // Retirer 1 place
    $stmt = $pdo->prepare("
        UPDATE Trajet
        SET trajet_places_disponibles = trajet_places_disponibles - 1
        WHERE Id_Trajet = :trajetId
    ");

    $stmt->execute([
        ":trajetId" => $trajetId
    ]);

    $pdo->commit();

    echo json_encode([
        "status"  => "success",
        "message" => "Trajet réservé avec succès"
    ], JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    http_response_code(400);

    echo json_encode([
        "status"  => "error",
        "message" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}