"use client";

import { useEffect, useMemo, useState } from "react";

type Lang = "en" | "ml" | "hi" | "ta" | "kn";
type PracticeResult = { activity: string; correct: boolean; xp: number; at: string };

const T: Record<Lang, Record<string, string>> = {
  en: {
    home:"Home", tutor:"AI Tutor", practice:"Practice", progress:"Progress", profile:"Profile",
    greeting:"Good morning", subtitle:"Ready to make a little progress today?",
    next:"Your next activity", title:"Let's practice fractions.", desc:"Build your confidence with short, beginner-friendly fraction activities.",
    start:"Start practice", xp:"Total XP", streak:"Learning streak", accuracy:"Accuracy", badges:"Badges earned",
    choose:"Choose a language", practiceTitle:"Practice Zone", match:"Treasure Match Game", quiz:"Fraction Quick Quiz",
    question:"Question", correct:"Correct 🎉", incorrect:"Incorrect ❌", nextQuestion:"Next question",
    score:"Score", tutorTitle:"AI Tutor", tutorDesc:"Ask a fraction question or choose a common question below.",
    ask:"Ask a question...", send:"Ask", examples:"Common questions", noAnswer:"I can help with fractions. Try one of the questions below.",
    progressTitle:"Progress Dashboard", attempted:"Questions attempted", correctAnswers:"Correct answers",
    back:"Back to Home", simple:"Simplest form"
  },
  ml: {
    home:"ഹോം", tutor:"AI ട്യൂട്ടർ", practice:"പരിശീലനം", progress:"പുരോഗതി", profile:"പ്രൊഫൈൽ",
    greeting:"സുപ്രഭാതം", subtitle:"ഇന്ന് കുറച്ച് പുരോഗതി നേടാൻ തയ്യാറാണോ?",
    next:"അടുത്ത പ്രവർത്തനം", title:"ഭിന്നസംഖ്യകൾ പരിശീലിക്കാം.", desc:"തുടക്കക്കാർക്കായി തയ്യാറാക്കിയ ചെറിയ പ്രവർത്തനങ്ങളിലൂടെ ആത്മവിശ്വാസം നേടൂ.",
    start:"പരിശീലനം തുടങ്ങുക", xp:"ആകെ XP", streak:"പഠന തുടർച്ച", accuracy:"കൃത്യത", badges:"നേടിയ ബാഡ്ജുകൾ",
    choose:"ഭാഷ തിരഞ്ഞെടുക്കുക", practiceTitle:"പരിശീലന മേഖല", match:"ട്രഷർ മാച്ച് ഗെയിം", quiz:"ഫ്രാക്ഷൻ ക്വിക്ക് ക്വിസ്",
    question:"ചോദ്യം", correct:"ശരി 🎉", incorrect:"തെറ്റ് ❌", nextQuestion:"അടുത്ത ചോദ്യം",
    score:"സ്കോർ", tutorTitle:"AI ട്യൂട്ടർ", tutorDesc:"ഭിന്നസംഖ്യയെക്കുറിച്ച് ചോദിക്കൂ അല്ലെങ്കിൽ താഴെയുള്ള സാധാരണ ചോദ്യങ്ങൾ തിരഞ്ഞെടുക്കൂ.",
    ask:"ഒരു ചോദ്യം ചോദിക്കുക...", send:"ചോദിക്കുക", examples:"സാധാരണ ചോദ്യങ്ങൾ", noAnswer:"ഭിന്നസംഖ്യകളിൽ ഞാൻ സഹായിക്കാം. താഴെയുള്ള ചോദ്യങ്ങളിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ.",
    progressTitle:"പുരോഗതി ഡാഷ്ബോർഡ്", attempted:"ശ്രമിച്ച ചോദ്യങ്ങൾ", correctAnswers:"ശരിയായ ഉത്തരങ്ങൾ",
    back:"ഹോമിലേക്ക്", simple:"ലളിത രൂപം"
  },
  hi: {
    home:"होम", tutor:"AI ट्यूटर", practice:"अभ्यास", progress:"प्रगति", profile:"प्रोफ़ाइल",
    greeting:"सुप्रभात", subtitle:"आज थोड़ी प्रगति करने के लिए तैयार हैं?",
    next:"अगली गतिविधि", title:"भिन्नों का अभ्यास करें।", desc:"शुरुआती स्तर की छोटी गतिविधियों से अपना आत्मविश्वास बढ़ाएँ।",
    start:"अभ्यास शुरू करें", xp:"कुल XP", streak:"लर्निंग स्ट्रीक", accuracy:"सटीकता", badges:"बैज",
    choose:"भाषा चुनें", practiceTitle:"अभ्यास क्षेत्र", match:"ट्रेज़र मैच गेम", quiz:"फ्रैक्शन क्विक क्विज़",
    question:"प्रश्न", correct:"सही 🎉", incorrect:"गलत ❌", nextQuestion:"अगला प्रश्न",
    score:"स्कोर", tutorTitle:"AI ट्यूटर", tutorDesc:"भिन्नों के बारे में प्रश्न पूछें या नीचे दिए सामान्य प्रश्न चुनें।",
    ask:"प्रश्न पूछें...", send:"पूछें", examples:"सामान्य प्रश्न", noAnswer:"मैं भिन्नों में मदद कर सकता हूँ। नीचे कोई प्रश्न चुनें।",
    progressTitle:"प्रगति डैशबोर्ड", attempted:"किए गए प्रश्न", correctAnswers:"सही उत्तर",
    back:"होम पर जाएँ", simple:"सरल रूप"
  },
  ta: {
    home:"முகப்பு", tutor:"AI ஆசிரியர்", practice:"பயிற்சி", progress:"முன்னேற்றம்", profile:"சுயவிவரம்",
    greeting:"காலை வணக்கம்", subtitle:"இன்று சிறிது முன்னேற்றம் செய்ய தயாரா?",
    next:"அடுத்த செயல்பாடு", title:"பின்னங்களைப் பயிற்சி செய்வோம்.", desc:"தொடக்கநிலைக்கு ஏற்ற சிறிய செயல்பாடுகளால் நம்பிக்கையை வளர்த்துக்கொள்ளுங்கள்.",
    start:"பயிற்சியை தொடங்கு", xp:"மொத்த XP", streak:"கற்றல் தொடர்ச்சி", accuracy:"துல்லியம்", badges:"பெற்ற பதக்கங்கள்",
    choose:"மொழியைத் தேர்வு செய்க", practiceTitle:"பயிற்சி பகுதி", match:"Treasure Match Game", quiz:"Fraction Quick Quiz",
    question:"கேள்வி", correct:"சரி 🎉", incorrect:"தவறு ❌", nextQuestion:"அடுத்த கேள்வி",
    score:"மதிப்பெண்", tutorTitle:"AI ஆசிரியர்", tutorDesc:"பின்னங்களைப் பற்றி கேளுங்கள் அல்லது கீழே உள்ள பொதுவான கேள்வியைத் தேர்வு செய்யுங்கள்.",
    ask:"கேள்வி கேளுங்கள்...", send:"கேள்", examples:"பொதுவான கேள்விகள்", noAnswer:"பின்னங்களில் நான் உதவ முடியும். கீழே ஒரு கேள்வியைத் தேர்வு செய்யுங்கள்.",
    progressTitle:"முன்னேற்ற டாஷ்போர்டு", attempted:"முயற்சித்த கேள்விகள்", correctAnswers:"சரியான பதில்கள்",
    back:"முகப்புக்குத் திரும்பு", simple:"எளிய வடிவம்"
  },
  kn: {
    home:"ಮುಖಪುಟ", tutor:"AI ಟ್ಯೂಟರ್", practice:"ಅಭ್ಯಾಸ", progress:"ಪ್ರಗತಿ", profile:"ಪ್ರೊಫೈಲ್",
    greeting:"ಶುಭೋದಯ", subtitle:"ಇಂದು ಸ್ವಲ್ಪ ಪ್ರಗತಿ ಮಾಡಲು ಸಿದ್ಧವೇ?",
    next:"ಮುಂದಿನ ಚಟುವಟಿಕೆ", title:"ಭಿನ್ನರಾಶಿಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡೋಣ.", desc:"ಆರಂಭಿಕರಿಗೆ ಸೂಕ್ತವಾದ ಸಣ್ಣ ಚಟುವಟಿಕೆಗಳಿಂದ ಆತ್ಮವಿಶ್ವಾಸ ಬೆಳೆಸಿಕೊಳ್ಳಿ.",
    start:"ಅಭ್ಯಾಸ ಆರಂಭಿಸಿ", xp:"ಒಟ್ಟು XP", streak:"ಕಲಿಕೆಯ ಸರಣಿ", accuracy:"ನಿಖರತೆ", badges:"ಗಳಿಸಿದ ಬ್ಯಾಡ್ಜ್‌ಗಳು",
    choose:"ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", practiceTitle:"ಅಭ್ಯಾಸ ವಲಯ", match:"Treasure Match Game", quiz:"Fraction Quick Quiz",
    question:"ಪ್ರಶ್ನೆ", correct:"ಸರಿಯಾಗಿದೆ 🎉", incorrect:"ತಪ್ಪಾಗಿದೆ ❌", nextQuestion:"ಮುಂದಿನ ಪ್ರಶ್ನೆ",
    score:"ಸ್ಕೋರ್", tutorTitle:"AI ಟ್ಯೂಟರ್", tutorDesc:"ಭಿನ್ನರಾಶಿಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಕೆಳಗಿನ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆ ಆಯ್ಕೆಮಾಡಿ.",
    ask:"ಪ್ರಶ್ನೆ ಕೇಳಿ...", send:"ಕೇಳಿ", examples:"ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು", noAnswer:"ನಾನು ಭಿನ್ನರಾಶಿಗಳಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು. ಕೆಳಗಿನ ಪ್ರಶ್ನೆ ಆಯ್ಕೆಮಾಡಿ.",
    progressTitle:"ಪ್ರಗತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", attempted:"ಪ್ರಯತ್ನಿಸಿದ ಪ್ರಶ್ನೆಗಳು", correctAnswers:"ಸರಿಯಾದ ಉತ್ತರಗಳು",
    back:"ಮುಖಪುಟಕ್ಕೆ", simple:"ಸರಳ ರೂಪ"
  }
};

