/* สถานการณ์เพิ่มเติม: ห้องแล็บ และห้องผ่าตัด */
window.EG_SITS.push(
{ id: 'm-labrecv', name: 'ห้องแล็บ: รับและติดฉลากสิ่งส่งตรวจ', en: 'Lab: receiving specimens', icon: '🧪', grp: 'health',
ph: `Please check the patient's name on the label.|กรุณาตรวจชื่อผู้ป่วยบนฉลากค่ะ
The label does not match the request form.|ฉลากไม่ตรงกับใบขอตรวจค่ะ
The sample is hemolyzed, so we need to recollect.|ตัวอย่างเม็ดเลือดแดงแตก ต้องเก็บใหม่ค่ะ
The tube was not filled to the correct level.|หลอดเก็บเลือดมีปริมาณไม่ถึงขีดที่กำหนดค่ะ
Please mix the tube gently by inverting it.|กรุณาพลิกหลอดเบา ๆ เพื่อผสมค่ะ
Keep the sample at room temperature.|เก็บตัวอย่างที่อุณหภูมิห้องค่ะ
Send it to the lab within one hour.|ส่งถึงห้องแล็บภายในหนึ่งชั่วโมงค่ะ
Please record the time of collection.|กรุณาบันทึกเวลาที่เก็บตัวอย่างค่ะ`,
dl: [{ t: 'Rejecting a specimen', th: 'ปฏิเสธสิ่งส่งตรวจ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|Here is the blood sample for Mr. Lee in room 304.|นี่คือตัวอย่างเลือดของคุณลีห้อง 304 ค่ะ
y|Thank you. The name on the tube is different from the request form.|ขอบคุณค่ะ ชื่อบนหลอดไม่ตรงกับใบขอตรวจ
o|Oh, sorry. It should be Mr. Leigh, not Lee.|อุ๊ย ขอโทษค่ะ ต้องเป็นคุณลีห์ ไม่ใช่ลี
y|I can't process it until the identity is confirmed.|ดิฉันตรวจให้ไม่ได้จนกว่าจะยืนยันตัวผู้ป่วยได้
o|Should I collect a new sample?|ต้องเก็บตัวอย่างใหม่ไหมคะ
y|Yes, please. Label it in front of the patient.|ใช่ค่ะ กรุณาติดฉลากต่อหน้าผู้ป่วยด้วย` }] },

{ id: 'm-labresult', name: 'ห้องแล็บ: รายงานค่าวิกฤต', en: 'Lab: reporting critical values', icon: '📈', grp: 'health',
ph: `I have a critical result to report.|ดิฉันมีผลค่าวิกฤตที่ต้องรายงานค่ะ
The potassium level is 6.8.|ค่าโพแทสเซียม 6.8 ค่ะ
The result is above the reference range.|ผลสูงกว่าค่าอ้างอิงค่ะ
Please read back the result.|กรุณาทวนผลกลับด้วยค่ะ
I'll repeat the test to confirm.|ดิฉันจะตรวจซ้ำเพื่อยืนยันค่ะ
The results will be ready in two hours.|ผลจะออกภายในสองชั่วโมงค่ะ
The analyzer is being calibrated.|เครื่องวิเคราะห์กำลังสอบเทียบค่ะ
Quality control passed this morning.|ผลควบคุมคุณภาพของเช้านี้ผ่านค่ะ`,
dl: [{ t: 'Calling a critical value', th: 'โทรแจ้งค่าวิกฤต', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|Hello, this is the lab. I have a critical result for bed 12.|สวัสดีค่ะ ห้องแล็บค่ะ มีผลค่าวิกฤตของเตียง 12
o|Go ahead. I'm listening.|เชิญเลยค่ะ ฟังอยู่
y|The potassium level is 6.8, which is very high.|โพแทสเซียม 6.8 ซึ่งสูงมากค่ะ
o|Was the sample hemolyzed?|ตัวอย่างเม็ดเลือดแดงแตกหรือเปล่า
y|No, it looks fine. I repeated the test and got the same result.|ไม่ค่ะ ปกติดี ดิฉันตรวจซ้ำได้ผลเท่าเดิม
o|Thank you. I'll inform the doctor right away.|ขอบคุณค่ะ จะแจ้งแพทย์ทันที` }] },

{ id: 'm-ogtt', name: 'ห้องแล็บ: ตรวจน้ำตาลและการเตรียมตัว', en: 'Lab: glucose test preparation', icon: '🍬', grp: 'health',
ph: `Please fast for at least eight hours.|กรุณางดอาหารอย่างน้อยแปดชั่วโมงค่ะ
I'll take your first blood sample now.|ดิฉันจะเจาะเลือดครั้งแรกตอนนี้ค่ะ
Please drink this sugar solution within five minutes.|กรุณาดื่มน้ำตาลนี้ให้หมดภายในห้านาทีค่ะ
We'll draw blood again after two hours.|เราจะเจาะเลือดอีกครั้งหลังสองชั่วโมงค่ะ
Please don't eat or smoke while you wait.|ระหว่างรอ กรุณาอย่ากินหรือสูบบุหรี่ค่ะ
You may drink plain water.|ดื่มน้ำเปล่าได้ค่ะ
Tell us if you feel dizzy or sick.|ถ้ารู้สึกเวียนหัวหรือคลื่นไส้ให้แจ้งเราค่ะ
You can eat normally after the test.|หลังตรวจกินอาหารได้ตามปกติค่ะ`,
dl: [{ t: 'Glucose tolerance test', th: 'ตรวจความทนต่อน้ำตาล', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|Good morning. Have you been fasting for eight hours?|สวัสดีตอนเช้าค่ะ คุณงดอาหารมาแปดชั่วโมงแล้วใช่ไหมคะ
o|Yes, I only drank water.|ใช่ครับ ผมดื่มแต่น้ำเปล่า
y|Good. I'll take the first blood sample now.|ดีค่ะ ดิฉันจะเจาะเลือดครั้งแรกตอนนี้
o|And then what happens?|แล้วต่อไปเป็นอย่างไรครับ
y|You drink this sugar solution, and we draw blood again after two hours.|คุณดื่มน้ำตาลนี้ แล้วเราจะเจาะเลือดอีกหลังสองชั่วโมงค่ะ
o|Can I eat something while I wait?|ระหว่างรอกินอะไรได้ไหมครับ` }] },

{ id: 'm-microbio', name: 'ห้องแล็บ: จุลชีววิทยาและป้ายคอ', en: 'Lab: microbiology & swabs', icon: '🦠', grp: 'health',
ph: `I'm going to take a throat swab.|ดิฉันจะป้ายคอเพื่อเก็บตัวอย่างนะคะ
Open your mouth wide and say "ah."|อ้าปากกว้าง ๆ แล้วพูดว่า "อา" ค่ะ
It may make you gag for a moment.|อาจรู้สึกเหมือนจะอาเจียนเล็กน้อยค่ะ
Please cough up some sputum into this cup.|กรุณาไอเสมหะใส่ถ้วยนี้ค่ะ
Rinse your mouth with water first.|บ้วนปากด้วยน้ำเปล่าก่อนค่ะ
The culture takes 48 hours to grow.|การเพาะเชื้อใช้เวลา 48 ชั่วโมงค่ะ
Always wear gloves and a mask.|สวมถุงมือและหน้ากากทุกครั้งค่ะ
Dispose of the swab in the biohazard bin.|ทิ้งไม้ป้ายในถังขยะติดเชื้อค่ะ`,
dl: [{ t: 'Collecting a throat swab', th: 'เก็บตัวอย่างป้ายคอ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|I'm going to take a throat swab. Please open your mouth wide.|ดิฉันจะป้ายคอ กรุณาอ้าปากกว้าง ๆ ค่ะ
o|Will it hurt?|เจ็บไหมครับ
y|It won't hurt, but you may gag for a moment.|ไม่เจ็บค่ะ แต่อาจรู้สึกเหมือนจะอาเจียนเล็กน้อย
o|Okay. I'm ready.|ได้ครับ พร้อมแล้ว
y|Say "ah." All done. The result will be ready tomorrow.|พูดว่า "อา" ค่ะ เสร็จแล้ว ผลจะออกพรุ่งนี้
o|Thank you. Who will call me?|ขอบคุณครับ ใครจะโทรแจ้งผมครับ` }] },

{ id: 'm-or-prep', name: 'ห้องผ่าตัด: เตรียมและตรวจสอบก่อนผ่าตัด', en: 'OR: pre-op checks & time-out', icon: '✅', grp: 'health',
ph: `Please tell me your full name and date of birth.|กรุณาบอกชื่อ-นามสกุลและวันเกิดค่ะ
What procedure are you having today?|วันนี้คุณจะผ่าตัดอะไรคะ
When did you last eat or drink?|คุณกินหรือดื่มครั้งสุดท้ายเมื่อไหร่คะ
Are you wearing any jewelry or dentures?|คุณใส่เครื่องประดับหรือฟันปลอมไหมคะ
Let's do the surgical time-out.|มาทำการตรวจสอบก่อนลงมีดกันค่ะ
Is the surgical site marked?|ทำเครื่องหมายตำแหน่งผ่าตัดแล้วใช่ไหมคะ
Are all instruments sterile?|เครื่องมือทั้งหมดปราศจากเชื้อแล้วใช่ไหมคะ
Everyone is ready, so we can start.|ทุกคนพร้อมแล้ว เริ่มได้ค่ะ`,
dl: [{ t: 'Checking the patient in', th: 'ตรวจสอบผู้ป่วยก่อนเข้าห้องผ่าตัด', role: 'คุณคือ: พยาบาลห้องผ่าตัด', l: `
y|Good morning. Please tell me your full name and date of birth.|สวัสดีตอนเช้าค่ะ กรุณาบอกชื่อ-นามสกุลและวันเกิดค่ะ
o|John Carter, March 3rd, 1975.|จอห์น คาร์เตอร์ 3 มีนาคม 1975 ครับ
y|Thank you. What procedure are you having today?|ขอบคุณค่ะ วันนี้คุณจะผ่าตัดอะไรคะ
o|A knee operation on my right leg.|ผ่าตัดเข่าขาข้างขวาครับ
y|Correct. When did you last eat or drink?|ถูกต้องค่ะ คุณกินหรือดื่มครั้งสุดท้ายเมื่อไหร่คะ
o|Last night at nine.|เมื่อคืนตอนสามทุ่มครับ` }] },

{ id: 'm-anes', name: 'ห้องผ่าตัด: วิสัญญีและการดมยา', en: 'OR: anesthesia', icon: '😴', grp: 'health',
ph: `I'm the anesthesiologist who will look after you.|ผม/ดิฉันเป็นวิสัญญีแพทย์ที่จะดูแลคุณค่ะ
Do you have any problem with anesthesia?|คุณเคยมีปัญหาจากการดมยาไหมคะ
Any loose teeth or breathing problems?|มีฟันโยกหรือปัญหาการหายใจไหมคะ
I'll put an oxygen mask over your face.|ดิฉันจะครอบหน้ากากออกซิเจนให้นะคะ
Take deep breaths.|หายใจเข้าลึก ๆ นะคะ
You'll feel sleepy in a few seconds.|คุณจะรู้สึกง่วงในอีกไม่กี่วินาทีค่ะ
Count backwards from ten.|นับถอยหลังจากสิบค่ะ
I'll wake you up when the surgery is finished.|จะปลุกคุณเมื่อผ่าตัดเสร็จค่ะ`,
dl: [{ t: 'Before anesthesia', th: 'ก่อนดมยาสลบ', role: 'คุณคือ: วิสัญญีแพทย์', l: `
y|I'm Dr. Mali, your anesthesiologist. Have you had general anesthesia before?|ดิฉันหมอมะลิ วิสัญญีแพทย์ของคุณ เคยดมยาสลบมาก่อนไหมคะ
o|Yes, two years ago. No problems.|เคยครับ สองปีก่อน ไม่มีปัญหา
y|Good. Do you have any allergies or loose teeth?|ดีค่ะ มีอาการแพ้หรือฟันโยกไหมคะ
o|No allergies. My teeth are fine.|ไม่แพ้อะไรครับ ฟันปกติดี
y|I'll put the mask on now. Take deep breaths.|ดิฉันจะครอบหน้ากากนะคะ หายใจเข้าลึก ๆ
o|Okay. How long will I sleep?|ได้ครับ ผมจะหลับนานแค่ไหน` }] },

{ id: 'm-scrub', name: 'ห้องผ่าตัด: ส่งเครื่องมือและนับของ', en: 'OR: instruments & counts', icon: '🔪', grp: 'health',
ph: `Scalpel, please.|ขอมีดผ่าตัดค่ะ
Pass me the forceps.|ส่งคีมคีบให้หน่อยค่ะ
Clamp.|คีมหนีบค่ะ
Suction, please.|ขอเครื่องดูดค่ะ
Let's count the sponges and instruments.|มานับผ้าก๊อซและเครื่องมือกันค่ะ
The count is correct.|จำนวนครบถูกต้องค่ะ
One sponge is missing.|ผ้าก๊อซหายหนึ่งชิ้นค่ะ
Please keep the field sterile.|กรุณารักษาสนามผ่าตัดให้ปราศจากเชื้อค่ะ`,
dl: [{ t: 'During the operation', th: 'ระหว่างผ่าตัด', role: 'คุณคือ: พยาบาลส่งเครื่องมือ', l: `
o|Scalpel, please.|ขอมีดผ่าตัดค่ะ
y|Scalpel. Here you are, doctor.|มีดผ่าตัดค่ะ เชิญค่ะ คุณหมอ
o|Suction, please. There is a lot of bleeding.|ขอเครื่องดูดค่ะ เลือดออกมาก
y|Suction is ready. Do you need a clamp?|เครื่องดูดพร้อมแล้วค่ะ ต้องการคีมหนีบไหมคะ
o|Yes, give me the clamp.|ใช่ ส่งคีมหนีบมาเลย
y|Doctor, before closing, let's count the sponges.|คุณหมอคะ ก่อนปิดแผล ขอนับผ้าก๊อซก่อนนะคะ` }] },

{ id: 'm-recovery', name: 'ห้องพักฟื้นหลังผ่าตัด', en: 'Recovery room', icon: '🛌', grp: 'health',
ph: `The surgery went well.|การผ่าตัดผ่านไปด้วยดีค่ะ
You're in the recovery room.|คุณอยู่ในห้องพักฟื้นค่ะ
Can you open your eyes?|ลืมตาได้ไหมคะ
Do you feel any pain or nausea?|รู้สึกปวดหรือคลื่นไส้ไหมคะ
Please don't touch the dressing.|กรุณาอย่าแตะผ้าปิดแผลค่ะ
I'll give you medicine for the pain.|ดิฉันจะให้ยาแก้ปวดนะคะ
Try to take slow, deep breaths.|พยายามหายใจเข้าลึก ๆ ช้า ๆ ค่ะ
You'll stay here for about one hour.|คุณจะอยู่ที่นี่ประมาณหนึ่งชั่วโมงค่ะ`,
dl: [{ t: 'Waking up after surgery', th: 'ตื่นหลังผ่าตัด', role: 'คุณคือ: พยาบาลห้องพักฟื้น', l: `
y|Mr. Carter, the surgery is over. Can you open your eyes?|คุณคาร์เตอร์คะ ผ่าตัดเสร็จแล้ว ลืมตาได้ไหมคะ
o|Where am I? I feel sleepy.|ผมอยู่ที่ไหน รู้สึกง่วงมากครับ
y|You're in the recovery room. The surgery went well.|คุณอยู่ในห้องพักฟื้นค่ะ ผ่าตัดผ่านไปด้วยดี
o|My knee hurts a little.|เข่าผมปวดนิดหน่อยครับ
y|I'll give you some medicine for the pain.|ดิฉันจะให้ยาแก้ปวดค่ะ
o|Thank you. Can I drink water?|ขอบคุณครับ ดื่มน้ำได้ไหม` }] }
);
