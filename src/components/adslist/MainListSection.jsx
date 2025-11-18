import React from 'react'
import ListCard from './ListCard'
import Paginate from './Paginate';

const MainListSection = ({ loading, adsList, paginationData }) => {

  return (
    <div className='row'>
      <aside className='col-xl-9 col-12'>
        <div className='tasks-list-container margin-top-35 ng-star-inserted'>
          {adsList?.length > 0 && adsList?.map((ad, i) => {
            return <ListCard key={i} ad={ad} />
          })}
          {adsList?.length > 0 && (
            <Paginate loading={loading} paginationData={paginationData} />
          )}
        </div>
      </aside>
      <aside className='col-xl-3 col-12'>
      </aside>
    </div>
  )
}

export default MainListSection
