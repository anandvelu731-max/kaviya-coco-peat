/**
 * Single source of truth for every photo. To use a new photo, put it in /public/images
 * and change its `src` here; every photo is framed and graded by <Frame/> automatically.
 */
export type Photo = { src: string; alt: string; position?: string }

export const photos = {
  logo: { src: '/images/logo.jpeg', alt: 'Kaviya Coco Peat logo' },
  logoMark: { src: '/images/logo-mark.png', alt: '' },
  stack: {
    src: '/images/truck-load.jpg',
    alt: 'Tall stack of compressed coco peat blocks with strapped, wrapped bundles at the base',
    position: '50% 35%',
  },
  wall: {
    src: '/images/block-wall.jpg',
    alt: 'A wall of neatly stacked compressed coco peat blocks',
  },
  shed: {
    src: '/images/shed.jpg',
    alt: 'The Kaviya processing shed with coir pith sacks, conveyors and the blue sieving unit',
  },
  facility: {
    src: '/images/facility.jpeg',
    alt: 'Inside the Kaviya facility: sacks of coir pith, inclined conveyors and the sieving unit',
  },
  conveyor: {
    src: '/images/conveyors.jpeg',
    alt: 'Inclined conveyors and screening hoppers inside the processing shed',
  },
  hopper: {
    src: '/images/hopper.jpeg',
    alt: 'Worker beside the green hopper as pith travels up the conveyor belt',
  },
  press: {
    src: '/images/press.jpeg',
    alt: 'Green hydraulic block-pressing machine',
    position: '50% 55%',
  },
  blocks: {
    src: '/images/block-extrusion.jpeg',
    alt: 'A freshly pressed 5 kg coco peat block leaving the hydraulic press',
  },
  lorry: {
    src: '/images/lorry.jpeg',
    alt: 'Workers loading wrapped coco peat blocks onto a lorry',
  },
  harvest: { src: '/images/harvest.jpg', alt: 'Harvester at the crown of a coconut palm among clusters of coconuts', position: '50% 45%' },
  husks: { src: '/images/husks.jpg', alt: 'Heap of split coconut husks ready for de-fibering' },
  grove: { src: '/images/grove.jpg', alt: 'Pile of coconut husks in front of a coconut grove', position: '50% 40%' },
  pithHands: { src: '/images/pith-hands.jpg', alt: 'Hands lifting dark, fine dry coco pith' },
  fibreBale: { src: '/images/fibre-bale.jpg', alt: 'Strapped bale of golden coir fibre', position: '50% 55%' },
  coirRope: { src: '/images/coir-rope.jpg', alt: 'Bundles of twisted coir thread and rope' },
  huskChips: { src: '/images/husk-chips.jpg', alt: 'Coconut husk chips in a woven basket' },
  block1kg: { src: '/images/block-1kg.jpg', alt: 'Stack of 1 kg coco peat blocks' },
  block5kg: { src: '/images/block-5kg.jpg', alt: 'A compressed 5 kg coco peat block' },
  gPith: { src: '/images/g-pith.jpg', alt: 'Close view of fine coco pith' },
  gShovel: { src: '/images/g-shovel.jpg', alt: 'Heap of coco pith with a spade' },
  gTray: { src: '/images/g-tray.jpg', alt: 'Coco pith moving through a processing tray' },
  gHusks: { src: '/images/g-husks.jpg', alt: 'Sun-dried coconut husks' },
  gChipBlock: { src: '/images/g-chipblock.jpg', alt: 'Compressed husk chip block' },
  gTwoBlocks: { src: '/images/g-twoblocks.jpg', alt: 'Two compressed coco peat blocks' },
  gChipBlock2: { src: '/images/g-chipblock2.jpg', alt: 'Natural husk chips block' },
  gRope: { src: '/images/g-rope.jpg', alt: 'Coir rope coiled in a basket' },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
