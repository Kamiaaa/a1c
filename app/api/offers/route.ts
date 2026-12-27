import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/db';
import { getStaff } from '@/lib/session';
import { fail, readJson, serverError } from '@/lib/api';
import { parseOffer, toOfferDTO } from '@/lib/offers';
import { Offer } from '@/models/Offer';

// GET /api/offers        -> public, active offers
// GET /api/offers?all=1  -> admin, every offer
export async function GET(req: Request) {
  try {
    const all = new URL(req.url).searchParams.get('all') === '1';
    if (all && !(await getStaff(['admin']))) return fail('Unauthorized', 403);

    await connectDB();
    const docs = await Offer.find(all ? {} : { isActive: true }).sort({ order: 1, createdAt: 1 });
    return NextResponse.json({ data: docs.map(toOfferDTO) });
  } catch (e) {
    return serverError(e);
  }
}

export async function POST(req: Request) {
  try {
    if (!(await getStaff(['admin']))) return fail('Unauthorized', 403);
    const parsed = parseOffer(await readJson(req));
    if ('error' in parsed) return fail(parsed.error!);

    await connectDB();
    const offer = await Offer.create(parsed.data);

    revalidatePath('/offers');
    return NextResponse.json({ data: toOfferDTO(offer) }, { status: 201 });
  } catch (e) {
    return serverError(e);
  }
}
