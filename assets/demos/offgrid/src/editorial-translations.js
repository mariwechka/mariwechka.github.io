import {stories} from './data.js';
const ru=[
 ['За последней дорогой','Первый поворот с дороги обычно ничем не примечателен. Лесовозная колея сужается до тропы, и шум шин сменяет журчание воды. На карте это миллиметры, а для путника — начало совсем другого дня.','На каждой развилке мы сверялись с записями. Когда долина открылась, минуты, потраченные на то, чтобы оглянуться, оказались не менее важными, чем пройденные километры.'],
 ['Архитектура рюкзака','Рюкзак начинается с груза, задолго до выбора ткани и цвета. Вещи, которые нужны чаще всего, располагают рядом с клапанами. Тяжёлые предметы кладут ближе к позвоночнику, чтобы груз двигался вместе с телом.','Каркас должен распределять вес, сохраняя свободу движения лопаток. Примерка с грузом расскажет о геометрии больше, чем любая фотография пустого рюкзака.'],
 ['Как устроены технические ткани','Разотрите простую ткань между пальцами, и вы почувствуете геометрию нитей. Теперь согните ламинат. Каждый слой вносит свой вклад, и вместе они определяют, как материал изгибается.','В мастерской мы сравниваем образцы при боковом свете. Блеск выявляет складки и следы износа, которые при ровном освещении трудно заметить.'],
 ['Ночь над облаками','Последний луч дошёл до палатки, когда долина уже была в тени. Под нами облачная пелена затянула котловину и скрыла серпантин, по которому мы поднялись днём.','На рассвете то же облачное море сделало пейзаж неузнаваемым. Мы не торопились с упаковкой и сверили первые ориентиры перед спуском.'],
 ['Проектирование для переменчивой погоды','На открытом плато погода меняется быстрее, чем успеваешь перепаковать вещи. Это ограничение для дизайна. Перчатки, капюшон и бегунки молний должны быть удобны, даже когда внимание занято другим.','Мы начинаем с простых действий, например надеваем куртку в перчатках. В помещении мелкие неудобства легко пропустить, а на ветру они становятся очевидными.'],
 ['Искусство собираться налегке','Разложите снаряжение на полу и сгруппируйте по назначению. Может оказаться, что три предмета выполняют одну функцию, а одна необходимая вещь затерялась под ними.','После маршрута сохраните список. То, чем вы пользовались, что лежало на дне и что пришлось одолжить, подскажет, как собрать рюкзак в следующий раз.']
];
const az=[
 ['Sonuncu yoldan sonra','Yoldan ilk döngə adətən diqqət çəkmir. Meşə yolu cığıra çevrilir, təkərlərin səsini suyun səsi əvəz edir. Xəritədə bu dəyişiklik bir neçə millimetrdir, piyada isə yeni bir günün başlanğıcıdır.','Hər ayrıcda dayanıb ərazini qeydlərlə tutuşdurduq. Vadi açılanda arxaya baxmağa ayırdığımız dəqiqələr qarşıdakı kilometrlər qədər dəyərli oldu.'],
 ['Bel çantasının quruluşu','Bel çantasının layihəsi parça və rəngdən əvvəl yükdən başlayır. Tez-tez istifadə olunan əşyaları girişlərin yanında saxlayın. Ağır əşyaları onurğaya yaxın yerləşdirəndə yük addımlarınızla birlikdə hərəkət edir.','Çərçivə yükü paylayaraq kürək sümüklərinə hərəkət imkanı verməlidir. Dolu çantanı sınamaq onun quruluşu haqqında boş çantanın şəklindən daha çox bilgi verir.'],
 ['Texniki parçaları anlamaq','Sadə toxumanı barmaqlarınız arasında ovuşdurun və sapların quruluşunu hiss edin. Sonra laminatı qatlayın. Hər qat fərqli xüsusiyyət daşıyır və birlikdə materialın necə əyildiyini müəyyən edirlər.','Emalatxanada nümunələri yandan gələn işıq altında müqayisə edirik. Parıltı bərabər işıqda gizlənən qat izlərini və aşınmanı göstərir.'],
 ['Buludların üstündə bir gecə','Vadi kölgədə qalanda günün son işığı hələ çadıra çatırdı. Bulud təbəqəsi aşağıdakı hövzəni tutdu və günortadan sonra getdiyimiz dolama cığırı gizlətdi.','Səhər həmin bulud dənizi mənzərəni tanınmaz etdi. Tələsmədən yığışdıq və enişdən əvvəl ilk nişanları yoxladıq.'],
 ['Dəyişkən hava üçün dizayn','Açıq yaylada hava əşyaları yığmağa macal tapmamış dəyişir. Bu, dizayn şərtidir. Diqqətiniz başqa yerdə olanda əlcəklər, başlıq və fermuar tutacaqları rahat işləməlidir.','Əlcəklə gödəkçə geyinmək kimi sadə hərəkətlərdən başlayırıq. Otaqda görünməyən kiçik çətinliklər küləkdə aşkar olur.'],
 ['Yüngül yığışmaq sənəti','Bütün avadanlığı yerə sərib təyinatına görə qruplaşdırın. Ola bilsin, üç əşya eyni işi görür, vacib olan isə onların altında itib.','Səfərdən sonra siyahı saxlayın. Nədən istifadə etdiyiniz, nəyin dibdə qaldığı və nəyi borc aldığınız növbəti çantanı yığmağa kömək edir.']
];
export function addEditorial(dictionary){
 stories.forEach(([title,,lead,end],i)=>{
  [title,lead,end,lead.split('. ')[0]+'.'].forEach((key,j)=>{
   dictionary.set(key.toLowerCase(),{ru:j===3?ru[i][1].split('. ')[0]+'.':ru[i][j],az:j===3?az[i][1].split('. ')[0]+'.':az[i][j]});
  });
 });
}
