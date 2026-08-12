// Wortkarten seed data — Goethe-style A1/A2 word list.
// Add more entries in this same shape via the in-app "Add word" form (they're saved to localStorage).
const WORDS = [
  // ===== NOUNS =====
  { id:'n1', ipa:'haʊs', type:'noun', level:'A1', theme:'Zuhause', article:'das', singular:'Haus', plural:'Häuser', meaning:'house', meaning_fa:'خانه', example_de:'Das Haus ist groß.', example_en:'The house is big.', example_fa:'خانه بزرگ است.' },
  { id:'n2', ipa:'ˈmʊtɐ', type:'noun', level:'A1', theme:'Familie', article:'die', singular:'Mutter', plural:'Mütter', meaning:'mother', meaning_fa:'مادر', example_de:'Meine Mutter kocht gern.', example_en:'My mother likes to cook.', example_fa:'مادرم با علاقه آشپزی می‌کند.' },
  { id:'n3', ipa:'ˈfaːtɐ', type:'noun', level:'A1', theme:'Familie', article:'der', singular:'Vater', plural:'Väter', meaning:'father', meaning_fa:'پدر', example_de:'Mein Vater arbeitet viel.', example_en:'My father works a lot.', example_fa:'پدرم زیاد کار می‌کند.' },
  { id:'n4', ipa:'kɪnt', type:'noun', level:'A1', theme:'Familie', article:'das', singular:'Kind', plural:'Kinder', meaning:'child', meaning_fa:'بچه', example_de:'Das Kind spielt im Garten.', example_en:'The child plays in the garden.', example_fa:'بچه در باغ بازی می‌کند.' },
  { id:'n5', ipa:'ʃtuˈdɛnt', type:'noun', level:'A2', theme:'Arbeit & Schule', article:'der', singular:'Student', plural:'Studenten', genitive:'Studenten', feminine:{article:'die', singular:'Studentin', plural:'Studentinnen'}, meaning:'student', meaning_fa:'دانشجو', grammar_fa:'این اسم جزو «اسم‌های ضعیف» (schwache Maskulina) است: در حالت‌های Akkusativ، Dativ و Genitiv مفرد، پسوند -en می‌گیرد (den/dem/des Studenten).', example_de:'Der Student lernt Deutsch.', example_en:'The student learns German.', example_fa:'دانشجو آلمانی یاد می‌گیرد.' },
  { id:'n6', ipa:'ˈnaːmə', type:'noun', level:'A1', theme:'Familie', article:'der', singular:'Name', plural:'Namen', genitive:'Namens', meaning:'name', meaning_fa:'اسم', grammar_fa:'Name هم یک اسم ضعیف است؛ در حالت‌های غیرفاعلی مفرد به‌صورت Namen صرف می‌شود (Genitiv: des Namens).', example_de:'Wie ist dein Name?', example_en:'What is your name?', example_fa:'اسم تو چیست؟' },
  { id:'n7', ipa:'broːt', type:'noun', level:'A1', theme:'Essen & Trinken', article:'das', singular:'Brot', plural:'Brote', meaning:'bread', meaning_fa:'نان', example_de:'Ich esse Brot zum Frühstück.', example_en:'I eat bread for breakfast.', example_fa:'من صبحانه نان می‌خورم.' },
  { id:'n8', ipa:'mɪlç', type:'noun', level:'A1', theme:'Essen & Trinken', article:'die', singular:'Milch', plural:null, meaning:'milk', meaning_fa:'شیر', grammar_fa:'اسم غیرقابل‌شمارش است و معمولاً جمع ندارد.', example_de:'Die Milch ist kalt.', example_en:'The milk is cold.', example_fa:'شیر سرد است.' },
  { id:'n9', ipa:'ˈapfl̩', type:'noun', level:'A1', theme:'Essen & Trinken', article:'der', singular:'Apfel', plural:'Äpfel', meaning:'apple', meaning_fa:'سیب', example_de:'Der Apfel ist rot.', example_en:'The apple is red.', example_fa:'سیب قرمز است.' },
  { id:'n10', ipa:'ˈvasɐ', type:'noun', level:'A1', theme:'Essen & Trinken', article:'das', singular:'Wasser', plural:null, meaning:'water', meaning_fa:'آب', grammar_fa:'در معنای عمومی غیرقابل‌شمارش است و جمع ندارد؛ فقط در معنای خاص (مثل انواع آب معدنی) جمع Wässer دارد.', example_de:'Ich trinke Wasser.', example_en:'I drink water.', example_fa:'من آب می‌نوشم.' },
  { id:'n11', ipa:'tɪʃ', type:'noun', level:'A1', theme:'Zuhause', article:'der', singular:'Tisch', plural:'Tische', meaning:'table', meaning_fa:'میز', example_de:'Das Buch liegt auf dem Tisch.', example_en:'The book lies on the table.', example_fa:'کتاب روی میز است.' },
  { id:'n12', ipa:'buːx', type:'noun', level:'A1', theme:'Zuhause', article:'das', singular:'Buch', plural:'Bücher', meaning:'book', meaning_fa:'کتاب', example_de:'Das Buch ist interessant.', example_en:'The book is interesting.', example_fa:'کتاب جالب است.' },
  { id:'n13', ipa:'tyːɐ̯', type:'noun', level:'A1', theme:'Zuhause', article:'die', singular:'Tür', plural:'Türen', meaning:'door', meaning_fa:'در', example_de:'Die Tür ist offen.', example_en:'The door is open.', example_fa:'در باز است.' },
  { id:'n14', ipa:'ˈfɛnstɐ', type:'noun', level:'A1', theme:'Zuhause', article:'das', singular:'Fenster', plural:'Fenster', meaning:'window', meaning_fa:'پنجره', example_de:'Das Fenster ist klein.', example_en:'The window is small.', example_fa:'پنجره کوچک است.' },
  { id:'n15', ipa:'taːk', type:'noun', level:'A1', theme:'Zeit & Alltag', article:'der', singular:'Tag', plural:'Tage', meaning:'day', meaning_fa:'روز', example_de:'Heute ist ein schöner Tag.', example_en:'Today is a beautiful day.', example_fa:'امروز روز زیبایی است.' },
  { id:'n16', ipa:'tsaɪt', type:'noun', level:'A1', theme:'Zeit & Alltag', article:'die', singular:'Zeit', plural:'Zeiten', meaning:'time', meaning_fa:'زمان', example_de:'Ich habe keine Zeit.', example_en:'I have no time.', example_fa:'من وقت ندارم.' },
  { id:'n17', ipa:'ˈvɔxə', type:'noun', level:'A1', theme:'Zeit & Alltag', article:'die', singular:'Woche', plural:'Wochen', meaning:'week', meaning_fa:'هفته', example_de:'Die Woche hat sieben Tage.', example_en:'The week has seven days.', example_fa:'هفته هفت روز دارد.' },
  { id:'n18', ipa:'ˈaʊto', type:'noun', level:'A1', theme:'Reisen & Verkehr', article:'das', singular:'Auto', plural:'Autos', meaning:'car', meaning_fa:'ماشین', example_de:'Das Auto ist neu.', example_en:'The car is new.', example_fa:'ماشین جدید است.' },
  { id:'n19', ipa:'tsuːk', type:'noun', level:'A1', theme:'Reisen & Verkehr', article:'der', singular:'Zug', plural:'Züge', meaning:'train', meaning_fa:'قطار', example_de:'Der Zug fährt um acht Uhr.', example_en:'The train leaves at eight o\u2019clock.', example_fa:'قطار ساعت هشت حرکت می‌کند.' },
  { id:'n20', ipa:'ʃtat', type:'noun', level:'A1', theme:'Reisen & Verkehr', article:'die', singular:'Stadt', plural:'Städte', meaning:'city', meaning_fa:'شهر', example_de:'Die Stadt ist sehr alt.', example_en:'The city is very old.', example_fa:'شهر خیلی قدیمی است.' },
  { id:'n21', ipa:'ˈarbaɪt', type:'noun', level:'A1', theme:'Arbeit & Schule', article:'die', singular:'Arbeit', plural:'Arbeiten', meaning:'work', meaning_fa:'کار', example_de:'Die Arbeit macht Spaß.', example_en:'The work is fun.', example_fa:'کار لذت‌بخش است.' },
  { id:'n22', ipa:'ˈʃuːlə', type:'noun', level:'A1', theme:'Arbeit & Schule', article:'die', singular:'Schule', plural:'Schulen', meaning:'school', meaning_fa:'مدرسه', example_de:'Die Schule beginnt um acht.', example_en:'School starts at eight.', example_fa:'مدرسه ساعت هشت شروع می‌شود.' },
  { id:'n23', ipa:'frɔʏnt', type:'noun', level:'A1', theme:'Familie', article:'der', singular:'Freund', plural:'Freunde', feminine:{article:'die', singular:'Freundin', plural:'Freundinnen'}, meaning:'friend', meaning_fa:'دوست', example_de:'Mein Freund heißt Paul.', example_en:'My friend is called Paul.', example_fa:'اسم دوستم پاول است.' },
  { id:'n24', ipa:'hɛrts', type:'noun', level:'A2', theme:'Körper & Gefühle', article:'das', singular:'Herz', plural:'Herzen', genitive:'Herzens', meaning:'heart', meaning_fa:'قلب', grammar_fa:'Herz با اینکه خنثی (das) است، در Dativ و Genitiv مثل اسم‌های ضعیف پسوند می‌گیرد: dem Herzen، des Herzens.', example_de:'Das Herz schlägt schnell.', example_en:'The heart beats fast.', example_fa:'قلب تند می‌زند.' },
  { id:'n25', ipa:'hant', type:'noun', level:'A1', theme:'Körper & Gefühle', article:'die', singular:'Hand', plural:'Hände', meaning:'hand', meaning_fa:'دست', example_de:'Die Hand ist klein.', example_en:'The hand is small.', example_fa:'دست کوچک است.' },

  // ===== VERBS =====
  { id:'v1', ipa:'ˈɡeːən', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'gehen', separable:false,
    meanings:[
      {sense:'to go / to walk', sense_fa:'رفتن / راه رفتن', example_de:'Ich gehe nach Hause.', example_en:'I go home.', example_fa:'من به خانه می‌روم.'},
      {sense:'to leave', sense_fa:'ترک کردن', example_de:'Ich gehe jetzt.', example_en:'I\u2019m leaving now.', example_fa:'من الان می‌روم.'},
      {sense:'to be doing (how are you)', sense_fa:'حال داشتن', pattern:'es geht jdm. (Dat.)', example_de:'Wie geht es dir?', example_en:'How are you?', example_fa:'حالت چطور است؟'},
      {sense:'to work / function', sense_fa:'کار کردن / عملی بودن', example_de:'Das geht nicht.', example_en:'That doesn\u2019t work.', example_fa:'این ممکن نیست.'}
    ],
    intransitive:{present3:'geht', past:'ging', perfect:'ist gegangen'} },
  { id:'v2', ipa:'ˈhaːbn̩', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'haben', separable:false, grammar_fa:'علاوه بر معنای اصلی «داشتن»، haben فعل کمکی زمان Perfekt برای اکثر افعال است.',
    meanings:[
      {sense:'to have / to own', sense_fa:'داشتن', pattern:'+ Akk.', example_de:'Ich habe ein Auto.', example_en:'I have a car.', example_fa:'من یک ماشین دارم.'},
      {sense:'to feel (a state)', sense_fa:'احساس کردن', pattern:'+ Akk. (z. B. Hunger, Durst)', example_de:'Ich habe Hunger.', example_en:'I am hungry.', example_fa:'من گرسنه‌ام.'},
      {sense:'to need to (have to)', sense_fa:'باید انجام دادن', pattern:'+ Akk. + zu + Infinitiv', example_de:'Ich habe viel zu tun.', example_en:'I have a lot to do.', example_fa:'من کارهای زیادی دارم.'}
    ],
    transitive:{present3:'hat', past:'hatte', perfect:'hat gehabt'} },
  { id:'v3', ipa:'zaɪn', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'sein', separable:false, grammar_fa:'sein هم فعل اصلی «بودن» است و هم فعل کمکی Perfekt برای افعال حرکتی یا تغییر حالت (مثل gehen، kommen، fahren، aufstehen).',
    meanings:[
      {sense:'to be (identity/state)', sense_fa:'بودن', example_de:'Ich bin müde.', example_en:'I am tired.', example_fa:'من خسته‌ام.'},
      {sense:'to be (location)', sense_fa:'بودن (مکان)', example_de:'Ich bin zu Hause.', example_en:'I am at home.', example_fa:'من خانه‌ام.'},
      {sense:'to exist', sense_fa:'وجود داشتن', example_de:'Es gibt viele Häuser hier. Sie sind alt.', example_en:'There are many houses here. They are old.', example_fa:'اینجا خانه‌های زیادی وجود دارد. آن‌ها قدیمی هستند.'}
    ],
    intransitive:{present3:'ist', past:'war', perfect:'ist gewesen'} },
  { id:'v4', ipa:'ˈmaxn̩', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'machen', separable:false,
    meanings:[
      {sense:'to do', sense_fa:'انجام دادن', pattern:'+ Akk.', example_de:'Was machst du?', example_en:'What are you doing?', example_fa:'چه کار می‌کنی؟'},
      {sense:'to make', sense_fa:'درست کردن', pattern:'+ Akk.', example_de:'Ich mache das Essen.', example_en:'I make the food.', example_fa:'من غذا درست می‌کنم.'},
      {sense:'to cause (a feeling)', sense_fa:'باعث شدن', pattern:'jdn. (Akk.) + Adjektiv', example_de:'Das macht mich froh.', example_en:'That makes me happy.', example_fa:'این من را خوشحال می‌کند.'}
    ],
    transitive:{present3:'macht', past:'machte', perfect:'hat gemacht'} },
  { id:'v5', ipa:'ˈkɔmən', type:'verb', level:'A1', theme:'Reisen & Verkehr', infinitive:'kommen', separable:false,
    meanings:[
      {sense:'to come', sense_fa:'آمدن', pattern:'kommen aus + Dat.', example_de:'Ich komme aus Berlin.', example_en:'I come from Berlin.', example_fa:'من اهل برلین هستم.'},
      {sense:'to arrive', sense_fa:'رسیدن', example_de:'Der Zug kommt um neun.', example_en:'The train arrives at nine.', example_fa:'قطار ساعت نه می‌رسد.'}
    ],
    intransitive:{present3:'kommt', past:'kam', perfect:'ist gekommen'} },
  { id:'v6', ipa:'ˈzeːən', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'sehen', separable:false,
    meanings:[
      {sense:'to see', sense_fa:'دیدن', pattern:'+ Akk.', example_de:'Ich sehe einen Vogel.', example_en:'I see a bird.', example_fa:'من یک پرنده می‌بینم.'},
      {sense:'to understand / realize', sense_fa:'فهمیدن', pattern:'+ Akk.', example_de:'Ich sehe das Problem.', example_en:'I see the problem.', example_fa:'من مشکل را می‌فهمم.'}
    ],
    transitive:{present3:'sieht', past:'sah', perfect:'hat gesehen'} },
  { id:'v7', ipa:'ˈʃprɛçn̩', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'sprechen', separable:false,
    meanings:[
      {sense:'to speak (a language)', sense_fa:'صحبت کردن', pattern:'+ Akk.', example_de:'Ich spreche Deutsch.', example_en:'I speak German.', example_fa:'من آلمانی صحبت می‌کنم.'},
      {sense:'to talk / converse (with sb. about sth.)', sense_fa:'گفتگو کردن (با کسی درباره‌ی چیزی)', pattern:'<b>mit</b> jdm./etwas (Dat.) · <b>über</b> jdn./etwas (Akk.)', prepGroups:['mit + Dat.','über + Akk.'], example_de:'Wir sprechen mit dem Lehrer über die Arbeit.', example_en:'We talk with the teacher about the work.', example_fa:'ما با معلم درباره‌ی کار صحبت می‌کنیم.'}
    ],
    transitive:{present3:'spricht', past:'sprach', perfect:'hat gesprochen'} },
  { id:'v8', ipa:'ˈɛsn̩', type:'verb', level:'A1', theme:'Essen & Trinken', infinitive:'essen', separable:false,
    meanings:[
      {sense:'to eat', sense_fa:'خوردن', pattern:'+ Akk.', example_de:'Ich esse einen Apfel.', example_en:'I eat an apple.', example_fa:'من یک سیب می‌خورم.'}
    ],
    transitive:{present3:'isst', past:'aß', perfect:'hat gegessen'} },
  { id:'v9', ipa:'ˈtrɪŋkn̩', type:'verb', level:'A1', theme:'Essen & Trinken', infinitive:'trinken', separable:false,
    meanings:[
      {sense:'to drink', sense_fa:'نوشیدن', pattern:'+ Akk.', example_de:'Ich trinke Wasser.', example_en:'I drink water.', example_fa:'من آب می‌نوشم.'}
    ],
    transitive:{present3:'trinkt', past:'trank', perfect:'hat getrunken'} },
  { id:'v10', ipa:'ˈlɛrnən', type:'verb', level:'A1', theme:'Arbeit & Schule', infinitive:'lernen', separable:false,
    meanings:[
      {sense:'to learn / study', sense_fa:'یاد گرفتن', pattern:'+ Akk.', example_de:'Ich lerne Deutsch.', example_en:'I learn German.', example_fa:'من آلمانی یاد می‌گیرم.'}
    ],
    transitive:{present3:'lernt', past:'lernte', perfect:'hat gelernt'} },
  { id:'v11', ipa:'ˈarbaɪtn̩', type:'verb', level:'A1', theme:'Arbeit & Schule', infinitive:'arbeiten', separable:false,
    meanings:[
      {sense:'to work', sense_fa:'کار کردن', pattern:'(intransitiv, kein Akk.-Objekt)', example_de:'Ich arbeite in Berlin.', example_en:'I work in Berlin.', example_fa:'من در برلین کار می‌کنم.'}
    ],
    intransitive:{present3:'arbeitet', past:'arbeitete', perfect:'hat gearbeitet'} },
  { id:'v12', ipa:'ˈvoːnən', type:'verb', level:'A1', theme:'Arbeit & Schule', infinitive:'wohnen', separable:false,
    meanings:[
      {sense:'to live / reside', sense_fa:'زندگی کردن', pattern:'wohnen in + Dat.', example_de:'Ich wohne in Hamburg.', example_en:'I live in Hamburg.', example_fa:'من در هامبورگ زندگی می‌کنم.'}
    ],
    intransitive:{present3:'wohnt', past:'wohnte', perfect:'hat gewohnt'} },
  { id:'v13', ipa:'ˈaʊfʃteːən', type:'verb', level:'A2', theme:'Zeit & Alltag', infinitive:'aufstehen', separable:true, prefix:'auf', grammar_fa:'در جمله‌ی اصلی، پیشوند جداشونده (auf) به انتهای جمله می‌رود: «Ich stehe früh auf.»، نه «Ich aufstehe früh.»',
    meanings:[
      {sense:'to get up (out of bed)', sense_fa:'از خواب بیدار شدن', example_de:'Ich stehe um sieben Uhr auf.', example_en:'I get up at seven o\u2019clock.', example_fa:'من ساعت هفت بیدار می‌شوم.'},
      {sense:'to stand up (from a seat)', sense_fa:'از جا بلند شدن', example_de:'Er steht vom Stuhl auf.', example_en:'He stands up from the chair.', example_fa:'او از صندلی بلند می‌شود.'}
    ],
    intransitive:{present3:'steht auf', past:'stand auf', perfect:'ist aufgestanden'} },
  { id:'v14', ipa:'ˈaɪnkaʊfn̩', type:'verb', level:'A2', theme:'Essen & Trinken', infinitive:'einkaufen', separable:true, prefix:'ein', grammar_fa:'مثل همه‌ی افعال جداشونده، پیشوند (ein) در جمله‌ی اصلی به انتهای جمله می‌رود: «Ich kaufe Obst ein.»',
    meanings:[
      {sense:'to shop / buy groceries', sense_fa:'خرید کردن', pattern:'+ Akk. (optional)', example_de:'Ich kaufe Obst ein.', example_en:'I buy fruit.', example_fa:'من میوه می‌خرم.'}
    ],
    transitive:{present3:'kauft ein', past:'kaufte ein', perfect:'hat eingekauft'} },
  { id:'v15', ipa:'ˈfaːrən', type:'verb', level:'A1', theme:'Reisen & Verkehr', infinitive:'fahren', separable:false, grammar_fa:'fahren بسته به لازم یا متعدی بودن، فعل کمکی متفاوتی در Perfekt می‌گیرد: بدون مفعول ← sein (ist gefahren)؛ با مفعول مستقیم ← haben (hat gefahren).',
    meanings:[
      {sense:'to drive / travel (by vehicle)', sense_fa:'رفتن (با وسیله نقلیه)', pattern:'(intransitiv, mit sein)', example_de:'Ich fahre nach Berlin.', example_en:'I travel to Berlin.', example_fa:'من به برلین می‌روم.'},
      {sense:'to drive (a vehicle)', sense_fa:'رانندگی کردن', pattern:'+ Akk. (mit haben)', example_de:'Ich fahre das Auto.', example_en:'I drive the car.', example_fa:'من ماشین را می‌رانم.'}
    ],
    intransitive:{present3:'fährt', past:'fuhr', perfect:'ist gefahren'},
    transitive:{present3:'fährt', past:'fuhr', perfect:'hat gefahren'} },
  { id:'v16', ipa:'ˈʃpiːlən', type:'verb', level:'A1', theme:'Freizeit', infinitive:'spielen', separable:false,
    meanings:[
      {sense:'to play', sense_fa:'بازی کردن', pattern:'(intransitiv); + Akk. möglich (z. B. Fußball spielen)', example_de:'Das Kind spielt im Garten.', example_en:'The child plays in the garden.', example_fa:'بچه در باغ بازی می‌کند.'}
    ],
    intransitive:{present3:'spielt', past:'spielte', perfect:'hat gespielt'} },

  { id:'v17', ipa:'ˈʃteːən', type:'verb', level:'A1', theme:'Alltagsverben', infinitive:'stehen', separable:false,
    meanings:[
      {sense:'to stand', sense_fa:'ایستادن', pattern:'(intransitiv)', example_de:'Das Auto steht vor dem Haus.', example_en:'The car stands in front of the house.', example_fa:'ماشین جلوی خانه ایستاده است.'}
    ],
    intransitive:{present3:'steht', past:'stand', perfect:'hat gestanden'} },
  { id:'v18', ipa:'ˈkaʊfn̩', type:'verb', level:'A1', theme:'Essen & Trinken', infinitive:'kaufen', separable:false,
    meanings:[
      {sense:'to buy', sense_fa:'خریدن', pattern:'+ Akk.', example_de:'Ich kaufe ein Buch.', example_en:'I buy a book.', example_fa:'من یک کتاب می‌خرم.'}
    ],
    transitive:{present3:'kauft', past:'kaufte', perfect:'hat gekauft'} },
  { id:'v19', ipa:'ˈaʊsˌzeːən', type:'verb', level:'A2', theme:'Körper & Gefühle', infinitive:'aussehen', separable:true, prefix:'aus',
    grammar_fa:'aussehen هم‌ریشه‌ی sehen است؛ پیشوند جداشونده (aus) در جمله‌ی اصلی به انتها می‌رود: «Du siehst müde aus.»',
    meanings:[
      {sense:'to look / appear (visually)', sense_fa:'به‌نظر رسیدن (از لحاظ ظاهری)', pattern:'+ Adjektiv (z. B. gut aussehen)', example_de:'Du siehst müde aus.', example_en:'You look tired.', example_fa:'تو خسته به‌نظر می‌رسی.'}
    ],
    intransitive:{present3:'sieht aus', past:'sah aus', perfect:'hat ausgesehen'} },
  { id:'v20', ipa:'ˈanˌzeːən', type:'verb', level:'A2', theme:'Freizeit', infinitive:'ansehen', separable:true, prefix:'an',
    grammar_fa:'ansehen هم‌ریشه‌ی sehen است؛ پیشوند جداشونده (an) در جمله‌ی اصلی به انتها می‌رود: «Ich sehe mir einen Film an.»',
    meanings:[
      {sense:'to look at / watch', sense_fa:'نگاه کردن به / تماشا کردن', pattern:'+ Akk. (sich (Dat.) etwas ansehen)', example_de:'Ich sehe mir einen Film an.', example_en:'I\u2019m watching a movie.', example_fa:'من دارم یک فیلم تماشا می‌کنم.'}
    ],
    transitive:{present3:'sieht an', past:'sah an', perfect:'hat angesehen'} },

  // --- Verben mit festen Präpositionen (Rektion) ---
  { id:'v21', ipa:'ˈdɛŋkn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'denken', separable:false,
    meanings:[
      {sense:'to think of / about', sense_fa:'فکر کردن به', pattern:'<b>an</b> jdn./etwas (Akk.)', prepGroups:['an + Akk.'], example_de:'Ich denke oft an dich.', example_en:'I often think of you.', example_fa:'من اغلب به تو فکر می‌کنم.'}
    ],
    intransitive:{present3:'denkt', past:'dachte', perfect:'hat gedacht'} },
  { id:'v22', ipa:'ˈɡlaʊbn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'glauben', separable:false,
    meanings:[
      {sense:'to believe in', sense_fa:'باور داشتن به', pattern:'<b>an</b> jdn./etwas (Akk.)', prepGroups:['an + Akk.'], example_de:'Ich glaube an dich.', example_en:'I believe in you.', example_fa:'من به تو باور دارم.'}
    ],
    transitive:{present3:'glaubt', past:'glaubte', perfect:'hat geglaubt'} },
  { id:'v23', ipa:'ɛɐ̯ˈɪnɐn', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'erinnern', separable:false, reflexive:true,
    grammar_fa:'این فعل معمولاً به‌صورت انعکاسی (sich erinnern) به‌کار می‌رود: «Ich erinnere mich an dich.»',
    meanings:[
      {sense:'to remember', sense_fa:'به‌یاد آوردن', pattern:'sich <b>an</b> jdn./etwas (Akk.) erinnern', prepGroups:['an + Akk.'], example_de:'Ich erinnere mich an dich.', example_en:'I remember you.', example_fa:'من تو را به‌یاد می‌آورم.'}
    ],
    intransitive:{present3:'erinnert (sich)', past:'erinnerte (sich)', perfect:'hat sich erinnert'} },
  { id:'v24', ipa:'ˈvartn̩', type:'verb', level:'A2', theme:'Präpositionalverben', infinitive:'warten', separable:false,
    meanings:[
      {sense:'to wait for', sense_fa:'منتظر بودن', pattern:'<b>auf</b> jdn./etwas (Akk.)', prepGroups:['auf + Akk.'], example_de:'Ich warte auf den Bus.', example_en:'I am waiting for the bus.', example_fa:'من منتظر اتوبوس هستم.'}
    ],
    intransitive:{present3:'wartet', past:'wartete', perfect:'hat gewartet'} },
  { id:'v25', ipa:'ˈfrɔʏən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'freuen', separable:false, reflexive:true,
    grammar_fa:'freuen auf (Akk.) برای چیزی که هنوز اتفاق نیفتاده (انتظار داشتن) و freuen über (Akk.) برای چیزی که همین الان یا قبلاً اتفاق افتاده به‌کار می‌رود.',
    meanings:[
      {sense:'to look forward to', sense_fa:'مشتاقانه منتظر بودن', pattern:'sich <b>auf</b> etwas (Akk.) freuen', prepGroups:['auf + Akk.'], example_de:'Ich freue mich auf die Ferien.', example_en:'I am looking forward to the holidays.', example_fa:'من مشتاقانه منتظر تعطیلات هستم.'},
      {sense:'to be happy about', sense_fa:'خوشحال بودن از', pattern:'sich <b>über</b> etwas (Akk.) freuen', prepGroups:['über + Akk.'], example_de:'Ich freue mich über das Geschenk.', example_en:'I am happy about the gift.', example_fa:'من از این هدیه خوشحالم.'}
    ],
    intransitive:{present3:'freut (sich)', past:'freute (sich)', perfect:'hat sich gefreut'} },
  { id:'v26', ipa:'ˈaxtn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'achten', separable:false,
    meanings:[
      {sense:'to pay attention to', sense_fa:'توجه کردن به', pattern:'<b>auf</b> jdn./etwas (Akk.)', prepGroups:['auf + Akk.'], example_de:'Achte auf die Straße!', example_en:'Pay attention to the street!', example_fa:'به خیابان توجه کن!'}
    ],
    intransitive:{present3:'achtet', past:'achtete', perfect:'hat geachtet'} },
  { id:'v27', ipa:'ɪntəʁɛˈsiːʁən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'interessieren', separable:false, reflexive:true,
    meanings:[
      {sense:'to be interested in', sense_fa:'علاقه‌مند بودن به', pattern:'sich <b>für</b> jdn./etwas (Akk.) interessieren', prepGroups:['für + Akk.'], example_de:'Ich interessiere mich für Musik.', example_en:'I am interested in music.', example_fa:'من به موسیقی علاقه‌مندم.'}
    ],
    intransitive:{present3:'interessiert (sich)', past:'interessierte (sich)', perfect:'hat sich interessiert'} },
  { id:'v28', ipa:'bəˈdaŋkn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'bedanken', separable:false, reflexive:true,
    meanings:[
      {sense:'to thank sb. for', sense_fa:'تشکر کردن بابت', pattern:'sich (bei jdm.) <b>für</b> etwas (Akk.) bedanken', prepGroups:['für + Akk.'], example_de:'Ich bedanke mich für die Hilfe.', example_en:'I thank you for the help.', example_fa:'من بابت کمکتان تشکر می‌کنم.'}
    ],
    intransitive:{present3:'bedankt (sich)', past:'bedankte (sich)', perfect:'hat sich bedankt'} },
  { id:'v29', ipa:'ˈzɔrɡn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'sorgen', separable:false,
    meanings:[
      {sense:'to take care of / provide for', sense_fa:'مراقبت کردن از / فراهم کردن', pattern:'<b>für</b> jdn./etwas (Akk.)', prepGroups:['für + Akk.'], example_de:'Sie sorgt für ihre Familie.', example_en:'She provides for her family.', example_fa:'او از خانواده‌اش مراقبت می‌کند.'}
    ],
    intransitive:{present3:'sorgt', past:'sorgte', perfect:'hat gesorgt'} },
  { id:'v30', ipa:'ˈrɛçnən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'rechnen', separable:false,
    meanings:[
      {sense:'to count on / expect', sense_fa:'حساب کردن روی / انتظار داشتن', pattern:'<b>mit</b> etwas (Dat.)', prepGroups:['mit + Dat.'], example_de:'Ich rechne mit Regen.', example_en:'I expect rain.', example_fa:'من انتظار باران دارم.'}
    ],
    intransitive:{present3:'rechnet', past:'rechnete', perfect:'hat gerechnet'} },
  { id:'v31', ipa:'bəˈʃɛftɪɡn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'beschäftigen', separable:false, reflexive:true,
    meanings:[
      {sense:'to occupy oneself with', sense_fa:'مشغول بودن به', pattern:'sich <b>mit</b> etwas (Dat.) beschäftigen', prepGroups:['mit + Dat.'], example_de:'Ich beschäftige mich mit dem Projekt.', example_en:'I am occupied with the project.', example_fa:'من مشغول این پروژه‌ام.'}
    ],
    intransitive:{present3:'beschäftigt (sich)', past:'beschäftigte (sich)', perfect:'hat sich beschäftigt'} },
  { id:'v32', ipa:'ˈɛrɡɐn', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'ärgern', separable:false, reflexive:true,
    meanings:[
      {sense:'to be annoyed about', sense_fa:'ناراحت/عصبانی شدن از', pattern:'sich <b>über</b> jdn./etwas (Akk.) ärgern', prepGroups:['über + Akk.'], example_de:'Ich ärgere mich über den Lärm.', example_en:'I am annoyed about the noise.', example_fa:'من از این سروصدا ناراحتم.'}
    ],
    intransitive:{present3:'ärgert (sich)', past:'ärgerte (sich)', perfect:'hat sich geärgert'} },
  { id:'v33', ipa:'ˈtrɔʏmən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'träumen', separable:false,
    meanings:[
      {sense:'to dream of', sense_fa:'رؤیای چیزی را دیدن', pattern:'<b>von</b> jdm./etwas (Dat.)', prepGroups:['von + Dat.'], example_de:'Ich träume von einer Reise.', example_en:'I dream of a trip.', example_fa:'من رؤیای یک سفر را دارم.'}
    ],
    intransitive:{present3:'träumt', past:'träumte', perfect:'hat geträumt'} },
  { id:'v34', ipa:'ɛɐ̯ˈtsɛːlən', type:'verb', level:'A2', theme:'Präpositionalverben', infinitive:'erzählen', separable:false,
    meanings:[
      {sense:'to tell about', sense_fa:'تعریف کردن درباره‌ی', pattern:'(jdm.) <b>von</b> etwas (Dat.)', prepGroups:['von + Dat.'], example_de:'Er erzählt von seiner Reise.', example_en:'He tells about his trip.', example_fa:'او درباره‌ی سفرش تعریف می‌کند.'}
    ],
    transitive:{present3:'erzählt', past:'erzählte', perfect:'hat erzählt'} },
  { id:'v35', ipa:'ˈaphɛŋən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'abhängen', separable:true, prefix:'ab',
    meanings:[
      {sense:'to depend on', sense_fa:'بستگی داشتن به', pattern:'<b>von</b> jdm./etwas (Dat.)', prepGroups:['von + Dat.'], example_de:'Das hängt von dir ab.', example_en:'That depends on you.', example_fa:'این به تو بستگی دارد.'}
    ],
    intransitive:{present3:'hängt ab', past:'hing ab', perfect:'hat abgehangen'} },
  { id:'v36', ipa:'ˈfraːɡn̩', type:'verb', level:'A2', theme:'Präpositionalverben', infinitive:'fragen', separable:false,
    meanings:[
      {sense:'to ask about', sense_fa:'پرسیدن درباره‌ی', pattern:'(jdn.) <b>nach</b> etwas (Dat.)', prepGroups:['nach + Dat.'], example_de:'Ich frage ihn nach dem Weg.', example_en:'I ask him about the way.', example_fa:'من از او درباره‌ی مسیر می‌پرسم.'}
    ],
    transitive:{present3:'fragt', past:'fragte', perfect:'hat gefragt'} },
  { id:'v37', ipa:'ˈzeːnən', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'sehnen', separable:false, reflexive:true,
    meanings:[
      {sense:'to long / yearn for', sense_fa:'دلتنگ چیزی بودن', pattern:'sich <b>nach</b> jdm./etwas (Dat.) sehnen', prepGroups:['nach + Dat.'], example_de:'Ich sehne mich nach der Heimat.', example_en:'I long for home.', example_fa:'من دلتنگ وطنم هستم.'}
    ],
    intransitive:{present3:'sehnt (sich)', past:'sehnte (sich)', perfect:'hat sich gesehnt'} },
  { id:'v38', ipa:'ˈriːçn̩', type:'verb', level:'B1', theme:'Präpositionalverben', infinitive:'riechen', separable:false,
    meanings:[
      {sense:'to smell of', sense_fa:'بوی چیزی را دادن', pattern:'<b>nach</b> etwas (Dat.)', prepGroups:['nach + Dat.'], example_de:'Es riecht nach Kaffee.', example_en:'It smells of coffee.', example_fa:'بوی قهوه می‌آید.'}
    ],
    intransitive:{present3:'riecht', past:'roch', perfect:'hat gerochen'} },

  // ===== ADJECTIVES =====
  { id:'a1', ipa:'ɡroːs', type:'adj', level:'A1', theme:'Eigenschaften', word:'groß', comparative:'größer', superlative:'am größten', meaning:'big', meaning_fa:'بزرگ', example_de:'Das Haus ist groß.', example_en:'The house is big.', example_fa:'خانه بزرگ است.' },
  { id:'a2', ipa:'klaɪn', type:'adj', level:'A1', theme:'Eigenschaften', word:'klein', comparative:'kleiner', superlative:'am kleinsten', meaning:'small', meaning_fa:'کوچک', example_de:'Die Wohnung ist klein.', example_en:'The apartment is small.', example_fa:'آپارتمان کوچک است.' },
  { id:'a3', ipa:'ɡuːt', type:'adj', level:'A1', theme:'Eigenschaften', word:'gut', comparative:'besser', superlative:'am besten', meaning:'good', meaning_fa:'خوب', grammar_fa:'gut از نظر تفضیلی و عالی بی‌قاعده است: gut → besser → am besten (شبیه good → better → best در انگلیسی).', example_de:'Das Essen ist gut.', example_en:'The food is good.', example_fa:'غذا خوب است.' },
  { id:'a4', ipa:'ʃøːn', type:'adj', level:'A1', theme:'Eigenschaften', word:'schön', comparative:'schöner', superlative:'am schönsten', meaning:'beautiful', meaning_fa:'زیبا', example_de:'Der Tag ist schön.', example_en:'The day is beautiful.', example_fa:'روز زیباست.' },
  { id:'a5', ipa:'nɔʏ', type:'adj', level:'A1', theme:'Eigenschaften', word:'neu', comparative:'neuer', superlative:'am neuesten', meaning:'new', meaning_fa:'جدید', example_de:'Das Auto ist neu.', example_en:'The car is new.', example_fa:'ماشین جدید است.' },
  { id:'a6', ipa:'alt', type:'adj', level:'A1', theme:'Eigenschaften', word:'alt', comparative:'älter', superlative:'am ältesten', meaning:'old', meaning_fa:'قدیمی', example_de:'Die Stadt ist alt.', example_en:'The city is old.', example_fa:'شهر قدیمی است.' },
  { id:'a7', ipa:'ʃnɛl', type:'adj', level:'A1', theme:'Eigenschaften', word:'schnell', comparative:'schneller', superlative:'am schnellsten', meaning:'fast', meaning_fa:'سریع', example_de:'Der Zug ist schnell.', example_en:'The train is fast.', example_fa:'قطار سریع است.' },
  { id:'a8', ipa:'ˈlaŋzaːm', type:'adj', level:'A1', theme:'Eigenschaften', word:'langsam', comparative:'langsamer', superlative:'am langsamsten', meaning:'slow', meaning_fa:'آهسته', example_de:'Die Schnecke ist langsam.', example_en:'The snail is slow.', example_fa:'حلزون آهسته است.' },
  { id:'a9', ipa:'ˈɡlʏklɪç', type:'adj', level:'A1', theme:'Körper & Gefühle', word:'glücklich', comparative:'glücklicher', superlative:'am glücklichsten', meaning:'happy', meaning_fa:'خوشحال', example_de:'Das Kind ist glücklich.', example_en:'The child is happy.', example_fa:'بچه خوشحال است.' },
  { id:'a10', ipa:'ˈmyːdə', type:'adj', level:'A1', theme:'Körper & Gefühle', word:'müde', comparative:'müder', superlative:'am müdesten', meaning:'tired', meaning_fa:'خسته', example_de:'Ich bin müde.', example_en:'I am tired.', example_fa:'من خسته‌ام.' },
  { id:'a11', ipa:'fiːl', type:'adj', level:'A2', theme:'Eigenschaften', word:'viel', comparative:'mehr', superlative:'am meisten', meaning:'much / a lot of', meaning_fa:'زیاد / مقدار زیادی',
    grammar_fa:'viel از نظر تفضیلی و عالی کاملاً بی‌قاعده است: viel → mehr → am meisten. پیش از اسم‌های غیرقابل‌شمارش مفرد (مثل Wasser) معمولاً بدون صرف می‌ماند: «viel Wasser»؛ اما پیش از اسم‌های قابل‌شمارش جمع، مثل صفت معمولی صرف می‌شود: «viele Bücher» (نه viel Bücher). به‌عنوان قید هم بدون تغییر به‌کار می‌رود: «Ich arbeite viel.»',
    example_de:'Ich trinke viel Wasser.', example_en:'I drink a lot of water.', example_fa:'من آب زیادی می‌نوشم.' },
  { id:'a12', ipa:'ˈveːnɪç', type:'adj', level:'A2', theme:'Eigenschaften', word:'wenig', comparative:'weniger', superlative:'am wenigsten', meaning:'little / few', meaning_fa:'کم / تعداد کمی',
    grammar_fa:'wenig هم مثل viel رفتار می‌کند: پیش از اسم غیرقابل‌شمارش مفرد بدون صرف («wenig Zeit» = وقت کم)، ولی پیش از اسم قابل‌شمارش جمع صرف می‌شود («wenige Freunde» = دوستان کمی). به‌عنوان قید هم بدون تغییر است: «Ich schlafe wenig.»',
    example_de:'Ich habe wenig Zeit.', example_en:'I have little time.', example_fa:'من وقت کمی دارم.' },
  // ===== NOUNS (B2) =====
  { id:'n26', ipa:'ˈanɡəleːɡn̩hait', type:'noun', level:'B2', theme:'Gesellschaft & Politik', article:'die', singular:'Angelegenheit', plural:'Angelegenheiten', meaning:'matter, affair', meaning_fa:'موضوع، مسئله', example_de:'Das ist meine eigene Angelegenheit.', example_en:'That is my own matter.', example_fa:'این موضوع خودم است.' },
  { id:'n27', ipa:'ˈanʃprʊx', type:'noun', level:'B2', theme:'Gesellschaft & Politik', article:'der', singular:'Anspruch', plural:'Ansprüche', meaning:'claim, entitlement', meaning_fa:'حق، ادعا، توقع', grammar_fa:'ترکیب ثابت «Anspruch auf etwas (Akk.) haben» به معنی «حق چیزی را داشتن» است.', example_de:'Jeder Arbeitnehmer hat Anspruch auf Urlaub.', example_en:'Every employee has a claim to vacation.', example_fa:'هر کارمند حق مرخصی دارد.' },
  { id:'n28', ipa:'ˈaʊsvɪrkʊŋ', type:'noun', level:'B2', theme:'Wissenschaft & Analyse', article:'die', singular:'Auswirkung', plural:'Auswirkungen', meaning:'effect, impact', meaning_fa:'تأثیر، پیامد', example_de:'Der Klimawandel hat große Auswirkungen auf die Natur.', example_en:'Climate change has a big impact on nature.', example_fa:'تغییرات اقلیمی تأثیرات بزرگی بر طبیعت دارد.' },
  { id:'n29', ipa:'bəˈʃtanttail', type:'noun', level:'B2', theme:'Wissenschaft & Analyse', article:'der', singular:'Bestandteil', plural:'Bestandteile', meaning:'component, part', meaning_fa:'جزء، بخش تشکیل‌دهنده', example_de:'Wasser ist ein wichtiger Bestandteil des Körpers.', example_en:'Water is an important component of the body.', example_fa:'آب جزء مهمی از بدن است.' },
  { id:'n30', ipa:'foˈraʊszɛtsʊŋ', type:'noun', level:'B2', theme:'Beruf & Wirtschaft', article:'die', singular:'Voraussetzung', plural:'Voraussetzungen', meaning:'precondition, requirement', meaning_fa:'پیش‌نیاز، شرط لازم', example_de:'Gute Deutschkenntnisse sind eine Voraussetzung für diesen Job.', example_en:'Good German skills are a requirement for this job.', example_fa:'دانش خوب زبان آلمانی پیش‌نیاز این شغل است.' },
  { id:'n31', ipa:'tsuˈzamənhaŋ', type:'noun', level:'B2', theme:'Wissenschaft & Analyse', article:'der', singular:'Zusammenhang', plural:'Zusammenhänge', meaning:'connection, context', meaning_fa:'ارتباط، پیوند', example_de:'Ich verstehe den Zusammenhang nicht.', example_en:'I don\\u2019t understand the connection.', example_fa:'من ارتباط را نمی‌فهمم.' },
  { id:'n32', ipa:'fɛɐ̯ˈʔantvɔrtʊŋ', type:'noun', level:'B2', theme:'Beruf & Wirtschaft', article:'die', singular:'Verantwortung', plural:null, meaning:'responsibility', meaning_fa:'مسئولیت', grammar_fa:'Verantwortung معمولاً به‌صورت غیرقابل‌شمارش (Singularetantum) به‌کار می‌رود و جمع ندارد.', example_de:'Sie trägt viel Verantwortung.', example_en:'She carries a lot of responsibility.', example_fa:'او مسئولیت زیادی بر عهده دارد.' },
  { id:'n33', ipa:'ˈaɪndrʊk', type:'noun', level:'B2', theme:'Abstrakte Begriffe', article:'der', singular:'Eindruck', plural:'Eindrücke', meaning:'impression', meaning_fa:'برداشت، تأثیر ذهنی', example_de:'Er macht einen guten Eindruck.', example_en:'He makes a good impression.', example_fa:'او تأثیر خوبی می‌گذارد.' },
  { id:'n34', ipa:'ɛntˈvɪklʊŋ', type:'noun', level:'B2', theme:'Gesellschaft & Politik', article:'die', singular:'Entwicklung', plural:'Entwicklungen', meaning:'development', meaning_fa:'توسعه، تحول', example_de:'Die Entwicklung der Stadt geht schnell.', example_en:'The development of the city is going fast.', example_fa:'توسعه شهر سریع پیش می‌رود.' },
  { id:'n35', ipa:'ˈfoːɐ̯tail', type:'noun', level:'B2', theme:'Abstrakte Begriffe', article:'der', singular:'Vorteil', plural:'Vorteile', meaning:'advantage', meaning_fa:'مزیت، فایده', example_de:'Das hat viele Vorteile.', example_en:'That has many advantages.', example_fa:'این مزایای زیادی دارد.' },

  // ===== NOUNS (C1) =====
  { id:'n36', ipa:'ˈzaxfɛɐ̯halt', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'der', singular:'Sachverhalt', plural:'Sachverhalte', meaning:'facts of the matter, situation', meaning_fa:'واقعیت موضوع، وضعیت', example_de:'Der Anwalt erklärt den Sachverhalt genau.', example_en:'The lawyer explains the facts precisely.', example_fa:'وکیل واقعیت موضوع را دقیق توضیح می‌دهد.' },
  { id:'n37', ipa:'ˈaʊsmaːs', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'das', singular:'Ausmaß', plural:'Ausmaße', meaning:'extent, scale', meaning_fa:'میزان، حد و اندازه', example_de:'Niemand kannte das Ausmaß des Schadens.', example_en:'No one knew the extent of the damage.', example_fa:'هیچ‌کس میزان خسارت را نمی‌دانست.' },
  { id:'n38', ipa:'ɪnˈstants', type:'noun', level:'C1', theme:'Gesellschaft & Politik', article:'die', singular:'Instanz', plural:'Instanzen', meaning:'authority, instance (body)', meaning_fa:'مرجع، نهاد رسیدگی‌کننده', example_de:'Die Entscheidung liegt bei einer höheren Instanz.', example_en:'The decision lies with a higher authority.', example_fa:'تصمیم بر عهده‌ی یک مرجع بالاتر است.' },
  { id:'n39', ipa:'ˈvaːɐ̯neːmʊŋ', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'die', singular:'Wahrnehmung', plural:'Wahrnehmungen', meaning:'perception', meaning_fa:'ادراک، برداشت حسی', example_de:'Die Wahrnehmung der Zeit ist bei jedem anders.', example_en:'The perception of time is different for everyone.', example_fa:'ادراک زمان برای هر کس متفاوت است.' },
  { id:'n40', ipa:'bəˈveːkɡrʊnt', type:'noun', level:'C1', theme:'Abstrakte Begriffe', article:'der', singular:'Beweggrund', plural:'Beweggründe', meaning:'motive', meaning_fa:'انگیزه، دلیل درونی', example_de:'Ich verstehe seinen Beweggrund nicht.', example_en:'I don\\u2019t understand his motive.', example_fa:'من انگیزه او را نمی‌فهمم.' },
  { id:'n41', ipa:'ɡəˈɡeːbn̩hait', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'die', singular:'Gegebenheit', plural:'Gegebenheiten', meaning:'circumstance, given fact', meaning_fa:'شرایط، واقعیت موجود', example_de:'Wir müssen uns an die neuen Gegebenheiten anpassen.', example_en:'We have to adapt to the new circumstances.', example_fa:'ما باید خودمان را با شرایط جدید وفق دهیم.' },
  { id:'n42', ipa:'ˈviːdɐʃprʊx', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'der', singular:'Widerspruch', plural:'Widersprüche', meaning:'contradiction', meaning_fa:'تناقض، تضاد', example_de:'Das ist ein klarer Widerspruch.', example_en:'That is a clear contradiction.', example_fa:'این یک تناقض آشکار است.' },
  { id:'n43', ipa:'ˈtraːkvaɪtə', type:'noun', level:'C1', theme:'Abstrakte Begriffe', article:'die', singular:'Tragweite', plural:null, meaning:'significance, scope', meaning_fa:'اهمیت، دامنه تأثیر', grammar_fa:'Tragweite معمولاً جمع ندارد و به‌صورت غیرقابل‌شمارش به‌کار می‌رود.', example_de:'Er erkennt die Tragweite seiner Entscheidung nicht.', example_en:'He doesn\\u2019t realize the significance of his decision.', example_fa:'او اهمیت تصمیمش را متوجه نمی‌شود.' },
  { id:'n44', ipa:'ˈmɪsʃtant', type:'noun', level:'C1', theme:'Gesellschaft & Politik', article:'der', singular:'Missstand', plural:'Missstände', meaning:'grievance, deficiency', meaning_fa:'کاستی، وضعیت نامطلوب', example_de:'Die Zeitung deckt soziale Missstände auf.', example_en:'The newspaper exposes social grievances.', example_fa:'روزنامه کاستی‌های اجتماعی را افشا می‌کند.' },
  { id:'n45', ipa:'ɛɐ̯ˈkɛntnɪs', type:'noun', level:'C1', theme:'Wissenschaft & Analyse', article:'die', singular:'Erkenntnis', plural:'Erkenntnisse', meaning:'insight, realization', meaning_fa:'بینش، دریافت (شناختی)', example_de:'Das ist eine wichtige Erkenntnis.', example_en:'That is an important insight.', example_fa:'این یک بینش مهم است.' },

  // ===== VERBS (B2) =====
  { id:'v39', ipa:'bəˈfasn̩', type:'verb', level:'B2', theme:'Präpositionalverben', infinitive:'befassen', separable:false, reflexive:true,
    meanings:[
      {sense:'to deal with / engage with', sense_fa:'پرداختن به، مشغول شدن با', pattern:'<b>mit</b> jdm./etwas (Dat.)', prepGroups:['mit + Dat.'], example_de:'Wir befassen uns mit diesem Thema.', example_en:'We are dealing with this topic.', example_fa:'ما به این موضوع می‌پردازیم.'}
    ],
    intransitive:{present3:'befasst sich', past:'befasste sich', perfect:'hat sich befasst'} },
  { id:'v40', ipa:'ˈaʊsvɪrkn̩', type:'verb', level:'B2', theme:'Präpositionalverben', infinitive:'auswirken', separable:true, prefix:'aus', reflexive:true,
    meanings:[
      {sense:'to have an effect on / impact', sense_fa:'تأثیر گذاشتن بر', pattern:'<b>auf</b> jdn./etwas (Akk.)', prepGroups:['auf + Akk.'], example_de:'Stress wirkt sich auf die Gesundheit aus.', example_en:'Stress affects your health.', example_fa:'استرس بر سلامتی تأثیر می‌گذارد.'}
    ],
    intransitive:{present3:'wirkt sich aus', past:'wirkte sich aus', perfect:'hat sich ausgewirkt'} },
  { id:'v41', ipa:'ɡəˈvɛːɐ̯laɪstn̩', type:'verb', level:'B2', theme:'Beruf & Gesellschaft', infinitive:'gewährleisten', separable:false,
    meanings:[
      {sense:'to guarantee / ensure', sense_fa:'تضمین کردن', example_de:'Die Firma gewährleistet die Qualität.', example_en:'The company guarantees the quality.', example_fa:'شرکت کیفیت را تضمین می‌کند.'}
    ],
    transitive:{present3:'gewährleistet', past:'gewährleistete', perfect:'hat gewährleistet'} },
  { id:'v42', ipa:'bəˈʔaɪntrɛçtɪɡn̩', type:'verb', level:'B2', theme:'Beruf & Gesellschaft', infinitive:'beeinträchtigen', separable:false,
    meanings:[
      {sense:'to impair / negatively affect', sense_fa:'مختل کردن، تحت تأثیر منفی قرار دادن', example_de:'Lärm beeinträchtigt die Konzentration.', example_en:'Noise impairs concentration.', example_fa:'سر و صدا تمرکز را مختل می‌کند.'}
    ],
    transitive:{present3:'beeinträchtigt', past:'beeinträchtigte', perfect:'hat beeinträchtigt'} },
  { id:'v43', ipa:'fɛɐ̯ˈfyːɡn̩', type:'verb', level:'B2', theme:'Präpositionalverben', infinitive:'verfügen', separable:false,
    meanings:[
      {sense:'to have at one\\u2019s disposal / possess', sense_fa:'در اختیار داشتن', pattern:'<b>über</b> etwas (Akk.)', prepGroups:['über + Akk.'], example_de:'Er verfügt über viel Erfahrung.', example_en:'He has a lot of experience.', example_fa:'او تجربه زیادی در اختیار دارد.'}
    ],
    intransitive:{present3:'verfügt', past:'verfügte', perfect:'hat verfügt'} },
  { id:'v44', ipa:'bəˈʃveːrən', type:'verb', level:'B2', theme:'Präpositionalverben', infinitive:'beschweren', separable:false, reflexive:true,
    meanings:[
      {sense:'to complain about', sense_fa:'شکایت کردن از', pattern:'<b>über</b> jdn./etwas (Akk.)', prepGroups:['über + Akk.'], example_de:'Der Kunde beschwert sich über den Service.', example_en:'The customer complains about the service.', example_fa:'مشتری از خدمات شکایت می‌کند.'}
    ],
    intransitive:{present3:'beschwert sich', past:'beschwerte sich', perfect:'hat sich beschwert'} },
  { id:'v45', ipa:'bəˈrʏkzɪçtɪɡn̩', type:'verb', level:'B2', theme:'Beruf & Gesellschaft', infinitive:'berücksichtigen', separable:false,
    meanings:[
      {sense:'to take into account / consider', sense_fa:'در نظر گرفتن', example_de:'Bitte berücksichtigen Sie meine Wünsche.', example_en:'Please take my wishes into account.', example_fa:'لطفاً خواسته‌های من را در نظر بگیرید.'}
    ],
    transitive:{present3:'berücksichtigt', past:'berücksichtigte', perfect:'hat berücksichtigt'} },
  { id:'v46', ipa:'ɑ̃ɡaˈʒiːrən', type:'verb', level:'B2', theme:'Präpositionalverben', infinitive:'engagieren', separable:false, reflexive:true,
    meanings:[
      {sense:'to be committed to / stand up for', sense_fa:'فعالانه حمایت کردن از', pattern:'<b>für</b> etwas/jdn. (Akk.)', prepGroups:['für + Akk.'], example_de:'Sie engagiert sich für den Umweltschutz.', example_en:'She is committed to environmental protection.', example_fa:'او فعالانه از محیط زیست حمایت می‌کند.'}
    ],
    intransitive:{present3:'engagiert sich', past:'engagierte sich', perfect:'hat sich engagiert'} },
  { id:'v47', ipa:'bəˈvɛltɪɡn̩', type:'verb', level:'B2', theme:'Beruf & Gesellschaft', infinitive:'bewältigen', separable:false,
    meanings:[
      {sense:'to cope with / manage', sense_fa:'از پس چیزی برآمدن، مدیریت کردن', example_de:'Sie hat die Krise gut bewältigt.', example_en:'She managed the crisis well.', example_fa:'او بحران را به‌خوبی مدیریت کرد.'}
    ],
    transitive:{present3:'bewältigt', past:'bewältigte', perfect:'hat bewältigt'} },
  { id:'v48', ipa:'ˈanʃtreːbn̩', type:'verb', level:'B2', theme:'Beruf & Gesellschaft', infinitive:'anstreben', separable:true, prefix:'an',
    meanings:[
      {sense:'to strive for / aim for', sense_fa:'تلاش کردن برای، هدف قرار دادن', example_de:'Er strebt einen guten Abschluss an.', example_en:'He is aiming for a good degree.', example_fa:'او به دنبال یک مدرک خوب است.'}
    ],
    transitive:{present3:'strebt an', past:'strebte an', perfect:'hat angestrebt'} },

  // ===== VERBS (C1) =====
  { id:'v49', ipa:'ɛɐ̯ˈʔyːbrɪɡn̩', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'erübrigen', separable:false, reflexive:true,
    meanings:[
      {sense:'to become unnecessary / moot', sense_fa:'دیگر لازم نبودن، منتفی شدن', example_de:'Die Frage erübrigt sich jetzt.', example_en:'The question is now moot.', example_fa:'دیگر پرسیدن این سؤال لازم نیست.'}
    ],
    intransitive:{present3:'erübrigt sich', past:'erübrigte sich', perfect:'hat sich erübrigt'} },
  { id:'v50', ipa:'ɡəˈvɪçtn̩', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'gewichten', separable:false,
    meanings:[
      {sense:'to weigh / rate the importance of', sense_fa:'وزن‌دهی کردن، اهمیت‌سنجی کردن', example_de:'Man muss die Argumente richtig gewichten.', example_en:'One has to weigh the arguments correctly.', example_fa:'باید اهمیت استدلال‌ها را درست سنجید.'}
    ],
    transitive:{present3:'gewichtet', past:'gewichtete', perfect:'hat gewichtet'} },
  { id:'v51', ipa:'ˈaptsaɪçnən', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'abzeichnen', separable:true, prefix:'ab', reflexive:true,
    meanings:[
      {sense:'to become apparent / loom', sense_fa:'نمایان شدن، در حال شکل‌گیری بودن', example_de:'Ein neuer Trend zeichnet sich ab.', example_en:'A new trend is becoming apparent.', example_fa:'یک روند جدید دارد نمایان می‌شود.'}
    ],
    intransitive:{present3:'zeichnet sich ab', past:'zeichnete sich ab', perfect:'hat sich abgezeichnet'} },
  { id:'v52', ipa:'kɔnstaˈtiːrən', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'konstatieren', separable:false,
    meanings:[
      {sense:'to state / note formally', sense_fa:'اظهار کردن، تصریح کردن', example_de:'Der Arzt konstatiert eine Besserung.', example_en:'The doctor notes an improvement.', example_fa:'پزشک بهبودی را تصریح می‌کند.'}
    ],
    transitive:{present3:'konstatiert', past:'konstatierte', perfect:'hat konstatiert'} },
  { id:'v53', ipa:'fɛɐ̯ˈʔanʃaʊlɪçn̩', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'veranschaulichen', separable:false,
    meanings:[
      {sense:'to illustrate / exemplify', sense_fa:'روشن کردن با مثال، شرح دادن', example_de:'Ein Beispiel veranschaulicht die Regel.', example_en:'An example illustrates the rule.', example_fa:'یک مثال قانون را روشن می‌کند.'}
    ],
    transitive:{present3:'veranschaulicht', past:'veranschaulichte', perfect:'hat veranschaulicht'} },
  { id:'v54', ipa:'ˈniːdɐʃlaːɡn̩', type:'verb', level:'C1', theme:'Präpositionalverben', infinitive:'niederschlagen', separable:true, prefix:'nieder', reflexive:true,
    meanings:[
      {sense:'to be reflected in / manifest itself in', sense_fa:'بازتاب یافتن در', pattern:'<b>in</b> etwas (Dat.)', prepGroups:['in + Dat.'], example_de:'Der Stress schlägt sich in seiner Stimmung nieder.', example_en:'The stress is reflected in his mood.', example_fa:'استرس در خلق‌وخوی او بازتاب می‌یابد.'}
    ],
    intransitive:{present3:'schlägt sich nieder', past:'schlug sich nieder', perfect:'hat sich niedergeschlagen'} },
  { id:'v55', ipa:'foˈraʊszɛtsn̩', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'voraussetzen', separable:true, prefix:'voraus',
    meanings:[
      {sense:'to presuppose / require', sense_fa:'پیش‌فرض گرفتن، مستلزم بودن', example_de:'Der Job setzt gute Englischkenntnisse voraus.', example_en:'The job requires good English skills.', example_fa:'این شغل مستلزم دانش خوب انگلیسی است.'}
    ],
    transitive:{present3:'setzt voraus', past:'setzte voraus', perfect:'hat vorausgesetzt'} },
  { id:'v56', ipa:'ˈapvɛːɡn̩', type:'verb', level:'C1', theme:'Analyse & Diskussion', infinitive:'abwägen', separable:true, prefix:'ab',
    meanings:[
      {sense:'to weigh up / consider carefully', sense_fa:'سبک‌سنگین کردن، به‌دقت مقایسه کردن', example_de:'Man sollte alle Vor- und Nachteile abwägen.', example_en:'One should weigh up all the pros and cons.', example_fa:'باید همه مزایا و معایب را سبک‌سنگین کرد.'}
    ],
    transitive:{present3:'wägt ab', past:'wog ab', perfect:'hat abgewogen'} },
  { id:'v57', ipa:'dɪstanˈtsiːrən', type:'verb', level:'C1', theme:'Präpositionalverben', infinitive:'distanzieren', separable:false, reflexive:true,
    meanings:[
      {sense:'to distance oneself from', sense_fa:'فاصله گرفتن از، خود را جدا کردن از', pattern:'<b>von</b> jdm./etwas (Dat.)', prepGroups:['von + Dat.'], example_de:'Er distanziert sich von dieser Aussage.', example_en:'He distances himself from this statement.', example_fa:'او خودش را از این اظهارنظر جدا می‌کند.'}
    ],
    intransitive:{present3:'distanziert sich', past:'distanzierte sich', perfect:'hat sich distanziert'} },
  { id:'v58', ipa:'rezʊlˈtiːrən', type:'verb', level:'C1', theme:'Präpositionalverben', infinitive:'resultieren', separable:false,
    meanings:[
      {sense:'to result from', sense_fa:'ناشی شدن از، نتیجه‌ی چیزی بودن', pattern:'<b>aus</b> etwas (Dat.)', prepGroups:['aus + Dat.'], example_de:'Der Erfolg resultiert aus harter Arbeit.', example_en:'The success results from hard work.', example_fa:'موفقیت ناشی از کار سخت است.'}
    ],
    intransitive:{present3:'resultiert', past:'resultierte', perfect:'hat resultiert'} },

  // ===== ADJECTIVES (B2) =====
  { id:'a13', ipa:'ˈʊnʔapˌhɛŋɪç', type:'adj', level:'B2', theme:'Abstrakte Begriffe', word:'unabhängig', comparative:'unabhängiger', superlative:'am unabhängigsten', meaning:'independent', meaning_fa:'مستقل', example_de:'Sie lebt finanziell unabhängig.', example_en:'She lives financially independent.', example_fa:'او از نظر مالی مستقل زندگی می‌کند.' },
  { id:'a14', ipa:'ˈanɡəˌmɛsn̩', type:'adj', level:'B2', theme:'Abstrakte Begriffe', word:'angemessen', comparative:'angemessener', superlative:'am angemessensten', meaning:'appropriate, adequate', meaning_fa:'مناسب، متناسب', example_de:'Das ist eine angemessene Reaktion.', example_en:'That is an appropriate reaction.', example_fa:'این یک واکنش مناسب است.' },
  { id:'a15', ipa:'ɛɐ̯ˈheːplɪç', type:'adj', level:'B2', theme:'Abstrakte Begriffe', word:'erheblich', comparative:'erheblicher', superlative:'am erheblichsten', meaning:'considerable, significant', meaning_fa:'قابل‌توجه، چشمگیر', example_de:'Das kostet einen erheblichen Betrag.', example_en:'That costs a considerable amount.', example_fa:'این هزینه‌ی قابل‌توجهی دارد.' },
  { id:'a16', ipa:'ˈfiːlˌfɛltɪç', type:'adj', level:'B2', theme:'Abstrakte Begriffe', word:'vielfältig', comparative:'vielfältiger', superlative:'am vielfältigsten', meaning:'diverse, varied', meaning_fa:'متنوع، گوناگون', example_de:'Die Stadt bietet vielfältige Möglichkeiten.', example_en:'The city offers diverse opportunities.', example_fa:'این شهر امکانات متنوعی ارائه می‌دهد.' },
  { id:'a17', ipa:'ˈtsuːfɛɐ̯ˌlɛsɪç', type:'adj', level:'B2', theme:'Abstrakte Begriffe', word:'zuverlässig', comparative:'zuverlässiger', superlative:'am zuverlässigsten', meaning:'reliable', meaning_fa:'قابل‌اعتماد', example_de:'Er ist ein sehr zuverlässiger Mitarbeiter.', example_en:'He is a very reliable employee.', example_fa:'او همکار بسیار قابل‌اعتمادی است.' },

  // ===== ADJECTIVES (C1) =====
  { id:'a18', ipa:'ˈvaːɡə', type:'adj', level:'C1', theme:'Abstrakte Begriffe', word:'vage', comparative:'vager', superlative:'am vagsten', meaning:'vague', meaning_fa:'مبهم، نامشخص', grammar_fa:'چون vage به e ختم می‌شود، در حالت تفضیلی فقط -r اضافه می‌شود (vage → vager، نه vagere).', example_de:'Seine Antwort war sehr vage.', example_en:'His answer was very vague.', example_fa:'پاسخ او خیلی مبهم بود.' },
  { id:'a19', ipa:'preˈkɛːɐ̯', type:'adj', level:'C1', theme:'Abstrakte Begriffe', word:'prekär', comparative:'prekärer', superlative:'am prekärsten', meaning:'precarious', meaning_fa:'بحرانی، نامطمئن', example_de:'Die finanzielle Lage der Familie ist prekär.', example_en:'The family\\u2019s financial situation is precarious.', example_fa:'وضعیت مالی خانواده بحرانی است.' },
  { id:'a20', ipa:'ˈʊnviːdɐˌruːflɪç', type:'adj', level:'C1', theme:'Abstrakte Begriffe', word:'unwiderruflich', comparative:'unwiderruflicher', superlative:'am unwiderruflichsten', meaning:'irrevocable', meaning_fa:'غیرقابل‌بازگشت، قطعی', grammar_fa:'unwiderruflich از نظر معنایی معمولاً یک حالت مطلق دارد؛ صرف تفضیلی/عالی آن به‌ندرت در زبان روزمره استفاده می‌شود.', example_de:'Die Entscheidung ist unwiderruflich.', example_en:'The decision is irrevocable.', example_fa:'این تصمیم غیرقابل‌بازگشت است.' },
  { id:'a21', ipa:'ɡraˈviːrənt', type:'adj', level:'C1', theme:'Abstrakte Begriffe', word:'gravierend', comparative:'gravierender', superlative:'am gravierendsten', meaning:'grave, serious', meaning_fa:'جدی، وخیم', example_de:'Das ist ein gravierender Fehler.', example_en:'That is a serious mistake.', example_fa:'این یک اشتباه جدی است.' },
  { id:'a22', ipa:'plaʊˈziːbl̩', type:'adj', level:'C1', theme:'Abstrakte Begriffe', word:'plausibel', comparative:'plausibler', superlative:'am plausibelsten', meaning:'plausible', meaning_fa:'قابل‌قبول، محتمل', grammar_fa:'صفت‌های ختم‌شونده به -el در حالت تفضیلی حرف e را حذف می‌کنند: plausibel → plausibler (نه plausibeler).', example_de:'Seine Erklärung klingt plausibel.', example_en:'His explanation sounds plausible.', example_fa:'توضیح او قابل‌قبول به نظر می‌رسد.' },
];

// Flat lookup dictionary for the clickable in-sentence word lookup.
// Built from WORDS at runtime in app.js; this file just supplies WORDS.
