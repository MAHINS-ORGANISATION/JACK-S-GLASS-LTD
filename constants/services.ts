import type { ImageSourcePropType } from 'react-native';

import { AppImages } from '@/constants/images';

export type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: 'glass' | 'tile' | 'cut' | 'edge' | 'site';
  image: ImageSourcePropType;
  gradient: [string, string];
};

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Flat glass processing',
    subtitle: 'Precision shaping',
    description: 'Cutting, shaping, and refinement for windows, partitions, and bespoke panels. We handle single panes to full facade packages.',
    features: ['CNC precision cutting', 'Toughened & laminated', 'Custom dimensions'],
    icon: 'glass',
    image: AppImages.serviceFlatGlass,
    gradient: ['#0d9488', '#065f46'],
  },
  {
    id: 's2',
    title: 'Ceramic tile fabrication',
    subtitle: 'Large-format experts',
    description: 'Precision cuts and openings for large-format tiles and feature walls. Clean edges, no chipping.',
    features: ['Porcelain & ceramic', 'Wet-cut accuracy', 'Feature wall layouts'],
    icon: 'tile',
    image: AppImages.serviceCeramicTile,
    gradient: ['#8b5cf6', '#6d28d9'],
  },
  {
    id: 's3',
    title: 'Complex cuts & notches',
    subtitle: 'Bespoke geometries',
    description: 'Sockets, corners, curves, and radius work planned around your template or site dimensions.',
    features: ['Radius & arc cuts', 'Socket cutouts', 'Template matching'],
    icon: 'cut',
    image: AppImages.serviceComplexCuts,
    gradient: ['#f59e0b', '#d97706'],
  },
  {
    id: 's4',
    title: 'Edging & finishing',
    subtitle: 'Surface perfection',
    description: 'Polished, arrised, or mitred edges matched to your installation detail with consistent quality.',
    features: ['Polished bevels', 'Arris & mitre', 'Safety finishes'],
    icon: 'edge',
    image: AppImages.serviceEdging,
    gradient: ['#0ea5e9', '#0284c7'],
  },
  {
    id: 's5',
    title: 'Site-ready coordination',
    subtitle: 'Programme aligned',
    description: 'Lead times and batches aligned with your programme — clear handover notes every time.',
    features: ['Delivery scheduling', 'Batch coordination', 'Protection plans'],
    icon: 'site',
    image: AppImages.serviceSiteCoordination,
    gradient: ['#059669', '#047857'],
  },
];

export const ORDER_SERVICE_CATEGORIES = [
  'Flat glass — cut & shape',
  'Flat glass — edge finish',
  'Ceramic tile — cut & drill',
  'Ceramic tile — large format',
  'Custom template / site measure',
  'Other (describe in notes)',
] as const;

export const ORDER_CATEGORY_ICONS: Record<string, string> = {
  'Flat glass — cut & shape': 'content-cut',
  'Flat glass — edge finish': 'auto-fix-high',
  'Ceramic tile — cut & drill': 'view-module',
  'Ceramic tile — large format': 'grid-on',
  'Custom template / site measure': 'straighten',
  'Other (describe in notes)': 'more-horiz',
};
