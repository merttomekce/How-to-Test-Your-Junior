# Pocket Star & Popstar OS 98 — v2 Gerçekçi Deneyim Geliştirme Planı

Bu belge, `feat/phone-pc-redesign` dalındaki ilk telefon ve PC sürümlerini açık kaynaklı retro masaüstü ve iOS web simülasyonu kalıplarıyla **çok daha gerçekçi, sürüklenebilir, etkileşimli ve eğlenceli** bir **v2** düzeyine taşımak için yapılan araştırmayı ve teknik geliştirme planını içerir.

---

## 1. Açık Kaynak Referans Araştırması (İnternetten Derlenen Kalıplar)

| Alan | İncelenen Referans Projeler | Oyuna Uyarlanacak Somut Tasarım Kalıpları |
| --- | --- | --- |
| **Retro Windows 98 PC** | **98.css** (Jordan Scales), **OS-GUI.js / 98.js**, **daedalOS** | • 3 katmanlı sert Win98 3B kenarlıklar (`#dfdfdf` / `#808080` / `#000000`) ve semantik HTML elemanları.<br>• **Çoklu Sürüklenebilir Pencere Yöneticisi:** Başlık çubuğundan `pointerdown / pointermove / pointerup` ile pencere sürükleme, tıklanan pencerenin `z-index` ile öne çıkması, aktif (lacivert `#000080`) vs. pasif (gri `#808080`) başlık çubuğu farkı, görev çubuğunda birden çok açık sekme. |
| **Müzik Çalar & Ses** | **Webamp** (Winamp 2.x HTML5/JS klonu) | • Klasik Winamp 2.98 skeuomorfik koyu gövde, dijital LCD süre/kHz ekranı, oynat/duraklat/önceki/sonraki düğmeleri, ilerleme çubuğu (scrubbing), ses sürgüsü.<br>• **`AnalyserNode` tabanlı gerçek FFT spektrum görselleştirici** (yeşil-sarı-kırmızı tepe çubukları) ve kullanıcının kendi cihazından `.mp3/.ogg/.wav` dosyası yükleyebilmesi. |
| **VS Code Web Arayüzü** | **VS Code Workbench UI** | • Solda dar **Activity Bar** (`Explorer`, `Search`, `Source Control [2]`, `Run & Debug`).<br>• **Primary Sidebar** (`#252526`) + **Editor Tabs** + **Breadcrumbs** (`src > depot_trigger.cpp`) + sağda dekoratif **Minimap** + altta **`PROBLEMS / OUTPUT / TERMINAL`** çekmecesi + en altta mavi **Status Bar** (`#007acc`).<br>• **Source Control (Git Diff)** görünümünde kırmızı `-` ve yeşil `+` satır farkları. |
| **iPhone / iOS Web Simülatörü** | **MechtaFork/iOSDemo**, **goranbyte/iphone-web-simulator**, **Deguang/iphone-lockstage**, **Apple-Dynamic-Island-Animation** | • Büyük ince saatli **Kilit Ekranı (Lock Screen)** + cam bildirim kartları + kaydır/tıkla kilidi açma.<br>• Tıklanınca genişleyen **Dynamic Island** (canlı çalan müzik + okunmamış mesaj önizlemesi).<br>• Sağ üstten açılan buzlu cam (**glassmorphism**) **Control Center** (`backdrop-filter: blur`), sayfa noktaları (`● ○`) ve gerçekçi iOS toggle anahtarları. |

---

## 2. Gerçek Retro Windows 98 PC Mimarisi (`Popstar OS 98 v2`)

### 2.1 Çoklu Sürüklenebilir Pencere Yöneticisi (Window Manager)
Mevcut v1 sürümünde tek seferde yalnızca 1 sabit pencere açılabiliyor. v2 ile:
- **Aynı anda birden çok pencere** açılabilir (ör. `VS Code` ve `Winamp` veya `Popstar Net` yan yana).
- **Sürükleme (`Drag`):** Pencerenin başlık çubuğundan tutulup CRT ekran sınırları içinde sürüklenebilir (`pointerdown/move/up`; klavye erişimi için pencere içinde odak korunur).
- **Odak ve `z-index`:** Tıklanan pencere en üste gelir ve başlık çubuğu aktif lacivert (`#000080 → #1084d0`) olur; arkadaki pencereler klasik Win98 pasif gri (`#808080 → #b5b5b5`) başlık çubuğuna döner.
- **Küçült / Büyüt / Kapat (`_` / `□` / `×`):**
  - `_`: Pencereyi görev çubuğuna küçültür (tekrar tıklayınca geri açılır).
  - `□`: Pencereyi masaüstü alanına tam ekran (`Maximize`) yapar / eski boyutuna döndürür.
  - `×`: Pencereyi kapatır.
