import { motion, AnimatePresence } from 'framer-motion';

export interface InspectionData {
  id: string;
  title: string;
  subtitle: string;
  statusColor: string;
  metrics: { label: string; value: string }[];
  description: string;
}

export const INSPECTION_DATA: Record<string, InspectionData> = {
  earth: {
    id: 'earth',
    title: 'TERRESTRIAL NETWORK',
    subtitle: 'Global Infrastructure',
    statusColor: '#00d4ff',
    metrics: [
      { label: 'POPULATION', value: '8.1B' },
      { label: 'CONNECTED REGIONS', value: '65%' },
      { label: 'GLOBAL COVERAGE', value: 'Partial' },
    ],
    description: 'Traditional internet relies on physical cables and cell towers. Oceans and remote areas remain disconnected.',
  },
  ship: {
    id: 'ship',
    title: 'RESEARCH VESSEL',
    subtitle: 'Pacific Ocean',
    statusColor: '#22c55e',
    metrics: [
      { label: 'TERMINAL', value: 'Active Starlink' },
      { label: 'PING', value: '24ms' },
      { label: 'DOWNLOAD SPEED', value: '180 Mbps' },
    ],
    description: 'Equipped with a flat-panel Starlink terminal tracking LEO satellites for high-speed, low-latency connectivity.',
  },
  aircraft: {
    id: 'aircraft',
    title: 'COMMERCIAL FLIGHT',
    subtitle: 'Transatlantic Route',
    statusColor: '#22c55e',
    metrics: [
      { label: 'ALTITUDE', value: '35,000 ft' },
      { label: 'SATELLITE INTERNET', value: 'Active' },
      { label: 'CONNECTIVITY', value: 'High Bandwidth' },
    ],
    description: 'Phased array antennas maintain continuous connection with the Starlink constellation even at high speeds.',
  },
  satellite: {
    id: 'satellite',
    title: 'LEO SATELLITE',
    subtitle: 'Starlink Constellation',
    statusColor: '#00d4ff',
    metrics: [
      { label: 'ORBIT HEIGHT', value: '550 km' },
      { label: 'ACTIVE LASER LINKS', value: '4' },
      { label: 'CONNECTED SATS', value: '4' },
    ],
    description: 'Low Earth Orbit (LEO) dramatically reduces signal distance. Laser links route data through space at the speed of light.',
  },
};

export const InspectionCard = ({
  data,
  onClose,
}: {
  data: InspectionData | null;
  onClose: () => void;
}) => {
  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 10, filter: 'blur(5px)' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute right-12 top-1/2 -translate-y-1/2 w-80 z-40"
        >
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: 'rgba(2, 8, 20, 0.65)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(0,212,255,0.05)',
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '24px' }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="h-0.5 bg-cyan-400 mb-3"
                />
                <h3 className="font-orbitron text-white text-sm tracking-widest font-bold">
                  {data.title}
                </h3>
                <p className="text-cyan-400/80 text-[10px] uppercase tracking-wider font-inter">
                  {data.subtitle}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
              >
                <span className="text-white/70 text-xs">✕</span>
              </button>
            </div>

            {/* Metrics */}
            <div className="flex flex-col gap-3 mb-6">
              {data.metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex justify-between items-center bg-black/40 rounded-lg px-3 py-2 border border-white/5"
                >
                  <span className="text-slate-400 text-[9px] font-orbitron tracking-wider">
                    {metric.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-inter text-sm font-medium">
                      {metric.value}
                    </span>
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: data.statusColor,
                        boxShadow: `0 0 8px ${data.statusColor}`,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-slate-300 text-xs leading-relaxed font-inter font-light"
            >
              {data.description}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
