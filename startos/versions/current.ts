import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const CHANGELOG = 'https://github.com/lawalletio/lawallet-nwc/releases'

export const current = VersionInfo.of({
  version: '2.13.1:0',
  releaseNotes: {
    en_US: `Fixes for LaWallet NWC 2.13.0.

- New installs: the "Set up as root admin" screen no longer ignores mouse clicks
- Deleting an account stops while one of its wallets still holds sats or does not answer, until the owner confirms it
- Amounts under one bitcoin can be typed in BTC
- Clearer errors from backups and the listener

If you update from 2.12.0 or earlier:
- Pair your card apps again (Account → Device Tokens): tokens issued by those versions stop working, and new ones last 30 days at most.
- Nostr sign-in keeps working on your local network. To sign in from anywhere else, or to send sign-in links by email, save a domain and the public endpoint in Settings.
- Wallets that connect through a relay on a private network (localhost, LAN, Tailscale) are refused. This package has no setting to allow them yet.

Full release notes: ${CHANGELOG}`,
    es_ES: `Correcciones para LaWallet NWC 2.13.0.

- Instalaciones nuevas: la pantalla "Set up as root admin" ya no ignora los clics del ratón
- Eliminar una cuenta se detiene mientras uno de sus monederos tenga sats o no responda, hasta que el dueño lo confirme
- Se pueden escribir importes menores a un bitcoin en BTC
- Errores más claros en las copias de seguridad y el listener

Si actualizas desde 2.12.0 o una versión anterior:
- Vuelve a vincular tus apps de tarjetas (Account → Device Tokens): los tokens emitidos por esas versiones dejan de funcionar y los nuevos duran 30 días como máximo.
- El inicio de sesión con Nostr sigue funcionando en tu red local. Para iniciar sesión desde otro lugar, o para enviar enlaces de acceso por correo, guarda un dominio y el endpoint público en Settings.
- Se rechazan los monederos que se conectan a través de un relay en una red privada (localhost, LAN, Tailscale). Este paquete todavía no tiene una opción para permitirlos.

Notas de la versión completas: ${CHANGELOG}`,
    de_DE: `Fehlerbehebungen für LaWallet NWC 2.13.0.

- Neuinstallationen: Der Bildschirm "Set up as root admin" ignoriert Mausklicks nicht mehr
- Das Löschen eines Kontos wird angehalten, solange eine seiner Wallets noch Sats hält oder nicht antwortet, bis der Inhaber es bestätigt
- Beträge unter einem Bitcoin können in BTC eingegeben werden
- Klarere Fehlermeldungen bei Backups und im Listener

Beim Update von 2.12.0 oder älter:
- Karten-Apps neu koppeln (Account → Device Tokens): Tokens dieser Versionen funktionieren nicht mehr, neue gelten höchstens 30 Tage.
- Die Nostr-Anmeldung funktioniert im lokalen Netzwerk weiterhin. Für die Anmeldung von außerhalb oder für Anmeldelinks per E-Mail eine Domain und den öffentlichen Endpoint in den Settings speichern.
- Wallets, die über ein Relay in einem privaten Netzwerk (localhost, LAN, Tailscale) verbunden sind, werden abgelehnt. Dieses Paket hat noch keine Einstellung, um sie zuzulassen.

Vollständige Versionshinweise: ${CHANGELOG}`,
    pl_PL: `Poprawki do LaWallet NWC 2.13.0.

- Nowe instalacje: ekran "Set up as root admin" nie ignoruje już kliknięć myszy
- Usuwanie konta zatrzymuje się, gdy któryś z jego portfeli nadal zawiera saty lub nie odpowiada, dopóki właściciel tego nie potwierdzi
- Kwoty poniżej jednego bitcoina można wpisywać w BTC
- Czytelniejsze błędy kopii zapasowych i listenera

Przy aktualizacji z 2.12.0 lub starszej wersji:
- Ponownie sparuj aplikacje do kart (Account → Device Tokens): tokeny z tych wersji przestają działać, a nowe są ważne najwyżej 30 dni.
- Logowanie przez Nostr nadal działa w sieci lokalnej. Aby logować się spoza niej lub wysyłać linki logowania e-mailem, zapisz domenę i publiczny endpoint w Settings.
- Portfele łączące się przez relay w sieci prywatnej (localhost, LAN, Tailscale) są odrzucane. Ten pakiet nie ma jeszcze ustawienia, które na nie pozwala.

Pełne informacje o wydaniach: ${CHANGELOG}`,
    fr_FR: `Corrections pour LaWallet NWC 2.13.0.

- Nouvelles installations : l'écran « Set up as root admin » n'ignore plus les clics de souris
- La suppression d'un compte s'arrête tant qu'un de ses portefeuilles contient des sats ou ne répond pas, jusqu'à ce que le propriétaire confirme
- Les montants inférieurs à un bitcoin peuvent être saisis en BTC
- Des erreurs plus claires pour les sauvegardes et le listener

Si vous mettez à jour depuis la version 2.12.0 ou une version antérieure :
- Associez à nouveau vos applications de cartes (Account → Device Tokens) : les jetons émis par ces versions cessent de fonctionner et les nouveaux durent 30 jours au maximum.
- La connexion Nostr continue de fonctionner sur votre réseau local. Pour vous connecter depuis un autre endroit, ou pour envoyer des liens de connexion par e-mail, enregistrez un domaine et l'endpoint public dans Settings.
- Les portefeuilles connectés via un relay sur un réseau privé (localhost, LAN, Tailscale) sont refusés. Ce paquet n'a pas encore de réglage pour les autoriser.

Notes de version complètes : ${CHANGELOG}`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
