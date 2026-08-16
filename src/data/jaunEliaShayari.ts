export interface Couplet {
  lines: string[];
  linesRoman: string[];
}

export interface FullGhazal {
  id: number;
  title: string;
  titleRoman: string;
  book: string;
  year?: string;
  theme: string;
  couplets: Couplet[];
  audioTrackId?: string; // YouTube video ID or audio identifier for Jaun Elia voice
  recitationTextDevanagari: string;
  recitationTextRoman: string;
  trivia?: string;
}

export const JAUN_ELIA_GHAZALS: FullGhazal[] = [
  {
    id: 1,
    title: 'बे-दिली क्या यूँ ही दिन गुज़र जाएँगे',
    titleRoman: 'Be-dili kya yunhi din guzar jayenge',
    book: 'शायद (Shayad)',
    year: '1991',
    theme: 'अस्तित्व और बेज़ारी (Existentialism & Melancholy)',
    audioTrackId: 'jKq1i5Z-nFw',
    recitationTextDevanagari: 'बे-दिली क्या यूँ ही दिन गुज़र जाएँगे... सिर्फ़ ज़िंदा रहे हम तो मर जाएँगे...',
    recitationTextRoman: 'Be-dili kya yunhi din guzar jayenge... Sirf zinda rahe hum to mar jayenge...',
    couplets: [
      {
        lines: [
          'बे-दिली क्या यूँ ही दिन गुज़र जाएँगे',
          'सिर्फ़ ज़िंदा रहे हम तो मर जाएँगे',
        ],
        linesRoman: [
          'Be-dili kya yunhi din guzar jayenge',
          'Sirf zinda rahe hum to mar jayenge',
        ],
      },
      {
        lines: [
          'रक़्स है रंग पर रंग रौरंग पर',
          'हम हवस-पेशा हैं क्या संवर जाएँगे',
        ],
        linesRoman: [
          'Raqs hai rang par rang raurang par',
          'Hum hawas-pesha hain kya sanwar jayenge',
        ],
      },
      {
        lines: [
          'सारी दुनिया के हैं सारे आलम के हैं',
          'हम किसी एक के हो के मर जाएँगे',
        ],
        linesRoman: [
          'Saari duniya ke hain saare aalam ke hain',
          'Hum kisi ek ke ho ke mar jayenge',
        ],
      },
      {
        lines: [
          'ख़्वाब की तरह हैं यादों की परवाज़ में',
          'हम खुली आँखों से देखते रह गए',
        ],
        linesRoman: [
          'Khwaab ki tarah hain yaadon ki parwaaz mein',
          'Hum khuli aankhon se dekhte reh gaye',
        ],
      },
      {
        lines: [
          'गर यूँ ही हम को दुख देते रहे लोग',
          'हम किसी दिन ज़माने से डर जाएँगे',
        ],
        linesRoman: [
          'Gar yunhi hum ko dukh dete rahe log',
          'Hum kisi din zamaane se darr jayenge',
        ],
      },
      {
        lines: [
          'जॉन एलिया ग़म-ए-दिल छुपाते रहो',
          'वर्ना आलम में हम बे-असर जाएँगे',
        ],
        linesRoman: [
          'Jaun Elia gham-e-dil chupaate raho',
          'Warna aalam mein hum be-asar jayenge',
        ],
      },
    ],
    trivia: 'जौन एलिया के पहले कविता संग्रह "शायद" की सबसे अमर ग़ज़लों में से एक।',
  },
  {
    id: 2,
    title: 'क्या तकल्लुफ़ करें ये कहने में',
    titleRoman: 'Kya takalluf karein ye kehne mein',
    book: 'यानी (Yaani)',
    year: '2003',
    theme: 'कड़वा सच और ईर्ष्या (Brutal Honesty & Jealousy)',
    audioTrackId: '9T_n07zF36o',
    recitationTextDevanagari: 'क्या तकल्लुफ़ करें ये कहने में... जो भी ख़ुश है हम उस से जलते हैं...',
    recitationTextRoman: 'Kya takalluf karein ye kehne mein... Jo bhi khush hai hum us se jalte hain...',
    couplets: [
      {
        lines: [
          'क्या तकल्लुफ़ करें ये कहने में',
          'जो भी ख़ुश है हम उस से जलते हैं',
        ],
        linesRoman: [
          'Kya takalluf karein ye kehne mein',
          'Jo bhi khush hai hum us se jalte hain',
        ],
      },
      {
        lines: [
          'है ग़नीमत कि हम से बे-परवा',
          'लोग बे-वजह बात करते हैं',
        ],
        linesRoman: [
          'Hai ghanimat ki hum se be-parwa',
          'Log be-wajah baat karte hain',
        ],
      },
      {
        lines: [
          'चंद छोटी दुकानें फूलों की',
          'रोज़ हम शाम को निकलते हैं',
        ],
        linesRoman: [
          'Chand choti dukaanein phoolon ki',
          'Roz hum shaam ko nikalte hain',
        ],
      },
      {
        lines: [
          'ज़ख़्म खाए हुए दिलों की तरह',
          'रात के दीप बुझते जलते हैं',
        ],
        linesRoman: [
          'Zakhm khaye hue dilon ki tarah',
          'Raat ke deep bujhte jalte hain',
        ],
      },
      {
        lines: [
          'देखते क्या हो हम को हैरत से',
          'हम भी आख़िर इंसान लगते हैं',
        ],
        linesRoman: [
          'Dekhte kya ho hum ko hairat se',
          'Hum bhi aakhir insaan lagte hain',
        ],
      },
      {
        lines: [
          'जॉन एलिया कोई उम्मीद न रख',
          'लोग बस वक़्त पर बदलते हैं',
        ],
        linesRoman: [
          'Jaun Elia koi umeed na rakh',
          'Log bas waqt par badalte hain',
        ],
      },
    ],
    trivia: 'जौन की यह ग़ज़ल इंसानी फ़ितरत और मुखौटों का बेबाक चित्रण करती है।',
  },
  {
    id: 3,
    title: 'तुम जब आओगी तो खोया हुआ पाओगी मुझे',
    titleRoman: 'Tum jab aaogi to khoya hua paogi mujhe',
    book: 'शायद (Shayad)',
    year: '1991',
    theme: 'तन्हाई और किताबें (Solitude & Literature)',
    audioTrackId: 'tgbNymZ7vqY',
    recitationTextDevanagari: 'तुम जब आओगी तो खोया हुआ पाओगी मुझे... मेरी तन्हाई में ख़्वाबों के सिवा कुछ भी नहीं...',
    recitationTextRoman: 'Tum jab aaogi to khoya hua paogi mujhe... Meri tanhaai mein khwaabon ke siwa kuch bhi nahin...',
    couplets: [
      {
        lines: [
          'तुम जब आओगी तो खोया हुआ पाओगी मुझे',
          'मेरी तन्हाई में ख़्वाबों के सिवा कुछ भी नहीं',
        ],
        linesRoman: [
          'Tum jab aaogi to khoya hua paogi mujhe',
          'Meri tanhaai mein khwaabon ke siwa kuch bhi nahin',
        ],
      },
      {
        lines: [
          'मिरे कमरे को सजाने की तमन्ना है तुम्हें',
          'मिरे कमरे में किताबों के सिवा कुछ भी नहीं',
        ],
        linesRoman: [
          'Mire kamre ko sajaane ki tamanna hai tumhein',
          'Mire kamre mein kitaabon ke siwa kuch bhi nahin',
        ],
      },
      {
        lines: [
          'इन किताबों ने बड़ा ज़ुल्म किया है मुझ पर',
          'इन में इक रमज़ है जिस रमज़ का मारा हूँ मैं',
        ],
        linesRoman: [
          'In kitaabon ne bada zulam kiya hai mujh par',
          'In mein ik ramz hai jis ramz ka maara hoon main',
        ],
      },
      {
        lines: [
          'रात भर जागते रहने की सज़ा पाता हूँ',
          'सुबह दम धूप में साए के सिवा कुछ भी नहीं',
        ],
        linesRoman: [
          'Raat bhar jaagte rehne ki saza paata hoon',
          'Subah dam dhoop mein saaye ke siwa kuch bhi nahin',
        ],
      },
      {
        lines: [
          'ज़िंदगी तू ने मुझे क़ब्र से कम दी है ज़मीं',
          'पाँव फैलाऊँ तो दीवार में सर लगता है',
        ],
        linesRoman: [
          'Zindagi tu ne mujhe qabr se kam di hai zameen',
          'Paaon phailaun to deewaar mein sar lagta hai',
        ],
      },
    ],
    trivia: 'जौन के कमरे और उनकी किताबों के प्रति दीवानगी का सबसे मशहूर अफ़्साना।',
  },
  {
    id: 4,
    title: 'कितनी दिलकश हो तुम कितना दिल-जू हूँ मैं',
    titleRoman: 'Kitni dilkash ho tum kitna dil-joo hoon main',
    book: 'गुमान (Gumaan)',
    year: '2004',
    theme: 'फ़ना और इश्क़ (Love & Mortality)',
    audioTrackId: 'uLp3o3XqG20',
    recitationTextDevanagari: 'कितनी दिलकश हो तुम कितना दिल-जू हूँ मैं... क्या सितम है कि हम लोग कल मर जाएँगे...',
    recitationTextRoman: 'Kitni dilkash ho tum kitna dil-joo hoon main... Kya sitam hai ki hum log kal mar jayenge...',
    couplets: [
      {
        lines: [
          'कितनी दिलकश हो तुम कितना दिल-जू हूँ मैं',
          'क्या सितम है कि हम लोग कल मर जाएँगे',
        ],
        linesRoman: [
          'Kitni dilkash ho tum kitna dil-joo hoon main',
          'Kya sitam hai ki hum log kal mar jayenge',
        ],
      },
      {
        lines: [
          'है ग़नीमत कि हम मिल रहे हैं यहाँ',
          'कल न तुम होगी न मैं यहाँ हूँगा',
        ],
        linesRoman: [
          'Hai ghanimat ki hum mil rahe hain yahan',
          'Kal na tum hogi na main yahan hounga',
        ],
      },
      {
        lines: [
          'चाँद चढ़ कर घटाओं में छुप जाएगा',
          'हम अंधेरों में भटके हुए रह गए',
        ],
        linesRoman: [
          'Chaand chadh kar ghataon mein chup jaayega',
          'Hum andheron mein bhatke hue reh gaye',
        ],
      },
      {
        lines: [
          'अपने पहलू में तुझ को बिठा कर सदा',
          'ख़ुद को महरूम पाता हूँ तन्हा हूँ मैं',
        ],
        linesRoman: [
          'Apne pehlu mein tujh ko bitha kar sada',
          'Khud ko mehroom paata hoon tanha hoon main',
        ],
      },
      {
        lines: [
          'जॉन एलिया की बातों का चर्चा है पर',
          'उस के दिल के फ़साने सुने कौन अब',
        ],
        linesRoman: [
          'Jaun Elia ki baaton ka charcha hai par',
          'Us ke dil ke fasaane sune kaun ab',
        ],
      },
    ],
    trivia: 'मौत की अनिवार्यता और प्यार की क्षणभंगुरता पर जौन का सबसे गहरा फ़लसफ़ा।',
  },
  {
    id: 5,
    title: 'मैं भी बहुत अजीब हूँ इतना अजीब हूँ कि बस',
    titleRoman: 'Main bhi bahut ajeeb hoon itna ajeeb hoon ki bas',
    book: 'लेकिन (Lekin)',
    year: '2006',
    theme: 'आत्म-विनाश और बेपरवाही (Self-Destruction)',
    audioTrackId: 'pXgM2jHqFw0',
    recitationTextDevanagari: 'मैं भी बहुत अजीब हूँ इतना अजीब हूँ कि बस... ख़ुद को तबाह कर लिया और मलाल भी नहीं...',
    recitationTextRoman: 'Main bhi bahut ajeeb hoon itna ajeeb hoon ki bas... Khud ko tabaah kar liya aur malaal bhi nahin...',
    couplets: [
      {
        lines: [
          'मैं भी बहुत अजीब हूँ इतना अजीब हूँ कि बस',
          'ख़ुद को तबाह कर लिया और मलाल भी नहीं',
        ],
        linesRoman: [
          'Main bhi bahut ajeeb hoon itna ajeeb hoon ki bas',
          'Khud ko tabaah kar liya aur malaal bhi nahin',
        ],
      },
      {
        lines: [
          'ज़िंदगी किस तरह बसर होगी',
          'दिल नहीं लग रहा मोहब्बत में',
        ],
        linesRoman: [
          'Zindagi kis tarah basar hogi',
          'Dil nahin lag raha mohabbat mein',
        ],
      },
      {
        lines: [
          'हम को यारों ने याद भी न रखा',
          'जॉन यारों के यार थे हम तो',
        ],
        linesRoman: [
          'Hum ko yaaron ne yaad bhi na rakha',
          'Jaun yaaron ke yaar the hum to',
        ],
      },
      {
        lines: [
          'दर-हक़ीक़त हम अपने आप से थे',
          'वर्ना तुम से कोई गिला न रहा',
        ],
        linesRoman: [
          'Dar-haqeeqat hum apne aap se the',
          'Warna tum se koi gila na raha',
        ],
      },
      {
        lines: [
          'एक हुनर है जो कर गया हूँ मैं',
          'सब के दिल से उतर गया हूँ मैं',
        ],
        linesRoman: [
          'Ek hunar hai jo kar gaya hoon main',
          'Sab ke dil se utar gaya hoon main',
        ],
      },
    ],
    trivia: 'जौन एलिया का वो शेर जो हर टूटे हुए शायर की आवाज़ बन गया।',
  },
  {
    id: 6,
    title: 'उस की उम्मीद-ए-नाज़ का हम से ये मान था कि आप',
    titleRoman: 'Us ki umeed-e-naaz ka hum se ye maan tha ki aap',
    book: 'शायद (Shayad)',
    year: '1991',
    theme: 'उम्र का गुज़रना (Passage of Time)',
    audioTrackId: 'jKq1i5Z-nFw',
    recitationTextDevanagari: 'उस की उम्मीद-ए-नाज़ का हम से ये मान था कि आप... उम्र गुज़ार दीजिए उम्र गुज़ार दी गई...',
    recitationTextRoman: 'Us ki umeed-e-naaz ka hum se ye maan tha ki aap... Umr guzaar dijiye umr guzaar di gayi...',
    couplets: [
      {
        lines: [
          'उस की उम्मीद-ए-नाज़ का हम से ये मान था कि आप',
          'उम्र गुज़ार दीजिए उम्र गुज़ार दी गई',
        ],
        linesRoman: [
          'Us ki umeed-e-naaz ka hum se ye maan tha ki aap',
          'Umr guzaar dijiye umr guzaar di gayi',
        ],
      },
      {
        lines: [
          'हालत-ए-हाल के सबब हालत-ए-हाल ही गई',
          'शौक़ में कुछ नहीं गया शौक़ की ज़िंदगी गई',
        ],
        linesRoman: [
          'Haalat-e-haal ke sabab haalat-e-haal hi gayi',
          'Shauq mein kuch nahin gaya shauq ki zindagi gayi',
        ],
      },
      {
        lines: [
          'एक ही तो हवस रही है हमें',
          'ख़ुद को बे-पर्दा देखना था हमें',
        ],
        linesRoman: [
          'Ek hi to hawas rahi hai humein',
          'Khud ko be-parda dekhna tha humein',
        ],
      },
      {
        lines: [
          'शाम-ओ-सहर की गर्द में हम तो बिखर गए',
          'वो जो मिले थे राह में आगे निकल गए',
        ],
        linesRoman: [
          'Shaam-o-sehar ki gard mein hum to bikhar gaye',
          'Wo jo mile the raah mein aage nikal gaye',
        ],
      },
      {
        lines: [
          'जॉन एलिया का नाम न लीजिए बज़्म में',
          'एक शख़्स था जो दर्द का मारा गुज़र गया',
        ],
        linesRoman: [
          'Jaun Elia ka naam na lijiye bazm mein',
          'Ek shakhs tha jo dard ka maara guzar gaya',
        ],
      },
    ],
    trivia: 'मुशायरे में जब जौन इस ग़ज़ल को पढ़ते थे तो पूरा मजमा खामोश हो जाता था।',
  },
  {
    id: 7,
    title: 'शायद मुझे किसी से मोहब्बत नहीं हुई',
    titleRoman: 'Shayad mujhe kisi se mohabbat nahin hui',
    book: 'गोया (Goya)',
    year: '2008',
    theme: 'इश्क़ का भ्रम (Illusion of Love)',
    audioTrackId: '9T_n07zF36o',
    recitationTextDevanagari: 'शायद मुझे किसी से मोहब्बत नहीं हुई... लेकिन यक़ीन सब को दिलाता रहा हूँ मैं...',
    recitationTextRoman: 'Shayad mujhe kisi se mohabbat nahin hui... Lekin yaqeen sab ko dilaata raha hoon main...',
    couplets: [
      {
        lines: [
          'शायद मुझे किसी से मोहब्बत नहीं हुई',
          'लेकिन यक़ीन सब को दिलाता रहा हूँ मैं',
        ],
        linesRoman: [
          'Shayad mujhe kisi se mohabbat nahin hui',
          'Lekin yaqeen sab ko dilaata raha hoon main',
        ],
      },
      {
        lines: [
          'थी किसी शख़्स की तलाश मुझे',
          'मैं ने ख़ुद को ही इंतिख़ाब किया',
        ],
        linesRoman: [
          'Thi kisi shakhs ki talaash mujhe',
          'Main ne khud ko hi intikhaab kiya',
        ],
      },
      {
        lines: [
          'मेरी बाहों में बहकने की सज़ा भी सुन लो',
          'अब बहुत दूर तलक छोड़ के आऊँगा तुम्हें',
        ],
        linesRoman: [
          'Meri baahon mein behakne ki saza bhi sun lo',
          'Ab bahut door talak chhod ke aaunga tumhein',
        ],
      },
      {
        lines: [
          'मैं रहा उम्र भर जुदा ख़ुद से',
          'याद मैं ख़ुद को उम्र भर आया',
        ],
        linesRoman: [
          'Main raha umr bhar juda khud se',
          'Yaad main khud ko umr bhar aaya',
        ],
      },
      {
        lines: [
          'अब तो घबरा के ये कहते हैं कि मर जाएँगे',
          'मर के भी चैन न पाया तो किधर जाएँगे',
        ],
        linesRoman: [
          'Ab to ghabra ke ye kehte hain ki mar jayenge',
          'Mar ke bhi chain na paaya to kidhar jayenge',
        ],
      },
    ],
    trivia: 'मोहब्बत के ढोंग और खुद से दूरी पर जौन का सबसे बेबाक कलाम।',
  },
  {
    id: 8,
    title: 'ये मुझे चैन क्यूँ नहीं पड़ता',
    titleRoman: 'Ye mujhe chain kyun nahin padta',
    book: 'शायद (Shayad)',
    year: '1991',
    theme: 'बेचैनी और तलाश (Restlessness & Yearning)',
    audioTrackId: 'tgbNymZ7vqY',
    recitationTextDevanagari: 'ये मुझे चैन क्यूँ नहीं पड़ता... एक ही शख़्स था जहान में क्या...',
    recitationTextRoman: 'Ye mujhe chain kyun nahin padta... Ek hi shakhs tha jahaan mein kya...',
    couplets: [
      {
        lines: [
          'ये मुझे चैन क्यूँ नहीं पड़ता',
          'एक ही शख़्स था जहान में क्या',
        ],
        linesRoman: [
          'Ye mujhe chain kyun nahin padta',
          'Ek hi shakhs tha jahaan mein kya',
        ],
      },
      {
        lines: [
          'यूँ जो तकता है आसमान को तू',
          'कोई रहता है आसमान में क्या',
        ],
        linesRoman: [
          'Yun jo takta hai aasmaan ko tu',
          'Koi rehta hai aasmaan mein kya',
        ],
      },
      {
        lines: [
          'अब मिरी कोई ज़िंदगी ही नहीं',
          'अब भी तुम मेरी ज़िंदगी हो क्या',
        ],
        linesRoman: [
          'Ab miri koi zindagi hi nahin',
          'Ab bhi tum meri zindagi ho kya',
        ],
      },
      {
        lines: [
          'कौन इस घर की देखभाल करे',
          'रोज़ इक चीज़ टूट जाती है',
        ],
        linesRoman: [
          'Kaun is ghar ki dekhbhaal kare',
          'Roz ik cheez toot jaati hai',
        ],
      },
      {
        lines: [
          'जॉन एलिया है नाम तेरा भी',
          'तू किसी के गुमान में है क्या',
        ],
        linesRoman: [
          'Jaun Elia hai naam tera bhi',
          'Tu kisi ke gumaan mein hai kya',
        ],
      },
    ],
    trivia: 'जौन की विरह वेदना और एक ही इंसान में पूरी दुनिया ढूँढने की कशमकश।',
  },
  {
    id: 9,
    title: 'मैं जो हूँ जॉन-एलिया हूँ जनाब',
    titleRoman: 'Main jo hoon Jaun-Elia hoon janaab',
    book: 'गुमान (Gumaan)',
    year: '2004',
    theme: 'ख़ुद्दारी और अंदाज़ (Dignity & Persona)',
    audioTrackId: 'uLp3o3XqG20',
    recitationTextDevanagari: 'मैं जो हूँ जॉन-एलिया हूँ जनाब... इस का बेहद लिहाज़ कीजेगा...',
    recitationTextRoman: 'Main jo hoon Jaun-Elia hoon janaab... Is ka behad lihaaz keejega...',
    couplets: [
      {
        lines: [
          'मैं जो हूँ जॉन-एलिया हूँ जनाब',
          'इस का बेहद लिहाज़ कीजेगा',
        ],
        linesRoman: [
          'Main jo hoon Jaun-Elia hoon janaab',
          'Is ka behad lihaaz keejega',
        ],
      },
      {
        lines: [
          'मुझ को आदत है रूठ जाने की',
          'आप मुझ को मना लिया कीजे',
        ],
        linesRoman: [
          'Mujh ko aadat hai rooth jaane ki',
          'Aap mujh ko mana liya keeje',
        ],
      },
      {
        lines: [
          'मुझ को छोड़ो कि मैं तो दीवाना हूँ',
          'तुम को क्या हो गया है दीवानो',
        ],
        linesRoman: [
          'Mujh ko chhodo ki main to deewaana hoon',
          'Tum ko kya ho gaya hai deewaano',
        ],
      },
      {
        lines: [
          'नया इक रिश्ता पैदा क्यूँ करें हम',
          'बिछड़ना है तो झगड़ा क्यूँ करें हम',
        ],
        linesRoman: [
          'Naya ik rishta paida kyun karein hum',
          'Bichhadna hai to jhagda kyun karein hum',
        ],
      },
      {
        lines: [
          'ख़ामोशी से अदा हो रस्म-ए-दूरी',
          'कोई हंगामा बरपा क्यूँ करें हम',
        ],
        linesRoman: [
          'Khaamoshi se ada ho rasm-e-doori',
          'Koi hangaama barpa kyun karein hum',
        ],
      },
    ],
    trivia: 'जौन एलिया का सिग्नेचर अंदाज़ और अपनी पहचान का अनोखा इज़हार।',
  },
  {
    id: 10,
    title: 'जो गुज़ारी न जा सकी हम से',
    titleRoman: 'Jo guzaari na jaa saki hum se',
    book: 'यानी (Yaani)',
    year: '2003',
    theme: 'ज़िंदगी की जंग (The Burden of Existence)',
    audioTrackId: 'pXgM2jHqFw0',
    recitationTextDevanagari: 'जो गुज़ारी न जा सकी हम से... हम ने वो ज़िंदगी गुज़ारी है...',
    recitationTextRoman: 'Jo guzaari na jaa saki hum se... Hum ne wo zindagi guzaari hai...',
    couplets: [
      {
        lines: [
          'जो गुज़ारी न जा सकी हम से',
          'हम ने वो ज़िंदगी गुज़ारी है',
        ],
        linesRoman: [
          'Jo guzaari na jaa saki hum se',
          'Hum ne wo zindagi guzaari hai',
        ],
      },
      {
        lines: [
          'हो रहा हूँ मैं किस तरह बर्बाद',
          'देखने वाले हाथ मलते हैं',
        ],
        linesRoman: [
          'Ho raha hoon main kis tarah barbaad',
          'Dekhne waale haath malte hain',
        ],
      },
      {
        lines: [
          'सारी गली सुनसान पड़ी थी बाद-ए-फ़ना के पेचों में',
          'उस खिड़की पर कोई नहीं था जिस खिड़की पर होना था',
        ],
        linesRoman: [
          'Saari gali sunsaan padi thi baad-e-fana ke pechon mein',
          'Us khidki par koi nahin tha jis khidki par hona tha',
        ],
      },
      {
        lines: [
          'चारागर को भी अता हो ख़ैर-ओ-आफ़ियत की भीक',
          'हम मरीज़-ए-इश्क़ हैं बीमार-ए-तन कोई नहीं',
        ],
        linesRoman: [
          'Chaaragar ko bhi ata ho khair-o-aafiyat ki bheek',
          'Hum mareez-e-ishq hain beemaar-e-tan koi nahin',
        ],
      },
      {
        lines: [
          'आख़िरी बार दीद कर लीजे',
          'हम चले अब कभी न आएँगे',
        ],
        linesRoman: [
          'Aakhiri baar deed kar leeje',
          'Hum chale ab kabhi na aayenge',
        ],
      },
    ],
    trivia: 'अपनी नाकामी और ज़िंदगी की मजबूरी को शायरी में ढालने की पराकाष्ठा।',
  },
];

