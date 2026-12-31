import React from "react"

const SkeletonTopSeller = () => {
    return (
        <>
        <div className="author_list_pp">
            <div className="skeleton-author__authorImg"></div>
            <i className="fa fa-check"></i>
        </div>

        <div className="author_list_info">
            <div className="skeleton-author__name"></div>
            <div className="skeleton-author__price"></div>
        </div>
        </>
    )
}

export default SkeletonTopSeller

