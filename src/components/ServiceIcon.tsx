import { Car, Cog, Compass, Cpu, Layers, Settings, Train, Wrench, Zap, ScanLine } from 'lucide-react';

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: 'cpu' | 'zap' | 'wrench' | 'layers' | 'cog' | 'scan';
  className?: string;
}) {
  switch (name) {
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'cog':
      return <Cog className={className} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={className} aria-hidden="true" />;
  }
}

export function IndustryIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: 'settings' | 'car' | 'train' | 'zap' | 'compass';
  className?: string;
}) {
  switch (name) {
    case 'settings':
      return <Settings className={className} aria-hidden="true" />;
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'train':
      return <Train className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
  }
}
