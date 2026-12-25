export type Language = 'en' | 'bn';

export type ExpertiseCategory =
  | 'all'
  | 'congenital'
  | 'abdomen'
  | 'urology'
  | 'head_neck';

export interface ExpertiseItem {
  id: string;
  index: string;
  category: Exclude<ExpertiseCategory, 'all'>;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  whenToConsultEn: string[];
  whenToConsultBn: string[];
  careApproachEn: string;
  careApproachBn: string;
}

export interface CredentialItem {
  id: string;
  roleEn: string;
  roleBn: string;
  institutionEn: string;
  institutionBn: string;
  noteEn: string;
  noteBn: string;
  periodLabelEn: string;
  periodLabelBn: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  altEn: string;
  altBn: string;
  captionEn: string;
  captionBn: string;
  figure: string;
}

export interface FaqItem {
  id: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}

export const PRACTICE_CONTACT = {
  phoneDisplay: '+91 93391 07278',
  phoneRaw: '9339107278',
  phoneHref: 'tel:+919339107278',
  whatsappHref: 'https://wa.me/919339107278',
  berhamporeClinicEn: 'Plasma Diagnostic, Laldighi, Berhampore, Murshidabad — 742101',
  berhamporeClinicBn: 'প্লাজমা ডায়াগনস্টিক, লালদিঘি, বহরমপুর, মুর্শিদাবাদ — ৭৪২১০১',
  kolkataAffiliationEn: 'R. G. Kar Medical College & Hospital, Kolkata',
  kolkataAffiliationBn: 'আর. জি. কর মেডিক্যাল কলেজ ও হাসপাতাল, কলকাতা',
};

export const CLINIC_PHOTOS = {
  logo: '/assets/optimized/logo.webp',
  heroPortrait: '/assets/optimized/hero-portrait.webp',
  aboutPortrait: '/assets/optimized/ward-1.webp',
  mchPoster: '/assets/optimized/mch-poster.webp',
  plasmaFacade: '/assets/optimized/plasma-diagnostic.webp',
  servicesPoster: '/assets/optimized/services-poster.webp',
};

export interface AwarenessPoster {
  id: string;
  src: string;
  ratio: '16:9' | '1:1' | '4:5';
  titleEn: string;
  titleBn: string;
  captionEn: string;
  captionBn: string;
  downloadName: string;
}

export const AWARENESS_POSTERS: AwarenessPoster[] = [
  {
    id: 'poster-pediatric-banner',
    src: '/assets/optimized/practice-banner.webp',
    ratio: '16:9',
    titleEn: 'Practice & Berhampore Chamber Banner',
    titleBn: 'পরিচিতি ও বহরমপুর চেম্বার ব্যানার',
    captionEn: 'Overview of Dr. D D Pramanik’s credentials and Laldighi, Berhampore chamber address.',
    captionBn: 'ডা. ডি ডি প্রামাণিকের শিক্ষাগত যোগ্যতা ও লালদিঘি, বহরমপুর চেম্বারের সম্পূর্ণ ঠিকানা।',
    downloadName: 'Dr-D-D-Pramanik-Practice-Banner.webp',
  },
  {
    id: 'poster-treatments-bn',
    src: '/assets/optimized/treatments-bn.webp',
    ratio: '1:1',
    titleEn: 'Surgical Conditions Treated',
    titleBn: 'যেসব চিকিৎসা ও অস্ত্রোপচার করেন',
    captionEn: 'Key pediatric abdominal, urinary, hernia, congenital, and tumour care.',
    captionBn: 'পেটের সমস্যা, মূত্রনালী, হার্নিয়া, জন্মগত ক্রুটি ও টিউমার সার্জারি।',
    downloadName: 'Dr-D-D-Pramanik-Treatments-Bangla.webp',
  },
  {
    id: 'poster-berhampore-specialist',
    src: '/assets/optimized/child-specialist.webp',
    ratio: '1:1',
    titleEn: 'Advanced & Safe Child Surgery',
    titleBn: 'শিশুদের উন্নত ও নিরাপদ সার্জারি',
    captionEn: 'Specialist pediatric surgical overview with full qualifications & contact.',
    captionBn: 'সম্পূর্ণ যোগ্যতা ও যোগাযোগসহ শিশুদের নিরাপদ অস্ত্রোপচারের তথ্য।',
    downloadName: 'Dr-D-D-Pramanik-Child-Specialist.webp',
  },
  {
    id: 'poster-right-advice',
    src: '/assets/optimized/timely-advice.webp',
    ratio: '4:5',
    titleEn: 'Timely Guidance Without Worry',
    titleBn: 'দুশ্চিন্তা নয়, সঠিক পরামর্শ নিন',
    captionEn: 'Encouraging parents to seek timely specialist pediatric surgical consultation.',
    captionBn: 'শিশুর ছোট্ট শরীরে বড় সমস্যায় ভয় না পেয়ে সময়মতো বিশেষজ্ঞের পরামর্শ নিন।',
    downloadName: 'Dr-D-D-Pramanik-Timely-Advice.webp',
  },
  {
    id: 'poster-right-surgeon',
    src: '/assets/optimized/right-surgeon.webp',
    ratio: '4:5',
    titleEn: 'Choosing the Right Child Surgeon',
    titleBn: 'শিশুর জন্য সঠিক সার্জন',
    captionEn: 'Highlighting core areas: hernia, urinary tract, congenital defects, and lumps.',
    captionBn: 'হার্নিয়া, মূত্রনালী, জন্মগত ক্রুটি ও টিউমার চিকিৎসায় অভিজ্ঞ শিশু সার্জন।',
    downloadName: 'Dr-D-D-Pramanik-Right-Surgeon.webp',
  },
  {
    id: 'poster-gentle-hands',
    src: '/assets/optimized/gentle-care.webp',
    ratio: '4:5',
    titleEn: 'Gentle Hands for Every Child',
    titleBn: 'শিশুর সুস্থতায়, সঠিক হাতের যত্ন',
    captionEn: 'Compassionate pediatric surgical care in Berhampore with direct phone guidance.',
    captionBn: 'বহরমপুরে শিশুদের নিরাপদ অস্ত্রোপচার ও সরাসরি যোগাযোগের তথ্য।',
    downloadName: 'Dr-D-D-Pramanik-Gentle-Care.webp',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ward-bond-1',
    src: '/assets/optimized/ward-1.webp',
    altEn: 'Dr. Dibyarup Dutta Pramanik holding and comforting a young child in the clinic',
    altBn: 'হাসপাতালে এক ছোট্ট শিশুকে কোলে নিয়ে স্নেহের সাথে দেখছেন ডা. দিব্যরূপ দত্ত প্রামাণিক',
    captionEn: 'Gentle bedside reassurance that helps young patients feel safe during recovery.',
    captionBn: 'সুস্থ হয়ে ওঠার পথে প্রতিটি শিশুর মনে সাহস ও আশ্বাস জোগানো।',
    figure: 'Fig. 01',
  },
  {
    id: 'ward-bond-2',
    src: '/assets/optimized/ward-2.webp',
    altEn: 'Dr. Dibyarup Dutta Pramanik smiling warmly beside a child recovering in a pediatric ward',
    altBn: 'ওয়ার্ডে চিকিৎসাধীন এক শিশুর পাশে স্নেহভরে ডা. দিব্যরূপ দত্ত প্রামাণিক',
    captionEn: 'Personal, attentive follow-up throughout every stage of hospital care.',
    captionBn: 'হাসপাতালে থাকাকালীন প্রতিটি ধাপে ব্যক্তিগত ও নিবিড় পর্যবেক্ষণ।',
    figure: 'Fig. 02',
  },
  {
    id: 'ward-bond-3',
    src: '/assets/optimized/ward-3.webp',
    altEn: 'Dr. Dibyarup Dutta Pramanik holding a smiling pediatric patient presenting handmade yellow flowers',
    altBn: 'হাতে তৈরি হলুদ ফুলসহ এক হাস্যোজ্জ্বল শিশুকে কোলে নিয়ে ডা. প্রামাণিক',
    captionEn: 'Moments of gratitude and joy shared with recovering children and their families.',
    captionBn: 'সুস্থ শিশুদের হাসিমুখ ও ভালোবাসাই একজন শিশু সার্জনের সবচেয়ে বড় প্রাপ্তি।',
    figure: 'Fig. 03',
  },
  {
    id: 'ward-bond-4',
    src: '/assets/optimized/ward-4.webp',
    altEn: 'Dr. Dibyarup Dutta Pramanik with two young children holding paper flowers in the pediatric ward',
    altBn: 'শিশু ওয়ার্ডে দুই ছোট্ট বন্ধুর সাথে ডা. দিব্যরূপ দত্ত প্রামাণিক',
    captionEn: 'Building trust directly with children so clinical visits remain calm and hopeful.',
    captionBn: 'শিশুদের সাথে বন্ধুত্বপূর্ণ সম্পর্ক গড়ে তোলা, যাতে চিকিৎসা ভয়মুক্ত হয়।',
    figure: 'Fig. 04',
  },
  {
    id: 'ward-bond-5',
    src: '/assets/optimized/ward-5.webp',
    altEn: 'Dr. Dibyarup Dutta Pramanik standing with children and a mother in the pediatric surgical ward',
    altBn: 'শিশু ও তাদের মায়ের সাথে ডা. দিব্যরূপ দত্ত প্রামাণিক',
    captionEn: 'Partnering closely with parents at every milestone from diagnosis to full healing.',
    captionBn: 'রোগ নির্ণয় থেকে সম্পূর্ণ সুস্থতা—প্রতিটি পদক্ষেপে অভিভাবকদের পাশে থাকা।',
    figure: 'Fig. 05',
  },
];

