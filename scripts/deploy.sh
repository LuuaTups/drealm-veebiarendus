#!/usr/bin/env bash
# Build + upload dist/ to the Zone web server over SSH.
# Seadistus: .env.deploy (pole gitis) –
#   ZONE_SSH=virtXXXXX@drealm.ee
#   ZONE_PATH=domeenid/www.drealm.ee/htdocs
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env.deploy ] && source .env.deploy
: "${ZONE_SSH:?ZONE_SSH puudub (.env.deploy)}"
: "${ZONE_PATH:?ZONE_PATH puudub (.env.deploy)}"
SSH_KEY="${ZONE_SSH_KEY:-$HOME/.ssh/drealm_zone}"
# Zone lubab SSH-d ainult kindlatelt IP-delt. VPS-i IP (46.202.191.51) on lubatud ja VPS-il on oma võti
# /root/.ssh/drealm_zone, seega: dist → VPS → Zone. ZONE_VIA= (tühi) läheb otse Macist.
VIA="${ZONE_VIA-root@46.202.191.51}"

npm run build
if [ -n "$VIA" ]; then
  rsync -az --delete dist/ "$VIA:/srv/drealm-dist/"
  ssh "$VIA" "rsync -az --delete --exclude 'api/config.php' -e 'ssh -i /root/.ssh/drealm_zone -o IdentitiesOnly=yes' /srv/drealm-dist/ '$ZONE_SSH:$ZONE_PATH/'"
else
  rsync -az --delete --exclude 'api/config.php' -e "ssh -i $SSH_KEY -o IdentitiesOnly=yes" dist/ "$ZONE_SSH:$ZONE_PATH/"
fi
echo "✓ Üleval: https://drealm.ee"
node scripts/indexnow.mjs || true