- **Masaüstü Duvar Kağıdı Seçici (`Display Properties`):** Klasik `#008080` Teal, `Popstar Harbor`, `Vice Sunset`, `Maze 98` desenleri veya `Photo Viewer` içindeki herhangi bir fotoğraf masaüstü arka planı olarak atanabilir.

### 2.2 Gerçek `VS Code` Uygulaması (Mevcut `Code Studio` Yerine)
Masaüstü ikonu ve pencere adı **`Visual Studio Code`** olarak güncellenir; tam VS Code Workbench düzeni kurulur:
1. **Activity Bar (Sol 38px Şerit):**
   - `Explorer`: Dosya ağacı (`src/mission_checkpoint.cpp`, `src/depot_trigger.cpp`, `tests/checkpoint_test.cpp`, `README_RC43.md`).
   - `Source Control (2)`: Iris'in `RC-43` değişikliğini gösteren **gerçek yan yana / satır içi Git Diff görünümü** (kırmızı `-` ve yeşil `+` satırlar) — oyuncu K5/K3 hatasını bizzat kod farkında görür!
   - `Search`: Kurgusal kod tabanında anlık metin arama (`ClearObjectivePin`, `activeStep`, `Garage 18`).
2. **Editor Bölgesi:**
   - Açık sekmeler (**Tabs**), üstte **Breadcrumbs** (`popstar-gta > src > depot_trigger.cpp`), renklendirilmiş sözdizimi (anahtar kelime, string, yorum, tip), aktif satır vurgusu ve sağda tıklanabilir/dekoratif **Minimap**.
3. **Alt Panel (`PROBLEMS (2)` | `TERMINAL`):**
   - `PROBLEMS`: `depot_trigger.cpp:7 — activeStep not restored on Garage 18 reload` uyarısı (tıklayınca ilgili dosyayı açar).
   - `TERMINAL`: `▶ Run Build Check` ve `▶ Run Checkpoint Suite` komutlarıyla etkileşimli test çıktısı.
4. **Status Bar (`#007acc`):** `main*` · `⚠ 2 Problems` · `Ln 7, Col 5` · `C++` · `UTF-8`.

---

## 3. Gerçek Müzik Çalar (`Winamp 2.98 / Popstar Radio`) ve GTA Müzikleri Çözümü

### 3.1 Telif Hakkı ve Ders Gereksinimi Notu
**Grand Theft Auto: Vice City, San Andreas, GTA IV ve GTA VI** içindeki ticari/telifli radyo ve tema müziklerinin MP3/audio dosyaları internetten indirilip public GitHub deposuna veya SENG 440 ders paketine **gömülemez** (telif ihlali + dersin özgür/orijinal materyal şartı).

Bu yüzden hem **yasal ve %100 çevrimdışı** hem de **gerçek MP3 çalabilen** iki katmanlı bir çözüm tasarlanmıştır:

### 3.2 Katman 1 — Orijinal GTA-Dönemi Radyo İstasyonları (Çok Kanallı Web Audio Synthesizer)
Mevcut tek osilatörlü kat motiflerinin ötesinde; **bas + akor/pad + davul ritmi (kick/snare/hi-hat) + lead melodi** üreten, her biri ilgili GTA döneminin ruhunu yansıtan **4 orijinal radyo istasyonu** (artı stüdyonun 8 kat müziği):

