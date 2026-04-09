# RÉUNION - PWA de Gestion des Tontines - TODO

## Phase 1 : Frontend - Interfaces Utilisateur (PRIORITAIRE)
- [x] Créer le DashboardLayout avec navigation par rôle
- [x] Implémenter la page d'accueil (Home)
- [x] Créer le module Gestion des Membres (liste, ajout, édition, photo/CNI)
- [ ] Créer le module Gestion des Cotisations (suivi, retards, amendes)
- [ ] Créer le module Gestion des Types d'Aides (paramétrage par bureau)
- [ ] Créer le module Demandes d'Aide (soumission, vérification, approbation)
- [ ] Créer le module Décaissements (avec double signature)
- [x] Créer le Dashboard différencié par rôle avec alertes
- [ ] Implémenter l'upload de preuves numérisées
- [ ] Créer la page Profil Membre
- [x] Définir la charte graphique (couleurs, typographie, layout)

## Phase 2 : Configuration Supabase et Base de Données
- [ ] Configurer les credentials Supabase (URL, clés API)
- [ ] Créer les tables : users, membres, cotisations, types_aide, demandes_aide, decaissements, amendes, cautions, logs_audit
- [ ] Configurer les RLS (Row Level Security) pour la sécurité
- [ ] Créer les indexes pour les performances
- [ ] Configurer Supabase Storage pour les preuves numérisées
- [ ] Mettre en place les migrations Drizzle ORM

## Phase 3 : Backend tRPC et APIs
- [ ] Implémenter l'authentification Manus OAuth
- [ ] Créer les helpers de base de données (db.ts)
- [ ] Implémenter les procédures tRPC pour Membres (CRUD)
- [ ] Implémenter les procédures tRPC pour Cotisations
- [ ] Implémenter les procédures tRPC pour Types d'Aides
- [ ] Implémenter les procédures tRPC pour Demandes d'Aide
- [ ] Implémenter les procédures tRPC pour Décaissements (avec double signature)
- [ ] Implémenter les procédures tRPC pour Amendes
- [ ] Implémenter les procédures tRPC pour Logs d'Audit
- [ ] Implémenter le système de permissions RBAC
- [ ] Créer les tests vitest pour les APIs critiques

## Phase 4 : Logique Métier
- [ ] Implémenter l'algorithme de calcul de l'Indice Nkap
- [ ] Implémenter la détection de doublons d'aides
- [ ] Implémenter le système de double signature électronique
- [ ] Implémenter la génération de rapports PDF (mensuels/annuels)
- [ ] Implémenter le système d'amendes automatiques pour retards
- [ ] Implémenter la gestion des statuts de membres (Actif, Suspendu, Rayé)

## Phase 5 : Mode Hors-Ligne et Notifications (Integration avec Supabase)
- [ ] Implémenter la synchronisation hors-ligne avec IndexedDB/PouchDB
- [ ] Implémenter la détection de perte de connexion
- [ ] Implémenter la synchronisation automatique au retour de connexion
- [ ] Implémenter le système de notifications (alertes bureau)
- [ ] Implémenter les notifications pour nouvelles demandes d'aide
- [ ] Implémenter les notifications pour cotisations en retard
- [ ] Implémenter les notifications pour doublons suspects

## Phase 6 : Tests, Optimisations et Livraison
- [ ] Tests vitest pour les helpers de base de données
- [ ] Tests vitest pour les procédures tRPC critiques
- [ ] Tests d'intégration du workflow complet
- [ ] Optimisation des performances (lazy loading, pagination)
- [ ] Vérification de la sécurité (CORS, CSRF, injection SQL)
- [ ] Vérification de l'accessibilité (a11y)
- [ ] Déploiement et tests en production
