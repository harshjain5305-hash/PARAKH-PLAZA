export interface GalleryImage {
  id: string;
  url: string;
  sourceUrl: string;
  altEn: string;
  altMr: string;
}

export const BUSINESS_INFO = {
  nameEn: 'PARAKH PLAZA',
  nameMr: 'पारख प्लाझा',
  established: 1992,
  businessTypeEn: 'Retailer & Wholesaler',
  businessTypeMr: 'किरकोळ व घाऊक विक्रेते',
  owners: [
    { nameEn: 'Mr. Manish Parakh', nameMr: 'श्री. मनीष पारख' },
    { nameEn: 'Mr. Manoj Parakh', nameMr: 'श्री. मनोज पारख' },
  ],
  addressEn: 'Opposite Bus Stand, Malkapur, Maharashtra 443101, India',
  addressMr: 'अगदी बस स्टॅण्ड समोर, मलकापूर, महाराष्ट्र ४४३१०१',
  primaryWhatsAppDigits: '919422324126',
  primaryPhoneDisplay: '+91 9422324126',
  primaryPhoneHref: 'tel:+919422324126',
  additionalPhoneDisplay: '+91 9422180889',
  additionalPhoneHref: 'tel:+919422180889',
  email: 'manoj_parakh@yahoo.co.in',
  googleMapsUrl: 'https://maps.app.goo.gl/FNHXH3ZkmVo2UDVb7',
  sourceProfileUrl: 'https://fabvisitingcard.in/parakh-plaza',
  logoUrl: 'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611559828175.jpeg',
  financeBannerUrl: 'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558690301.jpg',
  taglineEn: 'Grand Electronics & Furniture Showroom — Fair Prices Since 1992',
  taglineMr: 'इलेक्ट्रॉनिक्स व फर्निचरचे भव्य शोरूम — योग्य भावात विश्वासार्ह सेवा',
} as const;

/**
 * Additional product types mentioned in the About section of the reference profile.
 * Shown as "Also Available / Enquire in Store" rather than confirmed individual stock.
 */
export const SHOWROOM_RANGE_MENTIONS = [
  { en: 'Gas Stove', mr: 'गॅस शेगडी' },
  { en: 'Ceiling & Table Fans', mr: 'फॅन' },
  { en: 'Water Filter', mr: 'वॉटर फिल्टर' },
  { en: 'Sandwich Toaster', mr: 'सँडविच टोस्टर' },
  { en: 'Induction Cooktop', mr: 'इंडक्शन' },
  { en: 'Electric Iron', mr: 'प्रेस / इस्त्री' },
  { en: 'Water Geyser', mr: 'गिझर' },
  { en: 'Sewing Machine', mr: 'शिलाई मशीन' },
  { en: 'Dressing Table', mr: 'ड्रेसिंग टेबल' },
  { en: 'Sofa Cum Bed & Diwan', mr: 'सोफा कम बेड व दीवान' },
  { en: 'Revolving & Fiber Chairs', mr: 'रिवॉल्विंग व फायबर चेअर' },
  { en: 'Mattresses', mr: 'गादी' },
];

const SOURCE_URL = 'https://fabvisitingcard.in/parakh-plaza';

export const GALLERY_IMAGES: GalleryImage[] = [
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817632.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817633.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817634.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817635.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817636.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817637.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817638.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817639.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817640.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817641.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549817642.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549871128.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549913441.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558841253.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558841254.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558841255.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558912035.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611559007930.jpg',
  'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611559018899.jpg',
].map((url, index) => ({
  id: `gallery-${index + 1}`,
  url,
  sourceUrl: SOURCE_URL,
  altEn: `Parakh Plaza Showroom Photo ${index + 1}`,
  altMr: `पारख प्लाझा शोरूम छायाचित्र ${index + 1}`,
}));
