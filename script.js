// إمساكية رمضان 1447 / 2026 للقاهرة (من المصدر مع تبسيط) [web:11]
const ramadanTimes = [
  { day: 1, date: "2026-02-18", fajr: "5:05 ص", dhuhr: "12:09 م", asr: "3:21 م", maghrib: "5:46 م", isha: "7:04 م" },
  { day: 2, date: "2026-02-19", fajr: "5:04 ص", dhuhr: "12:09 م", asr: "3:21 م", maghrib: "5:47 م", isha: "7:04 م" },
  { day: 3, date: "2026-02-20", fajr: "5:03 ص", dhuhr: "12:09 م", asr: "3:22 م", maghrib: "5:47 م", isha: "7:05 م" },
  { day: 4, date: "2026-02-21", fajr: "5:03 ص", dhuhr: "12:09 م", asr: "3:22 م", maghrib: "5:48 م", isha: "7:06 م" },
  { day: 5, date: "2026-02-22", fajr: "5:02 ص", dhuhr: "12:08 م", asr: "3:22 م", maghrib: "5:49 م", isha: "7:06 م" },
  { day: 6, date: "2026-02-23", fajr: "5:01 ص", dhuhr: "12:08 م", asr: "3:23 م", maghrib: "5:50 م", isha: "7:07 م" },
  { day: 7, date: "2026-02-24", fajr: "5:00 ص", dhuhr: "12:08 م", asr: "3:23 م", maghrib: "5:50 م", isha: "7:08 م" },
  { day: 8, date: "2026-02-25", fajr: "4:59 ص", dhuhr: "12:08 م", asr: "3:24 م", maghrib: "5:51 م", isha: "7:08 م" },
  { day: 9, date: "2026-02-26", fajr: "4:58 ص", dhuhr: "12:08 م", asr: "3:24 م", maghrib: "5:52 م", isha: "7:09 م" },
  { day: 10, date: "2026-02-27", fajr: "4:57 ص", dhuhr: "12:08 م", asr: "3:25 م", maghrib: "5:53 م", isha: "7:10 م" },
  { day: 11, date: "2026-02-28", fajr: "4:56 ص", dhuhr: "12:08 م", asr: "3:25 م", maghrib: "5:53 م", isha: "7:10 م" },
  { day: 12, date: "2026-03-01", fajr: "4:55 ص", dhuhr: "12:07 م", asr: "3:25 م", maghrib: "5:54 م", isha: "7:11 م" },
  { day: 13, date: "2026-03-02", fajr: "4:54 ص", dhuhr: "12:07 م", asr: "3:26 م", maghrib: "5:55 م", isha: "7:12 م" },
  { day: 14, date: "2026-03-03", fajr: "4:53 ص", dhuhr: "12:07 م", asr: "3:26 م", maghrib: "5:55 م", isha: "7:12 م" },
  { day: 15, date: "2026-03-04", fajr: "4:52 ص", dhuhr: "12:07 م", asr: "3:26 م", maghrib: "5:56 م", isha: "7:13 م" },
  { day: 16, date: "2026-03-05", fajr: "4:50 ص", dhuhr: "12:06 م", asr: "3:27 م", maghrib: "5:57 م", isha: "7:14 م" },
  { day: 17, date: "2026-03-06", fajr: "4:49 ص", dhuhr: "12:06 م", asr: "3:27 م", maghrib: "5:57 م", isha: "7:14 م" },
  { day: 18, date: "2026-03-07", fajr: "4:48 ص", dhuhr: "12:06 م", asr: "3:27 م", maghrib: "5:58 م", isha: "7:15 م" },
  { day: 19, date: "2026-03-08", fajr: "4:47 ص", dhuhr: "12:06 م", asr: "3:27 م", maghrib: "5:59 م", isha: "7:16 م" },
  { day: 20, date: "2026-03-09", fajr: "4:46 ص", dhuhr: "12:06 م", asr: "3:28 م", maghrib: "5:59 م", isha: "7:16 م" },
  { day: 21, date: "2026-03-10", fajr: "4:45 ص", dhuhr: "12:05 م", asr: "3:28 م", maghrib: "6:00 م", isha: "7:17 م" },
  { day: 22, date: "2026-03-11", fajr: "4:43 ص", dhuhr: "12:05 م", asr: "3:28 م", maghrib: "6:01 م", isha: "7:18 م" },
  { day: 23, date: "2026-03-12", fajr: "4:42 ص", dhuhr: "12:05 م", asr: "3:28 م", maghrib: "6:01 م", isha: "7:18 م" },
  { day: 24, date: "2026-03-13", fajr: "4:41 ص", dhuhr: "12:04 م", asr: "3:29 م", maghrib: "6:02 م", isha: "7:19 م" },
  { day: 25, date: "2026-03-14", fajr: "4:40 ص", dhuhr: "12:04 م", asr: "3:29 م", maghrib: "6:03 م", isha: "7:20 م" },
  { day: 26, date: "2026-03-15", fajr: "4:39 ص", dhuhr: "12:04 م", asr: "3:29 م", maghrib: "6:03 م", isha: "7:20 م" },
  { day: 27, date: "2026-03-16", fajr: "4:37 ص", dhuhr: "12:04 م", asr: "3:29 م", maghrib: "6:04 م", isha: "7:21 م" },
  { day: 28, date: "2026-03-17", fajr: "4:36 ص", dhuhr: "12:03 م", asr: "3:29 م", maghrib: "6:04 م", isha: "7:22 م" },
  { day: 29, date: "2026-03-18", fajr: "4:35 ص", dhuhr: "12:03 م", asr: "3:29 م", maghrib: "6:05 م", isha: "7:22 م" },
  { day: 30, date: "2026-03-19", fajr: "4:34 ص", dhuhr: "12:03 م", asr: "3:30 م", maghrib: "6:06 م", isha: "7:23 م" }
];

