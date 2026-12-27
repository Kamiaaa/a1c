import { getOffersPage } from "@/lib/offers";
import OffersSection from "../components/offers/OffersSection";

// Re-generate at most once a minute; saving in the dashboard also refreshes it immediately.
export const revalidate = 60;

export default async function Page() {
    const { content, offers } = await getOffersPage();

    return (
        <div>
            <OffersSection content={content} offers={offers} />
        </div>
    )
}
