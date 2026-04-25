import type { ImageSourcePropType } from 'react-native';

import { AppImages } from '@/constants/images';

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  readMinutes: number;
  image: ImageSourcePropType;
  tag: string;
  tagColor: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Why edge quality defines every installation',
    excerpt: 'Clean arrises and consistent polish reduce stress in the panel and keep silicone joints looking sharp for years.',
    body: 'Flat glass behaves predictably when edges are prepared to the right profile. We sequence grinding, polishing, and mitre work so thermal movement and mechanical loads do not concentrate on a rough arris. For ceramic tiles, the same discipline matters at corners and wet-area transitions — the visible line is only as good as the invisible prep.\n\nWhen you brief us early with substrate types and fixing methods, we can recommend edge styles that match your trims and movement joints without rework.',
    date: '2026-03-12',
    readMinutes: 4,
    image: AppImages.blogEdgeQuality,
    tag: 'Technique',
    tagColor: '#0d9488',
  },
  {
    id: '2',
    title: 'From slab to site: coordinating tile and glass',
    excerpt: 'Matching lead times between toughened panels and large-format tile keeps programmes smooth.',
    body: 'Large-format ceramics and processed glass often share crane dates and protection plans. We align cutting batches with your dry-lay sequence so critical paths stay intact. If openings shift on site, tell us quickly — digital templates help, but timing beats perfect paperwork.\n\nWe document critical dimensions on the order pack so everyone references the same numbers on the day of install.',
    date: '2026-02-28',
    readMinutes: 5,
    image: AppImages.blogThickness,
    tag: 'Workflow',
    tagColor: '#8b5cf6',
  },
  {
    id: '3',
    title: 'Light, clarity, and safety together',
    excerpt: 'Processed glass can meet strict safety standards without losing the airy feel clients expect.',
    body: 'Choosing the right laminate or heat treatment is a design decision as much as a compliance one. We explain trade-offs in plain language: visual clarity, acoustic goals, and how cleaning access will work once handover is done.\n\nFor ceramic surfaces in the same room, we think about grout tone, reflectance, and how natural light moves across the day — small details that photographs rarely capture.',
    date: '2026-01-15',
    readMinutes: 3,
    image: AppImages.blogLightSafety,
    tag: 'Design',
    tagColor: '#f59e0b',
  },
  {
    id: '4',
    title: 'Choosing the right glass thickness for your project',
    excerpt: 'Thickness affects strength, weight, and optical quality. Picking the right spec prevents costly rework later.',
    body: 'Every millimetre of glass thickness changes three things: structural capacity, total weight on fixings, and the optical distortion visible at certain angles. For shower enclosures 10mm toughened is standard, but partitions and balustrades may need 12mm or laminated combinations.\n\nWe walk through the options during order review so you never over-specify (adding cost) or under-specify (adding risk).',
    date: '2025-12-20',
    readMinutes: 4,
    image: AppImages.blogSlabSite,
    tag: 'Materials',
    tagColor: '#059669',
  },
];