function fillPrayerTable() {
  const tbody = document.querySelector("#prayerTable tbody");
  tbody.innerHTML = "";

  ramadanTimes.forEach((d) => {
    const tr = document.createElement("tr");

    const tdDay = document.createElement("td");
    tdDay.textContent = `اليوم ${d.day} رمضان`;

    const tdDate = document.createElement("td");
    tdDate.textContent = d.date;

    const tdFajr = document.createElement("td");
    tdFajr.textContent = d.fajr;

    const tdDhuhr = document.createElement("td");
    tdDhuhr.textContent = d.dhuhr;

    const tdAsr = document.createElement("td");
    tdAsr.textContent = d.asr;

    const tdMaghrib = document.createElement("td");
    tdMaghrib.textContent = d.maghrib;

    const tdIsha = document.createElement("td");
    tdIsha.textContent = d.isha;

    tr.appendChild(tdDay);
    tr.appendChild(tdDate);
    tr.appendChild(tdFajr);
    tr.appendChild(tdDhuhr);
    tr.appendChild(tdAsr);
    tr.appendChild(tdMaghrib);
    tr.appendChild(tdIsha);

    tbody.appendChild(tr);
  });
}

function setupAudio() {
  const audio = document.getElementById("ramadanAudio");
  const btn = document.getElementById("playBtn");
  const greeting = document.getElementById("greetingText");

  // قائمة الأغاني (حط الملفات اللي عندك في فولدر audio)
  const playlist = [
    "audio/ahlan-ramadan1.mp3",
    "audio/ahlan-ramadan2.mp3",
    "audio/ahlan-ramadan3.mp3",
    "audio/ahlan-ramadan4.mp3",
    "audio/ahlan-ramadan5.mp3"
  ];

  let currentIndex = 0;
  let isPlaying = false;

  // تجهيز أول تراك
  if (playlist.length > 0) {
    audio.src = playlist[0];
  }

  // لما تخلص الأغنية الحالية شغل اللي بعدها تلقائيًا
  audio.addEventListener("ended", () => {
    currentIndex++;
    if (currentIndex >= playlist.length) {
      // خلصت كل الأغاني، نرجع لأول واحدة ونوقف
      currentIndex = 0;
      isPlaying = false;
      btn.textContent = 'اضغط هنا واستمع لـ "أهلاً رمضان"';
      greeting.textContent = "كل سنة وانت طيب، رمضان كريم 🌙";
      return;
    }

    audio.src = playlist[currentIndex];
    audio.play().catch((err) => {
      console.error("Audio play error:", err);
    });
  });

  btn.addEventListener("click", () => {
    if (!playlist.length) return;

    if (!isPlaying) {
      // لو أول تشغيل، تأكد إننا على أول تراك
      if (!audio.src) {
        currentIndex = 0;
        audio.src = playlist[currentIndex];
      }

      audio.play().then(() => {
        isPlaying = true;
        btn.textContent = "إيقاف قائمة الأغاني";
        greeting.textContent = "استمع لأنشودات رمضان 💚";
      }).catch((err) => {
        console.error("Audio play error:", err);
        greeting.textContent = "من فضلك فعِّل الصوت من المتصفح ثم اضغط الزر مرة أخرى.";
      });
    } else {
      // إيقاف وتشغيل من جديد من أول القائمة
      audio.pause();
      audio.currentTime = 0;
      isPlaying = false;
      currentIndex = 0;
      audio.src = playlist[currentIndex];
      btn.textContent = 'اضغط هنا واستمع لـ "أهلاً رمضان"';
      greeting.textContent = "كل سنة وانت طيب، رمضان كريم 🌙";
    }
  });
}

