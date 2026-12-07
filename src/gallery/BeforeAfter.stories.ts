/**
 * BeforeAfter Stories - WenderMedia Astro Components
 * @copyright 2007-2026 Wender Media
 */

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Gallery/BeforeAfter',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
An interactive image comparison slider. Features include:
- Touch, mouse, and keyboard support for the slider handle
- Accessible slider role with aria-valuenow updates
- Configurable initial slider position
- Before/After labels with customizable text
- Configurable aspect ratio
- Reduced motion support
- Click-to-snap and drag-to-compare interactions
        `,
      },
    },
  },
  argTypes: {
    beforeLabel: { control: 'text', description: 'Before label text' },
    afterLabel: { control: 'text', description: 'After label text' },
    initialPosition: { control: { type: 'range', min: 0, max: 100, step: 5 }, description: 'Initial slider position' },
    aspectRatio: { control: 'text', description: 'Aspect ratio' },
  },
};

export default meta;
type Story = StoryObj;

const renderBeforeAfter = (args: Record<string, unknown>) => html`
  <style>
    .ba { position: relative; width: 100%; max-width: 800px; margin: 2rem auto; font-family: system-ui, sans-serif; }
    .ba-wrapper { position: relative; width: 100%; overflow: hidden; border-radius: 0.5rem; cursor: ew-resize; box-shadow: 0 10px 40px rgba(0,0,0,0.15); aspect-ratio: ${args.aspectRatio}; }
    .ba-layer { position: absolute; inset: 0; width: 100%; height: 100%; }
    .ba-after { background: linear-gradient(135deg, #dbeafe 0%, #93c5fd 100%); display: flex; align-items: center; justify-content: center; color: #1e40af; font-size: 1.5rem; font-weight: 700; }
    .ba-before { background: linear-gradient(135deg, #fecaca 0%, #f87171 100%); display: flex; align-items: center; justify-content: center; color: #991b1b; font-size: 1.5rem; font-weight: 700; clip-path: inset(0 ${100 - (args.initialPosition as number)}% 0 0); }
    .ba-slider { position: absolute; top: 0; bottom: 0; left: ${args.initialPosition}%; transform: translateX(-50%); z-index: 10; pointer-events: none; }
    .ba-line { position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); width: 2px; background: white; box-shadow: 0 0 4px rgba(0,0,0,0.3); }
    .ba-handle { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 3rem; height: 3rem; pointer-events: auto; cursor: grab; }
    .ba-handle svg { filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2)); }
    .ba-label { position: absolute; top: 1rem; padding: 0.375rem 0.75rem; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); color: white; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; border-radius: 0.375rem; z-index: 5; }
    .ba-label-before { left: 1rem; }
    .ba-label-after { right: 1rem; }
  </style>
  <div class="ba">
    <div class="ba-wrapper">
      <div class="ba-layer ba-after">After</div>
      <div class="ba-layer ba-before">Before</div>
      <div class="ba-slider" role="slider" aria-label="Image comparison slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${args.initialPosition}" tabindex="0">
        <div class="ba-line"></div>
        <div class="ba-handle">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="white" stroke="#333" stroke-width="2"/>
            <path d="M15 20L12 17M12 17L15 14M12 17H28M28 17L25 14M28 17L25 20" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
      <div class="ba-label ba-label-before">${args.beforeLabel}</div>
      <div class="ba-label ba-label-after">${args.afterLabel}</div>
    </div>
  </div>
`;

export const Default: Story = {
  args: { beforeLabel: 'Vorher', afterLabel: 'Nachher', initialPosition: 50, aspectRatio: '4/3' },
  render: (args) => renderBeforeAfter(args),
};

export const MostlyBefore: Story = {
  args: { beforeLabel: 'Before', afterLabel: 'After', initialPosition: 75, aspectRatio: '16/9' },
  render: (args) => renderBeforeAfter(args),
};

export const MostlyAfter: Story = {
  args: { beforeLabel: 'Original', afterLabel: 'Edited', initialPosition: 25, aspectRatio: '4/3' },
  render: (args) => renderBeforeAfter(args),
};
