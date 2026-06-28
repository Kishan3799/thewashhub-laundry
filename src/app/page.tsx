import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import VideoScrubber from '@/components/VideoScrubber';
import StepSection from '@/components/StepSection';
import ProgressRail from '@/components/ProgressRail';
import HappyCustomer from '@/components/HappyCustomer';
import FooterCTA from '@/components/FooterCTA';

/**
 * FRAME CONFIGURATION
 *
 * Your frames in /Laundry Frames/ are named: scene00001.png … scene00404.png
 * Total: 404 frames
 *
 * To use your own frames:
 * 1. Run: ffmpeg -i your_video.mp4 -r 24 public/frames/scene%05d.png
 * 2. Update TOTAL_FRAMES below to match your frame count
 * 3. Update FRAME_BASE_PATH if you change the naming prefix
 *
 * NOTE: The frames are served from /public/frames/ in Next.js
 * The symlink or copy from "Laundry Frames" → "public/frames" is set up
 * using the script in the README.
 */
const TOTAL_FRAMES = 404;
const FRAME_BASE_PATH = '/frames-webp/scene';
const FRAME_EXTENSION = '.webp';
const FRAME_PADDING = 5; // scene00001 → 5 digits

const STEP_SECTIONS = [
  {
    stepNumber: '01',
    tag: 'Step 01 — Pickup',
    title: 'We come to your door',
    accentWord: 'your door',
    description:
      'Schedule a pickup in seconds from our app or website. Our driver arrives at your chosen time — no waiting, no hassle. We bring the bags, you hand them over.',
    details: [
      'Same-day booking available before 10am',
      'Real-time driver tracking via the app',
      'Free reusable laundry bags provided',
    ],
    icon: '🚗',
    visualLabel: 'Door Pickup',
    visualSub: 'Driver arrives at your schedule',
    id: 'step-01',
  },
  {
    stepNumber: '02',
    tag: 'Step 02 — Transportation',
    title: 'Safe and tracked transportation',
    accentWord: 'tracked',
    description:
      'Your clothes travel in our climate-controlled vans, securely tagged and logged. Every bag is barcoded for full traceability from pickup to return.',
    details: [
      'GPS-tracked vehicles at all times',
      'Barcoded bags for zero mix-ups',
      'Climate-controlled cargo area',
    ],
    icon: '🚐',
    visualLabel: 'In Transit',
    visualSub: 'Barcoded & GPS tracked',
    reverse: true,
    id: 'step-02',
  },
  {
    stepNumber: '03',
    tag: 'Step 03 — Sorting',
    title: 'Expert sorting by fabric and color',
    accentWord: 'Expert sorting',
    description:
      'Every item is hand-sorted by our trained staff. Delicates separated from heavyweights, darks from lights — your clothes get treated exactly as their care labels demand.',
    details: [
      'Color separation prevents dye transfer',
      'Fabric-specific handling protocols',
      'Care label verified for each garment',
    ],
    icon: '👕',
    visualLabel: 'Careful Sorting',
    visualSub: 'By fabric & color type',
    id: 'step-03',
  },
  {
    stepNumber: '04',
    tag: 'Step 04 — Washing',
    title: 'Industrial precision washing',
    accentWord: 'precision',
    description:
      'Our professional-grade machines run at the exact temperature each fabric needs. Eco-certified detergents are selected for the load type — tough on stains, gentle on fibres.',
    details: [
      'Eco-certified, skin-safe detergents',
      'Pre-treatment for stubborn stains',
      'Precise temperature cycles per fabric',
    ],
    icon: '🫧',
    visualLabel: 'Deep Clean',
    visualSub: 'Industrial-grade precision',
    reverse: true,
    id: 'step-04',
  },
  {
    stepNumber: '05',
    tag: 'Step 05 — Drying',
    title: 'Drying that eliminates shrinkage',
    accentWord: 'eliminates shrinkage',
    description:
      'Precision heat control means no shrinkage, no damage. Moisture sensors halt drying at exactly the right moment — air-dry racks are used for delicates.',
    details: [
      'Tumble dry and air-dry options',
      'Smart moisture sensor technology',
      'Zero-shrinkage guarantee',
    ],
    icon: '☀️',
    visualLabel: 'Precision Drying',
    visualSub: 'Sensor-controlled & gentle',
    id: 'step-05',
  },
  {
    stepNumber: '06',
    tag: 'Step 06 — Folding',
    title: 'Hotel-quality folding and pressing',
    accentWord: 'Hotel-quality',
    description:
      'Every item is pressed and folded to boutique hotel standards. Choose between our signature KonMari-style fold or hanger option for shirts and dresses.',
    details: [
      'Steam pressing removes every crease',
      'KonMari-fold or hanger option',
      'White-glove quality inspection',
    ],
    icon: '🏨',
    visualLabel: 'Perfect Folds',
    visualSub: 'Hotel-grade finishing',
    reverse: true,
    id: 'step-06',
  },
  {
    stepNumber: '07',
    tag: 'Step 07 — Packing',
    title: 'Eco-conscious packing',
    accentWord: 'Eco-conscious',
    description:
      'Packed in 100% biodegradable bags with an itemized receipt. A final quality check ensures nothing is missed before it reaches your door.',
    details: [
      'Full quality check before packing',
      '100% biodegradable packaging',
      'Itemized receipt with every order',
    ],
    icon: '📦',
    visualLabel: 'Eco Packaging',
    visualSub: 'With itemized receipt',
    id: 'step-07',
  },
  {
    stepNumber: '08',
    tag: 'Step 08 — Delivery',
    title: 'Back to your door, right on time',
    accentWord: 'right on time',
    description:
      'Your fresh laundry is delivered back within the promised window. Live tracking, contactless drop-off option, and a 100% on-time delivery guarantee.',
    details: [
      'Contactless delivery available',
      'Live GPS tracking on delivery',
      '100% on-time delivery guarantee',
    ],
    icon: '🎁',
    visualLabel: 'Delivered Fresh',
    visualSub: '100% on-time guarantee',
    reverse: true,
    id: 'step-08',
  },
] as const;

const RAIL_STEPS = STEP_SECTIONS.map((s) => ({
  label: s.tag.split(' — ')[1],
  sectionId: s.id,
}));

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Video Scrubber — scroll-driven frame animation */}
      <VideoScrubber
        totalFrames={TOTAL_FRAMES}
        frameBasePath={FRAME_BASE_PATH}
        frameExtension={FRAME_EXTENSION}
        framePadding={FRAME_PADDING}
        scrollHeight="800vh"
      />

      {/* Divider */}
      <div
        className="w-full h-px"
        id="how-it-works"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(79,172,254,0.25), transparent)',
        }}
      />

      {/* Progress Rail — fixed left sidebar */}
      <ProgressRail steps={[...RAIL_STEPS]} />

      {/* Step Sections × 8 */}
      {STEP_SECTIONS.map((step) => (
        <StepSection
          key={step.id}
          stepNumber={step.stepNumber}
          tag={step.tag}
          title={step.title}
          accentWord={step.accentWord}
          description={step.description}
          details={[...step.details]}
          icon={step.icon}
          visualLabel={step.visualLabel}
          visualSub={step.visualSub}
          reverse={'reverse' in step ? step.reverse : false}
          id={step.id}
        />
      ))}

      {/* Section divider */}
      <div
        className="w-full h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(79,172,254,0.2), transparent)',
        }}
      />

      {/* Reviews + stats */}
      <HappyCustomer />

      {/* Booking CTA + footer */}
      <FooterCTA />
    </>
  );
}
