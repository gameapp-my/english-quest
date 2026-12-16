/* สถานการณ์ทางการแพทย์ (เจ้าหน้าที่/แพทย์/พยาบาล/นักเทคนิคการแพทย์ ดูแลผู้ป่วยต่างชาติ) */
window.EG_SITS = window.EG_SITS || [];
window.EG_SITS.push(
{ id: 'm-reg', name: 'ลงทะเบียนที่คลินิก/โรงพยาบาล', en: 'Registration & reception', icon: '🗂️', grp: 'health',
ph: `Do you have an appointment?|คุณมีนัดหมายไว้ไหมคะ
May I have your passport or ID card?|ขอหนังสือเดินทางหรือบัตรประจำตัวด้วยค่ะ
Please fill out this form.|กรุณากรอกแบบฟอร์มนี้ค่ะ
Is this your first visit?|นี่เป็นการมาครั้งแรกของคุณใช่ไหมคะ
Please take a seat.|เชิญนั่งรอค่ะ
The doctor will see you shortly.|แพทย์จะตรวจให้คุณในอีกสักครู่ค่ะ
Please wait until your number is called.|กรุณารอจนกว่าจะเรียกหมายเลขของคุณค่ะ
Here is your queue number.|นี่คือบัตรคิวของคุณค่ะ`,
dl: [{ t: 'Registering a new patient', th: 'ลงทะเบียนผู้ป่วยใหม่', role: 'คุณคือ: เจ้าหน้าที่ต้อนรับ', l: `
y|Good morning. Do you have an appointment?|สวัสดีตอนเช้าค่ะ คุณมีนัดไว้ไหมคะ
o|No, I don't. It's my first time here.|ไม่มีครับ ผมมาที่นี่เป็นครั้งแรก
y|That's fine. May I have your passport, please?|ไม่เป็นไรค่ะ ขอหนังสือเดินทางด้วยค่ะ
o|Here you are. Do I need to fill out a form?|นี่ครับ ต้องกรอกแบบฟอร์มไหม
y|Yes, please fill out this form and take a seat.|ค่ะ กรุณากรอกแบบฟอร์มนี้แล้วนั่งรอค่ะ
o|Thank you. How long is the wait?|ขอบคุณครับ ต้องรอนานแค่ไหน` }] },

{ id: 'm-hx', name: 'ซักประวัติอาการ', en: 'Taking a history', icon: '📝', grp: 'health',
ph: `What brings you in today?|วันนี้คุณมาด้วยอาการอะไรคะ
How long have you had these symptoms?|คุณมีอาการเหล่านี้มานานแค่ไหนแล้ว
Where does it hurt?|เจ็บตรงไหนคะ
Is the pain constant, or does it come and go?|ปวดตลอดเวลา หรือเป็น ๆ หาย ๆ
Do you have any chronic conditions?|คุณมีโรคประจำตัวไหม
Are you taking any medication?|ตอนนี้คุณกินยาอะไรอยู่ไหม
Do you smoke or drink alcohol?|คุณสูบบุหรี่หรือดื่มแอลกอฮอล์ไหม
Have you had any surgery before?|คุณเคยผ่าตัดมาก่อนไหม`,
dl: [{ t: 'Chief complaint', th: 'ซักอาการสำคัญ', role: 'คุณคือ: พยาบาล/แพทย์', l: `
y|What brings you in today?|วันนี้คุณมาด้วยอาการอะไรคะ
o|I've had a fever and a bad cough for three days.|ผมมีไข้และไอหนักมาสามวันแล้ว
y|Do you have a sore throat or shortness of breath?|เจ็บคอหรือหายใจลำบากไหมคะ
o|A sore throat, but no trouble breathing.|เจ็บคอครับ แต่ไม่ได้หายใจลำบาก
y|Do you have any chronic conditions?|คุณมีโรคประจำตัวไหมคะ
o|I have high blood pressure.|ผมเป็นความดันโลหิตสูงครับ` }] },

{ id: 'm-vital', name: 'วัดสัญญาณชีพ', en: 'Checking vital signs', icon: '🌡️', grp: 'health',
ph: `I'm going to check your blood pressure.|ดิฉันจะวัดความดันโลหิตนะคะ
Please sit and rest your arm on the table.|กรุณานั่งและวางแขนบนโต๊ะค่ะ
Relax and please don't talk.|ผ่อนคลายและอย่าพูดนะคะ
Your temperature is 38.2 degrees.|อุณหภูมิของคุณคือ 38.2 องศา
Your pulse is normal.|ชีพจรของคุณปกติ
I'm going to check your oxygen level.|ดิฉันจะวัดระดับออกซิเจนนะคะ
Let me weigh and measure you.|ขอชั่งน้ำหนักและวัดส่วนสูงนะคะ
Your blood pressure is a little high.|ความดันของคุณค่อนข้างสูงนิดหน่อย`,
dl: [{ t: 'Taking vital signs', th: 'วัดสัญญาณชีพ', role: 'คุณคือ: พยาบาล', l: `
y|I'm going to check your blood pressure. Please sit down.|ดิฉันจะวัดความดัน กรุณานั่งลงค่ะ
o|Okay. Which arm do you need?|ได้ครับ ใช้แขนข้างไหน
y|Your left arm, please. Relax and don't talk.|แขนซ้ายค่ะ ผ่อนคลายและอย่าพูดนะคะ
o|Is my blood pressure high?|ความดันผมสูงไหม
y|It's 150 over 95, a little high.|150 ต่อ 95 ค่อนข้างสูงค่ะ
o|I see. I forgot to take my medicine today.|เข้าใจแล้ว วันนี้ผมลืมกินยา` }] },

{ id: 'm-exam', name: 'ตรวจร่างกาย', en: 'Physical examination', icon: '🩺', grp: 'health',
ph: `Please lie down on the bed.|กรุณานอนบนเตียงค่ะ
I'm going to listen to your heart and lungs.|ดิฉันจะฟังเสียงหัวใจและปอดนะคะ
Take a deep breath.|หายใจเข้าลึก ๆ ค่ะ
Open your mouth and say "ah."|อ้าปากแล้วพูดว่า "อา" ค่ะ
Does it hurt when I press here?|กดตรงนี้เจ็บไหมคะ
Please take off your shirt.|กรุณาถอดเสื้อค่ะ
You can get dressed now.|คุณแต่งตัวได้แล้วค่ะ
Turn your head to the left.|หันศีรษะไปทางซ้ายค่ะ`,
dl: [{ t: 'Examining a patient', th: 'การตรวจร่างกาย', role: 'คุณคือ: แพทย์', l: `
y|Please lie down on the bed and relax.|กรุณานอนบนเตียงและผ่อนคลายนะคะ
o|Okay. Is the bed always this cold?|ได้ครับ เตียงเย็นแบบนี้ตลอดเลยเหรอ
y|I'm going to listen to your lungs. Take a deep breath.|ดิฉันจะฟังเสียงปอด หายใจเข้าลึก ๆ ค่ะ
o|Like this?|แบบนี้ใช่ไหมครับ
y|Good. Does it hurt when I press here?|ดีค่ะ กดตรงนี้เจ็บไหมคะ
o|Yes, a little on the right side.|เจ็บนิดหน่อยด้านขวาครับ` }] },

{ id: 'm-draw', name: 'เจาะเลือด', en: 'Blood draw (phlebotomy)', icon: '🩸', grp: 'health',
ph: `I'm going to take a blood sample.|ดิฉันจะเจาะเลือดนะคะ
Please roll up your sleeve.|กรุณาพับแขนเสื้อขึ้นค่ะ
Make a fist.|กำมือไว้ค่ะ
You'll feel a small pinch.|จะรู้สึกเจ็บแปล๊บเล็กน้อยนะคะ
Please hold still.|กรุณาอยู่นิ่ง ๆ ค่ะ
Open your hand.|แบมือออกค่ะ
Press here firmly for five minutes.|กดตรงนี้แน่น ๆ ห้านาทีค่ะ
Have you been fasting for eight hours?|คุณงดอาหารมาแปดชั่วโมงแล้วใช่ไหมคะ`,
dl: [{ t: 'Drawing blood', th: 'การเจาะเลือด', role: 'คุณคือ: นักเทคนิคการแพทย์/พยาบาล', l: `
y|Good morning. Have you been fasting for eight hours?|สวัสดีตอนเช้าค่ะ คุณงดอาหารมาแปดชั่วโมงแล้วใช่ไหมคะ
o|Yes, I haven't eaten since last night.|ใช่ครับ ผมไม่ได้กินอะไรตั้งแต่เมื่อคืน
y|Good. Please roll up your sleeve and make a fist.|ดีค่ะ กรุณาพับแขนเสื้อและกำมือไว้
o|I'm a little nervous about needles.|ผมกลัวเข็มนิดหน่อยครับ
y|Don't worry. You'll feel a small pinch. Please hold still.|ไม่ต้องกังวลค่ะ จะเจ็บแปล๊บนิดเดียว อยู่นิ่ง ๆ นะคะ
o|Okay. Is it finished?|ได้ครับ เสร็จแล้วหรือยัง` }] },

{ id: 'm-iv', name: 'ให้น้ำเกลือ', en: 'Starting an IV', icon: '💧', grp: 'health',
ph: `I'm going to start an IV line.|ดิฉันจะให้น้ำเกลือนะคะ
Which arm do you prefer?|คุณสะดวกใช้แขนข้างไหนคะ
Please keep your arm straight.|กรุณาเหยียดแขนให้ตรงค่ะ
Tell me if it hurts or swells.|ถ้าเจ็บหรือบวมกรุณาบอกดิฉันนะคะ
The saline will take about two hours.|น้ำเกลือจะใช้เวลาประมาณสองชั่วโมงค่ะ
Please don't touch the tube.|กรุณาอย่าจับสายนะคะ
Call us when the bag is almost empty.|เรียกเราเมื่อน้ำเกลือใกล้หมดนะคะ
Do you need to use the restroom first?|คุณต้องการเข้าห้องน้ำก่อนไหมคะ`,
dl: [{ t: 'Starting IV fluids', th: 'เริ่มให้สารน้ำ', role: 'คุณคือ: พยาบาล', l: `
y|The doctor ordered IV fluids for you. May I start now?|แพทย์สั่งให้น้ำเกลือคุณ ดิฉันเริ่มเลยได้ไหมคะ
o|Yes, please. Will it hurt?|ได้ครับ จะเจ็บไหม
y|Just a small pinch. Which arm do you prefer?|เจ็บนิดเดียวค่ะ คุณสะดวกใช้แขนข้างไหนคะ
o|My left arm is better.|แขนซ้ายสะดวกกว่าครับ
y|Please keep your arm straight. It will take about two hours.|กรุณาเหยียดแขนตรง ๆ ค่ะ จะใช้เวลาประมาณสองชั่วโมง
o|What should I do if it starts to swell?|ถ้ามันเริ่มบวมต้องทำอย่างไร` }] },

{ id: 'm-inj', name: 'ฉีดยา', en: 'Giving an injection', icon: '💉', grp: 'health',
ph: `I'm going to give you an injection.|ดิฉันจะฉีดยาให้นะคะ
Which arm do you use less?|คุณใช้แขนข้างไหนน้อยกว่าคะ
Please relax your arm.|กรุณาปล่อยแขนให้ผ่อนคลายค่ะ
Are you allergic to any medicine?|คุณแพ้ยาอะไรไหมคะ
It may sting for a moment.|อาจรู้สึกแสบเล็กน้อยค่ะ
Keep the area clean and dry.|รักษาบริเวณที่ฉีดให้สะอาดและแห้งค่ะ
A little soreness is normal.|มีอาการปวดเล็กน้อยเป็นเรื่องปกติค่ะ
Watch for swelling or redness.|ให้สังเกตอาการบวมแดงด้วยค่ะ`,
dl: [{ t: 'Giving a vaccine', th: 'ฉีดวัคซีน', role: 'คุณคือ: พยาบาล', l: `
y|I'm going to give you the flu vaccine. Are you allergic to any medicine?|ดิฉันจะฉีดวัคซีนไข้หวัดใหญ่ คุณแพ้ยาอะไรไหมคะ
o|No, I'm not allergic to anything.|ไม่ได้แพ้อะไรเลยครับ
y|Please relax your arm. It may sting for a moment.|กรุณาผ่อนคลายแขน อาจแสบนิดหนึ่งนะคะ
o|Okay. I'm ready.|ได้ครับ ผมพร้อมแล้ว
y|All done. Please wait fifteen minutes before you leave.|เสร็จแล้วค่ะ กรุณารอสิบห้านาทีก่อนกลับ
o|Is it normal to feel sore afterwards?|รู้สึกปวดหลังฉีดเป็นเรื่องปกติไหม` }] },

{ id: 'm-med', name: 'อธิบายการใช้ยา', en: 'Explaining medication', icon: '💊', grp: 'health',
ph: `Take this medicine three times a day.|กินยานี้วันละสามครั้งค่ะ
Take it after meals.|กินหลังอาหารค่ะ
Don't skip any doses.|อย่าข้ามมื้อยานะคะ
Finish the whole course of antibiotics.|กินยาปฏิชีวนะให้ครบทุกเม็ดค่ะ
Don't drink alcohol with this medicine.|ห้ามดื่มแอลกอฮอล์ร่วมกับยานี้ค่ะ
It may make you feel sleepy.|ยานี้อาจทำให้ง่วงนอนค่ะ
Store it in a cool, dry place.|เก็บในที่เย็นและแห้งค่ะ
Stop taking it and call us if you get a rash.|ถ้ามีผื่นให้หยุดยาและโทรหาเราค่ะ`,
dl: [{ t: 'Dispensing medicine', th: 'จ่ายยาและอธิบาย', role: 'คุณคือ: เภสัชกร', l: `
y|This is your antibiotic. Take one capsule three times a day after meals.|นี่คือยาปฏิชีวนะ กินหนึ่งแคปซูลวันละสามครั้งหลังอาหารค่ะ
o|For how many days?|กินกี่วันครับ
y|For seven days. Please finish all of it.|เจ็ดวันค่ะ กรุณากินให้หมดทั้งหมด
o|Can I drink beer with it?|ดื่มเบียร์ด้วยได้ไหมครับ
y|No, please avoid alcohol with this medicine.|ไม่ได้ค่ะ กรุณาหลีกเลี่ยงแอลกอฮอล์ขณะกินยานี้
o|I understand. What if I get a rash?|เข้าใจแล้วครับ ถ้ามีผื่นขึ้นล่ะ` }] },

{ id: 'm-spec', name: 'เก็บปัสสาวะและอุจจาระส่งตรวจ', en: 'Urine & stool specimens', icon: '🧫', grp: 'health',
ph: `Please collect a urine sample in this cup.|กรุณาเก็บปัสสาวะใส่ถ้วยนี้ค่ะ
Please use a midstream sample.|กรุณาเก็บปัสสาวะช่วงกลางค่ะ
Wash your hands first.|ล้างมือก่อนนะคะ
Don't touch the inside of the cup.|อย่าสัมผัสด้านในถ้วยนะคะ
Bring it back to the counter.|นำกลับมาที่เคาน์เตอร์นะคะ
Collect the first urine of the morning.|เก็บปัสสาวะแรกของตอนเช้าค่ะ
Here is a container for the stool sample.|นี่คือภาชนะสำหรับเก็บอุจจาระค่ะ
Please write your name on the label.|กรุณาเขียนชื่อบนฉลากค่ะ`,
dl: [{ t: 'Urine collection', th: 'การเก็บปัสสาวะ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|I need a urine sample for the test. Here is a cup.|ดิฉันต้องการปัสสาวะเพื่อส่งตรวจ นี่คือถ้วยค่ะ
o|How much should I collect?|ต้องเก็บเท่าไหร่ครับ
y|About half of the cup. Please use a midstream sample.|ประมาณครึ่งถ้วยค่ะ เก็บปัสสาวะช่วงกลางนะคะ
o|What does "midstream" mean?|"ช่วงกลาง" หมายถึงอะไรครับ
y|Start urinating in the toilet, then collect in the cup.|เริ่มปัสสาวะลงโถก่อน แล้วค่อยเก็บใส่ถ้วยค่ะ
o|I see. Where do I put the cup afterwards?|เข้าใจแล้ว เสร็จแล้วต้องวางถ้วยไว้ที่ไหน` }] },

{ id: 'm-img', name: 'เอกซเรย์ ซีที อัลตราซาวด์', en: 'X-ray, CT & ultrasound', icon: '🩻', grp: 'health',
ph: `You need a chest X-ray.|คุณต้องเอกซเรย์ปอดค่ะ
Please remove all metal objects.|กรุณาถอดของที่เป็นโลหะทั้งหมดค่ะ
Are you pregnant, or might you be?|คุณตั้งครรภ์หรืออาจตั้งครรภ์อยู่ไหมคะ
Hold your breath.|กลั้นหายใจค่ะ
Don't move.|อย่าขยับนะคะ
The scan takes about twenty minutes.|การสแกนใช้เวลาประมาณยี่สิบนาทีค่ะ
You may feel warm after the contrast injection.|คุณอาจรู้สึกอุ่นหลังฉีดสารทึบรังสีค่ะ
Do you have a pacemaker?|คุณใส่เครื่องกระตุ้นหัวใจไหมคะ`,
dl: [{ t: 'Before a chest X-ray', th: 'ก่อนเอกซเรย์ปอด', role: 'คุณคือ: นักรังสีการแพทย์', l: `
y|Please come in. I'll take a chest X-ray.|เชิญเข้ามาค่ะ ดิฉันจะเอกซเรย์ปอดให้
o|Do I need to take off my clothes?|ต้องถอดเสื้อผ้าไหมครับ
y|Please take off your shirt and remove your necklace.|กรุณาถอดเสื้อและสร้อยคอค่ะ
o|Okay. Is the X-ray safe?|ได้ครับ เอกซเรย์ปลอดภัยไหม
y|Yes, it's safe and very quick. Do you have a pacemaker?|ปลอดภัยและเร็วมากค่ะ คุณใส่เครื่องกระตุ้นหัวใจไหมคะ
o|No, I don't. What should I do now?|ไม่มีครับ แล้วต้องทำอย่างไรต่อ` }] },

{ id: 'm-consent', name: 'อธิบายหัตถการและขอความยินยอม', en: 'Explaining & consent', icon: '✍️', grp: 'health',
ph: `I'll explain the procedure to you.|ดิฉันจะอธิบายขั้นตอนให้คุณฟังค่ะ
This is a standard and safe procedure.|นี่เป็นหัตถการมาตรฐานและปลอดภัยค่ะ
There are some risks, such as bleeding.|มีความเสี่ยงบางอย่าง เช่น เลือดออกค่ะ
Do you have any questions?|คุณมีคำถามไหมคะ
Please sign the consent form.|กรุณาเซ็นใบยินยอมค่ะ
You may refuse at any time.|คุณปฏิเสธได้ทุกเมื่อค่ะ
Do you understand?|คุณเข้าใจไหมคะ
Would you like an interpreter?|คุณต้องการล่ามไหมคะ`,
dl: [{ t: 'Getting consent', th: 'ขอความยินยอม', role: 'คุณคือ: แพทย์', l: `
y|I'll explain the procedure. We will take a small sample of tissue.|ผมจะอธิบายขั้นตอน เราจะตัดชิ้นเนื้อเล็ก ๆ ไปตรวจ
o|Is it dangerous?|อันตรายไหมครับ
y|It's a standard procedure, but there is a small risk of bleeding.|เป็นหัตถการมาตรฐาน แต่มีความเสี่ยงเลือดออกเล็กน้อย
o|I see. Can I think about it?|เข้าใจแล้ว ขอคิดดูก่อนได้ไหม
y|Of course. You may refuse at any time.|ได้แน่นอน คุณปฏิเสธได้ทุกเมื่อ
o|Okay. Where do I sign if I agree?|ถ้าตกลงต้องเซ็นตรงไหน` }] },

{ id: 'm-pain', name: 'ประเมินความปวด', en: 'Pain assessment', icon: '😣', grp: 'health',
ph: `On a scale of zero to ten, how bad is the pain?|ถ้าให้คะแนน 0 ถึง 10 ปวดมากแค่ไหนคะ
Is it sharp or dull?|ปวดแบบแปลบ หรือปวดตื้อ ๆ คะ
Does the pain spread anywhere?|ปวดร้าวไปที่ไหนไหมคะ
When did it start?|เริ่มปวดตั้งแต่เมื่อไหร่คะ
What makes it better or worse?|อะไรทำให้ดีขึ้นหรือแย่ลงคะ
I'll give you something for the pain.|ดิฉันจะให้ยาแก้ปวดนะคะ
Let me know if the pain gets worse.|ถ้าปวดมากขึ้นกรุณาบอกดิฉันนะคะ
Point to where it hurts.|ชี้ตรงที่ปวดให้ดูหน่อยค่ะ`,
dl: [{ t: 'Asking about pain', th: 'ถามเรื่องอาการปวด', role: 'คุณคือ: พยาบาล', l: `
y|On a scale of zero to ten, how bad is your pain?|ถ้าให้คะแนน 0 ถึง 10 คุณปวดมากแค่ไหนคะ
o|About eight. It's really strong.|ประมาณแปดครับ ปวดมากจริง ๆ
y|Is it sharp or dull? Does it spread anywhere?|ปวดแปลบหรือปวดตื้อ ปวดร้าวไปที่ไหนไหมคะ
o|It's sharp, and it goes to my back.|ปวดแปลบ และร้าวไปที่หลังครับ
y|I'll tell the doctor and give you something for the pain.|ดิฉันจะแจ้งแพทย์และให้ยาแก้ปวดค่ะ
o|Thank you. How long will it take to work?|ขอบคุณครับ ยาออกฤทธิ์นานแค่ไหน` }] },

{ id: 'm-allergy', name: 'ประวัติแพ้ยาและแพ้อาหาร', en: 'Allergy & drug history', icon: '⚠️', grp: 'health',
ph: `Are you allergic to any medication?|คุณแพ้ยาอะไรไหมคะ
What happens when you take it?|เกิดอะไรขึ้นเมื่อคุณกินยานั้นคะ
Have you reacted to food or latex?|คุณเคยแพ้อาหารหรือยางลาเท็กซ์ไหมคะ
Do you take any herbal supplements?|คุณกินสมุนไพรหรืออาหารเสริมไหมคะ
Are you on blood thinners?|คุณกินยาละลายลิ่มเลือดอยู่ไหมคะ
Is there any history of asthma?|มีประวัติหอบหืดไหมคะ
We'll note it in your record.|เราจะบันทึกไว้ในเวชระเบียนของคุณค่ะ
Please wear this allergy wristband.|กรุณาสวมสายรัดข้อมือแจ้งแพ้ยานี้ค่ะ`,
dl: [{ t: 'Checking allergies', th: 'ตรวจสอบประวัติแพ้', role: 'คุณคือ: พยาบาล', l: `
y|Before I give the injection, are you allergic to any medicine?|ก่อนฉีดยา คุณแพ้ยาอะไรไหมคะ
o|Yes, I'm allergic to penicillin.|ครับ ผมแพ้เพนิซิลลิน
y|What happens when you take it?|เกิดอะไรขึ้นเมื่อคุณใช้ยานั้นคะ
o|I get a rash and my lips swell.|ผมมีผื่นขึ้นและริมฝีปากบวมครับ
y|Thank you. I'll note it in your record and give you an allergy band.|ขอบคุณค่ะ ดิฉันจะบันทึกไว้และให้สายรัดข้อมือแจ้งแพ้ยา
o|Good. Please tell the doctor too.|ดีครับ ช่วยบอกหมอด้วยนะครับ` }] },

{ id: 'm-result', name: 'แจ้งผลตรวจและการวินิจฉัย', en: 'Giving results & diagnosis', icon: '📋', grp: 'health',
ph: `Your test results are back.|ผลตรวจของคุณออกแล้วค่ะ
Everything looks normal.|ทุกอย่างปกติดีค่ะ
Your blood sugar is high.|น้ำตาลในเลือดของคุณสูงค่ะ
You have an infection.|คุณมีการติดเชื้อค่ะ
We need to do some more tests.|เราต้องตรวจเพิ่มเติมค่ะ
It's nothing serious.|ไม่ได้ร้ายแรงค่ะ
I recommend you see a specialist.|ดิฉันแนะนำให้คุณพบแพทย์เฉพาะทางค่ะ
The treatment will take two weeks.|การรักษาจะใช้เวลาสองสัปดาห์ค่ะ`,
dl: [{ t: 'Explaining test results', th: 'อธิบายผลตรวจ', role: 'คุณคือ: แพทย์', l: `
y|Your test results are back. Your blood sugar is high.|ผลตรวจออกแล้ว น้ำตาลในเลือดของคุณสูง
o|Does that mean I have diabetes?|หมายความว่าผมเป็นเบาหวานหรือเปล่าครับ
y|It's possible. We need to do one more test to confirm.|เป็นไปได้ เราต้องตรวจอีกหนึ่งอย่างเพื่อยืนยัน
o|Is it serious?|ร้ายแรงไหมครับ
y|It's manageable with diet, exercise, and medicine.|คุมได้ด้วยอาหาร ออกกำลังกาย และยา
o|Okay. What should I do first?|ครับ ผมควรทำอะไรก่อน` }] },

{ id: 'm-discharge', name: 'คำแนะนำก่อนกลับบ้าน', en: 'Discharge instructions', icon: '🏠', grp: 'health',
ph: `You may go home today.|วันนี้คุณกลับบ้านได้แล้วค่ะ
Take your medicine on time.|กินยาให้ตรงเวลานะคะ
Rest and drink plenty of water.|พักผ่อนและดื่มน้ำมาก ๆ ค่ะ
Avoid heavy lifting for a week.|หลีกเลี่ยงการยกของหนักหนึ่งสัปดาห์ค่ะ
Come back if the fever returns.|ถ้ามีไข้อีกให้กลับมาพบเราค่ะ
Your follow-up is on Monday.|นัดติดตามอาการของคุณคือวันจันทร์ค่ะ
Here are your discharge papers.|นี่คือเอกสารจำหน่ายของคุณค่ะ
Call us if you have any problems.|ถ้ามีปัญหาโทรหาเราได้เลยค่ะ`,
dl: [{ t: 'Going home', th: 'กลับบ้าน', role: 'คุณคือ: พยาบาล', l: `
y|Good news. You can go home today.|ข่าวดีค่ะ วันนี้คุณกลับบ้านได้แล้ว
o|That's wonderful. What should I do at home?|ดีจังเลย กลับบ้านต้องทำอย่างไรบ้างครับ
y|Rest, drink plenty of water, and take your medicine on time.|พักผ่อน ดื่มน้ำมาก ๆ และกินยาให้ตรงเวลาค่ะ
o|When is my next appointment?|นัดครั้งต่อไปเมื่อไหร่ครับ
y|Your follow-up is next Monday at ten.|นัดติดตามอาการคือวันจันทร์หน้าตอนสิบโมงค่ะ
o|And if the fever comes back?|แล้วถ้าไข้กลับมาอีกล่ะครับ` }] },

{ id: 'm-pay', name: 'ค่ารักษาและประกันสุขภาพ', en: 'Payment & insurance', icon: '💳', grp: 'health',
ph: `Do you have health insurance?|คุณมีประกันสุขภาพไหมคะ
Please present your insurance card.|กรุณาแสดงบัตรประกันค่ะ
Does your policy cover this?|กรมธรรม์ของคุณครอบคลุมเรื่องนี้ไหมคะ
The total cost is 3,500 baht.|ค่าใช้จ่ายรวมคือ 3,500 บาทค่ะ
Would you like to pay by cash or card?|คุณต้องการชำระด้วยเงินสดหรือบัตรคะ
I'll prepare an invoice for your insurer.|ดิฉันจะเตรียมใบแจ้งหนี้สำหรับบริษัทประกันค่ะ
Here is your receipt.|นี่คือใบเสร็จของคุณค่ะ
Do you need a medical certificate?|คุณต้องการใบรับรองแพทย์ไหมคะ`,
dl: [{ t: 'Paying the bill', th: 'ชำระค่ารักษา', role: 'คุณคือ: เจ้าหน้าที่การเงิน', l: `
y|Do you have health insurance?|คุณมีประกันสุขภาพไหมคะ
o|Yes, I have travel insurance. Does it cover this visit?|มีครับ เป็นประกันการเดินทาง ครอบคลุมการมาครั้งนี้ไหม
y|Let me check. I need to see your policy card.|ขอตรวจสอบค่ะ ขอดูบัตรกรมธรรม์ด้วยค่ะ
o|Here it is. Do I need to pay first?|นี่ครับ ต้องจ่ายก่อนไหม
y|Yes, then we'll give you an invoice to claim it.|ค่ะ แล้วเราจะออกใบแจ้งหนี้ให้คุณไปเคลมประกัน
o|I see. How much is the total?|เข้าใจแล้ว ยอดรวมเท่าไหร่ครับ` }] },

{ id: 'm-er', name: 'ห้องฉุกเฉินและการคัดแยก', en: 'ER & triage', icon: '🚨', grp: 'health',
ph: `What happened?|เกิดอะไรขึ้นคะ
Is the patient breathing?|ผู้ป่วยหายใจอยู่ไหมคะ
Are you in severe pain?|คุณปวดมากไหมคะ
When did the accident happen?|อุบัติเหตุเกิดขึ้นเมื่อไหร่คะ
Did you lose consciousness?|คุณเคยหมดสติไหมคะ
Please come with me.|กรุณาตามดิฉันมาค่ะ
The doctor will see you right away.|แพทย์จะตรวจให้คุณทันทีค่ะ
Please wait here; we'll call you.|กรุณารอตรงนี้ เราจะเรียกค่ะ`,
dl: [{ t: 'At the ER', th: 'ที่ห้องฉุกเฉิน', role: 'คุณคือ: พยาบาลคัดแยก', l: `
y|What happened? Are you in severe pain?|เกิดอะไรขึ้นคะ คุณปวดมากไหมคะ
o|I fell from my motorbike. My leg really hurts.|ผมล้มจากมอเตอร์ไซค์ ขาเจ็บมากครับ
y|When did it happen? Did you hit your head?|เกิดเมื่อไหร่คะ ศีรษะกระแทกไหมคะ
o|About thirty minutes ago. No, I wore a helmet.|ประมาณสามสิบนาทีก่อน ไม่กระแทกครับ ผมใส่หมวกกันน็อก
y|Good. Please come with me. The doctor will see you right away.|ดีค่ะ กรุณาตามมา แพทย์จะตรวจให้ทันที
o|Thank you. Do I need an X-ray?|ขอบคุณครับ ต้องเอกซเรย์ไหม` }] },

{ id: 'm-wound', name: 'ทำแผล', en: 'Wound care', icon: '🩹', grp: 'health',
ph: `Let me look at the wound.|ขอดูแผลหน่อยนะคะ
I'll clean it first.|ดิฉันจะทำความสะอาดก่อนนะคะ
This may sting a little.|อาจแสบเล็กน้อยนะคะ
You need stitches.|คุณต้องเย็บแผลค่ะ
Keep the dressing dry.|รักษาผ้าปิดแผลให้แห้งค่ะ
Change the bandage every day.|เปลี่ยนผ้าพันแผลทุกวันค่ะ
Watch for pus or redness.|ให้สังเกตหนองหรืออาการแดงค่ะ
The stitches will come out in seven days.|จะตัดไหมในเจ็ดวันค่ะ`,
dl: [{ t: 'Dressing a cut', th: 'ทำแผลบาดแผล', role: 'คุณคือ: พยาบาล', l: `
y|Let me look at the wound. How did you get this cut?|ขอดูแผลหน่อยค่ะ คุณโดนบาดมาอย่างไรคะ
o|I cut my hand with a kitchen knife.|ผมใช้มีดครัวบาดมือครับ
y|It's deep. You need stitches. I'll numb the area first.|แผลลึกค่ะ ต้องเย็บ ดิฉันจะฉีดยาชาก่อน
o|Will it hurt?|จะเจ็บไหมครับ
y|Only a little at first. Then you won't feel anything.|เจ็บนิดหน่อยตอนแรก แล้วจะไม่รู้สึกอะไร
o|How long until the stitches come out?|อีกนานแค่ไหนถึงจะตัดไหม` }] },

{ id: 'm-preop', name: 'งดน้ำงดอาหารและเตรียมผ่าตัด', en: 'Fasting & pre-op', icon: '🛏️', grp: 'health',
ph: `Don't eat or drink after midnight.|ห้ามกินหรือดื่มหลังเที่ยงคืนค่ะ
You may take your medicine with a sip of water.|คุณกินยาพร้อมน้ำนิดหน่อยได้ค่ะ
Please remove your jewelry and dentures.|กรุณาถอดเครื่องประดับและฟันปลอมค่ะ
Please change into this gown.|กรุณาเปลี่ยนเป็นชุดกาวน์นี้ค่ะ
You'll be asleep during the procedure.|คุณจะหลับระหว่างทำหัตถการค่ะ
Someone must drive you home.|ต้องมีคนขับรถพาคุณกลับบ้านค่ะ
Do you have any loose teeth?|คุณมีฟันโยกไหมคะ
The surgery will start at nine.|การผ่าตัดจะเริ่มเก้าโมงค่ะ`,
dl: [{ t: 'Preparing for surgery', th: 'เตรียมตัวก่อนผ่าตัด', role: 'คุณคือ: พยาบาล', l: `
y|Your surgery is tomorrow at nine. Please don't eat or drink after midnight.|พรุ่งนี้คุณผ่าตัดเก้าโมง กรุณางดอาหารและน้ำหลังเที่ยงคืนค่ะ
o|Can I take my blood pressure pill?|กินยาความดันได้ไหมครับ
y|Yes, with a small sip of water.|ได้ค่ะ กินพร้อมน้ำนิดหน่อย
o|Do I need to bring anything?|ต้องเอาอะไรมาไหมครับ
y|Just your ID and insurance card. Someone must take you home.|เอาบัตรประจำตัวกับบัตรประกันมาก็พอค่ะ และต้องมีคนพากลับบ้าน
o|My wife will come with me.|ภรรยาผมจะมาด้วยครับ` }] },

{ id: 'm-dental', name: 'ทันตกรรม', en: 'Dental visit', icon: '🦷', grp: 'health',
ph: `Open wide, please.|กรุณาอ้าปากกว้าง ๆ ค่ะ
Where is the pain?|ปวดตรงไหนคะ
You have a cavity.|คุณมีฟันผุค่ะ
I'll numb the area.|ดิฉันจะฉีดยาชาบริเวณนั้นนะคะ
Please rinse your mouth.|กรุณาบ้วนปากค่ะ
Don't eat for two hours.|อย่ากินอะไรภายในสองชั่วโมงค่ะ
Brush twice a day and floss.|แปรงฟันวันละสองครั้งและใช้ไหมขัดฟันค่ะ
You need a root canal.|คุณต้องรักษารากฟันค่ะ`,
dl: [{ t: 'A toothache', th: 'ปวดฟัน', role: 'คุณคือ: ทันตแพทย์', l: `
y|Hello. What seems to be the problem?|สวัสดีค่ะ มีปัญหาอะไรคะ
o|I have a bad toothache on the lower left.|ผมปวดฟันมากด้านล่างซ้ายครับ
y|Open wide, please. You have a cavity.|อ้าปากกว้าง ๆ ค่ะ คุณมีฟันผุ
o|Do I need to pull it out?|ต้องถอนฟันไหมครับ
y|No, I can fill it. I'll numb the area first.|ไม่ต้องค่ะ อุดได้ ดิฉันจะฉีดยาชาก่อน
o|Okay. How long will it take?|ได้ครับ ใช้เวลานานแค่ไหน` }] },

{ id: 'm-lang', name: 'เมื่อสื่อสารกันไม่เข้าใจ', en: 'Language barrier', icon: '🌐', grp: 'health',
ph: `Do you speak English?|คุณพูดภาษาอังกฤษได้ไหมคะ
Please speak slowly.|กรุณาพูดช้า ๆ ค่ะ
I'll get an interpreter.|ดิฉันจะไปตามล่ามค่ะ
Can you point to where it hurts?|คุณชี้ตรงที่เจ็บให้ดูได้ไหมคะ
Do you understand?|คุณเข้าใจไหมคะ
Could you repeat that, please?|ช่วยพูดอีกครั้งได้ไหมคะ
I'll write it down.|ดิฉันจะเขียนให้ค่ะ
Let me show you a picture.|ขอให้ดูรูปภาพนะคะ`,
dl: [{ t: 'Helping a confused patient', th: 'ช่วยผู้ป่วยที่ไม่เข้าใจภาษา', role: 'คุณคือ: พยาบาล', l: `
o|Sorry, I don't understand. My English is not good.|ขอโทษครับ ผมไม่เข้าใจ ภาษาอังกฤษผมไม่ดี
y|It's okay. I'll speak slowly. Do you understand now?|ไม่เป็นไรค่ะ ดิฉันจะพูดช้า ๆ เข้าใจแล้วไหมคะ
o|A little. Can you say it again?|นิดหน่อยครับ พูดอีกครั้งได้ไหม
y|Of course. Can you point to where it hurts?|ได้ค่ะ คุณชี้ตรงที่เจ็บให้ดูได้ไหมคะ
o|Here, my stomach.|ตรงนี้ครับ ท้องผม
y|Thank you. I'll get an interpreter to help us.|ขอบคุณค่ะ ดิฉันจะไปตามล่ามมาช่วยเรา` }] },

{ id: 'm-sbar', name: 'รายงานแพทย์และส่งเวร', en: 'Reporting to a doctor & handover', icon: '📟', grp: 'health',
ph: `Doctor, I'm calling about Mr. Brown in bed five.|คุณหมอคะ ดิฉันโทรเรื่องคุณบราวน์เตียงห้า
His blood pressure is 85 over 50.|ความดันของเขา 85 ต่อ 50
He's complaining of chest pain.|เขาบ่นว่าเจ็บหน้าอก
I'm concerned about his condition.|ดิฉันกังวลเกี่ยวกับอาการของเขา
Can you come and see him now?|คุณหมอมาดูเขาตอนนี้ได้ไหมคะ
Should I give oxygen?|ให้ออกซิเจนเลยไหมคะ
Here is the latest lab result.|นี่คือผลแล็บล่าสุดค่ะ
I'll hand over to the night shift.|ดิฉันจะส่งเวรให้เวรดึกค่ะ`,
dl: [{ t: 'Calling the doctor', th: 'โทรรายงานแพทย์', role: 'คุณคือ: พยาบาล', l: `
y|Doctor, this is Nurse Mali. I'm calling about Mr. Brown in bed five.|คุณหมอคะ พยาบาลมะลิค่ะ ดิฉันโทรเรื่องคุณบราวน์เตียงห้า
o|What's the problem?|มีปัญหาอะไร
y|His blood pressure is 85 over 50, and he has chest pain.|ความดัน 85 ต่อ 50 และเขาเจ็บหน้าอกค่ะ
o|Give him oxygen and start an ECG. I'm coming.|ให้ออกซิเจนและตรวจคลื่นไฟฟ้าหัวใจ ฉันกำลังไป
y|Yes, doctor. I'm concerned about his condition.|ค่ะ คุณหมอ ดิฉันกังวลอาการเขามาก
o|I'll be there in two minutes.|ฉันจะถึงในอีกสองนาที` }] },

{ id: 'm-infect', name: 'การควบคุมการติดเชื้อ', en: 'Infection control', icon: '😷', grp: 'health',
ph: `Please wear a mask.|กรุณาสวมหน้ากากอนามัยค่ะ
Wash your hands with soap for twenty seconds.|ล้างมือด้วยสบู่ยี่สิบวินาทีค่ะ
Please use the hand sanitizer.|กรุณาใช้เจลล้างมือค่ะ
You need to isolate for five days.|คุณต้องแยกตัวห้าวันค่ะ
Cover your mouth when you cough.|ปิดปากเวลาไอค่ะ
Please keep a distance of one meter.|กรุณาเว้นระยะห่างหนึ่งเมตรค่ะ
We'll test you for the flu.|เราจะตรวจไข้หวัดใหญ่ให้คุณค่ะ
Visitors are limited to two per patient.|ผู้เยี่ยมได้ไม่เกินสองคนต่อผู้ป่วยหนึ่งรายค่ะ`,
dl: [{ t: 'Infection control rules', th: 'กฎการควบคุมการติดเชื้อ', role: 'คุณคือ: เจ้าหน้าที่', l: `
y|Welcome. Please wear a mask and use the hand sanitizer.|ยินดีต้อนรับค่ะ กรุณาสวมหน้ากากและใช้เจลล้างมือ
o|Is it required? I don't feel sick.|จำเป็นไหมครับ ผมไม่ได้รู้สึกป่วย
y|Yes, it's the rule for everyone in the hospital.|จำเป็นค่ะ เป็นกฎสำหรับทุกคนในโรงพยาบาล
o|Okay. Can my wife visit me tomorrow?|ได้ครับ พรุ่งนี้ภรรยาผมมาเยี่ยมได้ไหม
y|Yes, two visitors per patient are allowed.|ได้ค่ะ อนุญาตผู้เยี่ยมสองคนต่อผู้ป่วยหนึ่งราย
o|Thank you for explaining.|ขอบคุณที่อธิบายนะครับ` }] },

{ id: 'm-kids', name: 'ดูแลเด็กและกุมารเวช', en: 'Pediatric care', icon: '🧒', grp: 'health',
ph: `How old is your child?|ลูกของคุณอายุเท่าไหร่คะ
Has he had a fever?|เขามีไข้ไหมคะ
Is she eating and drinking normally?|เธอกินและดื่มได้ปกติไหมคะ
Is he up to date on his vaccines?|เขาได้รับวัคซีนครบตามกำหนดไหมคะ
Please hold your child on your lap.|กรุณาอุ้มลูกไว้บนตักค่ะ
It's just a little prick, sweetie.|แค่เจ็บนิดเดียวนะจ๊ะ
Give her this syrup every six hours.|ให้เธอกินยาน้ำนี้ทุกหกชั่วโมงค่ะ
Bring him back if he gets worse.|ถ้าอาการแย่ลงให้พาเขากลับมาค่ะ`,
dl: [{ t: 'A child with a fever', th: 'เด็กมีไข้', role: 'คุณคือ: แพทย์เด็ก', l: `
y|How old is your daughter, and how long has she had a fever?|ลูกสาวอายุเท่าไหร่ และมีไข้มานานเท่าไหร่คะ
o|She's four. The fever started yesterday evening.|สี่ขวบค่ะ เริ่มมีไข้เมื่อเย็นวานนี้
y|Is she eating and drinking normally?|เธอกินและดื่มได้ปกติไหมคะ
o|She's drinking, but she doesn't want to eat.|ดื่มได้ แต่ไม่ยอมกินข้าวค่ะ
y|I'll examine her. Please hold her on your lap.|ฉันจะตรวจเธอ กรุณาอุ้มเธอไว้บนตักนะคะ
o|Okay. Is it serious, doctor?|ได้ค่ะ ร้ายแรงไหมคะ คุณหมอ` }] },

{ id: 'm-follow', name: 'สั่งยาและนัดติดตามผล', en: 'Prescribing & follow-up', icon: '📆', grp: 'health',
ph: `I'll prescribe an antibiotic.|ผมจะสั่งยาปฏิชีวนะให้นะครับ
Come back in a week.|กลับมาตรวจอีกใน 1 สัปดาห์นะครับ
Your blood pressure needs monitoring.|ความดันของคุณต้องได้รับการติดตามครับ
Please change your diet.|กรุณาปรับเปลี่ยนอาหารการกินครับ
Exercise at least thirty minutes a day.|ออกกำลังกายอย่างน้อยวันละสามสิบนาทีครับ
I'd like to refer you to a cardiologist.|ผมขอส่งตัวคุณไปพบแพทย์โรคหัวใจครับ
Do you have any other concerns?|คุณมีข้อกังวลอื่นอีกไหมครับ
Take care of yourself.|ดูแลตัวเองด้วยนะครับ`,
dl: [{ t: 'End of a consultation', th: 'จบการตรวจ', role: 'คุณคือ: แพทย์', l: `
y|You have a throat infection. I'll prescribe an antibiotic.|คุณมีการติดเชื้อในลำคอ ผมจะสั่งยาปฏิชีวนะให้
o|How long should I take it?|ต้องกินนานแค่ไหนครับ
y|Seven days. Please finish all of it.|เจ็ดวัน กรุณากินให้หมดนะครับ
o|When should I come back?|ควรกลับมาตรวจเมื่อไหร่ครับ
y|Come back in a week if you're not better.|ถ้าไม่ดีขึ้นให้กลับมาใน 1 สัปดาห์
o|Thank you, doctor.|ขอบคุณครับ คุณหมอ` }] },

{ id: 'm-preg', name: 'ฝากครรภ์และสูตินรีเวช', en: 'Prenatal visit', icon: '🤰', grp: 'health',
ph: `When was your last period?|ประจำเดือนครั้งสุดท้ายเมื่อไหร่คะ
Is this your first pregnancy?|นี่เป็นการตั้งครรภ์ครั้งแรกใช่ไหมคะ
Let's listen to the baby's heartbeat.|มาฟังเสียงหัวใจเต้นของลูกกันนะคะ
Are you taking folic acid?|คุณกินกรดโฟลิกอยู่ไหมคะ
Any bleeding or cramping?|มีเลือดออกหรือปวดเกร็งไหมคะ
Your due date is in June.|กำหนดคลอดของคุณคือเดือนมิถุนายนค่ะ
Please come back in four weeks.|กรุณากลับมาตรวจอีกใน 4 สัปดาห์ค่ะ
Everything looks fine.|ทุกอย่างดูปกติดีค่ะ`,
dl: [{ t: 'A prenatal check-up', th: 'ตรวจครรภ์', role: 'คุณคือ: แพทย์/พยาบาล', l: `
y|Welcome. When was your last period?|ยินดีต้อนรับค่ะ ประจำเดือนครั้งสุดท้ายเมื่อไหร่คะ
o|About eight weeks ago.|ประมาณแปดสัปดาห์ก่อนค่ะ
y|Do you have any bleeding or cramping?|มีเลือดออกหรือปวดเกร็งไหมคะ
o|No, but I feel nauseous in the morning.|ไม่มีค่ะ แต่ฉันคลื่นไส้ตอนเช้า
y|That's common. Are you taking folic acid?|เป็นเรื่องปกติค่ะ คุณกินกรดโฟลิกไหมคะ
o|Yes, every day.|กินทุกวันค่ะ` }] }
);
