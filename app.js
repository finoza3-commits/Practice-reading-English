// 1. ฐานข้อมูลคำศัพท์ 12 หมวดหมู่ (รวม 120 คำ!)
const flashcardsData = {
    colors: [
        { emoji: "🔴", th: "สีแดง", en: "Red" },
        { emoji: "🔵", th: "สีน้ำเงิน", en: "Blue" },
        { emoji: "🟡", th: "สีเหลือง", en: "Yellow" },
        { emoji: "🟢", th: "สีเขียว", en: "Green" },
        { emoji: "🟠", th: "สีส้ม", en: "Orange" },
        { emoji: "🟣", th: "สีม่วง", en: "Purple" },
        { emoji: "🩷", th: "สีชมพู", en: "Pink" },
        { emoji: "⚫", th: "สีดำ", en: "Black" },
        { emoji: "⚪", th: "สีขาว", en: "White" },
        { emoji: "🟤", th: "สีน้ำตาล", en: "Brown" }
    ],
    numbers: [
        { emoji: "1️⃣", th: "หนึ่ง", en: "One" },
        { emoji: "2️⃣", th: "สอง", en: "Two" },
        { emoji: "3️⃣", th: "สาม", en: "Three" },
        { emoji: "4️⃣", th: "สี่", en: "Four" },
        { emoji: "5️⃣", th: "ห้า", en: "Five" },
        { emoji: "6️⃣", th: "หก", en: "Six" },
        { emoji: "7️⃣", th: "เจ็ด", en: "Seven" },
        { emoji: "8️⃣", th: "แปด", en: "Eight" },
        { emoji: "9️⃣", th: "เก้า", en: "Nine" },
        { emoji: "🔟", th: "สิบ", en: "Ten" }
    ],
    family: [
        { emoji: "👴", th: "ปู่, ตา", en: "Grandfather" },
        { emoji: "👵", th: "ย่า, ยาย", en: "Grandmother" },
        { emoji: "👨", th: "พ่อ", en: "Father" },
        { emoji: "👩", th: "แม่", en: "Mother" },
        { emoji: "👦", th: "พี่ชาย, น้องชาย", en: "Brother" },
        { emoji: "👧", th: "พี่สาว, น้องสาว", en: "Sister" },
        { emoji: "👶", th: "เด็กทารก", en: "Baby" },
        { emoji: "👨‍🦰", th: "ลุง, น้าชาย", en: "Uncle" },
        { emoji: "👩‍🦰", th: "ป้า, น้าสาว", en: "Aunt" },
        { emoji: "👦👧", th: "ลูกพี่ลูกน้อง", en: "Cousin" }
    ],
    pets: [
        { emoji: "🐶", th: "สุนัข", en: "Dog" },
        { emoji: "🐱", th: "แมว", en: "Cat" },
        { emoji: "🐰", th: "กระต่าย", en: "Rabbit" },
        { emoji: "🐭", th: "หนู", en: "Mouse" },
        { emoji: "🐷", th: "หมู", en: "Pig" },
        { emoji: "🐮", th: "วัว", en: "Cow" },
        { emoji: "🐔", th: "ไก่", en: "Chicken" },
        { emoji: "🦆", th: "เป็ด", en: "Duck" },
        { emoji: "🐴", th: "ม้า", en: "Horse" },
        { emoji: "🐑", th: "แกะ", en: "Sheep" }
    ],
    wild: [
        { emoji: "🦁", th: "สิงโต", en: "Lion" },
        { emoji: "🐯", th: "เสือ", en: "Tiger" },
        { emoji: "🐘", th: "ช้าง", en: "Elephant" },
        { emoji: "🐒", th: "ลิง", en: "Monkey" },
        { emoji: "🐻", th: "หมี", en: "Bear" },
        { emoji: "🐸", th: "กบ", en: "Frog" },
        { emoji: "🐍", th: "งู", en: "Snake" },
        { emoji: "🐢", th: "เต่า", en: "Turtle" },
        { emoji: "🐟", th: "ปลา", en: "Fish" },
        { emoji: "🐙", th: "ปลาหมึก", en: "Octopus" }
    ],
    fruits: [
        { emoji: "🍎", th: "แอปเปิ้ล", en: "Apple" },
        { emoji: "🍌", th: "กล้วย", en: "Banana" },
        { emoji: "🍉", th: "แตงโม", en: "Watermelon" },
        { emoji: "🍇", th: "องุ่น", en: "Grape" },
        { emoji: "🍓", th: "สตรอว์เบอร์รี", en: "Strawberry" },
        { emoji: "🍊", th: "ส้ม", en: "Orange" },
        { emoji: "🥭", th: "มะม่วง", en: "Mango" },
        { emoji: "🍍", th: "สับปะรด", en: "Pineapple" },
        { emoji: "🥥", th: "มะพร้าว", en: "Coconut" },
        { emoji: "🍒", th: "เชอร์รี่", en: "Cherry" }
    ],
    food: [
        { emoji: "🥦", th: "บรอกโคลี", en: "Broccoli" },
        { emoji: "🥕", th: "แครอท", en: "Carrot" },
        { emoji: "🌽", th: "ข้าวโพด", en: "Corn" },
        { emoji: "🍅", th: "มะเขือเทศ", en: "Tomato" },
        { emoji: "🥚", th: "ไข่", en: "Egg" },
        { emoji: "🧀", th: "ชีส", en: "Cheese" },
        { emoji: "🍞", th: "ขนมปัง", en: "Bread" },
        { emoji: "🍕", th: "พิซซ่า", en: "Pizza" },
        { emoji: "🍔", th: "แฮมเบอร์เกอร์", en: "Burger" },
        { emoji: "🍟", th: "เฟรนช์ฟรายส์", en: "Fries" }
    ],
    school: [
        { emoji: "✏️", th: "ดินสอ", en: "Pencil" },
        { emoji: "🖊️", th: "ปากกา", en: "Pen" },
        { emoji: "📏", th: "ไม้บรรทัด", en: "Ruler" },
        { emoji: "✂️", th: "กรรไกร", en: "Scissors" },
        { emoji: "🎒", th: "กระเป๋านักเรียน", en: "Bag" },
        { emoji: "📚", th: "หนังสือ", en: "Book" },
        { emoji: "🖍️", th: "สีเทียน", en: "Crayon" },
        { emoji: "🏫", th: "โรงเรียน", en: "School" },
        { emoji: "📝", th: "กระดาษ", en: "Paper" },
        { emoji: "📐", th: "ไม้ฉาก", en: "Compass" }
    ],
    home: [
        { emoji: "🛏️", th: "เตียงนอน", en: "Bed" },
        { emoji: "🚪", th: "ประตู", en: "Door" },
        { emoji: "🪑", th: "เก้าอี้", en: "Chair" },
        { emoji: "🛋️", th: "โซฟา", en: "Sofa" },
        { emoji: "📺", th: "โทรทัศน์", en: "Television" },
        { emoji: "🛁", th: "อ่างอาบน้ำ", en: "Bathtub" },
        { emoji: "🚽", th: "ชักโครก", en: "Toilet" },
        { emoji: "🧼", th: "สบู่", en: "Soap" },
        { emoji: "🧻", th: "กระดาษชำระ", en: "Tissue" },
        { emoji: "🧹", th: "ไม้กวาด", en: "Broom" }
    ],
    vehicles: [
        { emoji: "🚗", th: "รถยนต์", en: "Car" },
        { emoji: "🚕", th: "รถแท็กซี่", en: "Taxi" },
        { emoji: "🚌", th: "รถบัส", en: "Bus" },
        { emoji: "🚓", th: "รถตำรวจ", en: "Police" },
        { emoji: "🚑", th: "รถพยาบาล", en: "Ambulance" },
        { emoji: "🚒", th: "รถดับเพลิง", en: "Firetruck" },
        { emoji: "🚜", th: "รถแทรกเตอร์", en: "Tractor" },
        { emoji: "🚲", th: "จักรยาน", en: "Bicycle" },
        { emoji: "🏍️", th: "รถมอเตอร์ไซค์", en: "Motorcycle" },
        { emoji: "✈️", th: "เครื่องบิน", en: "Airplane" }
    ],
    nature: [
        { emoji: "☀️", th: "พระอาทิตย์", en: "Sun" },
        { emoji: "☁️", th: "เมฆ", en: "Cloud" },
        { emoji: "🌧️", th: "ฝน", en: "Rain" },
        { emoji: "❄️", th: "หิมะ", en: "Snow" },
        { emoji: "🌩️", th: "ฟ้าผ่า", en: "Lightning" },
        { emoji: "🌈", th: "รุ้งกินน้ำ", en: "Rainbow" },
        { emoji: "🌲", th: "ต้นไม้", en: "Tree" },
        { emoji: "🌸", th: "ดอกไม้", en: "Flower" },
        { emoji: "🍄", th: "เห็ด", en: "Mushroom" },
        { emoji: "⛰️", th: "ภูเขา", en: "Mountain" }
    ],
    body: [
        { emoji: "👀", th: "ตา", en: "Eye" },
        { emoji: "👂", th: "หู", en: "Ear" },
        { emoji: "👃", th: "จมูก", en: "Nose" },
        { emoji: "👄", th: "ปาก", en: "Mouth" },
        { emoji: "🦷", th: "ฟัน", en: "Tooth" },
        { emoji: "👅", th: "ลิ้น", en: "Tongue" },
        { emoji: "🤚", th: "มือ", en: "Hand" },
        { emoji: "🦶", th: "เท้า", en: "Foot" },
        { emoji: "🧠", th: "สมอง", en: "Brain" },
        { emoji: "🦴", th: "กระดูก", en: "Bone" }
    ]
};

