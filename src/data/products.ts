import { Product, GalleryItem } from '@/types';
import productsData from './products.json';

export const products: Product[] = productsData as Product[];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-01',
    titleEn: 'Green Pastures & Farm Landscape',
    titleMr: 'हिरवेगार शेत आणि गोठा परिसर',
    category: 'farm',
    image: '/images/farm/hero-dairy-farm.jpg',
    altEn: 'Scenic view of rural Maharashtrian dairy farm with Sahyadri background',
    altMr: 'महाराष्ट्रातील ग्रामीण भागातील त्रिमूर्ती डेअरी फार्मचे निसर्गरम्य दृश्य'
  },
  {
    id: 'gal-02',
    titleEn: 'Healthy Dairy Cows in Open Shelter',
    titleMr: 'मुक्तसंचार गोठ्यातील निरोगी देशी गायी',
    category: 'animals',
    image: '/images/farm/hero-dairy-farm.jpg',
    altEn: 'Healthy Gir cows in clean open shelter with traditional brass bells',
    altMr: 'स्वच्छ आणि हवेशीर गोठ्यात वावरणार्‍या निरोगी देशी गायी'
  },
  {
    id: 'gal-03',
    titleEn: 'Traditional Bilona Ghee Crafting',
    titleMr: 'पारंपरिक बिलोना घुसळण पद्धत',
    category: 'process',
    image: '/images/products/pure-desi-cow-ghee.jpg',
    altEn: 'Hand-churned bilona ghee with golden granules and wooden churner',
    altMr: 'अस्सल लाकडी रवीने घुसळलेले सुवासिक दाणेदार साजूक तूप'
  },
  {
    id: 'gal-04',
    titleEn: 'Golden Desi Ghee in Brass Pot',
    titleMr: 'पितळी भांड्यातील अस्सल साजूक तूप',
    category: 'products',
    image: '/images/products/pure-desi-cow-ghee.jpg',
    altEn: 'Aromatic golden granular cow ghee poured in traditional vessel',
    altMr: 'पारंपरिक भांड्यात ठेवलेले सुवासिक दाणेदार साजूक तूप'
  },
  {
    id: 'gal-05',
    titleEn: 'Fresh Morning Milk Collection',
    titleMr: 'सकाळचे ताजे धारोष्ण दूध संकलन',
    category: 'process',
    image: '/images/products/fresh-cow-milk.jpg',
    altEn: 'Hygienic fresh milk collection in traditional brass dairy cans',
    altMr: 'पितळेच्या स्वच्छ चरवीमध्ये सकाळच्या ताज्या दुधाचे संकलन'
  },
  {
    id: 'gal-06',
    titleEn: 'Rich Creamy Buffalo Milk',
    titleMr: 'ताजे म्हशीचे घट्ट दूध व मलाई',
    category: 'products',
    image: '/images/products/pure-buffalo-milk.jpg',
    altEn: 'Thick creamy high-fat buffalo milk with natural cream layer',
    altMr: 'नैसर्गिक उच्च फॅट असलेले घट्ट मलाईदार म्हशीचे दूध'
  },
  {
    id: 'gal-07',
    titleEn: 'Handcrafted Soft Malai Paneer',
    titleMr: 'ताजे मऊ मलाई पनीर काप',
    category: 'products',
    image: '/images/products/fresh-malai-paneer.jpg',
    altEn: 'Freshly cut soft cubes of malai paneer on banana leaf',
    altMr: 'केळीच्या पानावर सजवलेले ताज्या मलाई पनीरचे मऊ काप'
  },
  {
    id: 'gal-08',
    titleEn: 'Traditional White Butter (Loni)',
    titleMr: 'अस्सल घरगुती पांढरे लोणी',
    category: 'products',
    image: '/images/products/authentic-white-butter.jpg',
    altEn: 'Authentic village style white butter in earthen terracotta bowl',
    altMr: 'मातीच्या वाटीत ठेवलेले अस्सल गावठी पांढरे लोणी'
  }
];
