# Hata ve Birleştirme Çakışması Raporu (`main` · `fa0c4cb`)

Bu rapor, `main` dalının son halinde (`fa0c4cb`) yapılan statik tarama, sözdizimi denetimi ve kod incelemesi sonucunda tespit edilen birleştirme/entegrasyon çakışmaları ile çalışma zamanı, mekanik, çizim ve arayüz hatalarını belgelemektedir.

## Özet ve Temel Kontroller

- **Git çakışma işaretçileri (`<<<<<<<`, `=======`, `>>>>>>>`):** `0` bulgu (`*.pdf` ve `*.mp4` hariç tüm dosyalar tarandı).
- **JavaScript sözdizimi (`node --check material/*.js`):** 24 dosyanın tamamı (`actors.js`, `arcade.js`, `daily.js`, `evidence.js`, `explore.js`, `game.js`, `interiors.js`, `k1.js`, `k2-production.js`, `k2.js`, `k3.js`, `k4.js`, `k5.js`, `k6.js`, `learning.js`, `life.js`, `missions.js`, `office.js`, `render.js`, `scenario.js`, `session.js`, `simulation.js`, `soundscape.js`, `world.js`) sözdizimi açısından hatasız.
- **Görsel ve yazı tipi varlıkları (`material/art/`):** `render.js`, `actors.js`, `studio.css` ve `k6.css` tarafından referans verilen dosyalar (`art/pixel/*.png`, `art/portraits.png`, `art/new-team.png`, `art/staff.png`, `art/rosie.png`, `art/scenes/f6.png`, `art/popstar.ttf`) mevcut.
- **Ana bulgu:** Metin düzeyinde çözülmemiş Git conflict kalmamış olsa da, K1–K6 birimleri ve stüdyo sistemlerinin (`life.js`, `daily.js`, `explore.js`, `session.js`, `k6.js`) birleştirilmesinden kaynaklanan **anlamsal entegrasyon çakışmaları** ve **kod içi hatalar** mevcuttur.

---

## Bölüm 1 — Birleştirme ve Entegrasyon Çakışmaları (Merge & Integration Conflicts)

