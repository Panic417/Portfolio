import { PipelineStep } from './types';

/**
 * The "range" spectrum — one line showing how far the same person reaches,
 * from a tuned database query out to pixels on a VR headset.
 */
export const rangeHeading = 'From PostgreSQL to a VR headset';
export const rangeIntro =
  'The same set of hands across the whole path. I’ve shipped at every stage of this line';

export const rangeFlow: PipelineStep[] = [
  { label: 'PostgreSQL', detail: 'Schema + tuned queries behind real-time metrics' },
  { label: 'GraphQL API', detail: 'Postgraphile / Node.js, OAuth + webhook integrations' },
  { label: 'React web', detail: 'TypeScript front ends to designer specs' },
  { label: 'Unity / C#', detail: 'Immersive apps and VR training simulations' },
  { label: 'BLE / HTTP', detail: 'Talking to cameras and IoT hardware directly' },
  { label: 'Quest headset', detail: '360° media rendered correctly on-device' }
];

/**
 * How PauerView streams 360° media to a headset. Describes the general
 * engineering approach (not any proprietary SoftPauer code).
 */
export const pauerviewHeading = 'How PauerView streams 360° to a headset';
export const pauerviewIntro =
  'A camera has no PC in the loop, so the headset has to discover it, pull the media, and render ' +
  'it correctly';

export const pauerviewFlow: PipelineStep[] = [
  {
    label: 'BLE handshake',
    detail: 'Connect to the camera over Bluetooth LE and use it to switch the camera’s Wi-Fi on.'
  },
  {
    label: 'Join Wi-Fi',
    detail: 'The headset joins the camera’s Wi-Fi network, opening a higher-bandwidth HTTP channel.'
  },
  {
    label: 'HTTP stream',
    detail: 'Request and stream the media down to the device over HTTP.'
  },
  {
    label: 'Resumable transfer',
    detail:
      'Built to pick back up from the exact point of an interruption, so a dropped connection ' +
      'never restarts a download from scratch.'
  },
  {
    label: 'Header rewrite',
    detail:
      'Rewrite file headers so 360° footage displays correctly whatever the lens layout. Two ' +
      'files per lens, one lens per track in a single file, and so on.'
  },
  {
    label: 'Render in VR',
    detail: 'Play back the corrected 360° media in the headset on Quest 2, 3 and Pro.'
  }
];