const cardGrid = document.getElementById('cardGrid');
const categorySelect = document.getElementById('categorySelect');

// --- 📌 โค้ดส่วนที่เพิ่มมาใหม่: ดึงรายชื่อคนพากย์เสียงในเครื่อง ---
let availableVoices = [];
function loadVoices() {
    availableVoices = window.speechSynthesis.getVoices();
}
// บางบราวเซอร์ต้องรอโหลดเสียงแป๊บหนึ่ง
window.speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

// ฟังก์ชันผู้ช่วยตามหา "เสียงผู้หญิง" ที่น่ารักที่สุดในเครื่อง
function getBestFemaleVoice(langCode, preferredNames) {
    let langVoices = availableVoices.filter(v => v.lang.includes(langCode));
    if (langVoices.length === 0) return null;

    // 1. ลองหาชื่อเสียงผู้หญิงฮิตๆ (Samantha ใน iOS/Mac, Zira ใน Windows, Google Female)
    for (let name of preferredNames) {
        let found = langVoices.find(v => v.name.includes(name));
        if (found) return found;
    }
    // 2. ถ้าหาไม่เจอ ให้หาเสียงไหนก็ได้ที่มีคำว่า Female
    let femaleVoice = langVoices.find(v => v.name.includes('Female') || v.name.includes('female'));
    if (femaleVoice) return femaleVoice;

    // 3. ถ้าไม่มีจริงๆ ค่อยเอาเสียงแรกที่เจอ
    return langVoices[0];
}
// -------------------------------------------------------------

