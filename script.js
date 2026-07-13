// لستة حوارات اللعبة الكيوت الرومانسية (تعديل سهل جداً)
const ARCADE_DIALOGS = [
    "مهمة جديدة: العثور على أجمل أميرة في المجرة.. 🛸✨",
    "المستشعر الخاص بي حدد ملامحك كهدف وحيد ونهائي لقلبي! ❤️",
    "تجاوزنا الكثير من المراحل (Levels) الصعبة سوا، وبكل مرحلة كنتي بتثبتيلي إنك السند والوطن اللي مستحيل أستغنى عنه.. 🤝",
    "مبروك! لقد قمتِ بـ Level Up في قلبي لدرجة المالانهاية.. بحبك يا كل دنيتي 👑💍"
];

let dialogIndex = -1;
const START_DATE = "2024-02-14"; // تاريخ البداية لحساب الأيام تلقائياً

// تشغيل شاشة البداية أول ما يفتح
document.getElementById('start-screen').classList.add('active');

function startGame() {
    const start = document.getElementById('start-screen');
    const game = document.getElementById('game-screen');
    const audio = document.getElementById('arcade-audio');

    start.style.opacity = '0';
    
    setTimeout(() => {
        start.classList.remove('active');
        game.classList.add('active');
        
        // تشغيل المزيكا المحلية
        audio.play().catch(() => console.log("المتصفح يمنع الأوتوبلاي"));
        
        // حساب الأيام للعداد الكيوت
        calculateRetroDays();

        // تفعيل خبطة الصندوق التفاعلية
        document.getElementById('mBox').addEventListener('click', triggerBoxBump, { once: true });
    }, 400);
}

function calculateRetroDays() {
    const start = new Date(START_DATE);
    const now = new Date();
    const diff = now - start;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('retroDays').innerText = `${days} يوم`;
}

function triggerBoxBump() {
    const mBox = document.getElementById('mBox');
    const heart = document.getElementById('pixelHeart');
    const nextBtn = document.getElementById('nextBtn');

    mBox.classList.add('bumped');
    heart.classList.add('fly');

    setTimeout(() => {
        // بدء إظهار أول حوار بعد الخبطة بنصف ثانية
        nextText();
        nextBtn.style.display = 'block';
    }, 500);
}

function nextText() {
    dialogIndex++;
    const textElement = document.getElementById('dialog-text');
    const nextBtn = document.getElementById('nextBtn');

    if (dialogIndex < ARCADE_DIALOGS.length) {
        // تطبيق تأثير كتابة الرسالة حرف حرف (Typing) الكلاسيكي للـ RPG
        typeRPGText(ARCADE_DIALOGS[dialogIndex], textElement);
    } else {
        // عند الانتهاء
        textElement.innerText = "النهاية؟ لا.. قصة حبنا مكملة ومفيش Game Over أبداً يا روحي ❤️";
        nextBtn.style.display = 'none';
    }
}

// دالة كتابة الحروف بستايل الألعاب القديمة
function typeRPGText(text, element) {
    element.innerText = "";
    let i = 0;
    
    function typing() {
        if (i < text.length) {
            element.innerText += text.charAt(i);
            i++;
            setTimeout(typing, 40); // سرعة الكتابة السلسة للريترو
        }
    }
    typing();
}