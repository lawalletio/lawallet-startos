import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const CHANGELOG = 'https://github.com/lawalletio/lawallet-nwc/releases'

export const current = VersionInfo.of({
  version: '2.13.0:0',
  releaseNotes: {
    en_US: `Updates LaWallet NWC from 2.12.0 to 2.13.0. It contains security fixes, so we recommend updating soon.

Heads up:
- Pair your card apps again after updating (Account → Device Tokens): tokens issued by earlier versions stop working, and new ones last 30 days at most.
- Nostr sign-in keeps working on your local network. To sign in from anywhere else, or to send sign-in links by email, save a domain and the public endpoint in Settings.
- Wallets that connect through a relay on a private network (localhost, LAN, Tailscale) are refused. This package has no setting to allow them yet.

**New**

- Withdraw links: send sats as a link or QR that can be claimed once
- New design for the wallet, the admin dashboard and the public pages
- Device tokens can be revoked

**Fixes**

- A payment is sent again only when the wallet confirms that the first attempt was not paid
- Backups restore everything they carry, and a restore that would lose data is refused
- The listener recovers missed payment events
- The admin lists of users, addresses and cards load faster

Full release notes: ${CHANGELOG}`,
    es_ES: `Actualiza LaWallet NWC de 2.12.0 a 2.13.0. Contiene correcciones de seguridad, por lo que recomendamos actualizar pronto.

Atención:
- Vuelve a vincular tus apps de tarjetas después de actualizar (Account → Device Tokens): los tokens emitidos por versiones anteriores dejan de funcionar y los nuevos duran 30 días como máximo.
- El inicio de sesión con Nostr sigue funcionando en tu red local. Para iniciar sesión desde otro lugar, o para enviar enlaces de acceso por correo, guarda un dominio y el endpoint público en Settings.
- Se rechazan los monederos que se conectan a través de un relay en una red privada (localhost, LAN, Tailscale). Este paquete todavía no tiene una opción para permitirlos.

**Novedades**

- Enlaces de retiro: envía sats como un enlace o QR que se puede cobrar una sola vez
- Nuevo diseño del monedero, el panel de administración y las páginas públicas
- Los tokens de dispositivo se pueden revocar

**Correcciones**

- Un pago solo se vuelve a enviar cuando el monedero confirma que el primer intento no se pagó
- Las copias de seguridad restauran todo lo que contienen, y se rechaza una restauración que perdería datos
- El listener recupera los eventos de pago perdidos
- Las listas de usuarios, direcciones y tarjetas de administración cargan más rápido

Notas de la versión completas: ${CHANGELOG}`,
    de_DE: `Aktualisiert LaWallet NWC von 2.12.0 auf 2.13.0. Enthält Sicherheitskorrekturen, daher empfehlen wir, bald zu aktualisieren.

Achtung:
- Karten-Apps nach dem Update neu koppeln (Account → Device Tokens): Tokens früherer Versionen funktionieren nicht mehr, neue gelten höchstens 30 Tage.
- Die Nostr-Anmeldung funktioniert im lokalen Netzwerk weiterhin. Für die Anmeldung von außerhalb oder für Anmeldelinks per E-Mail eine Domain und den öffentlichen Endpoint in den Settings speichern.
- Wallets, die über ein Relay in einem privaten Netzwerk (localhost, LAN, Tailscale) verbunden sind, werden abgelehnt. Dieses Paket hat noch keine Einstellung, um sie zuzulassen.

**Neu**

- Auszahlungslinks: Sats als Link oder QR-Code senden, der einmal eingelöst werden kann
- Neues Design für Wallet, Admin-Dashboard und öffentliche Seiten
- Geräte-Tokens können widerrufen werden

**Fehlerbehebungen**

- Eine Zahlung wird nur erneut gesendet, wenn die Wallet bestätigt, dass der erste Versuch nicht bezahlt wurde
- Backups stellen alles wieder her, was sie enthalten, und eine Wiederherstellung mit Datenverlust wird abgelehnt
- Der Listener holt verpasste Zahlungsereignisse nach
- Die Admin-Listen für Benutzer, Adressen und Karten laden schneller

Vollständige Versionshinweise: ${CHANGELOG}`,
    pl_PL: `Aktualizuje LaWallet NWC z 2.12.0 do 2.13.0. Zawiera poprawki bezpieczeństwa, dlatego zalecamy szybką aktualizację.

Uwaga:
- Po aktualizacji ponownie sparuj aplikacje do kart (Account → Device Tokens): tokeny z wcześniejszych wersji przestają działać, a nowe są ważne najwyżej 30 dni.
- Logowanie przez Nostr nadal działa w sieci lokalnej. Aby logować się spoza niej lub wysyłać linki logowania e-mailem, zapisz domenę i publiczny endpoint w Settings.
- Portfele łączące się przez relay w sieci prywatnej (localhost, LAN, Tailscale) są odrzucane. Ten pakiet nie ma jeszcze ustawienia, które na nie pozwala.

**Nowości**

- Linki wypłaty: wysyłaj saty jako link lub kod QR, który można odebrać tylko raz
- Nowy wygląd portfela, panelu administracyjnego i stron publicznych
- Tokeny urządzeń można unieważnić

**Poprawki**

- Płatność jest wysyłana ponownie tylko wtedy, gdy portfel potwierdzi, że pierwsza próba nie została opłacona
- Kopie zapasowe przywracają wszystko, co zawierają, a przywracanie powodujące utratę danych jest odrzucane
- Listener odzyskuje pominięte zdarzenia płatności
- Listy użytkowników, adresów i kart w panelu administracyjnym ładują się szybciej

Pełne informacje o wydaniach: ${CHANGELOG}`,
    fr_FR: `Met à jour LaWallet NWC de 2.12.0 vers 2.13.0. Cette version contient des correctifs de sécurité ; nous recommandons de mettre à jour rapidement.

Attention :
- Associez à nouveau vos applications de cartes après la mise à jour (Account → Device Tokens) : les jetons émis par les versions précédentes cessent de fonctionner et les nouveaux durent 30 jours au maximum.
- La connexion Nostr continue de fonctionner sur votre réseau local. Pour vous connecter depuis un autre endroit, ou pour envoyer des liens de connexion par e-mail, enregistrez un domaine et l'endpoint public dans Settings.
- Les portefeuilles connectés via un relay sur un réseau privé (localhost, LAN, Tailscale) sont refusés. Ce paquet n'a pas encore de réglage pour les autoriser.

**Nouveautés**

- Liens de retrait : envoyer des sats sous forme de lien ou de QR code utilisable une seule fois
- Nouveau design du portefeuille, du tableau de bord d'administration et des pages publiques
- Les jetons d'appareil peuvent être révoqués

**Corrections**

- Un paiement n'est renvoyé que si le portefeuille confirme que la première tentative n'a pas été payée
- Les sauvegardes restaurent tout ce qu'elles contiennent, et une restauration qui perdrait des données est refusée
- Le listener récupère les événements de paiement manqués
- Les listes d'utilisateurs, d'adresses et de cartes de l'administration se chargent plus vite

Notes de version complètes : ${CHANGELOG}`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
