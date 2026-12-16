/* สถานการณ์ชุดที่ 4: ทั่วไปและสายสุขภาพเพิ่มเติม */
window.EG_SITS.push(
{ id: 'g-phone', name: 'โทรศัพท์ที่ทำงาน', en: 'Phone calls at work', icon: '📞', grp: 'work',
ph: `Hello, this is Anna speaking.|สวัสดีค่ะ แอนนาพูดค่ะ
May I speak to Mr. Brown, please?|ขอสายคุณบราวน์ได้ไหมคะ
Could you hold on for a moment?|กรุณารอสักครู่ได้ไหมคะ
I'm afraid he's in a meeting.|เสียใจด้วยค่ะ เขากำลังประชุมอยู่
Can I take a message?|ให้ฝากข้อความไหมคะ
Could you spell your name, please?|ช่วยสะกดชื่อให้หน่อยได้ไหมคะ
I'll call you back later.|เดี๋ยวจะโทรกลับค่ะ
Sorry, the line is bad. Could you repeat that?|ขอโทษค่ะ สัญญาณไม่ดี พูดอีกครั้งได้ไหมคะ`,
dl: [{ t: 'Taking a message', th: 'รับสายและรับฝากข้อความ', role: 'คุณคือ: พนักงานรับโทรศัพท์', l: `
y|Good morning, ABC Company. How may I help you?|สวัสดีตอนเช้าค่ะ บริษัท ABC มีอะไรให้ช่วยคะ
o|May I speak to Ms. Rose in sales?|ขอสายคุณโรสฝ่ายขายครับ
y|I'm sorry, she's out of the office. Can I take a message?|ขออภัยค่ะ คุณโรสไม่อยู่ ฝากข้อความไว้ไหมคะ
o|Yes, please ask her to call David at 081-234-5678.|ครับ ช่วยบอกให้โทรหาเดวิดที่ 081-234-5678
y|Let me repeat that: David, 081-234-5678.|ขอทวนนะคะ เดวิด 081-234-5678
o|That's right. Thank you.|ถูกต้องครับ ขอบคุณ` }] },

{ id: 'g-email', name: 'อีเมลและการนัดหมาย', en: 'Emails & appointments', icon: '✉️', grp: 'work',
ph: `I'm writing to confirm our appointment.|ดิฉันเขียนมาเพื่อยืนยันการนัดหมายค่ะ
Please find the attached file.|กรุณาดูไฟล์แนบค่ะ
Could we reschedule to next Monday?|เลื่อนไปวันจันทร์หน้าได้ไหมคะ
I look forward to hearing from you.|รอฟังข่าวจากคุณนะคะ
Thank you for your quick reply.|ขอบคุณที่ตอบกลับอย่างรวดเร็วค่ะ
I apologize for the delay.|ขออภัยที่ล่าช้าค่ะ
Please let me know if you have any questions.|หากมีคำถามแจ้งได้เลยค่ะ
Best regards.|ด้วยความนับถือ`,
dl: [{ t: 'Rescheduling a meeting', th: 'เลื่อนนัดประชุม', role: 'คุณคือ: พนักงานบริษัท', l: `
o|Hi, I can't make it to the meeting on Tuesday.|สวัสดีครับ ผมไปประชุมวันอังคารไม่ได้
y|No problem. Could we reschedule to Thursday?|ไม่เป็นไรค่ะ เลื่อนเป็นวันพฤหัสได้ไหมคะ
o|Thursday morning works for me.|เช้าวันพฤหัสสะดวกครับ
y|Great. Is ten o'clock okay?|ดีค่ะ สิบโมงโอเคไหมคะ
o|Perfect. Please send me a calendar invitation.|เยี่ยมครับ ช่วยส่งคำเชิญปฏิทินมาด้วย
y|I'll send it right now.|จะส่งให้เดี๋ยวนี้ค่ะ` }] },

{ id: 'g-shop', name: 'ซื้อของและต่อราคา', en: 'Shopping & bargaining', icon: '🛍️', grp: 'travel',
ph: `How much is this?|อันนี้ราคาเท่าไหร่คะ
Do you have this in a larger size?|มีไซส์ใหญ่กว่านี้ไหมคะ
Can I try it on?|ขอลองได้ไหมคะ
It's too expensive.|แพงเกินไปค่ะ
Can you give me a discount?|ลดราคาให้ได้ไหมคะ
I'll take it.|เอาอันนี้ค่ะ
Do you accept credit cards?|รับบัตรเครดิตไหมคะ
Could I have a receipt, please?|ขอใบเสร็จด้วยค่ะ`,
dl: [{ t: 'At a market', th: 'ที่ตลาด', role: 'คุณคือ: นักท่องเที่ยว', l: `
y|Excuse me, how much is this scarf?|ขอโทษค่ะ ผ้าพันคอนี้ราคาเท่าไหร่คะ
o|It's 400 baht, madam.|400 บาทค่ะ
y|That's a bit expensive. Can you give me a discount?|แพงไปหน่อย ลดให้ได้ไหมคะ
o|For you, 350 baht.|ให้คุณ 350 บาทค่ะ
y|How about 300 for two?|สองผืน 300 ได้ไหมคะ
o|Okay, 300 for two. Deal.|ตกลงค่ะ สองผืน 300` }] },

{ id: 'g-neighbor', name: 'พูดคุยกับเพื่อนบ้านและคนใหม่', en: 'Small talk & neighbors', icon: '🏘️', grp: 'daily',
ph: `Nice to meet you.|ยินดีที่ได้รู้จักค่ะ
Where are you from?|คุณมาจากไหนคะ
How long have you lived here?|อยู่ที่นี่มานานแค่ไหนแล้วคะ
What do you do for a living?|คุณทำงานอะไรคะ
The weather is lovely today.|วันนี้อากาศดีนะคะ
Would you like to join us for dinner?|อยากมาทานมื้อค่ำกับเราไหมคะ
Please let me know if you need any help.|ถ้าต้องการความช่วยเหลือบอกได้นะคะ
Sorry, the music is too loud tonight.|ขอโทษค่ะ คืนนี้เสียงเพลงดังเกินไป`,
dl: [{ t: 'Meeting a new neighbor', th: 'พบเพื่อนบ้านใหม่', role: 'คุณคือ: เพื่อนบ้านเดิม', l: `
y|Hello! I'm Nok from next door. Welcome to the building.|สวัสดีค่ะ นกอยู่ห้องข้างเคียง ยินดีต้อนรับค่ะ
o|Thank you. I'm Mark. I just moved in.|ขอบคุณครับ ผมมาร์ค เพิ่งย้ายมาครับ
y|Where are you from?|คุณมาจากไหนคะ
o|I'm from Canada. I work at a hospital nearby.|ผมมาจากแคนาดา ทำงานที่โรงพยาบาลใกล้ ๆ ครับ
y|Nice! If you need any help, just knock on my door.|ดีจัง ถ้าต้องการอะไรมาเคาะประตูได้เลยค่ะ
o|That's very kind of you. Thanks.|ใจดีมากครับ ขอบคุณ` }] },

{ id: 'g-repair', name: 'แจ้งซ่อมและปัญหาที่พัก', en: 'Repairs & home problems', icon: '🔧', grp: 'daily',
ph: `The air conditioner is not working.|แอร์ไม่ทำงานค่ะ
There is a water leak in the bathroom.|ห้องน้ำมีน้ำรั่วค่ะ
The light bulb has burned out.|หลอดไฟขาดค่ะ
The toilet is blocked.|ชักโครกตันค่ะ
Could you send a technician today?|ส่งช่างมาวันนี้ได้ไหมคะ
How long will it take to fix?|ซ่อมนานแค่ไหนคะ
The Wi-Fi keeps disconnecting.|ไวไฟหลุดบ่อยค่ะ
Please turn off the power first.|กรุณาปิดไฟก่อนค่ะ`,
dl: [{ t: 'Calling the building manager', th: 'โทรแจ้งผู้จัดการอาคาร', role: 'คุณคือ: ผู้เช่า', l: `
y|Hello, this is room 502. The air conditioner is not working.|สวัสดีค่ะ ห้อง 502 แอร์ไม่ทำงานค่ะ
o|I'm sorry. Is there any water on the floor?|ขออภัยครับ มีน้ำบนพื้นไหมครับ
y|Yes, a little. It's leaking from the unit.|มีนิดหน่อยค่ะ รั่วจากตัวเครื่อง
o|I'll send a technician this afternoon.|ผมจะส่งช่างไปบ่ายนี้ครับ
y|Thank you. What time will he arrive?|ขอบคุณค่ะ ช่างจะมาถึงกี่โมงคะ
o|Around three o'clock.|ประมาณสามโมงครับ` }] },

{ id: 'm-nutrition', name: 'ให้คำแนะนำโภชนาการ', en: 'Diet & nutrition advice', icon: '🥗', grp: 'health',
ph: `What do you usually eat in a day?|โดยปกติคุณกินอะไรในหนึ่งวันคะ
You should eat more vegetables and fruit.|คุณควรกินผักและผลไม้ให้มากขึ้นค่ะ
Try to reduce sugar and salt.|พยายามลดน้ำตาลและเกลือค่ะ
Please avoid fried and fatty food.|กรุณาเลี่ยงอาหารทอดและอาหารมันค่ะ
Drink at least eight glasses of water a day.|ดื่มน้ำอย่างน้อยแปดแก้วต่อวันค่ะ
Do you exercise regularly?|คุณออกกำลังกายสม่ำเสมอไหมคะ
Thirty minutes of walking a day is good.|เดินวันละ 30 นาทีก็ดีค่ะ
Let's set a goal for your weight.|มาตั้งเป้าหมายน้ำหนักของคุณกันค่ะ`,
dl: [{ t: 'Healthy diet counseling', th: 'ให้คำปรึกษาเรื่องอาหาร', role: 'คุณคือ: พยาบาล/นักโภชนาการ', l: `
y|Your cholesterol is a little high. Let's talk about your diet.|คอเลสเตอรอลคุณสูงเล็กน้อย มาคุยเรื่องอาหารกันค่ะ
o|I eat a lot of fried food and drink soda.|ผมกินของทอดเยอะและดื่มน้ำอัดลมครับ
y|Try to reduce fried food and sugary drinks.|ลองลดของทอดและเครื่องดื่มหวานนะคะ
o|What should I eat instead?|แล้วควรกินอะไรแทนครับ
y|Eat more vegetables, fish and whole grains.|กินผัก ปลา และธัญพืชไม่ขัดสีให้มากขึ้นค่ะ
o|Okay. I'll try. Should I exercise too?|ได้ครับ จะลองดู ต้องออกกำลังกายด้วยไหม` }] },

{ id: 'm-rehab', name: 'กายภาพบำบัด', en: 'Physical therapy session', icon: '🦽', grp: 'health',
ph: `Let's start with some gentle stretching.|เริ่มด้วยการยืดเบา ๆ ก่อนนะคะ
Slowly bend your knee.|ค่อย ๆ งอเข่านะคะ
Raise your arm as high as you can.|ยกแขนให้สูงที่สุดเท่าที่ทำได้ค่ะ
Hold it for ten seconds.|ค้างไว้ 10 วินาทีค่ะ
Stop if you feel sharp pain.|หยุดถ้ารู้สึกเจ็บแปลบค่ะ
Repeat ten times.|ทำซ้ำสิบครั้งค่ะ
I'll apply a hot pack to relax the muscle.|ดิฉันจะประคบร้อนเพื่อให้กล้ามเนื้อคลายค่ะ
Do these exercises twice a day at home.|ทำท่านี้วันละสองครั้งที่บ้านค่ะ`,
dl: [{ t: 'Shoulder exercise', th: 'ฝึกท่าออกกำลังไหล่', role: 'คุณคือ: นักกายภาพบำบัด', l: `
y|Please sit here. Let's start with your shoulder.|เชิญนั่งตรงนี้ค่ะ เริ่มที่ไหล่ก่อน
o|It's stiff and sore, especially in the morning.|ตึงและปวดครับ โดยเฉพาะตอนเช้า
y|Slowly raise your arm. Stop when it hurts.|ค่อย ๆ ยกแขน หยุดเมื่อเริ่มเจ็บค่ะ
o|Ouch. That's as high as I can go.|โอ๊ย แค่นี้ครับ ยกสูงกว่านี้ไม่ได้
y|That's okay. Hold for ten seconds, then relax.|ไม่เป็นไรค่ะ ค้างไว้สิบวินาทีแล้วผ่อน
o|How often should I do this at home?|ที่บ้านควรทำบ่อยแค่ไหนครับ` }] },

{ id: 'm-mental', name: 'พูดคุยด้านสุขภาพจิต', en: 'Mental health conversation', icon: '🧠', grp: 'health',
ph: `How have you been feeling lately?|ช่วงนี้คุณรู้สึกอย่างไรบ้างคะ
Are you having trouble sleeping?|นอนหลับยากไหมคะ
You are not alone.|คุณไม่ได้อยู่คนเดียวนะคะ
Everything you say here is confidential.|ทุกอย่างที่คุยกันที่นี่เป็นความลับค่ะ
Take your time.|ค่อย ๆ พูดได้เลยค่ะ
Have you ever had thoughts of hurting yourself?|เคยคิดทำร้ายตัวเองไหมคะ
Let's try a breathing exercise together.|มาลองฝึกหายใจด้วยกันค่ะ
I'd like to refer you to a specialist.|ดิฉันอยากส่งต่อคุณไปพบผู้เชี่ยวชาญค่ะ`,
dl: [{ t: 'Supportive listening', th: 'รับฟังอย่างเข้าใจ', role: 'คุณคือ: พยาบาล/ที่ปรึกษา', l: `
y|How have you been feeling lately?|ช่วงนี้คุณรู้สึกอย่างไรบ้างคะ
o|Very stressed. I can't sleep well.|เครียดมากครับ นอนไม่ค่อยหลับ
y|I'm sorry to hear that. How long has this been going on?|เสียใจด้วยนะคะ เป็นมานานแค่ไหนแล้วคะ
o|About two months, since I lost my job.|ประมาณสองเดือน ตั้งแต่ตกงานครับ
y|Thank you for telling me. You are not alone.|ขอบคุณที่บอกนะคะ คุณไม่ได้อยู่คนเดียว
o|Can someone help me with this?|มีใครช่วยผมเรื่องนี้ได้ไหมครับ` }] },

{ id: 'm-pharm', name: 'ร้านยาและเภสัชกร', en: 'At the pharmacy', icon: '💊', grp: 'health',
ph: `Do you have anything for a sore throat?|มียาแก้เจ็บคอไหมคะ
Is this medicine safe for children?|ยานี้ปลอดภัยสำหรับเด็กไหมคะ
Take one tablet three times a day after meals.|ทานหนึ่งเม็ด วันละสามครั้งหลังอาหารค่ะ
Do not take it on an empty stomach.|อย่าทานตอนท้องว่างค่ะ
It may cause drowsiness.|อาจทำให้ง่วงซึมค่ะ
Do you have any drug allergies?|แพ้ยาอะไรไหมคะ
Please finish the whole course of antibiotics.|กรุณาทานยาปฏิชีวนะให้ครบค่ะ
See a doctor if you don't feel better in three days.|ถ้าไม่ดีขึ้นใน 3 วัน ให้พบแพทย์ค่ะ`,
dl: [{ t: 'Buying medicine', th: 'ซื้อยาที่ร้านยา', role: 'คุณคือ: เภสัชกร', l: `
o|Hi, do you have something for a cough?|สวัสดีครับ มียาแก้ไอไหมครับ
y|Is it a dry cough or with phlegm?|ไอแห้งหรือมีเสมหะคะ
o|A dry cough, for about three days.|ไอแห้งครับ มาสามวันแล้ว
y|Okay. Do you have any drug allergies?|ค่ะ แพ้ยาอะไรไหมคะ
o|No, I don't.|ไม่มีครับ
y|Take one spoon three times a day. See a doctor if it doesn't improve.|ทานหนึ่งช้อน วันละสามครั้ง ถ้าไม่ดีขึ้นให้พบแพทย์ค่ะ` }] }
);
