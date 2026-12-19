import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import AdminSettingsPage from '@/app/admin/settings/page';
import { BbaContentEditor } from '@/components/admin/SettingsEditors';
import { useRecordDeletion } from '@/components/admin/useRecordDeletion';
import { SEED_DATA } from '@/data/seed';
import { validateProgrammes } from '@/data/value-enhancement';

const services = vi.hoisted(() => ({ select: vi.fn(), upsert: vi.fn(), refresh: vi.fn() }));
vi.mock('@/lib/supabase/client', () => ({
  isSupabaseConfigured: () => true,
  createBrowserSupabaseClient: () => ({ from: () => ({ select: services.select, upsert: services.upsert }) }),
}));
vi.mock('@/components/admin/admin-utils', async (importOriginal) => ({
  ...await importOriginal<typeof import('@/components/admin/admin-utils')>(),
  triggerRevalidate: services.refresh,
}));

describe('Staff publishing and record controls', () => {
  it('reorders programmes in the preview and validates duplicate and blank titles', () => {
    function Editor() {
      const [value, setValue] = useState(SEED_DATA.siteSettings.bba_content);
      return <BbaContentEditor value={value} onChange={setValue} />;
    }

    const programmes = SEED_DATA.siteSettings.bba_content.valueEnhancementPrograms;
    expect(validateProgrammes(programmes)).toBeNull();
    expect(validateProgrammes([{ ...programmes[0], title: ' ' }])).toMatch(/enter a name/i);
    expect(validateProgrammes([programmes[0], { ...programmes[1], title: ' business analytics ' }])).toMatch(/different name/i);

    render(<Editor />);
    fireEvent.click(screen.getByRole('button', { name: 'Move programme 3 up' }));
    const preview = screen.getByRole('heading', { name: 'Public preview' }).parentElement!;
    expect(within(preview).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Business Analytics', 'Advanced Excel', 'AI',
    ]);
  });

  it('keeps deletion behind confirmation and returns focus on cancellation', async () => {
    const remove = vi.fn().mockResolvedValue(undefined);

    function Record() {
      const { confirmation, requestDeletion } = useRecordDeletion();
      return <>
        <button type="button" onClick={(event) => requestDeletion(event, {
          label: 'the archived brochure', consequence: 'The document will leave the register.', remove,
        })}>Remove brochure</button>
        {confirmation}
      </>;
    }

    render(<Record />);
    const trigger = screen.getByRole('button', { name: 'Remove brochure' });
    fireEvent.click(trigger);
    expect(remove).not.toHaveBeenCalled();
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    expect(cancel).toHaveFocus();
    fireEvent.click(cancel);
    expect(trigger).toHaveFocus();

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('button', { name: 'Delete', exact: true }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(remove).toHaveBeenCalledOnce();
  });

  it('saves a programme draft once and retries a failed public refresh independently', async () => {
    services.select.mockResolvedValue({
      data: [{ key: 'bba_content', value: SEED_DATA.siteSettings.bba_content }],
      error: null,
    });
    services.upsert.mockResolvedValue({ error: null });
    services.refresh.mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true });

    render(<AdminSettingsPage />);
    fireEvent.click(screen.getByRole('button', { name: 'BBA Program' }));
    fireEvent.change(await screen.findByLabelText('Programme 2 name'), { target: { value: 'Applied AI' } });
    expect(screen.getByText('Unpublished changes')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Publish changes' }));

    const retry = await screen.findByRole('button', { name: 'Retry website refresh' });
    expect(services.upsert.mock.calls[0][0].value.valueEnhancementPrograms[1].title).toBe('Applied AI');
    expect(screen.getByText('Saved, awaiting website refresh')).toBeInTheDocument();
    fireEvent.click(retry);
    await screen.findByText('BBA Program is published and the public pages have been refreshed.');
    expect(services.upsert).toHaveBeenCalledOnce();
  });
});
