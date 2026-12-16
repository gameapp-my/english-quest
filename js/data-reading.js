/* บทอ่านจับใจความ และแบบฝึกไวยากรณ์ */
window.EG_READ = [
{ id: 'r1', title: 'A Busy Monday', th: 'วันจันทร์สุดวุ่น', grp: 'work',
  text: `Mali works in an office in Bangkok. On Monday she wakes up at six, takes a shower, and drives to work. There is a lot of traffic, so she arrives at 8:45. Her first meeting starts at nine. After the meeting, she answers emails and writes a report. At noon she has lunch with her colleagues. In the afternoon, she has a phone call with a client from Singapore. She finishes work at six and goes to the gym before going home.`,
  qs: [
    ['Why does Mali arrive at 8:45?', ['She wakes up late', 'There is a lot of traffic', 'She walks to work', 'Her meeting is at eight'], 1],
    ['What does she do after the first meeting?', ['She goes to lunch', 'She goes to the gym', 'She answers emails and writes a report', 'She calls Singapore'], 2],
    ['Where does Mali go after work?', ['To the gym', 'To a meeting', 'To Singapore', 'To the airport'], 0]] },

{ id: 'r2', title: 'Office Notice: Printer Maintenance', th: 'ประกาศ: ซ่อมบำรุงเครื่องพิมพ์', grp: 'work',
  text: `Dear all, the main printer on the third floor will be out of service on Wednesday, March 12, from 1 p.m. to 5 p.m. for maintenance. Please use the printer on the second floor during this time. If you have an urgent document, contact the IT team at extension 205. We apologize for the inconvenience. Thank you for your understanding. — Facilities Department`,
  qs: [
    ['Why will the printer be out of service?', ['It is broken forever', 'For maintenance', 'Because of a holiday', 'Paper is missing'], 1],
    ['Where can staff print on Wednesday afternoon?', ['On the third floor', 'On the first floor', 'On the second floor', 'At home'], 2],
    ['Who should you contact for an urgent document?', ['The IT team', 'The manager', 'The cleaner', 'The bank'], 0]] },

{ id: 'r3', title: 'Hotel Booking Confirmation', th: 'ยืนยันการจองโรงแรม', grp: 'travel',
  text: `Thank you for booking with Sunrise Hotel. Your reservation: two nights, from June 5 to June 7, in a double room with a sea view. Check-in time is 2 p.m. and check-out time is 11 a.m. Breakfast is included and is served from 6:30 to 10 a.m. Free Wi-Fi is available in all rooms. Cancellation is free until June 3. After that, you will be charged for the first night.`,
  qs: [
    ['How many nights will the guest stay?', ['One', 'Two', 'Three', 'Five'], 1],
    ['What time is check-out?', ['2 p.m.', '10 a.m.', '11 a.m.', '6:30 a.m.'], 2],
    ['What happens if you cancel on June 4?', ['It is free', 'You pay for the first night', 'You pay for two nights', 'You cannot cancel'], 1]] },

{ id: 'r4', title: 'At the Airport', th: 'ที่สนามบิน', grp: 'travel',
  text: `Tom arrives at the airport two hours before his flight. First, he goes to the check-in counter and shows his passport. He has one suitcase, and it is a little overweight, so he pays an extra fee. Then he goes through security. His flight is at 3:20 p.m. from Gate 14. While he waits, he buys a coffee and reads a book. The announcement says the flight is delayed by thirty minutes, so Tom calls his friend to say he will arrive later.`,
  qs: [
    ['Why does Tom pay an extra fee?', ['He lost his passport', 'His suitcase is overweight', 'He is late', 'He changed his seat'], 1],
    ['What gate does his flight leave from?', ['Gate 4', 'Gate 20', 'Gate 14', 'Gate 3'], 2],
    ['What does Tom do after the delay announcement?', ['He goes home', 'He calls his friend', 'He buys a new ticket', 'He sleeps'], 1]] },

{ id: 'r5', title: 'Medicine Label', th: 'ฉลากยา', grp: 'health',
  text: `Amoxicillin 500 mg capsules. Take ONE capsule three times a day after meals for seven days. Finish all the capsules, even if you feel better. Do not take this medicine if you are allergic to penicillin. Side effects may include nausea, diarrhea, or a skin rash. Stop taking the medicine and see a doctor immediately if you have difficulty breathing or swelling of the face. Keep out of reach of children. Store below 30 °C.`,
  qs: [
    ['How often should you take the capsule?', ['Once a day', 'Twice a day', 'Three times a day', 'Every hour'], 2],
    ['When should you take it?', ['Before meals', 'After meals', 'Only at night', 'When you have pain'], 1],
    ['What should you do if your face swells?', ['Take two capsules', 'Wait one week', 'Stop and see a doctor immediately', 'Drink more water only'], 2],
    ['Who should NOT take this medicine?', ['People allergic to penicillin', 'Adults', 'People who eat breakfast', 'Nobody'], 0]] },

{ id: 'r6', title: 'Preparing for a Blood Test', th: 'การเตรียมตัวตรวจเลือด', grp: 'health',
  text: `You have an appointment for a fasting blood test tomorrow at 8 a.m. Please do not eat or drink anything except plain water for eight to ten hours before the test. Take your regular medicine unless your doctor tells you otherwise. Bring your ID card and appointment slip. The blood draw takes only a few minutes. Afterward, press on the cotton for five minutes and avoid lifting heavy objects with that arm. You may eat normally after the test. Results will be ready in two days.`,
  qs: [
    ['What can you drink before the test?', ['Coffee', 'Juice', 'Plain water', 'Milk'], 2],
    ['What should you do after the blood draw?', ['Run immediately', 'Press on the cotton for five minutes', 'Skip breakfast', 'Take a hot bath'], 1],
    ['When will the results be ready?', ['In two days', 'Tomorrow', 'In one hour', 'In a month'], 0]] },

{ id: 'r7', title: 'Clinic Opening Hours', th: 'เวลาทำการของคลินิก', grp: 'health',
  text: `Green Health Clinic is open Monday to Friday from 8 a.m. to 8 p.m., and on Saturday from 9 a.m. to 4 p.m. We are closed on Sundays and public holidays. Walk-in patients are welcome, but an appointment is recommended to avoid long waiting times. Foreign patients may ask for an English-speaking staff member or an interpreter. For emergencies, please call 1669 or go to the nearest hospital. We accept cash, credit cards, and most international insurance plans.`,
  qs: [
    ['When is the clinic closed?', ['Saturday', 'Friday evening', 'Sundays and public holidays', 'Monday'], 2],
    ['Why is an appointment recommended?', ['It is cheaper', 'To avoid long waiting times', 'It is required by law', 'To get free medicine'], 1],
    ['What should you do in an emergency?', ['Visit the clinic on Sunday', 'Send an email', 'Call 1669', 'Wait until Monday'], 2]] },

{ id: 'r8', title: 'A Healthy Routine', th: 'กิจวัตรเพื่อสุขภาพ', grp: 'health',
  text: `Staying healthy does not have to be difficult. Doctors say adults should sleep seven to eight hours every night and exercise for at least thirty minutes a day. It is also important to eat plenty of vegetables and fruit, and to drink enough water. Try to avoid too much sugar, salt, and fried food. Regular check-ups help find problems early. If you feel stressed, talk to a friend or take a short walk. Small changes can make a big difference over time.`,
  qs: [
    ['How much exercise do doctors recommend?', ['Ten minutes a day', 'At least thirty minutes a day', 'Four hours a day', 'Only on weekends'], 1],
    ['What should you eat more of?', ['Fried food', 'Sugar', 'Vegetables and fruit', 'Salt'], 2],
    ['Why are regular check-ups important?', ['They are free', 'They help find problems early', 'They replace exercise', 'They reduce sleep'], 1]] },

{ id: 'r9', title: 'Weather Warning', th: 'ประกาศเตือนสภาพอากาศ', grp: 'daily',
  text: `The weather department has issued a heat warning for the next three days. Temperatures will reach 40 degrees Celsius in many areas, and the humidity will be high. People are advised to stay indoors between 11 a.m. and 3 p.m., drink plenty of water, and wear light clothing. Children, elderly people, and outdoor workers should take extra care. If you feel dizzy or very tired, rest in a cool place and seek medical help if you do not feel better.`,
  qs: [
    ['How long will the warning last?', ['One day', 'Three days', 'One week', 'One month'], 1],
    ['When should people stay indoors?', ['6–8 a.m.', '11 a.m.–3 p.m.', '8–10 p.m.', 'All night'], 1],
    ['Who should take extra care?', ['Only teachers', 'Children, elderly people, and outdoor workers', 'Nobody', 'Only tourists'], 1]] },

{ id: 'r10', title: 'Renting an Apartment', th: 'การเช่าอพาร์ตเมนต์', grp: 'home',
  text: `Anna is looking for a new apartment near her office. She finds a one-bedroom apartment for 12,000 baht a month. It has air conditioning, a small kitchen, and a balcony. The building has a swimming pool and a gym. The owner asks for a two-month deposit and a one-year contract. Water and electricity are not included, so Anna must pay them separately. She likes the apartment, but she wants to ask if pets are allowed because she has a cat.`,
  qs: [
    ['How much is the monthly rent?', ['10,000 baht', '12,000 baht', '24,000 baht', '2,000 baht'], 1],
    ['What does Anna need to pay separately?', ['The deposit', 'The contract', 'Water and electricity', 'The gym'], 2],
    ['Why does Anna want to ask about pets?', ['She has a cat', 'She has a dog', 'She is allergic', 'She works at a pet shop'], 0]] },

{ id: 'r11', title: 'A Text Message', th: 'ข้อความจากเพื่อน', grp: 'daily',
  text: `Hi Ben! Sorry, I can't make it to dinner tonight. My car broke down on the way home, and I'm waiting for the mechanic. Can we meet tomorrow at the same restaurant instead? I'll book a table for seven o'clock. I'm really sorry about the change of plan. Please say hi to Lisa for me. Talk soon! — Jim`,
  qs: [
    ['Why can Jim not come to dinner?', ['He is sick', 'His car broke down', 'He is at work', 'He forgot'], 1],
    ['What does Jim suggest?', ['Meeting tomorrow at seven', 'Cancelling dinner forever', 'Meeting at his house tonight', 'Calling the mechanic'], 0],
    ['Who does Jim say hi to?', ['Ben', 'The mechanic', 'Lisa', 'The waiter'], 2]] },

{ id: 'r12', title: 'Hospital Visiting Rules', th: 'กฎการเยี่ยมผู้ป่วย', grp: 'health',
  text: `Visiting hours are from 4 p.m. to 8 p.m. every day. Only two visitors are allowed in a patient's room at one time. Visitors must wear a mask and use the hand sanitizer before entering. Children under twelve may not visit the intensive care unit. Please keep your voice low and switch your phone to silent mode. Do not bring flowers or outside food without permission from the nurse. If you have a fever, a cough, or a cold, please do not visit until you recover.`,
  qs: [
    ['How many visitors can be in the room at one time?', ['One', 'Two', 'Four', 'Ten'], 1],
    ['What must visitors do before entering?', ['Pay a fee', 'Wear a mask and use hand sanitizer', 'Bring flowers', 'Sign a contract'], 1],
    ['Who may not visit the ICU?', ['Adults', 'Children under twelve', 'Nurses', 'Family members'], 1],
    ['What should visitors with a cough do?', ['Visit anyway', 'Wait until they recover', 'Bring food', 'Visit at night'], 1]] },

{ id: 'r13', title: 'Discharge Instructions', th: 'คำแนะนำก่อนกลับบ้าน', grp: 'health',
  text: `Mr. Carter had an operation on his knee. He can go home tomorrow. The nurse explains the instructions: keep the wound clean and dry, and change the dressing every day. Take the painkillers only when you need them, up to three times a day. Use crutches for two weeks and do not put too much weight on the leg. Come back for a follow-up on Friday, and call the clinic immediately if there is a fever, heavy bleeding, or yellow fluid from the wound.`,
  qs: [
    ['What operation did Mr. Carter have?', ['On his heart', 'On his knee', 'On his eye', 'On his teeth'], 1],
    ['How often should the dressing be changed?', ['Every day', 'Every month', 'Never', 'Once a year'], 0],
    ['When should he call the clinic immediately?', ['If he is hungry', 'If there is fever or heavy bleeding', 'If he sleeps late', 'If it rains'], 1]] },

{ id: 'r14', title: 'Job Advertisement', th: 'ประกาศรับสมัครงาน', grp: 'work',
  text: `We are looking for a full-time customer service officer. Requirements: a bachelor's degree, good English communication skills, and at least one year of experience. Responsibilities include answering customer calls and emails, solving problems, and recording customer feedback. We offer a monthly salary of 22,000 to 28,000 baht, health insurance, and annual leave. To apply, please send your résumé and a cover letter to hr@example.com before the end of this month.`,
  qs: [
    ['What job is advertised?', ['Chef', 'Customer service officer', 'Driver', 'Teacher'], 1],
    ['What benefit is offered?', ['A free car', 'Health insurance', 'A house', 'Free meals only'], 1],
    ['How can you apply?', ['By phone only', 'By sending a résumé and cover letter by email', 'By visiting on Sunday', 'You cannot apply'], 1]] }
];

