import { open, readdir } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const AUDIO_EXTENSIONS = new Set(['.mp3', '.m4a', '.aac', '.ogg', '.opus', '.wav', '.flac', '.webm']);

function getSynchsafeSize(buffer: Buffer, offset: number): number {
  return ((buffer[offset] & 0x7f) << 21)
    | ((buffer[offset + 1] & 0x7f) << 14)
    | ((buffer[offset + 2] & 0x7f) << 7)
    | (buffer[offset + 3] & 0x7f);
}

function getPictureFromFrame(frame: Buffer): { mime: string; data: Buffer } | undefined {
  if (frame.length < 5) return undefined;

  const encoding = frame[0];
  const mimeEnd = frame.indexOf(0, 1);
  if (mimeEnd < 0 || mimeEnd + 2 >= frame.length) return undefined;

  const mime = frame.toString('ascii', 1, mimeEnd).toLowerCase();
  let imageOffset = mimeEnd + 2; // Skip the picture type byte.
  if (encoding === 1 || encoding === 2) {
    while (imageOffset + 1 < frame.length && (frame[imageOffset] !== 0 || frame[imageOffset + 1] !== 0)) imageOffset += 2;
    imageOffset += 2;
  } else {
    const descriptionEnd = frame.indexOf(0, imageOffset);
    if (descriptionEnd < 0) return undefined;
    imageOffset = descriptionEnd + 1;
  }

  const data = frame.subarray(imageOffset);
  if (!data.length) return undefined;

  const detectedMime = data[0] === 0xff && data[1] === 0xd8
    ? 'image/jpeg'
    : data.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
      ? 'image/png'
      : data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP'
        ? 'image/webp'
        : mime.startsWith('image/') ? mime : undefined;

  return detectedMime ? { mime: detectedMime, data } : undefined;
}

async function readMp3Artwork(filePath: string): Promise<string | undefined> {
  const file = await open(filePath, 'r');
  try {
    const header = Buffer.alloc(10);
    const { bytesRead } = await file.read(header, 0, header.length, 0);
    if (bytesRead < 10 || header.toString('ascii', 0, 3) !== 'ID3') return undefined;

    const version = header[3];
    if (version < 3 || version > 4) return undefined;
    const tagSize = getSynchsafeSize(header, 6);
    if (!tagSize || tagSize > 32 * 1024 * 1024) return undefined;

    const tag = Buffer.alloc(tagSize);
    const result = await file.read(tag, 0, tagSize, 10);
    let offset = 0;
    if (header[5] & 0x40) {
      const extendedSize = version === 4 ? getSynchsafeSize(tag, 0) : tag.readUInt32BE(0) + 4;
      if (extendedSize > tag.length) return undefined;
      offset = extendedSize;
    }

    while (offset + 10 <= result.bytesRead) {
      const frameId = tag.toString('ascii', offset, offset + 4);
      if (!/^[A-Z0-9]{4}$/.test(frameId)) break;
      const frameSize = version === 4
        ? getSynchsafeSize(tag, offset + 4)
        : tag.readUInt32BE(offset + 4);
      const frameStart = offset + 10;
      const frameEnd = frameStart + frameSize;
      if (frameSize <= 0 || frameEnd > result.bytesRead) break;

      if (frameId === 'APIC') {
        const picture = getPictureFromFrame(tag.subarray(frameStart, frameEnd));
        if (picture) return `data:${picture.mime};base64,${picture.data.toString('base64')}`;
      }
      offset = frameEnd;
    }
  } finally {
    await file.close();
  }
  return undefined;
}

async function findAudioFiles(directory: string, publicDirectory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findAudioFiles(fullPath, publicDirectory);
    if (entry.isFile() && AUDIO_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      return [path.relative(publicDirectory, fullPath).split(path.sep).join('/')];
    }
    return [];
  }));

  return nested.flat();
}

export async function GET() {
  const publicDirectory = path.join(process.cwd(), 'public');

  try {
    const files = await findAudioFiles(publicDirectory, publicDirectory);
    const tracks = await Promise.all(files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(async (file) => {
      const filename = path.basename(file, path.extname(file));
      const artwork = path.extname(file).toLowerCase() === '.mp3'
        ? await readMp3Artwork(path.join(publicDirectory, file))
        : undefined;
      return {
        title: filename.replace(/[-_]+/g, ' ').trim(),
        src: `/${file.split('/').map(encodeURIComponent).join('/')}`,
        ...(artwork ? { artwork } : {}),
      };
    }));

    return NextResponse.json(tracks, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch {
    return NextResponse.json({ error: 'Unable to scan public audio files.' }, { status: 500 });
  }
}
