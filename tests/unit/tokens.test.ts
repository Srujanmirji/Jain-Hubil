import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('JAIN Blue design tokens & brand assets', () => {
  it('defines all required JAIN Blue CSS variables in globals.css', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    expect(css).toContain('#001C54');
    expect(css).toContain('#094183');
    expect(css).toContain('#00559A');
    expect(css).toContain('#0558A5');
    expect(css).toContain('#EEF4FB');
    expect(css).toContain('#F59E0B');
    expect(css).toContain('--jain-navy');
    expect(css).toContain('--jain-blue');
    expect(css).toContain('--jain-blue-bright');
    expect(css).toContain('--jain-ice');
    expect(css).toContain('--jain-cta');
    expect(css).toContain('--color-jain-navy: var(--jain-navy)');
    expect(css).toContain('--font-tabular');
  });

  it('includes official Hubli logo and favicon in public/images/brand', () => {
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
