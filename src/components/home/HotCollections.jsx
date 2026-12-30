import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 4,
      spacing: 16,
    },
    breakpoints: {
      "(max-width: 991px)": {
        slides: {
          perView: 3,
          spacing: 16,
        },
      },
      "(max-width: 767px)": {
        slides: {
          perView: 2,
          spacing: 12,
        },
      },
      "(max-width: 479px)": {
        slides: {
          perView: 1,
          spacing: 12,
        },
      },
    },
  });

  async function fetchHotCollections() {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
      );

      setCollections(response.data);
    } catch (error) {
      console.error("Error fetching hot collections:", error);
    }
  }

  useEffect(() => {
    fetchHotCollections();
  }, []);

  useEffect(() => {
    instanceRef.current?.update();
  }, [collections, instanceRef]);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          <div ref={sliderRef} className="keen-slider">
            {collections.map((collection) => (
              <div className="keen-slider__slide" key={collection.id}>
                <div className="nft_coll">
                  <div className="nft_wrap">
                    <Link to="/item-details">
                      <img
                        src={collection.nftImage}
                        className="lazy img-fluid"
                        alt={collection.title}
                      />
                    </Link>
                  </div>
                  <div className="nft_coll_pp">
                    <Link
                      to="/author"
                      aria-label={`View author of ${collection.title}`}
                    >
                      <img
                        className="lazy pp-coll"
                        src={collection.authorImage}
                        alt=""
                      />
                    </Link>
                    <i className="fa fa-check"></i>
                  </div>
                  <div className="nft_coll_info">
                    <Link to="/explore">
                      <h4>{collection.title}</h4>
                    </Link>
                    <span>ERC-{collection.code}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hot-collections__navigation">
            <button
              type="button"
              aria-label="Previous collection"
              onClick={() => instanceRef.current?.prev()}
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              aria-label="Next collection"
              onClick={() => instanceRef.current?.next()}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
