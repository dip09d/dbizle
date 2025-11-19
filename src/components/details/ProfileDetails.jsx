import React from 'react'
import Link from "next/link";
import Image from "next/image";
import AddressDetails from './AddressDetails';

const ProfileDetails = ({ data, style }) => {
    return (
        <aside className="col-xxl-3 col-lg-4 col-12">
            <AddressDetails data={data} style={style} />

            {/* Safety Tips Card */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-header">
                    <h4 className="card-title">Safety tips</h4>
                </div>
                <div className="card-body">
                    <ul className="list list-2">
                        <li>Do not pay in advance even for the delivery</li>
                        <li>Try to meet at a safe, public location</li>
                        <li>Check the item before you buy it</li>
                        <li>Pay only after collecting the item</li>
                    </ul>
                </div>
            </div>

            {/* Hidden Share Card */}
            <div className="card mb-4" hidden>
                <div className="card-header">
                    <h4 className="card-title">Share with friends</h4>
                </div>
                <div className="card-body">
                    {/* Bookmark Button */}
                    <button
                        className="bookmark-button margin-bottom-25 mark_fav"
                        data-project-id="21251"
                        data-action="add"
                    >
                        <span className="bookmark-icon"></span>
                        <span className="bookmark-text">Bookmark</span>
                        <span className="bookmarked-text">Bookmarked</span>
                    </button>

                    {/* Copy URL */}
                    <div className="copy-url">
                        <input
                            type="text"
                            className="form-control"
                            id="copy-url"
                            value="https://beta.dbizle.com/item/2024-gmc-sierra-1500-denali-crew-cab-4wd"
                            readOnly
                        />
                        <button
                            className="copy-url-button btn btn-primary"
                        >
                            <i className="icon-material-outline-file-copy"></i>
                        </button>
                    </div>

                    {/* Share Buttons */}
                    <div className="share-buttons margin-top-25">
                        <div className="share-buttons-trigger">
                            <i className="icon-feather-share-2"></i>
                        </div>
                        <div className="share-buttons-content">
                            <span>Social Share</span>
                            <ul className="share-buttons-icons">
                                <li>
                                    <Link
                                        href="https://www.facebook.com/sharer/sharer.php?u=https://beta.dbizle.com/item/2024-gmc-sierra-1500-denali-crew-cab-4wd"
                                        target="_blank"
                                        style={{ backgroundColor: "#3b5998" }}
                                    >
                                        <i className="icon-brand-facebook-f"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="https://twitter.com/home?status=https://beta.dbizle.com/item/2024-gmc-sierra-1500-denali-crew-cab-4wd"
                                        target="_blank"
                                        style={{ backgroundColor: "#1da1f2" }}
                                    >
                                        <i className="icon-brand-twitter"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="https://www.linkedin.com/shareArticle?mini=true&url=https://beta.dbizle.com/item/2024-gmc-sierra-1500-denali-crew-cab-4wd"
                                        target="_blank"
                                        style={{ backgroundColor: "#0077b5" }}
                                    >
                                        <i className="icon-brand-linkedin-in"></i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Advertisement */}
            <div className="ad-banner">
                <div className="advdata">
                    <Link
                        href="https://www.bestfreelancerscript.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {/* <Image
                            src="https://beta.dbizle.com/userupload/advertisement/"
                            alt="Advertisement"
                            width={728}
                            height={90}
                            className="img-fluid"
                        /> */}
                    </Link>
                </div>
            </div>
        </aside>
    )
}

export default ProfileDetails;