export const EXPERTISE_CATEGORIES: Array<{
  id: ExpertiseCategory;
  labelEn: string;
  labelBn: string;
}> = [
  { id: 'all', labelEn: 'All Conditions', labelBn: 'সকল বিভাগ' },
  { id: 'urology', labelEn: 'Groin & Urology', labelBn: 'হর্নিয়া ও মূত্রনালী' },
  { id: 'abdomen', labelEn: 'Abdomen & GI', labelBn: 'পেট ও নাড়িভুঁড়ি' },
  { id: 'congenital', labelEn: 'Newborn & Birth Defects', labelBn: 'জন্মগত ক্রুটি' },
  { id: 'head_neck', labelEn: 'Lumps, Lip & Tongue', labelBn: 'গাঁট, ঠোঁট ও জিহ্বা' },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'hernia-hydrocele',
    index: '01',
    category: 'urology',
    titleEn: 'Hernia & Hydrocele',
    titleBn: 'বাচ্চার কুঁচকিতে বা অণ্ডকোষে ফোলা',
    summaryEn:
      'Safe, precision surgical evaluation and repair for inguinal hernia, umbilical hernia, and hydrocele in newborns, infants, and growing children.',
    summaryBn:
      'নবজাতক ও ছোট শিশুদের কুঁচকি বা নাভির হার্নিয়া এবং হাইড্রোসিলের নিরাপদ ও আধুনিক শল্যচিকিৎসা।',
    whenToConsultEn: [
      'A visible swelling in the groin or scrotum that grows when crying or coughing',
      'Persistent firmness, discomfort, or sudden redness over the groin swelling',
      'Fluid-filled painless swelling in the scrotum lasting beyond infancy',
    ],
    whenToConsultBn: [
      'কান্না বা কাশির সময় কুঁচকি বা অণ্ডকোষে ফোলা বেড়ে যাওয়া',
      'ফোলা অংশে ব্যথা, শক্ত ভাব বা হঠাৎ লালচে হয়ে যাওয়া',
      'দীর্ঘদিন ধরে অণ্ডকোষে জল জমে ফুলে থাকা',
    ],
    careApproachEn:
      'Day-care or short-stay gentle surgical repair tailored strictly to pediatric anatomy, with minimal scarring and quick return to play.',
    careApproachBn:
      'শিশুর বয়স ও শারীরিক গঠনের কথা মাথায় রেখে নিরাপদ, কম ক্ষতচিহ্নযুক্ত ও দ্রুত সুস্থতার উপযোগী আধুনিক সার্জারি।',
  },
  {
    id: 'testicular-problems',
    index: '02',
    category: 'urology',
    titleEn: 'Testicular Problems',
    titleBn: 'বাচ্চার অণ্ডকোষের সমস্যা',
    summaryEn:
      'Specialized care for undescended testis (cryptorchidism), retractile testis, testicular torsion, and acute scrotal swelling.',
    summaryBn:
      'অণ্ডকোষ নিচে না নামা, অণ্ডকোষে তীব্র ব্যথা বা হঠাৎ ফুলে যাওয়ার বিশেষজ্ঞ চিকিৎসা ও সময়মতো অস্ত্রোপচার।',
    whenToConsultEn: [
      'One or both testes not felt in the scrotum after birth or by 6 months',
      'Sudden severe pain or swelling in the scrotum (requires urgent assessment)',
      'Asymmetry or discomfort around the groin and scrotal area',
    ],
    whenToConsultBn: [
      'জন্মের পর বা ৬ মাস বয়সের মধ্যে অণ্ডকোষ থলিতে অনুভব না হওয়া',
      'অণ্ডকোষে হঠাৎ তীব্র ব্যথা বা ফুলে যাওয়া (জরুরি পরামর্শ প্রয়োজন)',
      'দুই পাশের আকারে স্পষ্ট পার্থক্য বা অস্বস্তি',
    ],
    careApproachEn:
      'Evidence-based timely orchidopexy and diagnostic evaluation designed to protect long-term testicular health and normal development.',
    careApproachBn:
      'ভবিষ্যতের সুস্থতা ও স্বাভাবিক বৃদ্ধির সুরক্ষায় সঠিক সময়ে বিজ্ঞানসম্মত পরীক্ষা ও নির্ভুল অস্ত্রোপচার।',
  },
  {
    id: 'stomach-appendicitis',
    index: '03',
    category: 'abdomen',
    titleEn: 'Stomach Pain & Appendicitis',
    titleBn: 'পেটে ব্যথা ও অ্যাপেন্ডিক্সের সমস্যা',
    summaryEn:
      'Careful diagnostic assessment and surgical management for acute appendicitis, recurring abdominal pain, and pediatric abdominal emergencies.',
    summaryBn:
      'শিশুদের তীব্র অ্যাপেন্ডিসাইটিস, বারবার পেটে ব্যথা ও অন্যান্য জরুরি পেটের সমস্যার দ্রুত ও সঠিক শল্যচিকিৎসা।',
    whenToConsultEn: [
      'Pain starting near the navel and shifting to the lower right abdomen',
      'Abdominal pain paired with fever, vomiting, or loss of appetite',
      'Difficulty walking straight or guarding the abdomen when touched',
    ],
    whenToConsultBn: [
      'নাভির চারপাশে শুরু হয়ে পেটের ডান নিচের দিকে ব্যথা সরে যাওয়া',
      'পেটে ব্যথার সাথে জ্বর, বমি বা খাওয়ার অরুচি',
      'পেটে হাত দিলে ব্যথা বা সোজা হয়ে হাঁটতে কষ্ট হওয়া',
    ],
    careApproachEn:
      'Focused clinical examination paired with calm parent communication before deciding between observation, medication, or timely appendectomy.',
    careApproachBn:
      'অপ্রয়োজনীয় ভয় ছাড়াই নিখুঁত পরীক্ষার মাধ্যমে পর্যবেক্ষণ, ওষুধ নাকি নিরাপদ অপারেশন প্রয়োজন তা অভিভাবকদের স্পষ্টভাবে বোঝানো।',
  },
  {
    id: 'anorectal-birth-defects',
    index: '04',
    category: 'congenital',
    titleEn: 'Birth Defects of Anus',
    titleBn: 'জন্ম থেকেই পায়খানার রাস্তার সমস্যা',
    summaryEn:
      'Staged, delicate reconstructive surgery for anorectal malformations (imperforate anus) and congenital bowel passage conditions in newborns.',
    summaryBn:
      'জন্মগতভাবে পায়খানার রাস্তা বন্ধ থাকা বা অস্বাভাবিক গঠনের (Anorectal Malformation) সূক্ষ্ম ও পর্যায়ক্রমিক পুনর্গঠন সার্জারি।',
    whenToConsultEn: [
      'Absence or abnormal placement of the anal opening detected at birth',
      'Failure to pass first stool (meconium) within the first 24 hours',
      'Chronic severe constipation or stool passage from an abnormal opening',
    ],
    whenToConsultBn: [
      'জন্মের সময় পায়খানার রাস্তা না থাকা বা ভুল স্থানে থাকা',
      'জন্মের ২৪ ঘণ্টার মধ্যে প্রথম পায়খানা না হওয়া',
      'অস্বাভাবিক পথে মল নির্গমন বা তীব্র জন্মগত কোষ্ঠকাঠিন্য',
    ],
    careApproachEn:
      'Super-specialty newborn stabilization, meticulous reconstructive planning trained at AIIMS New Delhi, and long-term bowel management guidance.',
    careApproachBn:
      'এইমস (AIIMS) নতুন দিল্লির উচ্চতর প্রশিক্ষণের অভিজ্ঞতায় নবজাতকের স্থিতিশীলতা, সূক্ষ্ম সার্জারি ও দীর্ঘমেয়াদী যত্নের সম্পূর্ণ নির্দেশনা।',
  },
  {
    id: 'urine-problems',
    index: '05',
    category: 'urology',
    titleEn: 'Urine Problems',
    titleBn: 'প্রস্রাবের রাস্তার সমস্যা',
    summaryEn:
      'Comprehensive pediatric urology for hypospadias, phimosis, PUJ obstruction, vesicoureteral reflux, and congenital urinary tract anomalies.',
    summaryBn:
      'হাইপোস্প্যাডিয়াস, ফাইমোসিস, কিডনি ও মূত্রনালীর জন্মগত ব্লকেজ এবং বারবার প্রস্রাবের সংক্রমণের বিশেষজ্ঞ চিকিৎসা।',
    whenToConsultEn: [
      'Urine opening located on the underside of the penis or curved urinary stream',
      'Ballooning of foreskin, straining, or pain while passing urine',
      'Recurrent urinary tract infections or prenatal kidney swelling on ultrasound',
    ],
    whenToConsultBn: [
      'প্রস্রাবের ছিদ্র নিচের দিকে থাকা বা প্রস্রাবের ধারায় অস্বাভাবিকতা',
      'প্রস্রাবের সময় চামড়া ফুলে ওঠা, কষ্ট বা ব্যথা হওয়া',
      'বারবার প্রস্রাবের ইনফেকশন বা আল্ট্রাসাউন্ডে কিডনিতে জল জমার লক্ষণ',
    ],
    careApproachEn:
      'Child-friendly urological reconstruction preserving kidney function, comfortable urinary flow, and future confidence.',
    careApproachBn:
      'কিডনির সুরক্ষা ও স্বাভাবিক প্রস্রাব নিশ্চিত করতে আধুনিক এবং শিশু-বান্ধব মূত্রনালী সার্জারি।',
  },
  {
    id: 'intestinal-problems',
    index: '06',
    category: 'abdomen',
    titleEn: 'Intestinal Problems',
    titleBn: 'বাচ্চার পেটের নাড়িভুঁড়ির সমস্যা',
    summaryEn:
      'Expert management for intussusception, intestinal obstruction, Hirschsprung disease, malrotation, and neonatal gastrointestinal disorders.',
    summaryBn:
      'নাড়িভুঁড়ি প্যাঁচিয়ে যাওয়া, অন্ত্রের প্রতিবন্ধকতা, হার্শস্প্রং ডিজিজ ও নবজাতকের পরিপাকতন্ত্রের জটিল সমস্যার শল্যচিকিৎসা।',
    whenToConsultEn: [
      'Greenish (bilious) vomiting or persistent abdominal distension',
      'Severe intermittent crying episodes with pulling knees to the chest',
      'Delayed passage of stool or persistent severe constipation since infancy',
    ],
    whenToConsultBn: [
      'সবুজ রঙের বমি হওয়া বা পেট অস্বাভাবিকভাবে ফুলে ওঠা',
      'পা পেটের দিকে গুটিয়ে নিয়ে হঠাৎ তীব্র কান্না করা',
      'শৈশব থেকেই পায়খানা আটকে থাকা বা তীব্র কোষ্ঠকাঠিন্য',
    ],
    careApproachEn:
      'Rapid diagnosis and precision pediatric abdominal care focused on safe feeding recovery and healthy childhood growth.',
    careApproachBn:
      'দ্রুত রোগ নির্ণয় ও নিরাপদ চিকিৎসার মাধ্যমে শিশুর স্বাভাবিক খাবার গ্রহণ ও সুস্থ বৃদ্ধিতে সহায়তা।',
  },
  {
    id: 'cleft-lip-palate',
    index: '07',
    category: 'congenital',
    titleEn: 'Cleft Lip & Palate',
    titleBn: 'ঠোঁট ও তালু কাটা',
    summaryEn:
      'Delicate surgical repair and feeding-focused family counseling for babies born with cleft lip and cleft palate conditions.',
    summaryBn:
      'জন্মগত ঠোঁট কাটা ও তালু কাটা শিশুদের সূক্ষ্ম ও নান্দনিক শল্যচিকিৎসা এবং খাওয়ানোর সঠিক পরামর্শ।',
    whenToConsultEn: [
      'Early newborn guidance on safe feeding methods prior to surgery',
      'Planned timing for cleft lip repair (typically around 3 months)',
      'Structured palate closure supporting healthy speech and ear development',
    ],
    whenToConsultBn: [
      'অপারেশনের আগে নবজাতককে নিরাপদে খাওয়ানোর সঠিক কৌশল জানতে',
      'সঠিক বয়সে (সাধারণত ৩ মাসের আশেপাশে) ঠোঁট কাটা সার্জারির পরিকল্পনায়',
      'স্পষ্ট কথা বলা ও সুস্থ বৃদ্ধির জন্য তালু কাটা অপারেশনে',
    ],
    careApproachEn:
      'Compassionate, milestone-based surgical correction coordinated gently with parents from the very first weeks of life.',
    careApproachBn:
      'জন্মের প্রথম সপ্তাহ থেকেই অভিভাবকদের পাশে থেকে পর্যায়ক্রমিক, যত্নশীল ও নান্দনিক পুনর্গঠন সার্জারি।',
  },
  {
    id: 'lumps-tumours',
    index: '08',
    category: 'head_neck',
    titleEn: 'Lumps & Tumours',
    titleBn: 'শরীরে গাঁট বা টিউমার',
    summaryEn:
      'Accurate diagnosis and surgical care for neck cysts, dermoid cysts, hemangiomas, lymphangiomas, and benign or solid pediatric tumours.',
    summaryBn:
      'গলা, মুখ বা শরীরের যেকোনো স্থানের সিস্ট, গাঁট, রক্তজালিকার টিউমার বা শিশুদের অন্যান্য টিউমারের সঠিক পরীক্ষা ও নিরাপদ অপারেশন।',
    whenToConsultEn: [
      'Any persistent painless or growing lump on the neck, face, chest, or limbs',
      'Cysts around the eyebrow, midline neck, or behind the ear',
      'Birthmarks or vascular swellings that rapidly enlarge or bleed',
    ],
    whenToConsultBn: [
      'গলা, মুখ, বুক বা শরীরের অন্য কোনো স্থানে ধীরে ধীরে বড় হওয়া গাঁট',
      'ভ্রুর পাশে, গলার মাঝখানে বা কানের পেছনে সিস্ট বা ফোলা',
      'জন্মদাগ বা রক্তনালীর ফোলা যা দ্রুত বড় হচ্ছে বা রক্তপাত হচ্ছে',
    ],
    careApproachEn:
      'Thorough evaluation with clear explanation of findings, prioritizing minimal-scar excision and long-term safety.',
    careApproachBn:
      'সঠিক পরীক্ষা ও স্পষ্ট ব্যাখ্যার পর যতটা সম্ভব দাগমুক্ত, নিরাপদ ও নির্ভুল অস্ত্রোপচার।',
  },
  {
    id: 'tongue-tie',
    index: '09',
    category: 'head_neck',
    titleEn: 'Tongue Tie',
    titleBn: 'জিহ্বার নিচে চামড়া বেশি টান থাকায় জিহ্বা নাড়াতে সমস্যা',
    summaryEn:
      'Quick, gentle tongue-tie release (frenotomy) to ease newborn breastfeeding difficulties and prevent future speech articulation hurdles.',
    summaryBn:
      'জিহ্বার নিচের পর্দা বেশি শক্ত বা টান থাকার ফলে দুধ খেতে বা কথা বলতে সমস্যার সহজ, নিরাপদ ও দ্রুত সমাধান।',
    whenToConsultEn: [
      'Difficulty latching during breastfeeding or prolonged feeding fatigue',
      'Heart-shaped tip when the child tries to stick out the tongue',
      'Difficulty pronouncing certain sounds in toddlers and school-age children',
    ],
    whenToConsultBn: [
      'নবজাতকের বুকের দুধ টানতে কষ্ট হওয়া বা বারবার ছেড়ে দেওয়া',
      'জিহ্বা বের করতে গেলে আগা হৃদয়ের আকৃতির মতো ভাঁজ হয়ে যাওয়া',
      'ছোট বাচ্চাদের কিছু বর্ণ স্পষ্ট উচ্চারণ করতে অসুবিধা হওয়া',
    ],
    careApproachEn:
      'Simple, brief procedure with immediate comfort measures so babies can feed smoothly and children speak freely.',
    careApproachBn:
      'খুবই সহজ ও স্বল্পসময়ের নিরাপদ চিকিৎসা, যা শিশুর খাওয়া ও স্পষ্ট কথা বলায় দ্রুত স্বস্তি এনে দেয়।',
  },
];

