import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const CHANGELOG = 'https://github.com/lawalletio/lawallet-nwc/releases'

export const current = VersionInfo.of({
  version: '2.10.1:0',
  releaseNotes: {
    en_US: `Updates LaWallet NWC from 2.10.1 to 2.11.0.

Heads up:
- Nostr sign-in now also works from the LAN address (<name>.local) after a public endpoint is configured.
- Remote wallets can be marked "backend" custody: their connection string never leaves the server.

**New**

- Publish a silent payment address and a BOLT12 offer per lightning address over BIP-353 DNS (₿user@domain), with Cloudflare or Vercel DNS
- Redesigned Integrations page with search, status badges and a setup dialog
- Tabbed address page (Setup, Recent invoices, Danger) and a BIP-353 badge in the address list
- Connected MCP apps show the LaWallet icon

**Fixes**

- Lightning address invoices are checked against the wallet's bolt11 and preimage before they count as paid
- Account linking and QR device tokens are stricter about what they accept
- The NWC listener backs off a rate-limited relay instead of stalling every wallet on it
- Wapu quotes show the exact sats to pay, and a slow Bull Bitcoin asks you to retry instead of failing

Full release notes: ${CHANGELOG}`,
    es_ES: `Actualiza LaWallet NWC de 2.10.1 a 2.11.0.

Atención:
- El inicio de sesión con Nostr ahora también funciona desde la dirección local (<nombre>.local) después de configurar un endpoint público.
- Los monederos remotos pueden marcarse con custodia "backend": su cadena de conexión nunca sale del servidor.

**Novedades**

- Publica una dirección de silent payments y una oferta BOLT12 por cada dirección lightning vía DNS BIP-353 (₿usuario@dominio), con DNS de Cloudflare o Vercel
- Página de Integraciones rediseñada, con búsqueda, estados y un diálogo de configuración
- Página de dirección con pestañas (Configuración, Facturas recientes, Peligro) e insignia BIP-353 en la lista de direcciones
- Las aplicaciones MCP conectadas muestran el ícono de LaWallet

**Correcciones**

- Las facturas de direcciones lightning se verifican contra el bolt11 y la preimagen del monedero antes de contarse como pagadas
- La vinculación de cuentas y los tokens de dispositivo por QR son más estrictos con lo que aceptan
- El listener NWC espera ante un relay que limita la tasa en vez de bloquear todos los monederos que lo usan
- Las cotizaciones de Wapu muestran los sats exactos a pagar, y si Bull Bitcoin tarda se pide reintentar en vez de fallar

Notas de la versión completas: ${CHANGELOG}`,
    de_DE: `Aktualisiert LaWallet NWC von 2.10.1 auf 2.11.0.

Achtung:
- Die Nostr-Anmeldung funktioniert jetzt auch über die LAN-Adresse (<name>.local), nachdem ein öffentlicher Endpunkt konfiguriert wurde.
- Remote-Wallets können als „backend"-Verwahrung markiert werden: Ihr Verbindungsstring verlässt den Server nie.

**Neu**

- Pro Lightning-Adresse eine Silent-Payment-Adresse und ein BOLT12-Angebot über BIP-353-DNS veröffentlichen (₿nutzer@domain), mit Cloudflare- oder Vercel-DNS
- Überarbeitete Integrationen-Seite mit Suche, Statusanzeigen und Einrichtungsdialog
- Adressseite mit Tabs (Einrichtung, Letzte Rechnungen, Gefahrenzone) und BIP-353-Abzeichen in der Adressliste
- Verbundene MCP-Apps zeigen das LaWallet-Symbol

**Fehlerbehebungen**

- Rechnungen von Lightning-Adressen werden vor der Verbuchung gegen bolt11 und Preimage der Wallet geprüft
- Kontoverknüpfung und QR-Geräte-Tokens prüfen strenger, was sie akzeptieren
- Der NWC-Listener pausiert bei einem drosselnden Relay, statt alle Wallets darauf zu blockieren
- Wapu-Angebote zeigen die genauen zu zahlenden Sats, und ein langsames Bull Bitcoin bittet um einen neuen Versuch statt zu scheitern

Vollständige Versionshinweise: ${CHANGELOG}`,
    pl_PL: `Aktualizuje LaWallet NWC z 2.10.1 do 2.11.0.

Uwaga:
- Logowanie przez Nostr działa teraz także z adresu w sieci lokalnej (<nazwa>.local) po skonfigurowaniu publicznego endpointu.
- Portfele zdalne można oznaczyć przechowywaniem „backend": ich ciąg połączenia nigdy nie opuszcza serwera.

**Nowości**

- Publikowanie adresu silent payments i oferty BOLT12 dla każdego adresu lightning przez DNS BIP-353 (₿użytkownik@domena), z DNS Cloudflare lub Vercel
- Przeprojektowana strona Integracji z wyszukiwaniem, statusami i oknem konfiguracji
- Strona adresu z kartami (Konfiguracja, Ostatnie faktury, Strefa zagrożenia) i odznaka BIP-353 na liście adresów
- Połączone aplikacje MCP pokazują ikonę LaWallet

**Poprawki**

- Faktury adresów lightning są sprawdzane względem bolt11 i preimage portfela, zanim zostaną uznane za opłacone
- Łączenie kont i tokeny urządzeń z kodu QR ściślej sprawdzają, co akceptują
- Listener NWC wstrzymuje się przy relayu ograniczającym ruch, zamiast blokować wszystkie portfele na nim
- Wyceny Wapu pokazują dokładną liczbę satów do zapłaty, a wolny Bull Bitcoin prosi o ponowienie zamiast zwracać błąd

Pełne informacje o wydaniach: ${CHANGELOG}`,
    fr_FR: `Met à jour LaWallet NWC de 2.10.1 vers 2.11.0.

Attention :
- La connexion Nostr fonctionne désormais aussi depuis l'adresse locale (<nom>.local) après la configuration d'un endpoint public.
- Les portefeuilles distants peuvent être marqués en garde « backend » : leur chaîne de connexion ne quitte jamais le serveur.

**Nouveautés**

- Publier une adresse silent payments et une offre BOLT12 par adresse lightning via DNS BIP-353 (₿utilisateur@domaine), avec le DNS Cloudflare ou Vercel
- Page Intégrations repensée, avec recherche, badges d'état et fenêtre de configuration
- Page d'adresse à onglets (Configuration, Factures récentes, Zone de danger) et badge BIP-353 dans la liste des adresses
- Les applications MCP connectées affichent l'icône LaWallet

**Corrections**

- Les factures des adresses lightning sont vérifiées contre le bolt11 et la préimage du portefeuille avant d'être comptées comme payées
- La liaison de comptes et les jetons d'appareil par QR sont plus stricts sur ce qu'ils acceptent
- Le listener NWC se met en pause face à un relay qui limite le débit au lieu de bloquer tous les portefeuilles qui l'utilisent
- Les devis Wapu affichent le nombre exact de sats à payer, et un Bull Bitcoin lent demande de réessayer au lieu d'échouer

Notes de version complètes : ${CHANGELOG}`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