### 1. [Kritik] K6 birleştirmesi `check-office.cjs` testini ve Kat 1–6 lider tur görevlerini (`Office[1..6].task`) kırdı
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L617-L622), [office.js](file:///c:/dev/SENG440/material/office.js#L9-L48), [check-office.cjs](file:///c:/dev/SENG440/skills/seng440-testing/scripts/check-office.cjs#L65-L83)
- **Kök Neden:** K2 merge'ünde (`76bdf06`) Kat 6 boş olduğu için `check-office.cjs:66-83` Kat 6 lideri Zoe'nin "Evidence wall" tur görevine göre güncellenmişti. PR #2 (`fa0c4cb`) ile `k6.js` `Missions.units` içine Kat 6'yı kaydedince `game.js:617-622` (`!state.story && state.role && id===state.scene.floor && Missions.units.has(id)`) tetiklenmeye başladı.
- **Etki:** Kat 6'ya gidip Zoe ile konuşulduğunda `Office[6].task` tur görevi yerine K6 vakası başlıyor; `check-office.cjs:70-83` başarısız oluyor. Ayrıca Kat 1–6'nın tamamı artık `Missions.units` içinde kayıtlı olduğu için, henüz bir vaka kabul edilmemişken `Office[1..6].task` lider tur görevlerinin tamamı ulaşılmaz hale geliyor.
- **Önerilen Düzeltme:** `Office[1..6].task` tur görevleri ya ayrı bir etkileşim seçeneğiyle/vaka sonrası açılmalı ya da `check-office.cjs` boş kat varsayımı yerine Kat 7 (Sam / Bora) veya vaka öncesi/sonrası tur akışıyla uyumlu hale getirilmelidir.

### 2. [Yüksek] K1 dışındaki aktif vakalarda (K2, K4, K5, K6) kat lideri aktif vakanın üstüne tur görevi açabiliyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L91), [game.js](file:///c:/dev/SENG440/material/game.js#L363-L371)
- **Kök Neden:** `chat()` fonksiyonunda yalnızca K1 için özel koruma tanımlanmış (`const k1Active = state.story?.unit.floor===1 && !state.story.node.ending;`). `game.js:364` ve `game.js:371` (`canAsk`) yalnızca `k1Active` durumunu engelliyor.
- **Etki:** K2, K4, K5 veya K6 vakası aktifken (henüz `ending` aşamasına gelmeden) oyuncu kendi kat lideriyle veya başka bir kat lideriyle sohbet ettiğinde otomatik olarak `Office[floor].task` tur görevi başlatılabiliyor ya da `"Do you have a job for me?"` seçeneği açılıyor. `game.js:91` (`if (job) state.marker = ...`) aktif vaka işaretçisini tur görevi işaretçisiyle eziyor.
- **Önerilen Düzeltme:** `k1Active` yerine `const storyActive = state.story && !state.story.node.ending;` (veya aktif vakanın o kattaki lider/hedef ile çakışmasını kontrol eden genel bir koruma) kullanılmalıdır.

### 3. [Yüksek] HUD çakışması: `#game.station-left .quest` ile `#vitals` sol üstte üst üste biniyor
- **Konum:** [studio.css](file:///c:/dev/SENG440/material/studio.css#L67-L72), [studio.css](file:///c:/dev/SENG440/material/studio.css#L93), [studio.css](file:///c:/dev/SENG440/material/studio.css#L186), [game.js](file:///c:/dev/SENG440/material/game.js#L92)
- **Kök Neden:** `.low.left` sınıfında `#vitals` aşağı taşınıyor (`#game.low.left #vitals{top:auto;bottom:2cqw}`). Ancak `game.js:92` Rig 3 gibi sol alttaki istasyonlarda `.station-left` sınıfını eklediğinde `studio.css:186` `.quest` kutusunu `top:10cqw;bottom:auto` konumuna taşırken `#vitals` (`top:8.8cqw;left:1.8cqw`) yerinde kalıyor.
- **Etki:** K3'te Rig 3 sol altta hedeflendiğinde `#vitals` ile `.quest` kutusu sol üst köşede üst üste biniyor.
- **Önerilen Düzeltme:** `#game.station-left #vitals` için de alt/sağ konuma kaydırma veya `.quest` kutusunu `#vitals` altına (`top:12.5cqw` veya sağ alt) alan bir CSS kuralı eklenmelidir.

### 4. [Yüksek] Kafe ekonomi sistemi (`daily.js`) ile Lobi yan görevi (`office.js`) çelişiyor
- **Konum:** [office.js](file:///c:/dev/SENG440/material/office.js#L6-L7), [daily.js](file:///c:/dev/SENG440/material/daily.js#L8-L9), [game.js](file:///c:/dev/SENG440/material/game.js#L203-L207)
- **Kök Neden:** `office.js:7` içinde Ayla'nın yanıtı `"Today we have salad and cheese sandwiches. Lunch is free!"` diyor; oysa `daily.js` eklendikten sonra salata `6 cr`, peynirli sandviç `7 cr` oldu ve yetersiz kredide Rosie yemek vermiyor.
- **Etki:** Oyuncu Ayla'dan öğle yemeğinin ücretsiz olduğunu öğrenip kafeye gittiğinde kredi ödemek zorunda kalıyor.
- **Önerilen Düzeltme:** `office.js:7` metni güncel fiyatlarla (`6` / `7` credits) uyumlu hale getirilmelidir.

### 5. [Orta] `check-studio.cjs` birleştirme sonrası yalnızca K3 ve K4'ü yüklüyor (K1, K2, K5, K6 eksik)
- **Konum:** [check-studio.cjs](file:///c:/dev/SENG440/skills/seng440-testing/scripts/check-studio.cjs#L5-L8), [check-studio.cjs](file:///c:/dev/SENG440/skills/seng440-testing/scripts/check-studio.cjs#L68-L86), [world.js](file:///c:/dev/SENG440/material/world.js#L159), [check-k5.cjs](file:///c:/dev/SENG440/skills/seng440-testing/scripts/check-k5.cjs#L32-L36)
- **Kök Neden:** `check-studio.cjs` yalnızca `k3.js` ve `k4.js` dosyalarını `require` ediyor. K1 (`desk`), K2 (`production`, `chair:true`) ve K5 (`review`, `rig`, `chair:true`) istasyonları `Life.tick` hareketli NPC erişilebilirlik testine dahil edilmemiş.
- **Etki:** Kat 1, 2 ve 5 istasyonları ile `Life` NPC rotaları arasındaki olası yol blokajları `check-studio.cjs` tarafından yakalanamıyor. (Not: K2 ve K5 sandalyeli istasyonları mevcut `seat` hedefleriyle aynı `(x, y)` koordinatını paylaştığı için `world.js:159` önce `seat`'i döndürür; test bunu `check-k5.cjs:32-36` gibi sandalye üzerinden doğrulamalıdır.)
- **Önerilen Düzeltme:** `check-studio.cjs` içine `k1.js`, `k2-production.js`, `k5.js` ve `k6.js` dahil edilmeli, sandalyeli istasyonlar (`station.chair`) için eşleşen `seat` hedefi üzerinden erişilebilirlik kontrolü eklenmelidir.

### 6. [Orta] Birimler arası sürüm/zaman çizelgesi çelişkisi (`RC-43` Garage 18 sonucu)
- **Konum:** [k2-production.js](file:///c:/dev/SENG440/material/k2-production.js#L40-L44), [k2-production.js](file:///c:/dev/SENG440/material/k2-production.js#L78-L134), [k3.js](file:///c:/dev/SENG440/material/k3.js#L138-L146), [k4.js](file:///c:/dev/SENG440/material/k4.js#L48-L60), [k5.js](file:///c:/dev/SENG440/material/k5.js#L5-L60), [k6.js](file:///c:/dev/SENG440/material/k6.js#L14-L15)
- **Kök Neden:** Farklı dallarda geliştirilen vakalar `RC-43` ve `RC-44` hakkında farklı varsayımlar içeriyor:
  - K2, K3 ve K4'te `RC-43` hem harita pinini hem de Garage 18 depo teslimatını geçiriyor.
  - K5 ve K6'da `RC-43` yalnızca pini geri getiriyor, Garage 18 depoda hâlâ reddediliyor ve teslimat düzeltmesi `RC-44` ile geliyor.
- **Etki:** Oyuncu tüm birimleri oynadığında aynı `RC-43` derlemi için birbiriyle çelişen teknik gerçeklerle karşılaşıyor.
- **Önerilen Düzeltme:** Birimlerin paylaştığı `RC-42` / `RC-43` / `RC-44` anlatı zaman çizelgesinin ekipçe hizalanması veya birim içi varsayımların açıkça belirtilmesi önerilir.

### 7. [Düşük] `README.md` ve `okf/` kayıt tutarsızlıkları
- **Konum:** [README.md](file:///c:/dev/SENG440/README.md#L9), [README.md](file:///c:/dev/SENG440/README.md#L359), [README.md](file:///c:/dev/SENG440/README.md#L378-L399), [README.md](file:///c:/dev/SENG440/README.md#L413-L438), [registration.md](file:///c:/dev/SENG440/okf/registration.md#L24-L31), [declarations.md](file:///c:/dev/SENG440/okf/declarations.md#L44-L48)
- **Detaylar:**
  - `README.md:9` proje durum özetinde K1–K5'i sayıyor, oynanabilir K6'yı listelemiyor.
  - `README.md:359` hâlâ `"K1–K5 records"` ve `"team floors without a case"` ifadelerini kullanıyor.
  - `README.md:378-399` `"The first four use Node alone"` deyip 5 Node komutu (`check-k1`..`check-k5`) listeliyor; `check-studio.cjs`, `check-k6.cjs` ve `--k6` eksik.
  - `README.md:413-438` dosya tablosunda `k1.js`, `k3.js`, `k4.js`, `k5.js`, `k6.js`, `evidence.js`, `k6.html`, `k6.css` ve `explore.css` yer almıyor; eski önizleme dosyası [k2.js](file:///c:/dev/SENG440/material/k2.js) ile aktif [k2-production.js](file:///c:/dev/SENG440/material/k2-production.js) yan yana duruyor.
  - `okf/registration.md:24-31` içinde K3 ve K5 sahipleri boş; `okf/declarations.md:44-48` katkı tablosunda yalnızca iki üye yer alıyor.

---

## Bölüm 2 — Çalışma Zamanı, Mekanik, Çizim ve UI Hataları (Bugs)

### 8. [Yüksek] `actors.js:326` geçersiz renk anahtarı (`'#7af4eb'`) — Boşta telefon ekranı siyah/boş çiziliyor
- **Konum:** [actors.js](file:///c:/dev/SENG440/material/actors.js#L174-L177), [actors.js](file:///c:/dev/SENG440/material/actors.js#L325-L326)
- **Kök Neden:** `rect(color, x, y, w, t)` yardımcısı `ctx.fillStyle = colors[color];` ataması yapıyor. `pose==='phone'` durumunda `rect(call?'p':'#7af4eb', x+1, y+1, 3, 5);` çağrılıyor, ancak `'#7af4eb'` `colors` sözlüğünde tanımlı değil (`undefined`). Canvas `fillStyle` geçersiz değeri yoksayıp bir önceki satırdaki `#` (`#291d3c`) renginde kalıyor.
- **Etki:** Oyuncu boşta telefonuna bakarken (`pose==='phone'`) telefon ekranı turkuaz yerine gövdeyle aynı koyu renkte çiziliyor.
- **Önerilen Düzeltme:** `'#7af4eb'` rengi `colors` haritasına bir anahtar olarak eklenmeli veya `pose==='phone'` için mevcut renk anahtarlarından biri (örn. `'B'` tanımlanıp) kullanılmalıdır.

### 9. [Orta] Sıfır sesle (`volume === 0`) başlayan oturumda Ayarlar'dan ses açılınca `AudioContext` oluşmuyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L18-L33), [game.js](file:///c:/dev/SENG440/material/game.js#L35-L49), [game.js](file:///c:/dev/SENG440/material/game.js#L281), [game.js](file:///c:/dev/SENG440/material/game.js#L670-L676), [soundscape.js](file:///c:/dev/SENG440/material/soundscape.js#L45)
- **Kök Neden:** `show()` içinde `button.onclick = ()=>{ chime(640); action(); };` önce `chime(640)` çağırıyor. Eğer oturum `volume === 0` (veya `sound === false`) ile başladıysa ve oyuncu Ayarlar'dan sesi `25%`/`50%`/`75%`/`100%` yapsa bile `chime(640)` eski ayarlarla çalışıp `audio ??= new AudioContext()` satırına girmeden dönüyor.
- **Etki:** Ayarlar'dan ses açılıp `Esc` ile oyuna dönüldüğünde `audio` hâlâ `undefined` olduğu için oyuncu başka bir etkileşim tuşuna basana kadar müzik, ortam sesi ve ayak sesi başlamıyor.
- **Önerilen Düzeltme:** `action()` sonrası ses açıldıysa `AudioContext` başlatılmalı veya `button.onclick` içinde `action()` önce çalıştırılıp sonra ses/chime tetiklenmelidir (veya ses açma seçeneğinde `chime` çağrılmalıdır).

### 10. [Orta] K6 Değerlendirme ekranında (`evidence.js`) kapsam/kanıt değiştirip geri dönünce `draft` tam sıfırlanmıyor
- **Konum:** [evidence.js](file:///c:/dev/SENG440/material/evidence.js#L460-L465), [evidence.js](file:///c:/dev/SENG440/material/evidence.js#L493-L507)
- **Kök Neden:** `createAssessment` dönüş fonksiyonunda `previousPacket !== snapshot` olduğunda yalnızca `item.grade = ''` ve `field('level').value = ''` sıfırlanıyor. `draft.ratings[id].evidence`, `draft.level` ve `draft.firstLevel` (`??=`) eski değerlerini koruyor.
- **Etki:** Kullanıcı `Taxi 04` (`E6-8`) ekleyip veya kapsamı değiştirip değerlendirmeye döndüğünde, ilk adımda `E6-8` seçili olan bir pratik `RC-42` kapsamı için uyumsuz kanıtla kalabiliyor ya da `firstLevel` daha önceki denemeden kaldığı için güncellenmiyor.
- **Önerilen Düzeltme:** Paket veya kapsam değiştiğinde (`previousPacket !== snapshot`), geçersiz kalan `evidence` alanları temizlenmeli ve `draft.level` / `draft.firstLevel` sıfırlanmalıdır.

### 11. [Orta] Mini-haritaya (`#mini`) tıklayıp `Esc`/`×` ile kapatınca oyuna dönmek yerine Telefon menüsü açılıyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L232), [game.js](file:///c:/dev/SENG440/material/game.js#L640), [explore.js](file:///c:/dev/SENG440/material/explore.js#L76-L84)
- **Kök Neden:** `game.js:640` doğrudan `$('mini').onclick = extras.atlas;` ataması yapıyor. `explore.js:76-80` içindeki `atlas()` fonksiyonu `screen(...)` çağrısına `parent` olarak her zaman `phone` veriyor (`back = phone`).
- **Etki:** Oyuncu mini-haritayı tıklayıp büyüttüğünde `Esc` veya `×` ile kapatmak isterse oyuna dönmek yerine Telefon (`Pocket Star`) menüsü açılıyor.
- **Önerilen Düzeltme:** `atlas(parent=phone)` parametreli hale getirilip `$('mini').onclick = ()=>extras.atlas(null)` yapılmalıdır.

### 12. [Orta] Butonsuz panellerde (`book`, `guide`, `people`) `ArrowRight`/`D` aşağı yerine yukarı kaydırıyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L777) (krş. [game.js](file:///c:/dev/SENG440/material/game.js#L764))
- **Kök Neden:** `game.js:764` içinde `key==='ArrowDown'||key==='ArrowRight'?48:-48` kontrolü yapılırken, `game.js:777` içinde `panel.scrollBy(0, key==='ArrowDown'?48:-48)` yazılmış; `ArrowRight` durumu unutulmuş.
- **Etki:** Defter (`book`), kat rehberi (`guide`) veya kişiler (`people`) gibi butonsuz/kaydırmalı panellerde `ArrowRight` (veya `D`) tuşuna basıldığında panel aşağı yerine yukarı kayıyor.
- **Önerilen Düzeltme:** `game.js:777` satırı `key==='ArrowDown'||key==='ArrowRight'?48:-48` olarak güncellenmelidir.

### 13. [Orta] Aktif vaka hedefindeki (`node.at`) yardımcı NPC ile önceden yan görev alındıysa teslim bloke oluyor ve `state.marker` eziliyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L88-L91), [game.js](file:///c:/dev/SENG440/material/game.js#L565-L573)
- **Kök Neden:** `game.js:565` yalnızca `node?.ending` olduğunda yan görev teslimine izin veriyor (`if (node?.ending && currentJob()?.back && target.id===currentJob().owner) return smallJob(target.id);`). `node` aktifken `node.at===target.id` kontrolü (`game.js:566`) yan görevden önce çalışıyor. Ayrıca `game.js:91` (`if (job) state.marker = ...`) aktif vaka varken bile işaretçiyi yan göreve çeviriyor.
- **Etki:** Örn. oyuncu önce bir yardımcı NPC'den yan görev alıp sonra aynı NPC'nin aktif vaka adımıyla (`node.at`) karşılaşırsa yan görev teslimi vaka sonuna kadar kilitleniyor ve altın işaretçi yanlış hedefi gösteriyor.
- **Önerilen Düzeltme:** Aktif vaka varken işaretçi önceliği netleştirilmeli (vaka adımı ile yan görev çakışıyorsa yan görev diyalogu veya seçenek sunulmalıdır).

### 14. [Düşük] Ana menüde kafe/WC kaydı ham iç adla (`cafe` / `restroom`) gösteriliyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L709) (krş. [game.js](file:///c:/dev/SENG440/material/game.js#L80))
- **Kök Neden:** HUD'da `scene.breakRoom==='cafe'?'Café':scene.breakRoom?'WC':floors[floor]` kullanılırken, `mainMenu()` içindeki özet metni doğrudan `saved.scene.breakRoom` değerini (`cafe` veya `restroom`) yazdırıyor.
- **Önerilen Düzeltme:** Ana menü özeti de `Café` / `WC` biçimini kullanmalıdır.

### 15. [Düşük] K6'da `hint(node)` fonksiyonu, ziyaretçi uyarısı ve `data.name` selamlaması eksik
- **Konum:** [k6.js](file:///c:/dev/SENG440/material/k6.js#L189-L212) (krş. [k1.js](file:///c:/dev/SENG440/material/k1.js#L99), [k1.js](file:///c:/dev/SENG440/material/k1.js#L170-L176))
- **Detaylar:** `k6.js` diğer birimlerin aksine `hint(node)` tanımlamıyor (yön sorulduğunda `directions()` varsayılan metne düşüyor); `offer` sahnesinde `data.name` selamlaması ve QA dışındaki rozetler için ziyaretçi bilgilendirmesi yer almıyor.

### 16. [Düşük] K1, K3 ve K5 `hint()` metinlerinde etkileşim tuşu `'E'` sabitlenmiş
- **Konum:** [k1.js](file:///c:/dev/SENG440/material/k1.js#L173), [k3.js](file:///c:/dev/SENG440/material/k3.js#L190), [k5.js](file:///c:/dev/SENG440/material/k5.js#L237-L238) (krş. [game.js](file:///c:/dev/SENG440/material/game.js#L311), [game.js](file:///c:/dev/SENG440/material/game.js#L455))
- **Detaylar:** Ayarlar'dan etkileşim tuşu `Q` olarak değiştirilse bile K1, K3 ve K5 ipuçları `"press E"` demeye devam ediyor.

### 17. [Düşük] Dokunmatik ekran CSS kuralında (`pointer:coarse`) `#bag kbd` gizlenmemiş
- **Konum:** [studio.css](file:///c:/dev/SENG440/material/studio.css#L146), [explore.css](file:///c:/dev/SENG440/material/explore.css#L37)
- **Detaylar:** `@media (pointer:coarse)` içinde `#hint`, `#book kbd` ve `#phone kbd` gizlenirken `#bag kbd` unutulmuş.

### 18. [Düşük] Star Hopper (`arcade`) modunda `E`/`Enter`/`W`/`S` tuşları panel buton odağına düşüyor
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L737-L741), [game.js](file:///c:/dev/SENG440/material/game.js#L754-L778)
- **Detaylar:** `mode==='arcade'` yalnızca `' '`, `ArrowLeft` ve `ArrowRight` tuşlarını yakalıyor; diğer tuşlar `if (panel.open)` bloğuna geçip `W`/`S`/`Enter`/`E` ile buton odağını değiştirebiliyor veya odaklanan `Pause`/`Left`/`Right` butonunu tetikleyebiliyor.

### 19. [Düşük] `game.js:715-720` `e.key` tabanlı tuş eşlemesi Türkçe CapsLock / Latin dışı klavyelerde hassas
- **Konum:** [game.js](file:///c:/dev/SENG440/material/game.js#L715-L720)
- **Detaylar:** `e.key.toUpperCase()` Türkçe sistemlerde küçük `i` harfini `'İ'` olarak büyüttüğünden `IJKL` düzeninde `i` tuşu eşleşmeyebilir; `e.code` tabanlı kontrol daha kararlı olacaktır.

### 20. [Düşük] Savunmacı kontroller (`explore.js:150` ve `game.js:249, 771`)
- **Konum:** [explore.js](file:///c:/dev/SENG440/material/explore.js#L150), [game.js](file:///c:/dev/SENG440/material/game.js#L249), [game.js](file:///c:/dev/SENG440/material/game.js#L771)
- **Detaylar:** `explore.js:150` `indexOf(t)` sonucu `-1` olursa son elemanı silebilir; `game.js:249` ve `771` içinde `document.activeElement` null kontrolü (`?.`) eksiktir.

---

## Bölüm 3 — Yeni Branch İçin Önerilen Düzeltme Öncelik Sırası

1. **Kritik (Test & Entegrasyon Blokerleri):**
   - Madde 1: K6 ve `Office[1..6].task` / `check-office.cjs` çakışmasını çözmek.
2. **Yüksek (Görsel, Ekonomi ve Vaka Çakışmaları):**
   - Madde 2: `game.js` içinde `k1Active` yerine tüm aktif vakaları kapsayan koruma koymak.
   - Madde 3: `studio.css` içinde `.station-left` ile `#vitals` çakışmasını gidermek.
   - Madde 4: `office.js` içindeki Ayla'nın öğle yemeği diyalogunu `daily.js` fiyatlarıyla hizalamak.
   - Madde 8: `actors.js:326` geçersiz renk anahtarını düzeltmek.
3. **Orta (Oynanış Akışı, Ses, Kayıt ve Test Kapsamı):**
   - Madde 5: `check-studio.cjs` içine K1, K2, K5 ve K6 birimlerini eklemek.
   - Madde 9: `game.js` sıfır sesle açılış sonrası `AudioContext` oluşmamasını düzeltmek.
   - Madde 10: `evidence.js` kapsam/kanıt değişiminde `draft` alanlarını temizlemek.
   - Madde 11: `explore.js` / `game.js` mini-harita (`#mini`) kapatma dönüşünü düzeltmek.
   - Madde 12: `game.js:777` `ArrowRight` kaydırma yönünü düzeltmek.
   - Madde 13: Yan görev / aktif vaka hedef çakışmasını çözmek.
   - Madde 6: Birimler arası `RC-43` / `RC-44` tutarlılığını ekip kararıyla hizalamak.
4. **Düşük (Dokümantasyon ve Cila):**
   - Madde 7, 14, 15, 16, 17, 18, 19, 20.

---

## Bölüm 4 — Uygulanan Düzeltmelerin Durumu (`fix/post-merge-bugs`)

- **Düzeltilen maddeler (18/20):** Madde 1–5, Madde 7'nin `README.md` kısmı ve Madde 8–20 `fix/post-merge-bugs` dalında düzeltildi.
- **Doğrulanan kontroller:** Düzenlenen 9 JS dosyasında `node --check` geçti; 7 saf Node testi (`check-studio.cjs`, `check-k1.cjs`, `check-k2.cjs`, `check-k3.cjs`, `check-k4.cjs`, `check-k5.cjs`, `check-k6.cjs`) eksiksiz geçti.
- **Kalan tarayıcı doğrulaması:** Bu ortamda `playwright` kurulu olmadığı için `node skills/seng440-testing/scripts/check-browser.cjs material/index.html --office` tarayıcı testi çalıştırılamadı; Playwright kurulu bir ortamda çalıştırılmalıdır.

### Ekip Kararına Bırakılan Maddeler (Açık Notlar)

1. **Açık Ekip Kararı 1 (Madde 6 — `RC-43` / `RC-44` anlatı zaman çizelgesi):** K2, K3 ve K4'te `RC-43` Garage 18 teslimatını geçirirken, K5 ve K6'da `RC-43` yalnızca pini düzeltiyor, Garage 18 depoda reddediliyor ve `RC-44` gerekiyor. Ortak release toplantısı öncesi ekipçe tek bir zaman çizelgesinde uzlaşılmalı.
2. **Açık Ekip Kararı 2 (Madde 7 — `okf/` ekip kayıtları):** [registration.md](file:///c:/dev/SENG440/okf/registration.md) (K3 ve K5 sahipleri) ve [declarations.md](file:///c:/dev/SENG440/okf/declarations.md) (katkı tablosundaki eksik ekip üyeleri) ilgili üyelerce doldurulmalı.