export const CREDENTIALS_LIST: CredentialItem[] = [
  {
    id: 'rgkar',
    roleEn: 'Assistant Professor',
    roleBn: 'সহকারী অধ্যাপক',
    institutionEn: 'R. G. Kar Medical College & Hospital, Kolkata',
    institutionBn: 'আর. জি. কর মেডিক্যাল কলেজ ও হাসপাতাল, কলকাতা',
    noteEn: 'Department of Pediatric Surgery — academic teaching and consultant surgical care.',
    noteBn: 'শিশু শল্যচিকিৎসা বিভাগ — অধ্যাপনা ও কনসালট্যান্ট সার্জন হিসেবে কর্মরত।',
    periodLabelEn: 'Current Position',
    periodLabelBn: 'বর্তমান পদবি',
  },
  {
    id: 'ich',
    roleEn: 'Ex Assistant Professor',
    roleBn: 'প্রাক্তন সহকারী অধ্যাপক',
    institutionEn: 'Institute of Child Health (ICH), Kolkata',
    institutionBn: 'ইনস্টিটিউট অব চাইল্ড হেলথ (ICH), কলকাতা',
    noteEn: 'Dedicated pediatric surgical unit serving newborns, infants, and children.',
    noteBn: 'নবজাতক ও শিশুদের জটিল অস্ত্রোপচারে বিশেষজ্ঞ সেবা প্রদান।',
    periodLabelEn: 'Prior Faculty',
    periodLabelBn: 'পূর্ববর্তী অভিজ্ঞতা',
  },
  {
    id: 'aiims',
    roleEn: 'MCh — Super-Specialty Pediatric Surgery',
    roleBn: 'এম.সি.এইচ (সুপার-স্পেশালিটি শিশু সার্জারি)',
    institutionEn: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
    institutionBn: 'অল ইন্ডিয়া ইনস্টিটিউট অব মেডিক্যাল সায়েন্সেস (AIIMS), নতুন দিল্লি',
    noteEn: 'India’s premier apex medical institute for neonatal and pediatric surgical training.',
    noteBn: 'ভারতের শীর্ষস্থানীয় চিকিৎসা প্রতিষ্ঠান থেকে শিশু সার্জারিতে সর্বোচ্চ সুপার-স্পেশালিটি ডিগ্রি।',
    periodLabelEn: 'Super-Specialty',
    periodLabelBn: 'সর্বোচ্চ ডিগ্রি',
  },
  {
    id: 'nrs',
    roleEn: 'Ex Resident / Surgical Experience',
    roleBn: 'প্রাক্তন চিকিৎসক (শল্যচিকিৎসা বিভাগ)',
    institutionEn: 'NRS Medical College & Hospital, Kolkata',
    institutionBn: 'এন. আর. এস. মেডিক্যাল কলেজ ও হাসপাতাল, কলকাতা',
    noteEn: 'High-volume clinical foundation across acute and general surgical care.',
    noteBn: 'জরুরি ও সাধারণ শল্যচিকিৎসায় বিস্তৃত বাস্তব অভিজ্ঞতা।',
    periodLabelEn: 'Clinical Foundation',
    periodLabelBn: 'পূর্ববর্তী কর্মস্থল',
  },
  {
    id: 'mbbs',
    roleEn: 'MBBS',
    roleBn: 'এম.বি.বি.এস',
    institutionEn: 'University of Calcutta',
    institutionBn: 'কলিকাতা বিশ্ববিদ্যালয়',
    noteEn: 'Undergraduate medical degree with distinction in core clinical sciences.',
    noteBn: 'কলিকাতা বিশ্ববিদ্যালয় থেকে চিকিৎসাবিজ্ঞানে স্নাতক ডিগ্রি।',
    periodLabelEn: 'Medical Degree',
    periodLabelBn: 'প্রাথমিক ডিগ্রি',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'why-mch',
    questionEn: 'Why should a child be seen by an MCh Pediatric Surgeon instead of a general surgeon?',
    questionBn: 'শিশুর অস্ত্রোপচারের জন্য সাধারণ সার্জনের বদলে এম.সি.এইচ শিশু সার্জন কেন প্রয়োজন?',
    answerEn:
      'Newborns, infants, and children are not small adults. Their organs, tissues, fluid balance, and surgical responses differ greatly from adults. An MCh Pediatric Surgeon completes dedicated super-specialty training solely focused on operating safely on children from day one of life through adolescence.',
    answerBn:
      'শিশুদের শরীর বড়দের ছোট সংস্করণ নয়। তাদের অঙ্গপ্রত্যঙ্গ, টিস্যু ও অস্ত্রোপচারের পর সাড়া দেওয়ার ধরন সম্পূর্ণ আলাদা। একজন MCh শিশু সার্জন শুধুমাত্র নবজাতক থেকে কিশোর বয়সীদের নিরাপদ শল্যচিকিৎসার ওপরই সর্বোচ্চ সুপার-স্পেশালিটি প্রশিক্ষণপ্রাপ্ত।',
  },
  {
    id: 'first-visit',
    questionEn: 'What should parents bring to the first consultation?',
    questionBn: 'প্রথমবার দেখাতে আসার সময় অভিভাবকদের কী কী সঙ্গে আনতে হবে?',
    answerEn:
      'Please carry any previous ultrasound, X-ray, blood reports, birth summary (for newborns), current prescriptions, and vaccination records. Having prior notes helps Dr. Pramanik give you a clear, well-informed plan on the very first visit.',
    answerBn:
      'পূর্ববর্তী আল্ট্রাসাউন্ড, এক্স-রে, রক্তপরীক্ষার রিপোর্ট, নবজাতকের জন্মের কাগজপত্র, বর্তমান ওষুধের প্রেসক্রিপশন এবং টিকার কার্ড সঙ্গে আনুন। এতে প্রথম সাক্ষাতেই সঠিক ও সুস্পষ্ট চিকিৎসা পরিকল্পনা পাওয়া যায়।',
  },
  {
    id: 'surgery-always-needed',
    questionEn: 'Does every consultation with a pediatric surgeon lead to surgery?',
    questionBn: 'শিশু সার্জনকে দেখালে কি সবসময়েই অপারেশন করতে হয়?',
    answerEn:
      'No. Many childhood conditions—such as mild umbilical hernia or certain hydroceles—improve naturally with watchful observation. Surgery is recommended strictly when evidence shows it is genuinely necessary for your child’s safety and comfort.',
    answerBn:
      'একদমই না। অনেক শিশু সমস্যা (যেমন ছোট নাভির হার্নিয়া বা কিছু হাইড্রোসিল) কেবল পর্যবেক্ষণের মাধ্যমেই স্বাভাবিকভাবে সেরে যায়। শিশুর নিরাপত্তা ও সুস্থতার জন্য একান্ত প্রয়োজন হলেই কেবল অপারেশনের পরামর্শ দেওয়া হয়।',
  },
  {
    id: 'booking-process',
    questionEn: 'How can we book a consultation at Berhampore or Kolkata?',
    questionBn: 'বহরমপুর বা কলকাতায় অ্যাপয়েন্টমেন্ট নেওয়ার নিয়ম কী?',
    answerEn:
      'You may call directly on +91 93391 07278 or submit an appointment request using the booking button on this website. Our clinic desk confirms exact consultation dates and time slots directly with parents before every visit.',
    answerBn:
      'সরাসরি 9339107278 নম্বরে ফোন করতে পারেন অথবা এই ওয়েবসাইটের বুকিং ফর্মের মাধ্যমে অনুরোধ পাঠাতে পারেন। প্রতিটি ভিজিটের আগে ক্লিনিক ডেস্ক থেকে অভিভাবকদের সাথে যোগাযোগ করে নির্দিষ্ট দিন ও সময় নিশ্চিত করা হয়।',
  },
];

