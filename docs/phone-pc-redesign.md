# Pocket Star (Telefon) ve Popstar OS 98 (PC) Yeniden Tasarım Planı

Bu belge, oyundaki **Pocket Star telefon (`P`)** ile masadaki **Popstar OS bilgisayar (`Use computer`)** deneyimlerini mevcut tekdüze diyalog/kare buton görünümünden çıkarıp; gerçekçi, göz alıcı, eğlenceli ve aynı zamanda SENG 440 / TMMi öğrenme hedeflerini güçlendiren birer etkileşimli ortama dönüştürmek için hazırlanmış tasarım ve teknik uygulama planıdır.

---

## 1. Problem Özeti ve Tasarım Hedefi

### Mevcut Durum ([explore.js](file:///c:/dev/SENG440/material/explore.js), [explore.css](file:///c:/dev/SENG440/material/explore.css))
- Hem telefon (`data-mode=phone`) hem bilgisayar (`data-mode=pc`) aynı `<dialog id="panel">` şablonu içinde sadece `2` sütunlu büyük butonlar ve `✉`, `@`, `01`, `02` gibi düz karakter etiketleriyle render ediliyor.
- Uygulama açıldığında (`data-mode=app`, `editor`, `atlas`, `photo`) telefon veya bilgisayar kasası/ekranı kayboluyor; oyuncu kendini standart bir liste penceresinde buluyor.
- Neyin ne işe yaradığı ilk bakışta anlaşılmıyor ve masaüstü bilgisayar atmosferi (görev çubuğu, pencere başlığı, tarayıcı, kod editörü, çöp kutusu) hiç hissedilmiyor.

### Hedefler ve Kısıtlar
1. **Gerçek Cihaz Hissi:**
   - **Pocket Star:** iPhone tarzı ince çerçeveli akıllı telefon kasası, üst durum çubuğu, Dinamik Ada bildirim hapı, renkli squircle uygulama ikonları, alt cam Dock ve uygulama içi gerçek mobil arayüzler.
   - **Popstar OS 98:** Eski kasa bej/taş grisi CRT monitör çerçevesi, güç LED'i, klasik `#008080` teal veya piksel liman duvar kağıdı, seçilebilir masaüstü ikonları, Başlat menülü 3B görev çubuğu ve gerçek pencere çerçeveli (`_`, `□`, `×`) nostaljik Windows 95/98 uygulamaları.
