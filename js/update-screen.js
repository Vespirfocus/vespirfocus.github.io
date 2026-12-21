/* Güncelleme ekranı: sürüm değiştiğinde bir kez gösterilir.
   İlk ziyarette (kayıtlı sürüm yokken) açılmaz. */
(function() {
  const overlay = document.getElementById('updateOverlay');
  const list = document.getElementById('newsList');
  const verEl = document.getElementById('updateVer');
  const btn = document.getElementById('updateContinueBtn');
  if (!overlay || !list || !btn) return;
  const KEY = 'vespir.seenVersion';
  const NEWS = {
    v77: {
      tr: [
        'Bildirimler artık varsayılan olarak açık. Uygulama ilk açılışta ve ilk “Başla” dokunuşunda izin sorar.',
        'Veri silinmesi hatası kökten düzeltildi: her Google hesabının verisi cihazda ayrı bir kopyada tutuluyor. Hesap değişince eski hesabın verisi cihazda kalır, o hesaba dönünce hemen geri gelir.',
        'Bulut kaydı okunmadan buluta hiçbir şey yazılmıyor; böylece kayıtlı hesabın verisi boş veriyle ezilmiyor.',
        'Yeni bir Google hesabıyla girince Vespır tam ilk kez açılmış gibi başlar: tanıtım ekranı ve varsayılan ayarlar.',
        'Sürüm damgaları v77 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Notifications are now on by default. The app asks for permission on the first launch and on the first “Start” tap.',
        'The data-loss bug is fixed at the root: each Google account keeps its own copy on the device. Switching accounts keeps the old account’s data on the device, and coming back restores it at once.',
        'Nothing is written to the cloud until the saved record has been read, so an account’s saved data can no longer be overwritten with empty data.',
        'Signing in with a new Google account starts Vespır exactly like a first launch: intro screen and default settings.',
        'Version stamps are v77 and the offline cache name is refreshed.'
      ]
    },
    v76: {
      tr: [
        'Büyük hata düzeltildi: başka bir hesaba geçip sonra verileri kayıtlı hesaba dönünce her şeyin silinmesi sorunu bitti. Bulut kaydı okunmadan üzerine hiçbir şey yazılmıyor.',
        'Başka bir Google hesabına geçince Vespır tam ilk kez açılmış gibi başlıyor: tanıtım, varsayılan ayarlar ve sıfır istatistik. O hesaba tekrar girince kayıtlı her şey geri geliyor.',
        'Girişliyken uygulama her açılışta hesabını doğruluyor; ayarların ve istatistiklerin hesaptan hemen geri geliyor.',
        'Girişli hesapta tanıtım ekranı boşuna tekrar açılmıyor; hesap kaydı okunana kadar bekleniyor.',
        'Sürüm damgaları v76 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Major bug fixed: switching to another account and then returning to the account with saved data no longer deletes everything. Nothing is written to the cloud until the saved record has been read.',
        'Switching to another Google account now starts Vespır exactly like a first launch: intro, default settings and zero stats. Signing back into the account brings everything back.',
        'While signed in, the app verifies your account on every launch, so your settings and stats are restored from your account right away.',
        'On a signed-in account the intro screen no longer opens for nothing; the app waits until the account record is read.',
        'Version stamps are v76 and the offline cache name is refreshed.'
      ]
    },
    v75: {
      tr: [
        'Her şey artık Google hesabına kaydediliyor: ayarlar, istatistikler, günlük odak geçmişi, kedi görünümü ve günün kedi cümlesi, hava hatırlatması ve hatırlatma dilimleri hesabına bağlı özel belgede tutuluyor.',
        'Başka bir Google hesabına geçince Vespır en baştan başlıyor: önceki hesabın verileri o hesapta kalır, yeni hesap temiz açılır. Aynı hesapla geri dönersen verilerin yerinde durur.',
        'Uygulamayı kapatırken ya da sekmeyi arkaya alırken son değişiklikler beklemeden hesabına gönderiliyor.',
        'Hesap bölümündeki eşitleme yazısı artık tüm ayarların ve istatistiklerin kaydedildiğini, başka bir hesabın en baştan başladığını söylüyor.',
        'Sürüm damgaları v75 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Everything is now saved to your Google account: settings, stats, daily focus history, the cat’s look, the day’s cat line, the weather reminder day and the reminder slots all live in the private document linked to your account.',
        'Switching to another Google account starts Vespır fresh: the old account keeps its data and the new account opens clean. Coming back with the same account keeps your data.',
        'When you close the app or move the tab to the background, the latest changes are sent to your account without waiting.',
        'The sync line in the account section now says that all settings and stats are saved and that a different account starts fresh.',
        'Version stamps are v75 and the offline cache name is refreshed.'
      ]
    },
    v74: {
      tr: [
        'Her yeni sürüm yayınlandığında bildirim hemen geliyor: uygulama açıkken 30 saniye içinde, kapalıyken tarayıcı arka plan eşitlemesini çalıştırdığında “Vespır güncellendi” bildirimi gönderilir.',
        'Günde 5 hatırlatma artık yalnızca hava durumu için: 09.30, 12.30, 15.30, 18.30, 21.00. Vespır’dan mesajların günlük sınırı yok; uzaktayken her 3 saatte bir yazar.',
        'Arka planda Vespır mesajlarının hiç gelmemesi hatası düzeltildi; mesajlar artık hava hatırlatmasından bağımsız geliyor.',
        'Hesap bölümünde kendi Google profil fotoğrafın görünüyor; fotoğraf yoksa Vespır’ın kedi simgesi kalıyor.',
        'Sürüm damgaları v74 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Whenever a new version is published, a notification arrives immediately: within 30 seconds while the app is open, and when the browser runs background sync while it is closed, a “Vespır updated” notification is sent.',
        'The five daily reminders are now for weather only: 09:30, 12:30, 15:30, 18:30, 21:00. Vespır’s messages have no daily limit; she writes every 3 hours while you are away.',
        'Fixed a bug where Vespır’s background messages never arrived; messages now come independently of weather reminders.',
        'The account section shows your own Google profile photo; if there is no photo, Vespır’s cat icon stays.',
        'Version stamps are v74 and the offline cache name is refreshed.'
      ]
    },
    v73: {
      tr: [
        'Yeni yıl ekranı düzeltildi: artık yalnızca 31 Aralık’ı 1 Ocak’a bağlayan gece yarısı, yılda bir kez açılıyor.',
        'Hesap bölümünde kendi Google profil fotoğrafın görünüyor; fotoğraf yoksa Vespır’ın kedi simgesi kalıyor.',
        'Küçük hata düzeltmeleri yapıldı; sürüm damgaları v73 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'The New Year screen is fixed: it now opens only once a year, at midnight between 31 December and 1 January.',
        'The account section shows your own Google profile photo; if there is no photo, Vespır’s cat icon stays.',
        'Small bug fixes; version stamps are v73 and the offline cache name is refreshed.'
      ]
    },
    v72: {
      tr: [
        'Bildirim simgesi düzeltildi: bildirimler artık nokta yerine Vespır’ın kedi başı simgesiyle geliyor.',
        '“Vespır’ı uygulama olarak ekleyelim mi?” ekranındaki kedi artık yarım değil, tam görünüyor.',
        'Kedi baloncukları her gün değişiyor: her gün yeni cümleler ve günün sözü geliyor.',
        'Yeni yıl sürprizi: 31 Aralık’ı 1 Ocak’a bağlayan gece yarısı ekrana Vespır’la “Hoş geldin 2027!” ekranı geliyor. “Odağa devam et” deyince odak kaldığı yerden sürüyor.',
        'Küçük hata düzeltmeleri yapıldı; sürüm damgaları v72 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'The notification icon is fixed: notifications now arrive with Vespır’s cat-head icon instead of a dot.',
        'The cat on the “Add Vespır as an app?” screen is no longer half cut off; it shows in full.',
        'Cat bubbles change every day: new lines and a line of the day arrive each day.',
        'New Year surprise: at midnight between 31 December and 1 January, a “Welcome 2027!” screen with Vespır appears. Tap “Continue focusing” and focus carries on where it left off.',
        'Small bug fixes; version stamps are v72 and the offline cache name is refreshed.'
      ]
    },
    v71: {
      tr: [
        'Vespır\'ın arkasındaki 2B oda tamamen kaldırıldı; odak ekranı artık daha sade.',
        'Ayarlar → Hakkımızda bölümüne “Güncelleme notları” eklendi: son sürümlerde nelerin değiştiğini uygulama içinden okuyabilirsin.',
        'Sallama artık yalnızca güçlü bir sarsıntıdan sonra çalışıyor: hafif dokunuş, yürüyüş ya da elde taşıma geri bildirim ekranını açmıyor.',
        'Her yeni sürümde bildirim geliyor: bildirim izni açıksa güncelleme yüklendiğinde “Vespır güncellendi” bildirimi gönderilir.',
        'Sürüm damgaları v71 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'The 2D room behind Vespır was removed completely; the focus screen is cleaner now.',
        'Settings → About now has “Update notes”: read what changed in recent versions right inside the app.',
        'Shaking now works only after a strong shake: a light bump, walking or carrying the phone no longer opens the feedback screen.',
        'Every new release sends a notification: when notifications are allowed, a “Vespır updated” notification arrives after the update is installed.',
        'Version stamps are v71 and the offline cache name is refreshed.'
      ]
    },
    v70: {
      tr: [
        'Sallama artık en ufak sarsıntıda açılmıyor: iki güçlü sarsıntı ya da kısa sürede biriken belirgin hareket gerekiyor. “Telefonunu salla” ipucu da yalnızca dokunmatik telefon ve tabletlerde çıkıyor.',
        'Odaklanırken sayaç kartının üstünde her temaya özel bir süs şeridi beliriyor (Noel ışıkları, Sakura çiçekleri, yıldızlar, yapraklar…).',
        'Ayarlar → Zaman bölümüne istatistikler eklendi: bu hafta, bu ay ve son 3 ayın odak süreleri, seans sayıları ve günlük ortalaması. Girişliyken ayarlar ve istatistikler Google hesabına kaydedilir, aynı hesapla girince geri gelir.',
        'Bildirimler artık günde tam 5 kez geliyor: 09.30, 12.30, 15.30, 18.30, 21.00. Uygulama kapalıyken de arka plan eşitlemesiyle gelmeye çalışır.',
        'Hava bilgisi Open-Meteo yerine MET Norway (api.met.no) kaynağından alınıyor. “Ses düzeyi” ayarı kaldırıldı; “Mesajı kopyala” düğmesi yenilendi; site adı yerine her yerde Vespır yazıyor.',
        'Yatay ekran, katlanabilir cihazlar, küçük telefonlar ve çentikli ekranlar için uyumluluk düzeltmeleri; PWA açıldığında güncelleme denetimi güçlendirildi. Yazım yanlışları düzeltildi (ör. “Çan” sesi) ve Vespır Google aramasında daha kolay bulunsun diye sayfa verileri eklendi.'
      ],
      en: [
        'Shaking no longer opens the screen on the tiniest bump: it takes two strong jolts or clear motion collected over a short window. The “Shake your phone” tip now appears only on touch phones and tablets.',
        'While focusing, a theme-specific ornament strip appears above the timer card (Christmas lights, Sakura blossoms, stars, leaves…).',
        'Settings → Time now has statistics: focus time, sessions and daily average for this week, this month and the last 3 months. When signed in, settings and stats are saved to your Google account and restored on any device with the same account.',
        'Notifications now arrive exactly five times a day: 09:30, 12:30, 15:30, 18:30, 21:00. Background sync also tries while the app is closed.',
        'Weather now comes from MET Norway (api.met.no) instead of Open-Meteo. The “Volume level” setting was removed, the “Copy message” button was redesigned, and the app is called Vespır everywhere instead of the longer site name.',
        'Fixes for landscape screens, foldables, small phones and notched displays; PWA update checks are stronger when opened as an app. Typos fixed (e.g. the “Chime” sound) and page data added so Vespır is easier to find on Google.'
      ]
    },
    v69: {
      tr: [
        'Cihazını sallayınca açılan geri bildirim ekranında artık “Cihazını salladın” başlığı var; ekranı düğmeyle açtığında “Geri bildirim gönderiyorsun” yazıyor.',
        'Sallamayı hiç denememişsen uygulama bir kez “Telefonunu salla” ipucu gösteriyor: cihazını salla ve neler olduğunu gör. Sallayınca geri bildirim ekranı açılır; ipucu kapatılınca ya da sallama bir kez çalışınca bir daha çıkmaz.',
        'Sürüm damgaları v69 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'The feedback screen opened by shaking now carries a “You shook your device” heading; when you open it with the button it says “Sending feedback”.',
        'If you have never tried shaking, the app shows a one-time “Shake your phone” tip: shake your device and see what happens. Shaking opens the feedback screen, and the tip never returns once it is closed or shaking has worked once.',
        'Version stamps are v69 and the offline cache name is refreshed.'
      ]
    },
    v68: {
      tr: [
        'Sallama artık daha çok telefonda algılanıyor: hızlı sensörlü cihazlarda kısa sürede biriken hareket ve yön değişimi de sayılıyor, tek büyük sarsıntı da yetiyor. İvme hiç gelmezse yön sensörü devreye giriyor.',
        'Hareket izni verilene kadar her dokunuşta yeniden soruluyor; bir kez reddedildi diye sallama tamamen kapanmıyor.',
        'Yeni “Mesajı kopyala” düğmesi: e-posta uygulaması açılmazsa kategori ve yazdıkların panoya kopyalanıyor, vespirfocuslabs@gmail.com adresine yapıştırıp gönderebilirsin.',
        'Sürüm damgaları v68 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Shake detection now works on more phones: on fast sensors the motion collected over a short window and direction changes also count. If no accelerometer data arrives at all, the orientation sensor takes over.',
        'Motion permission is asked again on each tap until it is granted, so a single refusal no longer disables shaking for good.',
        'New “Copy message” button: if your mail app doesn’t open, your categories and note are copied to the clipboard so you can paste them into an email to vespirfocuslabs@gmail.com.',
        'Version stamps are v68 and the offline cache name is refreshed.'
      ]
    },
    v67: {
      tr: [
        'Cihazı sallayınca geri bildirim ekranı geliyor: bir kategori seç, istersen kendi cümleni yaz. “Gönder” e-posta uygulamasını açar; seçtiğin kategoriler ve yazdıkların doğrudan vespirfocuslabs@gmail.com adresine eklenir.',
        'Kategori seçmeden gönderim yapılmıyor; kendi cümlen ancak bir kategori seçilince yazılabiliyor. Ekranı Ayarlar → Hakkımızda bölümündeki “Geri bildirim” düğmesinden de açabilirsin.',
        'Sürüm damgaları v67 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'Shaking the device now brings up a feedback screen: pick a category, add your own note if you like. “Send” opens your mail app, and the selected categories and your note go straight to vespirfocuslabs@gmail.com.',
        'Sending is blocked until you pick a category, and your own note can only be written once a category is chosen. You can also open the screen from the “Feedback” button in Settings → About.',
        'Version stamps are v67 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v66: {
      tr: [
        'Hava bildirimi artık her gün geliyor: bildirimler açık ve konum izni verilmişse, hava sakin olsa bile günün sıcaklığını ve durumunu söyleyen tek bir özet geliyor; fırtına, kar, sis veya yağmur varsa ayrıntılı uyarı gönderiliyor.',
        'Hava uyarısı artık “Vespır mesaj göndersin” anahtarına bağlı değil; Bildirimler anahtarı açık ve izin verilmişse mesajlar kapalıyken de hava uyarısı ulaşıyor.',
        'Açılış kusursuzlaştı: kayıtlı tema tek seferde boyanıyor ve önceki sürümde açık temada görünen koyu kıvılcım kalktı.',
        'Telefon ve tabletlerde yatay açılışta masaüstü düzeni ilk karede geliyor; önce telefon arayüzü görünüp sonra yer değiştirmiyor.',
        'Favicon ve Apple simgesi kaynakta eksikti; eklendi, böylece 404 ve boş simge sorunu giderildi. Sürüm damgaları v66 ve çevrimdışı önbellek adı yenilendi.'
      ],
      en: [
        'Weather notifications now arrive every day: with notifications on and location allowed, a single summary with the day’s temperature and conditions comes even when the weather is calm; storms, snow, fog or rain still get a detailed alert.',
        'Weather alerts no longer depend on the “Let Vespır send messages” switch; the Notifications switch and permission are enough, even with messages off.',
        'Startup is seamless: the saved theme is painted in one pass, and the dark flicker that appeared on light themes is gone.',
        'On phones and tablets the desktop layout is applied on the first frame when opened in landscape, so the phone interface no longer shows and then jumps.',
        'The favicon and Apple icon were missing from the source; they are added, fixing the 404 and blank icon. Version stamps are v66 and the offline cache name is refreshed.'
      ]
    },
    v65: {
      tr: [
        'Titreşimler yeniden yazıldı: odak bitişinde üçlü vuruşlar ve uzun bir kapanış, mola bitişinde iki yumuşak vuruş çalan ritmik bir desen var; artık tekdüze bir uğultu değil.',
        'Hava bildirimi artık gerçekten geliyor: service worker arka planda havayı kontrol edip günde bir kez şemsiye, mont ya da güneş gözlüğü uyarısı gönderiyor; uygulama açıkken de aynı uyarı bir kez gösteriliyor.',
        'Açılış düzeltildi ve hızlandı: kayıtlı tema ve sistemin açık/koyu tercihi ilk karede uygulanıyor, durum çubuğu rengi temayla eşleşiyor; giriş SDK’sı ve özel sesler artık açılışı beklemiyor.',
        'PC dışındaki tüm cihazlarda ekranı yataya çevirdiğinde uygulama masaüstü (PC) arayüzüne dönüyor: sayaç ortada, Vespır solda. Bilgisayarda görünüm aynı kalıyor.',
        'Sürüm damgaları v65 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'Vibrations were rewritten: focus ends with three taps and a long closing buzz, breaks end with two soft taps, all in a rhythm rather than one dull hum.',
        'Weather notifications now really arrive: the service worker checks the weather in the background and sends one umbrella, coat or sunglasses alert a day; the same alert also appears once while the app is open.',
        'Startup is fixed and faster: your saved theme and the system light/dark preference are applied on the first frame, the status-bar colour matches the theme, and the sign-in SDK and custom sounds no longer block the launch.',
        'On every non-PC device, rotating to landscape now switches to the desktop (PC) interface: timer centred, Vespır on the left. On a computer nothing changes.',
        'Version stamps are v65 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v64: {
      tr: [
        'Odak kartının altındaki platform kısayolları (Instagram, X, WhatsApp, Telegram, Facebook) kaldırıldı; kartın altında yalnızca Paylaş, İndir ve Kapat düğmeleri kaldı.',
        'Paylaş düğmesi telefonda doğrudan sistem paylaşım sayfasını açıyor; kartı istediğin uygulamaya oradan gönderebilirsin.',
        'Kart alanı kısaldığı için önizleme görseli ve düğmeler küçük ekranlarda daha rahat sığıyor.',
        'Sürüm damgaları v64 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'The platform shortcuts under the focus card (Instagram, X, WhatsApp, Telegram, Facebook) are gone; only Share, Download and Close remain below the card.',
        'On phones the Share button opens the system share sheet directly, so you can send the card to any app from there.',
        'With the shorter card, the preview image and buttons fit more comfortably on small screens.',
        'Version stamps are v64 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v63: {
      tr: [
        'Yeni sürüm yayına girdiği anda açık sayfaya kendiliğinden geliyor: güncelleme için artık F5 atmak veya sayfayı yenilemek gerekmiyor.',
        'Vespır açıkken sürüm dakikada bir yoklanıyor; yayında daha yeni sürüm varsa sayfa kısa bir bilgi yazısıyla kendini yeniliyor.',
        'Sekmeye geri dönüldüğünde ve internet bağlantısı geri geldiğinde güncelleme hemen denetleniyor.',
        'Odak sayacı çalışırken yenileme yapılmıyor; aktif bir odak bölünmüyor, sayaç durunca yeni sürüm kendiliğinden yükleniyor.',
        'Sürüm damgaları v63 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'A new release reaches the open page the moment it is published: no need to press F5 or reload anymore.',
        'While Vespır is open the version is checked once a minute; if a newer release exists the page refreshes itself with a short notice.',
        'Returning to the tab or coming back online triggers an immediate check as well.',
        'No refresh happens while the focus timer is running, so an active session is never interrupted; the new version loads once the timer stops.',
        'Version stamps are v63 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v62: {
      tr: [
        'Vespır açıkken ekran artık kapanmıyor ve kararmıyor: uygulama görünür olduğu sürece ekran uyanık tutuluyor.',
        'Sekme arka plana düşüp geri geldiğinde ekran uyanık tutma kendiliğinden yeniden devreye giriyor.',
        'Telefon veya bilgisayar uygulamayı arka plana alınca pil tasarrufu için bu koruma bırakılıyor; Vespır’a dönünce tekrar açılıyor.',
        'Sürüm damgaları v62 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'The screen no longer turns off or dims while Vespır is open: it stays awake for as long as the app is visible.',
        'When the tab goes to the background and comes back, the screen wake lock is re-acquired automatically.',
        'Putting the app in the background releases the lock to save battery; it comes back when you return to Vespır.',
        'Version stamps are v62 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v61: {
      tr: [
        'Odak kartı paylaşımındaki hata giderildi: telefonda “Paylaş”a basınca sistem paylaşım sayfası kartın görselini artık gerçekten ekliyor. Önce yalnızca “kart indirildi” diyordu.',
        'Açık temalarda etkin sekme, çip, ırk ve kıyafet kartı ile ses seçeneği yazıları koyulaştırıldı; açık zemin üstünde okunur kontrasta çıktı.',
        'Odak başlarken kendiliğinden çıkan “ortam sesi ayarı sorulsun mu?” onay penceresi kaldırıldı; onu açan hiçbir düğme yoktu, boşuna soruyordu.',
        'Güncelleme sırasında çevrimdışı önbellek temizlenirken mesaj tercihleri korunuyor; yeni sürüme geçince gereksiz bir mesaj gelmiyor.',
        'Sürüm damgaları v61 ve çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'Fixed sharing the focus card: on phones the system share sheet now really attaches the card image; before it only said “card downloaded”.',
        'In light themes the active tab, chip, breed/outfit card and sound option labels are darker and readable on their light backgrounds.',
        'Removed the stray “ask about ambient sound?” confirm dialog that appeared when a focus started; no control ever turned it on.',
        'Updating no longer wipes the message preferences cache, so a new version doesn’t trigger a spurious message.',
        'Version stamps are v61 and the offline cache name is refreshed, so the browser no longer keeps stale files.'
      ]
    },
    v60: {
      tr: [
        'Siyah temada düğme yazıları okunmuyordu: “Paylaş” dâhil vurgu zeminli bütün düğmeler artık zemine göre koyu yazı kullanıyor.',
        'Ayarlar baştan düzenlendi: her sekme birkaç katlanır başlığa bölündü, açılışta yalnızca en çok kullanılanlar görünüyor. Hiçbir özellik kaldırılmadı.',
        'Kıyafet dolabı sadeleşti: günlük parçalar ve bayram kıyafetleri kaldı; Noel ile Cadılar Bayramı parçalarının hiçbiri silinmedi.',
        'Cadılar Bayramı teması, kıyafetleri ve aksesuarları 31 Ekim 2027’ye kadar kilitlendi; o gün kendiliğinden açılacak.',
        'İletişim sayfasına Vespır’ın YouTube kanalı eklendi.'
      ],
      en: [
        'Button labels were unreadable in the black theme: the accent-filled buttons, “Share” included, now use dark ink that fits their background.',
        'Settings were rebuilt: each tab is split into a few collapsible groups, so only the most used options show at first. No feature was removed.',
        'The outfit wardrobe is slimmer: everyday pieces and festive outfits stay, and none of the Christmas or Halloween pieces were deleted.',
        'The Halloween theme, outfits and accessories are locked until 31 October 2027 and will open by themselves on that day.',
        'Vespır’s YouTube channel was added to the contact page.'
      ]
    },
    v59: {
      tr: [
        'Arayüz artık siyah: “Gece Mavisi” teması nötr siyah-beyaz palete çevrildi, ekranda mavi kalan hiçbir yüzey yok.',
        'Liquid Glass yalnızca iPhone’daki alt barda; iPad, Mac ve bilgisayarda cam efektlerinin tamamı kapalı.',
        '“Vespır’ı uygulama olarak ekleyelim mi?” ekranı siyah kart olarak yeniden düzenlendi; mavi kapak ve taşan düğmeler gitti.',
        'Google hesabın artık cihazda hatırlanıyor: uygulamayı kapatıp açtığında hesap paneli son hesabını gösteriyor.'
      ],
      en: [
        'The interface is black now: the “Midnight” theme became a neutral black-and-white palette, so no blue surface is left.',
        'Liquid Glass is only the bottom bar on iPhone; every glass effect is off on iPad, Mac and desktop.',
        'The “Add Vespır as an app?” screen was rebuilt as a black card: no blue cover and no overflowing buttons.',
        'Your Google account is remembered on this device: after closing and reopening the app the account panel still shows your last account.'
      ]
    },
    v58: {
      tr: [
        'Cam efekti Apple dışındaki cihazlarda hiçbir yüzeyde açılmıyor; alt bar yalnızca Apple cihazlarda görünüyor.',
        'Sürüm damgaları v58, çevrimdışı önbellek adı yenilendi; tarayıcı eski dosyaları takılı bırakmıyor.'
      ],
      en: [
        'Glass no longer opens on any surface outside Apple devices, and the bottom bar appears only on Apple.',
        'Version stamps are v58 and the offline cache name is refreshed, so browsers no longer keep stale files.'
      ]
    },
    v57: {
      tr: [
        'Liquid Glass tamamen kalktı: blur ve cam katmanları yalnızca Apple cihazlardaki alt barda kaldı, diğer bütün paneller düz zeminde.',
        'Odak sıfırlamak artık iki kez onay istiyor; titreşimler daha ritmik, bildirim metinleri her seferinde farklı geliyor.',
        'Odak notu tek ekrana kare olarak oturuyor, araçlar taşmıyor; not düğmesinin simgesi belge oldu.',
        'Odak kartı bazen açılmıyordu, düzeltildi. Yatay modda mola, sayaç ve alt bar artık üst üste binmiyor.',
        'Ayarlar sadeleşti, “Bugün” kartı biraz büyüdü, uygulama daveti ekranındaki mavi kapak gitti.'
      ],
      en: [
        'Liquid Glass is gone: blur and glass layers remain only on the Apple bottom bar; every other surface is flat.',
        'Resetting a focus now asks twice; the haptics are more rhythmic and each notification reads differently.',
        'The focus note fits on one screen as a square with tools that no longer overflow, and its button now uses a document icon.',
        'The focus card sometimes failed to open; fixed. In landscape the break, the timer and the bottom bar no longer overlap.',
        'Settings are simpler, the Today card is a little bigger, and the blue cover on the install invite is gone.'
      ]
    },
    v54: {
      tr: [
        'Sürüm damgası v54: tüm dosya bağlantıları (?v=54) ve çevrimdışı önbellek adı yenilendi, böylece tarayıcıda eski JS/CSS takılı kalmıyor.',
        'Kodda davranış değişikliği yok: odak kartının tek ekrana sığması, yuvarlak fotoğraf/ikonlar ve kasma hafifletmeleri v53’teki hâliyle aynen duruyor.'
      ],
      en: [
        'Version stamp v54: every asset link (?v=54) and the offline cache name are refreshed, so stale JS/CSS can no longer stick in the browser.',
        'No behaviour change in the code: the single-screen focus card, the round photos/icons and the stutter relief from v53 stay exactly as they are.'
      ]
    },
    v53: {
      tr: [
        'Odak kartı tek ekrana sığdı: önizleme görseli ekran yüksekliğine göre küçülüyor, Paylaş/İndir/Kapat düğmeleri ve Instagram, X, WhatsApp, Telegram, Facebook çipleri altta hep görünür. Kaydırmak gerekmiyor.',
        'Kasma için somut hafifletme: büyük cam panellerin bulanıklığı 10px’ten 7px’e indi (paneller zaten neredeyse opak, görüntü aynı kalıyor) ve cihaz kare atlamaya başladığında otomatik hafif mod artık ~5 saniyede devreye giriyor, ~12 saniye bekletmiyor.',
        'Hafif modda kedinin üzerindeki onlarca gölge filtresi kapanıyor; nefes alma, kuyruk, kulak ve göz animasyonları aynen oynamaya devam ediyor.'
      ],
      en: [
        'The focus card fits on one screen: the preview shrinks with the viewport height, so Share/Download/Close and the Instagram, X, WhatsApp, Telegram and Facebook chips are always visible at the bottom. No scrolling needed.',
        'Concrete work on stutter: the large glass panels now blur at 7px instead of 10px (they are nearly opaque anyway, so the look is unchanged), and the automatic light mode now kicks in in about 5 seconds instead of 12 when frames start dropping.',
        'In light mode the dozens of shadow filters over the cat are switched off, while the breathing, tail, ear and eye animations keep running exactly as before.'
      ]
    },
    v52: {
      tr: [
        'Odak kartı önizlemesi yeniden dikdörtgen: daire kuralı kartı kapsamıyor. Yuvarlaklık yalnızca Hakkında fotoğrafı, hesap simgesi ve iletişim ikonlarında geçerli.',
        'Çevrimdışı düzeltmesi: açılış sayfası ve Hakkında kartındaki kedi fotoğrafı da önbelleğe alınıyor; internet yokken uygulama eksiksiz açılıyor, kırık görsel çıkmıyor.',
        'Güncelleme hatası düzeltildi: sürüm ve önbellek karşılaştırması bozuktu hiç eşleşmiyordu; artık yeni sürüm geldiğinde eski önbellekte takılı kalmıyorsun ve sayfa kendini bir kez yeniliyor.'
      ],
      en: [
        'The focus card preview is a rectangle again: the circle rule no longer covers the card. Rounding applies only to the About photo, the account icon and the contact icons.',
        'Offline fix: the app shell and the cat photo in the About card are cached too, so the app opens completely with no broken images without a connection.',
        'Update bug fixed: the version and cache comparison was broken and never matched; a new release no longer leaves you stuck on the old cache, and the page refreshes itself once.'
      ]
    },
    v51: {
      tr: [
        'Bütün görseller tam daire oldu: Hakkında kartındaki kedi fotoğrafı, hesap simgesi, iletişim ikonları ve odak kartı önizlemesi kenarından taşmadan daireye tam oturuyor.',
        'Görsellerin çevresindeki 1 piksellik çerçeve, iç halka ve gölge çizgileri kaldırıldı; fotoğraf dairenin kenarına kadar dolu görünüyor, köşelerde artık boşluk ya da kırpık kenar yok.',
        'Odak kartı önizlemesi de daire: kare kırpılıyor (üst/alttan biraz kırpılır), paylaşılan PNG kartı ise aynı kalıyor.'
      ],
      en: [
        'Every image is now a true circle: the cat photo in the About card, the account icon, the contact icons and the focus card preview all sit inside the circle without spilling out.',
        'The 1px frame, inner ring and shadow lines around images are gone, so each photo fills the circle all the way to the edge with no gaps or clipped corners.',
        'The focus card preview is circular too: it is cropped square (a little off the top and bottom), while the PNG you share stays exactly the same.'
      ]
    },
    v50: {
      tr: [
        'Sürüm damgası v50: tüm dosya bağlantıları (?v=50) ve çevrimdışı önbellek adı yenilendi, böylece tarayıcıda eski JS/CSS takılı kalmıyor.',
        'v49’daki paylaşım düzeltmeleri aynen korunuyor: platform butonları çalışıyor, uygulama cihazda yoksa uyarı veriliyor, WhatsApp’a link yerine odak kartı ve varsayılan davet mesajı gidiyor.'
      ],
      en: [
        'Version stamp v50: every asset link (?v=50) and the offline cache name are refreshed, so stale JS/CSS can no longer stick in the browser.',
        'The v49 sharing fixes stay exactly as they are: the platform buttons work, you are warned when the app is missing, and WhatsApp gets the focus card plus the default invite message instead of a bare link.'
      ]
    },
    v49: {
      tr: [
        'Platform butonları artık gerçekten çalışıyor: kart panoya kopyalanıyor (kopyalanamazsa bir kez indiriliyor), paylaşım penceresi tıklama anında açılıyor, mesaj hazır geliyor.',
        'WhatsApp’ta link yerine odak kartı gidiyor: telefonda sistem paylaşım sayfası kartı görsel olarak ekliyor; masaüstünde kart panoya kopyalanıp sohbete yapıştırılıyor.',
        'Uygulama cihazda yoksa uyarı veriliyor: örneğin Instagram yüklü değilse “Instagram bu cihazda yüklü görünmüyor” denip tarayıcı sürümü açılıyor.',
        'Varsayılan paylaşım mesajı: “Vespır, gerçekten harika bir odaklanma uygulaması. Odaklanırken çok eğlendim. Hadi, sen de indir”.'
      ],
      en: [
        'The platform buttons now really work: the card goes to the clipboard (downloaded once if copying fails), the share window opens on the tap itself and the message is pre-filled.',
        'WhatsApp gets the focus card instead of a bare link: on phones the system share sheet attaches the image, on desktop the card is copied and pasted into the chat.',
        'You are warned when the app is missing: if Instagram is not installed you see “Instagram doesn’t look installed on this device” and the browser version opens.',
        'The default share message: “Vespır is a genuinely great focus app. I had so much fun focusing. Come on, download it too”.'
      ]
    },
    v48: {
      tr: [
        'Baştan sona kontrol: sayaç başlat/duraklat/sıfırla, mola geçişi, odak notu (kalem, yazı, sayfa ekleme, sayfa başına yazı/çizim), odak kartı ve paylaşım, tema/dil/ayar panelleri, güncelleme ekranı ve uygulama daveti çalışıyor.',
        'Kullanılmayan eski istatistik kodları temizlendi; kare hızı gözcüsü artık ekranın kendi tazeleme hızına uyum sağlıyor, yavaş tazeleyen ekranlar boşuna “düşük güç moduna” düşmüyor.'
      ],
      en: [
        'Checked end to end: start/pause/reset, the break transition, the focus note (pen, typing, adding pages, per-page text and drawing), the focus card and sharing, theme/language/settings panels, the update screen and the install invite all work.',
        'Old unused stats code was removed, and the frame-health watcher now scales to the display’s own refresh rate so slower panels are no longer flagged as low power by mistake.'
      ]
    },
    v47: {
      tr: [
        'Odak kartı Duolingo seri kartı dilinde yenilendi: kalın konturlu krem sticker, dev dakika sayısı, kedi rozeti, konfeti ve bilgi etiketleri.',
        'Kart paylaşımı düzeltildi: platform penceresi tam tıklama anında açılıyor (tarayıcı engelleyemiyor) ve kart artık her basışta yeniden indirilmiyor; panoya kopyalanıyor, yalnızca kopyalanamazsa bir kez indiriliyor.',
        'Arayüz akıcılığı: cam bulanıklıkları sınırlandı, tam ekran panel açıkken sahne animasyonları duraklıyor, cihaz zorlanırsa ağır boyama katmanları otomatik kapanıyor. Animasyonların hiçbiri kaldırılmadı.'
      ],
      en: [
        'The focus card now speaks Duolingo streak-card: a thick-outlined cream sticker, huge minutes number, cat badge, confetti and info chips.',
        'Sharing is fixed: the platform window opens inside the tap (the browser cannot block it) and the card is no longer downloaded on every press; it goes to the clipboard and is downloaded once only if copying fails.',
        'Smoother UI: backdrop blur is capped, the scene pauses while a full-screen panel is open, and heavy paint layers switch off automatically when the device struggles. No animation was removed.'
      ]
    },
    v46: {
      tr: [
        'Odak kartı yenilendi: renkli konfetili, eğlenceli bir tasarım; büyük dakika sayısı, kedi, seans etiketi ve güne göre değişen esprili bir satır.',
        'Kart artık görsel olarak paylaşılıyor: telefonda sistem paylaşım sayfası kartın PNG’sini ekli gönderiyor, masaüstünde kart kopyalanıp indirilerek paylaşım penceresi açılıyor.',
        'Paylaşım listesi sadeleşti: Instagram, X, WhatsApp, Telegram ve Facebook kaldı; LinkedIn ve Reddit kaldırıldı.'
      ],
      en: [
        'A new focus card: colourful confetti, a big minutes number, your cat, a session chip and a playful line that changes with your day.',
        'The card is now shared as an image: on phones the system share sheet sends the PNG itself, on desktop the card is copied and downloaded while the share window opens.',
        'The platform list is shorter: Instagram, X, WhatsApp, Telegram and Facebook stay; LinkedIn and Reddit are gone.'
      ]
    },
    v44: {
      tr: [
        'Odak sırasında açılan not paneli: kalem, silgi, yazı, renk seçimi ve aşağı kaydırılan sayfalar. Notlar odak bitince silinir.',
        'Odak bitince otomatik odak kartı: temanın renkleri, kedinin yüzü, günün dakikası ve seans sayısıyla bir PNG. Paylaş, indir ya da kapat.'
      ],
      en: [
        'A note panel during focus: pen, eraser, typing, colour picker and pages you scroll through. Notes are deleted when the focus ends.',
        'An automatic focus card at the end of a session: a PNG with the theme colours, your cat’s face, today’s minutes and session count. Share it, download it or close it.'
      ]
    },
    v45: {
      tr: [
        'Odak notu artık gerçek bir defter: ekranda tek sayfa görünür, alt çubuktaki ‹ Önceki ve Sonraki › ile yumuşak sayfa çevirme yapılır; her sayfanın yazısı ve çizimi ayrı saklanır, odak bitince hepsi silinir.',
        'Not penceresi tüm üst başlık çubuğundan sürüklenir (kapatma düğmesi hariç); sürükleme tutamacı kaldırıldı.',
        'Sayaçtaki rakamlar tam ortalandı; odak kartı görseli çerçevesiz, kırpılmadan tam oturuyor.'
      ],
      en: [
        'The focus note is now a real notebook: one page at a time, with soft page turns from the ‹ Previous and Next › buttons; every page keeps its own writing and drawing, and all of it is deleted when the focus ends.',
        'The note window drags from the whole title bar (except the close button); the drag handle is gone.',
        'The timer digits are now properly centred, and the focus card image sits edge to edge without cropping.'
      ]
    },
    v43: {
      tr: [
        'Uygulama simgeleri yeşil Vespır simgesiyle yenilendi: ana ekranda, sekmede ve iPhone simgesinde kenarlarda boşluk ya da kırpılma yok.'
      ],
      en: [
        'The app icons now use the green Vespır mark: home screen, browser tab and iPhone icon all sit edge to edge with no margins or cropping.'
      ]
    },
    v42: {
      tr: [
        'Tarayıcı sekmesindeki Vespır simgesi eski görünümüne döndü.'
      ],
      en: [
        'The Vespır icon in the browser tab is back to its previous look.'
      ]
    },
    v41: {
      tr: [
        'Odak bahçesi kaldırıldı: sayaç altındaki şeritte artık yalnızca bugünkü odak süresi görünüyor.'
      ],
      en: [
        'The focus garden has been removed: the strip under the timer now shows only today’s focus time.'
      ]
    },
    v40: {
      tr: [
        'Hakkımızda, Gizlilik ve İletişim metinleri yeniden yazıldı: kapsam, tasarım ilkeleri, geliştirme süreci, sınırlar ve veri işleme daha resmi bir dille anlatılıyor.'
      ],
      en: [
        'The About, Privacy and Contact texts were rewritten: scope, design principles, the development process, limits and data processing are now described in a formal register.'
      ]
    },
    v39: {
      tr: [
        '“Vespır Nedir?” satırındaki görsel eski hâline döndü: Noel şapkalı Vespır geri geldi.',
        'Uygulama simgesi tamamlandı: odak halkası artık kesintisiz, kedi çerçeveyi dolduruyor, kenarlarda boşluk kalmadı.',
        'Ana ekran, sekme ve maskelenmiş simgeler aynı kadrajı kullanıyor; 192, 180 ve 512 piksel sürümler yeniden üretildi.'
      ],
      en: [
        'The image in the “What is Vespır?” row is back to how it was: the Vespır with the Santa hat has returned.',
        'The app icon is finished: the focus ring is continuous now, the cat fills the frame and no empty margins are left.',
        'Home screen, tab and masked icons share the same framing; the 192, 180 and 512 pixel versions were rebuilt.'
      ]
    },
    v38: {
      tr: [
        'Yeni ortam sesi karıştırıcısı: yağmur, kafe ve ateş seslerini sürgülerle karıştır; hazır “Fırtına” tek dokunuşta gelsin.',
        'Sesler cihazında üretilir; dosya indirilmez, internet gerekmez ve karışımın cihazında saklanır.',
        'Uygulama simgesi baştan çizildi: koyu cam zemin, odak halkası ve sade kedi yüzü. Ana ekranda artık net görünüyor.',
        'iPhone’da kedi kartın kenarına oturuyor, “Sürpriz görünüm” yeniden hap biçiminde, ayarlar altlığı içerikle karışmıyor.'
      ],
      en: [
        'New ambient mixer: blend rain, café and fire with sliders; presets like “Storm” arrive in one tap.',
        'The sounds are generated on your device — nothing is downloaded and your mix stays local.',
        'The app icon is redrawn: dark glass, a focus ring and a simple cat face. It finally reads clearly on the home screen.',
        'On iPhone the cat sits on the card edge, “Surprise look” is a pill again, and the settings footer no longer mixes with the content.'
      ]
    },
    v37: {
      tr: [
        'Liquid Glass sıfırdan kuruldu: düğmeler artık gerçek cam gibi ışık kırıyor; basınca büyüyor, bırakınca yayla yerine oturuyor.',
        'Ayarlar sadeleşti: sekmeler tek kaydırmalı cam şeritte, seçenekler tek kart altında; uzun açıklamalar kısaldı.',
        'Alt bardaki yinelenen tema düğmesi kaldırıldı; tema üstteki palet düğmesinde. iOS’ta bulanıklık katmanları azaldı, kaydırma daha akıcı.'
      ],
      en: [
        'Liquid Glass rebuilt from scratch: buttons refract light like real glass, grow while pressed and spring back with an overshoot on release.',
        'Settings are calmer: tabs sit in one scrollable glass strip, options are grouped, long explanations are shorter.',
        'The duplicate theme button is gone from the bottom bar; the palette button at the top owns it. Fewer blur layers on iOS means smoother scrolling.'
      ]
    },
    v36: {
      tr: [
        'Noel temasında kar yağarken cihaz zorlanıyorsa kar artık kendini frenliyor: önce parıltı, sonra tane sayısı ve kart üstündeki birikim azalıyor.',
        'Bu da yetmezse tuval tamamen kapanıyor; geriye hafif CSS kar taneleri kalıyor, sayaç ve kedi aynı hızda çalışmaya devam ediyor.',
        'Kar yüzünden uygulamanın kare hızı artık dibe vurmuyor; güçlü cihazlarda görünüm aynı kalıyor.'
      ],
      en: [
        'In the Noel theme the snow now throttles itself when the device struggles: first the glow, then the flake count and the pile on the card are reduced.',
        'If that is still not enough the canvas turns off completely; the light CSS snowflakes remain and the timer and cat keep running at full speed.',
        'The snow can no longer drag the frame rate down; on capable devices the look is unchanged.'
      ]
    },
    v35: {
      tr: [
        'Kurulu değilse odak başlamadan önce “Vespır’ı uygulama olarak ekleyelim mi?” ekranı yeniden açılıyor.',
        '“Tamam, yapalım” tarayıcının kurulum penceresini açar; “Hayır, şimdi değil” kurulumsuz odaklanmayı başlatır.',
        'Ekran yalnızca uygulama ana ekranda/kurulu değilken çıkar; kurulduysa bir daha sorulmaz.'
      ],
      en: [
        'The “Add Vespır as an app?” screen is back before a focus session when the app is not installed.',
        '“Okay, let’s do it” opens the browser install prompt; “Not now” starts focusing without installing.',
        'The screen appears only while the app is not installed; once installed it is not asked again.'
      ]
    },
    v34: {
      tr: [
        'Yeni sürüm yayına girdiğinde uygulama kendiliğinden yenileniyor; artık iki kez yenilemek gerekmiyor.',
        'Varsayılan görünüm değişti: uygulama Sakura teması ve aydınlık modla, performans modu kapalı olarak açılıyor.',
        'Sıvı cam yüzeyler okunur hâle geldi: alt bar ve üst düğmeler artık temayla bütünleşik ve daha opak.'
      ],
      en: [
        'When a new version is published the app now reloads itself, so you no longer have to refresh twice.',
        'New default look: the app opens in the Sakura theme with light mode and performance mode off.',
        'Liquid glass surfaces are readable now: the bottom bar and top buttons are opaque and blend into the theme.'
      ]
    },
    v33: {
      tr: [
        'Yeni sürüm yayına girdiğinde uygulama kendiliğinden yenileniyor; artık iki kez yenilemek gerekmiyor.',
        'Varsayılan görünüm değişti: uygulama Sakura teması ve aydınlık modla, performans modu kapalı olarak açılıyor.',
        'Sıvı cam yüzeyler okunur hâle geldi: alt bar ve üst düğmeler artık temayla bütünleşik ve daha opak.'
      ],
      en: [
        'When a new version is published the app now reloads itself, so you no longer have to refresh twice.',
        'New default look: the app opens in the Sakura theme with light mode and performance mode off.',
        'Liquid glass surfaces are readable now: the bottom bar and top buttons are opaque and blend into the theme.'
      ]
    },
    v32: {
      tr: [
        'İngilizce arayüzde ses seçeneklerindeki özel ses etiketi artık çevriliyor: “My own sound”.',
        'Duraklatılmış bir seansta odak veya mola süresi değiştirildiğinde geçen süre korunuyor; sayaç sıfırdan başlamıyor.',
        'Sayfa yenilendikten sonra henüz başlamamış bir mola artık “Devam et” değil “Başla” diyor.'
      ],
      en: [
        'The custom sound option in the sound picker is now translated in the English interface (“My own sound”).',
        'Changing the focus or break length of a paused session keeps the elapsed time: the timer no longer starts over.',
        'A break that has not started yet now says “Start” instead of “Resume” after a page reload.'
      ]
    },
    v31: {
      tr: [
        'İngilizce arayüzde ses seçeneklerindeki özel ses etiketi artık çevriliyor: “My own sound”.',
        'Duraklatılmış bir seansta odak veya mola süresi değiştirildiğinde geçen süre korunuyor; sayaç sıfırdan başlamıyor, kalan süre fark kadar kayıyor.'
      ],
      en: [
        'The custom sound option in the sound picker is now translated in the English interface (“My own sound”).',
        'Changing the focus or break length of a paused session keeps the elapsed time: the timer no longer starts over, the remaining time shifts by the difference.'
      ]
    },
    v30: {
      tr: [
        'Bir sürüm geri alındığında “yeni sürüm hazır” ekranı artık açılmıyor: kayıtlı sürüm daha yeniyse kayıt sessizce güncelleniyor.',
        'Çevrimdışıyken service worker güncellemesi başarısız olduğunda konsola hata düşmesi giderildi.',
        'Kurulum açılış ekranı ve durum çubuğu rengi uygulamanın gerçek arka planıyla eşleşiyor.'
      ],
      en: [
        'The “new version ready” screen no longer appears when the app is moved back to an older version: if the saved version is newer, the record is updated quietly.',
        'Fixed a console error when the service worker update fails while offline.',
        'The install splash screen and status bar colour now match the app’s actual background.'
      ]
    },
    v28: {
      tr: [
        'Arka plandaki hava kontrolünün izi düzeltildi: tercihler yeniden yazıldığında silinmiyor, böylece “son üç saatte bakıldı” kuralı gerçekten uygulanıyor.',
        'Bildirim davranışı aynı: hava uyarısı günde en fazla bir kez, 23.00–05.00 arası sessiz.'
      ],
      en: [
        'Fixed the bookkeeping of the background weather check: it is no longer dropped when preferences are rewritten, so the “checked within the last three hours” rule now really applies.',
        'Notification behaviour is unchanged: at most one weather alert a day, quiet between 23:00 and 05:00.'
      ]
    },
    v27: {
      tr: [
        'Uygulama tek dev dosya olmaktan çıktı: stil ve betikler ayrı dosyalarda; her açılışta indirilen HTML 955 KB’den 75 KB’ye indi.',
        'Güvenlik: sayfaya Content-Security-Policy eklendi; artık yalnızca izin verilen kaynaklardan kod ve veri yüklenebiliyor.',
        'Google ile girişte sessiz başarısızlık giderildi: yönlendirme tamamlanmazsa nedeni ve çözümü ekranda yazıyor.',
        'Hakkında bölümündeki görsel yüklenemezse bozuk resim simgesi yerine kutu gizleniyor.',
      ],
      en: [
        'The app is no longer one giant file: styles and scripts live in separate files; the HTML fetched on every open dropped from 955 KB to 75 KB.',
        'Security: a Content-Security-Policy now limits which sources may load code and data.',
        'Google sign-in no longer fails silently: if a redirect doesn’t complete, the reason and the fix are shown on screen.',
        'If the image in the About section fails to load, the box hides instead of showing a broken-image icon.',
      ]
    },
    v26: {
      tr: [
        'Sayaç üstünde biriken kar artık dökülmüyor: çığ ve kenar taşması kaldırıldı, kar yalnızca birikiyor.',
        'Kar yoğunluğu ve tuval çözünürlüğü azaltıldı; kar aynı görünüyor, kare maliyeti düştü.',
        'Kedi başını silkeleyince kopan kar parçaları ve toz bulutu yarıya indirildi; o an artık daha akıcı.'
      ],
      en: [
        'Snow piled on the timer no longer falls off: the avalanche and edge spill are gone, the snow just settles.',
        'Snow density and canvas resolution were lowered; the snow looks the same with a lighter frame cost.',
        'The snow clumps and dust burst from the cat shaking its head are halved, so that moment runs smoother.'
      ]
    },
    v25: {
      tr: [
        'Her temanın süsü mobil ve masaüstünde tek tek kontrol edildi; açık modda kaybolan yıldız, bulut ve baloncuk motifleri koyulaştırıldı.',
        'Ekran açılırken arayüzün aşırı saydam görünmesi giderildi: paneller artık saydamlıktan gelmiyor, arkalarındaki perde daha koyu.',
        'Uygulama simgesi, favicon ve Apple simgesi yuvarlak üretildi; Android için maskelenebilir sürüm korundu.',
        'Ana ekrana eklenen Vespır simgesi artık her yerde yuvarlak görünüyor.'
      ],
      en: [
        'Every theme ornament was checked one by one on mobile and desktop; the stars, clouds and bubbles that disappeared in light mode are now deeper in tone.',
        'Screens no longer look almost see-through while opening: panels slide in without fading from transparent and their backdrops are darker.',
        'The app icon, favicon and Apple icon are now round; the maskable Android version is kept.',
        'The Vespır icon on your home screen now looks round everywhere.'
      ]
    },
    v24: {
      tr: [
        '"Vespır Nedir?" satırındaki görsel, verdiğin yuvarlak Noel kedi resmiyle değiştirildi; arayüzdeki tüm görseller yuvarlak.',
        'Her tema sayacın üstünde kendi süsünü taşıyor: Sakura çiçekleri, Gece Mavisi yıldızları, Orman yaprakları, Okyanus baloncukları, Kakao çekirdekleri, balkabakları…',
        'Odak sahnesine girerken sayacı gerip rakamları aşağı kaydıran geçiş düzeltildi; süre artık dairenin tam ortasında.',
        'Uygulama artık karanlık Noel temasıyla açılıyor; temayı istediğin zaman değiştirebilirsin.',
        'Widget ve kullanılmayan dosyalar kaldırıldı; kurulum daha hafif.'
      ],
      en: [
        'The image on the "What is Vespır?" row is now the round Christmas cat picture you gave me, and every image in the interface is round.',
        'Every theme carries its own ornament above the timer: Sakura blossoms, Midnight stars, Forest leaves, Ocean bubbles, Cocoa beans, pumpkins…',
        'The transition into focus mode no longer stretches the timer and pushes the digits down; the time sits dead centre of the ring.',
        'The app now opens in the dark Christmas theme; you can change the theme whenever you like.',
        'The widget and unused files were removed; the install is lighter.'
      ]
    },
    v23: {
      tr: [
        'Hakkımızda sayfasındaki büyük kış görseli kaldırıldı; aynı görsel artık "Vespır Nedir?" satırındaki logo yerinde duruyor.',
        'Okunurluk düzeltmesi: güncelleme ekranı, nokta paneli, Ayarlar, Hakkımızda, İletişim ve Gizlilik yüzeyleri neredeyse opak zemine taşındı.',
        'Yazılar artık arkadaki hareketli zeminden ve cam katmanlardan etkilenmiyor; 8 temanın hepsinde aynı kontrast.',
        'Ayarlar paneli ve büyük kartlar daha hızlı açılıyor; bulanık katman sayısı azaldı.'
      ],
      en: [
        'The large winter illustration was removed from the What is Vespır page; the same image now sits where the logo was on the "What is Vespır?" row.',
        'Readability fix: the update screen, the dot panel, Settings, About, Contact and Privacy surfaces now use near-opaque backgrounds.',
        'Text is no longer washed out by the animated background or glass layers, with the same contrast across all 8 themes.',
        'The settings panel and large cards open faster; fewer blur layers are composited.'
      ]
    },
    v22: {
      tr: [
        'Sayaç halkasının içi yeniden dengelendi: "Bugün X dk odak" etiketi halkanın altına taşındı, rakamlar tam ortada.',
        'Apple cihazlarda Liquid Glass alt bar: Odaklan · Tema · Ayarlar · Hesap; ikonlar artık Vespır’a özel.',
        'Google ile giriş sayfa yenilense de sürüyor; oturum bu tarayıcıda saklanıyor. iPhone/Safari’de yönlendirmeli giriş.',
        'Hakkımızda sayfasına yeni kış (Noel) görseli eklendi.',
        'Güncelleme ekranındaki "Yenilikler" listesi gerçek sürüm notlarını gösteriyor.',
        'Çevrimdışı açılışta eski sürüm yerine güncel arayüz yükleniyor; mum artık bal kabağının içinde değil.'
      ],
      en: [
        'The inside of the timer ring is balanced again: "Today X min focus" moved under the ring and the digits sit dead centre.',
        'Liquid Glass bottom bar on Apple devices: Focus · Theme · Settings · Account, now with Vespır’s own icons.',
        'Google sign-in survives a page refresh; your session is kept in this browser, with redirect sign-in on iPhone/Safari.',
        'A new winter (Christmas) illustration was added to the What is Vespır page.',
        'The "What’s new" list on the update screen now shows real release notes.',
        'Offline starts load the current interface instead of an old version; the candle is no longer inside the pumpkin.'
      ]
    }
  };
  const lang = () => (document.documentElement.dataset.lang === 'en' ? 'en' : 'tr');
  /* Güncelleme notları paneli (Ayarlar → Hakkımızda) aynı kaynaktan okur. */
  window.VespirNews = NEWS;
  /* Her yeni sürümde kullanıcıya sistem bildirimi: izin açıksa tarayıcı
     bildirimi gönderilir; bildirim izni yoksa uygulama içi ekran yine açılır. */
  function notifyUpdate(version) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      /* Ortak bildirim kaydı: aynı sürüm için tek bildirim gider. */
      if (window.VespirNotify && typeof window.VespirNotify.update === 'function') {
        const pending = window.VespirNotify.update(version);
        if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        return;
      }
      const en = lang() === 'en';
      const title = en ? 'Vespır updated' : 'Vespır güncellendi';
      const body = en
        ? 'New version ready: ' + version + '. Tap to see what changed.'
        : 'Yeni sürüm hazır: ' + version + '. Nelerin değiştiğini görmek için dokun.';
      const opts = {
        body,
        tag: 'vespir-update-' + version,
        renotify: true,
        icon: (window.VespirNotify && window.VespirNotify.icon) ? window.VespirNotify.icon() : './icon-192.png',
        badge: (window.VespirNotify && window.VespirNotify.badge) ? window.VespirNotify.badge : './icon-round-192.png',
        data: { url: location.origin + location.pathname }
      };
      const showWithReg = (reg) => {
        try {
          const pending = reg.showNotification(title, opts);
          if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        } catch (e) {}
      };
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(showWithReg).catch(() => {
          try { new Notification(title, opts); } catch (e) {}
        });
      } else {
        try { new Notification(title, opts); } catch (e) {}
      }
    } catch (e) {}
  }
  /* Sürüm numarası: "v28" → 28. Karşılaştırma için yeterli; bilinmeyen biçim -1. */
  function versionNumber(value) {
    const match = /^v(\d+)$/.exec(String(value || '').trim());
    return match ? Number(match[1]) : -1;
  }
  function paint(version) {
    const pack = NEWS[version];
    if (verEl) verEl.textContent = version || '';
    list.innerHTML = '';
    if (!pack) return;
    (pack[lang()] || pack.tr).forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      list.appendChild(li);
    });
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove('update-open');
    try { localStorage.setItem(KEY, document.getElementById('appVersion') ? document.getElementById('appVersion').textContent : ''); } catch (e) {}
  }
  btn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.classList.contains('update-backdrop')) close(); });
  const version = (document.getElementById('appVersion') || {}).textContent || '';
  let seen = '';
  try { seen = localStorage.getItem(KEY) || ''; } catch (e) {}
  if (!version) return;
  if (!seen) {
    /* Daha önce Vespır kullanılmışsa (yerel ayar kaydı varsa) bu bir güncelleme:
       yenilikler bir kez gösterilir. İlk ziyarette ekran açılmaz. */
    let usedBefore = false;
    try { usedBefore = !!localStorage.getItem('vespir.v1'); } catch (e) {}
    if (!usedBefore) { try { localStorage.setItem(KEY, version); } catch (e) {} return; }
    seen = 'v0';
  }
  if (seen === version) return;
  /* Bir sürüm geri alındığında (v29 → v28) elde kalan daha yeni kayıt,
     "yeni sürüm hazır" ekranını açmamalı: kullanıcı zaten daha yenisini görmüştü.
     Kayıt sessizce güncellenir ki bir sonraki gerçek güncelleme yine gösterilsin. */
  if (versionNumber(seen) > versionNumber(version)) {
    try { localStorage.setItem(KEY, version); } catch (e) {}
    return;
  }
  paint(version);
  overlay.hidden = false;
  document.body.classList.add('update-open');
  notifyUpdate(version);
  setTimeout(() => { try { btn.focus({ preventScroll: true }); } catch (e) {} }, 260);
})();
