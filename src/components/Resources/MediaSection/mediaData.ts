// src/components/Resources/MediaSection/mediaData.ts
//
// Press items are shown as originally published: third-party headlines and
// quotes are not rewritten, so older items carry the company's former name.
import { VIDEOS, youtubePoster, youtubeWatchUrl } from "@/data/siteContent";

export type MediaItem = {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  link: string;
};

const mediaData: MediaItem[] = [
  {
    id: 16,
    title: "Featured in The Times of India Ecopreneur: Alok Kumar's green technology helps industry cut fuel costs and carbon emissions",
    date: "July 21, 2026",
    excerpt:
      "SGT HydroEdge is featured in The Times of India Ecopreneur's Eco Heroes series. The story covers how founder Alok Kumar is making industrial decarbonisation practical today, helping businesses reduce fuel use and emissions without replacing the engines, generator sets and burners they already run.",
    image: "https://static.toiimg.com/thumb/msid-132531996,imgsize-228348,width-1000,resizemode-4/132531996.jpg",
    link: "https://ecopreneur.timesofindia.com/stories/eco-heroes/alok-kumars-green-technology-helps-industry-cut-fuel-costs-and-carbon-emissions/articleshow/132531890.cms",
  },
  {
    id: 15,
    title: "How Green Hydrogen Can Reduce Emissions from DG Sets: A Practical Roadmap for India",
    date: "February 3, 2026",
    excerpt:
      " Diesel generators (DG sets) remain the backbone of India’s industrial and commercial reliability, powering factories, data centres, hospitals, construction sites, institutions, and telecom networks",
    image: "https://www.renewablemirror.com/wp-content/uploads/2026/02/Screenshot-2026-02-03-151934-1.jpg",
    link: "https://www.renewablemirror.com/how-green-hydrogen-can-reduce-emissions-from-dg-sets-a-practical-roadmap-for-india/",
  },
  {
    id: 14,
    title: "Budget 2026 Expectations LIVE: टारगेटेड टैक्स छूट की डिमांड",
    date: "January 27, 2026",
    excerpt:
      "आलोक कुमार, फाउंडर, Saarthi GreenTech के मुताबिक, “आने वाले केंद्रीय बजट में सरकार के पास इनोवेशन और सस्टेनेबिलिटी पर होने वाले खर्च का असर और मजबूत करने का बड़ा मौका है. सबसे पहले, स्टार्टअप इंडिया ने अच्छी शुरुआत की है, लेकिन इसका फायदा तब और बढ़ेगा जब फंडिंग उन स्टार्टअप्स को दी जाए जो सिर्फ आइडिया स्टेज पर नहीं हैं, बल्कि जिनके सॉल्यूशंस जमीन पर लागू हो चुके हैं और जिनका असर मापा जा सकता है. नतीजों से जुड़ी फंडिंग स्टार्टअप्स को स्केल करने में मदद करेगी, सिर्फ प्रयोग तक सीमित नहीं रखेगी.दूसरे, बजट में ऐसी टारगेटेड टैक्स छूट लाई जानी चाहिए जो सीधे तौर पर प्रदूषण कम करने, ईंधन की बचत बढ़ाने और इंडस्ट्रियल एमिशन घटाने वाली टेक्नोलॉजी को बढ़ावा दे. खासतौर पर लॉजिस्टिक्स, पावर जेनरेशन और हेवी इंडस्ट्री जैसे सेक्टर्स में, जहां कार्बन उत्सर्जन कम करना मुश्किल होता है, वहां असरदार सस्टेनेबल टेक्नोलॉजी को अलग टैक्स ट्रीटमेंट मिलना चाहिए, ताकि इन्हें तेजी से अपनाया जा सके. तीसरे, भारत में कार्बन क्रेडिट सिस्टम को भरोसेमंद और प्रभावी बनाना बेहद जरूरी है. इसके लिए साफ घरेलू गाइडलाइंस, पारदर्शी माप और जांच की व्यवस्था और नियमों का सख्त पालन जरूरी है. बड़ी कंपनियों के लिए स्कोप-3 एमिशन रिपोर्टिंग को चरणबद्ध तरीके से लागू किया जाना चाहिए, ताकि कंपनियों को तैयारी का समय मिले और कार्बन क्रेडिट से जुड़े फायदे भी मिल सकें. अगर यह सही ढंग से लागू हुआ, तो नियमों का पालन बोझ नहीं बल्कि ग्रोथ का मौका बन सकता है. इन कदमों से इनोवेशन, सस्टेनेबिलिटी और आर्थिक विकास एक साथ आगे बढ़ेंगे और भारत को जलवायु समाधान के क्षेत्र में वैश्विक लीडर बनाने में मदद मिलेगी.”",
    image: "https://images.news18.com/ibnkhabar/uploads/2026/01/budget-2026-1-2026-01-cdc152a5588482507cb25e7f23071418.jpg?impolicy=website&width=640&height=480",
    link: "https://hindi.news18.com/news/business/latest-budget-2026-live-news-expectations-income-tax-relief-to-middle-class-sectorwise-experts-view-livenews-ws-l-10110826.html",
  },
  {
    id: 13,
    title: "Union Budget 2026: Experts pinpoint key growth opportunities across sectors",
    date: "January 17, 2026",
    excerpt:
      "Alok Kumar, founder of Saarthi GreenTech, urges the Budget to reward innovations that cut emissions or industrial pollution. “Outcome-linked funding and targeted tax incentives can accelerate adoption of clean technologies. A functional carbon credit ecosystem will also turn compliance into growth opportunities,” he says.",
    image: "https://imgs.search.brave.com/EaQwN3d5-JqGIStMWjLrbE0fVKVr_lZCnHS0lG1b6Zg/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly95dDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tL3Qx/RW11Rzg2S0MxREVC/bjROcXBxSzFpSGxk/MnJqVzg5ZDBGakNs/Tk1vVXRGT1NOTFRT/eW0xVU1YaEMxV0ZY/Sl9aaS1ULURWZXpB/PXM5MDAtYy1rLWMw/eDAwZmZmZmZmLW5v/LXJq",
    link: "https://www.cnbctv18.com/budget/india-union-budget-2026-policy-priorities-growth-sectors-19822729.htm",
  },
  {
    id: 12,
    title: "Sugarmint : How Green Hydrogen Can Reduce Emissions from DG Sets",
    date: "January 14, 2026",
    excerpt:
      "Diesel generators (DG sets) remain the backbone of India's industrial and commercial reliability, powering factories, data centres, hospitals, construction sites, institutions, and telecom networks.",
    image: "https://sugermint.com/wp-content/uploads/2026/01/Alok-Kumar-%E2%80%93-Founder-Director-%E2%80%93-Saarthi-GreenTech-1152x720.jpg",
    link: "https://sugermint.com/how-green-hydrogen-can-reduce-emissions-from-dg-sets/",
  },
  {
    id: 11,
    title: "TimesTech : How Green Hydrogen Can Reduce Emissions from DG Sets",
    date: "January 14, 2026",
    excerpt:
      "Diesel generators (DG sets) remain the backbone of India's industrial and commercial reliability, powering factories, data centres, hospitals, construction sites, institutions, and telecom networks.",
    image: "https://timestech.in/wp-content/uploads/2026/01/Untitled-design-2026-01-14T111540.465-1.jpg",
    link: "https://timestech.in/how-green-hydrogen-can-reduce-emissions-from-dg-sets-a-practical-roadmap-for-india/",
  },
  {
    id: 10,
    title: "How Green Hydrogen Can Reduce Emissions from DG Sets: A Practical Roadmap for India",
    date: "January 14, 2026",
    excerpt:
      "Diesel generators (DG sets) remain the backbone of India's industrial and commercial reliability, powering factories, data centres, hospitals, construction sites, institutions, and telecom networks.",
    image: "https://electronicsbuzz.in/wp-content/uploads/2026/01/Green-Hydrogen_imresizer.jpg",
    link: "https://electronicsbuzz.in/how-green-hydrogen-can-reduce-emissions-from-dg-sets-a-practical-roadmap-for-india/",
  },
  {
    id: 9,
    title: "How Green Hydrogen will transform India's fuel future!",
    date: "December 24, 2025",
    excerpt:
      "This episode was originally recorded with  @ABPNews  and is shared here with their permission.In this in-depth podcast conversation, we discuss how hydrogen can function as an enhancer—not a replacement—for diesel, enabling meaningful emission reductions across real-world applications such as commercial trucks, generator sets, buses, and marine engines, without requiring changes to existing infrastructure.The discussion also touches on the journey of building climate-focused innovation at scale, and why sustainability does not need to come at the cost of performance or profitability. Clean energy solutions, when designed right, can be practical, measurable, and economically viable.",
    image: youtubePoster(VIDEOS.abpPodcast.youtubeId),
    link: youtubeWatchUrl(VIDEOS.abpPodcast.youtubeId),
  },
  {
    id: 8,
    title: "Green Hydrogen: The Clean Energy Alternative That Is Yet To Be",
    date: "December 16, 2025",
    excerpt:
      "India’s green hydrogen drive could spark a new era of clean industrial power, but high delivery costs and patchy availability may derail the momentum. Could decentralised, point-of-use hydrogen be the real game-changer?",
    image: "https://api.thesecretariat.in/the-secretariat-api/public//file/download-content-attachment?fileId=c86324417d2a42e2ab3a55de9cbf5943",
    link: "https://thesecretariat.in/article/india-s-green-hydrogen-bet-boom-or-bubble",
  },
  {
    id: 2,
    title: "Hydrogen Retrofits, India's Most Scalable Decarbonisation Path: Saarthi GreenTech's Alok Kumar",
    date: "December 09, 2025",
    excerpt:
      "At Saarthi Green, our approach is to keep the diesel engine architecture intact and layer a smart hydrogen system on top of it, said Alok Kumar, Director, Saarthi GreenTech, in an interview with Abha Rustagi, Associate Editor, Energetica India.",
    image: "https://www.energetica-india.net/images/entrevistas/NTYj6ty7R0Msjok3daAYenksu1yUrBaLSDnXYZm1G2dExQ1EltwGWd.jpg",
    link: "https://www.energetica-india.net/powerful-thoughts/online/alok-kumar",
  },
  {
    id: 1,
    title: "Green logistics: A shift towards sustainable future",
    date: "June 5, 2024",
    excerpt:
      "As the logistics industry spearheads economic development, it grapples with the urgent challenge of curbing its substantial carbon footprint...",
    image: "/images/media/green-logistics.png",
    link: "https://cargoinsights.co/green-logistics-a-shift-towards-sustainable-future/",
  },
  {
    id: 3,
    title: "Green Hydrogen Adoption: Where Does India Stand?",
    date: "May 21, 2024",
    excerpt:
      "Feature in Entrepreneur India on where India stands on green hydrogen adoption.",
    image: "https://assets.entrepreneur.com/content/3x2/2000/1716294282-Untitleddesign7.jpg?format=pjeg&auto=webp&crop=16:9&width=675&height=380",
    link: "https://www.entrepreneur.com/en-in/growth-strategies/green-hydrogen-adoption-where-does-india-stand/474456",
  },
  {
    id: 7,
    title: "Indo-Australian Innovation Takes Center Stage at Saarthi GreenTech’s Factory Inauguration in Pune by Paul Murphy, Bridging Continents for Sustainability",
    date: "April 11, 2024",
    excerpt:"Saarthi GreenTech, an Indo-Australian clean-tech company, has proudly announced the grand inauguration of its state-of-the-art factory in Chakan, Pune.",
    image: "https://www.marketinginasia.com/wp-content/uploads/2024/04/Indo-Australian-Innovation-Takes-Center-Stage-at-Saarthi-GreenTechs-Factory-Inauguration-in-Pune-by-Paul-Murphy-Bridging-Continents-for-Sustainability.jpg",
    link: "https://www.marketinginasia.com/indo-australian-innovation-takes-center-stage-at-saarthi-greentechs-factory-inauguration-in-pune-by-paul-murphy-bridging-continents-for-sustainability/",
  },
  {
    id: 6,
    title: "Saarthi Greentech launches Pune's first hydrogen fuel systems factory",
    date: "April 13, 2024",
    excerpt:
      "Saarthi GreenTech, an Indo-Australian clean-tech company, launched a state-of-the-art factory in Chakan, Pune. ",
    image: "https://www.hindustantimes.com/ht-img/img/2024/04/12/550x309/Saarthi-Greentech-unveils-Pune-s-first-factory-to-_1712947126942.jpg",
    link: "https://www.hindustantimes.com/cities/pune-news/bitsnbytes-know-about-startup-business-news-in-pune-101712947171038.html",
  },
  {
    id: 5,
    title: "Saarthi Greentech Unveils First Factory in Pune to Produce Hydrogen Fuel Systems That Aim to Reduce Fuel Consumption and Carbon Emissions in an Indo- Australian Collaboration",
    date: "April 22, 2024",
    excerpt:
      "Coverage of the Pune factory inauguration in April 2024.",
    image: "https://img.fuelcellsworks.com/wp-content/uploads/2024/04/2024-04-22_07-43-22-1-1.webp",
    link: "https://fuelcellsworks.com/news/saarthi-greentech-unveils-first-factory-in-pune-to-produce-hydrogen-fuel-systems-that-aim-to-reduce-fuel-consumption-and-carbon-emissions-in-an-indo-australian-collaboration",
  },
  {
    id: 4,
    title: "Saarthi Greentech Unveils First Factory in Pune to Produce Hydrogen Fuel Systems That Aim to Reduce Fuel Consumption and Carbon Emissions in an Indo-Australian Collaboration",
    date: "April 22, 2024",
    excerpt:
      "This factory represents a significant step forward for Saarthi GreenTech, making it India’s first manufacturing & assembly unit for Saarthi GreenTech’s innovative products to be sold in India as well as exported to global markets like Australia, Middle-East, Africa & the USA.",
    image: "https://hydrogen-central.com/wp-content/uploads/2024/04/hydrogen-fuel-systems.png",
    link: "https://hydrogen-central.com/saarthi-greentech-unveils-first-factory-in-pune-to-produce-hydrogen-fuel-systems-that-aim-to-reduce-fuel-consumption-and-carbon-emissions-in-an-indo-australian-collaboration/",
  },
];

export default mediaData;
