#!/usr/bin/env bash
# Remplace l'adresse email de contact partout sur le site (texte, liens mailto:, JSON-LD).
# Usage : tools/set-contact-email.sh contact@camelia-logistics.com
# L'adresse actuelle est déclarée une seule fois ci-dessous : mettez-la à jour après chaque remplacement.
set -euo pipefail
CURRENT="camelialogisticss@gmail.com"
NEW="${1:?Usage : $0 nouvelle-adresse@domaine}"
cd "$(dirname "$0")/.."
FILES=$(grep -rl --include='*.html' --include='*.md' -F "$CURRENT" . --exclude-dir=.git --exclude-dir=docs || true)
[ -z "$FILES" ] && { echo "Aucune occurrence de $CURRENT"; exit 0; }
for f in $FILES; do
  sed -i "s/${CURRENT//./\\.}/${NEW}/g" "$f"
  echo "mis à jour : $f"
done
sed -i "s/^CURRENT=\".*\"/CURRENT=\"${NEW}\"/" "$0"
echo "Adresse remplacée par $NEW. Vérifiez puis commitez."
