import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SpriteEditorPage from '@/app/(editor)/sprite_editor/page';
import MusicEditorPage from '@/app/(editor)/music_editor/page';

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('udgEditor_hideInstructions', 'true');
  localStorage.setItem('musicEditor_hideInstructions', 'true');
  (global.URL.createObjectURL as jest.Mock).mockClear();
});

// Loads a sprite `width` characters wide and one high, with ink in every character.
function loadSprite(container: HTMLElement, width: number) {
  const project = {
    version: 2, type: 'sprite', charsWidth: width, charsHeight: 1,
    pixels: Array.from({ length: 8 }, () => Array(width * 8).fill(true)),
    attributes: [Array.from({ length: width }, () => ({ ink: 7, paper: 0, bright: true }))],
  };
  const input = container.querySelector('input[type="file"][accept=".json"]')!;
  fireEvent.change(input, { target: { files: [new File([JSON.stringify(project)], 'a_sprite.json')] } });
}

function exportSprite() {
  fireEvent.click(screen.getByRole('button', { name: 'Export ASM' }));
  const buttons = screen.getAllByRole('button', { name: /^export/i });
  fireEvent.click(buttons[buttons.length - 1]);
}

describe('UDG sprite editor', () => {
  it('warns above 19 characters on a 128K, and asks before exporting', async () => {
    const confirm = jest.spyOn(window, 'confirm').mockReturnValue(false);
    const { container } = render(<SpriteEditorPage />);
    loadSprite(container, 20);
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('20 characters'));
    exportSprite();
    expect(confirm).toHaveBeenCalled();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    exportSprite();
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    confirm.mockRestore();
  });

  it('does not warn about 20 characters on a 48K', async () => {
    const { container } = render(<SpriteEditorPage />);
    loadSprite(container, 20);
    await screen.findByRole('alert');
    fireEvent.click(screen.getByRole('button', { name: '48K' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('does not warn about 19 characters on a 128K', async () => {
    const confirm = jest.spyOn(window, 'confirm');
    const { container } = render(<SpriteEditorPage />);
    loadSprite(container, 19);
    await new Promise((resolve) => setTimeout(resolve, 50));
    exportSprite();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(confirm).not.toHaveBeenCalled();
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    confirm.mockRestore();
  });
});

describe('music editor', () => {
  it.each(['Export ASM', 'Export Library'])('%s is refused on a 48K, which has no sound chip', (button) => {
    render(<MusicEditorPage />);
    fireEvent.click(screen.getByRole('button', { name: '48K' }));
    expect(screen.getByRole('alert')).toHaveTextContent('no AY sound chip');
    (global.alert as jest.Mock).mockClear();
    fireEvent.click(screen.getByRole('button', { name: button }));
    expect(global.alert).toHaveBeenCalledWith(expect.stringContaining('no AY sound chip'));
    expect(screen.queryByPlaceholderText(/name/i)).not.toBeInTheDocument();
  });
});