// بيانات السور (من API أو محلياً للسرعة)
const surahs = [
  {number: 1, name: "الفاتحة", englishName: "Al-Fatihah", ayahCount: 7},
  {number: 2, name: "البقرة", englishName: "Al-Baqarah", ayahCount: 286},
  // أضف الباقي أو احمله من API: https://api.alquran.cloud/v1/meta [web:1]
  // للاختصار، استخدم قائمة مختصرة أو حمل كاملة
];

async function loadQuran() {
  try {
    // جلب قائمة السور الكاملة (114 سورة)
    const metaRes = await fetch('https://api.alquran.cloud/v1/meta');
    const meta = await metaRes.json();
    const surahList = meta.data.surahs.references;  // كل السور [web:1]
    
    const surahsListEl = document.querySelector('.surahs-list');
    surahsListEl.innerHTML = '';
    
    // عرض كل الـ114 سورة (بدون slice)
    surahList.forEach((surah, index) => {
      const btn = document.createElement('button');
      btn.className = 'surah-btn';
      btn.textContent = `${surah.number}. ${surah.name}`;
      btn.onclick = () => loadSurah(surah.number);
      surahsListEl.appendChild(btn);
    });
    
    // تحميل أول سورة افتراضياً
    loadSurah(1);
    
    // تحسين التمرير الأفقي للقائمة الطويلة
    surahsListEl.scrollTo({ left: 0, behavior: 'smooth' });
  } catch (error) {
    console.error('خطأ في تحميل القرآن:', error);
  }

  // في نهاية loadQuran()
document.getElementById('surahSearch').addEventListener('input', (e) => {
  const search = e.target.value.toLowerCase();
  document.querySelectorAll('.surah-btn').forEach(btn => {
    const text = btn.textContent.toLowerCase();
    btn.style.display = text.includes(search) ? 'flex' : 'none';
  });
});

}


async function loadSurah(surahNumber) {
  try {
    // جلب السورة كاملة
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
    const data = await res.json();
    const surah = data.data;
    
    // تحديث الهيدر
    document.getElementById('surahName').textContent = surah.name;
    document.getElementById('surahInfo').textContent = `(${surah.number}:${surah.numberOfAyahs} آية)`;
    
    // ملء الآيات
    const scrollEl = document.getElementById('quranScroll');
    scrollEl.innerHTML = '';
    
    surah.ayahs.forEach((ayah, index) => {
      const ayahEl = document.createElement('div');
      ayahEl.className = 'ayah';
      ayahEl.innerHTML = `
        <span class="ayah-number">${ayah.numberInSurah}</span>
        <span>${ayah.text}</span>
        <button onclick="playAyah(${surah.number}, ${ayah.numberInSurah})" style="margin-top:8px; padding:4px 8px; background:rgba(34,197,94,0.2); border:none; border-radius:6px; color:#bbf7d0; cursor:pointer;">🔊</button>
      `;
      scrollEl.appendChild(ayahEl);
    });
    
    // تفعيل أول زر سورة
    document.querySelectorAll('.surah-btn').forEach(btn => btn.classList.remove('active'));
    event?.target?.classList.add('active');
    
    // تمرير سلس لأعلى
    scrollEl.scrollTop = 0;
  } catch (error) {
    console.error('خطأ في تحميل السورة:', error);
  }
}

let audioEnabled = false;




document.addEventListener("DOMContentLoaded", () => {
  fillPrayerTable();
  setupAudio();
  loadQuran();  // جديد
});



