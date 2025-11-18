import Banner from "./Banner";
import PopularCategories from "./PopularCategory";
import PopularSection from "./PopularSection";
import HowItWorks from "./HowItWorks";
import DownloadSection from "./DownloadSection";
import CategoryList from "@/app/[locale]/layouts/header/CategoryList";
import { getData } from "@/libs/getData";
import Header from "../header/Header";
import Footer from "../footer/Footer";
export default async function HomeComponent({ data: categories, categories: populerCategories, cookieStore, t }) {
  const { data: categories_ads, error } = await getData({
    url: "/get_popular_caretory_ads",
  });
  const { data: states } = await getData({ url: "/get_all_location" });
  const popularCategories = categories_ads?.popular_caretory_ads || categories_ads || [];
  return (
    <>
      <Header cookieStore={cookieStore} />
      <CategoryList categoryList={categories} />
      <Banner categoryList={categories} t={t} />
      <PopularCategories categoryList={populerCategories} />
      {popularCategories.map((category) => (
        <PopularSection
          key={category.category_id}
          categoryKey={category.category_key}
          title={category.category_name}
          ads={category.ads}
        />
      ))}

      <HowItWorks />
      <DownloadSection />
      <Footer states={states} categoryList={categories} />
    </>
  );
}
