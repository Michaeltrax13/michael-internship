import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import SkeletonTopSeller from "../UI/SkeletonTopSeller";



const TopSellers = () => {
  const [sellerData, setSellerData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTopSellers () {
      try {
        setLoading(true)
        const { data } = await axios.get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers`)
        setSellerData(data)
      } catch(error) {
        console.error("Error fetching top sellers", error)
      } finally {
        setTimeout(() => {
          setLoading(false)
        }, 500000)
      }
    }
    fetchTopSellers()
  }, [])


  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            <ol className="author_list">
              {loading
                ? new Array(12)
                    .fill(0)
                    .map((_, index) => (
                    <li className="topseller__list" key={index}>
                      <SkeletonTopSeller key={index} />
                    </li>  
                    ))
                : sellerData.map((seller) => (
                    <li className="author__pp--info" key={seller.id || seller.authorId}>
                      <div className="author_list_pp">
                        <Link to={`/author/${seller.authorId}`}>
                          <img
                            className="lazy pp-author"
                            src={seller.authorImage}
                            alt={seller.authorName}
                          />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>
                      <div className="author_list_info">
                        <Link className="seller__authorId" to={`/author/${seller.authorId}`}>
                          {seller.authorName}
                        </Link>
                        <span className="seller__price">{seller.price} ETH</span>
                      </div>
                    </li>
                  ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
