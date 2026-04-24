<?php
$host = 'mysql'; // Le nom du service dans docker-compose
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
     echo "✅ Connexion réussie à la base de données !<br>";

     // On teste si on peut lire la table Utilisateur
     $query = $pdo->query("SHOW TABLES");
     $tables = $query->fetchAll(PDO::FETCH_COLUMN);

     if (empty($tables)) {
         echo "⚠️ Connexion OK, mais aucune table trouvée. Le script SQL n'a probablement pas tourné.";
     } else {
         echo "Table(s) trouvée(s) : " . implode(", ", $tables);
     }

} catch (\PDOException $e) {
     echo "❌ Erreur de connexion : " . $e->getMessage();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Car Pool</title>
</head>
<body>
    <header></header>
    <h1>Carpool</h1>
    <footer></footer>
</body>
</html>