/* สถานการณ์ทั่วไป: ph = ประโยคที่ใช้บ่อย (en|th)  dl = บทสนทนา (o=อีกฝ่าย, y=คุณ) */
window.EG_SITS = window.EG_SITS || [];
window.EG_SITS.push(
{ id: 'greet', name: 'ทักทายและแนะนำตัว', en: 'Greetings & introductions', icon: '👋', grp: 'daily',
ph: `Nice to meet you.|ยินดีที่ได้รู้จัก
How are you doing?|สบายดีไหม
I'm fine, thank you. And you?|สบายดี ขอบคุณ แล้วคุณล่ะ
Where are you from?|คุณมาจากที่ไหน
I'm from Thailand.|ฉันมาจากประเทศไทย
What do you do for a living?|คุณทำงานอะไร
Long time no see!|ไม่เจอกันนานเลย
See you later.|แล้วเจอกันนะ
Please call me Ben.|เรียกผมว่าเบนก็ได้`,
dl: [{ t: 'Meeting someone new', th: 'พบคนใหม่', role: 'คุณคือ: สมชาย', l: `
o|Hi! I don't think we've met. I'm Anna.|สวัสดี เรายังไม่เคยเจอกันใช่ไหม ฉันชื่อแอนนา
y|Nice to meet you, Anna. I'm Somchai.|ยินดีที่ได้รู้จัก แอนนา ผมชื่อสมชาย
o|Nice to meet you too. Where are you from?|ยินดีเช่นกัน คุณมาจากที่ไหนคะ
y|I'm from Bangkok. How about you?|ผมมาจากกรุงเทพฯ แล้วคุณล่ะ
o|I'm from Canada. I work in marketing.|ฉันมาจากแคนาดา ทำงานด้านการตลาด
y|That sounds interesting. Let's keep in touch.|ฟังดูน่าสนใจ ติดต่อกันนะ` }] },

{ id: 'home', name: 'ที่บ้านกับครอบครัว', en: 'At home with family', icon: '🏡', grp: 'home',
ph: `Dinner is ready.|อาหารเย็นพร้อมแล้ว
Could you turn off the light?|ช่วยปิดไฟหน่อยได้ไหม
I'll do the dishes.|ฉันจะล้างจานเอง
Did you lock the door?|ล็อกประตูแล้วหรือยัง
The TV is too loud.|ทีวีเสียงดังเกินไป
Please take out the trash.|ช่วยเอาขยะไปทิ้งหน่อย
What's for dinner tonight?|คืนนี้กินอะไรกัน
I'm going to bed now.|ฉันไปนอนแล้วนะ`,
dl: [{ t: 'Evening at home', th: 'ช่วงเย็นที่บ้าน', role: 'คุณคือ: คนที่เพิ่งกลับถึงบ้าน', l: `
y|I'm home! What's for dinner?|ฉันกลับมาแล้ว! เย็นนี้กินอะไร
o|Welcome back. I made fried rice and soup.|ยินดีต้อนรับกลับ ฉันทำข้าวผัดกับซุป
y|Sounds great. Do you need any help?|ฟังดูดีมาก ให้ช่วยอะไรไหม
o|Yes, could you set the table?|ได้ ช่วยจัดโต๊ะหน่อยได้ไหม
y|Sure. I'll do the dishes afterwards.|ได้เลย เดี๋ยวฉันล้างจานให้ทีหลัง
o|Thanks, that would be a big help.|ขอบคุณ ช่วยได้เยอะเลย` }] },

{ id: 'phone', name: 'โทรศัพท์', en: 'Phone calls', icon: '📞', grp: 'daily',
ph: `Hello, this is Mali speaking.|สวัสดี มะลิพูดอยู่ค่ะ
May I speak to Mr. Lee?|ขอสายคุณลีได้ไหมคะ
Hold on, please.|กรุณารอสักครู่
I'm afraid he's not available.|เกรงว่าเขาไม่ว่างค่ะ
Can I take a message?|ให้ฝากข้อความไว้ไหมคะ
Could you speak more slowly?|ช่วยพูดช้าลงหน่อยได้ไหม
I'll call you back.|เดี๋ยวฉันโทรกลับ
Sorry, I think you have the wrong number.|ขอโทษค่ะ คุณน่าจะโทรผิดเบอร์`,
dl: [{ t: 'Calling an office', th: 'โทรหาที่ทำงาน', role: 'คุณคือ: ผู้โทร', l: `
o|Good morning, ABC Company. How can I help you?|สวัสดีตอนเช้า บริษัท เอบีซี มีอะไรให้ช่วยคะ
y|Good morning. May I speak to Ms. Green, please?|สวัสดีครับ ขอสายคุณกรีนได้ไหมครับ
o|I'm sorry, she's in a meeting. Can I take a message?|ขออภัยค่ะ เธอติดประชุม ให้ฝากข้อความไหมคะ
y|Yes, please ask her to call me back.|ครับ ช่วยบอกให้เธอโทรกลับหาผมด้วย
o|Could I have your name and number?|ขอชื่อและเบอร์โทรด้วยค่ะ
y|It's Somchai, 081-234-5678. Thank you.|สมชาย 081-234-5678 ขอบคุณครับ` }] },

{ id: 'office', name: 'ทำงานในออฟฟิศ', en: 'At the office', icon: '🏢', grp: 'work',
ph: `Good morning, everyone.|อรุณสวัสดิ์ทุกคน
Could you send me the file?|ช่วยส่งไฟล์ให้ฉันหน่อยได้ไหม
I'll get back to you this afternoon.|ฉันจะตอบกลับบ่ายนี้
The deadline is Friday.|กำหนดส่งคือวันศุกร์
Do you have a minute?|คุณว่างสักครู่ไหม
I'm on leave tomorrow.|พรุ่งนี้ฉันลา
Can you cover for me?|ช่วยทำงานแทนฉันได้ไหม
The printer is out of paper.|เครื่องพิมพ์กระดาษหมด`,
dl: [{ t: 'Asking a colleague for help', th: 'ขอความช่วยเหลือจากเพื่อนร่วมงาน', role: 'คุณคือ: พนักงานใหม่', l: `
y|Excuse me, do you have a minute?|ขอโทษครับ ว่างสักครู่ไหมครับ
o|Sure. What do you need?|ได้สิ คุณต้องการอะไร
y|I can't find the sales report. Do you know where it is?|ผมหารายงานการขายไม่เจอ คุณรู้ไหมว่าอยู่ที่ไหน
o|It's in the shared folder. I'll send you the link.|อยู่ในโฟลเดอร์กลาง เดี๋ยวฉันส่งลิงก์ให้
y|Thank you so much. When is it due?|ขอบคุณมากครับ ต้องส่งเมื่อไหร่
o|By Friday afternoon.|ภายในบ่ายวันศุกร์` }] },

{ id: 'meeting', name: 'ประชุม', en: 'Meetings', icon: '🗣️', grp: 'work',
ph: `Let's get started.|เริ่มกันเลยนะ
Could you share your screen?|ช่วยแชร์หน้าจอหน่อยได้ไหม
I'd like to add something.|ผมขอเสริมหน่อย
Let's move on to the next item.|ไปหัวข้อถัดไปกันเถอะ
What's your opinion on this?|คุณคิดเห็นอย่างไรเรื่องนี้
I see your point, but I disagree.|ผมเข้าใจประเด็นของคุณ แต่ผมไม่เห็นด้วย
Let's schedule a follow-up meeting.|นัดประชุมติดตามผลกันเถอะ
Thank you all for coming.|ขอบคุณทุกคนที่มาประชุม`,
dl: [{ t: 'Team meeting', th: 'ประชุมทีม', role: 'คุณคือ: สมาชิกทีม', l: `
o|Let's get started. First item: the new project timeline.|เริ่มกันเลย หัวข้อแรกคือตารางเวลาโครงการใหม่
y|I have a concern. The deadline seems too tight.|ผมกังวลนิดหน่อย กำหนดส่งดูจะกระชั้นเกินไป
o|What do you suggest?|คุณเสนอว่าอย่างไร
y|I suggest we extend it by two weeks.|ผมเสนอให้ขยายออกไปอีกสองสัปดาห์
o|That sounds reasonable. Does everyone agree?|ฟังดูสมเหตุสมผล ทุกคนเห็นด้วยไหม
y|I agree. I'll update the schedule today.|ผมเห็นด้วย ผมจะปรับตารางวันนี้เลย` }] },

{ id: 'interview', name: 'สัมภาษณ์งาน', en: 'Job interview', icon: '🤝', grp: 'work',
ph: `Tell me about yourself.|ช่วยเล่าเกี่ยวกับตัวคุณหน่อย
What are your strengths?|จุดแข็งของคุณคืออะไร
Why do you want this job?|ทำไมคุณถึงอยากได้งานนี้
I have five years of experience in sales.|ผมมีประสบการณ์ด้านการขายห้าปี
I'm a quick learner.|ผมเรียนรู้ได้เร็ว
When can you start?|คุณเริ่มงานได้เมื่อไหร่
Do you have any questions for us?|คุณมีคำถามอะไรถามเราไหม
Thank you for your time.|ขอบคุณที่สละเวลาให้`,
dl: [{ t: 'A job interview', th: 'สัมภาษณ์งาน', role: 'คุณคือ: ผู้สมัครงาน', l: `
o|Thank you for coming. Please tell me about yourself.|ขอบคุณที่มานะคะ ช่วยเล่าเกี่ยวกับตัวคุณหน่อย
y|I'm a graduate in business with three years of experience.|ผมจบด้านธุรกิจและมีประสบการณ์สามปี
o|Why do you want to work here?|ทำไมคุณถึงอยากทำงานที่นี่
y|I admire your company, and I'd like to grow with your team.|ผมชื่นชมบริษัทของคุณ และอยากเติบโตไปกับทีม
o|When would you be able to start?|คุณจะเริ่มงานได้เมื่อไหร่
y|I can start next month. Thank you for your time.|ผมเริ่มได้เดือนหน้า ขอบคุณที่สละเวลาครับ` }] },

{ id: 'email', name: 'เขียนอีเมลและขอความช่วยเหลือ', en: 'Writing emails', icon: '📧', grp: 'work',
ph: `Dear Mr. Smith,|เรียนคุณสมิธ
I am writing to inquire about the price.|ผมเขียนมาเพื่อสอบถามเรื่องราคา
Please find the attached file.|โปรดดูไฟล์ที่แนบมา
Thank you for your prompt reply.|ขอบคุณสำหรับการตอบกลับอย่างรวดเร็ว
I look forward to hearing from you.|ผมหวังว่าจะได้รับการตอบกลับจากคุณ
Could you please confirm the date?|ช่วยยืนยันวันที่ด้วยได้ไหมครับ
Apologies for the delay.|ขออภัยในความล่าช้า
Best regards,|ด้วยความนับถือ`,
dl: [{ t: 'Reviewing an email together', th: 'ขอให้ช่วยตรวจอีเมล', role: 'คุณคือ: ผู้เขียนอีเมล', l: `
y|Could you check my email before I send it?|ช่วยตรวจอีเมลของฉันก่อนส่งได้ไหม
o|Of course. Who is it for?|ได้สิ ส่งถึงใครเหรอ
y|It's for a new client. I want to sound polite.|ถึงลูกค้าใหม่ ฉันอยากให้ฟังดูสุภาพ
o|Start with "Dear Mr. Brown," and end with "Best regards."|เริ่มด้วย Dear Mr. Brown และลงท้ายด้วย Best regards
y|Should I mention the attached quotation?|ควรพูดถึงใบเสนอราคาที่แนบไหม
o|Yes, say "Please find the attached file."|ควร เขียนว่า Please find the attached file` }] },

{ id: 'smalltalk', name: 'คุยเล่นและมื้อกลางวัน', en: 'Small talk & lunch', icon: '☕', grp: 'work',
ph: `What did you do over the weekend?|สุดสัปดาห์ที่ผ่านมาทำอะไรบ้าง
Have you eaten yet?|กินข้าวหรือยัง
Let's split the bill.|หารบิลกันเถอะ
It's my treat.|ฉันเลี้ยงเอง
The weather is nice today, isn't it?|วันนี้อากาศดีนะ ใช่ไหม
Any plans for the holiday?|มีแผนอะไรสำหรับวันหยุดไหม
That sounds fun!|ฟังดูสนุกจัง
I'm on a diet.|ฉันกำลังลดน้ำหนักอยู่`,
dl: [{ t: 'Lunch with a coworker', th: 'กินข้าวเที่ยงกับเพื่อนร่วมงาน', role: 'คุณคือ: เพื่อนร่วมงาน', l: `
o|It's almost noon. Have you eaten yet?|เกือบเที่ยงแล้ว กินข้าวหรือยัง
y|Not yet. Do you want to grab lunch?|ยังเลย ไปกินข้าวกันไหม
o|Sure. How about the Thai restaurant downstairs?|ได้เลย ร้านอาหารไทยข้างล่างดีไหม
y|Good idea. What did you do over the weekend?|ความคิดดี สุดสัปดาห์ที่ผ่านมาทำอะไรบ้าง
o|I went to the beach with my family.|ไปทะเลกับครอบครัว
y|That sounds fun! Let's go.|ฟังดูสนุกจัง ไปกันเถอะ` }] },

{ id: 'restaurant', name: 'ที่ร้านอาหาร', en: 'At a restaurant', icon: '🍽️', grp: 'travel',
ph: `A table for two, please.|ขอโต๊ะสำหรับสองคนครับ
Could we see the menu?|ขอดูเมนูหน่อยได้ไหมครับ
I'd like the fried rice, please.|ขอข้าวผัดครับ
Is this dish spicy?|จานนี้เผ็ดไหมครับ
I'm allergic to peanuts.|ผมแพ้ถั่วลิสง
Not too spicy, please.|ไม่เผ็ดมากนะครับ
Could we have the bill, please?|ขอเช็คบิลด้วยครับ
Can I get this to go?|ขอห่อกลับบ้านได้ไหม`,
dl: [{ t: 'Ordering a meal', th: 'สั่งอาหาร', role: 'คุณคือ: ลูกค้า', l: `
o|Good evening. Are you ready to order?|สวัสดีตอนเย็นครับ พร้อมสั่งอาหารหรือยังครับ
y|Yes. I'd like the grilled chicken, please.|พร้อมแล้ว ขอไก่ย่างหนึ่งที่ครับ
o|Would you like anything to drink?|รับเครื่องดื่มอะไรไหมครับ
y|A glass of water, please. And I'm allergic to peanuts.|ขอน้ำเปล่าหนึ่งแก้ว และผมแพ้ถั่วลิสงนะครับ
o|No problem. I'll let the chef know.|ไม่มีปัญหาครับ ผมจะแจ้งเชฟ
y|Thank you. Could we have the bill later?|ขอบคุณครับ เดี๋ยวขอเช็คบิลทีหลังได้ไหมครับ` }] },

{ id: 'cafe', name: 'ร้านกาแฟ', en: 'At a café', icon: '☕', grp: 'daily',
ph: `What can I get for you?|รับอะไรดีคะ
A medium iced latte, please.|ขอลาเต้เย็นแก้วกลางค่ะ
Hot or iced?|ร้อนหรือเย็นคะ
For here or to go?|ทานที่นี่หรือกลับบ้านคะ
How sweet would you like it?|ต้องการหวานระดับไหนคะ
No sugar, please.|ไม่ใส่น้ำตาลค่ะ
Do you have Wi-Fi?|ที่นี่มีไวไฟไหมคะ
Can I pay by card?|จ่ายด้วยบัตรได้ไหมคะ`,
dl: [{ t: 'Buying a coffee', th: 'ซื้อกาแฟ', role: 'คุณคือ: ลูกค้า', l: `
o|Hi! What can I get for you?|สวัสดีค่ะ รับอะไรดีคะ
y|A medium iced latte, please.|ขอลาเต้เย็นแก้วกลางครับ
o|Would you like it sweet?|ต้องการหวานไหมคะ
y|Just a little sugar, please.|ใส่น้ำตาลนิดเดียวครับ
o|For here or to go?|ทานที่นี่หรือกลับคะ
y|To go. Can I pay by card?|กลับครับ จ่ายด้วยบัตรได้ไหมครับ` }] },

{ id: 'shopping', name: 'ซื้อของและต่อราคา', en: 'Shopping', icon: '🛍️', grp: 'daily',
ph: `How much is this?|อันนี้ราคาเท่าไหร่
Do you have this in a larger size?|มีไซส์ใหญ่กว่านี้ไหม
Can I try it on?|ขอลองได้ไหม
Where is the fitting room?|ห้องลองเสื้ออยู่ที่ไหน
It's too expensive.|แพงเกินไป
Can you give me a discount?|ลดราคาให้ได้ไหม
I'll take it.|ฉันเอาอันนี้
Can I get a refund?|ขอคืนเงินได้ไหม`,
dl: [{ t: 'Buying clothes', th: 'ซื้อเสื้อผ้า', role: 'คุณคือ: ลูกค้า', l: `
o|Hello. Are you looking for something special?|สวัสดีค่ะ มองหาอะไรเป็นพิเศษไหมคะ
y|Yes, I'm looking for a blue shirt.|ครับ ผมกำลังหาเสื้อเชิ้ตสีฟ้า
o|This one is new. What size do you wear?|ตัวนี้ใหม่ค่ะ ใส่ไซส์อะไรคะ
y|Medium. Can I try it on?|ไซส์ M ครับ ขอลองได้ไหม
o|Of course. The fitting room is over there.|ได้ค่ะ ห้องลองอยู่ตรงนั้น
y|It fits well. How much is it?|พอดีเลย ราคาเท่าไหร่ครับ` }] },

{ id: 'supermarket', name: 'ซูเปอร์มาร์เก็ตและร้านสะดวกซื้อ', en: 'Supermarket & convenience store', icon: '🛒', grp: 'daily',
ph: `Where can I find rice?|ข้าวสารอยู่ตรงไหน
Do you need a bag?|ต้องการถุงไหมคะ
Do you have a member card?|มีบัตรสมาชิกไหมคะ
Could you heat this up for me?|ช่วยอุ่นอันนี้ให้หน่อยได้ไหม
Cash or card?|เงินสดหรือบัตรคะ
Please keep the receipt.|กรุณาเก็บใบเสร็จไว้
This item is out of stock.|สินค้านี้หมดค่ะ
Is there a promotion?|มีโปรโมชันไหม`,
dl: [{ t: 'At the checkout', th: 'ที่แคชเชียร์', role: 'คุณคือ: ลูกค้า', l: `
o|Hello. Do you have a member card?|สวัสดีค่ะ มีบัตรสมาชิกไหมคะ
y|No, I don't. Is there a promotion today?|ไม่มีครับ วันนี้มีโปรโมชันไหมครับ
o|Yes, buy two get one free on milk.|มีค่ะ ซื้อนมสองแถมหนึ่ง
y|Great. Could you heat up this sandwich?|ดีเลย ช่วยอุ่นแซนด์วิชนี้ให้หน่อยได้ไหมครับ
o|Sure. Would you like a bag?|ได้ค่ะ ต้องการถุงไหมคะ
y|No, thanks. I'll pay by card.|ไม่ครับ ขอบคุณ จ่ายด้วยบัตรครับ` }] },

{ id: 'bank', name: 'ที่ธนาคาร', en: 'At the bank', icon: '🏦', grp: 'daily',
ph: `I'd like to open an account.|ฉันต้องการเปิดบัญชี
I want to withdraw 5,000 baht.|ฉันต้องการถอนเงิน 5,000 บาท
How can I transfer money abroad?|โอนเงินไปต่างประเทศได้อย่างไร
What is the exchange rate today?|วันนี้อัตราแลกเปลี่ยนเท่าไหร่
My card was blocked.|บัตรของฉันถูกระงับ
Could you check my balance?|ช่วยเช็กยอดคงเหลือให้หน่อยได้ไหม
Please fill out this form.|กรุณากรอกแบบฟอร์มนี้
Sign here, please.|กรุณาเซ็นตรงนี้`,
dl: [{ t: 'Opening an account', th: 'เปิดบัญชี', role: 'คุณคือ: ลูกค้า', l: `
o|Good morning. How can I help you?|สวัสดีตอนเช้าค่ะ มีอะไรให้ช่วยคะ
y|I'd like to open a savings account.|ผมต้องการเปิดบัญชีออมทรัพย์ครับ
o|Certainly. May I see your ID card, please?|ได้ค่ะ ขอดูบัตรประชาชนด้วยค่ะ
y|Here you are. Is there a minimum deposit?|นี่ครับ มีเงินฝากขั้นต่ำไหมครับ
o|Yes, 500 baht. Please fill out this form.|มีค่ะ 500 บาท กรุณากรอกแบบฟอร์มนี้
y|Okay. Where should I sign?|ได้ครับ ให้เซ็นตรงไหนครับ` }] },

{ id: 'post', name: 'ไปรษณีย์และพัสดุ', en: 'Post office & parcels', icon: '📦', grp: 'daily',
ph: `I'd like to send this parcel.|ฉันต้องการส่งพัสดุชิ้นนี้
How much does it cost to send it to Japan?|ส่งไปญี่ปุ่นราคาเท่าไหร่
How long will it take?|ใช้เวลานานแค่ไหน
Is there a tracking number?|มีเลขติดตามพัสดุไหม
Please handle with care.|กรุณาระมัดระวังเป็นพิเศษ
I'd like to send it by express.|ฉันต้องการส่งแบบด่วน
Please sign for the package.|กรุณาเซ็นรับพัสดุ
Where is the nearest post office?|ที่ทำการไปรษณีย์ใกล้สุดอยู่ที่ไหน`,
dl: [{ t: 'Sending a parcel', th: 'ส่งพัสดุ', role: 'คุณคือ: ลูกค้า', l: `
y|Hello. I'd like to send this parcel to Japan.|สวัสดีครับ ผมต้องการส่งพัสดุนี้ไปญี่ปุ่น
o|Let me weigh it. It's two kilograms.|ขอชั่งน้ำหนักก่อนนะคะ สองกิโลกรัมค่ะ
y|How much is it by express?|ส่งแบบด่วนราคาเท่าไหร่ครับ
o|It's 1,200 baht and takes about five days.|1,200 บาท ใช้เวลาประมาณห้าวันค่ะ
y|Is there a tracking number?|มีเลขติดตามพัสดุไหมครับ
o|Yes. I'll print it on your receipt.|มีค่ะ ดิฉันจะพิมพ์ไว้ในใบเสร็จ` }] },

{ id: 'taxi', name: 'แท็กซี่และแอพเรียกรถ', en: 'Taxi & ride-hailing', icon: '🚕', grp: 'travel',
ph: `Please take me to the airport.|กรุณาไปส่งที่สนามบิน
Could you turn on the meter?|ช่วยเปิดมิเตอร์ด้วยครับ
How long will it take?|ใช้เวลานานแค่ไหน
Please stop here.|กรุณาจอดตรงนี้
Keep the change.|ไม่ต้องทอน
I'm at the main gate.|ฉันอยู่ที่ประตูหลัก
Can you wait a moment?|รอสักครู่ได้ไหม
The driver is arriving.|คนขับกำลังมาถึง`,
dl: [{ t: 'In a taxi', th: 'บนแท็กซี่', role: 'คุณคือ: ผู้โดยสาร', l: `
o|Where to, sir?|ไปที่ไหนครับ
y|To the airport, please. Could you turn on the meter?|ไปสนามบินครับ ช่วยเปิดมิเตอร์ด้วยนะครับ
o|Sure. We'll take the expressway, is that OK?|ได้ครับ เราขึ้นทางด่วนนะ โอเคไหม
y|Yes. How long will it take?|ได้ครับ ใช้เวลานานแค่ไหน
o|About 40 minutes if there's no traffic.|ประมาณ 40 นาทีถ้ารถไม่ติด
y|Great. Please stop at Terminal 2.|ดีครับ กรุณาจอดที่เทอร์มินัล 2` }] },

{ id: 'transit', name: 'รถไฟฟ้า รถเมล์ รถไฟ', en: 'Public transport', icon: '🚇', grp: 'travel',
ph: `Which line goes to Siam?|สายไหนไปสยาม
Where do I transfer?|ต้องเปลี่ยนสายที่ไหน
How much is the fare?|ค่าโดยสารเท่าไหร่
Does this bus go to the airport?|รถเมล์คันนี้ไปสนามบินไหม
Which platform is it?|ชานชาลาไหน
I missed my stop.|ฉันนั่งเลยป้าย
Could you tell me when to get off?|ช่วยบอกหน่อยว่าต้องลงตอนไหน
One round-trip ticket, please.|ขอตั๋วไป-กลับหนึ่งใบ`,
dl: [{ t: 'Asking at the station', th: 'ถามที่สถานี', role: 'คุณคือ: นักท่องเที่ยว', l: `
y|Excuse me, which line goes to Siam?|ขอโทษครับ สายไหนไปสยามครับ
o|Take the green line and get off at Siam.|ขึ้นสายสีเขียวแล้วลงที่สยามค่ะ
y|How much is the fare?|ค่าโดยสารเท่าไหร่ครับ
o|It's 47 baht. You can buy a ticket at the machine.|47 บาทค่ะ ซื้อตั๋วที่ตู้ได้
y|Where do I transfer for the airport?|ถ้าจะไปสนามบินต้องเปลี่ยนสายที่ไหนครับ
o|Transfer at Phaya Thai. Follow the signs.|เปลี่ยนที่พญาไทค่ะ ตามป้ายได้เลย` }] },

{ id: 'directions', name: 'ถามทางและบอกทาง', en: 'Asking for directions', icon: '🧭', grp: 'travel',
ph: `Excuse me, how do I get to the station?|ขอโทษครับ ไปสถานีไปทางไหน
Go straight and turn left.|ตรงไปแล้วเลี้ยวซ้าย
It's on your right.|อยู่ทางขวามือของคุณ
Is it far from here?|ไกลจากที่นี่ไหม
How long does it take on foot?|เดินไปใช้เวลานานแค่ไหน
I'm lost.|ฉันหลงทาง
Can you show me on the map?|ช่วยชี้บนแผนที่ได้ไหม
It's next to the bank.|อยู่ติดกับธนาคาร`,
dl: [{ t: 'Finding the way', th: 'ถามทาง', role: 'คุณคือ: ผู้ถามทาง', l: `
y|Excuse me, how do I get to the National Museum?|ขอโทษครับ ไปพิพิธภัณฑ์แห่งชาติไปอย่างไรครับ
o|Go straight for two blocks, then turn right.|ตรงไปสองช่วงตึก แล้วเลี้ยวขวา
y|Is it far from here?|ไกลจากที่นี่ไหมครับ
o|No, it takes about ten minutes on foot.|ไม่ไกลค่ะ เดินประมาณสิบนาที
y|Is there a landmark nearby?|มีสถานที่สังเกตใกล้ ๆ ไหมครับ
o|Yes, it's next to the big white temple.|มีค่ะ อยู่ติดกับวัดสีขาวหลังใหญ่` }] },

{ id: 'carservice', name: 'ปั๊มน้ำมันและอู่ซ่อมรถ', en: 'Petrol station & car repair', icon: '⛽', grp: 'travel',
ph: `Fill it up, please.|เติมเต็มถังครับ
Could you check the tire pressure?|ช่วยเช็กลมยางหน่อยครับ
My car won't start.|รถของผมสตาร์ทไม่ติด
I have a flat tire.|ยางผมแบน
The engine is overheating.|เครื่องยนต์ร้อนจัด
How much will the repair cost?|ซ่อมราคาเท่าไหร่ครับ
When will it be ready?|เสร็จเมื่อไหร่ครับ
Could you change the oil?|ช่วยเปลี่ยนน้ำมันเครื่องหน่อยครับ`,
dl: [{ t: 'At the garage', th: 'ที่อู่ซ่อมรถ', role: 'คุณคือ: เจ้าของรถ', l: `
y|Hello. My car won't start this morning.|สวัสดีครับ เช้านี้รถผมสตาร์ทไม่ติด
o|Let me check. It might be the battery.|ขอตรวจดูก่อน อาจเป็นที่แบตเตอรี่
y|How much will the repair cost?|ซ่อมราคาเท่าไหร่ครับ
o|A new battery costs 2,500 baht.|แบตเตอรี่ลูกใหม่ 2,500 บาท
y|OK. When will it be ready?|ตกลงครับ จะเสร็จเมื่อไหร่ครับ
o|In about one hour.|ประมาณหนึ่งชั่วโมงครับ` }] },

{ id: 'traffic', name: 'บนถนนและจราจร', en: 'On the road', icon: '🚦', grp: 'travel',
ph: `Here is my driver's license.|นี่คือใบขับขี่ของผม
I didn't see the sign.|ผมไม่เห็นป้าย
How much is the fine?|ค่าปรับเท่าไหร่
There was an accident ahead.|ข้างหน้ามีอุบัติเหตุ
Please fasten your seat belt.|กรุณาคาดเข็มขัดนิรภัย
The road is blocked.|ถนนถูกปิดกั้น
I'm stuck in traffic.|ฉันติดอยู่ในรถติด
I'll be late.|ฉันจะไปสาย`,
dl: [{ t: 'Stopped by the police', th: 'ถูกตำรวจเรียกตรวจ', role: 'คุณคือ: คนขับรถ', l: `
o|Good afternoon. May I see your driver's license?|สวัสดีตอนบ่าย ขอดูใบขับขี่ด้วยครับ
y|Here you are, officer.|นี่ครับ คุณตำรวจ
o|You went through a red light.|คุณฝ่าไฟแดง
y|I'm sorry. I didn't see the signal.|ขอโทษครับ ผมไม่เห็นสัญญาณไฟ
o|I'll have to give you a ticket.|ผมต้องออกใบสั่งให้
y|I understand. How much is the fine?|เข้าใจครับ ค่าปรับเท่าไหร่ครับ` }] },

{ id: 'airport', name: 'เช็คอินที่สนามบิน', en: 'Airport check-in', icon: '🛫', grp: 'travel',
ph: `Here is my passport.|นี่คือหนังสือเดินทางของฉัน
I'd like a window seat.|ฉันขอที่นั่งริมหน้าต่าง
Do I need to check this bag?|กระเป๋าใบนี้ต้องเช็คอินไหม
Which gate is my flight?|เที่ยวบินของฉันอยู่ประตูไหน
Your flight is delayed.|เที่ยวบินของคุณล่าช้า
Boarding starts at 10:30.|เริ่มขึ้นเครื่อง 10:30
Where is the baggage claim?|จุดรับสัมภาระอยู่ที่ไหน
I'd like to change my flight.|ฉันต้องการเปลี่ยนเที่ยวบิน`,
dl: [{ t: 'Checking in', th: 'เช็คอิน', role: 'คุณคือ: ผู้โดยสาร', l: `
o|Good morning. May I see your passport and ticket?|สวัสดีตอนเช้าค่ะ ขอดูหนังสือเดินทางและตั๋วด้วยค่ะ
y|Here you are. I'd like a window seat, please.|นี่ครับ ผมขอที่นั่งริมหน้าต่างครับ
o|Certainly. Do you have any bags to check?|ได้ค่ะ มีกระเป๋าที่ต้องโหลดไหมคะ
y|Yes, just this one.|มีครับ ใบนี้ใบเดียว
o|Here is your boarding pass. Your gate is B12.|นี่บัตรขึ้นเครื่องค่ะ ประตูคือ B12
y|Thank you. What time does boarding start?|ขอบคุณครับ เริ่มขึ้นเครื่องกี่โมงครับ` }] },

{ id: 'immigration', name: 'ตรวจคนเข้าเมืองและศุลกากร', en: 'Immigration & customs', icon: '🛂', grp: 'travel',
ph: `What is the purpose of your visit?|วัตถุประสงค์ของการเดินทางคืออะไร
I'm here for tourism.|ฉันมาท่องเที่ยว
How long will you stay?|คุณจะพักนานเท่าไหร่
Where will you be staying?|คุณจะพักที่ไหน
Do you have anything to declare?|มีสิ่งของที่ต้องสำแดงไหม
Here is my return ticket.|นี่คือตั๋วขากลับของฉัน
I'm traveling with my family.|ฉันเดินทางมากับครอบครัว
Please step to the next counter.|กรุณาไปที่เคาน์เตอร์ถัดไป`,
dl: [{ t: 'At the passport control', th: 'ตรวจหนังสือเดินทาง', role: 'คุณคือ: นักท่องเที่ยว', l: `
o|Good evening. What is the purpose of your visit?|สวัสดีตอนเย็น วัตถุประสงค์ของการมาคืออะไร
y|I'm here on vacation.|ผมมาพักผ่อนครับ
o|How long will you stay?|จะพักนานเท่าไหร่
y|For two weeks. Here is my return ticket.|สองสัปดาห์ครับ นี่ตั๋วขากลับ
o|Where will you be staying?|จะพักที่ไหน
y|At the Grand Hotel in the city center.|ที่โรงแรมแกรนด์ในใจกลางเมืองครับ` }] },

{ id: 'hotelin', name: 'เช็คอินโรงแรม', en: 'Hotel check-in', icon: '🏨', grp: 'travel',
ph: `I have a reservation under Smith.|ฉันมีห้องจองในชื่อสมิธ
Could I see your passport?|ขอดูหนังสือเดินทางหน่อยได้ไหม
Breakfast is served from 6 to 10.|เสิร์ฟอาหารเช้า 6 ถึง 10 โมง
What time is check-out?|เช็คเอาท์กี่โมง
Here is your key card.|นี่คือคีย์การ์ดของคุณ
Is Wi-Fi free?|ไวไฟใช้ฟรีไหม
Could you keep my luggage?|ช่วยฝากกระเป๋าไว้ได้ไหม
I'd like a late check-out.|ฉันขอเช็คเอาท์ช้า`,
dl: [{ t: 'Checking in', th: 'เช็คอินห้องพัก', role: 'คุณคือ: แขกผู้เข้าพัก', l: `
o|Welcome to the Grand Hotel. Do you have a reservation?|ยินดีต้อนรับสู่โรงแรมแกรนด์ค่ะ จองไว้แล้วไหมคะ
y|Yes, under the name Smith for three nights.|จองแล้วครับ ในชื่อสมิธ สามคืน
o|Thank you. May I see your passport?|ขอบคุณค่ะ ขอดูหนังสือเดินทางด้วยค่ะ
y|Here it is. Is breakfast included?|นี่ครับ รวมอาหารเช้าไหมครับ
o|Yes, from 6 to 10 in the restaurant.|รวมค่ะ ตั้งแต่ 6 ถึง 10 โมงที่ห้องอาหาร
y|Great. What's the Wi-Fi password?|ดีครับ รหัสไวไฟคืออะไรครับ` }] },

{ id: 'hotelprob', name: 'แจ้งปัญหาที่โรงแรม', en: 'Hotel problems', icon: '🛎️', grp: 'travel',
ph: `The air conditioner isn't working.|เครื่องปรับอากาศไม่ทำงาน
There's no hot water.|ไม่มีน้ำอุ่น
Could you send someone to fix it?|ช่วยส่งคนมาซ่อมได้ไหม
Can I change my room?|ขอเปลี่ยนห้องได้ไหม
The room is too noisy.|ห้องเสียงดังเกินไป
I need extra towels.|ฉันต้องการผ้าเช็ดตัวเพิ่ม
I locked myself out.|ฉันล็อกตัวเองไว้นอกห้อง
Please wake me up at six.|กรุณาปลุกฉันตอนหกโมง`,
dl: [{ t: 'Calling the front desk', th: 'โทรหาแผนกต้อนรับ', role: 'คุณคือ: แขกผู้เข้าพัก', l: `
o|Front desk. How may I help you?|แผนกต้อนรับค่ะ มีอะไรให้ช่วยคะ
y|Hello, the air conditioner in room 502 isn't working.|สวัสดีครับ แอร์ในห้อง 502 ไม่ทำงาน
o|I'm sorry about that. I'll send someone right away.|ขออภัยด้วยค่ะ จะส่งช่างขึ้นไปทันที
y|Thank you. Also, I need two extra towels.|ขอบคุณครับ แล้วผมขอผ้าเช็ดตัวเพิ่มสองผืนด้วย
o|Of course. They will arrive in ten minutes.|ได้ค่ะ จะไปถึงในสิบนาที
y|Great. Thanks for your help.|ดีครับ ขอบคุณที่ช่วยครับ` }] },

{ id: 'tourist', name: 'ท่องเที่ยวและสถานที่น่าสนใจ', en: 'Sightseeing', icon: '🗺️', grp: 'travel',
ph: `How much is the ticket?|ตั๋วราคาเท่าไหร่
Is there a guided tour?|มีทัวร์พร้อมไกด์ไหม
What time does it open?|เปิดกี่โมง
Could you take a photo of us?|ช่วยถ่ายรูปให้เราหน่อยได้ไหม
Is it OK to take photos here?|ถ่ายรูปที่นี่ได้ไหม
Where can I rent a bike?|เช่าจักรยานได้ที่ไหน
What do you recommend?|คุณแนะนำอะไรบ้าง
I'd like a map, please.|ขอแผนที่หน่อยครับ`,
dl: [{ t: 'At a tourist spot', th: 'ที่สถานที่ท่องเที่ยว', role: 'คุณคือ: นักท่องเที่ยว', l: `
y|Hi, how much is the entrance ticket?|สวัสดีครับ ตั๋วเข้าชมราคาเท่าไหร่ครับ
o|It's 200 baht for adults and 100 for children.|ผู้ใหญ่ 200 บาท เด็ก 100 บาทค่ะ
y|Two adults, please. Is there a guided tour?|ผู้ใหญ่สองคนครับ มีทัวร์พร้อมไกด์ไหมครับ
o|Yes, at 10 and 2 o'clock in English.|มีค่ะ ตอน 10 โมงและบ่าย 2 เป็นภาษาอังกฤษ
y|Is it OK to take photos inside?|ถ่ายรูปข้างในได้ไหมครับ
o|Yes, but please don't use a flash.|ได้ค่ะ แต่กรุณาอย่าใช้แฟลช` }] },

{ id: 'rent', name: 'เช่าที่พักและเพื่อนบ้าน', en: 'Renting an apartment', icon: '🔑', grp: 'home',
ph: `I'm looking for a one-bedroom apartment.|ฉันกำลังหาอพาร์ตเมนต์หนึ่งห้องนอน
How much is the monthly rent?|ค่าเช่ารายเดือนเท่าไหร่
Is the deposit refundable?|เงินมัดจำคืนได้ไหม
Are utilities included?|รวมค่าน้ำค่าไฟไหม
When can I move in?|ย้ายเข้าได้เมื่อไหร่
The lease is for one year.|สัญญาเช่าหนึ่งปี
Are pets allowed?|อนุญาตให้เลี้ยงสัตว์ไหม
The neighbor is too noisy.|เพื่อนบ้านเสียงดังเกินไป`,
dl: [{ t: 'Viewing an apartment', th: 'ดูห้องเช่า', role: 'คุณคือ: ผู้เช่า', l: `
y|Hello. I'm interested in the one-bedroom apartment.|สวัสดีครับ ผมสนใจห้องหนึ่งห้องนอน
o|Great. The rent is 12,000 baht per month.|ดีค่ะ ค่าเช่าเดือนละ 12,000 บาท
y|Are utilities included?|รวมค่าน้ำค่าไฟไหมครับ
o|No, you pay for water and electricity separately.|ไม่รวมค่ะ ค่าน้ำค่าไฟจ่ายแยก
y|How much is the deposit?|เงินมัดจำเท่าไหร่ครับ
o|Two months' rent, and it's refundable.|ค่าเช่าสองเดือน และคืนได้ค่ะ` }] },

{ id: 'gym', name: 'ฟิตเนสและออกกำลังกาย', en: 'Gym & fitness', icon: '🏋️', grp: 'daily',
ph: `I'd like to join the gym.|ฉันอยากสมัครสมาชิกฟิตเนส
How often do you work out?|คุณออกกำลังกายบ่อยแค่ไหน
Could you show me how to use this machine?|ช่วยสอนวิธีใช้เครื่องนี้หน่อยได้ไหม
I need to warm up first.|ฉันต้องวอร์มอัพก่อน
Let's do three sets.|ทำสามเซ็ตกันเถอะ
I'm sore today.|วันนี้ฉันปวดเมื่อยกล้ามเนื้อ
Do you offer personal training?|มีเทรนเนอร์ส่วนตัวไหม
Remember to stay hydrated.|อย่าลืมดื่มน้ำให้เพียงพอ`,
dl: [{ t: 'Joining a gym', th: 'สมัครฟิตเนส', role: 'คุณคือ: ผู้สมัคร', l: `
y|Hi, I'd like to join the gym.|สวัสดีครับ ผมอยากสมัครสมาชิกฟิตเนส
o|Welcome! We have monthly and yearly memberships.|ยินดีต้อนรับค่ะ มีทั้งรายเดือนและรายปี
y|How much is the monthly one?|รายเดือนราคาเท่าไหร่ครับ
o|It's 1,500 baht, including group classes.|1,500 บาท รวมคลาสกลุ่มด้วยค่ะ
y|Do you offer personal training?|มีเทรนเนอร์ส่วนตัวไหมครับ
o|Yes, 600 baht per session.|มีค่ะ ครั้งละ 600 บาท` }] },

{ id: 'pharmacy', name: 'ที่ร้านขายยา', en: 'At the pharmacy', icon: '💊', grp: 'health',
ph: `I need something for a headache.|ฉันต้องการยาแก้ปวดหัว
Do you have any allergies?|คุณแพ้ยาอะไรไหม
Take one tablet after meals.|กินหนึ่งเม็ดหลังอาหาร
Is it safe for children?|ปลอดภัยสำหรับเด็กไหม
How long should I take it?|ควรกินนานแค่ไหน
Do I need a prescription?|ต้องมีใบสั่งยาไหม
Do you have this in stock?|มียานี้อยู่ไหม
It may cause drowsiness.|อาจทำให้ง่วงซึม`,
dl: [{ t: 'Buying medicine', th: 'ซื้อยา', role: 'คุณคือ: ลูกค้า', l: `
o|Hello. How can I help you?|สวัสดีค่ะ มีอะไรให้ช่วยคะ
y|I have a sore throat and a cough.|ผมเจ็บคอและไอครับ
o|Do you have any allergies to medicine?|คุณแพ้ยาอะไรไหมคะ
y|No, I don't.|ไม่แพ้ครับ
o|Take one tablet three times a day after meals.|กินหนึ่งเม็ดวันละสามครั้งหลังอาหารค่ะ
y|Will it make me sleepy?|ทำให้ง่วงไหมครับ` }] },

{ id: 'emergency', name: 'เหตุฉุกเฉินทั่วไป', en: 'General emergencies', icon: '🚨', grp: 'daily',
ph: `Call an ambulance!|เรียกรถพยาบาลด่วน
Help! Someone is hurt.|ช่วยด้วย มีคนบาดเจ็บ
There's a fire!|ไฟไหม้!
I've lost my wallet.|ฉันทำกระเป๋าสตางค์หาย
I need to report a theft.|ฉันต้องการแจ้งความของหาย/ถูกขโมย
Please call the police.|กรุณาโทรเรียกตำรวจ
Stay calm.|ใจเย็น ๆ
Where is the nearest hospital?|โรงพยาบาลที่ใกล้ที่สุดอยู่ที่ไหน`,
dl: [{ t: 'Reporting a lost wallet', th: 'แจ้งกระเป๋าสตางค์หาย', role: 'คุณคือ: ผู้แจ้งความ', l: `
y|Excuse me, I've lost my wallet.|ขอโทษครับ ผมทำกระเป๋าสตางค์หาย
o|Don't worry. Where did you last see it?|ไม่ต้องกังวลครับ ครั้งสุดท้ายเห็นที่ไหน
y|I think I left it in a taxi near the station.|ผมคิดว่าลืมไว้ในแท็กซี่ใกล้สถานี
o|Can you describe it?|อธิบายลักษณะได้ไหมครับ
y|It's black leather, with my ID card inside.|เป็นหนังสีดำ มีบัตรประชาชนอยู่ข้างใน
o|Please fill out this report form.|กรุณากรอกแบบฟอร์มแจ้งความนี้` }] },

{ id: 'plans', name: 'นัดหมายและชวนเพื่อน', en: 'Making plans', icon: '📅', grp: 'daily',
ph: `Are you free this weekend?|สุดสัปดาห์นี้คุณว่างไหม
Would you like to join us?|คุณอยากไปกับเราไหม
Let's meet at seven.|เจอกันตอนหนึ่งทุ่มนะ
Sorry, I can't make it.|ขอโทษ ฉันไปไม่ได้
Can we reschedule?|เลื่อนนัดได้ไหม
I'll pick you up.|ฉันจะไปรับ
That works for me.|ฉันโอเคกับเวลานั้น
Let me check my calendar.|ขอเช็กปฏิทินก่อน`,
dl: [{ t: 'Inviting a friend', th: 'ชวนเพื่อน', role: 'คุณคือ: ผู้ชวน', l: `
y|Are you free this Saturday?|วันเสาร์นี้ว่างไหม
o|I think so. What's the plan?|น่าจะว่าง มีแผนอะไรเหรอ
y|We're going to watch a movie. Would you like to join us?|เราจะไปดูหนัง อยากไปด้วยกันไหม
o|Sounds great! What time?|ฟังดูดีเลย กี่โมงล่ะ
y|Let's meet at seven in front of the cinema.|เจอกันหนึ่งทุ่มหน้าโรงหนังนะ
o|That works for me. See you then!|ได้เลย แล้วเจอกันนะ` }] },

{ id: 'complaint', name: 'ร้องเรียนและแก้ปัญหา', en: 'Complaints & service', icon: '📣', grp: 'daily',
ph: `I'd like to make a complaint.|ฉันต้องการร้องเรียน
This is not what I ordered.|นี่ไม่ใช่สิ่งที่ฉันสั่ง
The food is cold.|อาหารเย็นแล้ว
I was overcharged.|ฉันถูกคิดเงินเกิน
Could I speak to the manager?|ขอพบผู้จัดการได้ไหม
I'd like a replacement.|ฉันต้องการเปลี่ยนชิ้นใหม่
I apologize for the inconvenience.|ขออภัยในความไม่สะดวก
We'll fix it right away.|เราจะแก้ไขให้ทันที`,
dl: [{ t: 'A wrong order', th: 'ได้ของไม่ตรงกับที่สั่ง', role: 'คุณคือ: ลูกค้า', l: `
y|Excuse me, this is not what I ordered.|ขอโทษครับ นี่ไม่ใช่สิ่งที่ผมสั่ง
o|I'm so sorry. What did you order?|ขออภัยอย่างยิ่งค่ะ คุณสั่งอะไรไว้คะ
y|I ordered the vegetable soup, not the chicken soup.|ผมสั่งซุปผัก ไม่ใช่ซุปไก่
o|I apologize for the mistake. I'll change it right away.|ขออภัยในความผิดพลาดค่ะ จะเปลี่ยนให้ทันที
y|Thank you. I'm in a hurry.|ขอบคุณครับ ผมรีบอยู่
o|It will be ready in five minutes.|จะพร้อมภายในห้านาทีค่ะ` }] },

{ id: 'tech', name: 'ปัญหาคอมพิวเตอร์และไวไฟ', en: 'Tech support', icon: '🖥️', grp: 'work',
ph: `The Wi-Fi isn't working.|ไวไฟใช้ไม่ได้
Could you reset my password?|ช่วยรีเซ็ตรหัสผ่านให้ฉันได้ไหม
My laptop won't turn on.|แล็ปท็อปของฉันเปิดไม่ติด
I can't log in.|ฉันเข้าสู่ระบบไม่ได้
Did you try restarting it?|ลองรีสตาร์ทหรือยัง
Please update the software.|กรุณาอัปเดตซอฟต์แวร์
The screen is frozen.|หน้าจอค้าง
I'll send you a link.|ฉันจะส่งลิงก์ให้`,
dl: [{ t: 'IT help desk', th: 'ขอความช่วยเหลือฝ่ายไอที', role: 'คุณคือ: พนักงาน', l: `
y|Hi, I can't log in to my computer.|สวัสดีครับ ผมล็อกอินเข้าคอมพิวเตอร์ไม่ได้
o|Did you try restarting it?|ลองรีสตาร์ทหรือยังคะ
y|Yes, but it still says the password is wrong.|ลองแล้วครับ แต่ยังขึ้นว่ารหัสผ่านผิด
o|I'll reset your password. Please check your email.|ดิฉันจะรีเซ็ตรหัสให้ ช่วยเช็กอีเมลด้วยค่ะ
y|Got it. Thanks for your help.|ได้รับแล้วครับ ขอบคุณที่ช่วยครับ
o|You're welcome. Let me know if there's any problem.|ยินดีค่ะ ถ้ามีปัญหาแจ้งได้เลย` }] },

{ id: 'party', name: 'งานเลี้ยงและโอกาสพิเศษ', en: 'Parties & celebrations', icon: '🎉', grp: 'daily',
ph: `Cheers!|ชนแก้ว!
Thank you for inviting me.|ขอบคุณที่เชิญฉัน
Help yourself.|เชิญตามสบายเลย
Could you pass the salt?|ช่วยส่งเกลือให้หน่อยได้ไหม
I'm full.|ฉันอิ่มแล้ว
Congratulations!|ขอแสดงความยินดี
Happy birthday!|สุขสันต์วันเกิด
It was a lovely evening.|เป็นค่ำคืนที่แสนดี`,
dl: [{ t: 'At a dinner party', th: 'งานเลี้ยงมื้อค่ำ', role: 'คุณคือ: แขกที่มาร่วมงาน', l: `
o|Welcome! I'm so glad you could come.|ยินดีต้อนรับ ดีใจมากที่คุณมาได้
y|Thank you for inviting me. The house looks lovely.|ขอบคุณที่เชิญนะ บ้านสวยจัง
o|Please help yourself to some food.|เชิญตามสบายเลยนะ
y|Everything smells delicious. Did you cook it?|หอมน่ากินทุกอย่าง คุณทำเองเหรอ
o|Yes, it's my grandmother's recipe.|ใช่ เป็นสูตรของคุณยายฉัน
y|It was a lovely evening. Thanks again!|เป็นค่ำคืนที่ดีมาก ขอบคุณอีกครั้งนะ` }] }
);