export const UI_COPY = {
  en: {
    brand: 'Dr. D D Pramanik',
    nav: {
      about: 'About',
      expertise: 'Expertise',
      credentials: 'Credentials',
      gallery: 'Gallery',
      chambers: 'Chambers',
    },
    bookBtn: 'Online Appointment',
    callLabel: 'Call 93391 07278',
    heroKicker: 'MBBS (Cal) · MCh (AIIMS, New Delhi) · Pediatric Surgery',
    heroHeadline: 'Compassionate Surgical Care for Newborns, Infants & Children',
    heroSubhead:
      'Evidence-based super-specialty pediatric surgery in Kolkata and Berhampore — combining AIIMS New Delhi training with clear, reassuring guidance for every parent.',
    heroPrimaryCta: 'Request Appointment',
    heroSecondaryCta: 'Call 93391 07278',
    heroImageCaption: 'Private consultation philosophy built on calm reassurance and precision care.',
    trustStrip: [
      { value: 'MCh', label: 'AIIMS, New Delhi' },
      { value: 'MBBS', label: 'Calcutta University' },
      { value: 'Faculty', label: 'R. G. Kar Medical College' },
      { value: 'Former', label: 'ICH Kolkata & NRS' },
    ],
    aboutKicker: 'About the Surgeon',
    aboutTitle: 'Academic Rigor, Gentle Hands',
    aboutFullName: 'Dr. Dibyarup Dutta Pramanik',
    aboutParagraph1:
      'Dr DD Pramanik is a highly qualified Consultant Pediatric Surgeon in Kolkata, with MBBS (Cal) and MCh (Super-Specialty training from AIIMS, New Delhi). He is Assistant Professor at RG Kar Medical College and has previously served at NRS Medical College and Hospital, and as Assistant Professor at the Institute of Child Health (ICH), Kolkata.',
    aboutParagraph2:
      'With extensive experience in treating surgical conditions of newborns, infants and children, Dr Pramanik provides compassionate, child-friendly and evidence-based care. Every child is treated with utmost care, and every parent is guided clearly at each step.',
    aboutPullQuote:
      '“Every child deserves the gentlest surgical precision, and every parent deserves calm, honest clarity before making a single decision.”',
    aboutFigureCaption: 'Gentle newborn and maternal reassurance remains the cornerstone of every consultation.',
    expertiseKicker: 'Special Expertise',
    expertiseTitle: 'Nine Areas of Pediatric Surgical Care',
    expertiseSubtitle:
      'Select any condition below to read clear parent guidance on symptoms, when to consult, and how Dr. Pramanik approaches gentle recovery.',
    viewGuide: 'Read Parent Guide',
    modalWhenTitle: 'When to Consult',
    modalApproachTitle: 'Surgical Care Approach',
    modalBookCondition: 'Book Consultation for This Condition',
    credentialsKicker: 'Academic & Clinical Lineage',
    credentialsTitle: 'Trained at India’s Foremost Medical Institutions',
    credentialsSubtitle:
      'A continuous academic journey dedicated to elevating the safety and precision of surgical care for children across West Bengal.',
    galleryKicker: 'Compassionate Care in Action',
    galleryBannerTitle: 'Where Clinical Expertise Meets Childlike Trust',
    galleryBannerSub:
      'Authentic moments from Dr. Dibyarup Dutta Pramanik’s pediatric wards — reflecting patience, warmth, and the joy of young patients returning to health.',
    chambersKicker: 'Consultation Locations',
    chambersTitle: 'Accessible Care Across Berhampore & Kolkata',
    chambersSubtitle:
      'Direct appointments are coordinated by phone or WhatsApp to ensure generous consultation time for every child and family.',
    berhamporeTitle: 'Berhampore Chamber',
    berhamporePlace: 'Plasma Diagnostic',
    berhamporeNote: 'Confirm exact sitting schedule and serial number before traveling.',
    kolkataTitle: 'Kolkata Practice',
    kolkataPlace: 'R. G. Kar Medical College & Hospital',
    kolkataNote: 'Academic department affiliation & Kolkata pediatric surgical consultations.',
    copyPhone: 'Copy Number',
    copied: 'Copied',
    faqKicker: 'Parent Guidance',
    faqTitle: 'Frequently Asked Questions',
    ctaBandTitle: 'Every Small Life Deserves Specialist Hands',
    ctaBandSub:
      'Reach out directly for scheduled consultations, second opinions, or urgent pediatric surgical guidance.',
    footerNote: 'Official practice website of Dr. D D Pramanik (Dr. Dibyarup Dutta Pramanik), MCh Pediatric Surgeon.',
    footerDisclaimer: 'Online requests are appointment inquiries; confirmed sitting times are provided directly by the clinic desk.',
    drawer: {
      title: 'Request a Consultation',
      subtitle: 'Share brief details below. Our clinic desk will confirm your serial and sitting time directly.',
      parentName: 'Parent / Guardian Name',
      parentPlaceholder: 'e.g., Ananya Roy',
      phone: 'Mobile Number (10 digits)',
      phonePlaceholder: 'e.g., 98300 XXXXX',
      childAge: 'Child’s Age',
      childAgePlaceholder: 'e.g., 4 months / 6 years',
      location: 'Preferred Location',
      locationBerhampore: 'Berhampore — Plasma Diagnostic',
      locationKolkata: 'Kolkata — Consultation Inquiry',
      condition: 'Concern / Condition',
      conditionGeneral: 'General Pediatric Surgical Consultation',
      notes: 'Brief Notes (Optional)',
      notesPlaceholder: 'Share symptoms or if you have recent ultrasound/reports',
      submit: 'Confirm Request Summary',
      errName: 'Please enter the parent or guardian name.',
      errPhone: 'Please enter a valid 10-digit mobile number.',
      errAge: 'Please enter the child’s age.',
      successTitle: 'Consultation Request Ready',
      successBody:
        'Your request summary is prepared below. Send it instantly via WhatsApp or call the appointment desk directly to confirm your slot.',
      sendWhatsapp: 'Send via WhatsApp',
      callNow: 'Call 93391 07278',
      newRequest: 'Submit Another Request',
    },
  },
  bn: {
    brand: 'ডা. ডি ডি প্রামাণিক',
    nav: {
      about: 'পরিচিতি',
      expertise: 'চিকিৎসার ক্ষেত্র',
      credentials: 'শিক্ষাগত যোগ্যতা',
      gallery: 'গ্যালারি',
      chambers: 'চেম্বার',
    },
    bookBtn: 'অনলাইন অ্যাপয়েন্টমেন্ট',
    callLabel: 'কল: 93391 07278',
    heroKicker: 'MBBS (Cal) · MCh (AIIMS, নতুন দিল্লি) · শিশু শল্যচিকিৎসা',
    heroHeadline: 'নবজাতক ও শিশুদের নিরাপদ ও যত্নশীল অস্ত্রোপচার',
    heroSubhead:
      'কলকাতা ও বহরমপুরে বিজ্ঞানসম্মত সুপার-স্পেশালিটি শিশু সার্জারি — AIIMS নতুন দিল্লির উচ্চতর অভিজ্ঞতা ও প্রতিটি অভিভাবকের জন্য সহজ, স্পষ্ট পরামর্শ।',
    heroPrimaryCta: 'অ্যাপয়েন্টমেন্ট নিন',
    heroSecondaryCta: 'কল: 93391 07278',
    heroImageCaption: 'শান্ত পরিবেশ, নিখুঁত রোগ নির্ণয় এবং শিশুবান্ধব শল্যচিকিৎসার অঙ্গীকার।',
    trustStrip: [
      { value: 'MCh', label: 'AIIMS, নতুন দিল্লি' },
      { value: 'MBBS', label: 'কলিকাতা বিশ্ববিদ্যালয়' },
      { value: 'সহকারী অধ্যাপক', label: 'আর. জি. কর মেডিক্যাল কলেজ' },
      { value: 'প্রাক্তন', label: 'ICH কলকাতা ও NRS' },
    ],
    aboutKicker: 'চিকিৎসক পরিচিতি',
    aboutTitle: 'উচ্চতর অভিজ্ঞতা, মমতাময় স্পর্শ',
    aboutFullName: 'ডা. দিব্যরূপ দত্ত প্রামাণিক',
    aboutParagraph1:
      'ডা. ডি ডি প্রামাণিক কলকাতার একজন অত্যন্ত অভিজ্ঞ ও উচ্চশিক্ষিত কনসালট্যান্ট শিশু সার্জন। তিনি কলিকাতা বিশ্ববিদ্যালয় থেকে MBBS এবং ভারতের শীর্ষ প্রতিষ্ঠান AIIMS, নতুন দিল্লি থেকে MCh (সুপার-স্পেশালিটি শিশু সার্জারি) ডিগ্রি অর্জন করেছেন। তিনি বর্তমানে আর. জি. কর মেডিক্যাল কলেজের সহকারী অধ্যাপক এবং পূর্বে NRS মেডিক্যাল কলেজ ও হাসপাতাল এবং ইনস্টিটিউট অব চাইল্ড হেলথ (ICH), কলকাতায় সহকারী অধ্যাপক হিসেবে সেবা প্রদান করেছেন।',
    aboutParagraph2:
      'নবজাতক, দুগ্ধপোষ্য ও ছোট শিশুদের শল্যচিকিৎসায় দীর্ঘ অভিজ্ঞতার আলোকে ডা. প্রামাণিক সহানুভূতিশীল, শিশুবান্ধব ও প্রমাণভিত্তিক চিকিৎসা প্রদান করেন। প্রতিটি শিশুকে পরম যত্নে চিকিৎসা করা হয় এবং প্রতিটি ধাপে অভিভাবকদের স্পষ্টভাবে বোঝানো হয়।',
    aboutPullQuote:
      '“প্রতিটি শিশুই পাওয়ার যোগ্য সবচেয়ে নিরাপদ ও কোমল অস্ত্রোপচার, আর প্রতিটি অভিভাবকের প্রাপ্য নির্ভুল ও আশ্বাসদায়ক পরামর্শ।”',
    aboutFigureCaption: 'নবজাতক ও মায়ের নিশ্চিন্ততাই প্রতিটি পরামর্শের প্রধান লক্ষ্য।',
    expertiseKicker: 'বিশেষ দক্ষতা',
    expertiseTitle: 'শিশু শল্যচিকিৎসার ৯টি প্রধান ক্ষেত্র',
    expertiseSubtitle:
      'যেকোনো সমস্যায় ক্লিক করে লক্ষণ, কখন চিকিৎসকের পরামর্শ নেওয়া জরুরি এবং আমাদের চিকিৎসা পদ্ধতি সম্পর্কে বিস্তারিত জানুন।',
    viewGuide: 'বিস্তারিত নির্দেশিকা দেখুন',
    modalWhenTitle: 'কখন পরামর্শ নেবেন',
    modalApproachTitle: 'চিকিৎসা পদ্ধতি',
    modalBookCondition: 'এই সমস্যার জন্য অ্যাপয়েন্টমেন্ট নিন',
    credentialsKicker: 'শিক্ষাগত ও কর্মজীবনের পরিচয়',
    credentialsTitle: 'দেশের শীর্ষস্থানীয় চিকিৎসা প্রতিষ্ঠানে প্রশিক্ষিত',
    credentialsSubtitle:
      'পশ্চিমবঙ্গের শিশুদের জন্য আরও নিরাপদ ও আধুনিক শল্যচিকিৎসা নিশ্চিত করতে নিবেদিত এক উজ্জ্বল একাডেমিক পথচলা।',
    galleryKicker: 'মমতাময় চিকিৎসার বাস্তব মুহূর্ত',
    galleryBannerTitle: 'যেখানে দক্ষতা ও শিশুর ভালোবাসা একত্রে মেলে',
    galleryBannerSub:
      'হাসপাতালের শিশু ওয়ার্ডে ডা. দিব্যরূপ দত্ত প্রামাণিকের বাস্তব মুহূর্তসমূহ — ধৈর্য, স্নেহ ও সুস্থ হয়ে ওঠা শিশুদের হাসিমুখের প্রতিচ্ছবি।',
    chambersKicker: 'চেম্বার ও যোগাযোগ',
    chambersTitle: 'বহরমপুর ও কলকাতায় সহজলভ্য পরামর্শ',
    chambersSubtitle:
      'প্রতিটি শিশুর জন্য পর্যাপ্ত সময় নিশ্চিত করতে ফোন বা হোয়াটসঅ্যাপের মাধ্যমে সরাসরি অ্যাপয়েন্টমেন্ট নিশ্চিত করা হয়।',
    berhamporeTitle: 'বহরমপুর চেম্বার',
    berhamporePlace: 'প্লাজমা ডায়াগনস্টিক (Plasma Diagnostic)',
    berhamporeNote: 'আসার আগে অনুগ্রহ করে ফোনে নির্দিষ্ট দিন, সময় ও সিরিয়াল নম্বর নিশ্চিত করে নিন।',
    kolkataTitle: 'কলকাতা কর্মস্থল',
    kolkataPlace: 'আর. জি. কর মেডিক্যাল কলেজ ও হাসপাতাল',
    kolkataNote: 'শিক্ষাগত ও কনসালট্যান্ট শিশু শল্যচিকিৎসা বিভাগ, কলকাতা।',
    copyPhone: 'নম্বর কপি করুন',
    copied: 'কপি হয়েছে',
    faqKicker: 'অভিভাবকদের প্রশ্নোত্তর',
    faqTitle: 'সাধারণ কিছু জিজ্ঞাসা',
    ctaBandTitle: 'প্রতিটি ছোট্ট জীবন বিশেষজ্ঞ হাতের যত্নে নিরাপদ হোক',
    ctaBandSub:
      'পরামর্শ, দ্বিতীয় মতামত (Second Opinion) অথবা জরুরি শিশু শল্যচিকিৎসার নির্দেশনার জন্য সরাসরি যোগাযোগ করুন।',
    footerNote: 'ডা. ডি ডি প্রামাণিক (ডা. দিব্যরূপ দত্ত প্রামাণিক), MCh শিশু সার্জন — অফিসিয়াল ওয়েবসাইট।',
    footerDisclaimer: 'অনলাইনে পাঠানো অনুরোধগুলি অ্যাপয়েন্টমেন্ট বুকিংয়ের অনুসন্ধান মাত্র; ক্লিনিক ডেস্ক থেকে ফোনে সময় নিশ্চিত করা হবে।',
    drawer: {
      title: 'অ্যাপয়েন্টমেন্টের অনুরোধ পাঠান',
      subtitle: 'সংক্ষিপ্ত তথ্য দিন। আমাদের ক্লিনিক ডেস্ক সরাসরি যোগাযোগ করে আপনার সময় নিশ্চিত করবে।',
      parentName: 'অভিভাবকের নাম',
      parentPlaceholder: 'যেমন: অনন্যা রায়',
      phone: 'মোবাইল নম্বর (১০ সংখ্যা)',
      phonePlaceholder: 'যেমন: 98300 XXXXX',
      childAge: 'শিশুর বয়স',
      childAgePlaceholder: 'যেমন: ৪ মাস / ৬ বছর',
      location: 'চেম্বার নির্বাচন করুন',
      locationBerhampore: 'বহরমপুর — প্লাজমা ডায়াগনস্টিক',
      locationKolkata: 'কলকাতা — পরামর্শের অনুসন্ধান',
      condition: 'সমস্যার ধরন',
      conditionGeneral: 'সাধারণ শিশু শল্যচিকিৎসা পরামর্শ',
      notes: 'সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)',
      notesPlaceholder: 'লক্ষণ বা কোনো আল্ট্রাসাউন্ড রিপোর্ট থাকলে উল্লেখ করুন',
      submit: 'অনুরোধ সারাংশ তৈরি করুন',
      errName: 'অনুগ্রহ করে অভিভাবকের নাম লিখুন।',
      errPhone: 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।',
      errAge: 'অনুগ্রহ করে শিশুর বয়স উল্লেখ করুন।',
      successTitle: 'অ্যাপয়েন্টমেন্ট সারাংশ প্রস্তুত',
      successBody:
        'আপনার তথ্য প্রস্তুত হয়েছে। সময় নিশ্চিত করতে সরাসরি হোয়াটসঅ্যাপে পাঠান অথবা কল করুন।',
      sendWhatsapp: 'হোয়াটসঅ্যাপে পাঠান',
      callNow: 'কল: 93391 07278',
      newRequest: 'নতুন অনুরোধ পাঠান',
    },
  },
};
