import Banner from "./Banner";
import PopularCategories from "./PopularCategory";
import PopularSection from "./PopularSection";
import HowItWorks from "./HowItWorks";
import DownloadSection from "./DownloadSection";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import style from "./home.module.css"

export default async function HomeComponent({ data: categories, categories: populerCategories, cookieStore, states, t }) {

  const popularCategories = populerCategories?.popular_caretory_ads || populerCategories || [];
  return (
    <>
      <Header cookieStore={cookieStore} categoryList={categories} />
       <Banner categoryList={categories} t={t} style={style} /> 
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
