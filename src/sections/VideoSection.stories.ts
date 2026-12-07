/**
 * VideoSection Stories - WenderMedia Astro Components
 * @copyright 2007-2026 Wender Media
 */
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
const meta: Meta = {
  title: 'Sections/VideoSection',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Video showcase/media section. Six variants (hero, inline, modal, gallery, background, split). YouTube, Vimeo, HTML5 support. Configurable aspect ratios, poster with play button.' } } },
  argTypes: { variant: { control: 'select', options: ['hero', 'inline', 'modal', 'gallery', 'background', 'split'] }, aspectRatio: { control: 'select', options: ['16:9', '4:3', '21:9', '1:1'] } },
};
export default meta;
type Story = StoryObj;

export const Inline: Story = {
  render: () => html`
    <section style="padding:4rem 2rem;font-family:system-ui,sans-serif;">
      <div style="max-width:48rem;margin:0 auto;">
        <div style="text-align:center;margin-bottom:2rem;">
          <span style="font-size:0.875rem;font-weight:600;text-transform:uppercase;color:#3b82f6;display:block;margin-bottom:0.5rem;">Product Demo</span>
          <h2 style="font-size:2rem;font-weight:700;margin:0 0 0.5rem;">See It In Action</h2>
          <p style="color:#64748b;">A 2-minute walkthrough of our core features.</p>
        </div>
        <div style="position:relative;aspect-ratio:16/9;background:#0f172a;border-radius:1rem;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;">
          <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 50%,rgba(0,0,0,0.3));"></div>
          <button style="width:5rem;height:5rem;border-radius:50%;background:rgba(255,255,255,0.9);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:1;box-shadow:0 4px 20px rgba(0,0,0,0.2);">
            <svg viewBox="0 0 24 24" fill="#1e293b" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <span style="position:absolute;bottom:1rem;left:1.5rem;color:white;font-size:0.875rem;z-index:1;">02:15</span>
        </div>
      </div>
    </section>
  `,
};

export const Split: Story = {
  render: () => html`
    <section style="padding:4rem 2rem;font-family:system-ui,sans-serif;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;max-width:64rem;margin:0 auto;align-items:center;">
        <div style="position:relative;aspect-ratio:16/9;background:#0f172a;border-radius:1rem;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <button style="width:4rem;height:4rem;border-radius:50%;background:rgba(255,255,255,0.9);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" fill="#1e293b" width="24" height="24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div>
          <span style="font-size:0.875rem;font-weight:600;text-transform:uppercase;color:#3b82f6;display:block;margin-bottom:0.75rem;">Product Tour</span>
          <h2 style="font-size:2rem;font-weight:700;margin:0 0 1rem;">Built for Speed</h2>
          <p style="color:#64748b;line-height:1.7;margin:0 0 1.5rem;">Watch our 2-minute walkthrough to see how Acme Corp helps teams ship faster with automated workflows and real-time collaboration.</p>
          <a href="#" style="display:inline-flex;align-items:center;gap:0.5rem;padding:0.75rem 1.5rem;background:#3b82f6;color:white;border-radius:0.5rem;text-decoration:none;font-weight:600;">Watch Now</a>
        </div>
      </div>
    </section>
  `,
};
