import HomeComponent from "@/components/home/Home";
import { getData } from "@/libs/getData";
import { getTranslation } from "@/utils/getTranslation";
import { cookies } from "next/headers";


export default async function HomePage({ params }) {
  const cookieStore = await cookies();
  const { locale } = await params;
  const translations = await getTranslation(locale);
  const { data, error } = await getData({ url: `/get_all_category?show_popular=1`, cookieStore: cookieStore });


  const { data: categories } = await getData({
    url: "/get_popular_caretory_ads",
    cookieStore: cookieStore
  });

  return (

     <HomeComponent data={data} categories={categories} cookieStore={cookieStore} t={translations} />
   
  );
}