// Backwards compatibility list
export const JAUN_ELIA_SHAYARI = JAUN_ELIA_GHAZALS.flatMap((g) =>
  g.couplets.map((c, idx) => ({
    id: g.id * 10 + idx,
    ghazalId: g.id,
    ghazalTitle: g.title,
    lines: c.lines,
    linesRoman: c.linesRoman,
  }))
);

export interface JaunEliaQuote {
  id: number;
  quoteDevanagari: string;
  quoteRoman: string;
  source: string;
  category: string;
}

export const JAUN_ELIA_QUOTES: JaunEliaQuote[] = [
  {
    id: 1,
    quoteDevanagari: 'मैं किसी को नसीहत नहीं करता, क्योंकि मैं खुद एक बिगड़ा हुआ आदमी हूँ।',
    quoteRoman: 'Main kisi ko naseehat nahin karta, kyunki main khud ek bigda hua aadmi hoon.',
    source: 'दीबाचा • शायद (Preface to Shayad)',
    category: 'आत्म-स्वीकृति (Self-Reflection)',
  },
  {
    id: 2,
    quoteDevanagari: 'यह शायरी नहीं, मेरा लहू है जो कागज़ पर सूख गया है।',
    quoteRoman: 'Yeh shayari nahin, mera lahu hai jo kaagaz par sookh gaya hai.',
    source: 'मुसाहबा (Interview 1996)',
    category: 'शायरी और दर्द (Poetry & Soul)',
  },
  {
    id: 3,
    quoteDevanagari: 'किताबें इंसान की सबसे वफ़ादार दोस्त हैं, क्योंकि वो कभी छोड़ कर नहीं जातीं।',
    quoteRoman: 'Kitaabein insaan ki sabse wafadaar dost hain, kyunki wo kabhi chhod kar nahi jaateen.',
    source: 'निबंध • किताबों का कमरा',
    category: 'किताबें और इल्म (Books & Solitude)',
  },
  {
    id: 4,
    quoteDevanagari: 'इश्क़ जब तक मुकम्मल न हो, इश्क़ रहता है; मुकम्मल होते ही तजुर्बा बन जाता है।',
    quoteRoman: 'Ishq jab tak mukammal na ho, ishq rehta hai; mukammal hote hi tajurba ban jaata hai.',
    source: 'यानी • ख़यालात',
    category: 'इश्क़ और हक़ीक़त (Love & Experience)',
  },
  {
    id: 5,
    quoteDevanagari: 'मेरी तन्हाई मेरी मिल्कियत है, इसमें किसी का दख़ल मुझे गवारा नहीं।',
    quoteRoman: 'Meri tanhaai meri milkiyat hai, ismein kisi ka dakhal mujhe gawara nahin.',
    source: 'डायरी के पन्ने (1989)',
    category: 'तन्हाई (Solitude)',
  },
  {
    id: 6,
    quoteDevanagari: 'अजीब बात है कि लोग सच सुनना भी चाहते हैं और नाराज़ भी हो जाते हैं।',
    quoteRoman: 'Ajeeb baat hai ki log sach sunna bhi chahte hain aur naraaz bhi ho jaate hain.',
    source: 'गुमान • फ़लसफ़ा',
    category: 'मानव स्वभाव (Human Nature)',
  },
  {
    id: 7,
    quoteDevanagari: 'ख़ुद को समझना ही सबसे बड़ा अज़ाब है, इंसान जितना गहरा सोचता है उतना अकेला हो जाता है।',
    quoteRoman: 'Khud ko samajhna hi sabse bada azaab hai, insaan jitna gehra sochta hai utna akela ho jaata hai.',
    source: 'लेकिन • चिंतन',
    category: 'गहन चिंतन (Deep Thought)',
  },
  {
    id: 8,
    quoteDevanagari: 'हम वो लोग हैं जो खुद अपनी बर्बादी का तमाशा चुपचाप बैठकर देखते हैं।',
    quoteRoman: 'Hum wo log hain jo khud apni barbaadi ka tamaasha chupchaap baithkar dekhte hain.',
    source: 'मुशायरा बातचीत • कराची',
    category: 'बेबसी (Melancholy)',
  },
  {
    id: 9,
    quoteDevanagari: 'जो बात दिल में है वो ज़ुबान पर आनी चाहिए, चाहे कितनी ही कड़वी क्यों न हो।',
    quoteRoman: 'Jo baat dil mein hai wo zubaan par aani chahiye, chahe kitni hi kadwi kyun na ho.',
    source: 'गोया • बेबाकी',
    category: 'सच और बेबाकी (Truth)',
  },
  {
    id: 10,
    quoteDevanagari: 'वक़्त ने सिखा दिया कि तन्हाई से बेहतर कोई हमसफ़र नहीं होता।',
    quoteRoman: 'Waqt ne sikha diya ki tanhaai se behtar koi hamsafar nahi hota.',
    source: 'अक़वाल-ए-जॉन',
    category: 'तन्हाई और वक़्त (Time & Solitude)',
  },
  {
    id: 11,
    quoteDevanagari: 'मैंने ज़िंदगी को इतनी नज़दीक से देखा है कि अब मुझे किसी से कोई शिकायत नहीं रही।',
    quoteRoman: 'Main ne zindagi ko itni nazdeek se dekha hai ki ab mujhe kisi se koi shikayat nahi rahi.',
    source: 'दीबाचा • यानी',
    category: 'ज़िंदगी का तजुर्बा (Life Lessons)',
  },
  {
    id: 12,
    quoteDevanagari: 'हम अगर खुद से न भागें, तो दुनिया की कोई ताकत हमें कैद नहीं कर सकती।',
    quoteRoman: 'Hum agar khud se na bhaagein, to duniya ki koi taaqat humein qaid nahi kar sakti.',
    source: 'शायद • आत्म-चिंतन',
    category: 'आज़ादी और आत्मा (Freedom)',
  },
  {
    id: 13,
    quoteDevanagari: 'शायरी कोई हुनर नहीं, शायरी तो रूह का बे-क़रार होना है।',
    quoteRoman: 'Shayari koi hunar nahin, shayari to rooh ka be-qaraar hona hai.',
    source: 'मुशायरा भाषण • दिल्ली',
    category: 'शायरी का मर्म (Essence of Poetry)',
  },
  {
    id: 14,
    quoteDevanagari: 'मुझे लोगों से कोई शिकायत नहीं, मुझे तो सिर्फ अपनी सादगी पर अफ़सोस होता है।',
    quoteRoman: 'Mujhe logon se koi shikayat nahin, mujhe to sirf apni saadgi par afsos hota hai.',
    source: 'गुमान • विचार',
    category: 'सादगी और दर्द (Innocence)',
  },
  {
    id: 15,
    quoteDevanagari: 'जो इंसान अपने कमरे में किताबों के साथ खुश रह सकता है, उसे किसी महफ़िल की ज़रूरत नहीं।',
    quoteRoman: 'Jo insaan apne kamre mein kitaabon ke saath khush reh sakta hai, use kisi mehfil ki zaroorat nahin.',
    source: 'निबंध • एकांत का सुख',
    category: 'किताबें और एकांत (Solitude & Books)',
  },
  {
    id: 16,
    quoteDevanagari: 'रिश्ते जब बोझ बन जाएँ तो उन्हें निभाना नहीं, अलविदा कह देना बेहतर है।',
    quoteRoman: 'Rishte jab bojh ban jaayein to unhein nibhana nahin, alvida keh dena behtar hai.',
    source: 'यानी • ख़ुतूत',
    category: 'रिश्ते और सच्चाई (Relationships)',
  },
  {
    id: 17,
    quoteDevanagari: 'ज़िंदगी गुज़ारने का सबसे अच्छा तरीका यह है कि किसी से कोई उम्मीद न रखी जाए।',
    quoteRoman: 'Zindagi guzaarne ka sabse achha tareeqa yeh hai ki kisi se koi umeed na rakhi jaaye.',
    source: 'दीबाचा • लेकिन',
    category: 'उम्मीद और बेपरवाही (Expectations)',
  },
  {
    id: 18,
    quoteDevanagari: 'हम अपनी मौत से पहले कई बार मरते हैं, हर उस लम्हे में जब हमारा कोई ख़्वाब टूटता है।',
    quoteRoman: 'Hum apni maut se pehle kayi baar marte hain, har us lamhe mein jab humara koi khwaab toot-ta hai.',
    source: 'डायरी 1994',
    category: 'ख़्वाब और हक़ीक़त (Dreams & Mortality)',
  },
  {
    id: 19,
    quoteDevanagari: 'सच बोलना पागलपन समझा जाता है उस समाज में जहाँ झूठ का सिक्का चलता हो।',
    quoteRoman: 'Sach bolna pagalpan samjha jaata hai us samaaj mein jahaan jhooth ka sikka chalta ho.',
    source: 'गोया • बेबाक कलाम',
    category: 'समाज और सच (Society & Truth)',
  },
  {
    id: 20,
    quoteDevanagari: 'ख़ामोशी कोई कमज़ोरी नहीं, ये उन लोगों का जवाब है जो अल्फ़ाज़ के क़ाबिल नहीं होते।',
    quoteRoman: 'Khaamoshi koi kamzori nahin, ye un logon ka jawaab hai jo alfaaz ke qaabil nahin hote.',
    source: 'शायद • चिंतन',
    category: 'ख़ामोशी का वज़न (Silence)',
  },
];

/**
 * Returns today's daily quote based on the current date string
 */
export const getDailyJaunEliaQuote = (date: Date = new Date()): JaunEliaQuote => {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
  );
  const index = Math.abs(dayOfYear) % JAUN_ELIA_QUOTES.length;
  return JAUN_ELIA_QUOTES[index];
};

/**
 * Simulates fetching a random daily quote with optional delay for visual polish
 */
export const fetchRandomJaunEliaQuote = async (excludeId?: number): Promise<JaunEliaQuote> => {
  // Add small async promise delay to allow nice UI animation
  await new Promise((resolve) => setTimeout(resolve, 350));
  const available = JAUN_ELIA_QUOTES.filter((q) => q.id !== excludeId);
  const randomIndex = Math.floor(Math.random() * (available.length || JAUN_ELIA_QUOTES.length));
  return available[randomIndex] || JAUN_ELIA_QUOTES[0];
};

