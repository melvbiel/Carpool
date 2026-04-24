<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit; 
}

$host = 'mysql'; 
$db   = 'mydatabase';
$user = 'user';
$pass = 'password';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    // On récupère les trajets ET le nom/prénom du conducteur grâce à une jointure
    // On lie Trajet.trajet_conducteur à Utilisateur.Id_Utilisateur
    $query = "SELECT t.*, u.user_nom, u.user_prenom 
              FROM Trajet t
              INNER JOIN Utilisateur u ON t.trajet_conducteur = u.Id_Utilisateur";
              
    $stmt = $pdo->query($query);
    $trajets = $stmt->fetchAll();

    echo json_encode([
        "status" => "success",
        "data" => $trajets
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Erreur : " . $e->getMessage()
    ]);
}