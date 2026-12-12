import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const CHANGELOG = 'https://github.com/lawalletio/lawallet-nwc/releases'

export const current = VersionInfo.of({
  version: '2.11.0:0',
  releaseNotes: {
    en_US: `Updates LaWallet NWC from 2.11.0 to 2.12.0.

Heads up:
- Rate limits now use the client address recorded by the proxy in front of the app.
- The app sends security headers and a Content-Security-Policy, and can no longer be shown inside another site's frame.

**New**

- Cash out on-chain bitcoin to pesos through Bull Bitcoin, with optional payjoin
- Cash out USDT to pesos through Wapu on Polygon, Arbitrum or Ethereum, with a live deposit tracker
- Receive USDT on Polygon at a lightning address
- Publish your address as a Nostr identity claim (NIP-39) so relays can list a community's members

**Fixes**

- Lightning address checks refuse private and plain-HTTP hosts
- Vaults reject truncated encryption tags
- Wallet and admin pages make fewer database round-trips

Full release notes: ${CHANGELOG}`,
    es_ES: `Actualiza LaWallet NWC de 2.11.0 a 2.12.0.

Atención:
- Los límites de tasa ahora usan la dirección del cliente registrada por el proxy delante de la app.
- La app envía cabeceras de seguridad y una Content-Security-Policy, y ya no puede mostrarse dentro del marco de otro sitio.

**Novedades**

- Retira bitcoin on-chain a pesos con Bull Bitcoin, con payjoin opcional
- Retira USDT a pesos con Wapu en Polygon, Arbitrum o Ethereum, con seguimiento del depósito en vivo
- Recibe USDT en Polygon en una dirección lightning
- Publica tu dirección como reclamo de identidad Nostr (NIP-39) para que los relays puedan listar a los miembros de una comunidad

**Correcciones**

- Las verificaciones de direcciones lightning rechazan hosts privados y HTTP sin cifrar
- Las bóvedas rechazan etiquetas de cifrado truncadas
- Las páginas del monedero y de administración hacen menos consultas sucesivas a la base de datos

Notas de la versión completas: ${CHANGELOG}`,
    de_DE: `Aktualisiert LaWallet NWC von 2.11.0 auf 2.12.0.

Achtung:
- Rate-Limits nutzen jetzt die Client-Adresse, die der vorgeschaltete Proxy protokolliert. Hinter zwei Proxys TRUSTED_PROXY_HOPS=2 setzen.
- Die App sendet Sicherheits-Header und eine Content-Security-Policy und kann nicht mehr im Frame einer anderen Seite angezeigt werden.

**Neu**

- On-Chain-Bitcoin über Bull Bitcoin in Pesos auszahlen, optional mit Payjoin
- USDT über Wapu auf Polygon, Arbitrum oder Ethereum in Pesos auszahlen, mit Live-Verfolgung der Einzahlung
- USDT auf Polygon an einer Lightning-Adresse empfangen
- Die eigene Adresse als Nostr-Identitätsnachweis (NIP-39) veröffentlichen, damit Relays die Mitglieder einer Community auflisten können

**Fehlerbehebungen**

- Prüfungen von Lightning-Adressen lehnen private Hosts und unverschlüsseltes HTTP ab
- Tresore lehnen gekürzte Verschlüsselungs-Tags ab
- Wallet- und Admin-Seiten brauchen weniger aufeinanderfolgende Datenbankabfragen

Vollständige Versionshinweise: ${CHANGELOG}`,
    pl_PL: `Aktualizuje LaWallet NWC z 2.11.0 do 2.12.0.

Uwaga:
- Limity zapytań używają teraz adresu klienta zapisanego przez proxy przed aplikacją.
- Aplikacja wysyła nagłówki bezpieczeństwa i Content-Security-Policy i nie może już być wyświetlana w ramce innej strony.

**Nowości**

- Wypłata bitcoina on-chain na pesos przez Bull Bitcoin, z opcjonalnym payjoin
- Wypłata USDT na pesos przez Wapu w sieci Polygon, Arbitrum lub Ethereum, ze śledzeniem wpłaty na żywo
- Odbieranie USDT w sieci Polygon na adres lightning
- Publikowanie adresu jako potwierdzenia tożsamości Nostr (NIP-39), aby relaye mogły wyświetlić członków społeczności

**Poprawki**

- Sprawdzanie adresów lightning odrzuca hosty prywatne i nieszyfrowany HTTP
- Sejfy odrzucają skrócone znaczniki szyfrowania
- Strony portfela i administracji wykonują mniej kolejnych zapytań do bazy danych

Pełne informacje o wydaniach: ${CHANGELOG}`,
    fr_FR: `Met à jour LaWallet NWC de 2.11.0 vers 2.12.0.

Attention :
- Les limites de débit utilisent désormais l'adresse client enregistrée par le proxy placé devant l'application.
- L'application envoie des en-têtes de sécurité et une Content-Security-Policy, et ne peut plus être affichée dans le cadre d'un autre site.

**Nouveautés**

- Retirer du bitcoin on-chain en pesos via Bull Bitcoin, avec payjoin en option
- Retirer de l'USDT en pesos via Wapu sur Polygon, Arbitrum ou Ethereum, avec suivi du dépôt en direct
- Recevoir de l'USDT sur Polygon à une adresse lightning
- Publier son adresse comme preuve d'identité Nostr (NIP-39) pour que les relays puissent lister les membres d'une communauté

**Corrections**

- Les vérifications d'adresses lightning refusent les hôtes privés et le HTTP non chiffré
- Les coffres refusent les balises de chiffrement tronquées
- Les pages du portefeuille et d'administration font moins d'allers-retours avec la base de données

Notes de version complètes : ${CHANGELOG}`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
