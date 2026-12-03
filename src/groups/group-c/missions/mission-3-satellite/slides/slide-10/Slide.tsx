import React, { useEffect, useState } from 'react';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, SimSlider, BigCard, Gauge, GaugeStrip, ChoiceButton } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getMissionChoices, setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 10 — Getting Old  ·  spec: slide-10.md
 * Simulation: 15-year degradation scrubber, then the retirement decision.
 * Retire too late and there is no fuel left to retire safely — which is what
 * slide 11 then has to deal with.
 */

const BEATS = [
  { id: 'year-12', advance: 'auto' as const, duration: 4500 },
  { id: 'systems', advance: 'auto' as const, duration: 5000 },
  { id: 'scrub', advance: 'interaction' as const },
  { id: 'question', advance: 'trainer' as const },
  { id: 'decide', advance: 'interaction' as const },
  { id: 'consequence', advance: 'auto' as const, duration: 6500 },
];

const LAUNCH_YEAR = 0;
const MAX_YEAR = 16;

/** Degradation curves. Tests repaired on slide 7 age slightly faster. */
function health(year: number, penalty: number) {
  const y = Math.max(0, year);
  return {
    solar: Math.max(0, 100 - y * (2.6 + penalty * 0.5) - Math.pow(y / 6, 2) * 3),
    battery: Math.max(0, 100 - y * (3.4 + penalty * 0.6)),
    fuel: Math.max(0, 100 - y * 6.2),
    components: Math.max(0, 100 - y * (2.1 + penalty * 0.8) - (y > 9 ? (y - 9) * 4 : 0)),
  };
}

const Slide10: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });
  const choices = getMissionChoices();
  const penalty = choices.testsFailed ?? 0;

  const [year, setYear] = useState(12);
  const [explored, setExplored] = useState(false);
  const [retireYear, setRetireYear] = useState<number | null>(null);

  const h = health(year, penalty);
  const wear = Math.min(1, year / MAX_YEAR);

  useEffect(() => {
    if (year >= 15) setExplored(true);
  }, [year]);

  useEffect(() => {
    if (beats.id === 'scrub' && explored) beats.completeInteraction();
  }, [beats, explored]);

  useEffect(() => {
    if (beats.id === 'decide' && retireYear !== null) beats.completeInteraction();
  }, [beats, retireYear]);

  const retireHealth = retireYear !== null ? health(retireYear, penalty) : null;
  const outcome =
    retireHealth === null
      ? null
      : retireHealth.fuel > 60
        ? 'early'
        : retireHealth.fuel >= 8
          ? 'good'
          : 'late';

  const commitRetire = (y: number) => {
    const hh = health(y, penalty);
    setRetireYear(y);
    setMissionChoice('retirementYear', y);
    setMissionChoice('fuelAtRetirement', Math.round(hh.fuel));
    if (hh.fuel < 8) sfx.wrong();
    else sfx.unlock();
  };

  const aira =
    beats.id === 'systems'
      ? 'Twelve years. It is still doing its job — just a little worse every day.'
      : beats.id === 'scrub'
        ? year > 13
          ? 'Watch the fuel line, not the power line. Fuel decides whether we can ever move it again.'
          : 'Drag the years forward and watch what fails first.'
        : beats.id === 'question'
          ? 'It still works. Solar is down, a wheel is dead — would you switch it off?'
          : beats.id === 'decide'
            ? 'To retire a satellite safely you need fuel to move it. Wait too long and you lose that option.'
            : outcome === 'late'
              ? "It'll keep going around. For a very long time. In everyone's way."
              : 'Well judged. Enough propellant left to put it somewhere safe.';

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={outcome === 'late' ? 'encourage' : 'explain'}
      camera={{ position: [2.5, 0.8, 6], fov: 42 }}
      bloomIntensity={0.4}
      scene={
        <>
          <OrbitalLightRig sunPosition={[20, 10, 14]} />
          <Starfield count={3200} radius={330} />
          <EarthPBR radius={16} position={[0, -19, -8]} rotationSpeed={0.008} />

          <Stellar1
            deploy={1}
            wear={wear}
            spin={0.05}
            scale={1.05}
            scanning={year < 13}
          />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHEN SHOULD WE RETIRE IT?"
            subtitle="It still works. It just doesn't work as well."
            size="md"
          />

          {(beats.id === 'scrub' || beats.id === 'decide') && (
            <SimPanel
              title={beats.id === 'scrub' ? 'Degradation Scrubber' : 'Retirement Decision'}
              subtitle={
                beats.id === 'scrub'
                  ? 'Drag through the years. Reach year 15 to see the whole story.'
                  : 'Pick the year to retire STELLAR-1.'
              }
            >
              <SimSlider
                label="Mission Year"
                min={LAUNCH_YEAR}
                max={MAX_YEAR}
                value={year}
                format={(v) => `Year ${v}`}
                color={wear > 0.7 ? THEME.danger : THEME.cyan}
                onChange={setYear}
              />

              {beats.id === 'decide' && (
                <>
                  <ChoiceButton
                    icon="⏱️"
                    label={`Retire in Year ${year}`}
                    sublabel={`${h.fuel.toFixed(0)}% propellant remaining`}
                    color={h.fuel < 8 ? THEME.danger : THEME.emerald}
                    onClick={() => commitRetire(year)}
                  />
                  <p className="font-inter text-xs text-slate-400 leading-relaxed px-1">
                    Retire early and you throw away working years. Retire late and you lose the fuel
                    needed to move it out of the way.
                  </p>
                </>
              )}
            </SimPanel>
          )}

          {(beats.id === 'scrub' || beats.id === 'decide' || beats.id === 'systems') && (
            <GaugeStrip>
              <Gauge label="Solar Power" value={h.solar.toFixed(0)} unit="%" percent={h.solar} warn={h.solar < 40} />
              <Gauge label="Battery" value={h.battery.toFixed(0)} unit="%" percent={h.battery} warn={h.battery < 35} color={THEME.purple} />
              <Gauge label="Propellant" value={h.fuel.toFixed(0)} unit="%" percent={h.fuel} warn={h.fuel < 15} color={THEME.amber} />
              <Gauge label="Components" value={h.components.toFixed(0)} unit="%" percent={h.components} warn={h.components < 40} color={THEME.emerald} />
            </GaugeStrip>
          )}

          <BigCard
            visible={beats.id === 'consequence' && outcome === 'early'}
            eyebrow="Retired Early"
            title="Safe — but years of mission left unused."
            body={`Retired in year ${retireYear} with ${retireHealth?.fuel.toFixed(0)}% fuel. Controlled and tidy, but the satellite still had work in it.`}
            tone="info"
          />
          <BigCard
            visible={beats.id === 'consequence' && outcome === 'good'}
            eyebrow="Well Judged"
            title="Full life used, and enough fuel to move it safely."
            body={`Retired in year ${retireYear} with ${retireHealth?.fuel.toFixed(0)}% propellant — right in the window.`}
            tone="good"
          />
          <BigCard
            visible={beats.id === 'consequence' && outcome === 'late'}
            eyebrow="Too Late"
            title="No propellant left. STELLAR-1 cannot move itself again."
            body={`Retired in year ${retireYear} with ${retireHealth?.fuel.toFixed(0)}% fuel. It stays exactly where it is — and that becomes everyone's problem.`}
            tone="bad"
          />
        </>
      }
    />
  );
};

export default Slide10;