2. **%100 Çevrimdışı ve Sıfır Bağımlılık:** `file://` üzerinden sunucusuz çalışmaya devam eder; dış CDN, harici ikon paketi veya framework kullanılmaz. Tüm ikonlar satır içi SVG / CSS piksel sanatı ile çizilir.
3. **Oyun Paleti ve Kurallarla Uyum:** Oyun içi tüm metinler İngilizce kalır ([AGENTS.md](file:///c:/dev/SENG440/AGENTS.md)); `1280×720` ve `800×450` çözünürlüklerde taşma yapmaz; `Large text`, `Reduced motion` ve klavye erişilebilirliğini (`seng440-ui`) korur.

---

## 2. Pocket Star — iPhone Tarzı Stüdyo Telefonu Tasarımı

### 2.1 Fiziksel Çerçeve ve Kabuk (`data-mode=phone-shell`)
Telefon açıldığında veya içindeki herhangi bir uygulamaya girildiğinde cihaz kasası ekranda kalır; içerik telefon ekranının içinde değişir:
- **Dış Kasa:** Koyu titanyum/lacivert çerçeve (`border-radius: 34px`), yan tarafta ses açma/kapama ve güç tuşu çıkıntıları, alt kenarda iOS Home çubuğu (ana ekrana veya oyuna dönüş ipucu).
- **Üst Durum Çubuğu:**
  - Sol: Canlı oyun saati (`Life.timeLabel(state.elapsed)`, örn. `09:14`).
  - Orta: **Dinamik Ada (Dynamic Island)** hapı — okunmamış Tess mesajı, aktif vaka katı veya yeni kazanılan ödül varken kısa canlı durum gösterir (örn. `Tess · 1 new`, `Floor 3 · Owen`).
  - Sağ: Sinyal çubuğu, `Popstar-5G` Wi-Fi ikonu ve **`state.day.energy` değerine bağlı pil göstergesi** (enerji `< 25%` olduğunda sarı/kırmızı düşük pil rengine döner).

### 2.2 Ana Ekran (Home Screen) Düzeni
- **Üst Stüdyo Özeti Widget'ı (2×1 cam kart):** Mevcut kat adı, kredi (`24 cr`), enerji yüzdesi ve aktif hedef özeti (örn. `Floor 4 · Talk to June`).
- **3×3 Renkli Squircle Uygulama Izgarası** (her birinin altında net İngilizce etiket + kendi renginde satır içi SVG ikon):
  1. **Messages** *(Yeşil)* — Üzerinde kırmızı okunmamış bildirim rozeti (`1` — Tess'e yanıt verilmediyse).
  2. **Contacts** *(Turuncu/Mavi)* — Tanışılan çalışan sayısı rozeti (`Met`).
  3. **Floor Map** *(Harita mavisi/yeşili)* — Kat haritası ve mini harita sabitleme.
  4. **Photos** *(Gökkuşağı/Güneş çiçeği)* — Toplanan landmark kartpostalları galerisi.
  5. **Keepsakes** *(Mor)* — 8 katta saklı koleksiyon eşyaları rafı (`x / 8`).
  6. **Awards** *(Altın)* — Günlük başarılar ve ilerleme çubuğu.
  7. **Staff ID** *(Petrol yeşili — Yeni)* — Dijital Popstar Games yaka kartı (`badge`, seçili portre, cüzdan `credits`, öğlen maaş durumu ve kahve/kurabiye özeti).
  8. **Audio** *(Koyu indigo — Yeni)* — Hızlı ses, müzik/ortam sesi ve parça seçimi anahtarı (oyuncunun `Esc` ile Settings'e gitmeden müzik değiştirebilmesi için).
  9. **Notes** *(Sarı — İsteğe bağlı/Salt okunur)* — Masaüstü PC'de kaydedilen `state.explore.note` veya yazıcı çıktısının cepteki kopyası.
- **Alt Dock (Frosted Glass):** En sık kullanılan 4 uygulama (`Messages`, `Floor Map`, `Photos`, `Staff ID`) veya `Exit Phone` kısayolu sabitlenir.

### 2.3 Uygulama İçi Deneyim İyileştirmeleri
- **Messages:** Düz tablo yerine gerçek **iMessage tarzı sağ/sol sohbet balonları** (`Tess`, `You`, `Mina`, `Star Hopper`). Yanıt verilmediyse altta *"Quick Reply: Yes, please!"* butonu yer alır.
- **Contacts:** Her çalışan için küçük avatar/baş harf rozeti, unvanı ve dostluk seviyesi (`Met` / `Friendly` / `Close friend`) renkli etiketlerle gösterilir.
- **Floor Map:** Üstte Apple Maps benzeri arama/başlık barı + mevcut harita kanvası + belirgin `Pin mini map` / `Hide mini map` anahtarı. (`#mini` üzerinden açıldığında kapatma doğrudan oyuna döner.)
- **Photos (Gallery):** 2 sütunlu kartpostal ızgarası; henüz keşfedilmemiş katlar kilitli silüet (`Floor 3 · Inspect landmark`) olarak görünür, böylece oyuncu nereyi gezmediğini görür.
- **Keepsakes (Collection):** 8 kat için bölmeli vitrin rafı; bulunan eşyalar renkli küçük çizim/ikonla, bulunmayanlar `??? · Floor N` silüetiyle listelenir.
- **Awards:** Üstte `Earned x / 8` ilerleme çubuğu, kazanılanlarda altın yıldız vurgusu.

---

## 3. Popstar OS 98 — Eski Kasa CRT & Retro Windows Masaüstü Tasarımı

### 3.1 Fiziksel CRT Monitör ve Masaüstü Kabuğu (`data-mode=pc-shell`)
Masadaki bilgisayara oturulup `Use computer` seçildiğinde, diyalog paneli genişleyerek (`width: min(920px, 95vw)`) klasik bir **90'lar CRT monitör kasasına** dönüşür:
- **CRT Kasa Çerçevesi:** Sıcak bej/krem plastik (`#d8d0be`), içe doğru gölgeli ekran çukuru, sağ alt köşede kabartmalı `POPSTAR CRT-17` etiketi, parlak yeşil güç LED'i ve fiziksel **`Power (Shut down)`** butonu.
- **Ekran İçi Atmosfer:** Çok hafif scanline/cam parlama katmanı (`pointer-events: none`); `Reduced motion` açıkken tamamen statik kalır.
- **Klasik Masaüstü (`#008080` Teal / Piksel Liman Duvar Kağıdı):** Sol tarafta dikey sıralı çift satırlı piksel ikonlar (seçili ikon mavi `#000080` vurgu alır, tek tıkla/Enter ile açılır):
  - `My Computer` (`Popstar PC`)
  - `Code Studio` (VS Code benzeri mini IDE)
  - `Popstar Net` (Retro tarayıcı — Google / PopSearch & stüdyo intranet)
  - `Notepad` (`notepad.exe`)
  - `Studio Mail` (Inbox)
  - `Photo Viewer`
  - `WinPop Audio` (Winamp tarzı müzik çalar)
  - `Recycle Bin` (Dolu / Boş ikon)
- **Görev Çubuğu (Taskbar — Win95/98 3B Bevel):**
  - Sol: Popstar yıldız logolu **`Start`** butonu (tıklayınca dikey `POPSTAR 98` şeritli Başlat Menüsü açılır; tüm uygulamalar + `Shut down` buradan da seçilebilir).
  - Orta: Açık pencerenin basılı görünümlü görev çubuğu sekmesi.
  - Sağ (System Tray): Ses durumu ikonu + canlı stüdyo saati (`09:14`) + aktif rozet kısaltması (`K1`..`K6`).

### 3.2 Gerçekçi Retro Pencere Çerçevesi (Window Chrome)
Masaüstünden bir uygulama açıldığında, tüm ekran siyah/beyaz forma dönüşmek yerine masaüstünün içinde gerçek bir Windows penceresi açılır:
- **Başlık Çubuğu:** `#000080 → #1084d0` lacivert-mavi gradyan, solda küçük uygulama ikonu ve başlık (`Code Studio - map_pin.cpp`), sağda kabartmalı `[_]` `[□]` `[×]` butonları (`[×]` pencereyi kapatıp masaüstüne döner).
- **Menü Çubuğu (uygun uygulamalarda):** `File  Edit  View  Help` görünümlü retro şerit.

### 3.3 Eğlenceli ve Zengin Uygulama Seti

#### A. Code Studio (VS Code / Retro IDE Havası)
Klasik pencere içinde koyu editör temalı (`#1e1e2e`) eğlenceli bir geliştirici penceresi:
- **Sol Dosya Ağacı (`EXPLORER`):**
  - `src/mission_checkpoint.cpp` — Görev kaydı yüklenince paketin korunduğu ama `RefreshObjectivePin()` çağrısının atlandığı kurgusal *Grand Test Auto* kodu.
  - `src/depot_trigger.cpp` — Garage 18'de teslimat adımının (`activeStep`) geri yüklenmemesini gösteren ipucu satırları (`// TODO: restore active delivery step before map refresh - Iris`).
  - `README_RC43.md` — Derleme notları.
- **Sağ Kod Paneli + Alt Mini Terminal:** Sözdizimi renklendirmeli kod görünümü ve **`Run Local Check`** butonu; basıldığında terminalde `RC-42: pin missing` / `RC-43: pin ok, depot check pending` çıktısı animasyonsuz/temiz şekilde belirir.

#### B. Popstar Net (Eski Tarayıcı + PopSearch / Google Havası + Stüdyo İntraneti)
90'lar/2000'ler başı tarayıcı arayüzü (geri/ileri/yenile butonları, `http://intranet.popstar.local/` adres çubuğu, yer imi şeridi):
- **Yer İmleri (Bookmarks):**
  1. **`PopSearch` (Google parodisi):** Renkli *PopSearch* logosu, çalışan arama kutusu ve `Search` / `I'm Feeling Lucky` butonları! Oyuncu `checkpoint`, `rosie`, `cookie`, `tamr`, `tmmi`, `garage`, `arcade` gibi kelimeler yazdığında anında eğlenceli ve stüdyoyla ilgili sahte arama sonuçları çıkar.
  2. **`Design Wiki`:** K1'deki Leo'nun 8 aydır güncellenmeyen eski wiki sayfasını (`"Missions should work after loading a save. Test it if you have time."`) gerçek bir web sayfası gibi görüntüler.
  3. **`Ticket Board`:** K4'teki `SUP-208` (Kit) ve `SUP-211` (Ozan) özetlerini salt okunur destek panosu olarak gösterir.
  4. **`Studio News`:** *Grand Test Auto* lansman geri sayımı ve kafe günün menüsü (`Salad 6 cr`, `Cheese sandwich 7 cr`).

#### C. Recycle Bin (Çöp Kutusu)
- İlk açılışta masaüstünde **Dolu Çöp Kutusu** ikonu görünür.
- İçinde esprili silinmiş stüdyo dosyaları listelenir:
  - `checkpoint_rule_FINAL_v2_REALLY_FINAL.doc` (12 KB)
  - `RC-41_do_not_ship.zip` (420 MB)
  - `rosie_secret_apple_cookie_recipe.txt` (2 KB)
  - `retest_not_needed_trust_me.log` (1 KB — TMMi yanılgısına göz kırpan şaka)
- Her dosyaya tıklayınca altta küçük bir önizleme satırı gösterir; **`Empty Recycle Bin`** butonuna basılınca ses efekti çalar, çöp kutusu boşalır ve masaüstündeki ikon **Boş Çöp Kutusu** haline gelir (`state.explore` içinde saklanabilir).

#### D. My Computer (`Popstar PC`)
- Sistem özeti: `Popstar OS 98 · Junior Workstation`, seçili rozet (`state.role?.[0]`), çalışan adı (`state.name`), kayıtlı disk sürücüleri (`C:\POPSTAR_GTA` · `D:\BUILDS\RC-43` · `E:\SAVES`), açık vaka durumu ve çalışma saati.

#### E. Mevcut 4 PC Uygulamasının Yenilenmesi
- **Notepad (`notepad.exe`):** Menü çubuğu (`File`, `Edit`), `0 / 180` canlı karakter sayacı, `Save note` butonu (Kat 2 ve Kat 6 yazıcılarına bağlı kalır) + kaydetme anında kısa `Saved to spooler` bildirimi.
- **Studio Mail (Outlook Express tarzı):** İki bölmeli pencere — solda `Inbox (x)` / `Sent`, üstte konu listesi (`Tess`, `Mina`, `Sam`, `Star Hopper`), altta tam mesaj okuma alanı ve Tess'e hızlı yanıt butonu.
- **Photo Viewer:** Windows Resim Görüntüleyici tarzında araç çubuğu (`Prev`, `Next`, `Zoom` görünümü) ile toplanan kartpostallar arasında gezinme.
- **WinPop Music Player (Winamp/WMP 98 havası):** Koyu yeşil/turkuaz LCD ekranı, kat parça listesi, `Follow current floor` seçeneği ve çalan parçaya göre basit CSS ekolayzer çubukları (`Reduced motion` aktifken sabit).

---

## 4. SENG 440 / TMMi Ders Bağlantısı

Bu yeniden tasarım, önceki incelemede tespit edilen *"yan sistemlerin TMMi hedeflerinden kopuk kalması"* sorununu da doğrudan çözer:
- **Aşırı Süre Tüketmeden Keşif (MR2 — 30–45 dk):** Tüm yeni ekranlar isteğe bağlıdır; vaka kapılarını kilitlemez. Aynı zamanda öğrencinin masaüstü bilgisayarı veya telefonu açtığında *"stüdyonun gerçek araçlarını"* (wiki, kod deposu, mail, bug ticket panosu) görmesi vaka inandırıcılığını (MR5) belirgin şekilde artırır.
- **Gömülü Misconception & Kanıt Destekleri (MR5 / MR7):**
  - `Popstar Net → Design Wiki` sayfası, K1'deki E2 kanıtını görselleştirir.
  - `Code Studio` dosyaları, K3 ve K5'teki *"pin düzeldi ama teslimat adımı hâlâ eksik"* teknik kök nedenini somutlaştırır.
  - `Recycle Bin` içindeki `retest_not_needed_trust_me.log` gibi esprili dosyalar öğrenenlere sık yapılan test yanılgılarını mizahi biçimde hatırlatır.

---

## 5. Teknik Mimari, Erişilebilirlik ve Test Uyumluluğu

### 5.1 `<dialog id="panel">` Entegrasyon Deseni
- Tıpkı K6'nın [evidence.js](file:///c:/dev/SENG440/material/evidence.js) ve [k6.css](file:///c:/dev/SENG440/material/k6.css) yapısında olduğu gibi, standart `header / #message / #contents` öğelerini gizleyip (`#panel:is([data-mode=phone-shell],[data-mode=pc-shell]) > :not(.device-shell) { display: none }`) telefon veya PC kabuğunu doğrudan `#panel` içine mount etmek en temiz mimaridir.
- Böylece `<dialog>.showModal()`, odak yakalama, arka plan karartma ve oyun döngüsünün paneller açıkken durması (`!panel.open`) hiçbir ek karmaşıklık olmadan otomatik çalışır.

### 5.2 Mevcut Testlerle (`check-explore.cjs`) ve Kayıtlarla (`Session`) Uyum
- **Metin/Erişim Uyumluluğu:** [check-explore.cjs](file:///c:/dev/SENG440/skills/seng440-testing/scripts/check-explore.cjs#L27-L94) içindeki telefon (`Messages`, `Reply to Tess`, `Contacts`, `Gallery`, `Floor map`, `Pin mini map`, `Collection`, `Awards`) ve PC (`Use computer`, `Notepad`, `Save note`, `Shut down`) buton metinleri ile `textarea` erişilebilirliği korunmalıdır; ya da test seçicileri yeni kabuklara uygun güncellenmelidir.
- **`Session` Şeması:** Yeni eklenen küçük durumlar (`trashEmptied`, isteğe bağlı notlar) `Explore.create()` içinde geriye dönük uyumlu varsayılanlarla saklanabilir (`saved.trashEmptied` yoksa `false`).

### 5.3 Klavye & Odak Koruması (`game.js` Güncellemesi)
- Şu anda [game.js](file:///c:/dev/SENG440/material/game.js#L723-L726) yalnızca `e.target.tagName === 'TEXTAREA'` için oyun kısayollarını atlıyor.
- **Popstar Net** arama kutusu veya adres çubuğu `<input>` kullanacağı için `game.js` tuş dinleyicisi `['INPUT', 'TEXTAREA'].includes(e.target.tagName)` olacak şekilde genişletilmelidir; aksi halde arama kutusuna `p`, `b`, `m`, `f`, `n` veya `h` yazıldığında oyunun panelleri/ayarları tetiklenir.
- Ok tuşları ve `Enter` tüm ikonlarda/menülerde çalışmaya devam etmeli; `Esc` alt pencereden ana telefona/masaüstüne, ana ekrandayken oyuna dönmelidir.
- `800×450` kompakt görünümde telefon ve CRT monitör yüksekliği `max-height: 92dvh` ile sınırlandırılıp iç içerik kaydırılabilir (`overflow: auto`) olmalıdır.

### 5.4 Önerilen Dosya Yapısı
- [material/explore.js](file:///c:/dev/SENG440/material/explore.js) — Ortak veri modeli, mini harita (`#mini`), cihazlar (su sebili, yazıcı, TV, ışık, radyo) ve `Awards` / `Explore.create()`. (İsteğe bağlı olarak okunabilirlik için Telefon ve PC UI oluşturucuları `material/phone.js` ve `material/pc.js` olarak ayrılıp `index.html` içine `explore.js` öncesinde/sonrasında eklenebilir.)
- [material/explore.css](file:///c:/dev/SENG440/material/explore.css) — iPhone kabuğu, renkli uygulama ızgarası, sohbet balonları, CRT çerçevesi, Win98 pencere/görev çubuğu ve uygulama stilleri.

---

## 6. Aşamalı Uygulama Planı

1. **Faz 1 — Kabuklar ve Mevcut Uygulamaların Görsel Dönüşümü:**
   - iPhone kasası (`Pocket Star`), durum çubuğu (canlı saat, Dinamik Ada, enerjiye bağlı pil), renkli uygulama ikonları + mevcut 6 uygulamanın (Messages balonları, Contacts kartları, Floor Map, Photos ızgarası, Keepsakes vitrini, Awards ilerleme çubuğu) yeni arayüzü.
   - CRT monitör kasası (`Popstar OS 98`), masaüstü, Start menülü görev çubuğu, pencere başlık çubukları ve mevcut 4 uygulamanın (Notepad, Studio Mail, Photo Viewer, WinPop Player) pencere içi uyarlaması.
2. **Faz 2 — Yeni Eğlenceli ve Dersle Bağlantılı Uygulamalar:**
   - PC'ye **Code Studio**, **Popstar Net** (PopSearch + Design Wiki + Ticket Board + Studio News), **Recycle Bin** (boşaltılabilir) ve **My Computer** eklenmesi.
   - Telefona **Staff ID & Wallet** ve hızlı **Audio** kontrolü eklenmesi.
   - `game.js` `<input>` klavye koruması ve isteğe bağlı `Session` alanları (`trashEmptied`).
3. **Faz 3 — Doğrulama ve Görsel Testler:**
   - `1280×720` ve `800×450` çözünürlüklerde taşma kontrolü, `Large text` / `Reduced motion` kontrolü, klavye ile baştan sona gezinme, `check-explore.cjs` uyumu ve tarayıcıda canlı ekran kontrolü.
