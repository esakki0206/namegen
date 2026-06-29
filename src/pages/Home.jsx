import { motion } from 'framer-motion';
import { pageTransition } from '../utils/animations';
import NamingTheatre from '../components/sections/NamingTheatre';
import TransmutationWall from '../components/sections/TransmutationWall';
import WorkshopProcess from '../components/sections/WorkshopProcess';
import VoicesWall from '../components/sections/VoicesWall';
import CraftShowcase from '../components/sections/CraftShowcase';
import ConstellationStats from '../components/sections/ConstellationStats';
import TeamCluster from '../components/sections/TeamCluster';
import StoryBeginsCTA from '../components/sections/StoryBeginsCTA';

/**
 * Home page — "The Alchemy of Naming"
 *
 * An immersive homepage experience that flows through 8 distinct sections,
 * transitioning from a dark cinematic hero through warm cream midtones
 * and back to darkness, creating a bookend narrative structure.
 *
 * Section flow:
 * 1. NamingTheatre — Dark cinematic hero with typographic performance
 * 2. TransmutationWall — Portfolio transformations in dark teal
 * 3. WorkshopProcess — Zigzag process panels in warm cream
 * 4. VoicesWall — Masonry testimonial wall in soft white
 * 5. CraftShowcase — Interactive tabbed services explorer
 * 6. ConstellationStats — Dark constellation stat card
 * 7. TeamCluster — Overlapping circle avatars in cream
 * 8. StoryBeginsCTA — Dark closing CTA (bookend)
 */
export default function Home() {
  return (
    <motion.div {...pageTransition}>
      <NamingTheatre />
      <TransmutationWall />
      <WorkshopProcess />
      <VoicesWall />
      <CraftShowcase />
      <ConstellationStats />
      <TeamCluster />
      <StoryBeginsCTA />
    </motion.div>
  );
}
