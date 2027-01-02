import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('JGI Oxford Royal design tokens & brand assets', () => {
  it('defines all required JGI Oxford Royal CSS variables in globals.css', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    expect(css).toContain('#00325B'); // Institutional blue
    expect(css).toContain('--jain-midnight: var(--jain-navy)');
    expect(css).toContain('--jain-secondary: var(--jain-navy)');
    expect(css).toContain('#2448C7'); // Royal Cobalt
    expect(css).toContain('#F7C347'); // Golden Yellow
    expect(css).toContain('#90B4E8'); // Powder Blue
    expect(css).toContain('#F8F7F3'); // Warm White
    expect(css).toContain('#141926'); // Ink Black
    expect(css).toContain('--jain-bone');
    expect(css).toContain('--jain-navy');
    expect(css).toContain('--jain-blue');
    expect(css).toContain('--jain-blue-bright');
    expect(css).toContain('--jain-ice');
    expect(css).toContain('--jain-cta');
    expect(css).toContain('--color-jain-navy: var(--jain-navy)');
    expect(css).toContain('--font-tabular');
    expect(css).toContain('Barlow Condensed');
    expect(css).toContain('Manrope Variable');
  });

  it('includes official Hubballi logo and favicon in public/images/brand', () => {
    expect(fs.existsSync(path.join(process.cwd(), 'public/images/brand/Jain-college-logo.png'))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), 'public/images/brand/favicon.png'))).toBe(true);
  });

  it('includes all 12 institutional & press PDFs in public/documents', () => {
    const docsDir = path.join(process.cwd(), 'public/documents');
    const pdfs = fs.readdirSync(docsDir).filter((file) => file.endsWith('.pdf'));
    expect(pdfs.length).toBe(12);
    expect(pdfs).toContain('3550-Jain-college-hubli-brochure-2023-V1.pdf');
    expect(pdfs).toContain('article-in-sk-np.pdf');
  });

  it('includes curated BBA gallery albums in public/images/gallery and public/images/client/albums', () => {
    const galleryDir = path.join(process.cwd(), 'public/images/gallery');
    const albums = fs.readdirSync(galleryDir).filter((entry) =>
      fs.statSync(path.join(galleryDir, entry)).isDirectory(),
    );
    expect(albums.length).toBe(8);

    const clientAlbumsDir = path.join(process.cwd(), 'public/images/client/albums');
    const clientAlbums = fs.readdirSync(clientAlbumsDir).filter((entry) =>
      fs.statSync(path.join(clientAlbumsDir, entry)).isDirectory(),
    );
    expect(clientAlbums.length).toBe(12);
  });
});
