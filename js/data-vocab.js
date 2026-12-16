/* คำศัพท์แยกหมวด  รูปแบบบรรทัด:  english|ไทย|emoji(ถ้ามี) */
window.EG_GROUPS = [
  { id: 'home',   name: 'บ้านและที่อยู่อาศัย', icon: '🏠' },
  { id: 'daily',  name: 'ชีวิตประจำวัน',       icon: '☀️' },
  { id: 'travel', name: 'เดินทางและต่างประเทศ', icon: '✈️' },
  { id: 'work',   name: 'ที่ทำงาน',            icon: '💼' },
  { id: 'health', name: 'สุขภาพและการแพทย์',   icon: '🩺' }
];

window.EG_VOCAB = [
/* ───────────── บ้าน ───────────── */
{ id: 'bathroom', name: 'ห้องน้ำ', en: 'Bathroom', icon: '🚿', grp: 'home', words: `
toilet|โถส้วม|🚽
sink|อ่างล้างหน้า|🚰
shower|ฝักบัว|🚿
bathtub|อ่างอาบน้ำ|🛁
towel|ผ้าเช็ดตัว
soap|สบู่|🧼
shampoo|แชมพู|🧴
conditioner|ครีมนวดผม
toothbrush|แปรงสีฟัน|🪥
toothpaste|ยาสีฟัน
mirror|กระจก|🪞
toilet paper|กระดาษชำระ|🧻
faucet|ก๊อกน้ำ
drain|ท่อระบายน้ำ
razor|มีดโกน|🪒
hair dryer|ไดร์เป่าผม
bath mat|พรมเช็ดเท้า
bucket|ถังน้ำ|🪣
scale|เครื่องชั่งน้ำหนัก|⚖️
lotion|โลชั่นทาผิว
cotton swab|ก้านสำลี
tissue|กระดาษทิชชู่
water heater|เครื่องทำน้ำอุ่น
flush|กดชักโครก
plunger|ที่ปั๊มส้วมตัน` },

{ id: 'bedroom', name: 'ห้องนอน', en: 'Bedroom', icon: '🛏️', grp: 'home', words: `
bed|เตียง|🛏️
pillow|หมอน
blanket|ผ้าห่ม
mattress|ที่นอน
bed sheet|ผ้าปูที่นอน
comforter|ผ้านวม
wardrobe|ตู้เสื้อผ้า
drawer|ลิ้นชัก
dresser|โต๊ะเครื่องแป้ง
alarm clock|นาฬิกาปลุก|⏰
curtain|ม่าน
lamp|โคมไฟ|💡
nightstand|โต๊ะข้างเตียง
hanger|ไม้แขวนเสื้อ
pajamas|ชุดนอน
slippers|รองเท้าใส่ในบ้าน|🥿
air conditioner|เครื่องปรับอากาศ|❄️
fan|พัดลม
bunk bed|เตียงสองชั้น
sleep|นอนหลับ|😴
snore|นอนกรน
take a nap|งีบหลับ
wake up|ตื่นนอน
dream|ความฝัน|💭` },

{ id: 'living', name: 'ห้องนั่งเล่น', en: 'Living room', icon: '🛋️', grp: 'home', words: `
sofa|โซฟา|🛋️
armchair|เก้าอี้นวม
coffee table|โต๊ะกลาง
television|โทรทัศน์|📺
remote control|รีโมทคอนโทรล
bookshelf|ชั้นหนังสือ|📚
carpet|พรม
cushion|หมอนอิง
picture frame|กรอบรูป|🖼️
vase|แจกัน
wall clock|นาฬิกาแขวนผนัง|🕰️
ceiling fan|พัดลมเพดาน
speaker|ลำโพง|🔊
potted plant|ต้นไม้กระถาง|🪴
light switch|สวิตช์ไฟ
power outlet|ปลั๊กไฟ(ที่ผนัง)|🔌
extension cord|ปลั๊กพ่วง
air purifier|เครื่องฟอกอากาศ
Wi-Fi router|เราเตอร์ไวไฟ|📶
shelf|ชั้นวางของ
side table|โต๊ะข้าง
fireplace|เตาผิง|🔥` },

{ id: 'kitchen', name: 'ห้องครัว', en: 'Kitchen', icon: '🍳', grp: 'home', words: `
stove|เตาแก๊ส
oven|เตาอบ
microwave|ไมโครเวฟ
refrigerator|ตู้เย็น
freezer|ช่องแช่แข็ง
rice cooker|หม้อหุงข้าว|🍚
pot|หม้อ
frying pan|กระทะ|🍳
knife|มีด|🔪
cutting board|เขียง
spoon|ช้อน|🥄
fork|ส้อม|🍴
chopsticks|ตะเกียบ|🥢
plate|จาน
bowl|ชาม|🥣
cup|ถ้วย/แก้วมีหู|☕
glass|แก้วน้ำ|🥛
kettle|กาต้มน้ำ
blender|เครื่องปั่น
toaster|เครื่องปิ้งขนมปัง|🍞
dish soap|น้ำยาล้างจาน
sponge|ฟองน้ำ|🧽
trash can|ถังขยะ|🗑️
apron|ผ้ากันเปื้อน
ladle|ทัพพี/ที่ตักแกง
cabinet|ตู้เก็บของ
countertop|เคาน์เตอร์ครัว
can opener|ที่เปิดกระป๋อง` },

{ id: 'structure', name: 'โครงสร้างบ้าน', en: 'House structure', icon: '🏠', grp: 'home', words: `
roof|หลังคา
wall|ผนัง/กำแพง
floor|พื้น
ceiling|เพดาน
door|ประตู|🚪
window|หน้าต่าง|🪟
stairs|บันได
balcony|ระเบียง
porch|เฉลียง/ชานบ้าน
garage|โรงรถ
fence|รั้ว
gate|ประตูรั้ว
garden|สวน|🌳
basement|ห้องใต้ดิน
attic|ห้องใต้หลังคา
hallway|ทางเดินในบ้าน
elevator|ลิฟต์|🛗
pillar|เสา
beam|คาน
brick|อิฐ|🧱
cement|ปูนซีเมนต์
pipe|ท่อ
electrical wiring|สายไฟ
mailbox|ตู้จดหมาย|📮
doorbell|กริ่งประตู|🔔
key|ลูกกุญแจ|🔑
lock|ล็อก/แม่กุญแจ|🔒
tile|กระเบื้อง
ladder|บันไดพาด|🪜
laundry room|ห้องซักผ้า
dining room|ห้องรับประทานอาหาร
storage room|ห้องเก็บของ` },

{ id: 'cleaning', name: 'ซักรีดและทำความสะอาด', en: 'Cleaning & laundry', icon: '🧹', grp: 'home', words: `
broom|ไม้กวาด|🧹
dustpan|ที่ตักผง
mop|ไม้ถูพื้น
vacuum cleaner|เครื่องดูดฝุ่น
detergent|ผงซักฟอก
washing machine|เครื่องซักผ้า
dryer|เครื่องอบผ้า
iron|เตารีด
clothesline|ราวตากผ้า
laundry basket|ตะกร้าผ้า|🧺
bleach|น้ำยาฟอกขาว
disinfectant|น้ำยาฆ่าเชื้อ
rubber gloves|ถุงมือยาง
trash bag|ถุงขยะ
duster|ไม้ปัดฝุ่น
spray bottle|ขวดสเปรย์
fabric softener|น้ำยาปรับผ้านุ่ม
stain|คราบ
dust|ฝุ่น
sweep|กวาด
wipe|เช็ด
rinse|ล้างน้ำ/ซักน้ำ
fold|พับ
hang up|ตาก/แขวน` },

/* ───────────── ชีวิตประจำวัน ───────────── */
{ id: 'family', name: 'ครอบครัวและผู้คน', en: 'Family & people', icon: '👨‍👩‍👧', grp: 'daily', words: `
mother|แม่|👩
father|พ่อ|👨
parents|พ่อแม่
son|ลูกชาย|👦
daughter|ลูกสาว|👧
brother|พี่ชาย/น้องชาย
sister|พี่สาว/น้องสาว
grandfather|ปู่/ตา|👴
grandmother|ย่า/ยาย|👵
uncle|ลุง/อา/น้าชาย
aunt|ป้า/อา/น้าสาว
cousin|ลูกพี่ลูกน้อง
husband|สามี
wife|ภรรยา
spouse|คู่สมรส
baby|ทารก|👶
child|เด็ก
teenager|วัยรุ่น
neighbor|เพื่อนบ้าน
friend|เพื่อน|🧑‍🤝‍🧑
relative|ญาติ
roommate|เพื่อนร่วมห้อง
elderly person|ผู้สูงอายุ|🧓
guardian|ผู้ปกครอง
in-laws|ญาติฝ่ายคู่สมรส` },

{ id: 'clothes', name: 'เสื้อผ้าและเครื่องแต่งกาย', en: 'Clothes', icon: '👕', grp: 'daily', words: `
shirt|เสื้อเชิ้ต|👔
T-shirt|เสื้อยืด|👕
pants|กางเกงขายาว|👖
shorts|กางเกงขาสั้น|🩳
skirt|กระโปรง
dress|ชุดเดรส|👗
jacket|แจ็คเก็ต|🧥
sweater|เสื้อสเวตเตอร์
suit|สูท
tie|เนคไท
belt|เข็มขัด
socks|ถุงเท้า|🧦
shoes|รองเท้า|👟
sandals|รองเท้าแตะ|🩴
sneakers|รองเท้าผ้าใบ
hat|หมวก|🎩
cap|หมวกแก๊ป|🧢
scarf|ผ้าพันคอ|🧣
gloves|ถุงมือ|🧤
glasses|แว่นตา|👓
watch|นาฬิกาข้อมือ|⌚
underwear|ชุดชั้นใน
uniform|ชุดยูนิฟอร์ม
raincoat|เสื้อกันฝน
face mask|หน้ากากอนามัย|😷` },

{ id: 'food', name: 'อาหารและเครื่องดื่ม', en: 'Food & drinks', icon: '🍽️', grp: 'daily', words: `
rice|ข้าว|🍚
noodles|ก๋วยเตี๋ยว/เส้น|🍜
bread|ขนมปัง|🍞
egg|ไข่|🥚
chicken|ไก่|🍗
pork|เนื้อหมู|🥓
beef|เนื้อวัว|🥩
fish|ปลา|🐟
shrimp|กุ้ง|🍤
tofu|เต้าหู้
soup|ซุป/แกงจืด|🍲
salad|สลัด|🥗
sandwich|แซนด์วิช|🥪
fried rice|ข้าวผัด
curry|แกงกะหรี่/แกง|🍛
dessert|ของหวาน|🍰
ice cream|ไอศกรีม|🍦
water|น้ำเปล่า|💧
coffee|กาแฟ|☕
tea|ชา|🍵
milk|นม|🥛
juice|น้ำผลไม้|🧃
soda|น้ำอัดลม|🥤
beer|เบียร์|🍺
sugar|น้ำตาล
salt|เกลือ|🧂
pepper|พริกไทย
cooking oil|น้ำมันพืช
spicy|เผ็ด|🌶️
sweet|หวาน
sour|เปรี้ยว
salty|เค็ม
bitter|ขม
delicious|อร่อย|😋` },

{ id: 'fruitveg', name: 'ผักและผลไม้', en: 'Fruits & vegetables', icon: '🍎', grp: 'daily', words: `
apple|แอปเปิล|🍎
banana|กล้วย|🍌
orange|ส้ม|🍊
mango|มะม่วง|🥭
pineapple|สับปะรด|🍍
watermelon|แตงโม|🍉
grapes|องุ่น|🍇
strawberry|สตรอว์เบอร์รี|🍓
papaya|มะละกอ
coconut|มะพร้าว|🥥
lemon|เลมอน|🍋
lime|มะนาว
avocado|อะโวคาโด|🥑
tomato|มะเขือเทศ|🍅
carrot|แครอท|🥕
cucumber|แตงกวา|🥒
potato|มันฝรั่ง|🥔
onion|หอมใหญ่|🧅
garlic|กระเทียม|🧄
cabbage|กะหล่ำปลี|🥬
corn|ข้าวโพด|🌽
broccoli|บรอกโคลี|🥦
mushroom|เห็ด|🍄
pumpkin|ฟักทอง|🎃
eggplant|มะเขือยาว|🍆
chili|พริก|🌶️
ginger|ขิง
basil|ใบโหระพา/กะเพรา
morning glory|ผักบุ้ง
bean sprouts|ถั่วงอก` },

{ id: 'feelings', name: 'ความรู้สึกและนิสัย', en: 'Feelings & personality', icon: '😊', grp: 'daily', words: `
happy|มีความสุข|😊
sad|เศร้า|😢
angry|โกรธ|😠
tired|เหนื่อย|😫
bored|เบื่อ|🥱
excited|ตื่นเต้น|🤩
nervous|ประหม่า/กังวล|😬
worried|เป็นห่วง/กังวล|😟
scared|กลัว|😨
surprised|ประหลาดใจ|😮
proud|ภูมิใจ
lonely|เหงา
relaxed|ผ่อนคลาย|😌
stressed|เครียด
confused|สับสน|😕
embarrassed|อาย/เก้อเขิน
shy|ขี้อาย
kind|ใจดี
polite|สุภาพ
honest|ซื่อสัตย์
lazy|ขี้เกียจ
hardworking|ขยันทำงาน
patient|อดทน/ใจเย็น
friendly|เป็นมิตร
generous|ใจกว้าง/ใจบุญ
rude|หยาบคาย
confident|มั่นใจ
curious|อยากรู้อยากเห็น
grateful|รู้สึกขอบคุณ
disappointed|ผิดหวัง` },

{ id: 'time', name: 'เวลา ตัวเลข และปริมาณ', en: 'Time, numbers & quantity', icon: '⏰', grp: 'daily', words: `
Monday|วันจันทร์
Tuesday|วันอังคาร
Wednesday|วันพุธ
Thursday|วันพฤหัสบดี
Friday|วันศุกร์
Saturday|วันเสาร์
Sunday|วันอาทิตย์
morning|ตอนเช้า|🌅
afternoon|ตอนบ่าย
evening|ตอนเย็น|🌇
night|กลางคืน|🌙
today|วันนี้
tomorrow|พรุ่งนี้
yesterday|เมื่อวานนี้
weekend|วันหยุดสุดสัปดาห์
month|เดือน
year|ปี
hour|ชั่วโมง
minute|นาที
second|วินาที
noon|เที่ยงวัน
midnight|เที่ยงคืน
early|เช้า/เร็ว
late|สาย/ช้า
always|เสมอ
usually|โดยปกติ
sometimes|บางครั้ง
never|ไม่เคย
half|ครึ่ง
twice|สองครั้ง
dozen|หนึ่งโหล
hundred|หนึ่งร้อย
thousand|หนึ่งพัน
million|หนึ่งล้าน
percent|เปอร์เซ็นต์
a few|ไม่กี่(อัน)
a lot of|จำนวนมาก
enough|เพียงพอ` },

{ id: 'weather', name: 'อากาศและธรรมชาติ', en: 'Weather & nature', icon: '🌦️', grp: 'daily', words: `
sunny|แดดจัด/อากาศแจ่มใส|☀️
cloudy|มีเมฆมาก|☁️
rainy|ฝนตก|🌧️
windy|ลมแรง|💨
stormy|พายุ|⛈️
foggy|หมอกลง|🌫️
hot|ร้อน|🥵
cold|หนาว|🥶
warm|อุ่น
cool|เย็นสบาย
humid|ชื้น
dry|แห้ง
thunder|ฟ้าร้อง
lightning|ฟ้าแลบ|⚡
flood|น้ำท่วม
drought|ภัยแล้ง
rainbow|รุ้งกินน้ำ|🌈
umbrella|ร่ม|☂️
temperature|อุณหภูมิ|🌡️
weather forecast|พยากรณ์อากาศ
rainy season|ฤดูฝน
summer|ฤดูร้อน
winter|ฤดูหนาว
mountain|ภูเขา|⛰️
river|แม่น้ำ
sea|ทะเล|🌊
beach|ชายหาด|🏖️
forest|ป่า|🌲
island|เกาะ|🏝️` },

{ id: 'verbs', name: 'คำกริยาที่ใช้บ่อย', en: 'Everyday verbs', icon: '🏃', grp: 'daily', words: `
get up|ลุกจากเตียง
brush your teeth|แปรงฟัน|🪥
take a shower|อาบน้ำ|🚿
get dressed|แต่งตัว
have breakfast|กินอาหารเช้า
go to work|ไปทำงาน
commute|เดินทางไป-กลับที่ทำงาน
cook|ทำอาหาร|👩‍🍳
clean|ทำความสะอาด
wash|ล้าง/ซัก
drive|ขับรถ|🚗
walk|เดิน|🚶
run|วิ่ง|🏃
sit|นั่ง
stand|ยืน
read|อ่าน|📖
write|เขียน|✍️
listen|ฟัง|👂
speak|พูด|🗣️
watch|ดู
buy|ซื้อ
pay|จ่ายเงิน
wait|รอ
open|เปิด
close|ปิด
call|โทรหา|📞
text|ส่งข้อความ
ask|ถาม
answer|ตอบ
help|ช่วยเหลือ
carry|ถือ/หิ้ว
bring|เอามา
borrow|ยืม
lend|ให้ยืม
pick up|ไปรับ/หยิบขึ้น
drop off|ไปส่ง
turn on|เปิด(เครื่องใช้ไฟฟ้า)
turn off|ปิด(เครื่องใช้ไฟฟ้า)
plug in|เสียบปลั๊ก` },

{ id: 'adjectives', name: 'คำคุณศัพท์ที่ใช้บ่อย', en: 'Common adjectives', icon: '↔️', grp: 'daily', words: `
big|ใหญ่
small|เล็ก
tall|สูง
short|เตี้ย/สั้น
heavy|หนัก
light|เบา
fast|เร็ว
slow|ช้า
easy|ง่าย
difficult|ยาก
cheap|ราคาถูก
expensive|ราคาแพง
new|ใหม่
old|เก่า/แก่
clean|สะอาด
dirty|สกปรก
full|เต็ม/อิ่ม
empty|ว่างเปล่า
safe|ปลอดภัย
dangerous|อันตราย
noisy|เสียงดัง
quiet|เงียบ
crowded|แออัด
busy|ยุ่ง
free|ว่าง/ฟรี
correct|ถูกต้อง
wrong|ผิด
important|สำคัญ
urgent|เร่งด่วน
available|ว่าง/มีให้ใช้` },

{ id: 'places', name: 'สถานที่ในเมือง', en: 'Places in town', icon: '🏙️', grp: 'daily', words: `
hospital|โรงพยาบาล|🏥
clinic|คลินิก
pharmacy|ร้านขายยา|💊
bank|ธนาคาร|🏦
post office|ที่ทำการไปรษณีย์|🏤
police station|สถานีตำรวจ|🚓
fire station|สถานีดับเพลิง|🚒
school|โรงเรียน|🏫
university|มหาวิทยาลัย
library|ห้องสมุด|📚
market|ตลาด
supermarket|ซูเปอร์มาร์เก็ต|🛒
convenience store|ร้านสะดวกซื้อ|🏪
shopping mall|ห้างสรรพสินค้า|🛍️
restaurant|ร้านอาหาร|🍴
café|ร้านกาแฟ|☕
temple|วัด|🛕
park|สวนสาธารณะ|🌳
museum|พิพิธภัณฑ์|🏛️
cinema|โรงภาพยนตร์|🎬
gym|ฟิตเนส|🏋️
bakery|ร้านเบเกอรี่|🥐
barber shop|ร้านตัดผม|💈
embassy|สถานทูต
city hall|ศาลากลาง/ที่ว่าการเมือง
office building|ตึกสำนักงาน|🏢
factory|โรงงาน|🏭
apartment|อพาร์ตเมนต์
bridge|สะพาน|🌉` },

/* ───────────── เดินทาง / ต่างประเทศ ───────────── */
{ id: 'car', name: 'ในรถยนต์', en: 'In the car', icon: '🚗', grp: 'travel', words: `
steering wheel|พวงมาลัย
seat belt|เข็มขัดนิรภัย
dashboard|แผงหน้าปัด
gas pedal|คันเร่ง
brake|เบรก
clutch|คลัตช์
gear stick|คันเกียร์
handbrake|เบรกมือ
horn|แตร
windshield|กระจกบังลมหน้า
wiper|ที่ปัดน้ำฝน
headlight|ไฟหน้า
taillight|ไฟท้าย
turn signal|ไฟเลี้ยว
rearview mirror|กระจกมองหลัง
side mirror|กระจกมองข้าง
tire|ยางรถ|🛞
spare tire|ยางอะไหล่
trunk|กระโปรงท้ายรถ
hood|ฝากระโปรงหน้า
engine|เครื่องยนต์
car battery|แบตเตอรี่รถ|🔋
license plate|ป้ายทะเบียน
fuel gauge|เกจวัดน้ำมัน
speedometer|มาตรวัดความเร็ว
car seat|เบาะนิรภัยเด็ก
glove box|ช่องเก็บของหน้ารถ
door handle|มือจับประตู
GPS navigation|ระบบนำทาง GPS|🧭
jack|แม่แรง
hazard lights|ไฟฉุกเฉิน` },

{ id: 'road', name: 'ถนนและการจราจร', en: 'Road & traffic', icon: '🚦', grp: 'travel', words: `
traffic light|ไฟจราจร|🚦
intersection|สี่แยก
crosswalk|ทางม้าลาย
sidewalk|ทางเท้า
highway|ทางหลวง
expressway|ทางด่วน
toll|ค่าผ่านทาง
speed limit|ความเร็วสูงสุดที่กำหนด
lane|ช่องจราจร
U-turn|ยูเทิร์น
roundabout|วงเวียน
overpass|สะพานลอย/ทางข้ามต่างระดับ
parking lot|ที่จอดรถ|🅿️
traffic jam|รถติด
detour|ทางอ้อม
accident|อุบัติเหตุ|💥
gas station|ปั๊มน้ำมัน|⛽
fill up|เติมน้ำมันเต็มถัง
flat tire|ยางแบน
tow truck|รถยกลาก
mechanic|ช่างซ่อมรถ|🧑‍🔧
driver's license|ใบขับขี่|🪪
fine|ค่าปรับ
one-way street|ทางเดินรถทางเดียว
no parking|ห้ามจอดรถ
turn left|เลี้ยวซ้าย|⬅️
turn right|เลี้ยวขวา|➡️
go straight|ตรงไป|⬆️
stop sign|ป้ายหยุด|🛑
road works|ซ่อมถนน|🚧` },

{ id: 'transport', name: 'ขนส่งสาธารณะ', en: 'Public transport', icon: '🚆', grp: 'travel', words: `
bus|รถเมล์|🚌
train|รถไฟ|🚆
subway|รถไฟใต้ดิน|🚇
sky train|รถไฟฟ้า BTS
taxi|แท็กซี่|🚕
motorcycle taxi|มอเตอร์ไซค์รับจ้าง|🛵
tuk-tuk|ตุ๊กตุ๊ก|🛺
ferry|เรือข้ามฟาก|⛴️
bus stop|ป้ายรถเมล์|🚏
station|สถานี|🚉
platform|ชานชาลา
ticket|ตั๋ว|🎫
one-way ticket|ตั๋วเที่ยวเดียว
round-trip ticket|ตั๋วไป-กลับ
fare|ค่าโดยสาร
passenger|ผู้โดยสาร
route|เส้นทาง
timetable|ตารางเวลา
transfer|เปลี่ยนสาย
rush hour|ชั่วโมงเร่งด่วน
exit|ทางออก
entrance|ทางเข้า
ride-hailing app|แอพเรียกรถ|📱
meter|มิเตอร์แท็กซี่` },

{ id: 'airport', name: 'สนามบินและการเดินทางไกล', en: 'Airport & travel', icon: '✈️', grp: 'travel', words: `
passport|หนังสือเดินทาง|🛂
visa|วีซ่า
boarding pass|บัตรโดยสารขึ้นเครื่อง
gate|ประตูขึ้นเครื่อง
flight|เที่ยวบิน|✈️
luggage|สัมภาระ|🧳
carry-on bag|กระเป๋าถือขึ้นเครื่อง
check-in counter|เคาน์เตอร์เช็คอิน
security check|จุดตรวจความปลอดภัย
customs|ศุลกากร
immigration|ตรวจคนเข้าเมือง
departure|ขาออก/การเดินทางออก
arrival|ขาเข้า/การเดินทางถึง
layover|แวะพักเปลี่ยนเครื่อง
baggage claim|จุดรับสัมภาระ
window seat|ที่นั่งริมหน้าต่าง
aisle seat|ที่นั่งริมทางเดิน
take off|เครื่องขึ้น
land|ลงจอด
delayed|ล่าช้า
canceled|ถูกยกเลิก
duty-free shop|ร้านปลอดภาษี
trolley|รถเข็น
overweight|น้ำหนักเกิน
flight attendant|พนักงานต้อนรับบนเครื่องบิน
pilot|นักบิน|🧑‍✈️
travel insurance|ประกันการเดินทาง
currency exchange|แลกเปลี่ยนเงินตรา` },

{ id: 'hotel', name: 'โรงแรมและที่พัก', en: 'Hotel & lodging', icon: '🏨', grp: 'travel', words: `
reservation|การจอง
check-in|เช็คอิน
check-out|เช็คเอาท์
single room|ห้องเตียงเดี่ยว
double room|ห้องเตียงคู่/เตียงใหญ่
suite|ห้องสวีท
key card|คีย์การ์ด|💳
reception|แผนกต้อนรับ
lobby|ล็อบบี้
room service|รูมเซอร์วิส
housekeeping|แม่บ้านทำความสะอาด
Wi-Fi password|รหัสผ่านไวไฟ
bellhop|พนักงานยกกระเป๋า
wake-up call|บริการโทรปลุก
minibar|มินิบาร์
safe|ตู้เซฟ
sea view|วิวทะเล
extra bed|เตียงเสริม
breakfast included|รวมอาหารเช้า
late check-out|เช็คเอาท์ช้า
towel|ผ้าเช็ดตัว
swimming pool|สระว่ายน้ำ|🏊
hostel|โฮสเทล
deposit|เงินมัดจำ` },

{ id: 'restaurant', name: 'ร้านอาหารและการสั่งอาหาร', en: 'Restaurant & ordering', icon: '🍴', grp: 'travel', words: `
menu|เมนู
waiter|พนักงานเสิร์ฟชาย
waitress|พนักงานเสิร์ฟหญิง
order|สั่งอาหาร
appetizer|อาหารเรียกน้ำย่อย
main course|จานหลัก
dessert|ของหวาน
bill|บิล/ใบเก็บเงิน
tip|ทิป
receipt|ใบเสร็จ
table for two|โต๊ะสำหรับสองที่
takeaway|ซื้อกลับบ้าน
leftovers|อาหารที่เหลือ
allergic|แพ้
vegetarian|มังสวิรัติ
medium rare|สุกน้อย(สเต็ก)
refill|เติมเครื่องดื่ม
napkin|ผ้า/กระดาษเช็ดปาก
straw|หลอดดูด
chef|เชฟ|🧑‍🍳
special of the day|เมนูพิเศษประจำวัน
set menu|เซตเมนู
split the bill|หารบิล
reservation|การจองโต๊ะ` },

{ id: 'shopping', name: 'ซื้อของและการเงิน', en: 'Shopping & money', icon: '💰', grp: 'travel', words: `
price|ราคา|🏷️
discount|ส่วนลด
sale|ลดราคา
receipt|ใบเสร็จรับเงิน
cash|เงินสด|💵
credit card|บัตรเครดิต|💳
change|เงินทอน
cashier|แคชเชียร์
fitting room|ห้องลองเสื้อ
size|ขนาด/ไซส์
refund|การคืนเงิน
exchange|แลกเปลี่ยน
bargain|ต่อรองราคา
shopping bag|ถุงช้อปปิ้ง
shopping cart|รถเข็นซื้อของ|🛒
aisle|ทางเดินระหว่างชั้น
brand|ยี่ห้อ
warranty|การรับประกัน
withdraw|ถอนเงิน
transfer money|โอนเงิน
bank account|บัญชีธนาคาร
balance|ยอดคงเหลือ
ATM|ตู้เอทีเอ็ม|🏧
interest|ดอกเบี้ย
loan|เงินกู้
exchange rate|อัตราแลกเปลี่ยน
currency|สกุลเงิน
tax|ภาษี
invoice|ใบแจ้งหนี้
installment|การผ่อนชำระ` },

/* ───────────── ที่ทำงาน ───────────── */
{ id: 'office', name: 'อุปกรณ์สำนักงาน', en: 'Office supplies', icon: '🖇️', grp: 'work', words: `
desk|โต๊ะทำงาน
office chair|เก้าอี้ทำงาน|💺
computer|คอมพิวเตอร์|🖥️
laptop|แล็ปท็อป|💻
printer|เครื่องพิมพ์|🖨️
scanner|เครื่องสแกน
photocopier|เครื่องถ่ายเอกสาร
stapler|ที่เย็บกระดาษ
paper clip|คลิปหนีบกระดาษ|📎
folder|แฟ้มเอกสาร|📁
notebook|สมุดจด|📓
pen|ปากกา|🖊️
pencil|ดินสอ|✏️
marker|ปากกามาร์กเกอร์
calendar|ปฏิทิน|📅
whiteboard|ไวท์บอร์ด
projector|โปรเจกเตอร์|📽️
meeting room|ห้องประชุม
cubicle|ช่องทำงาน
pantry|ห้องน้ำชากาแฟ
ID badge|บัตรพนักงาน
envelope|ซองจดหมาย|✉️
sticky note|กระดาษโน้ตกาว
shredder|เครื่องทำลายเอกสาร
tape|เทปกาว
scissors|กรรไกร|✂️` },

{ id: 'career', name: 'การทำงานและอาชีพ', en: 'Work & career', icon: '💼', grp: 'work', words: `
manager|ผู้จัดการ
colleague|เพื่อนร่วมงาน
boss|เจ้านาย
employee|ลูกจ้าง/พนักงาน
employer|นายจ้าง
department|แผนก
team|ทีม
client|ลูกค้า(ผู้รับบริการ)
supplier|ผู้จัดหาสินค้า
deadline|กำหนดส่งงาน
schedule|ตารางงาน
task|งานที่ได้รับมอบหมาย
project|โครงการ
report|รายงาน
proposal|ข้อเสนอ
budget|งบประมาณ
salary|เงินเดือน
bonus|โบนัส
overtime|ค่าล่วงเวลา
annual leave|ลาพักร้อน
sick leave|ลาป่วย
resignation|การลาออก
promotion|การเลื่อนตำแหน่ง
training|การอบรม
interview|การสัมภาษณ์
résumé|ประวัติย่อ(เรซูเม่)
contract|สัญญา
agenda|วาระการประชุม
meeting minutes|รายงานการประชุม
presentation|การนำเสนอ
feedback|ข้อเสนอแนะ
target|เป้าหมาย
shift|กะการทำงาน
remote work|ทำงานทางไกล
part-time|งานพาร์ตไทม์
full-time|งานประจำเต็มเวลา` },

{ id: 'it', name: 'คอมพิวเตอร์และการสื่อสาร', en: 'IT & communication', icon: '💻', grp: 'work', words: `
email|อีเมล|📧
attachment|ไฟล์แนบ
password|รหัสผ่าน
username|ชื่อผู้ใช้
log in|เข้าสู่ระบบ
download|ดาวน์โหลด
upload|อัปโหลด
file|ไฟล์
website|เว็บไซต์|🌐
link|ลิงก์
app|แอพพลิเคชัน|📱
update|อัปเดต
install|ติดตั้ง
Wi-Fi|ไวไฟ|📶
internet|อินเทอร์เน็ต
screen|หน้าจอ
keyboard|คีย์บอร์ด|⌨️
mouse|เมาส์|🖱️
charger|ที่ชาร์จ|🔌
USB drive|แฟลชไดรฟ์
backup|สำรองข้อมูล
delete|ลบ
save|บันทึก|💾
print|พิมพ์
copy|คัดลอก
paste|วาง
click|คลิก
reply|ตอบกลับ
forward|ส่งต่อ
spam|จดหมายขยะ
video call|วิดีโอคอล
mute|ปิดเสียง|🔇
share screen|แชร์หน้าจอ
notification|การแจ้งเตือน|🔔
settings|การตั้งค่า|⚙️` },

{ id: 'jobs', name: 'อาชีพต่าง ๆ', en: 'Occupations', icon: '👷', grp: 'work', words: `
teacher|ครู|🧑‍🏫
engineer|วิศวกร
accountant|นักบัญชี
lawyer|ทนายความ|⚖️
police officer|ตำรวจ|👮
firefighter|นักดับเพลิง|🧑‍🚒
chef|เชฟ|🧑‍🍳
driver|คนขับรถ
farmer|เกษตรกร|🧑‍🌾
electrician|ช่างไฟฟ้า
plumber|ช่างประปา
cashier|พนักงานเก็บเงิน
security guard|เจ้าหน้าที่รักษาความปลอดภัย
receptionist|พนักงานต้อนรับ
secretary|เลขานุการ
salesperson|พนักงานขาย
designer|นักออกแบบ
programmer|โปรแกรมเมอร์|🧑‍💻
journalist|นักข่าว
scientist|นักวิทยาศาสตร์|🧑‍🔬
soldier|ทหาร|💂
cleaner|พนักงานทำความสะอาด
architect|สถาปนิก
tour guide|ไกด์นำเที่ยว
translator|นักแปล/ล่าม` },

/* ───────────── สุขภาพและการแพทย์ ───────────── */
{ id: 'body', name: 'ส่วนต่าง ๆ ของร่างกาย', en: 'Body parts', icon: '🧍', grp: 'health', words: `
head|ศีรษะ
hair|ผม
face|ใบหน้า
forehead|หน้าผาก
eye|ตา|👁️
ear|หู|👂
nose|จมูก|👃
mouth|ปาก|👄
tooth|ฟัน|🦷
tongue|ลิ้น|👅
cheek|แก้ม
chin|คาง
neck|คอ
throat|ลำคอ/คอหอย
shoulder|ไหล่
arm|แขน|💪
elbow|ข้อศอก
wrist|ข้อมือ
hand|มือ|✋
finger|นิ้วมือ
thumb|นิ้วหัวแม่มือ|👍
chest|หน้าอก
back|หลัง
waist|เอว
stomach|ท้อง/กระเพาะ
hip|สะโพก
thigh|ต้นขา
knee|หัวเข่า
calf|น่อง
ankle|ข้อเท้า
foot|เท้า|🦶
toe|นิ้วเท้า
heel|ส้นเท้า
skin|ผิวหนัง` },

{ id: 'organs', name: 'อวัยวะภายในและระบบร่างกาย', en: 'Organs & body systems', icon: '🫀', grp: 'health', words: `
heart|หัวใจ|❤️
lung|ปอด|🫁
liver|ตับ
kidney|ไต
brain|สมอง|🧠
intestine|ลำไส้
bladder|กระเพาะปัสสาวะ
pancreas|ตับอ่อน
spleen|ม้าม
gallbladder|ถุงน้ำดี
vein|หลอดเลือดดำ
artery|หลอดเลือดแดง
nerve|เส้นประสาท
bone|กระดูก|🦴
muscle|กล้ามเนื้อ
joint|ข้อต่อ
spine|กระดูกสันหลัง
rib|ซี่โครง
skull|กะโหลกศีรษะ|💀
blood|เลือด|🩸
thyroid|ต่อมไทรอยด์
digestive system|ระบบย่อยอาหาร
respiratory system|ระบบหายใจ
nervous system|ระบบประสาท
immune system|ระบบภูมิคุ้มกัน` },

{ id: 'symptoms', name: 'อาการและความเจ็บป่วย', en: 'Symptoms', icon: '🤒', grp: 'health', words: `
fever|ไข้|🤒
cough|อาการไอ
sore throat|เจ็บคอ
runny nose|น้ำมูกไหล
stuffy nose|คัดจมูก
headache|ปวดศีรษะ
stomachache|ปวดท้อง
backache|ปวดหลัง
chest pain|เจ็บหน้าอก
shortness of breath|หายใจลำบาก/เหนื่อยหอบ
dizziness|เวียนศีรษะ
nausea|คลื่นไส้
vomiting|อาเจียน
diarrhea|ท้องเสีย
constipation|ท้องผูก
rash|ผื่น
itching|อาการคัน
swelling|อาการบวม
bruise|รอยฟกช้ำ
bleeding|เลือดออก
fatigue|อ่อนเพลีย
chills|หนาวสั่น
sweating|เหงื่อออก
numbness|อาการชา
cramp|ตะคริว
sprain|เคล็ดขัดยอก
fracture|กระดูกหัก
burn|แผลไหม้
insomnia|นอนไม่หลับ
loss of appetite|เบื่ออาหาร
palpitations|ใจสั่น
blurred vision|ตามัว
earache|ปวดหู
toothache|ปวดฟัน` },

{ id: 'diseases', name: 'โรคและภาวะทางการแพทย์', en: 'Diseases & conditions', icon: '🧬', grp: 'health', words: `
diabetes|เบาหวาน
hypertension|ความดันโลหิตสูง
asthma|หอบหืด
allergy|โรคภูมิแพ้
influenza|ไข้หวัดใหญ่
common cold|หวัดธรรมดา
COVID-19|โควิด-19|🦠
pneumonia|ปอดอักเสบ
bronchitis|หลอดลมอักเสบ
tuberculosis|วัณโรค
dengue fever|ไข้เลือดออก
food poisoning|อาหารเป็นพิษ
gastritis|กระเพาะอาหารอักเสบ
stomach ulcer|แผลในกระเพาะอาหาร
appendicitis|ไส้ติ่งอักเสบ
migraine|ไมเกรน
stroke|โรคหลอดเลือดสมอง
heart attack|กล้ามเนื้อหัวใจตายเฉียบพลัน
heart disease|โรคหัวใจ
cancer|มะเร็ง
anemia|โลหิตจาง
infection|การติดเชื้อ
urinary tract infection|ติดเชื้อทางเดินปัสสาวะ
high cholesterol|ไขมันในเลือดสูง
obesity|โรคอ้วน
arthritis|ข้ออักเสบ
kidney stones|นิ่วในไต
hepatitis|ตับอักเสบ
depression|โรคซึมเศร้า
anxiety|ความวิตกกังวล
pregnancy|การตั้งครรภ์
chickenpox|อีสุกอีใส
measles|โรคหัด
pink eye|ตาแดง/เยื่อบุตาอักเสบ` },

{ id: 'medicine', name: 'ยาและร้านขายยา', en: 'Medicines & pharmacy', icon: '💊', grp: 'health', words: `
tablet|ยาเม็ด|💊
capsule|ยาแคปซูล
syrup|ยาน้ำเชื่อม
ointment|ยาขี้ผึ้ง/ยาทา
cream|ครีมยา
eye drops|ยาหยอดตา
ear drops|ยาหยอดหู
nasal spray|สเปรย์พ่นจมูก
inhaler|ยาพ่นสูดดม
injection|ยาฉีด|💉
suppository|ยาเหน็บ
painkiller|ยาแก้ปวด
antibiotic|ยาปฏิชีวนะ
antihistamine|ยาแก้แพ้
antacid|ยาลดกรด
cough syrup|ยาแก้ไอ
fever reducer|ยาลดไข้
vitamin|วิตามิน
prescription|ใบสั่งยา
dose|ขนาดยา
side effect|ผลข้างเคียง
expiry date|วันหมดอายุ
before meals|ก่อนอาหาร
after meals|หลังอาหาร
at bedtime|ก่อนนอน
twice a day|วันละสองครั้ง
as needed|เมื่อมีอาการ
allergic reaction|อาการแพ้
over-the-counter drug|ยาที่ซื้อได้เอง
oral rehydration salts|ผงเกลือแร่
bandage|ผ้าพันแผล
adhesive plaster|พลาสเตอร์ปิดแผล` },

{ id: 'departments', name: 'แผนกในโรงพยาบาล', en: 'Hospital departments', icon: '🏥', grp: 'health', words: `
emergency room|ห้องฉุกเฉิน|🚨
outpatient department|แผนกผู้ป่วยนอก
inpatient ward|หอผู้ป่วยใน
intensive care unit|หอผู้ป่วยวิกฤต(ICU)
operating room|ห้องผ่าตัด
radiology|แผนกรังสีวิทยา
laboratory|ห้องปฏิบัติการ|🧪
cardiology|อายุรกรรมโรคหัวใจ
pediatrics|กุมารเวชกรรม
obstetrics|สูติกรรม
gynecology|นรีเวชกรรม
orthopedics|ศัลยกรรมกระดูกและข้อ
dermatology|ผิวหนัง
ophthalmology|จักษุวิทยา
ENT|หู คอ จมูก
neurology|ประสาทวิทยา
internal medicine|อายุรกรรม
surgery|ศัลยกรรม
psychiatry|จิตเวช
dentistry|ทันตกรรม
physical therapy|กายภาพบำบัด
registration desk|จุดลงทะเบียน
waiting room|ห้องรอตรวจ
consultation room|ห้องตรวจ
cashier counter|จุดชำระเงิน
VIP ward|หอผู้ป่วยพิเศษ` },

{ id: 'staff', name: 'บุคลากรทางการแพทย์', en: 'Medical staff', icon: '👩‍⚕️', grp: 'health', words: `
doctor|แพทย์|🧑‍⚕️
nurse|พยาบาล|👩‍⚕️
pharmacist|เภสัชกร
medical technologist|นักเทคนิคการแพทย์|🥼
radiographer|นักรังสีการแพทย์
physiotherapist|นักกายภาพบำบัด
dentist|ทันตแพทย์
surgeon|ศัลยแพทย์
anesthesiologist|วิสัญญีแพทย์
specialist|แพทย์เฉพาะทาง
general practitioner|แพทย์เวชปฏิบัติทั่วไป
paramedic|เจ้าหน้าที่กู้ชีพ|🚑
nursing assistant|ผู้ช่วยพยาบาล
interpreter|ล่าม
caregiver|ผู้ดูแลผู้ป่วย
patient|ผู้ป่วย
resident|แพทย์ประจำบ้าน
head nurse|หัวหน้าพยาบาล
receptionist|เจ้าหน้าที่ต้อนรับ
medical coordinator|ผู้ประสานงานการรักษา
visitor|ผู้เยี่ยมไข้
relative|ญาติผู้ป่วย
foreign patient|ผู้ป่วยชาวต่างชาติ` },

{ id: 'equipment', name: 'เครื่องมือและอุปกรณ์การแพทย์', en: 'Medical equipment', icon: '🩺', grp: 'health', words: `
stethoscope|หูฟังแพทย์|🩺
thermometer|ปรอทวัดไข้|🌡️
blood pressure monitor|เครื่องวัดความดัน
pulse oximeter|เครื่องวัดออกซิเจนปลายนิ้ว
syringe|กระบอกฉีดยา|💉
needle|เข็ม
IV bag|ถุงน้ำเกลือ
IV set|ชุดให้น้ำเกลือ
IV catheter|เข็มสอดหลอดเลือดดำ
tourniquet|สายรัดห้ามเลือด
disposable gloves|ถุงมือแบบใช้แล้วทิ้ง
surgical mask|หน้ากากอนามัยทางการแพทย์
gown|ชุดกาวน์
alcohol swab|สำลีชุบแอลกอฮอล์
cotton ball|ก้อนสำลี
gauze|ผ้าก๊อซ
medical tape|เทปติดแผล
wheelchair|รถเข็นผู้ป่วย|♿
stretcher|เปลหามผู้ป่วย
crutches|ไม้ค้ำยัน
hospital bed|เตียงผู้ป่วย
oxygen mask|หน้ากากออกซิเจน
defibrillator|เครื่องช็อกไฟฟ้าหัวใจ
ECG machine|เครื่องตรวจคลื่นไฟฟ้าหัวใจ
ultrasound machine|เครื่องอัลตราซาวด์
scalpel|มีดผ่าตัด
forceps|คีมคีบ
sharps container|กล่องทิ้งของมีคม
specimen cup|ถ้วยเก็บสิ่งส่งตรวจ
test tube|หลอดทดลอง|🧪
microscope|กล้องจุลทรรศน์|🔬
centrifuge|เครื่องปั่นเหวี่ยง
hand sanitizer|เจลล้างมือ` },

{ id: 'lab', name: 'การตรวจและห้องแล็บ', en: 'Lab & tests', icon: '🧫', grp: 'health', words: `
blood test|การตรวจเลือด
blood sugar|น้ำตาลในเลือด
cholesterol|คอเลสเตอรอล
urine test|การตรวจปัสสาวะ
stool test|การตรวจอุจจาระ
specimen|สิ่งส่งตรวจ
sample|ตัวอย่าง
fasting|การงดอาหาร
complete blood count|การตรวจนับเม็ดเลือดสมบูรณ์(CBC)
hemoglobin|ฮีโมโกลบิน
white blood cell|เม็ดเลือดขาว
red blood cell|เม็ดเลือดแดง
platelet|เกล็ดเลือด
blood type|หมู่เลือด
liver function test|ตรวจการทำงานของตับ
kidney function test|ตรวจการทำงานของไต
X-ray|เอกซเรย์
CT scan|ซีทีสแกน
MRI|เอ็มอาร์ไอ
ultrasound|อัลตราซาวด์
electrocardiogram|คลื่นไฟฟ้าหัวใจ(ECG)
biopsy|การตัดชิ้นเนื้อตรวจ
swab test|การตรวจโดยป้ายสารคัดหลั่ง
culture|การเพาะเชื้อ
test result|ผลตรวจ
normal range|ค่าปกติ
abnormal|ผิดปกติ
positive|ผลเป็นบวก
negative|ผลเป็นลบ
pregnancy test|การตรวจครรภ์
vaccine|วัคซีน
screening|การตรวจคัดกรอง` },

{ id: 'procedures', name: 'หัตถการ: เจาะเลือด น้ำเกลือ ฉีดยา', en: 'Procedures: blood draw, IV, injection', icon: '💉', grp: 'health', words: `
draw blood|เจาะเลือด|🩸
vein|เส้นเลือดดำ
tourniquet|สายรัดแขน
make a fist|กำมือ
clean the site|ทำความสะอาดบริเวณที่แทง
insert the needle|แทงเข็ม
small pinch|เจ็บแปล๊บเล็กน้อย
hold still|อยู่นิ่ง ๆ
press on the cotton|กดสำลีไว้
apply pressure|กดห้ามเลือด
IV line|สายน้ำเกลือ
saline|น้ำเกลือ
drip rate|อัตราการหยด
infiltration|น้ำเกลือรั่วออกนอกเส้น
secure with tape|ติดเทปยึดให้แน่น
remove the needle|ถอนเข็ม
intramuscular|ฉีดเข้ากล้ามเนื้อ
intravenous|ฉีดเข้าหลอดเลือดดำ
subcutaneous|ฉีดใต้ผิวหนัง
vaccination|การฉีดวัคซีน
dressing|การทำแผล/ผ้าปิดแผล
stitches|รอยเย็บแผล
catheter|สายสวน
sterile|ปราศจากเชื้อ
disposable|ใช้แล้วทิ้ง
label the tube|ติดฉลากหลอดเลือด
specimen collection|การเก็บสิ่งส่งตรวจ
hematoma|ห้อเลือด
faint|เป็นลม
numb|ชา` },

{ id: 'vitals', name: 'สัญญาณชีพและการดูแลผู้ป่วย', en: 'Vital signs & patient care', icon: '📈', grp: 'health', words: `
blood pressure|ความดันโลหิต
pulse|ชีพจร
heart rate|อัตราการเต้นของหัวใจ
respiratory rate|อัตราการหายใจ
body temperature|อุณหภูมิร่างกาย
oxygen saturation|ค่าออกซิเจนในเลือด
weight|น้ำหนัก
height|ส่วนสูง
BMI|ดัชนีมวลกาย
pain scale|ระดับความเจ็บปวด
conscious|รู้สึกตัว
unconscious|หมดสติ
breathe in|หายใจเข้า
breathe out|หายใจออก
hold your breath|กลั้นหายใจ
sit up|ลุกนั่ง
lie down|นอนลง
roll up your sleeve|พับแขนเสื้อขึ้น
turn over|พลิกตัว
open your mouth|อ้าปาก
take a deep breath|หายใจเข้าลึก ๆ
follow-up|การนัดติดตามอาการ
admit|รับไว้เป็นผู้ป่วยใน
discharge|จำหน่ายผู้ป่วยกลับบ้าน
referral|ใบส่งตัว
appointment|การนัดหมาย
health insurance|ประกันสุขภาพ
medical history|ประวัติการรักษา
consent form|ใบยินยอมการรักษา
medical certificate|ใบรับรองแพทย์
medical record|เวชระเบียน` },

{ id: 'emergency', name: 'ปฐมพยาบาลและฉุกเฉิน', en: 'First aid & emergency', icon: '🚑', grp: 'health', words: `
ambulance|รถพยาบาล|🚑
CPR|การช่วยฟื้นคืนชีพ
AED|เครื่องช็อกหัวใจอัตโนมัติ
choking|สำลัก/อาหารติดคอ
poisoning|ภาวะเป็นพิษ
overdose|ใช้ยาเกินขนาด
seizure|อาการชัก
heatstroke|โรคลมแดด
drowning|จมน้ำ
electric shock|ไฟฟ้าช็อต
snake bite|งูกัด|🐍
insect bite|แมลงกัด
splint|เฝือกชั่วคราว
recovery position|ท่านอนตะแคงกึ่งคว่ำ
emergency exit|ทางออกฉุกเฉิน
fire extinguisher|ถังดับเพลิง|🧯
first aid kit|ชุดปฐมพยาบาล
evacuate|อพยพ
rescue|ช่วยชีวิต
critical condition|อาการวิกฤต
stable condition|อาการคงที่
shock|ภาวะช็อก
anaphylaxis|ภาวะแพ้รุนแรง
cardiac arrest|หัวใจหยุดเต้น
triage|การคัดแยกผู้ป่วย` }
];
