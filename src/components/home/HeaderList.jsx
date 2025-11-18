import Link from "next/link"

const HeaderList = () => {
  return (
    <div className="allCategory">
            <div className="headerCat">
                <div className="filter-header d-lg-none">
                    <h3>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 16 16"
                            width="1em"
                            height="1em"
                            fill="currentColor"
                            className="bi bi-x-lg text-dark"
                        >
                            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                        </svg>
                        Select a Category
                    </h3>
                </div>

                <div className="container-fluid">
                    <ul style={{ cursor: "pointer" }}>
                        <li>
                            <Link href="/home" id="seeAllCat">
                                <b>
                                    All Categories <i className="icon-feather-chevron-down" />
                                </b>
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/Emplois-c-5" title="Employees">
                                Employees
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/community-c-9" title="Community">
                                Community
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/Services-c-16" title="Services">
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/vehicles-c-1" title="Vehicles">
                                Vehicles
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/mobiles-and-tablets-c-2" title="Mobiles & Tablets">
                                Mobiles & Tablets
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/computer-and-networking-c-3" title="Computer & Networking">
                                Computer & Networking
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/sale-c-22" title="For Sale">
                                For Sale
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/classifieds-c-8" title="Classifieds">
                                Classifieds
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/property-for-sale-c-6" title="Property for Sale">
                                Property for Sale
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/Cars-c-17" title="Car Rental">
                                Car Rental
                            </Link>
                        </li>
                        <li>
                            <Link href="/ads-list/property-for-rent-c-7" title="Property for Rent">
                                Property for Rent
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
  )
}

export default HeaderList
