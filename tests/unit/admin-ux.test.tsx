import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { BbaContentEditor } from '@/components/admin/SettingsEditors';
import { useRecordDeletion } from '@/components/admin/useRecordDeletion';
import { SEED_DATA } from '@/data/seed';
import { validateProgrammes } from '@/data/value-enhancement';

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
});
