import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/db';
import { getStaff } from '@/lib/session';
import { fail, serverError } from '@/lib/api';
import { uploadImage } from '@/lib/cloudinary';
import { checkImageFile, deleteImageByUrl } from '@/lib/imageUrl';
import { parsePageForm, toPageContent } from '@/lib/offers';
import { OfferPage } from '@/models/OfferPage';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ data: toPageContent(await OfferPage.findOne({ key: 'offers' })) });
  } catch (e) {
    return serverError(e);
  }
}

// PUT multipart/form-data: text fields, features (JSON), optional heroImage and image files
export async function PUT(req: Request) {
  try {
    if (!(await getStaff(['admin']))) return fail('Unauthorized', 403);

    const form = await req.formData().catch(() => null);
    if (!form) return fail('Invalid form data');
    const parsed = parsePageForm(form);
    if ('error' in parsed) return fail(parsed.error!);

    // validate both files before uploading either one
    const files: ['heroImage' | 'image', File][] = [];
    for (const key of ['heroImage', 'image'] as const) {
      const file = form.get(key);
      if (!(file instanceof File) || file.size === 0) continue;
      const bad = checkImageFile(file);
      if (bad) return fail(bad);
      files.push([key, file]);
    }

    await connectDB();
    const uploaded: Partial<Record<'heroImage' | 'image', string>> = {};
    for (const [key, file] of files) uploaded[key] = (await uploadImage(file, 'a1c/offers')).url;

    const before = await OfferPage.findOne({ key: 'offers' });
    const page = await OfferPage.findOneAndUpdate(
      { key: 'offers' },
      { $set: { ...parsed.data, ...uploaded } },
      { upsert: true, returnDocument: 'after' }
    );
    // remove replaced files only after the DB points at the new ones
    for (const [key] of files) await deleteImageByUrl(before?.[key]);

    revalidatePath('/offers');
    return NextResponse.json({ data: toPageContent(page) });
  } catch (e) {
    return serverError(e);
  }
}
