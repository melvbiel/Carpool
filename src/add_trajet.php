<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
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

    // 🔥 récupération JSON React
    $data = json_decode(file_get_contents("php://input"), true);

    if (!$data) {
        throw new Exception("Aucune donnée reçue");
    }

    // 👇 valeurs sécurisées
    $trajet_conducteur = 1; // TODO: remplacer par user session plus tard
    $trajet_passager = 0;

    $trajet_departloc = $data['trajet_departloc'] ?? '';
    $trajet_adresse_depart = $data['trajet_adresse_depart'] ?? '';
    $trajet_arrivee = $data['trajet_arrivee'] ?? '';

    $trajet_heuredepart = $data['trajet_heuredepart'] ?? null;
    $trajet_heurearrivee = $data['trajet_heurearrivee'] ?? null;
    $trajet_duree = $data['trajet_duree'] ?? null;

    $trajet_demandes = $data['trajet_demandes'] ?? '';
    $trajet_preferences = $data['trajet_preferences'] ?? '';

    $trajet_prix = isset($data['trajet_prix']) ? (float)$data['trajet_prix'] : 0;

    $trajet_places_total = isset($data['trajet_places_total'])
        ? (int)$data['trajet_places_total']
        : 4;

    $trajet_places_disponibles = $trajet_places_total;

    $trajet_non_fumeur = isset($data['trajet_non_fumeur']) ? (int)$data['trajet_non_fumeur'] : 1;
    $trajet_retour = isset($data['trajet_retour']) ? (int)$data['trajet_retour'] : 0;

    $trajet_voiture = $data['trajet_voiture'] ?? '';

    // 🧠 validation minimale
    if (empty($trajet_departloc) || empty($trajet_arrivee)) {
        throw new Exception("Départ et arrivée obligatoires");
    }

    // 🧾 SQL INSERT
    $sql = "INSERT INTO Trajet (
        trajet_conducteur,
        trajet_passager,
        trajet_preferences,
        trajet_departloc,
        trajet_adresse_depart,
        trajet_arrivee,
        trajet_heurearrivee,
        trajet_duree,
        trajet_tempsreponse,
        trajet_demandes,
        trajet_heuredepart,
        trajet_retour,
        trajet_prix,
        trajet_places_total,
        trajet_places_disponibles,
        trajet_non_fumeur,
        trajet_voiture
    ) VALUES (
        :trajet_conducteur,
        :trajet_passager,
        :trajet_preferences,
        :trajet_departloc,
        :trajet_adresse_depart,
        :trajet_arrivee,
        :trajet_heurearrivee,
        :trajet_duree,
        '',
        :trajet_demandes,
        :trajet_heuredepart,
        :trajet_retour,
        :trajet_prix,
        :trajet_places_total,
        :trajet_places_disponibles,
        :trajet_non_fumeur,
        :trajet_voiture
    )";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':trajet_conducteur' => $trajet_conducteur,
        ':trajet_passager' => $trajet_passager,
        ':trajet_preferences' => $trajet_preferences,
        ':trajet_departloc' => $trajet_departloc,
        ':trajet_adresse_depart' => $trajet_adresse_depart,
        ':trajet_arrivee' => $trajet_arrivee,
        ':trajet_heurearrivee' => $trajet_heurearrivee,
        ':trajet_duree' => $trajet_duree,
        ':trajet_demandes' => $trajet_demandes,
        ':trajet_heuredepart' => $trajet_heuredepart,
        ':trajet_retour' => $trajet_retour,
        ':trajet_prix' => $trajet_prix,
        ':trajet_places_total' => $trajet_places_total,
        ':trajet_places_disponibles' => $trajet_places_disponibles,
        ':trajet_non_fumeur' => $trajet_non_fumeur,
        ':trajet_voiture' => $trajet_voiture,
    ]);

    echo json_encode([
        "status" => "success",
        "message" => "Trajet ajouté avec succès",
        "id" => $pdo->lastInsertId()
    ]);

} catch (Exception $e) {

    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}