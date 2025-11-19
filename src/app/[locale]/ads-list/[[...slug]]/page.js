import SearchFilter from "@/components/adslist/SearchFilter";
import AdsListDisplay from "@/components/adslist/ListSection";
import MainLayout from "@/components/layouts/MainLayout";
import style from "../adsList.module.css"


export default async function AdsListPage({ params, searchParams }) {

  return (
    <MainLayout>
      <div className={`${style.filter_parent} section bg-white pt-0 minH`}>
        <SearchFilter />
      <AdsListDisplay />
      </div>
    </MainLayout>
  );
}
