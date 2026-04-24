SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS Contient, Etape, Faire, Recoit, Preference, Trajet, Alerte, Utilisateur, Entreprise;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Entreprise
CREATE TABLE Entreprise (
    Id_Entreprise INT AUTO_INCREMENT PRIMARY KEY,
    entreprise_nom VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 2. Utilisateur
CREATE TABLE Utilisateur (
    Id_Utilisateur INT AUTO_INCREMENT PRIMARY KEY,
    user_company VARCHAR(100),
    user_nom VARCHAR(100) NOT NULL,
    user_prenom VARCHAR(100) NOT NULL,
    user_note INT,
    user_mdp VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 3. Alerte
CREATE TABLE Alerte (
    Id_Alerte INT AUTO_INCREMENT PRIMARY KEY,
    alerte_nom VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 4. Trajet
CREATE TABLE Trajet (
    Id_Trajet INT AUTO_INCREMENT PRIMARY KEY,
    trajet_conducteur INT,
    trajet_passager VARCHAR(100),
    trajet_preferences TEXT,
    trajet_departloc VARCHAR(255),
    trajet_arrivee VARCHAR(255),
    trajet_heurearrivee DATETIME,
    trajet_duree VARCHAR(50),
    trajet_tempsreponse VARCHAR(50),
    trajet_demandes TEXT,
    trajet_heuredepart DATETIME,
    trajet_retour TINYINT(1),
    trajet_prix INT
) ENGINE=InnoDB;

-- 5. Preference
CREATE TABLE Preference (
    Id_Preference INT AUTO_INCREMENT PRIMARY KEY,
    preference_nom VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 6. Recoit (Liaison User <-> Alerte)
CREATE TABLE Recoit (
    Id_Utilisateur INT,
    Id_Alerte INT,
    PRIMARY KEY (Id_Utilisateur, Id_Alerte),
    CONSTRAINT fk_recoit_user FOREIGN KEY (Id_Utilisateur) REFERENCES Utilisateur(Id_Utilisateur) ON DELETE CASCADE,
    CONSTRAINT fk_recoit_alerte FOREIGN KEY (Id_Alerte) REFERENCES Alerte(Id_Alerte) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Faire (Liaison User <-> Trajet)
CREATE TABLE Faire (
    Id_Utilisateur INT,
    Id_Trajet INT,
    PRIMARY KEY (Id_Utilisateur, Id_Trajet),
    CONSTRAINT fk_faire_user FOREIGN KEY (Id_Utilisateur) REFERENCES Utilisateur(Id_Utilisateur) ON DELETE CASCADE,
    CONSTRAINT fk_faire_trajet FOREIGN KEY (Id_Trajet) REFERENCES Trajet(Id_Trajet) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Etape
CREATE TABLE Etape (
    Id_Etape INT AUTO_INCREMENT PRIMARY KEY,
    Etape_nom VARCHAR(100),
    Etape_geoloc VARCHAR(255),
    Id_Trajet INT,
    CONSTRAINT fk_etape_trajet FOREIGN KEY (Id_Trajet) REFERENCES Trajet(Id_Trajet) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 9. Contient (Liaison Trajet <-> Preference)
CREATE TABLE Contient (
    Id_Trajet INT,
    Id_Preference INT,
    PRIMARY KEY (Id_Trajet, Id_Preference),
    CONSTRAINT fk_contient_trajet FOREIGN KEY (Id_Trajet) REFERENCES Trajet(Id_Trajet) ON DELETE CASCADE,
    CONSTRAINT fk_contient_pref FOREIGN KEY (Id_Preference) REFERENCES Preference(Id_Preference) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- INSERTION DES DONNÉES
-- ---------------------------------------------------------

INSERT INTO Entreprise (entreprise_nom) VALUES ('Tech Corp'), ('Eco Drive');

INSERT INTO Utilisateur (user_company, user_nom, user_prenom, user_note, user_mdp) VALUES 
('Tech Corp', 'Doe', 'John', 5, 'hash_password_123'),
('Eco Drive', 'Smith', 'Jane', 4, 'hash_password_456');

INSERT INTO Alerte (alerte_nom) VALUES ('Nouveau Trajet'), ('Message Reçu');

-- IMPORTANT : On utilise les IDs 1 et 2 pour trajet_conducteur
INSERT INTO Trajet (trajet_conducteur, trajet_departloc, trajet_arrivee, trajet_heuredepart, trajet_retour) VALUES 
(1, 'Paris', 'Lyon', '2024-05-20 08:00:00', 0),
(2, 'Marseille', 'Nice', '2024-05-21 17:30:00', 1);

INSERT INTO Preference (preference_nom) VALUES ('Non-fumeur'), ('Animaux acceptés');

INSERT INTO Etape (Etape_nom, Etape_geoloc, Id_Trajet) VALUES 
('Station Total A6', '47.123, 4.567', 1),
('Aire de repos', '43.296, 5.369', 2);

INSERT INTO Recoit (Id_Utilisateur, Id_Alerte) VALUES (1, 1), (2, 2);
INSERT INTO Faire (Id_Utilisateur, Id_Trajet) VALUES (1, 1), (2, 2);
INSERT INTO Contient (Id_Trajet, Id_Preference) VALUES (1, 1), (2, 2);