const matchQuestions = [
  { q:"Find the matching fraction for 4/8.", options:["1/2","2/3","3/4"], answer:"1/2" },
  { q:"Find the matching fraction for 6/9.", options:["2/3","3/4","1/3"], answer:"2/3" },
  { q:"Find the matching fraction for 8/12.", options:["3/4","2/3","4/5"], answer:"2/3" },
  { q:"Find the matching fraction for 10/15.", options:["1/2","2/3","3/5"], answer:"2/3" },
  { q:"Find the matching fraction for 9/12.", options:["3/4","2/3","4/5"], answer:"3/4" },
  { q:"Find the matching fraction for 12/16.", options:["3/4","1/2","2/5"], answer:"3/4" },
];

const quizQuestions = [
  { q:"Which fraction is greater: 1/2 or 1/4?", options:["1/2","1/4","They are equal"], answer:"1/2" },
  { q:"What is 1/2 + 1/2?", options:["1","1/2","2"], answer:"1" },
  { q:"Which fraction represents 3 out of 4?", options:["3/4","4/3","1/4"], answer:"3/4" },
  { q:"Which is the smallest?", options:["1/2","1/3","1/4"], answer:"1/4" },
  { q:"What is 2/4 in simplest form?", options:["1/2","2/3","1/4"], answer:"1/2" },
  { q:"Which fraction is equal to 2/5?", options:["4/10","3/10","5/10"], answer:"4/10" },
];

