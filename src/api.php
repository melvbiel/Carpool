<?php
// Autoriser les requêtes provenant de ton port React (souvent 3000 ou 5173)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$data = [
    "status" => "success",
    "message" => "Connexion établie avec l'API !",
    "items" => [
        ["id" => 1, "nom" => "Docker"],
        ["id" => 2, "nom" => "PHP"],
        ["id" => 3, "nom" => "React"]
    ]
];

// Transformer le tableau PHP en chaîne JSON
echo json_encode($data);