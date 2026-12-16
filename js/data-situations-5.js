/* สถานการณ์ชุดที่ 5: เทคนิคการแพทย์ (ห้องแล็บ) และสถานการณ์ทั่วไป */
window.EG_SITS.push(
/* ───────── เทคนิคการแพทย์ ───────── */
{ id: 'mt-cbc', name: 'ห้องแล็บ: ตรวจนับเม็ดเลือดและป้ายฟิล์มเลือด', en: 'Lab: CBC & blood smear', icon: '🩸', grp: 'health',
ph: `The CBC sample is clotted, so I can't run it.|ตัวอย่าง CBC แข็งตัว ตรวจไม่ได้ค่ะ
The platelet count is very low.|เกล็ดเลือดต่ำมากค่ะ
I'll check it under the microscope.|ดิฉันจะตรวจดูใต้กล้องจุลทรรศน์ค่ะ
The smear shows abnormal white blood cells.|ฟิล์มเลือดพบเม็ดเลือดขาวผิดปกติค่ะ
Please mix the tube well before testing.|กรุณาผสมหลอดให้เข้ากันก่อนตรวจค่ะ
The analyzer flagged this result.|เครื่องวิเคราะห์แจ้งเตือนผลนี้ค่ะ
I'll repeat the test to confirm.|ดิฉันจะตรวจซ้ำเพื่อยืนยันค่ะ
Please send a new EDTA tube.|กรุณาส่งหลอดฝาม่วงใหม่มาค่ะ`,
dl: [{ t: 'Low platelet count', th: 'เกล็ดเลือดต่ำ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|The platelet count is only 20, which is very low.|เกล็ดเลือดแค่ 20 ซึ่งต่ำมากค่ะ
o|Could it be a clot in the tube?|อาจเป็นเพราะมีลิ่มเลือดในหลอดไหมคะ
y|I checked, and there is a small clot. I need a new sample.|ตรวจแล้วพบลิ่มเลือดเล็ก ๆ ต้องขอตัวอย่างใหม่ค่ะ
o|Okay. I'll ask the nurse to draw again.|ได้ค่ะ จะให้พยาบาลเจาะใหม่
y|Please use a purple-top tube and mix it gently.|กรุณาใช้หลอดฝาม่วงและพลิกผสมเบา ๆ ค่ะ
o|Thank you. How long will it take?|ขอบคุณค่ะ ใช้เวลานานแค่ไหนคะ` }] },

{ id: 'mt-urine', name: 'ห้องแล็บ: เก็บปัสสาวะและอุจจาระ', en: 'Lab: urine & stool collection', icon: '🧪', grp: 'health',
ph: `Please collect a midstream urine sample.|กรุณาเก็บปัสสาวะช่วงกลางค่ะ
Wash your hands and clean the area first.|ล้างมือและทำความสะอาดบริเวณก่อนค่ะ
Start urinating in the toilet, then collect in the cup.|ปัสสาวะลงชักโครกก่อน แล้วค่อยเก็บใส่ถ้วยค่ะ
Fill the cup to the line.|เก็บให้ถึงขีดที่กำหนดค่ะ
Please close the lid tightly.|กรุณาปิดฝาให้แน่นค่ะ
Write your name and the time on the label.|เขียนชื่อและเวลาบนฉลากค่ะ
Bring the stool sample within two hours.|นำตัวอย่างอุจจาระมาภายในสองชั่วโมงค่ะ
Don't mix the stool with urine or water.|อย่าให้อุจจาระปนกับปัสสาวะหรือน้ำค่ะ`,
dl: [{ t: 'Explaining urine collection', th: 'อธิบายวิธีเก็บปัสสาวะ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|Here is a sterile cup. Please collect a midstream sample.|นี่คือถ้วยปราศจากเชื้อ กรุณาเก็บปัสสาวะช่วงกลางค่ะ
o|What does midstream mean?|ช่วงกลางหมายความว่าอย่างไรครับ
y|Start in the toilet, then collect in the cup, and finish in the toilet.|เริ่มลงชักโครก แล้วเก็บใส่ถ้วย และจบลงชักโครกค่ะ
o|Do I need to clean first?|ต้องทำความสะอาดก่อนไหมครับ
y|Yes. Wash your hands and wipe the area with the pad.|ใช่ค่ะ ล้างมือและเช็ดบริเวณด้วยแผ่นนี้
o|Okay. Where should I leave the cup?|ได้ครับ วางถ้วยไว้ที่ไหนครับ` }] },

{ id: 'mt-chem', name: 'ห้องแล็บ: เครื่องวิเคราะห์และการควบคุมคุณภาพ', en: 'Lab: analyzer & QC', icon: '⚙️', grp: 'health',
ph: `The control is out of range.|ค่าควบคุมคุณภาพอยู่นอกช่วงค่ะ
Let's recalibrate the analyzer.|มาสอบเทียบเครื่องใหม่กันค่ะ
The reagent is running low.|น้ำยาใกล้หมดค่ะ
Please check the expiry date of the reagent.|กรุณาเช็ควันหมดอายุของน้ำยาค่ะ
The machine shows an error code.|เครื่องขึ้นรหัสข้อผิดพลาดค่ะ
Hold the results until QC passes.|ระงับการรายงานผลจนกว่า QC จะผ่านค่ะ
I'll record it in the logbook.|ดิฉันจะบันทึกในสมุดบันทึกค่ะ
Please call the service engineer.|กรุณาโทรเรียกช่างเทคนิคมาค่ะ`,
dl: [{ t: 'QC failure', th: 'ค่าควบคุมไม่ผ่าน', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|The glucose control is out of range this morning.|ค่าควบคุมน้ำตาลเช้านี้อยู่นอกช่วงค่ะ
y|Let's check the reagent and run it again.|มาเช็กน้ำยาแล้วรันใหม่กันค่ะ
o|I ran it again, and it's still high.|รันใหม่แล้วก็ยังสูงอยู่ค่ะ
y|Then we need to recalibrate. Please hold all patient results.|งั้นต้องสอบเทียบใหม่ ระงับผลผู้ป่วยทั้งหมดก่อนค่ะ
o|Should I inform the supervisor?|ต้องแจ้งหัวหน้าไหมคะ
y|Yes, and record everything in the QC logbook.|ต้องค่ะ และบันทึกทุกอย่างในสมุดบันทึก QC` }] },

{ id: 'mt-culture', name: 'ห้องแล็บ: จุลชีววิทยาและเพาะเชื้อ', en: 'Lab: microbiology culture', icon: '🧫', grp: 'health',
ph: `The culture shows bacterial growth.|การเพาะเชื้อพบแบคทีเรียค่ะ
No growth after 48 hours.|ไม่พบเชื้อหลัง 48 ชั่วโมงค่ะ
We need to do a Gram stain.|ต้องย้อมสีแกรมค่ะ
The organism is sensitive to this antibiotic.|เชื้อไวต่อยาปฏิชีวนะตัวนี้ค่ะ
The organism is resistant to penicillin.|เชื้อดื้อต่อเพนิซิลลินค่ะ
Please inoculate the plate.|กรุณาป้ายเชื้อลงจานเพาะค่ะ
Incubate at 37 degrees.|ฟักเชื้อที่ 37 องศาค่ะ
Handle it inside the biosafety cabinet.|ทำงานในตู้ปลอดเชื้อค่ะ`,
dl: [{ t: 'Reporting a culture result', th: 'รายงานผลเพาะเชื้อ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|Do you have the urine culture result for bed 8?|มีผลเพาะเชื้อปัสสาวะเตียง 8 ไหมคะ
y|Yes. It shows E. coli growth.|มีค่ะ พบเชื้ออีโคไล
o|Is it sensitive to antibiotics?|ไวต่อยาปฏิชีวนะไหมคะ
y|It's sensitive to ceftriaxone but resistant to ampicillin.|ไวต่อเซฟไตรอะโซน แต่ดื้อต่อแอมพิซิลลินค่ะ
o|Thank you. Please send the full report.|ขอบคุณค่ะ ช่วยส่งรายงานฉบับเต็มด้วย
y|I'll send it now.|จะส่งให้เดี๋ยวนี้ค่ะ` }] },

{ id: 'mt-bb', name: 'ธนาคารเลือด: ขอเลือดและตรวจความเข้ากันได้', en: 'Blood bank: crossmatch', icon: '🅱️', grp: 'health',
ph: `We need the patient's blood type first.|ต้องทราบหมู่เลือดของผู้ป่วยก่อนค่ะ
I'll do a crossmatch now.|ดิฉันจะตรวจความเข้ากันได้ตอนนี้ค่ะ
It takes about forty-five minutes.|ใช้เวลาประมาณ 45 นาทีค่ะ
The blood is compatible.|เลือดเข้ากันได้ค่ะ
Please check the unit number and expiry date.|กรุณาเช็กหมายเลขถุงและวันหมดอายุค่ะ
Return the blood to the blood bank if unused.|ถ้าไม่ใช้ให้ส่งคืนธนาคารเลือดค่ะ
Don't keep the blood at room temperature for long.|อย่าเก็บเลือดที่อุณหภูมิห้องนานค่ะ
This is an emergency request for O negative blood.|นี่คือการขอเลือดหมู่ O ลบแบบเร่งด่วนค่ะ`,
dl: [{ t: 'Requesting blood', th: 'ขอเลือดจากธนาคารเลือด', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|I need two units of packed red cells for Mr. Tan.|ขอเม็ดเลือดแดงเข้มข้นสองถุงสำหรับคุณแทนค่ะ
y|Do you have a sample for blood grouping and crossmatch?|มีตัวอย่างสำหรับตรวจหมู่เลือดและความเข้ากันได้ไหมคะ
o|Yes, it's labeled and on the way.|มีค่ะ ติดฉลากแล้วกำลังส่งไป
y|Good. The crossmatch takes about forty-five minutes.|ดีค่ะ การตรวจความเข้ากันได้ใช้ประมาณ 45 นาที
o|It's urgent. Can you do it faster?|ด่วนมากค่ะ เร็วกว่านี้ได้ไหม
y|I'll prioritize it and call you when it's ready.|ดิฉันจะทำก่อนและโทรแจ้งเมื่อเสร็จค่ะ` }] },

{ id: 'mt-safety', name: 'ห้องแล็บ: ความปลอดภัยและเข็มทิ่ม', en: 'Lab: biosafety & needlestick', icon: '⚠️', grp: 'health',
ph: `Always wear gloves and a lab coat.|สวมถุงมือและเสื้อกาวน์ทุกครั้งค่ะ
Put sharps in the sharps container.|ทิ้งของมีคมลงถังของมีคมค่ะ
I had a needlestick injury.|ดิฉันถูกเข็มทิ่มค่ะ
Wash the area with soap and water right away.|ล้างบริเวณนั้นด้วยสบู่และน้ำทันทีค่ะ
Report the incident to your supervisor.|รายงานเหตุการณ์ต่อหัวหน้าค่ะ
There was a blood spill on the bench.|มีเลือดหกบนโต๊ะค่ะ
Cover the spill with disinfectant.|เทน้ำยาฆ่าเชื้อคลุมบริเวณที่หกค่ะ
Dispose of it in the biohazard bin.|ทิ้งในถังขยะติดเชื้อค่ะ`,
dl: [{ t: 'Needlestick injury', th: 'ถูกเข็มทิ่ม', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|I just stuck myself with a used needle.|ฉันเพิ่งถูกเข็มที่ใช้แล้วทิ่มค่ะ
y|Stay calm. Wash the area with soap and running water.|ใจเย็น ๆ ล้างบริเวณนั้นด้วยสบู่และน้ำไหลค่ะ
o|Okay. I'm washing it now.|ได้ค่ะ กำลังล้างอยู่
y|Do you know the patient's infection status?|ทราบสถานะการติดเชื้อของผู้ป่วยไหมคะ
o|Not yet. I'll check the record.|ยังไม่ทราบค่ะ จะเช็กประวัติ
y|Report to the supervisor now, then go to the occupational health clinic.|แจ้งหัวหน้าเดี๋ยวนี้ แล้วไปที่คลินิกอาชีวอนามัยค่ะ` }] },

{ id: 'mt-poc', name: 'ตรวจน้ำตาลปลายนิ้วและตรวจที่เตียง', en: 'Point-of-care glucose test', icon: '🩹', grp: 'health',
ph: `I'll check your blood sugar with a finger prick.|ดิฉันจะตรวจน้ำตาลโดยเจาะปลายนิ้วนะคะ
Please wash and dry your hands.|กรุณาล้างและเช็ดมือให้แห้งค่ะ
This may feel like a small pinch.|อาจรู้สึกเหมือนถูกหยิกเล็กน้อยค่ะ
Your blood sugar is 180.|ค่าน้ำตาลของคุณคือ 180 ค่ะ
That is a bit high.|ค่อนข้างสูงค่ะ
Please press on the spot with cotton.|กรุณากดตรงจุดนั้นด้วยสำลีค่ะ
Have you eaten in the last two hours?|คุณกินอะไรมาในสองชั่วโมงที่ผ่านมาไหมคะ
I'll record the result in your chart.|ดิฉันจะบันทึกผลในแฟ้มประวัติค่ะ`,
dl: [{ t: 'Checking blood sugar', th: 'ตรวจน้ำตาลปลายนิ้ว', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|I'm going to check your blood sugar. Please give me your finger.|ดิฉันจะตรวจน้ำตาลของคุณ ขอนิ้วหน่อยค่ะ
o|Does it hurt?|เจ็บไหมครับ
y|Just a small pinch. Done.|เจ็บนิดเดียวค่ะ เสร็จแล้ว
o|What's the number?|ค่าเท่าไหร่ครับ
y|It's 95, which is normal.|95 ค่ะ ปกติ
o|Great. Thank you.|ดีครับ ขอบคุณ` }] },

{ id: 'mt-child', name: 'เจาะเลือดเด็กและผู้ป่วยที่กลัวเข็ม', en: 'Drawing blood from a child', icon: '🧸', grp: 'health',
ph: `Don't worry, it will be quick.|ไม่ต้องกังวลนะคะ เร็วมากค่ะ
Look at this picture while I work.|ดูรูปนี้ระหว่างที่พี่ทำนะคะ
Mom, please hold his arm gently.|คุณแม่ช่วยจับแขนน้องเบา ๆ ค่ะ
Take a deep breath with me.|หายใจเข้าลึก ๆ พร้อมพี่นะคะ
You are very brave.|น้องเก่งมากเลยค่ะ
All done. You can pick a sticker.|เสร็จแล้วค่ะ เลือกสติกเกอร์ได้เลย
I'll use a smaller needle.|พี่จะใช้เข็มขนาดเล็กค่ะ
Please tell me if you feel faint.|ถ้ารู้สึกจะเป็นลมบอกพี่ด้วยนะคะ`,
dl: [{ t: 'A nervous child', th: 'เด็กที่กลัวเข็ม', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
y|Hi, Ben! I'm going to take a little blood from your arm.|สวัสดีเบน! พี่จะเจาะเลือดที่แขนนิดหน่อยนะ
o|I'm scared. Will it hurt?|หนูกลัว มันจะเจ็บไหม
y|Just a tiny pinch, like an ant bite. Look at the picture.|เจ็บนิดเดียวเหมือนมดกัด ดูรูปนี้นะ
o|Okay. Mom, hold my hand.|โอเค แม่จับมือหนูไว้นะ
y|Great. All done! You were very brave.|เก่งมาก เสร็จแล้ว! น้องกล้าหาญมากเลย
o|Can I have a sticker?|ขอสติกเกอร์ได้ไหม` }] },

{ id: 'mt-patho', name: 'พยาธิวิทยาและชิ้นเนื้อ', en: 'Pathology specimens', icon: '🔬', grp: 'health',
ph: `Please put the tissue in formalin right away.|กรุณาใส่ชิ้นเนื้อในฟอร์มาลินทันทีค่ะ
Label the container with the patient's name.|ติดฉลากชื่อผู้ป่วยบนภาชนะค่ะ
The biopsy will be sent to the pathology lab.|ชิ้นเนื้อจะถูกส่งไปห้องพยาธิวิทยาค่ะ
The result takes about five working days.|ผลใช้เวลาประมาณห้าวันทำการค่ะ
The pathologist will examine the slides.|พยาธิแพทย์จะตรวจดูสไลด์ค่ะ
We need more tissue for a clear result.|ต้องการชิ้นเนื้อเพิ่มเพื่อผลที่ชัดเจนค่ะ
Please fill in the request form completely.|กรุณากรอกใบขอตรวจให้ครบค่ะ
Never leave a specimen without a label.|ห้ามปล่อยตัวอย่างโดยไม่มีฉลากค่ะ`,
dl: [{ t: 'Receiving a biopsy', th: 'รับชิ้นเนื้อส่งตรวจ', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|Here is a skin biopsy from Ms. Rose.|นี่คือชิ้นเนื้อผิวหนังของคุณโรสค่ะ
y|Thank you. Is it in formalin?|ขอบคุณค่ะ ใส่ฟอร์มาลินแล้วใช่ไหมคะ
o|Yes, right after the procedure.|ใช่ค่ะ ทันทีหลังทำหัตถการ
y|Please complete the request form. The clinical history is missing.|กรุณากรอกใบขอให้ครบ ขาดประวัติทางคลินิกค่ะ
o|Sorry. I'll add it now.|ขอโทษค่ะ จะเติมตอนนี้
y|The result will be ready in five working days.|ผลจะออกภายในห้าวันทำการค่ะ` }] },

{ id: 'mt-lab-call', name: 'ติดต่อประสานงานห้องแล็บกับหอผู้ป่วย', en: 'Lab–ward communication', icon: '📞', grp: 'health',
ph: `This is the lab calling about a delayed result.|ห้องแล็บโทรแจ้งเรื่องผลที่ล่าช้าค่ะ
We haven't received the specimen yet.|เรายังไม่ได้รับตัวอย่างค่ะ
Could you resend the request?|ช่วยส่งใบขอตรวจมาใหม่ได้ไหมคะ
The sample was lost in transport.|ตัวอย่างหายระหว่างขนส่งค่ะ
We need to recollect the sample.|ต้องเก็บตัวอย่างใหม่ค่ะ
The result is available in the system.|ผลมีในระบบแล้วค่ะ
Please confirm the patient's identity.|กรุณายืนยันตัวผู้ป่วยค่ะ
I'll fax the report to you.|ดิฉันจะแฟกซ์รายงานให้ค่ะ`,
dl: [{ t: 'A delayed result', th: 'ผลแล็บล่าช้า', role: 'คุณคือ: นักเทคนิคการแพทย์', l: `
o|Hello, I'm still waiting for Mr. Lee's lab results.|สวัสดีค่ะ ยังรอผลแล็บของคุณลีอยู่เลยค่ะ
y|Let me check. We received the sample twenty minutes ago.|ขอเช็กก่อนค่ะ เราได้รับตัวอย่างเมื่อยี่สิบนาทีที่แล้ว
o|Is it still being processed?|ยังอยู่ระหว่างการตรวจหรือคะ
y|Yes. The analyzer was busy. It will be ready in ten minutes.|ใช่ค่ะ เครื่องคิวยาว จะเสร็จในสิบนาที
o|Thank you. Please call me when it's done.|ขอบคุณค่ะ เสร็จแล้วโทรแจ้งด้วย
y|Of course. I'll call you right away.|ได้เลยค่ะ จะโทรทันที` }] },

/* ───────── สถานการณ์ทั่วไป ───────── */
{ id: 'g-school', name: 'โรงเรียนและพบครู', en: 'School & parent-teacher talk', icon: '🏫', grp: 'daily',
ph: `How is my son doing in class?|ลูกชายเรียนเป็นอย่างไรบ้างคะ
He is doing very well in math.|เขาเรียนคณิตศาสตร์ได้ดีมากค่ะ
He needs more practice in reading.|เขาต้องฝึกอ่านเพิ่มค่ะ
When is the next exam?|สอบครั้งต่อไปเมื่อไหร่คะ
Please sign the permission slip.|กรุณาเซ็นใบอนุญาตค่ะ
The school trip is next Friday.|ทัศนศึกษาวันศุกร์หน้าค่ะ
What time does school finish?|โรงเรียนเลิกกี่โมงคะ
Can I pick her up early today?|วันนี้ขอรับเธอก่อนเวลาได้ไหมคะ`,
dl: [{ t: 'A parent-teacher meeting', th: 'พบครูประจำชั้น', role: 'คุณคือ: ผู้ปกครอง', l: `
o|Thank you for coming. Let's talk about Mia's progress.|ขอบคุณที่มาค่ะ มาคุยเรื่องพัฒนาการของเมียกันค่ะ
y|How is she doing in class?|เธอเรียนเป็นอย่างไรบ้างคะ
o|She's good at art, but she needs more practice in writing.|เธอเก่งศิลปะ แต่ต้องฝึกเขียนเพิ่มค่ะ
y|Is there anything I can do at home?|ที่บ้านดิฉันช่วยอะไรได้บ้างคะ
o|Please read with her for twenty minutes every day.|ช่วยอ่านหนังสือกับเธอวันละยี่สิบนาทีค่ะ
y|I will. Thank you very much.|ได้ค่ะ ขอบคุณมากค่ะ` }] },

{ id: 'g-salon', name: 'ร้านตัดผมและร้านเสริมสวย', en: 'Haircut & salon', icon: '💇', grp: 'daily',
ph: `I'd like a haircut, please.|ขอตัดผมค่ะ
Just a trim, please.|เล็มนิดหน่อยค่ะ
Not too short on the sides.|ด้านข้างอย่าสั้นเกินไปค่ะ
Can you cut it like this photo?|ตัดตามรูปนี้ได้ไหมคะ
I'd like to dye my hair brown.|ขอย้อมผมสีน้ำตาลค่ะ
Could you wash and blow-dry it?|สระและเป่าผมให้ด้วยได้ไหมคะ
How much is a haircut?|ตัดผมราคาเท่าไหร่คะ
That looks great, thank you.|สวยมากค่ะ ขอบคุณค่ะ`,
dl: [{ t: 'At the hair salon', th: 'ที่ร้านตัดผม', role: 'คุณคือ: ลูกค้า', l: `
o|Welcome. What would you like today?|ยินดีต้อนรับค่ะ วันนี้ต้องการทำอะไรคะ
y|A haircut, please. Just a trim.|ตัดผมค่ะ เล็มนิดหน่อย
o|How short do you want it?|ต้องการสั้นแค่ไหนคะ
y|About two centimeters off. Keep the layers.|ตัดออกประมาณสองเซนติเมตร เก็บเลเยอร์ไว้ค่ะ
o|Sure. Would you like a wash and blow-dry?|ได้ค่ะ ต้องการสระและเป่าไหมคะ
y|Yes, please. How much is it all together?|ค่ะ รวมทั้งหมดเท่าไหร่คะ` }] },

{ id: 'g-cinema', name: 'โรงภาพยนตร์และคอนเสิร์ต', en: 'Cinema & events', icon: '🎬', grp: 'daily',
ph: `Two tickets for the seven o'clock show, please.|ขอตั๋วรอบเจ็ดโมงสองใบค่ะ
Can we sit in the middle?|นั่งตรงกลางได้ไหมคะ
Is this movie in English with Thai subtitles?|หนังเรื่องนี้เสียงอังกฤษซับไทยใช่ไหมคะ
How long is the movie?|หนังยาวแค่ไหนคะ
Would you like popcorn and a drink?|รับป๊อปคอร์นและเครื่องดื่มไหมคะ
Please turn off your phone.|กรุณาปิดโทรศัพท์ค่ะ
The show starts in ten minutes.|การแสดงเริ่มในสิบนาทีค่ะ
Where is our seat?|ที่นั่งของเราอยู่ตรงไหนคะ`,
dl: [{ t: 'Buying cinema tickets', th: 'ซื้อตั๋วหนัง', role: 'คุณคือ: ลูกค้า', l: `
o|Hello, how can I help you?|สวัสดีค่ะ มีอะไรให้ช่วยไหมคะ
y|Two tickets for the seven o'clock show, please.|ขอตั๋วรอบเจ็ดโมงสองใบค่ะ
o|Which seats would you like?|ต้องการที่นั่งตรงไหนคะ
y|Somewhere in the middle, if possible.|ตรงกลาง ถ้าเป็นไปได้ค่ะ
o|Row G, seats 10 and 11. That's 400 baht.|แถว G ที่นั่ง 10 และ 11 ค่ะ 400 บาท
y|Here you are. Is it in English?|นี่ค่ะ เป็นเสียงอังกฤษใช่ไหมคะ` }] },

{ id: 'g-library', name: 'ห้องสมุดและการยืมหนังสือ', en: 'Library', icon: '📚', grp: 'daily',
ph: `I'd like to borrow this book.|ขอยืมหนังสือเล่มนี้ค่ะ
How long can I keep it?|ยืมได้นานแค่ไหนคะ
It is due in two weeks.|ต้องคืนภายในสองสัปดาห์ค่ะ
Can I renew it online?|ต่ออายุออนไลน์ได้ไหมคะ
Do you have a library card?|มีบัตรห้องสมุดไหมคะ
Where is the English section?|หมวดภาษาอังกฤษอยู่ตรงไหนคะ
Please keep quiet in the reading room.|กรุณาเงียบในห้องอ่านหนังสือค่ะ
There is a late fee for overdue books.|มีค่าปรับสำหรับหนังสือเกินกำหนดค่ะ`,
dl: [{ t: 'Borrowing a book', th: 'ยืมหนังสือ', role: 'คุณคือ: ผู้ใช้ห้องสมุด', l: `
y|Excuse me, where can I find books about cooking?|ขอโทษค่ะ หนังสือเกี่ยวกับการทำอาหารอยู่ตรงไหนคะ
o|They are on the second floor, section C.|อยู่ชั้นสอง โซน C ค่ะ
y|Thank you. I'd like to borrow these two books.|ขอบคุณค่ะ ขอยืมสองเล่มนี้ค่ะ
o|May I see your library card?|ขอดูบัตรห้องสมุดหน่อยค่ะ
y|Here it is. How long can I keep them?|นี่ค่ะ ยืมได้นานแค่ไหนคะ
o|Two weeks. You can renew them online.|สองสัปดาห์ค่ะ ต่ออายุออนไลน์ได้` }] },

{ id: 'g-vet', name: 'พาสัตว์เลี้ยงไปหาหมอ', en: 'At the vet', icon: '🐾', grp: 'daily',
ph: `My dog is not eating.|สุนัขของฉันไม่กินอาหารค่ะ
He has been vomiting since yesterday.|เขาอาเจียนตั้งแต่เมื่อวานค่ะ
How old is your cat?|แมวของคุณอายุเท่าไหร่คะ
Is he up to date on his vaccinations?|ฉีดวัคซีนครบแล้วหรือยังคะ
We need to take his temperature.|ต้องวัดอุณหภูมิเขาค่ะ
Please keep him on a leash.|กรุณาจูงเขาไว้ด้วยสายจูงค่ะ
Give him this medicine twice a day.|ให้ยานี้วันละสองครั้งค่ะ
Bring him back in a week.|พากลับมาตรวจอีกใน 1 สัปดาห์ค่ะ`,
dl: [{ t: 'A sick pet', th: 'สัตว์เลี้ยงป่วย', role: 'คุณคือ: เจ้าของสัตว์', l: `
o|What seems to be the problem?|เกิดอะไรขึ้นคะ
y|My dog has been vomiting since yesterday.|สุนัขของฉันอาเจียนตั้งแต่เมื่อวานค่ะ
o|Has he eaten anything unusual?|เขากินอะไรแปลก ๆ ไหมคะ
y|I think he ate something from the garbage.|คิดว่าเขากินของในถังขยะค่ะ
o|I'll examine him. Please hold him gently.|จะตรวจให้ค่ะ กรุณาจับเขาเบา ๆ
y|Will he be okay?|เขาจะหายไหมคะ` }] },

{ id: 'g-carrent', name: 'เช่ารถ', en: 'Renting a car', icon: '🚙', grp: 'travel',
ph: `I'd like to rent a car for three days.|ขอเช่ารถสามวันค่ะ
Do you have an automatic car?|มีรถเกียร์ออโต้ไหมคะ
Does the price include insurance?|ราคารวมประกันไหมคะ
May I see your driver's license?|ขอดูใบขับขี่หน่อยค่ะ
You need an international driving permit.|ต้องมีใบขับขี่สากลค่ะ
Please return it with a full tank.|กรุณาคืนรถพร้อมน้ำมันเต็มถังค่ะ
There is a small scratch on the door.|มีรอยขีดข่วนเล็ก ๆ ที่ประตูค่ะ
What should I do if I have an accident?|ถ้าเกิดอุบัติเหตุต้องทำอย่างไรคะ`,
dl: [{ t: 'At the car rental desk', th: 'ที่เคาน์เตอร์เช่ารถ', role: 'คุณคือ: ลูกค้า', l: `
y|Hello, I'd like to rent a car for three days.|สวัสดีค่ะ ขอเช่ารถสามวัน
o|Sure. May I see your driver's license and passport?|ได้ค่ะ ขอดูใบขับขี่และพาสปอร์ตค่ะ
y|Here they are. Is insurance included?|นี่ค่ะ รวมประกันไหมคะ
o|Basic insurance is included. Full coverage is extra.|ประกันพื้นฐานรวมแล้ว ประกันเต็มจำนวนคิดเพิ่มค่ะ
y|I'll take the full coverage, please.|ขอประกันเต็มจำนวนค่ะ
o|Please return it with a full tank.|กรุณาคืนรถพร้อมน้ำมันเต็มถังค่ะ` }] },

{ id: 'g-delivery', name: 'สั่งอาหารและพัสดุเดลิเวอรี', en: 'Food & parcel delivery', icon: '🛵', grp: 'daily',
ph: `I'm outside your building.|ผมอยู่หน้าอาคารของคุณแล้วครับ
Which floor are you on?|คุณอยู่ชั้นไหนคะ
Your order has arrived.|ออเดอร์ของคุณมาถึงแล้วค่ะ
Please leave it at the front desk.|กรุณาวางไว้ที่เคาน์เตอร์ด้านหน้าค่ะ
This is not what I ordered.|นี่ไม่ใช่สิ่งที่ฉันสั่งค่ะ
Something is missing from my order.|ของในออเดอร์ขาดไปค่ะ
The food is cold.|อาหารเย็นแล้วค่ะ
I'd like to give you a tip.|ขอให้ทิปคุณนะคะ`,
dl: [{ t: 'Receiving a delivery', th: 'รับของเดลิเวอรี', role: 'คุณคือ: ลูกค้า', l: `
o|Hello, I have a delivery for Ms. Anna.|สวัสดีครับ มีของส่งถึงคุณแอนนาครับ
y|That's me. I'm coming down now.|ฉันเองค่ะ กำลังลงไป
o|Here is your order. Please check it.|นี่ออเดอร์ของคุณครับ ช่วยตรวจดูด้วย
y|The drink is missing, but it's okay.|เครื่องดื่มขาดไปค่ะ แต่ไม่เป็นไร
o|I'm sorry about that. I'll report it to the shop.|ขอโทษด้วยครับ จะแจ้งร้านให้ครับ
y|Thank you. Here is a small tip for you.|ขอบคุณค่ะ นี่ทิปเล็กน้อยค่ะ` }] },

{ id: 'g-lost', name: 'ของหายและแจ้งความ', en: 'Lost property', icon: '🔎', grp: 'daily',
ph: `I lost my wallet.|ฉันทำกระเป๋าสตางค์หายค่ะ
I think I left it on the bus.|คิดว่าลืมไว้บนรถเมล์ค่ะ
Could you check the lost and found?|ช่วยเช็กที่แผนกของหายได้ไหมคะ
It is a black leather wallet.|เป็นกระเป๋าสตางค์หนังสีดำค่ะ
There is my ID card inside.|มีบัตรประชาชนของฉันอยู่ข้างในค่ะ
When and where did you last see it?|คุณเห็นครั้งสุดท้ายเมื่อไหร่และที่ไหนคะ
Please fill out this report form.|กรุณากรอกแบบฟอร์มแจ้งความค่ะ
Please call me if you find it.|ถ้าเจอกรุณาโทรหาฉันค่ะ`,
dl: [{ t: 'Reporting a lost wallet', th: 'แจ้งกระเป๋าสตางค์หาย', role: 'คุณคือ: ผู้แจ้ง', l: `
y|Excuse me, I lost my wallet. Can you help me?|ขอโทษค่ะ ฉันทำกระเป๋าสตางค์หาย ช่วยหน่อยได้ไหมคะ
o|Of course. When and where did you last see it?|ได้ค่ะ คุณเห็นครั้งสุดท้ายเมื่อไหร่และที่ไหนคะ
y|This morning, on the train to Silom.|เช้านี้บนรถไฟไปสีลมค่ะ
o|What does it look like?|หน้าตาเป็นอย่างไรคะ
y|It's a brown leather wallet with my ID card inside.|เป็นกระเป๋าหนังสีน้ำตาล มีบัตรประชาชนอยู่ข้างในค่ะ
o|Please fill out this form. We'll call you if we find it.|กรุณากรอกแบบฟอร์มนี้ ถ้าเจอเราจะโทรแจ้งค่ะ` }] },

{ id: 'g-online', name: 'ซื้อของออนไลน์และขอคืนสินค้า', en: 'Online shopping & returns', icon: '📦', grp: 'daily',
ph: `My order hasn't arrived yet.|ออเดอร์ของฉันยังไม่มาถึงค่ะ
Can I track my parcel?|ติดตามพัสดุได้ไหมคะ
The item is damaged.|สินค้าเสียหายค่ะ
I'd like to return this item.|ขอคืนสินค้าชิ้นนี้ค่ะ
Can I get a refund?|ขอคืนเงินได้ไหมคะ
What is the return policy?|นโยบายการคืนสินค้าเป็นอย่างไรคะ
Please send me a replacement.|กรุณาส่งของใหม่มาให้ค่ะ
I received the wrong size.|ฉันได้ไซส์ผิดค่ะ`,
dl: [{ t: 'Asking for a refund', th: 'ขอคืนเงิน', role: 'คุณคือ: ลูกค้า', l: `
y|Hello, I received the wrong size for my shoes.|สวัสดีค่ะ ฉันได้รองเท้าผิดไซส์ค่ะ
o|I'm sorry about that. Could you send me a photo?|ขออภัยค่ะ ช่วยส่งรูปมาให้ได้ไหมคะ
y|Sure. I'll send it now.|ได้ค่ะ จะส่งตอนนี้
o|Would you like a replacement or a refund?|ต้องการเปลี่ยนสินค้าหรือขอคืนเงินคะ
y|A replacement in size 38, please.|ขอเปลี่ยนเป็นไซส์ 38 ค่ะ
o|No problem. We'll send it free of charge.|ได้ค่ะ เราจะส่งให้ฟรี` }] },

{ id: 'g-bills', name: 'ค่าน้ำค่าไฟและบริการอินเทอร์เน็ต', en: 'Utility bills & services', icon: '🧾', grp: 'home',
ph: `My electricity bill is too high this month.|ค่าไฟเดือนนี้สูงเกินไปค่ะ
When is the payment due?|ต้องชำระเมื่อไหร่คะ
Can I pay online?|ชำระออนไลน์ได้ไหมคะ
The water was cut off.|น้ำถูกตัดค่ะ
Please send a technician to check the meter.|กรุณาส่งช่างมาตรวจมิเตอร์ค่ะ
I'd like to change my internet plan.|ขอเปลี่ยนแพ็กเกจอินเทอร์เน็ตค่ะ
The internet is very slow.|อินเทอร์เน็ตช้ามากค่ะ
I'd like to cancel my subscription.|ขอยกเลิกการสมัครใช้บริการค่ะ`,
dl: [{ t: 'A high electricity bill', th: 'ค่าไฟสูงผิดปกติ', role: 'คุณคือ: ลูกค้า', l: `
y|Hello, my electricity bill is much higher than usual.|สวัสดีค่ะ ค่าไฟของฉันสูงกว่าปกติมาก
o|May I have your account number?|ขอหมายเลขบัญชีผู้ใช้ไฟหน่อยค่ะ
y|It's 123456789. I was away last week.|123456789 ค่ะ สัปดาห์ก่อนฉันไม่อยู่
o|I see. We'll send a technician to check the meter.|ค่ะ เราจะส่งช่างไปตรวจมิเตอร์
y|When will he come?|ช่างจะมากี่โมงคะ
o|Tomorrow between nine and twelve.|พรุ่งนี้ระหว่างเก้าโมงถึงเที่ยงค่ะ` }] },

{ id: 'g-moving', name: 'ย้ายบ้านและจัดของ', en: 'Moving house', icon: '🚚', grp: 'home',
ph: `We are moving to a new apartment next week.|เรากำลังจะย้ายไปอพาร์ตเมนต์ใหม่สัปดาห์หน้าค่ะ
Could you help me pack these boxes?|ช่วยแพ็กกล่องเหล่านี้ได้ไหมคะ
Please be careful with the glass.|กรุณาระวังของแก้วด้วยค่ะ
Where should I put this?|ควรวางอันนี้ไว้ตรงไหนคะ
The moving truck is here.|รถขนย้ายมาถึงแล้วค่ะ
Let's label every box.|มาเขียนชื่อบนกล่องทุกใบกันค่ะ
I need to change my address.|ฉันต้องเปลี่ยนที่อยู่ค่ะ
Please turn off the water and electricity.|กรุณาปิดน้ำและไฟค่ะ`,
dl: [{ t: 'Moving day', th: 'วันย้ายบ้าน', role: 'คุณคือ: คนย้ายบ้าน', l: `
o|Hi, we're the movers. Where do we start?|สวัสดีครับ เราคือคนขนย้าย จะเริ่มจากตรงไหนดีครับ
y|Please start with the living room.|เริ่มจากห้องนั่งเล่นเลยค่ะ
o|Is there anything fragile?|มีของแตกง่ายไหมครับ
y|Yes, these boxes have glass and dishes.|มีค่ะ กล่องเหล่านี้มีแก้วและจาน
o|Okay. We'll be careful with them.|ได้ครับ เราจะระวัง
y|Thank you. The truck can park behind the building.|ขอบคุณค่ะ รถจอดด้านหลังอาคารได้เลย` }] },

{ id: 'g-weather', name: 'คุยเรื่องอากาศและวางแผนเที่ยว', en: 'Weather & weekend plans', icon: '⛅', grp: 'daily',
ph: `It's so hot today, isn't it?|วันนี้ร้อนมากเลยใช่ไหมคะ
It looks like it's going to rain.|ท่าทางฝนจะตกค่ะ
Don't forget your umbrella.|อย่าลืมร่มนะคะ
What's the weather like tomorrow?|พรุ่งนี้อากาศเป็นอย่างไรคะ
The forecast says it will be sunny.|พยากรณ์บอกว่าแดดจะออกค่ะ
Let's go to the beach this weekend.|สุดสัปดาห์นี้ไปทะเลกันไหมคะ
We should bring sunscreen.|เราควรเอาครีมกันแดดไปด้วยค่ะ
Let's cancel the trip if it rains.|ถ้าฝนตกเรายกเลิกทริปกันค่ะ`,
dl: [{ t: 'Planning a weekend trip', th: 'วางแผนเที่ยวสุดสัปดาห์', role: 'คุณคือ: เพื่อน', l: `
o|What are you doing this weekend?|สุดสัปดาห์นี้คุณทำอะไรคะ
y|Nothing special. Do you want to go to the beach?|ไม่มีอะไรพิเศษค่ะ ไปทะเลกันไหม
o|Sounds great! What's the weather going to be like?|ดีเลยค่ะ อากาศจะเป็นอย่างไรบ้าง
y|The forecast says sunny on Saturday, rainy on Sunday.|พยากรณ์บอกว่าวันเสาร์แดดออก วันอาทิตย์ฝนตกค่ะ
o|Then let's go on Saturday and bring sunscreen.|งั้นไปวันเสาร์และเอาครีมกันแดดไปด้วยค่ะ
y|Perfect. I'll book the car.|เยี่ยมค่ะ เดี๋ยวจองรถให้` }] }
);
