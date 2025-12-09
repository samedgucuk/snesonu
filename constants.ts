import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Akıllı Fiyatlama Modeli (AVM)",
    category: "Tahminleme",
    description: "Bölgesel veri noktalarını analiz ederek gayrimenkul değerini saniyeler içinde tahminleyen algoritma.",
    benefit: "Ekspertiz raporu süresi 2 günden 5 dakikaya indi.",
    icon: "💰",
    stats: "%96 Doğruluk",
    initialVotes: 1240
  },
  {
    id: 2,
    title: "AI Sanal Dekupe (Staging)",
    category: "Görsel İşleme",
    description: "Boş daire fotoğraflarını yapay zeka ile mobilyalandırarak yaşam alanı kurgusu yaratan sistem.",
    benefit: "Boş evlerin satış hızı 2 katına çıktı.",
    icon: "🛋️",
    stats: "2x Satış Hızı",
    initialVotes: 985
  },
  {
    id: 3,
    title: "Lead Scoring Asistanı",
    category: "Veri Analitiği",
    description: "Gelen müşteri taleplerini analiz edip satın alma potansiyeline göre puanlayan makine öğrenmesi modeli.",
    benefit: "Verimsiz aramalar %60 oranında azaldı.",
    icon: "🎯",
    stats: "%60 Tasarruf",
    initialVotes: 850
  },
  {
    id: 4,
    title: "Tapu & Belge Okuyucu (OCR)",
    category: "Otomasyon",
    description: "Karmaşık tapu belgelerini ve resmi evrakları tarayıp yapısal veriye dönüştüren OCR sistemi.",
    benefit: "Manuel veri giriş hataları sıfıra indi.",
    icon: "📄",
    stats: "%100 Doğruluk",
    initialVotes: 1120
  },
  {
    id: 5,
    title: "Akıllı Çağrı Analizi",
    category: "NLP",
    description: "Müşteri görüşmelerini metne döküp duygu analizi ve anahtar kelime takibi yapan sistem.",
    benefit: "Memnuniyetsizlik anında tespit ediliyor.",
    icon: "📞",
    stats: "Anlık Analiz",
    initialVotes: 760
  },
  {
    id: 6,
    title: "Kişiselleştirilmiş İlan Önerici",
    category: "Öneri Sistemleri",
    description: "Müşterinin geçmiş davranışlarına bakarak en uygun portföyü öneren recommendation engine.",
    benefit: "Doğru evi bulma hızı %30 arttı.",
    icon: "🧩",
    stats: "%30 Hız",
    initialVotes: 940
  },
  {
    id: 7,
    title: "Otomatik Sosyal Medya İçeriği",
    category: "GenAI",
    description: "Portföy detaylarından otomatik olarak Instagram postu ve açıklama metni üreten modül.",
    benefit: "Pazarlama yükü tamamen ortadan kalktı.",
    icon: "📱",
    stats: "Saniyeler İçinde",
    initialVotes: 1450
  },
  {
    id: 8,
    title: "Bölge Analiz Raporu",
    category: "Harita & Veri",
    description: "Bir bölgenin demografik yapısını, okul/ulaşım puanlarını analiz edip raporlayan sistem.",
    benefit: "Müşteri güven endeksi yükseldi.",
    icon: "📍",
    stats: "Premium Veri",
    initialVotes: 890
  },
  {
    id: 9,
    title: "AI Chatbot Asistan",
    category: "Müşteri İlişkileri",
    description: "7/24 web sitesi üzerinden gelen soruları yanıtlayan ve randevu oluşturan asistan.",
    benefit: "Taleplerin %80'i otomatik yanıtlandı.",
    icon: "🤖",
    stats: "7/24 Hizmet",
    initialVotes: 1320
  },
  {
    id: 10,
    title: "Churn Tahmini",
    category: "Veri Bilimi",
    description: "Sistemden ayrılma riski taşıyan danışmanları veya müşterileri önceden tespit eden model.",
    benefit: "Elde tutma oranı %15 iyileşti.",
    icon: "📉",
    stats: "%15 İyileşme",
    initialVotes: 670
  }
];
