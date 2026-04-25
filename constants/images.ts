import type { ImageSourcePropType } from 'react-native';

/**
 * Bundled JPEGs under assets/images/app/ — metadata stripped (exiftool -all=).
 * Each key is a unique image; none are reused across hero, services, or blog.
 */
export const AppImages = {
  heroHome: require('../assets/images/app/hero-home.jpg'),
  serviceFlatGlass: require('../assets/images/app/service-flat-glass.jpg'),
  serviceCeramicTile: require('../assets/images/app/service-ceramic-tile.jpg'),
  serviceComplexCuts: require('../assets/images/app/service-complex-cuts.jpg'),
  serviceEdging: require('../assets/images/app/service-edging.jpg'),
  serviceSiteCoordination: require('../assets/images/app/service-site-coordination.jpg'),
  blogEdgeQuality: require('../assets/images/app/blog-edge-quality.jpg'),
  blogSlabSite: require('../assets/images/app/blog-slab-site.jpg'),
  blogLightSafety: require('../assets/images/app/blog-light-safety.jpg'),
  blogThickness: require('../assets/images/app/blog-thickness.jpg'),
} as const satisfies Record<string, ImageSourcePropType>;

export type AppImageKey = keyof typeof AppImages;
