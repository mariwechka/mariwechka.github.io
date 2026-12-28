import {addEditorial} from './editorial-translations.js';
const labels=`
Shop|Магазин|Mağaza
Collections|Коллекции|Kolleksiyalar
Expedition|Экспедиция|Ekspedisiya
Terrain Explorer|Исследователь рельефа|Relyef tədqiqatçısı
Weather Lab|Лаборатория погоды|Hava laboratoriyası
Equipment Builder|Конструктор снаряжения|Avadanlıq tərtibçisi
Material Technology|Технологии материалов|Material texnologiyası
Field Journal|Полевой журнал|Sahə jurnalı
About|О бренде|Brend haqqında
Contact|Контакты|Əlaqə
Favorites|Избранное|Seçilmişlər
Shopping Bag|Корзина|Səbət
Beyond the|За пределами|Hüdudlarından
Known.|Известного.|Kənarda.
Beyond the Known.|За пределами известного.|Məlum olanın hüdudlarından kənarda.
Engineered for the unpredictable.|Создано для непредсказуемых условий.|Gözlənilməz şərait üçün hazırlanıb.
Built for the places without names.|Создано для мест без названия.|Adsız məkanlar üçün yaradılıb.
Explore the Collection|Смотреть коллекцию|Kolleksiyaya bax
Begin the Expedition|Начать экспедицию|Ekspedisiyaya başla
Scroll to explore|Прокрутите, чтобы исследовать|Araşdırmaq üçün sürüşdürün
Simulated field data|Параметры симуляции|Simulyasiya göstəriciləri
Altitude|Высота|Hündürlük
Temperature|Температура|Temperatur
Wind speed|Скорость ветра|Küləyin sürəti
Terrain type|Тип местности|Ərazi növü
Alpine Series|Горная серия|Alp seriyası
Terrain Series|Походная серия|Yürüş seriyası
Arid Series|Пустынная серия|Səhra seriyası
Basecamp Series|Лагерная серия|Düşərgə seriyası
Explore by terrain.|Снаряжение по зонам.|Əraziyə görə araşdır.
All Collections|Все коллекции|Bütün kolleksiyalar
Enter the Expedition|В экспедицию|Ekspedisiyaya keç
Change the conditions.|Измените условия.|Şəraiti dəyiş.
Open Weather Lab|Открыть лабораторию|Laboratoriyanı aç
Equipment|Снаряжение|Avadanlıq
Explore|Исследовать|Araşdır
Studio|Студия|Studiya
Motion on|Анимация включена|Animasiya aktivdir
Motion off|Анимация выключена|Animasiya söndürülüb
Shop the field.|Магазин снаряжения.|Sahə avadanlığı.
Search equipment|Поиск снаряжения|Avadanlıq axtar
All categories|Все категории|Bütün kateqoriyalar
All colors|Все цвета|Bütün rənglər
Max price $|Макс. цена $|Maks. qiymət $
Featured|Рекомендуемые|Seçilənlər
Price ↑|Цена ↑|Qiymət ↑
Price ↓|Цена ↓|Qiymət ↓
Name|Имя|Ad
Quick view|Быстрый просмотр|Sürətli baxış
Full details|Подробнее|Ətraflı
No products found.|Товары не найдены.|Məhsul tapılmadı.
Apparel|Одежда|Geyim
Footwear|Обувь|Ayaqqabı
Packs|Рюкзаки и сумки|Çantalar
Camp|Лагерь|Düşərgə
Color|Цвет|Rəng
Size|Размер|Ölçü
One size|Единый размер|Tək ölçü
Expedition Orange|Экспедиционный оранжевый|Ekspedisiya narıncısı
Basalt Black|Базальтовый чёрный|Bazalt qarası
Forest Green|Лесной зелёный|Meşə yaşılı
Ice Blue|Ледяной голубой|Buz mavisi
Add to Bag|В корзину|Səbətə əlavə et
Added to bag.|Добавлено в корзину.|Səbətə əlavə edildi.
Compare.|Сравнение.|Müqayisə.
Compare|Сравнить|Müqayisə et
Remove|Удалить|Sil
Favorite|В избранное|Seçilmişlərə əlavə et
Full view|Общий вид|Tam görünüş
Detail crop|Деталь крупным планом|Detala bax
3D model|3D-модель|3D model
Woven|Ткань|Toxunmuş
Coated|С покрытием|Örtüklü
Lining|Подкладка|Astar
Exploded view|Покомпонентный вид|Hissələr üzrə görünüş
Assembled|В сборе|Yığılmış
Construction point|Элемент конструкции|Konstruksiya nöqtəsi
Outer material|Внешний материал|Xarici material
Reinforcement|Усиление|Möhkəmləndirmə
Inner lining|Внутренняя подкладка|Daxili astar
Concept weight|Концептуальный вес|Konsept çəkisi
Materials|Материалы|Materiallar
Use|Применение|İstifadə
Related equipment.|Сопутствующее снаряжение.|Əlaqəli avadanlıq.
The Forest|Лес|Meşə
The Desert|Пустыня|Səhra
The Highlands|Нагорье|Yayla
The Glacier|Ледник|Buzlaq
The Summit|Вершина|Zirvə
Traverse.|Маршрут.|Marşrut.
Next chapter|Следующая глава|Növbəti fəsil
Display mode|Режим отображения|Göstəriş rejimi
Satellite|Спутник|Peyk
Topographic|Топография|Topoqrafik
Wireframe|Каркас|Məftil karkas
Cinematic|Кинематографичный|Kinematoqrafik
Elevation|Высотная карта|Hündürlük xəritəsi
Terrain zone|Природная зона|Ərazi zonası
Time of day|Время суток|Sutkanın vaxtı
Fog density|Плотность тумана|Duman sıxlığı
Conditions|Условия|Şərait
Clear|Ясно|Aydın
Rain|Дождь|Yağış
Wind|Ветер|Külək
Snow|Снег|Qar
Extreme|Экстремальный|Ekstremal
Dust|Пыль|Toz
Pan left|Панорама влево|Sola sürüşdür
Pan right|Панорама вправо|Sağa sürüşdür
Rain intensity|Интенсивность дождя|Yağışın intensivliyi
Snow intensity|Интенсивность снегопада|Qarın intensivliyi
Wind direction (°)|Направление ветра (°)|Küləyin istiqaməti (°)
Temperature (°C)|Температура (°C)|Temperatur (°C)
Lighting|Освещение|İşıqlandırma
Environment|Среда|Mühit
Trip|Поездка|Səfər
Forest Trek|Лесной поход|Meşə yürüşü
Desert Expedition|Пустынная экспедиция|Səhra ekspedisiyası
Alpine Adventure|Горный маршрут|Alp macərası
Weekend Camping|Кемпинг выходного дня|Həftəsonu düşərgəsi
Multi-Day Hiking|Многодневный поход|Çoxgünlük yürüş
Backpack|Рюкзак|Bel çantası
Save kit|Сохранить набор|Dəsti saxla
Kit saved.|Набор сохранён.|Dəst saxlandı.
Export checklist|Экспорт списка|Siyahını ixrac et
Share configuration|Поделиться набором|Konfiqurasiyanı paylaş
Add kit to bag|Набор в корзину|Dəsti səbətə əlavə et
Recommended equipment|Рекомендуемое снаряжение|Tövsiyə olunan avadanlıq
Add item|Добавить предмет|Əşya əlavə et
Contents|Содержимое|Tərkib
Magnification|Увеличение|Böyütmə
Water|Вода|Su
Air|Воздух|Hava
Heat|Тепло|İstilik
Field notes.|Полевые заметки.|Sahə qeydləri.
Back to the Journal|Вернуться в журнал|Jurnala qayıt
Movement first.|Движение прежде всего.|Əvvəlcə hərəkət.
Explore materials|Изучить материалы|Materialları araşdır
Your bag is empty.|Ваша корзина пуста.|Səbətiniz boşdur.
Order summary|Сводка заказа|Sifariş xülasəsi
Subtotal|Подытог|Aralıq cəm
Total|Итого|Cəmi
Demo promo code|Демо-промокод|Demo promo kodu
Apply code|Применить код|Kodu tətbiq et
Browse the shop|Перейти в магазин|Mağazaya keç
Checkout|Оформление заказа|Sifarişin rəsmiləşdirilməsi
Full name|Полное имя|Tam ad
Email|Эл. почта|E-poçt
Street address|Улица и дом|Küçə ünvanı
City|Город|Şəhər
Postal code|Почтовый индекс|Poçt indeksi
Country|Страна|Ölkə
Review order|Проверить заказ|Sifarişi nəzərdən keçir
Edit details|Изменить данные|Məlumatı dəyiş
Place demo order|Разместить демо-заказ|Demo sifariş ver
Order confirmed.|Заказ подтверждён.|Sifariş təsdiqləndi.
Return to Shop|Вернуться в магазин|Mağazaya qayıt
Message|Сообщение|Mesaj
Save demo message|Сохранить демо-сообщение|Demo mesajı saxla
Demo message saved on this device.|Демо-сообщение сохранено на устройстве.|Demo mesaj bu cihazda saxlandı.
Skip Intro|Пропустить вступление|Girişi ötür
You’ve gone OFFGRID.|Вы вышли за пределы карты.|Xəritədən kənara çıxdınız.
Return to Basecamp|Вернуться в базовый лагерь|Baza düşərgəsinə qayıt
Hardshell Jacket|Штормовая куртка|Sərt qabıqlı gödəkçə
Insulated Jacket|Утеплённая куртка|İstilik izolyasiyalı gödəkçə
Rain Jacket|Дождевик|Yağış gödəkçəsi
Technical Trousers|Технические брюки|Texniki şalvar
Base Layer|Базовый слой|Baza qatı
Hiking Boots|Походные ботинки|Yürüş çəkmələri
Daypack|Дневной рюкзак|Gündəlik bel çantası
Tent|Палатка|Çadır
Sleeping Bag|Спальный мешок|Yataq tulumu
Camping Lantern|Кемпинговый фонарь|Düşərgə fənəri
Technical Gloves|Технические перчатки|Texniki əlcəklər
Water Bottle|Бутылка для воды|Su qabı
Trekking Poles|Треккинговые палки|Yürüş çubuqları
Modular Equipment Bag|Модульная сумка|Modul avadanlıq çantası
Technical apparel and expedition equipment, organised by terrain.|Техническая одежда и экспедиционное снаряжение для разных типов местности.|Əraziyə görə qruplaşdırılmış texniki geyim və ekspedisiya avadanlığı.
Four equipment systems, each shaped by a different environment.|Четыре системы снаряжения для разных природных условий.|Fərqli təbii mühitlər üçün dörd avadanlıq sistemi.
An interactive survey of fictional landscapes. For visual exploration only.|Интерактивный обзор вымышленных ландшафтов для визуального исследования.|Uydurma mənzərələrin interaktiv icmalı. Yalnız vizual tədqiqat üçün.
Observe a concept shell in simulated weather. Visual demonstration only.|Посмотрите на концептуальную куртку в симулированной погоде. Художественная демонстрация.|Simulyasiya olunmuş havada konsept gödəkçəyə baxın. Yalnız vizual nümayişdir.
Assemble a concept loadout. Recommendations are illustrative and do not assess expedition readiness.|Соберите демонстрационный набор. Рекомендации служат примером и не оценивают готовность к экспедиции.|Konsept dəsti yığın. Tövsiyələr nümunədir və ekspedisiyaya hazırlığı qiymətləndirmir.
Explore six construction systems at progressively smaller scales.|Изучите шесть конструкций материалов на разных масштабах.|Altı konstruksiya sistemini müxtəlif miqyaslarda araşdırın.
Stories from the field and the workshop.|Истории из экспедиций и мастерской.|Sahədən və emalatxanadan hekayələr.
Demo order. Payment details are not collected.|Демонстрационный заказ без сбора платёжных данных.|Demo sifarişdir. Ödəniş məlumatı toplanmır.
Send a note to the fictional OFFGRID studio.|Напишите в вымышленную студию OFFGRID.|Uydurma OFFGRID studiyasına mesaj yazın.
Drag to orbit · Scroll to zoom with Shift|Перетаскивание вращает · Shift и прокрутка приближают|Fırlatmaq üçün sürüklə · Yaxınlaşdırmaq üçün Shift ilə sürüşdür
Follow the valley as the canopy closes overhead.|Спуститесь по долине под смыкающиеся кроны.|Ağac çətirləri üstə bağlanarkən vadini izləyin.
Cross the dunes while the shadows still mark the ridges.|Пересеките дюны, пока тени очерчивают гребни.|Kölgələr təpələri hələ göstərərkən qum təpələrini keçin.
Trace the open ridgeline as clouds skim the rock.|Пройдите по открытому гребню среди облаков.|Buludlar qayanı süpürərkən açıq silsiləni izləyin.
Enter a basin of blue ice and drifting snow.|Войдите в чашу голубого льда и снежных вихрей.|Mavi buz və sovrulan qar hövzəsinə daxil olun.
Rise above the clouds into the first light.|Поднимитесь над облаками к первому свету.|Buludlardan yuxarı qalxıb ilk işığa çatın.
Ice, altitude and exposed ridgelines.|Лёд, высота и открытые гребни.|Buz, yüksəklik və açıq silsilələr.
Long miles under a living canopy.|Долгие переходы под живым пологом леса.|Canlı meşə örtüyü altında uzun yürüşlər.
Dry air, shifting sand and open horizons.|Сухой воздух, подвижные пески и открытый горизонт.|Quru hava, dəyişkən qum və açıq üfüqlər.
A place to stop when the light goes.|Место для остановки с наступлением темноты.|İşıq çəkiləndə dayanmaq üçün yer.
Ripstop Fabric|Ткань рипстоп|Ripstop parça
Technical Membranes|Технические мембраны|Texniki membranlar
Synthetic Insulation|Синтетический утеплитель|Sintetik izolyasiya
Reinforced Nylon|Усиленный нейлон|Möhkəmləndirilmiş neylon
Breathable Mesh|Дышащая сетка|Nəfəs alan tor
Protective Coatings|Защитные покрытия|Qoruyucu örtüklər
`;
const dictionary=new Map(labels.trim().split('\n').map(row=>{const [en,ru,az]=row.split('|');return [en.toLowerCase(),{ru,az}];}));
addEditorial(dictionary);
export function translate(root,lang){
 if(lang==='en')return;
 function phrase(original){
  const trimmed=original.trim();if(!trimmed)return original;
  const simple=dictionary.get(trimmed.toLowerCase());
  if(simple)return original.replace(trimmed,simple[lang]);
  const usage=trimmed.match(/^A concept for (.+)\. Specifications and materials are illustrative\.$/);
  if(usage){
   const condition=dictionary.get(usage[1].toLowerCase())?.[lang]||usage[1];
   return lang==='ru'?`Концептуальное применение: ${condition}. Характеристики и материалы приведены для иллюстрации.`:`Konsept tətbiqi: ${condition}. Texniki göstəricilər və materiallar nümunə üçündür.`;
  }
  const counter=trimmed.match(/^Compare (\(\d+\))$/);if(counter)return dictionary.get('compare')[lang]+' '+counter[1];
  return original;
 }
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;
 while(node=walker.nextNode()){if(node.parentElement?.closest('svg,script,style'))continue;node.nodeValue=phrase(node.nodeValue);}
 for(const el of root.querySelectorAll('[placeholder],[aria-label]'))for(const key of ['placeholder','aria-label'])if(el.hasAttribute(key))el.setAttribute(key,phrase(el.getAttribute(key)));
}
const additional=`
Ripstop shell and technical membrane|Оболочка рипстоп и техническая мембрана|Ripstop örtük və texniki membran
Synthetic insulation and woven liner|Синтетический утеплитель и тканая подкладка|Sintetik izolyasiya və toxunmuş astar
Coated nylon and breathable mesh|Нейлон с покрытием и дышащая сетка|Örtüklü neylon və nəfəs alan tor
Reinforced stretch nylon|Усиленный эластичный нейлон|Möhkəmləndirilmiş elastik neylon
Synthetic jersey with mesh panels|Синтетический трикотаж с сетчатыми вставками|Tor panelli sintetik trikotaj
Reinforced textile and rubber outsole|Усиленный текстиль и резиновая подошва|Möhkəmləndirilmiş parça və rezin altlıq
Ripstop nylon with reinforced base|Нейлон рипстоп с усиленным дном|Möhkəmləndirilmiş oturacaqlı ripstop neylon
Reinforced nylon and foam back panel|Усиленный нейлон и спинка из пеноматериала|Möhkəmləndirilmiş neylon və köpük arxa paneli
Lightweight ripstop and mesh|Лёгкий рипстоп и сетка|Yüngül ripstop və tor
Coated ripstop fly and alloy poles|Тент из рипстопа с покрытием и алюминиевые дуги|Örtüklü ripstop örtük və ərinti dirəklər
Synthetic insulation and ripstop|Синтетический утеплитель и рипстоп|Sintetik izolyasiya və ripstop
Aluminium and translucent polymer|Алюминий и полупрозрачный полимер|Alüminium və yarımşəffaf polimer
Synthetic insulation and reinforced palms|Синтетический утеплитель и усиленные ладони|Sintetik izolyasiya və möhkəmləndirilmiş ovuc hissəsi
Stainless steel and silicone gasket|Нержавеющая сталь и силиконовое уплотнение|Paslanmayan polad və silikon halqa
Aluminium shafts and cork grips|Алюминиевые трубки и пробковые рукоятки|Alüminium gövdə və mantar tutacaqlar
Coated nylon and reinforced webbing|Нейлон с покрытием и усиленные стропы|Örtüklü neylon və möhkəmləndirilmiş qayışlar
Exposed ridges and wet approaches|Открытые гребни и сырые подходы|Açıq silsilələr və nəm yanaşmalar
Cold starts and stationary breaks|Холодные старты и остановки|Soyuq başlanğıclar və hərəkətsiz fasilələr
Wet forest trails|Влажные лесные тропы|Nəm meşə cığırları
Dry and rocky approaches|Сухие и каменистые подходы|Quru və qayalı yanaşmalar
Layering in variable conditions|Многослойная одежда в переменных условиях|Dəyişkən şəraitdə qatlı geyim
Rocky trails and long approaches|Каменистые тропы и долгие подходы|Qayalı cığırlar və uzun yanaşmalar
Overnight alpine routes|Горные маршруты с ночёвкой|Gecələməli dağ marşrutları
Multi-day trips with bulky gear|Многодневные походы с объёмным снаряжением|Həcmli avadanlıqla çoxgünlük səfərlər
Day hikes and short approaches|Однодневные походы и короткие подходы|Birgünlük yürüşlər və qısa yanaşmalar
Two-person camps|Стоянка для двух человек|İki nəfərlik düşərgələr
Overnight camping|Ночёвка в лагере|Düşərgədə gecələmə
Shared camp lighting|Общее освещение лагеря|Ümumi düşərgə işıqlandırması
Cold-weather handling|Работа с оборудованием на холоде|Soyuq havada avadanlıqla işləmə
Trail hydration|Питьё на маршруте|Yürüşdə su ehtiyatı
Long ascents and descents|Долгие подъёмы и спуски|Uzun qalxışlar və enişlər
Camp organisation and transport|Организация лагеря и перевозка вещей|Düşərgənin təşkili və daşınma
Promo applied.|Промокод применён.|Promo kod tətbiq edildi.
Unknown demo code.|Неизвестный промокод.|Naməlum demo kodu.
Link copied.|Ссылка скопирована.|Keçid kopyalandı.
Kit added to bag.|Набор добавлен в корзину.|Dəst səbətə əlavə edildi.
Comparison updated.|Сравнение обновлено.|Müqayisə yeniləndi.
Complete every field.|Заполните все поля.|Bütün xanaları doldurun.
`;
for(const row of additional.trim().split('\n')){const [en,ru,az]=row.split('|');dictionary.set(en.toLowerCase(),{ru,az});}
