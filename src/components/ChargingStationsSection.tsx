import { AirVent, BatteryCharging, Toilet, Clock, Coffee, Droplets, MapPin, Navigation, Plug, Sofa, Store, Utensils, Wifi, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface Amenity {
  icon: LucideIcon;
  labelKey: string;
}

interface Station {
  name: string;
  city: string;
  address: string;
  power: string;
  connectors: string;
  coordinates: string;
  open24h?: boolean;
  amenities?: Amenity[];
}

const headquarters: Station = {
  name: 'Emersol Itumbiara',
  city: 'Itumbiara/GO',
  address: 'Rua José Martins Correia, 494, B. Paranaíba',
  power: '80 kW',
  connectors: '2 × CCS2',
  coordinates: '-18.4262797,-49.2277195',
  open24h: true,
  amenities: [
    { icon: Sofa, labelKey: 'charging.amenity.vip' },
    { icon: AirVent, labelKey: 'charging.amenity.air' },
    { icon: Toilet, labelKey: 'charging.amenity.restroom' },
    { icon: Droplets, labelKey: 'charging.amenity.water' },
    { icon: Wifi, labelKey: 'charging.amenity.wifi' },
  ],
};

const partnerStations: Station[] = [
  {
    name: 'Drogaria Americana',
    city: 'Itumbiara/GO',
    address: 'Rua Benjamin Constant, 592, Centro',
    power: '40 kW',
    connectors: '1 × CCS2',
    coordinates: '-18.4174709,-49.2198845',
    open24h: true,
  },
  {
    name: 'Auto Posto Nova Era',
    city: 'Caldas Novas/GO',
    address: 'Avenida Coronel Bento de Godoy, 2200, Itanhangá',
    power: '60 kW',
    connectors: '2 × CCS2',
    coordinates: '-17.752861,-48.629765',
    open24h: true,
    amenities: [
      { icon: Store, labelKey: 'charging.amenity.store' },
      { icon: Utensils, labelKey: 'charging.amenity.restaurant' },
      { icon: Toilet, labelKey: 'charging.amenity.restroom' },
      { icon: Wifi, labelKey: 'charging.amenity.wifi' },
    ],
  },
];

const StationInfo = ({ station }: { station: Station }) => {
  const { t } = useLanguage();
  const badge = 'inline-flex items-center gap-1.5 rounded-full bg-accent/10 text-accent px-3 py-1.5 text-xs font-semibold';

  return (
    <>
      <p className="text-sm text-muted-foreground mb-1">{station.city}</p>
      <h3 className="font-inter font-bold text-xl md:text-2xl text-foreground mb-4">{station.name}</h3>
      <div className="flex flex-wrap gap-2 mb-5">
        <span className={badge}><Zap className="h-3.5 w-3.5" />{station.power}</span>
        <span className={badge}><Plug className="h-3.5 w-3.5" />{station.connectors}</span>
        {station.open24h && <span className={badge}><Clock className="h-3.5 w-3.5" />{t('charging.open24h')}</span>}
      </div>
      <p className="flex items-start gap-2 text-sm text-muted-foreground font-light">
        <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" strokeWidth={1.5} />
        {station.address}
      </p>
    </>
  );
};

const DirectionsLink = ({ station }: { station: Station }) => {
  const { t } = useLanguage();

  return (
    <a
      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(station.coordinates)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t('charging.directions')}: ${station.name}`}
      className="inline-flex items-center gap-2 self-start bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold text-sm hover:brightness-110 transition-all duration-300"
    >
      <Navigation className="h-4 w-4" />
      {t('charging.directions')}
    </a>
  );
};

const ChargingStationsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="charging" className="pb-24 md:pb-36 bg-background scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">{t('charging.label')}</p>
          <h2 className="font-inter font-bold text-3xl md:text-5xl tracking-tight mb-6">{t('charging.title')}</h2>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">{t('charging.subtitle')}</p>
        </motion.div>

        {/* Sede: destaque com a sala VIP */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 bg-accent/5 border border-accent/30 rounded-3xl p-8 md:p-10 mb-5">
          <div className="flex flex-col">
            <StationInfo station={headquarters} />
            <div className="flex items-start gap-3 mt-6 bg-card border border-border/60 rounded-2xl px-5 py-4">
              <BatteryCharging className="h-5 w-5 mt-0.5 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <h4 className="font-semibold text-sm text-foreground mb-1">{t('charging.slow.title')}</h4>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{t('charging.slow.text')}</p>
              </div>
            </div>
            <div className="mt-8 flex"><DirectionsLink station={headquarters} /></div>
          </div>
          <div>
            <h4 className="flex items-center gap-2 font-semibold text-lg text-foreground mb-2">
              <Coffee className="h-5 w-5 text-accent" strokeWidth={1.5} />
              {t('charging.vip.title')}
            </h4>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">{t('charging.vip.text')}</p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {headquarters.amenities?.map(({ icon: Icon, labelKey }) => (
                <li key={labelKey} className="sm:first:col-span-2 flex items-center gap-3 bg-card border border-border/60 rounded-2xl px-4 py-3 text-sm font-medium text-foreground">
                  <Icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                  {t(labelKey)}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {partnerStations.map((station, index) => (
            <motion.div key={station.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
              className="flex flex-col bg-card border border-border/60 hover:border-accent/30 rounded-3xl p-8 transition-colors duration-500">
              <StationInfo station={station} />
              {station.amenities && (
                <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
                  {station.amenities.map(({ icon: Icon, labelKey }) => (
                    <li key={labelKey} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                      {t(labelKey)}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-8 flex"><DirectionsLink station={station} /></div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground font-light mt-8">{t('charging.app')}</p>
      </div>
    </section>
  );
};

export default ChargingStationsSection;
