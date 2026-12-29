import { ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

// Abre a caixa de avaliação do perfil "Emersol Engenharia e Energia Solar" no Google.
const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJRaa5YO4NoZQRL-nJmKBPUHk';

const GoogleReviewSection = () => {
  const { t } = useLanguage();

  return (
    <section id="google-review" className="pb-24 md:pb-36 bg-background">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center bg-accent/5 border border-accent/15 rounded-3xl px-8 py-12">
          <div className="flex justify-center gap-1.5 mb-6" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-7 w-7 text-accent" strokeWidth={1.5} />)}
          </div>
          <h2 className="font-inter font-bold text-2xl md:text-4xl tracking-tight text-foreground mb-4">{t('review.title')}</h2>
          <p className="text-muted-foreground font-light leading-relaxed max-w-xl mx-auto mb-8">{t('review.text')}</p>
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 rounded-full font-semibold hover:brightness-110 transition-all duration-300 shadow-lg shadow-accent/20">
            {t('review.button')}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GoogleReviewSection;
