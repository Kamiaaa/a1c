import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/db';
import { getStaff } from '@/lib/session';
import { fail, isObjectId, readJson, serverError } from '@/lib/api';
import { parseOffer, toOfferDTO } from '@/lib/offers';
import { Offer } from '@/models/Offer';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  try {
    if (!(await getStaff(['admin']))) return fail('Unauthorized', 403);
    const { id } = await params;
    if (!isObjectId(id)) return fail('Offer not found', 404);

    const parsed = parseOffer(await readJson(req));
    if ('error' in parsed) return fail(parsed.error!);

    await connectDB();
    const offer = await Offer.findByIdAndUpdate(id, parsed.data, { returnDocument: 'after', runValidators: true });
    if (!offer) return fail('Offer not found', 404);

    revalidatePath('/offers');
    return NextResponse.json({ data: toOfferDTO(offer) });
  } catch (e) {
    return serverError(e);
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  try {
    if (!(await getStaff(['admin']))) return fail('Unauthorized', 403);
    const { id } = await params;
    if (!isObjectId(id)) return fail('Offer not found', 404);

    await connectDB();
    if (!(await Offer.findByIdAndDelete(id))) return fail('Offer not found', 404);

    revalidatePath('/offers');
    return NextResponse.json({ message: 'Offer deleted' });
  } catch (e) {
    return serverError(e);
  }
}
