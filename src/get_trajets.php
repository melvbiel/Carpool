<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}


$host    = 'mysql';
$db      = 'mydatabase';
$user    = 'user';
$pass    = 'password';
$charset = 'utf8mb4';

$dsn     = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    // --- Récupération des filtres depuis l'URL (ex: ?from=Paris&to=Lyon&date=2024-05-20&passengers=2)
    $from       = $_GET['from']       ?? '';
    $to         = $_GET['to']         ?? '';
    $date       = $_GET['date']       ?? '';
    $passengers = $_GET['passengers'] ?? 1;

    // --- Construction de la requête avec des conditions dynamiques
    // On utilise des "prepared statements" pour éviter les injections SQL
    $query  = "SELECT t.*, u.user_nom, u.user_prenom 
               FROM Trajet t
               INNER JOIN Utilisateur u ON t.trajet_conducteur = u.Id_Utilisateur
               WHERE 1=1";

    $params = [];

    $id = $_GET['id'] ?? null;

    if (!empty($id)) {
    $query .= " AND t.Id_Trajet = :id";
    $params[':id'] = $id;
}

    // Filtre sur le lieu de départ (recherche partielle avec LIKE)
    if (!empty($from)) {
        $query   .= " AND t.trajet_departloc LIKE :from";
        $params[':from'] = '%' . $from . '%';
    }

    // Filtre sur la destination
    if (!empty($to)) {
        $query   .= " AND t.trajet_arrivee LIKE :to";
        $params[':to'] = '%' . $to . '%';
    }

    // Filtre sur la date (on compare seulement la partie DATE du DATETIME)
    if (!empty($date)) {
        $query   .= " AND DATE(t.trajet_heuredepart) = :date";
        $params[':date'] = $date;
    }

    // Filtre sur le nombre de places disponibles
    if ($passengers > 1) {
        $query   .= " AND t.trajet_places_disponibles >= :passengers";
        $params[':passengers'] = (int) $passengers;
    }

    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $trajets = $stmt->fetchAll();

    echo json_encode([
        "status" => "success",
        "data"   => $trajets
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "status"  => "error",
        "message" => "Erreur : " . $e->getMessage()
    ]);
}