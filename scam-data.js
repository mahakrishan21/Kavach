/* Kavach scam dataset — predefined, offline, no API key.
   Edit this file to add new patterns, templates or official domains.
   All example messages here are made up for detection and demos. */
window.KAVACH_DATA = {
  version: "2026-12-06",

  /* Scam categories with names in three languages */
  categories: {
    digital_arrest: { en: "Digital arrest / fake police", gu: "ડિજિટલ અરેસ્ટ / નકલી પોલીસ", hi: "डिजिटल अरेस्ट / नकली पुलिस" },
    kyc_phishing:   { en: "KYC / bank account phishing", gu: "KYC / બેંક ખાતા છેતરપિંડી", hi: "KYC / बैंक खाता धोखाधड़ी" },
    courier_fee:    { en: "Fake courier / customs fee", gu: "નકલી કુરિયર / કસ્ટમ ફી", hi: "नकली कूरियर / कस्टम शुल्क" },
    electricity:    { en: "Electricity disconnection scam", gu: "વીજળી કનેક્શન કાપવાની છેતરપિંડી", hi: "बिजली कनेक्शन काटने का धोखा" },
    investment:     { en: "Fake trading / investment group", gu: "નકલી ટ્રેડિંગ / રોકાણ ગ્રુપ", hi: "नकली ट्रेडिंग / निवेश ग्रुप" },
    task_job:       { en: "Task-based job scam", gu: "ટાસ્ક જોબ છેતરપિંડી", hi: "टास्क जॉब धोखाधड़ी" },
    lottery:        { en: "Lottery / KBC prize scam", gu: "લોટરી / KBC ઇનામ છેતરપિંડી", hi: "लॉटरी / KBC इनाम धोखाधड़ी" },
    family_emergency:{ en: "Relative in trouble / voice clone", gu: "સગાના નામે ઇમરજન્સી / અવાજ નકલ", hi: "रिश्तेदार के नाम पर इमरजेंसी / आवाज़ नकल" },
    upi_collect:    { en: "UPI collect / refund trick", gu: "UPI કલેક્ટ / રિફંડ યુક્તિ", hi: "UPI कलेक्ट / रिफंड चाल" },
    sextortion:     { en: "Sextortion / video call threat", gu: "વીડિયો કૉલ બ્લેકમેલ", hi: "वीडियो कॉल ब्लैकमेल" },
    apk_malware:    { en: "Malicious app (APK) link", gu: "ખતરનાક એપ (APK) લિંક", hi: "खतरनाक ऐप (APK) लिंक" },
    general:        { en: "Suspicious message", gu: "શંકાસ્પદ સંદેશ", hi: "संदिग्ध संदेश" }
  },

  /* Warning-sign patterns. Each `re` is matched case-insensitively.
     English, Hinglish, Hindi (Devanagari) and Gujarati wordings are covered. */
  patterns: [
    { id: "arrest", w: 35, cat: "digital_arrest", re: "digital arrest|arrest warrant|under arrest|\\bFIR\\b|non[- ]?bailable|डिजिटल अरेस्ट|गिरफ्तार|वारंट|ડિજિટલ અરેસ્ટ|ધરપકડ|વોરંટ|giraftar",
      r: { en: "Threatens arrest. Real police never arrest anyone over a phone or video call.", hi: "गिरफ्तारी की धमकी। असली पुलिस फ़ोन या वीडियो कॉल पर गिरफ्तार नहीं करती।", gu: "ધરપકડની ધમકી. સાચી પોલીસ ફોન કે વીડિયો કૉલ પર ધરપકડ કરતી નથી." } },
    { id: "authority", w: 20, cat: "digital_arrest", re: "inspector|cyber ?crime|\\bCBI\\b|\\bED\\b officer|customs (officer|department|office)|\\bRBI\\b|\\bSEBI\\b|\\bTRAI\\b|narcotics|\\bNCB\\b|electricity officer|पुलिस|सीबीआई|પોલીસ|સીબીઆઈ|police station",
      r: { en: "Claims to be an officer or authority to scare you.", hi: "डराने के लिए खुद को अफ़सर या सरकारी विभाग बताता है।", gu: "ડરાવવા માટે પોતાને અધિકારી કે સરકારી વિભાગ બતાવે છે." } },
    { id: "secrecy", w: 25, cat: "digital_arrest", re: "do not (disconnect|inform|tell)|don'?t tell|keep (this )?(secret|confidential)|kisi ko mat batana|किसी को (मत|न) बताएं|કોઈને (કહેશો|જણાવશો) નહીં",
      r: { en: "Asks you to keep it secret from family. Scammers isolate their victims.", hi: "परिवार से छिपाने को कहता है। ठग पीड़ित को अकेला करते हैं।", gu: "પરિવારથી છુપાવવાનું કહે છે. ઠગ પીડિતને એકલા પાડે છે." } },
    { id: "urgency", w: 15, cat: "general", re: "immediately|within \\d+\\s?(hrs?|hours|mins?|minutes)|\\btoday\\b|\\btonight\\b|urgent|last chance|limited seats|turant|jaldi|तुरंत|आज रात|अभी|તાત્કાલિક|તરત|આજે રાત્રે",
      r: { en: "Creates panic with a deadline so you act without thinking.", hi: "समय-सीमा देकर घबराहट पैदा करता है ताकि आप बिना सोचे काम करें।", gu: "સમયમર્યાદા આપી ગભરાટ ઊભો કરે છે જેથી તમે વિચાર્યા વિના પગલું ભરો." } },
    { id: "block", w: 20, cat: "kyc_phishing", re: "blocked|suspended|disconnect(ed)?|deactivat|band ho jayega|बंद (हो|कर)|ब्लॉक|काट दी जाएगी|बिजली काट|કાપી નાખ|બંધ થઈ જશે|બ્લોક",
      r: { en: "Threatens to block or cut off a service.", hi: "सेवा बंद करने की धमकी देता है।", gu: "સેવા બંધ કરવાની ધમકી આપે છે." } },
    { id: "money", w: 20, cat: "general", re: "transfer|deposit|\\bpay\\b|processing fee|redelivery fee|registration fee|₹\\s?[\\d,]+|A\\/c\\s?\\d+|IFSC\\s?[A-Z0-9]+|paise bhejo|पैसे (भेजें|भेजो|जमा)|फीस|शुल्क|પૈસા (મોકલ|જમા)|ફી",
      r: { en: "Asks for money, a fee or a bank transfer.", hi: "पैसे, फीस या बैंक ट्रांसफ़र मांगता है।", gu: "પૈસા, ફી કે બેંક ટ્રાન્સફર માંગે છે." } },
    { id: "kyc", w: 20, cat: "kyc_phishing", re: "(KYC|PAN|Aadhaar|आधार|પાન|આધાર)[^.\\n]{0,30}(update|verify|link|अपडेट|અપડેટ)|(update|verify|अपडेट|અપડેટ)[^.\\n]{0,20}(KYC|PAN|केवाईसी|કેવાયસી)|केवाईसी|કેવાયસી",
      r: { en: "KYC/PAN “update” requests through links are a classic phishing trick.", hi: "लिंक से KYC/PAN “अपडेट” कराना एक आम ठगी है।", gu: "લિંકથી KYC/PAN “અપડેટ” કરાવવું સામાન્ય છેતરપિંડી છે." } },
    { id: "returns", w: 30, cat: "investment", re: "guaranteed|\\d{2,3}% (returns|profit)|double your money|VIP (stock|trading)|IPO allotment|पैसा डबल|गारंटी|ગેરંટી|ડબલ",
      r: { en: "Promises unrealistic, guaranteed profits.", hi: "अवास्तविक, पक्के मुनाफ़े का वादा करता है।", gu: "અવાસ્તવિક, પાક્કા નફાનું વચન આપે છે." } },
    { id: "task", w: 30, cat: "task_job", re: "earn ₹?[\\d,–-]+ (daily|per day)|liking (youtube|videos)|rate (hotels|products)|work from home.*(daily|₹)|prepaid task|घर बैठे कमाएं|ઘરે બેઠા કમાઓ",
      r: { en: "Offers easy daily earnings for simple tasks. This is the task-job scam.", hi: "आसान काम के बदले रोज़ कमाई का लालच। यह टास्क-जॉब ठगी है।", gu: "સરળ કામ માટે રોજની કમાણીની લાલચ. આ ટાસ્ક-જોબ છેતરપિંડી છે." } },
    { id: "lottery", w: 30, cat: "lottery", re: "lottery|lucky draw|you (have )?won|KBC|jackpot|लॉटरी|इनाम जीत|आपने .* जीते|લોટરી|ઇનામ જીત",
      r: { en: "Says you won a prize you never entered for.", hi: "ऐसा इनाम जीतने की बात जिसमें आपने भाग ही नहीं लिया।", gu: "એવું ઇનામ જીત્યાનું કહે છે જેમાં તમે ભાગ જ લીધો નથી." } },
    { id: "family", w: 30, cat: "family_emergency", re: "(papa|mummy|maa|beta|mom|dad)[^.\\n]{0,40}(hospital|accident|police|trouble|phone (is )?(broken|kharab))|new number|naya number|mera phone kharab|नया नंबर|मेरा फ़ोन खराब|નવો નંબર|મારો ફોન બગડી",
      r: { en: "Pretends to be a relative in trouble on a new number. Call them on their old number first.", hi: "नए नंबर से मुसीबत में फंसे रिश्तेदार का नाटक। पहले पुराने नंबर पर फ़ोन करें।", gu: "નવા નંબરથી મુશ્કેલીમાં ફસાયેલા સગાનું નાટક. પહેલાં જૂના નંબર પર ફોન કરો." } },
    { id: "upi", w: 30, cat: "upi_collect", re: "(enter|share) (your )?(UPI )?PIN|collect request|to receive (money|refund)|scan (this )?QR to (receive|get)|पैसे पाने के लिए PIN|પૈસા મેળવવા PIN",
      r: { en: "You never need a UPI PIN or QR scan to RECEIVE money.", hi: "पैसे पाने के लिए कभी UPI PIN या QR स्कैन की ज़रूरत नहीं होती।", gu: "પૈસા મેળવવા માટે ક્યારેય UPI PIN કે QR સ્કેનની જરૂર નથી." } },
    { id: "sextortion", w: 35, cat: "sextortion", re: "(obscene|nude|private|recorded).{0,30}(video|call)|video viral|viral kar denge|वीडियो वायरल|વીડિયો વાયરલ",
      r: { en: "Blackmail threat. Don't pay; block, keep evidence and report.", hi: "ब्लैकमेल की धमकी। पैसे न दें; ब्लॉक करें, सबूत रखें और रिपोर्ट करें।", gu: "બ્લેકમેલની ધમકી. પૈસા ન આપો; બ્લોક કરો, પુરાવા રાખો અને રિપોર્ટ કરો." } },
    { id: "apk", w: 35, cat: "apk_malware", re: "\\.apk\\b|install (this|the) app|download (the )?app|एप डाउनलोड|ऐप डाउनलोड|એપ ડાઉનલોડ",
      r: { en: "Asks you to install an app from a link. Such apps can take over your phone.", hi: "लिंक से ऐप इंस्टॉल करवाता है। ऐसे ऐप फ़ोन पर कब्ज़ा कर सकते हैं।", gu: "લિંકથી એપ ઇન્સ્ટોલ કરાવે છે. આવી એપ ફોન પર કબજો કરી શકે છે." } },
    { id: "legal_threat", w: 25, cat: "digital_arrest", re: "police case|court case|legal action|penalty|illegal (items|activity)|money laundering|पुलिस केस|कानूनी कार्रवाई|जुर्माना|हिरासत|મની લોન્ડરિંગ|કાનૂની કાર્યવાહી|દંડ",
      r: { en: "Threatens a police case, penalty or legal action to frighten you.", hi: "डराने के लिए पुलिस केस, जुर्माना या कानूनी कार्रवाई की धमकी।", gu: "ડરાવવા માટે પોલીસ કેસ, દંડ કે કાનૂની કાર્યવાહીની ધમકી." } },
    { id: "lure", w: 25, cat: "investment", re: "(great|amazing|golden) (business|investment) opportunity|investment opportunity|part[- ]time job|earn from home|बिज़नेस का मौका|ઘરે બેઠા નોકરી",
      r: { en: "Unsolicited money-making “opportunity” from a stranger.", hi: "अनजान व्यक्ति से कमाई का बिन माँगा “मौका”।", gu: "અજાણી વ્યક્તિ તરફથી કમાણીની વણમાગી “તક”." } },
    { id: "channel", w: 12, cat: "general", re: "telegram|whatsapp (me|on)|contact (on|via) telegram",
      r: { en: "Moves you to Telegram or private chat, away from official channels.", hi: "आपको टेलीग्राम या निजी चैट पर ले जाता है।", gu: "તમને ટેલિગ્રામ કે ખાનગી ચેટ પર લઈ જાય છે." } },
    { id: "personal_no", w: 10, cat: "general", re: "(call|contact|संपर्क|સંપર્ક)[^.\\n]{0,40}(\\+91[\\s-]?)?[6-9]\\d{4}\\s?\\d{5}",
      r: { en: "Gives a personal mobile number instead of an official helpline.", hi: "आधिकारिक हेल्पलाइन की जगह निजी मोबाइल नंबर देता है।", gu: "સત્તાવાર હેલ્પલાઇનને બદલે અંગત મોબાઇલ નંબર આપે છે." } },
    /* the (?<!…) guards skip warnings such as "do not share this OTP", which genuine banks send */
    { id: "otp_ask", w: 30, cat: "kyc_phishing", re: "(?<!(do not|don'?t|never|mat|न|ન)\\s{1,3})(share|send|tell|bata(o|ye)|बताएं|જણાવો)[^.\\n]{0,20}\\bOTP\\b|OTP[^.\\n]{0,20}(?<!(do not|don'?t|never|mat|न|ન)\\s{1,3})(share|send|bhejo|बताएं|મોકલો)",
      r: { en: "Asks for your OTP. No bank or company ever asks for it.", hi: "आपका OTP मांगता है। कोई बैंक या कंपनी कभी OTP नहीं मांगती।", gu: "તમારો OTP માંગે છે. કોઈ બેંક કે કંપની ક્યારેય OTP માંગતી નથી." } }
  ],

  /* Signals that a message is genuine. They lower the score. */
  safeSignals: [
    { re: "do not share (this |your )?OTP|never share (your )?OTP|OTP किसी के साथ साझा न करें|OTP કોઈને ન આપો", w: -35 },
    { re: "has been delivered|order (is|has been) (shipped|delivered)|your order of", w: -10 }
  ],

  /* Official domains. A link containing a brand name but not ending in its official domain is a lookalike. */
  brands: {
    sbi: ["sbi.co.in", "onlinesbi.sbi", "sbi.bank.in"], hdfc: ["hdfcbank.com", "hdfc.bank.in"], icici: ["icicibank.com", "icici.bank.in"],
    axis: ["axisbank.com"], kotak: ["kotak.com"], pnb: ["pnbindia.in"], bob: ["bankofbaroda.in"],
    amazon: ["amazon.in", "amazon.com"], flipkart: ["flipkart.com"], fedex: ["fedex.com"], bluedart: ["bluedart.com"], dhl: ["dhl.com"],
    indiapost: ["indiapost.gov.in"], paytm: ["paytm.com"], phonepe: ["phonepe.com"], gpay: ["pay.google.com"],
    irctc: ["irctc.co.in"], uidai: ["uidai.gov.in"], incometax: ["incometax.gov.in"], epfo: ["epfindia.gov.in"],
    torrentpower: ["torrentpower.com"], ugvcl: ["ugvcl.com"], mgvcl: ["mgvcl.com"], dgvcl: ["dgvcl.com"], pgvcl: ["pgvcl.com"],
    netflix: ["netflix.com"], hotstar: ["hotstar.com"], jio: ["jio.com"], airtel: ["airtel.in", "airtel.com"], bsnl: ["bsnl.co.in"],
    myntra: ["myntra.com"], meesho: ["meesho.com"], swiggy: ["swiggy.com"], zomato: ["zomato.com"], whatsapp: ["whatsapp.com"],
    npci: ["npci.org.in"], licindia: ["licindia.in"], mahadiscom: ["mahadiscom.in"], tatapower: ["tatapower.com"], adanielectricity: ["adanielectricity.com"]
  },
  trustedSuffixes: [".gov.in", ".nic.in", ".bank.in"],
  shorteners: ["bit.ly", "tinyurl.com", "cutt.ly", "rb.gy", "t.ly", "is.gd", "shorturl.at", "goo.su"],
  riskyTlds: [".xyz", ".top", ".click", ".buzz", ".icu", ".shop", ".online", ".live", ".site", ".vip", ".cc",
              ".help", ".link", ".support", ".bid", ".cfd", ".sbs", ".rest", ".lol", ".club", ".store", ".website", ".cloud", ".life", ".pro", ".monster", ".cyou"],

  /* Known scam message templates (made up, based on common reported patterns).
     New messages are compared to these for similarity. */
  templates: [
    { cat: "digital_arrest", t: "This is inspector from cyber crime branch. A parcel in your name contains drugs and passports. FIR registered. You are under digital arrest. Do not disconnect the video call. Transfer money to RBI verification account to prove innocence." },
    { cat: "digital_arrest", t: "मैं सीबीआई से बोल रहा हूं। आपके आधार नंबर से मनी लॉन्ड्रिंग हुई है। आप डिजिटल अरेस्ट में हैं। किसी को मत बताना। जांच के लिए पैसे ट्रांसफर करें।" },
    { cat: "digital_arrest", t: "TRAI: your mobile number will be blocked in 2 hours due to illegal activity. Press 9 to talk to officer. Case registered with Mumbai police." },
    { cat: "kyc_phishing", t: "Dear customer your bank account will be blocked today. Update your PAN KYC immediately by clicking this link." },
    { cat: "kyc_phishing", t: "प्रिय ग्राहक आपका बैंक खाता आज बंद हो जाएगा। तुरंत केवाईसी अपडेट करें इस लिंक पर क्लिक करें।" },
    { cat: "kyc_phishing", t: "Your YONO account is suspended. Verify Aadhaar and PAN now to avoid permanent block. Click link." },
    { cat: "courier_fee", t: "Your package is held at customs. Pay a small redelivery fee within 24 hours or it will be returned to sender. Click to pay." },
    { cat: "courier_fee", t: "India Post: your parcel could not be delivered due to incomplete address. Update address and pay fee at link within 12 hours." },
    { cat: "electricity", t: "Dear consumer your electricity power will be disconnected tonight because your previous month bill was not updated. Contact electricity officer immediately." },
    { cat: "electricity", t: "પ્રિય ગ્રાહક, આજે રાત્રે તમારું વીજળી કનેક્શન કાપી નાખવામાં આવશે કારણ કે ગયા મહિનાનું બિલ અપડેટ નથી. તરત જ આ નંબર પર સંપર્ક કરો." },
    { cat: "electricity", t: "प्रिय उपभोक्ता आज रात आपकी बिजली काट दी जाएगी क्योंकि पिछला बिल अपडेट नहीं है। तुरंत बिजली अधिकारी से संपर्क करें।" },
    { cat: "investment", t: "Join our VIP stock trading group. Mentor gives guaranteed 300% returns in 30 days. Download app and deposit to start. Limited seats." },
    { cat: "investment", t: "IPO allotment guaranteed with institutional account. Earn daily profit. Install our trading app and invest now." },
    { cat: "task_job", t: "Part time job work from home. Earn 3000 to 8000 daily by liking YouTube videos and rating hotels. Contact HR on Telegram." },
    { cat: "task_job", t: "घर बैठे कमाएं रोज 5000 रुपये। सिर्फ वीडियो लाइक करें। टेलीग्राम पर संपर्क करें।" },
    { cat: "lottery", t: "Congratulations you have won 25 lakh in KBC lottery lucky draw. Pay processing fee and contact manager on WhatsApp to claim prize." },
    { cat: "lottery", t: "बधाई हो आपने KBC लॉटरी में 25 लाख रुपये जीते हैं। इनाम पाने के लिए प्रोसेसिंग फीस जमा करें।" },
    { cat: "family_emergency", t: "Papa this is my new number my phone is broken. I am in hospital urgent need money please send 20000 on this UPI now dont tell mummy." },
    { cat: "family_emergency", t: "Mummy main police station mein hun, mera phone kharab hai, is number par turant paise bhejo kisi ko mat batana." },
    { cat: "upi_collect", t: "You have received a refund. To receive money enter your UPI PIN in the collect request now." },
    { cat: "sextortion", t: "We have recorded your private video call. Pay now or we will make the video viral and send to your family." },
    { cat: "apk_malware", t: "Your traffic challan is pending. Download the eChallan app apk from this link to pay and avoid court case." }
  ],

  /* What to do, by verdict, in three languages */
  steps: {
    scam: { gu: ["પૈસા મોકલશો નહીં, લિંક પર ક્લિક કરશો નહીં", "OTP કે UPI PIN કોઈને આપશો નહીં", "નંબર બ્લૉક કરો અને રિપોર્ટ કરો", "પૈસા ગયા હોય તો તરત 1930 પર ફોન કરો", "cybercrime.gov.in પર ફરિયાદ નોંધાવો"],
            hi: ["पैसे न भेजें, लिंक पर क्लिक न करें", "OTP या UPI PIN किसी को न दें", "नंबर ब्लॉक करें और रिपोर्ट करें", "पैसे गए हों तो तुरंत 1930 पर कॉल करें", "cybercrime.gov.in पर शिकायत दर्ज करें"],
            en: ["Do not pay or click anything", "Never share an OTP or UPI PIN", "Block and report the number", "If money was sent, call 1930 immediately", "File a complaint at cybercrime.gov.in"] },
    suspicious: { gu: ["જવાબ આપશો નહીં", "સત્તાવાર વેબસાઇટ કે નંબર પરથી જાતે ખાતરી કરો", "કોઈ ફી કે ડિપોઝિટ ભરશો નહીં"],
                  hi: ["जवाब न दें", "आधिकारिक वेबसाइट या नंबर से खुद पुष्टि करें", "कोई फीस या डिपॉज़िट न भरें"],
                  en: ["Don’t reply yet", "Verify through the official website or number yourself", "Don’t pay any fee or deposit"] },
    safe: { gu: ["OTP કોઈને પણ ન કહો", "શંકા હોય તો સત્તાવાર એપ ખોલીને તપાસો"], hi: ["OTP किसी को न बताएं", "शक हो तो आधिकारिक ऐप खोलकर जांचें"], en: ["Never share an OTP", "When in doubt, check inside the official app"] }
  },
  explain: {
    scam: { gu: "આ સંદેશ છેતરપિંડી છે. પૈસા મોકલશો નહીં, લિંક ખોલશો નહીં અને કોઈ OTP કે બેંક વિગત આપશો નહીં. ફોન કાપી નાખો અને પરિવારને જણાવો.", hi: "यह संदेश धोखाधड़ी है। पैसे न भेजें, लिंक न खोलें और कोई OTP या बैंक जानकारी न दें। कॉल काट दें और परिवार को बताएं।", en: "This message is a scam. Do not send money, do not open the link, and do not share any OTP or bank details. Hang up and tell your family." },
    suspicious: { gu: "આ સંદેશ શંકાસ્પદ લાગે છે. જવાબ આપતા પહેલાં સત્તાવાર નંબર પર જાતે ફોન કરીને ખાતરી કરો.", hi: "यह संदेश संदिग्ध लगता है। जवाब देने से पहले आधिकारिक नंबर पर खुद फ़ोन करके पुष्टि करें।", en: "This message looks suspicious. Before replying, confirm it yourself by calling the official number." },
    safe: { gu: "આ સંદેશમાં છેતરપિંડીના મુખ્ય સંકેતો દેખાતા નથી. છતાં કોઈની સાથે OTP શેર કરશો નહીં.", hi: "इस संदेश में धोखाधड़ी के मुख्य संकेत नहीं दिखते। फिर भी किसी से OTP साझा न करें।", en: "No major scam signs found. Still, never share an OTP with anyone." }
  }
};
