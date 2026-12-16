/* คำศัพท์ชุดที่ 4: สัตว์ ธรรมชาติ สิ่งของ สถานที่ อาหาร คน วัฒนธรรม ฯลฯ  รูปแบบ: english|ไทย|emoji */
window.EG_GROUPS.splice(2, 0,
  { id: 'nature', name: 'สัตว์และธรรมชาติ', icon: '🌿' },
  { id: 'things', name: 'สิ่งของและสถานที่', icon: '🧰' },
  { id: 'culture', name: 'อาหาร บันเทิงและวัฒนธรรม', icon: '🍜' },
  { id: 'people', name: 'คนและอาชีพ', icon: '👥' }
);
window.EG_VOCAB.push(
/* ───────── สัตว์และธรรมชาติ ───────── */
{ id: 'pets', name: 'สัตว์เลี้ยงและสัตว์ในฟาร์ม', en: 'Pets & farm animals', icon: '🐶', grp: 'nature', words: `
dog|สุนัข|🐶
cat|แมว|🐱
rabbit|กระต่าย|🐰
hamster|หนูแฮมสเตอร์|🐹
parrot|นกแก้ว|🦜
turtle|เต่า|🐢
goldfish|ปลาทอง|🐠
puppy|ลูกสุนัข|🐕
kitten|ลูกแมว|🐈
cow|วัว|🐄
buffalo|ควาย|🐃
pig|หมู|🐖
horse|ม้า|🐴
sheep|แกะ|🐑
goat|แพะ|🐐
chicken|ไก่|🐔
rooster|ไก่ตัวผู้|🐓
duck|เป็ด|🦆
turkey|ไก่งวง|🦃
donkey|ลา|🫏
chick|ลูกไก่|🐥
ox|วัวตัวผู้/โคเทียมเกวียน|🐂
llama|ลามะ|🦙
pet|สัตว์เลี้ยง|🐾
leash|สายจูง|🦮
cage|กรง|🪹
barn|โรงนา|🛖
feed|ให้อาหารสัตว์|🥣
egg|ไข่|🥚
wool|ขนแกะ|🧶` },

{ id: 'wildlife', name: 'สัตว์ป่า', en: 'Wild animals', icon: '🦁', grp: 'nature', words: `
lion|สิงโต|🦁
tiger|เสือ|🐯
elephant|ช้าง|🐘
monkey|ลิง|🐒
giraffe|ยีราฟ|🦒
zebra|ม้าลาย|🦓
bear|หมี|🐻
panda|แพนด้า|🐼
wolf|หมาป่า|🐺
fox|สุนัขจิ้งจอก|🦊
deer|กวาง|🦌
kangaroo|จิงโจ้|🦘
crocodile|จระเข้|🐊
snake|งู|🐍
hippo|ฮิปโป|🦛
rhino|แรด|🦏
gorilla|กอริลลา|🦍
camel|อูฐ|🐪
leopard|เสือดาว|🐆
koala|โคอาล่า|🐨
bat|ค้างคาว|🦇
squirrel|กระรอก|🐿️
hedgehog|เม่น|🦔
sloth|สลอธ|🦥
otter|นากน้ำ|🦦
raccoon|แรคคูน|🦝
boar|หมูป่า|🐗
lizard|จิ้งจก/กิ้งก่า|🦎
frog|กบ|🐸
dinosaur|ไดโนเสาร์|🦖
mouse|หนู|🐭
cheetah|ชีตาห์|🐅` },

{ id: 'birdbug', name: 'นกและแมลง', en: 'Birds & insects', icon: '🦋', grp: 'nature', words: `
bird|นก|🐦
eagle|นกอินทรี|🦅
owl|นกฮูก|🦉
penguin|เพนกวิน|🐧
swan|หงส์|🦢
flamingo|นกฟลามิงโก|🦩
peacock|นกยูง|🦚
dove|นกพิราบ/นกเขา|🕊️
crow|อีกา|🐦‍⬛
dodo|นกโดโด้|🦤
butterfly|ผีเสื้อ|🦋
bee|ผึ้ง|🐝
ant|มด|🐜
mosquito|ยุง|🦟
spider|แมงมุม|🕷️
ladybug|เต่าทอง|🐞
cockroach|แมลงสาบ|🪳
fly|แมลงวัน|🪰
worm|หนอน|🪱
snail|หอยทาก|🐌
scorpion|แมงป่อง|🦂
cricket|จิ้งหรีด|🦗
beetle|ด้วง|🪲
wing|ปีก|🪽
feather|ขนนก|🪶
nest|รังนก|🪺
web|ใยแมงมุม|🕸️
insect bite|แมลงกัดต่อย|🩹
bug spray|สเปรย์กันแมลง|🧴
caterpillar|หนอนผีเสื้อ|🐛` },

{ id: 'sea', name: 'สัตว์ทะเลและมหาสมุทร', en: 'Sea life', icon: '🐋', grp: 'nature', words: `
whale|วาฬ|🐋
dolphin|โลมา|🐬
shark|ฉลาม|🦈
octopus|หมึกยักษ์/ปลาหมึกสาย|🐙
crab|ปู|🦀
shrimp|กุ้ง|🦐
lobster|กุ้งมังกร|🦞
squid|ปลาหมึก|🦑
jellyfish|แมงกะพรุน|🪼
seal|แมวน้ำ|🦭
fish|ปลา|🐟
tropical fish|ปลาเขตร้อน|🐡
coral|ปะการัง|🪸
oyster|หอยนางรม|🦪
shell|เปลือกหอย|🐚
wave|คลื่น|🌊
anchor|สมอเรือ|⚓
sailboat|เรือใบ|⛵
ship|เรือใหญ่|🚢
lifebuoy|ห่วงชูชีพ|🛟
diving mask|หน้ากากดำน้ำ|🤿
fishing rod|คันเบ็ด|🎣
net|แห/อวน|🥅
island|เกาะ|🏝️
beach|ชายหาด|🏖️
sunset|พระอาทิตย์ตก|🌅
lighthouse|ประภาคาร|🗼
sandcastle|ปราสาททราย|🏰
umbrella|ร่ม|⛱️
sunscreen|ครีมกันแดด|🧴` },

{ id: 'plants', name: 'พืช ดอกไม้ และภูมิประเทศ', en: 'Plants & landscapes', icon: '🌳', grp: 'nature', words: `
tree|ต้นไม้|🌳
flower|ดอกไม้|🌸
rose|กุหลาบ|🌹
sunflower|ทานตะวัน|🌻
tulip|ทิวลิป|🌷
lotus|ดอกบัว|🪷
hibiscus|ชบา|🌺
cactus|กระบองเพชร|🌵
palm tree|ต้นปาล์ม|🌴
pine tree|ต้นสน|🌲
sprout|ต้นอ่อน|🌱
leaf|ใบไม้|🍃
fallen leaf|ใบไม้ร่วง|🍂
maple leaf|ใบเมเปิล|🍁
mushroom|เห็ด|🍄
bamboo|ไผ่|🎋
rice field|ทุ่งนา|🌾
herb|สมุนไพร|🌿
clover|โคลเวอร์|☘️
mountain|ภูเขา|⛰️
snow mountain|ภูเขาหิมะ|🏔️
volcano|ภูเขาไฟ|🌋
desert|ทะเลทราย|🏜️
national park|อุทยานแห่งชาติ|🏞️
rock|หิน|🪨
wood|ไม้/ท่อนไม้|🪵
bouquet|ช่อดอกไม้|💐
garden|สวน|🏡
seed|เมล็ดพันธุ์|🫘
forest|ป่า|🌲🌳` },

{ id: 'space', name: 'อวกาศและวิทยาศาสตร์', en: 'Space & science', icon: '🚀', grp: 'nature', words: `
sun|ดวงอาทิตย์|☀️
moon|ดวงจันทร์|🌙
star|ดาว|⭐
planet|ดาวเคราะห์|🪐
earth|โลก|🌍
rocket|จรวด|🚀
astronaut|นักบินอวกาศ|🧑‍🚀
telescope|กล้องโทรทรรศน์|🔭
comet|ดาวหาง|☄️
satellite|ดาวเทียม|🛰️
UFO|จานบิน|🛸
galaxy|กาแลคซี|🌌
microscope|กล้องจุลทรรศน์|🔬
atom|อะตอม|⚛️
magnet|แม่เหล็ก|🧲
battery|แบตเตอรี่|🔋
electricity|ไฟฟ้า|⚡
gravity|แรงโน้มถ่วง|🍎
DNA|ดีเอ็นเอ|🧬
robot|หุ่นยนต์|🤖
chemistry|เคมี|⚗️
light bulb|หลอดไฟ|💡
experiment|การทดลอง|🧪
rainbow|รุ้ง|🌈
tornado|พายุทอร์นาโด|🌪️
lightning|ฟ้าแลบ|🌩️
snowflake|เกล็ดหิมะ|❄️
fire|ไฟ|🔥
droplet|หยดน้ำ|💧
fossil|ฟอสซิล|🦴` },

/* ───────── สิ่งของและสถานที่ ───────── */
{ id: 'gadgets', name: 'เครื่องใช้ไฟฟ้าและอุปกรณ์ดิจิทัล', en: 'Gadgets & electronics', icon: '📱', grp: 'things', words: `
smartphone|สมาร์ตโฟน|📱
laptop|แล็ปท็อป|💻
keyboard|คีย์บอร์ด|⌨️
speaker|ลำโพง|🔊
microphone|ไมโครโฟน|🎤
camera|กล้องถ่ายรูป|📷
video camera|กล้องวิดีโอ|🎥
headphones|หูฟัง|🎧
smartwatch|นาฬิกาอัจฉริยะ|⌚
flashlight|ไฟฉาย|🔦
radio|วิทยุ|📻
telephone|โทรศัพท์บ้าน|☎️
game console|เครื่องเล่นเกม|🎮
television|โทรทัศน์|📺
projector|โปรเจกเตอร์|📽️
fax machine|เครื่องแฟกซ์|📠
calculator|เครื่องคิดเลข|🧮
hard drive|ฮาร์ดดิสก์|💽
memory card|เมมโมรี่การ์ด|💾
power bank|พาวเวอร์แบงก์|🔋
charger|ที่ชาร์จ|🔌
antenna|เสาอากาศ|📡
alarm|นาฬิกาปลุก/สัญญาณเตือน|🚨
pager|เพจเจอร์|📟
CD|แผ่นซีดี|💿
joystick|จอยสติ๊ก|🕹️
fan|พัดลม|🪭
air conditioner|เครื่องปรับอากาศ|❄️
washing machine|เครื่องซักผ้า|🫧
rice cooker|หม้อหุงข้าว|🍚` },

{ id: 'tools', name: 'เครื่องมือช่างและอุปกรณ์', en: 'Tools & hardware', icon: '🔨', grp: 'things', words: `
hammer|ค้อน|🔨
screwdriver|ไขควง|🪛
wrench|ประแจ|🔧
saw|เลื่อย|🪚
bolt|สลักเกลียว/น็อต|🔩
pliers|คีม|🗜️
tape measure|ตลับเมตร|📏
ladder|บันได|🪜
toolbox|กล่องเครื่องมือ|🧰
axe|ขวาน|🪓
shovel|พลั่ว|🪏
rope|เชือก|🪢
nail|ตะปู|📌
paintbrush|พู่กัน/แปรงทาสี|🖌️
bucket|ถัง|🪣
work gloves|ถุงมือทำงาน|🧤
helmet|หมวกนิรภัย|⛑️
chain|โซ่|⛓️
hook|ตะขอ|🪝
broom|ไม้กวาด|🧹
sponge|ฟองน้ำ|🧽
needle|เข็มเย็บผ้า|🪡
thread|ด้าย|🧵
scissors|กรรไกร|✂️
knife|มีด|🔪
glue|กาว|🧴
lock|แม่กุญแจ|🔒
key|กุญแจ|🔑
magnifying glass|แว่นขยาย|🔍
level|ระดับน้ำ|📐` },

{ id: 'school', name: 'โรงเรียนและเครื่องเขียน', en: 'School & stationery', icon: '🎒', grp: 'things', words: `
pen|ปากกา|🖊️
pencil|ดินสอ|✏️
eraser|ยางลบ|🩹
book|หนังสือ|📕
notebook|สมุด|📓
ruler|ไม้บรรทัด|📏
backpack|กระเป๋านักเรียน|🎒
teacher|ครู|🧑‍🏫
student|นักเรียน|🧑‍🎓
classroom|ห้องเรียน|🏫
homework|การบ้าน|📝
library|ห้องสมุด|📚
diploma|ใบปริญญา|🎓
globe|ลูกโลก|🌐
map|แผนที่|🗺️
crayon|สีเทียน|🖍️
paper|กระดาษ|📄
dictionary|พจนานุกรม|📖
timetable|ตารางเรียน|🗓️
blackboard|กระดานดำ|⬛
chalk|ชอล์ก|🧱
scholarship|ทุนการศึกษา|💰
graduation|พิธีรับปริญญา|🎉
lecture|การบรรยาย|🎙️
exam|การสอบ|✅
grade|เกรด/คะแนน|💯
subject|วิชา|📘
lunch box|กล่องข้าว|🍱
school bus|รถโรงเรียน|🚌
uniform|เครื่องแบบ|👔` },

{ id: 'toys', name: 'ของเล่นและสนามเด็กเล่น', en: 'Toys & playground', icon: '🧸', grp: 'things', words: `
doll|ตุ๊กตา|🪆
teddy bear|ตุ๊กตาหมี|🧸
ball|ลูกบอล|⚽
kite|ว่าว|🪁
balloon|ลูกโป่ง|🎈
puzzle|จิ๊กซอว์|🧩
dice|ลูกเต๋า|🎲
playing cards|ไพ่|🃏
yo-yo|โยโย่|🪀
building blocks|ตัวต่อ|🧱
slide|สไลเดอร์|🛝
bicycle|จักรยาน|🚲
skateboard|สเก็ตบอร์ด|🛹
roller skates|โรลเลอร์เบลด|🛼
bubbles|ฟองสบู่|🫧
toy car|รถของเล่น|🚗
toy train|รถไฟของเล่น|🚂
robot toy|หุ่นยนต์ของเล่น|🤖
sandbox|กระบะทราย|🏖️
swing|ชิงช้า|🎠
carousel|ม้าหมุน|🎡
rattle|กรุ๋งกริ๋ง|🔔
crayon box|กล่องสี|🖍️
drum|กลอง|🥁
magic wand|ไม้กายสิทธิ์|🪄
piñata|พินญาตา|🪅
party hat|หมวกปาร์ตี้|🥳
coloring book|สมุดระบายสี|🎨
board game|เกมกระดาน|♟️
action figure|ฟิกเกอร์|🦸` },

{ id: 'town2', name: 'สถานที่และอาคารในเมือง', en: 'Buildings & landmarks', icon: '🏙️', grp: 'things', words: `
bank|ธนาคาร|🏦
post office|ที่ทำการไปรษณีย์|🏤
police station|สถานีตำรวจ|🚓
fire station|สถานีดับเพลิง|🚒
school|โรงเรียน|🏫
church|โบสถ์|⛪
mosque|มัสยิด|🕌
temple|วัด|🛕
stadium|สนามกีฬา|🏟️
park|สวนสาธารณะ|🌳
zoo|สวนสัตว์|🦁
bakery|ร้านเบเกอรี่|🥖
cafe|ร้านกาแฟ|☕
barber shop|ร้านตัดผมชาย|💈
gym|ยิม/ฟิตเนส|🏋️
cinema|โรงภาพยนตร์|🎬
pharmacy|ร้านขายยา|💊
gas station|ปั๊มน้ำมัน|⛽
bridge|สะพาน|🌉
fountain|น้ำพุ|⛲
castle|ปราสาท|🏰
factory|โรงงาน|🏭
farm|ฟาร์ม|🚜
tent|เต็นท์|⛺
tower|หอคอย|🗼
statue|รูปปั้น|🗽
convenience store|ร้านสะดวกซื้อ|🏪
department store|ห้างสรรพสินค้า|🏬
hotel|โรงแรม|🏨
airport|สนามบิน|🛫` },

{ id: 'vehicles', name: 'ยานพาหนะต่าง ๆ', en: 'Vehicles', icon: '🚌', grp: 'things', words: `
bus|รถบัส|🚌
taxi|แท็กซี่|🚕
truck|รถบรรทุก|🚚
motorcycle|มอเตอร์ไซค์|🏍️
train|รถไฟ|🚆
boat|เรือเล็ก|🚤
airplane|เครื่องบิน|✈️
helicopter|เฮลิคอปเตอร์|🚁
ambulance|รถพยาบาล|🚑
tuk-tuk|รถตุ๊กตุ๊ก|🛺
scooter|สกูตเตอร์|🛵
tractor|รถแทรกเตอร์|🚜
fire truck|รถดับเพลิง|🚒
police car|รถตำรวจ|🚓
van|รถตู้|🚐
cable car|กระเช้าลอยฟ้า|🚠
canoe|เรือแคนู|🛶
bicycle|จักรยาน|🚲
subway|รถไฟใต้ดิน|🚇
tram|รถราง|🚋
monorail|โมโนเรล|🚝
cruise ship|เรือสำราญ|🛳️
ferry|เรือข้ามฟาก|⛴️
parachute|ร่มชูชีพ|🪂
wheelchair|รถเข็นผู้ป่วย|🦽
stroller|รถเข็นเด็ก|🍼
skateboard|สเก็ตบอร์ด|🛹
racing car|รถแข่ง|🏎️
pickup truck|รถกระบะ|🛻
rocket|จรวด|🚀` },

{ id: 'countries', name: 'ประเทศ ทวีป และสัญชาติ', en: 'Countries & nationalities', icon: '🌏', grp: 'things', words: `
Thailand|ประเทศไทย|🇹🇭
Japan|ญี่ปุ่น|🇯🇵
China|จีน|🇨🇳
Korea|เกาหลี|🇰🇷
India|อินเดีย|🇮🇳
America|อเมริกา|🇺🇸
England|อังกฤษ|🇬🇧
France|ฝรั่งเศส|🇫🇷
Germany|เยอรมนี|🇩🇪
Italy|อิตาลี|🇮🇹
Australia|ออสเตรเลีย|🇦🇺
Canada|แคนาดา|🇨🇦
Russia|รัสเซีย|🇷🇺
Brazil|บราซิล|🇧🇷
Singapore|สิงคโปร์|🇸🇬
Malaysia|มาเลเซีย|🇲🇾
Vietnam|เวียดนาม|🇻🇳
Indonesia|อินโดนีเซีย|🇮🇩
Philippines|ฟิลิปปินส์|🇵🇭
Myanmar|เมียนมา|🇲🇲
Laos|ลาว|🇱🇦
Cambodia|กัมพูชา|🇰🇭
Spain|สเปน|🇪🇸
Egypt|อียิปต์|🇪🇬
Mexico|เม็กซิโก|🇲🇽
Switzerland|สวิตเซอร์แลนด์|🇨🇭
Turkey|ตุรกี|🇹🇷
New Zealand|นิวซีแลนด์|🇳🇿
Asia|ทวีปเอเชีย|🌏
Europe|ทวีปยุโรป|🌍` },

{ id: 'colors', name: 'สีและรูปทรง', en: 'Colors & shapes', icon: '🎨', grp: 'things', words: `
red|สีแดง|🔴
orange|สีส้ม|🟠
yellow|สีเหลือง|🟡
green|สีเขียว|🟢
blue|สีน้ำเงิน/ฟ้า|🔵
purple|สีม่วง|🟣
brown|สีน้ำตาล|🟤
black|สีดำ|⚫
white|สีขาว|⚪
pink|สีชมพู|🩷
gray|สีเทา|🩶
light blue|สีฟ้าอ่อน|🩵
gold|สีทอง|🥇
silver|สีเงิน|🥈
bronze|สีบรอนซ์|🥉
circle|วงกลม|⭕
square|สี่เหลี่ยมจัตุรัส|🟦
triangle|สามเหลี่ยม|🔺
star shape|รูปดาว|⭐
heart|หัวใจ|❤️
diamond|เพชร/ข้าวหลามตัด|🔶
arrow|ลูกศร|➡️
cross|กากบาท|❌
line|เส้น|➖
dot|จุด|🔘
rainbow colors|สีรุ้ง|🌈
paint|สี/ทาสี|🖌️
palette|จานสี|🎨
dark|เข้ม/มืด|🌑
bright|สว่าง/สดใส|🌞` },

/* ───────── อาหาร บันเทิง วัฒนธรรม ───────── */
{ id: 'thaifood', name: 'อาหารไทยและอาหารจานหลัก', en: 'Thai & main dishes', icon: '🍜', grp: 'culture', words: `
pad thai|ผัดไทย|🍜
tom yum soup|ต้มยำ|🍲
green curry|แกงเขียวหวาน|🥘
papaya salad|ส้มตำ|🥗
fried rice|ข้าวผัด|🍛
sticky rice|ข้าวเหนียว|🍙
satay|สะเต๊ะ|🍢
spring roll|ปอเปี๊ยะ|🥠
dumpling|เกี๊ยว/ซาลาเปา|🥟
grilled chicken|ไก่ย่าง|🍗
steak|สเต๊ก|🥩
omelet|ไข่เจียว|🍳
congee|โจ๊ก|🥣
boiled egg|ไข่ต้ม|🥚
curry puff|กะหรี่ปั๊บ|🥐
fish ball|ลูกชิ้นปลา|🍥
rice cracker|ข้าวเกรียบ|🍘
sushi|ซูชิ|🍣
ramen|ราเมน|🍝
bento|เบนโตะ|🍱
fondue|ฟองดู|🫕
tamale|ทามาเล|🫔
flatbread|ขนมปังแผ่น|🫓
stuffed flatbread|โรตี|🥙
hot pot|หม้อไฟ/สุกี้|♨️
stir-fry|ผัด|🥡
pasta|พาสต้า|🍽️
pizza|พิซซ่า|🍕
hamburger|แฮมเบอร์เกอร์|🍔
sandwich|แซนด์วิช|🥪` },

{ id: 'snacks', name: 'ขนม เบเกอรี่ และของหวาน', en: 'Snacks & desserts', icon: '🍰', grp: 'culture', words: `
cake|เค้ก|🍰
birthday cake|เค้กวันเกิด|🎂
cupcake|คัพเค้ก|🧁
donut|โดนัท|🍩
cookie|คุกกี้|🍪
chocolate|ช็อกโกแลต|🍫
candy|ลูกอม|🍬
lollipop|อมยิ้ม|🍭
ice cream|ไอศกรีม|🍦
shaved ice|น้ำแข็งไส|🍧
popcorn|ป๊อปคอร์น|🍿
pie|พาย|🥧
pancake|แพนเค้ก|🥞
waffle|วาฟเฟิล|🧇
croissant|ครัวซองต์|🥐
bagel|เบเกิล|🥯
bread|ขนมปัง|🍞
baguette|บาแกต|🥖
pretzel|เพรตเซล|🥨
cheese|ชีส|🧀
butter|เนยสด|🧈
honey|น้ำผึ้ง|🍯
french fries|เฟรนช์ฟรายส์|🍟
hot dog|ฮอตดอก|🌭
taco|ทาโก้|🌮
burrito|บูร์ริโต|🌯
bacon|เบคอน|🥓
mochi|โมจิ|🍡
custard|คัสตาร์ด|🍮
peanut|ถั่วลิสง|🥜` },

{ id: 'drinks', name: 'เครื่องดื่ม', en: 'Drinks', icon: '🥤', grp: 'culture', words: `
water|น้ำเปล่า|💧
milk|นม|🥛
coffee|กาแฟ|☕
tea|ชา|🍵
juice|น้ำผลไม้|🧃
soda|น้ำอัดลม|🥤
beer|เบียร์|🍺
wine|ไวน์|🍷
cocktail|ค็อกเทล|🍸
whisky|วิสกี้|🥃
champagne|แชมเปญ|🍾
coconut water|น้ำมะพร้าว|🥥
bubble tea|ชานมไข่มุก|🧋
sake|สาเก|🍶
mate|ชามาเต|🧉
ice|น้ำแข็ง|🧊
teapot|กาน้ำชา|🫖
cheers|ชนแก้ว|🥂
tropical drink|เครื่องดื่มเขตร้อน|🍹
tumbler|แก้วน้ำ|🫗
beer mugs|แก้วเบียร์|🍻
hot drink|เครื่องดื่มร้อน|♨️
straw|หลอด|🥢
mineral water|น้ำแร่|🚰
smoothie|สมูทตี้|🍓
iced coffee|กาแฟเย็น|🧊☕
milk tea|ชานม|🍼
lemonade|น้ำมะนาว|🍋
herbal drink|เครื่องดื่มสมุนไพร|🌿
energy drink|เครื่องดื่มชูกำลัง|⚡` },

{ id: 'fruitveg2', name: 'ผลไม้ ผัก และวัตถุดิบเพิ่มเติม', en: 'More fruits, vegetables & ingredients', icon: '🍓', grp: 'culture', words: `
apple|แอปเปิล|🍎
banana|กล้วย|🍌
mango|มะม่วง|🥭
pineapple|สับปะรด|🍍
watermelon|แตงโม|🍉
grapes|องุ่น|🍇
strawberry|สตรอว์เบอร์รี|🍓
orange|ส้ม|🍊
peach|พีช/ลูกท้อ|🍑
cherry|เชอร์รี|🍒
coconut|มะพร้าว|🥥
kiwi|กีวี|🥝
avocado|อะโวคาโด|🥑
tomato|มะเขือเทศ|🍅
potato|มันฝรั่ง|🥔
carrot|แครอท|🥕
corn|ข้าวโพด|🌽
chili|พริก|🌶️
cucumber|แตงกวา|🥒
broccoli|บรอกโคลี|🥦
garlic|กระเทียม|🧄
onion|หอมหัวใหญ่|🧅
eggplant|มะเขือยาว|🍆
pumpkin|ฟักทอง|🎃
lettuce|ผักกาดหอม|🥬
pear|ลูกแพร์|🍐
melon|เมลอน|🍈
blueberry|บลูเบอร์รี|🫐
olive|มะกอก|🫒
bell pepper|พริกหยวก|🫑` },

{ id: 'cooking', name: 'การทำอาหารและรสชาติ', en: 'Cooking & flavors', icon: '👨‍🍳', grp: 'culture', words: `
boil|ต้ม|♨️
fry|ทอด/ผัด|🍳
bake|อบ|🧁
grill|ย่าง|🔥
steam|นึ่ง|💨
chop|สับ/หั่น|🔪
stir|คน|🥄
pour|เท|🫗
mix|ผสม|🥣
peel|ปอกเปลือก|🍌
taste|ชิม|👅
smell|ได้กลิ่น|👃
serve|เสิร์ฟ|🍽️
recipe|สูตรอาหาร|📖
ingredient|ส่วนผสม|🧂
spicy|เผ็ด|🌶️
delicious|อร่อย|😋
fresh|สด|🥬
raw|ดิบ|🥩
cooked|สุก|✅
crispy|กรอบ|🍟
juicy|ฉ่ำ|💦
chef|เชฟ|🧑‍🍳
menu|เมนู|📜
meal|มื้ออาหาร|🍱
snack|ของว่าง|🍿
breakfast|อาหารเช้า|🥞
lunch|อาหารกลางวัน|🥗
dinner|อาหารเย็น|🍝
leftover|ของเหลือ|🥡` },

{ id: 'music', name: 'ดนตรี ศิลปะ และความบันเทิง', en: 'Music, arts & entertainment', icon: '🎸', grp: 'culture', words: `
guitar|กีตาร์|🎸
piano|เปียโน|🎹
drums|กลอง|🥁
violin|ไวโอลิน|🎻
trumpet|ทรัมเป็ต|🎺
saxophone|แซกโซโฟน|🎷
song|เพลง|🎵
music|ดนตรี|🎶
concert|คอนเสิร์ต|🎤
movie|ภาพยนตร์|🎬
theater|โรงละคร|🎭
painting|ภาพวาด|🖼️
photograph|ภาพถ่าย|📷
dance|เต้นรำ|💃
singer|นักร้อง|🧑‍🎤
popcorn|ป๊อปคอร์น|🍿
ticket|ตั๋ว|🎟️
circus|ละครสัตว์|🎪
amusement park|สวนสนุก|🎢
ferris wheel|ชิงช้าสวรรค์|🎡
video game|วิดีโอเกม|🎮
magic|มายากล|🪄
book|หนังสือ|📚
comic|การ์ตูน|💥
newspaper|หนังสือพิมพ์|📰
magazine|นิตยสาร|📖
podcast|พอดแคสต์|🎙️
band|วงดนตรี|🎼
sculpture|ประติมากรรม|🗿
karaoke|คาราโอเกะ|🎧` },

{ id: 'sports2', name: 'กีฬาและการออกกำลังกาย', en: 'Sports & exercise', icon: '⚽', grp: 'culture', words: `
football|ฟุตบอล|⚽
basketball|บาสเกตบอล|🏀
tennis|เทนนิส|🎾
badminton|แบดมินตัน|🏸
volleyball|วอลเลย์บอล|🏐
baseball|เบสบอล|⚾
golf|กอล์ฟ|⛳
swimming|ว่ายน้ำ|🏊
running|วิ่ง|🏃
cycling|ปั่นจักรยาน|🚴
boxing|มวย|🥊
yoga|โยคะ|🧘
skiing|สกี|⛷️
surfing|เล่นกระดานโต้คลื่น|🏄
weightlifting|ยกน้ำหนัก|🏋️
trophy|ถ้วยรางวัล|🏆
medal|เหรียญรางวัล|🏅
martial arts|ศิลปะการต่อสู้|🥋
rugby|รักบี้|🏉
table tennis|ปิงปอง|🏓
bowling|โบว์ลิ่ง|🎳
archery|ยิงธนู|🏹
chess|หมากรุก|♟️
rowing|พายเรือ|🚣
climbing|ปีนเขา|🧗
horse riding|ขี่ม้า|🏇
ice hockey|ไอซ์ฮอกกี้|🏒
stadium|สนามกีฬา|🏟️
referee|ผู้ตัดสิน|🧑‍⚖️
goal|ประตู/เป้าหมาย|🥅` },

{ id: 'celebrate', name: 'เทศกาลและโอกาสพิเศษ', en: 'Festivals & celebrations', icon: '🎉', grp: 'culture', words: `
birthday|วันเกิด|🎂
gift|ของขวัญ|🎁
wedding|งานแต่งงาน|💒
party|งานเลี้ยง|🎉
fireworks|ดอกไม้ไฟ|🎆
Songkran|สงกรานต์|💦
Loy Krathong|ลอยกระทง|🏮
Christmas|คริสต์มาส|🎄
New Year|ปีใหม่|🎊
Halloween|ฮาโลวีน|🎃
Valentine's Day|วันวาเลนไทน์|💝
Easter|อีสเตอร์|🐣
candle|เทียน|🕯️
congratulations|ขอแสดงความยินดี|🥳
holiday|วันหยุด|🏖️
anniversary|วันครบรอบ|💑
invitation|บัตรเชิญ|💌
ring|แหวน|💍
bride|เจ้าสาว|👰
groom|เจ้าบ่าว|🤵
flowers|ช่อดอกไม้|💐
prayer|การสวดมนต์|🙏
monk|พระภิกษุ|🧘
Chinese New Year|ตรุษจีน|🧧
lantern|โคมไฟ|🪔
decorations|ของตกแต่ง|🎀
toast|การดื่มอวยพร|🥂
confetti|กระดาษโปรย|🪩
greeting card|การ์ดอวยพร|✉️
good luck|โชคดี|🍀` },

/* ───────── คนและอาชีพ ───────── */
{ id: 'people2', name: 'ผู้คน รูปร่างหน้าตา และวัย', en: 'People & appearance', icon: '👥', grp: 'people', words: `
baby|ทารก|👶
boy|เด็กผู้ชาย|👦
girl|เด็กผู้หญิง|👧
man|ผู้ชาย|👨
woman|ผู้หญิง|👩
elderly man|ผู้สูงอายุชาย|👴
elderly woman|ผู้สูงอายุหญิง|👵
friend|เพื่อน|🧑‍🤝‍🧑
couple|คู่รัก|💑
twins|แฝด|👯
king|พระราชา|🤴
queen|พระราชินี|👸
bald|หัวล้าน|🧑‍🦲
beard|เครา|🧔
curly hair|ผมหยิก|🧑‍🦱
blond|ผมบลอนด์|👱
red hair|ผมแดง|🧑‍🦰
white hair|ผมขาว|🧑‍🦳
glasses|แว่นตา|👓
pregnant|ตั้งครรภ์|🤰
wheelchair user|ผู้ใช้รถเข็น|🧑‍🦽
tall person|คนตัวสูง|🙆
crowd|ฝูงชน|👥
family|ครอบครัว|👨‍👩‍👧‍👦
stranger|คนแปลกหน้า|🕵️
guest|แขก|🧑‍💼
tourist|นักท่องเที่ยว|🧳
neighbor|เพื่อนบ้าน|🏘️
ghost|ผี|👻
angel|นางฟ้า|👼` },

{ id: 'jobs2', name: 'อาชีพเพิ่มเติม', en: 'More occupations', icon: '🧑‍🔧', grp: 'people', words: `
chef|พ่อครัว|🧑‍🍳
farmer|เกษตรกร|🧑‍🌾
pilot|นักบิน|🧑‍✈️
firefighter|นักดับเพลิง|🧑‍🚒
judge|ผู้พิพากษา|🧑‍⚖️
mechanic|ช่างเครื่อง|🧑‍🔧
scientist|นักวิทยาศาสตร์|🧑‍🔬
artist|ศิลปิน|🧑‍🎨
programmer|โปรแกรมเมอร์|🧑‍💻
factory worker|คนงานโรงงาน|🧑‍🏭
office worker|พนักงานออฟฟิศ|🧑‍💼
police officer|ตำรวจ|👮
construction worker|คนงานก่อสร้าง|👷
soldier|ทหาร|💂
detective|นักสืบ|🕵️
astronaut|นักบินอวกาศ|🧑‍🚀
musician|นักดนตรี|🧑‍🎤
photographer|ช่างภาพ|📸
barber|ช่างตัดผม|💈
tailor|ช่างตัดเสื้อ|🧵
baker|คนทำขนมปัง|🥖
fisherman|ชาวประมง|🎣
lawyer|ทนายความ|⚖️
teacher assistant|ผู้ช่วยครู|🧑‍🏫
barista|บาริสต้า|☕
waiter|พนักงานเสิร์ฟ|🤵
mail carrier|บุรุษไปรษณีย์|📮
cleaner|พนักงานทำความสะอาด|🧹
delivery rider|ไรเดอร์ส่งของ|🛵
vendor|พ่อค้าแม่ค้า|🛒` },

{ id: 'qwords', name: 'คำถาม สรรพนาม และคำเชื่อม', en: 'Question words & pronouns', icon: '❓', grp: 'daily', words: `
who|ใคร|🙋
what|อะไร|❓
where|ที่ไหน|📍
when|เมื่อไหร่|⏰
why|ทำไม|🤔
how|อย่างไร|🛠️
which|อันไหน|👉
how much|เท่าไหร่|💲
how many|กี่อัน|🔢
how long|นานเท่าไหร่|⏳
I|ฉัน/ผม|🙋‍♂️
you|คุณ|🫵
he|เขา (ชาย)|👨
she|เขา (หญิง)|👩
we|พวกเรา|👥
they|พวกเขา|🧑‍🤝‍🧑
it|มัน|🔹
my|ของฉัน|🫴
your|ของคุณ|🫶
this|นี่|👇
that|นั่น|🫳
here|ที่นี่|📌
there|ที่นั่น|👈
and|และ|➕
but|แต่|⚖️
because|เพราะว่า|💡
if|ถ้า|🔀
or|หรือ|🔁
yes|ใช่|✅
no|ไม่ใช่|⛔` },

{ id: 'verbs2', name: 'คำกริยาเพิ่มเติม', en: 'More verbs', icon: '🏃', grp: 'daily', words: `
run|วิ่ง|🏃
walk|เดิน|🚶
jump|กระโดด|🤸
swim|ว่ายน้ำ|🏊
sleep|นอน|😴
eat|กิน|🍽️
drink|ดื่ม|🥤
read|อ่าน|📖
write|เขียน|✍️
speak|พูด|🗣️
listen|ฟัง|👂
see|เห็น|👀
think|คิด|💭
love|รัก|❤️
cry|ร้องไห้|😭
laugh|หัวเราะ|😂
smile|ยิ้ม|😊
sing|ร้องเพลง|🎤
dance|เต้น|💃
cook|ทำอาหาร|🍳
drive|ขับรถ|🚗
fly|บิน|✈️
ride|ขี่|🏇
climb|ปีน|🧗
throw|ขว้าง|🎯
catch|จับ|🧤
push|ผลัก|👉
pull|ดึง|🪢
cut|ตัด|✂️
draw|วาด|✏️
paint|ทาสี|🎨
play|เล่น|🎮
study|เรียน|📚
work|ทำงาน|💼
give|ให้|🎁
take|เอา/รับ|🤲
send|ส่ง|📤
find|หา/พบ|🔍
forget|ลืม|🫥
remember|จำ|🧠` },

{ id: 'adjectives2', name: 'คำคุณศัพท์และความรู้สึกเพิ่มเติม', en: 'More adjectives', icon: '✨', grp: 'daily', words: `
hot|ร้อน|🥵
cold|หนาว/เย็น|🥶
happy|มีความสุข|😄
sad|เศร้า|😢
angry|โกรธ|😡
tired|เหนื่อย|😩
hungry|หิว|🤤
thirsty|กระหายน้ำ|🥵💧
sleepy|ง่วง|🥱
scared|กลัว|😨
surprised|ประหลาดใจ|😲
bored|เบื่อ|😑
excited|ตื่นเต้น|🤩
sick|ป่วย|🤒
healthy|แข็งแรง|💪
beautiful|สวย|🌺
ugly|น่าเกลียด|🤢
smart|ฉลาด|🧠
funny|ตลก|🤣
strong|แข็งแรง/แกร่ง|🦾
weak|อ่อนแอ|🫠
rich|รวย|🤑
poor|จน|🪙
young|อ่อนวัย|🧒
soft|นุ่ม|🧸
hard|แข็ง|🪨
wet|เปียก|🌧️
sharp|คม|🗡️
sweet|หวาน|🍬
loud|ดัง|📢` }
);
