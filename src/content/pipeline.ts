import { PipelineStep } from './types';

export const pauerviewHeading = 'How PauerView streams 360° to a headset';
export const pauerviewIntro =
  'There is no PC in the loop, so the headset has to discover the camera, pull the media, and render ' +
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
