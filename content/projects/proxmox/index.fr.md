+++
title = 'Mon serveur Proxmox VE'
weight = 1
repo = 'ubiquitous-system'
+++

La plupart de mes services tournent dans des conteneurs LXC sous Alpine Linux. Pi-hole a son propre conteneur, tandis que Nginx et cloudflared partagent le même. Pour tester d’autres systèmes, je garde deux machines virtuelles à part.

Dans le dépôt, je détaille ce qui tourne sur le serveur et comment je répartis les volumes LVM entre les disques.