/* ไวยากรณ์/เติมคำ  รูปแบบ: ประโยค(มี ___ ) | คำตอบ | ตัวเลือกหลอก(คั่น ,) | คำอธิบายไทย */
window.EG_GRAMMAR = `
She ___ to work by train every day.|goes|go,going,gone|ประธานเอกพจน์บุรุษที่ 3 ใช้ verb เติม -es
They ___ watching TV right now.|are|is,am,be|ปัจจุบันกำลังทำ ใช้ are กับ they
I ___ to the doctor yesterday.|went|go,goes,going|กาลอดีตของ go คือ went
We have lived here ___ 2020.|since|for,from,at|since ใช้กับจุดเวลาในอดีต
He has worked here ___ five years.|for|since,from,during|for ใช้กับช่วงเวลา
There ___ a lot of people in the waiting room.|are|is,be,was|people เป็นพหูพจน์
Could you ___ me the way to the station?|show|shows,showing,showed|หลัง could ใช้ V1
I'm allergic ___ penicillin.|to|of,with,for|allergic to
She is good ___ speaking English.|at|in,on,for|good at
He is afraid ___ needles.|of|from,to,at|afraid of
I'm interested ___ learning Japanese.|in|on,at,for|interested in
We arrived ___ the airport at six.|at|in,on,to|arrive at + สถานที่เฉพาะ/จุด
The meeting is ___ Monday morning.|on|in,at,by|on + วัน
I get up ___ 6 a.m. every day.|at|in,on,by|at + เวลา
My birthday is ___ July.|in|on,at,by|in + เดือน
How ___ does it cost to send this parcel?|much|many,long,often|much ใช้กับนามนับไม่ได้/ราคา
How ___ people work in your department?|many|much,long,far|many ใช้กับนามนับได้
You ___ smoke in the hospital.|mustn't|don't have to,needn't,aren't|mustn't = ห้ามทำ
You ___ wear a suit; casual clothes are fine.|don't have to|mustn't,can't,shouldn't|don't have to = ไม่จำเป็นต้อง
You ___ see a doctor if the pain continues.|should|are,does,will be|should = ควร
If it rains, we ___ stay at home.|will|would,did,are|ประโยคเงื่อนไขแบบที่ 1
If I ___ you, I would take a rest.|were|am,was being,be|ประโยคเงื่อนไขแบบที่ 2 ใช้ were
She ___ in this company since 2018.|has worked|works,worked,is working|present perfect + since
I ___ dinner when the phone rang.|was having|had,have,am having|past continuous
The report ___ by the manager yesterday.|was written|wrote,is written,writes|passive voice อดีต
The patient ___ to the ward at noon.|was admitted|admitted,admits,is admitting|ผู้ป่วยถูกรับเข้า = passive
Please ___ your hands before eating.|wash|washes,washed,washing|Imperative ใช้ V1
He asked me ___ I had any allergies.|if|that,what,where|if = หรือไม่ (ประโยคคำถามอ้อม)
I have ___ headache.|a|an,the,some|headache เป็นนามนับได้ ใช้ a
She is ___ honest nurse.|an|a,the,some|honest ออกเสียงนำด้วยสระ ใช้ an
Can I have ___ water, please?|some|a,an,many|some ใช้กับนามนับไม่ได้ในประโยคขอ
There isn't ___ milk in the fridge.|any|some,a,many|any ใช้ในประโยคปฏิเสธ
This medicine is ___ than that one.|stronger|strong,strongest,more strong|เปรียบเทียบขั้นกว่า
It was the ___ day of my life.|best|good,better,most good|ขั้นสูงสุดของ good = best
Mary speaks English ___ than Tom.|more fluently|fluent,most fluently,fluently|adverb ขั้นกว่า
He drives very ___.|carefully|careful,care,carefulness|ขยายคำกริยาต้องใช้ adverb
My sister ___ in Chiang Mai.|lives|live,living,lived|บุรุษที่ 3 เอกพจน์
Do you mind ___ the window?|closing|close,to close,closed|mind + V-ing
I'd like ___ an appointment.|to make|make,making,made|would like + to V1
She enjoys ___ novels.|reading|read,to read,reads|enjoy + V-ing
We decided ___ the meeting.|to cancel|cancel,canceling,cancelled|decide + to V1
The nurse is ___ the patient's temperature.|taking|take,takes,took|take someone's temperature
Please ___ me know if you feel dizzy.|let|make,have,tell|let me know = บอกให้ฉันทราบ
He ___ smoking last year.|gave up|gave in,gave out,gave on|give up = เลิก
I need to ___ my appointment to Friday.|reschedule|resign,reserve,remove|reschedule = เลื่อนนัด
She ___ the wrong number.|dialed|dial,dials,dialing|อดีต (dialed)
Would you like ___ tea or coffee?|either|neither,both,all|either...or
Neither of them ___ English.|speaks|speak,speaking,are speaking|neither + เอกพจน์
The doctor told me ___ more water.|to drink|drink,drinking,drank|tell + object + to V1
I'll call you as soon as the results ___.|arrive|will arrive,arrived,arriving|หลัง as soon as ใช้ present
Take this medicine ___ meals.|after|between,during,under|after meals = หลังอาหาร
The pharmacy is ___ the bank and the post office.|between|among,behind,above|between สองสิ่ง
He is ___ the phone with a client.|on|in,at,by|on the phone
We ran out ___ paper.|of|from,off,with|run out of
I look forward ___ hearing from you.|to|for,at,in|look forward to + V-ing
The room was too noisy, ___ I changed it.|so|because,but,although|so = ดังนั้น
I stayed home ___ I was sick.|because|so,but,although|because = เพราะ
___ it was raining, we went out.|Although|Because,So,Since|although = แม้ว่า
`;