function loadResults(): PracticeResult[] {
  try { return JSON.parse(localStorage.getItem("growvia-results") || "[]"); } catch { return []; }
}

function saveResult(result: PracticeResult) {
  const next = [...loadResults(), result];
  localStorage.setItem("growvia-results", JSON.stringify(next));
  window.dispatchEvent(new Event("growvia-results"));
}

function tutorAnswer(text: string) {
  const s = text.toLowerCase().replace(/\s+/g, " ").trim();
  if (s.includes("what is a fraction") || s.includes("fraction meaning")) return "A fraction shows a part of a whole. It has a numerator on top and a denominator on the bottom. For example, 3/4 means 3 out of 4 equal parts.";
  if (s.includes("numerator")) return "The numerator is the top number. It tells you how many parts you have.";
  if (s.includes("denominator")) return "The denominator is the bottom number. It tells you how many equal parts make the whole.";
  if (s.includes("simpl") || s.includes("lowest form")) return "To simplify a fraction, divide the numerator and denominator by their greatest common factor. For example, 4/8 becomes 1/2.";
  if (s.includes("greater") || s.includes("compare")) return "To compare fractions, you can use a common denominator. For example, 1/2 = 2/4, so 1/2 is greater than 1/4.";
  if (s.includes("add") && s.includes("1/2")) return "For 1/2 + 1/2, the denominators are already the same. Add the numerators: 1 + 1 = 2, so 2/2 = 1.";
  if (s.includes("subtract")) return "When denominators are the same, subtract the numerators and keep the denominator. Example: 3/5 − 1/5 = 2/5.";
  return "I can help with fractions, equivalent fractions, simplifying, comparing, adding, and subtracting. Try one of the common questions below.";
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [view, setView] = useState<"home"|"practice"|"progress"|"tutor">("home");
  const [activity, setActivity] = useState<"match"|"quiz">("match");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string|null>(null);
  const [results, setResults] = useState<PracticeResult[]>([]);
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const t = T[lang];

  useEffect(() => {
    const refresh = () => setResults(loadResults());
    refresh();
    window.addEventListener("growvia-results", refresh);
    return () => window.removeEventListener("growvia-results", refresh);
  }, []);

  const questions = activity === "match" ? matchQuestions : quizQuestions;
  const current = questions[index % questions.length];
  const attempted = results.length;
  const correct = results.filter(r => r.correct).length;
  const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
  const xp = results.reduce((n,r) => n + r.xp, 0);
  const streak = results.length ? 1 : 0;

  const choose = (option: string) => {
    if (selected) return;
    setSelected(option);
    const isCorrect = option === current.answer;
    saveResult({ activity, correct:isCorrect, xp:isCorrect ? 10 : 2, at:new Date().toISOString() });
    setResults(loadResults());
  };

  const next = () => {
    setIndex(i => (i + 1) % questions.length);
    setSelected(null);
  };

  const nav = [
    ["home", t.home], ["tutor", t.tutor], ["practice", t.practice], ["progress", t.progress]
  ] as const;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>g</span> growvia</div>
        <div className="learner"><b>AM</b><div><small>Learning as</small><strong>gouri</strong></div><span>⌄</span></div>
        <nav>{nav.map(([key,label]) =>
          <button key={key} className={view===key ? "active" : ""} onClick={()=>setView(key)}>{label}</button>
        )}</nav>
        <div className="streak">✦ <b>{streak} day streak</b><small>Keep going!</small></div>
        <div className="help">? &nbsp; Help center</div>
      </aside>

      <main>
        <header>
          <span>Workspace</span><b>/</b><strong>{view === "home" ? t.home : view === "tutor" ? t.tutor : view === "practice" ? t.practice : t.progress}</strong>
          <select value={lang} onChange={e=>setLang(e.target.value as Lang)}>
            <option value="en">English</option><option value="ml">മലയാളം</option><option value="hi">हिन्दी</option><option value="ta">தமிழ்</option><option value="kn">ಕನ್ನಡ</option>
          </select>
        </header>

        {view === "home" && <section className="content">
          <div className="topline"><div><div className="date">TUESDAY, OCTOBER 24</div><h1>{t.greeting}, gouri<span>.</span></h1><p>{t.subtitle}</p></div><div className="level"><b>1</b><div><small>Current level</small><strong>Fraction Explorer</strong></div></div></div>
          <div className="hero"><div><label>{t.next}</label><h2>{t.title}</h2><p>{t.desc}</p><button onClick={()=>setView("practice")}>{t.start} →</button></div><div className="scene"><div className="sun"/><div className="robot">◉ ◉<br/><span>⌣</span></div></div></div>
          <div className="stats">
            <Stat value={xp} label={t.xp}/><Stat value={`${streak} days`} label={t.streak}/><Stat value={`${accuracy}%`} label={t.accuracy}/><Stat value={Math.floor(correct/10)} label={t.badges}/>
          </div>
        </section>}

        {view === "practice" && <section className="content">
          <h1>{t.practiceTitle}</h1><p>{t.desc}</p>
          <div className="tabs"><button className={activity==="match"?"tab activeTab":"tab"} onClick={()=>{setActivity("match");setIndex(0);setSelected(null)}}>{t.match}</button><button className={activity==="quiz"?"tab activeTab":"tab"} onClick={()=>{setActivity("quiz");setIndex(0);setSelected(null)}}>{t.quiz}</button></div>
          <div className="questionCard"><div className="qmeta">{t.question} {index+1} / {questions.length} · {t.score}: {results.filter(r=>r.activity===activity&&r.correct).length}</div><h2>{current.q}</h2><div className="options">{current.options.map((o,i)=><button key={o} className={selected ? (o===current.answer ? "option right" : o===selected ? "option wrong" : "option") : "option"} onClick={()=>choose(o)}><b>{String.fromCharCode(65+i)}.</b>{o}</button>)}</div>{selected && <div className={selected===current.answer?"feedback good":"feedback bad"}>{selected===current.answer ? t.correct : `${t.incorrect} ${current.answer}`}</div>}<button className="next" disabled={!selected} onClick={next}>{t.nextQuestion} →</button></div>
        </section>}

        {view === "progress" && <section className="content">
          <h1>{t.progressTitle}</h1><p>{t.subtitle}</p>
          <div className="progressGrid"><Stat value={xp} label={t.xp}/><Stat value={attempted} label={t.attempted}/><Stat value={correct} label={t.correctAnswers}/><Stat value={`${accuracy}%`} label={t.accuracy}/></div>
          <div className="history"><h2>Practice history</h2>{results.slice().reverse().slice(0,12).map((r,i)=><div className="historyRow" key={i}><span>{r.activity==="match"?t.match:t.quiz}</span><b>{r.correct?"✓":"×"}</b><small>{r.xp} XP</small></div>)}{!results.length && <p>No practice completed yet.</p>}</div>
        </section>}

        {view === "tutor" && <section className="content">
          <h1>{t.tutorTitle}</h1><p>{t.tutorDesc}</p>
          <div className="tutorCard"><div className="chatAnswer">{answer || t.noAnswer}</div><div className="askRow"><input value={input} onChange={e=>setInput(e.target.value)} placeholder={t.ask} onKeyDown={e=>e.key==="Enter"&&(setAnswer(tutorAnswer(input)),setInput(""))}/><button onClick={()=>{setAnswer(tutorAnswer(input));setInput("")}}>{t.send}</button></div>
          <h3>{t.examples}</h3><div className="chips">{["What is a fraction?","What is the numerator?","What is the denominator?","How do I simplify 4/8?","Which fraction is greater?","How do I add fractions?","How do I subtract fractions?"].map(q=><button key={q} onClick={()=>setAnswer(tutorAnswer(q))}>{q}</button>)}</div></div>
        </section>}
      </main>
    </div>
  );
}

function Stat({value,label}:{value:string|number,label:string}) {
  return <div className="stat"><div className="statIcon">✦</div><div><strong>{value}</strong><small>{label}</small></div></div>
}
