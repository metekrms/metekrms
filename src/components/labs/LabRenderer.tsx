import type { LabConfig } from '../../types/curriculum';
import {
  AtmosphereLab,
  AtomLab,
  CellLab,
  DnaLab,
  OhmLab,
  OrbitLab,
  PhLab,
  ProjectileLab,
  StatesLab,
} from './ScienceLabs';
import {
  FractionsLab,
  GeometryLab,
  ParabolaLab,
  RatioLab,
  SentenceLab,
  TenseLab,
  TimelineLab,
} from './HumanitiesMathLabs';
import { AlgorithmLab, FluidLab, StatisticsLab } from './MaarifExtraLabs';

export function LabRenderer({ config }: { config: LabConfig }) {
  switch (config.type) {
    case 'atom':
      return <AtomLab config={config} />;
    case 'ph':
      return <PhLab config={config} />;
    case 'states':
      return <StatesLab config={config} />;
    case 'ohm':
      return <OhmLab config={config} />;
    case 'projectile':
      return <ProjectileLab config={config} />;
    case 'cell':
      return <CellLab />;
    case 'orbit':
      return <OrbitLab />;
    case 'atmosphere':
      return <AtmosphereLab />;
    case 'dna':
      return <DnaLab />;
    case 'fractions':
      return <FractionsLab config={config} />;
    case 'geometry':
      return <GeometryLab config={config} />;
    case 'ratio':
      return <RatioLab config={config} />;
    case 'parabola':
      return <ParabolaLab config={config} />;
    case 'timeline':
      return <TimelineLab config={config} />;
    case 'sentence':
      return <SentenceLab config={config} />;
    case 'tense':
      return <TenseLab config={config} />;
    case 'statistics':
      return <StatisticsLab config={config} />;
    case 'algorithm':
      return <AlgorithmLab config={config} />;
    case 'fluid':
      return <FluidLab config={config} />;
    default:
      return null;
  }
}
