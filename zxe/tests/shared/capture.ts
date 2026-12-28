// Catches what an export downloads: the editors build a Blob and click a link to it.
export interface Download {
  name: string;
  text: string;
  bytes: Uint8Array;
}

export async function capture(exporter: () => void): Promise<Download> {
  let blob: Blob | null = null;
  const link = { href: '', download: '', click: jest.fn() };
  const create = document.createElement.bind(document);
  (URL.createObjectURL as jest.Mock).mockImplementationOnce((b: Blob) => { blob = b; return 'blob:test'; });
  const spy = jest.spyOn(document, 'createElement').mockImplementation(
    (tag: string) => (tag === 'a' ? (link as unknown as HTMLElement) : create(tag))
  );
  try {
    exporter();
  } finally {
    spy.mockRestore();
  }
  if (!blob) throw new Error('nothing was downloaded');
  const buffer = await new Promise<ArrayBuffer>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.readAsArrayBuffer(blob as unknown as Blob);
  });
  const bytes = new Uint8Array(buffer);
  return { name: link.download, bytes, text: Buffer.from(bytes).toString('utf8') };
}
