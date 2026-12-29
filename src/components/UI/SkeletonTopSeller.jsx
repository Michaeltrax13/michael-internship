import React from "react"

const SkeletonTopSeller = () => {
    return (
        <div className="skeleton-author__box">
            <div className="skeleton-author__box--details">
                <div className="skeleton-author__authorImg"></div>
                <div className="skeleton-author__details">
                    <div className="skeleton-author__name"></div>
                    <div className="skeleton-author__price"></div>
                </div>
            </div>
        </div>
    )
}

export default SkeletonTopSeller

