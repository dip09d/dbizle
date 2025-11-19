import HomeComponent from "@/components/home/Home";
import { getData } from "@/libs/getData";
import { getTranslation } from "@/utils/getTranslation";
import { cookies } from "next/headers";

export default async function HomePage({ params }) {
  const cookieStore = await cookies();
  const { locale } = await params;

  const [translations, categoriesRes, popularAdsRes, statesRes] =
    await Promise.all([
      getTranslation(locale),
      getData({
        url: `/get_all_category?show_popular=1`,
        cookieStore: cookieStore,
      }),
      getData({
        url: "/get_popular_caretory_ads",
      }),
      getData({
        url: "/get_all_location",
      }),
    ]);

  return (
    <HomeComponent
      data={categoriesRes?.data}
      categories={popularAdsRes?.data}
      cookieStore={cookieStore}
      t={translations}
      states={statesRes?.data}
    />
  );
}
