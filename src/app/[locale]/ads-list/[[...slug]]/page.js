import SearchFilter from "@/components/adslist/SearchFilter";
import AdsListDisplay from "@/components/adslist/ListSection";
import MainLayout from "@/components/layouts/MainLayout";


export default async function AdsListPage({ params, searchParams }) {

  return (
    <MainLayout>
      <div className="section bg-white pt-0 minH">
        <SearchFilter />
      <AdsListDisplay />
      </div>
    </MainLayout>
  );
}
