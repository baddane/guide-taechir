/* Campagne préparée : affichée en tête de l'onglet Newsletter de /admin, avec
   un seul bouton qui synchronise les leads vers la liste Brevo puis envoie le
   message à toute la liste. Une fois envoyée, la carte disparaît (mémorisé
   dans le navigateur par son `id`). Pour une nouvelle campagne, changer `id`.
   Mettre `active` à false pour retirer la carte. */
export const CAMPAGNE_PREPAREE = {
  active: true,
  id: 'taechir-retablie-2026-12',
  subject: 'La plateforme TAECHIR fonctionne de nouveau',
  intro: `Bonjour,

Bonne nouvelle : **la plateforme officielle TAECHIR est de nouveau accessible en ligne**, après l'interruption signalée à partir du 17 novembre 2026.

**Lien d'accès :** [https://taechir.travail.gov.ma](https://taechir.travail.gov.ma)

## Ce qu'il faut savoir

- **Horaires d'accès :** selon l'avis du ministère de l'Emploi et du Dialogue social affiché sur la plateforme, le service est ouvert **du lundi au vendredi, de 9 h à 16 h** (heure du Maroc).
- **En dehors de ces horaires**, l'adresse affiche une page intitulée « Maintenance » : ce n'est pas une nouvelle panne, il suffit de revenir pendant les heures d'ouverture.
- **Connectez-vous avec votre compte employeur** pour saisir vos demandes, imprimer vos contrats et suivre vos dossiers (menu « Suivre sa demande en ligne »).
- **Le dépôt du dossier papier** se fait toujours au guichet, par le mandataire désigné à l'étape 5 de la demande : lundi au jeudi de 9 h à 13 h, vendredi de 9 h à 12 h.

## Pour préparer votre dossier

- La liste des pièces, les catégories et les délais : [guide-taechir.org](https://www.guide-taechir.org/?utm_source=brevo&utm_medium=email&utm_campaign=taechir-retablie)
- Le **guide pratique TAECHIR 2026** (PDF, 150 DH), pas à pas, de l'attestation ANAPEC au retrait des contrats visés : [guide-taechir.org/guide-complet](https://www.guide-taechir.org/guide-complet?utm_source=brevo&utm_medium=email&utm_campaign=taechir-retablie)

Guide-Taechir.org est un guide indépendant, sans lien avec l'administration : nous ne pouvons pas déposer ni suivre un dossier à votre place. Pour toute question sur le site, écrivez-nous à contact@guide-taechir.org.

L'équipe Guide-Taechir.org`,
};