| İstasyon Adı | İlham Aldığı Dönem | Müzikal Karakter (Web Audio Çok Kanallı) |
| --- | --- | --- |
| **1986 Neon Coast FM** | *Vice City (80'ler Miami)* | 118 BPM · 80'ler analog arpej synth bası, sıcak sawtooth pad, kapılı reverb trampet ve parlak retro synthwave melodisi. |
| **1992 West Grove Radio** | *San Andreas (90'lar West Coast)* | 94 BPM · Funky slap/sub bas yürüyüşü, klasik G-Funk yüksek portamento sinüs lead ve boom-bap davul groove'u. |
| **2008 Liberty Night FM** | *GTA IV (2000'ler Karanlık Doğu Avrupa)* | 88 BPM · Doğu Avrupa minör ölçekli dramatik yaylı/çello sentezi, ağır kick-snare ritmi ve atmosferik piyano vuruşları. |
| **2026 Leonida Sunset FM** | *GTA VI (Modern Miami Neon)* | 122 BPM · Derin sidechain benzeri pulse bas, parlak modern neon arpejler ve tropikal synthpop dokusu. |

### 3.3 Katman 2 — Gerçek `<audio>` Oynatıcı + Yerel MP3/OGG Yükleme + Canlı FFT Spektrum
- **Winamp 2.98 Arayüzü:** Koyu metalik Winamp gövdesi, yeşil LED zaman sayacı (`01:24`), kayan parça adı bandı, `Play / Pause / Stop / Prev / Next`, ses sürgüsü, oynatma konumu çubuğu ve **gerçek zamanlı `AnalyserNode` (16 bant FFT) spektrum görselleştirici** (yeşil → sarı → kırmızı piksel çubukları).
- **`+ Load MP3 / OGG` Butonu:** Kullanıcı kendi bilgisayarındaki gerçek MP3/OGG/WAV müziklerini (ör. kişisel GTA soundtrack dosyalarını) seçip tarayıcı içi `URL.createObjectURL` ile çalma listesine ekleyebilir; telifli hiçbir dosya repoya girmeden gerçek şarkılar Winamp spektrumuyla çalar! (Ayrıca ekip isterse telifsiz CC0 müzikleri de `material/audio/` altına koyabilir.)
- **Telefon Senkronizasyonu:** Çalan istasyon/şarkı Pocket Star telefonun **Dynamic Island** ve **Music** uygulamasında da canlı olarak görünür ve kontrol edilebilir.

---

## 4. Gelişmiş `Photo Viewer` (Çoklu Albüm, Konsept Çizimler, Bug Kareleri ve Duvar Kağıdı)

Şu anda `Photo viewer` yalnızca oyuncunun gezerek topladığı `state.day.cards` landmark kırpmalarını gösteriyor; keşif yapılmadan içi boş geliyor. Oysa repoda zaten yüksek kaliteli görseller mevcut (`material/art/scenes/*.png`, `material/art/pixel/*.png`, `material/art/rosie.png`).

### 4.1 4 Farklı Albüm
1. **Concept Art (`art/scenes/`):** `street2.png`, `lobby2.png`, `f1.png`–`f7.png`, `break.png` (oyundaki harika boyalı stüdyo ve kafe konsept illüstrasyonları — ilk açılıştan itibaren gezilebilir!).
2. **GTA Bug Captures (Prosedürel Canvas Ekran Görüntüleri):**
   - `SUP-208 · Dock 17 (RC-42)`: Mini haritada hedef pininin kayıp olduğu şehir görünümü.
   - `SUP-211 · Garage 18 (RC-42)`: Depo kapısında kırmızı `DELIVERY REJECTED` uyarısı.
   - `Harbor Rush Hour (RC-43 Profiler)`: `22 ms / 45 FPS` kırmızı bütçe aşımı grafiği vs `14 ms` normal trafik.
3. **Studio Landmarks:** Oyuncunun her katta `E` ile inceleyip açtığı kartpostallar (kilitsiz olanlar net, kilitliler `"Visit Floor X"` rozetli).
4. **Popstar Team & Café:** Rosie, Mina, Leo, Ada, Owen, June, Kai, Zoe, Sam portre kolajı ve dış cephe görselleri.

### 4.2 Fotoğraf Görüntüleyici Özellikleri
- **Alt Film Şeridi (Thumbnail Strip):** Albümdeki tüm görsellerin küçük önizlemeleri arasında tek tıkla geçiş.
- **Zoom (`Fit` / `100%` / `150%`) ve Slideshow (`▶`):** Otomatik slayt geçişi (`Reduced motion` altında devre dışı).
- **Tek Tıkla Duvar Kağıdı Yapma:** **`Set as PC Wallpaper`** ve **`Set as Phone Wallpaper`** butonları ile beğenilen herhangi bir görseli doğrudan masaüstünün veya iPhone'un duvar kağıdı yapma!

---

## 5. iPhone Benzeri `Pocket Star v2` (`iOS Experience`)

Mevcut v1 kabuğunu gerçek bir iPhone deneyimine yaklaştıran 4 temel yükseltme:

1. **Kilit Ekranı (Lock Screen):**
   - Telefon `P` ile açıldığında (isteğe bağlı veya ilk açılışta / kilit butonuna basıldığında) ince büyük dijital saat (`09:14`), tarih (`Day 01 · Popstar Games`), buzlu cam bildirim kartları (`Tess · Messages`, aktif görev kartı) ve altta Fener / Kamera ikonları görünür; **Swipe / Tap to Unlock** çubuğuyla Ana Ekrana geçilir (klavye kullanıcıları `Enter` ile anında açabilir, `check-explore.cjs` uyumu için hızlı geçiş korunur).
2. **Etkileşimli ve Genişleyen Dynamic Island:**
   - Üstteki siyah hap tıklandığında animasyonla genişler (`pill → expanded card`):
     - Müzik çalıyorsa: İstasyon adı, mini dalga formu ve **`⏮` `⏯` `⏭`** kontrolleri!
     - Okunmamış mesaj varsa: Tess'in mesaj önizlemesi ve doğrudan `Messages` açma butonu.
3. **Buzlu Cam Control Center:**
   - Sağ üstteki pil/5G göstergesine veya özel Control Center butonuna basınca yukarıdan buzlu cam kontrol paneli iner: `Popstar-5G` Wi-Fi, `Audio / Mute`, `Music` hızlı çalar, ses seviyesi, `Reduced Motion` ve `Large Text` geçişleri.
4. **Gerçekçi iOS Tasarım & Senkronize Uygulamalar:**
   - **Duvar Kağıdı Desteği:** Varsayılan derin iOS gradyanının yanında `Photo Viewer` / `Photos` üzerinden seçilen konsept art veya duvar kağıdı uygulanabilir.
   - **Sayfa Noktaları (`● ○`)** ve daha gerçekçi Apple-tarzı büyük başlıklar (**Large Navigation Titles**), kayan yeşil iOS toggle switch'ler (`input[type=checkbox]` görünümlü).
   - **Photos v2:** PC'deki 4 albümle senkronize (Concept Art + Bug Captures + Landmarks) ve **`Set as Wallpaper`** butonu.
   - **Music App:** PC'deki Winamp radyo istasyonları (`1986 Neon Coast`, `1992 West Grove`, `2008 Liberty Night`, `2026 Leonida Sunset` + Kat müzikleri) ile birebir senkronize modern iOS Now Playing ekranı.

---

## 6. Uygulama Yol Haritası ve Kısıtlar

| Faz | Kapsam | Dosyalar |
| --- | --- | --- |
| **Adım 1** | Çoklu sürüklenebilir Win98 pencere yöneticisi (`z-index`, aktif/pasif başlık, `_`/`□`/`×`, görev çubuğu sekmeleri) + duvar kağıdı seçici + gerçek **Visual Studio Code** (Activity Bar, Git Diff, Minimap, Problems/Terminal, Status Bar) | `pc.js`, `explore.css` |
| **Adım 2** | **Popstar Radio / Winamp 2.98**: 4 çok kanallı orijinal GTA-dönemi sentez radyo istasyonu + `<audio>` yerel MP3 yükleyici + canlı `AnalyserNode` FFT spektrum görselleştirici | `soundscape.js`, `pc.js`, `explore.css` |
| **Adım 3** | Gelişmiş **Photo Viewer** (`art/scenes/` Concept Art + prosedürel GTA Bug Captures + Film Şeridi + Zoom + Slideshow + PC/Phone Wallpaper atama) | `pc.js`, `phone.js`, `explore.js`, `explore.css` |
| **Adım 4** | **Pocket Star iPhone v2**: Kilit Ekranı, genişleyen **Dynamic Island**, buzlu cam **Control Center**, iOS **Music** & **Photos**, iOS toggle switch'ler | `phone.js`, `explore.js`, `explore.css` |

### Korunacak Kurallar ve Uyumluluk
- **Sunucusuz (`file://`) Çalışma:** Tüm sesler Web Audio veya kullanıcının kendi seçtiği yerel dosya (`Blob URL`) ile çalışır; harici sunucu ya da internet bağlantısı gerekmez.
- **Test ve Erişilebilirlik:** `1280×720` ve `800×450` çözünürlüklerde taşma olmayacak; `Reduced motion` açıkken spektrum animasyonu, scanline ve Dynamic Island geçişleri sadeleştirilecek; `check-studio.cjs`, `check-k6.cjs` ve mevcut `Session` kayıtları bozulmayacaktır.
