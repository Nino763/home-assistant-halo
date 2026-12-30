# Séance pour Home Assistant

Un thème cinéma en verre dépoli, adapté du thème Jellyfin [Séance](https://github.com/Nino763/jellyfin-seance).

- La même barre flottante en bas sur toutes les pages, sur téléphone
- Paramètres, menus et fenêtres assortis
- Gestes au pouce : glisser vers la droite, depuis n'importe où, ouvre le volet ou revient en arrière
- Page de connexion en verre, avec ton image de fond
- Grands interrupteurs façon iOS
- Aucune police ni ressource externe

## Installation

1. **Paramètres > Marketplace > Ajouter depuis un lien** (HACS avant Home Assistant 2026.11) : `Nino763/home-assistant-seance`.
2. Installer **Séance**, puis redémarrer Home Assistant.
3. **Paramètres > Appareils et services > Ajouter une intégration > Séance**, et choisir une image de fond si tu veux.
4. Choisir le thème **Séance** dans ton profil, puis fermer et rouvrir l'app.

[card-mod](https://github.com/thomasloven/lovelace-card-mod) est conseillé pour les onglets et le menu.

## Réglages

L'image et la sensibilité des gestes se changent dans la roue dentée de l'intégration, sans redémarrer. L'image est visible par toute personne qui ouvre la page de connexion.

**Séance légère** est le même thème sans flou, pour les appareils lents.

## Compatibilité

Testé avec Home Assistant 2026.12.4 et card-mod 4.2.1, sous Chromium.

La connexion elle-même n'est pas modifiée : seule une feuille de style est ajoutée à la page. Si l'ajout échoue au démarrage, la page d'origine est servie. Supprimer l'intégration remet tout comme avant.

---

Projet indépendant, non affilié à Home Assistant.