function renderCards(categoryKey) {
    cardGrid.innerHTML = '';
    window.speechSynthesis.cancel();

    const words = flashcardsData[categoryKey];

    words.forEach((data) => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        const cleanEnWord = data.en.replace(/\s/g, ''); 
        const spellingText = cleanEnWord.toUpperCase().split('').join(' - ');

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">${data.emoji}</div>
                <div class="card-back">
                    <div class="word-en">${data.en}</div>
                    <div class="word-spell" style="${spellingText.length > 20 ? 'font-size: 12px;' : ''}">${spellingText}</div>
                    <div class="word-th">แปลว่า ${data.th}</div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
            if (card.classList.contains('is-flipped')) {
                speakWords(data.en, data.th, cleanEnWord);
            }
        });

        cardGrid.appendChild(card);
    });
}

// 3. ระบบอ่าน-สะกด-แปล (อัปเดตใหม่ ให้เลือกใช้เสียงผู้หญิง)
function speakWords(englishWord, thaiWord, cleanEnWord) {
    window.speechSynthesis.cancel();

    // ตามหาเสียงครูผู้หญิงที่น่ารักที่สุดในเครื่อง
    const enFemaleVoice = getBestFemaleVoice('en', ['Samantha', 'Victoria', 'Google UK English Female', 'Zira', 'Catherine']);
    const thFemaleVoice = getBestFemaleVoice('th', ['Premwadee', 'Google ภาษาไทย', 'Pattara']);

    // เสียง 1: อ่านชื่ออังกฤษ
    const speakEn = new SpeechSynthesisUtterance(englishWord);
    speakEn.lang = 'en-US';
    speakEn.rate = 0.8; 
    if(enFemaleVoice) speakEn.voice = enFemaleVoice; // ยัดเสียงผู้หญิงลงไป

    // เสียง 2: สะกดคำ
    const spellString = cleanEnWord.split('').join(', '); 
    const speakSpell = new SpeechSynthesisUtterance(spellString);
    speakSpell.lang = 'en-US';
    speakSpell.rate = 0.6; 
    if(enFemaleVoice) speakSpell.voice = enFemaleVoice;

    // เสียง 3: แปลภาษาไทย
    const speakTh = new SpeechSynthesisUtterance("แปลว่า " + thaiWord);
    speakTh.lang = 'th-TH';
    speakTh.rate = 0.9;
    if(thFemaleVoice) speakTh.voice = thFemaleVoice;

    // สั่งพูด
    window.speechSynthesis.speak(speakEn);
    window.speechSynthesis.speak(speakSpell);
    window.speechSynthesis.speak(speakTh);
}

categorySelect.addEventListener('change', (e) => {
    renderCards(e.target.value);
});

// ให้โหลดคำศัพท์มารอตอนเปิดเว็บ
setTimeout(() => renderCards('colors'), 500);