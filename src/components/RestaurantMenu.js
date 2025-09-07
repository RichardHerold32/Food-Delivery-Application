import React, { useState } from 'react';
import { useParams } from 'react-router';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import ShimmerMenu from './ShimmerMenu';
import RestaurantCategory from './RestaurantCategory';
import { CDN_URL } from '../utils/constants';
import { FiClock } from 'react-icons/fi';
import { AiOutlineStar } from 'react-icons/ai';

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  const [expandedIndex, setExpandedIndex] = useState(null); // Accordion

  if (!resInfo) return <ShimmerMenu />;

  const {
    name,
    cuisines,
    costForTwoMessage,
    cloudinaryImageId,
    avgRatingString,
    sla,
  } = resInfo?.cards[2]?.card?.card?.info;

  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    )|| [];

  return (
    <div className="menu px-4 py-6">
      {/* Header */}
      <header className="menu-header flex flex-col md:flex-row mb-6 gap-4">
        <div className="menu-header-left flex-shrink-0">
          <img
            src={cloudinaryImageId ? CDN_URL + cloudinaryImageId : 'https://via.placeholder.com/250x150'}
            alt={name || 'Restaurant'}
            className="w-[250px] h-[150px] object-cover rounded-lg"
          />
        </div>

        <div className="menu-header-right flex-1 flex flex-col justify-between">
          <div className="top mb-2">
            <h1 className="text-2xl font-bold">{name}</h1>
            <h3 className="text-gray-600">{cuisines.join(', ')}</h3>
          </div>
          <div className="bottom flex flex-wrap gap-4 items-center">
            <h4 className="avg-rating flex items-center gap-1">
              <AiOutlineStar className="text-yellow-500" />
              <span>{avgRatingString}</span>
            </h4>
            <h4 className="time flex items-center gap-1">
              <FiClock className="text-gray-600" />
              <span>{sla?.deliveryTime} mins</span>
            </h4>
            <h3 className="costForTwo">{costForTwoMessage}</h3>
          </div>
        </div>
      </header>

      {/* Menu Categories */}
      <div className="menu-main max-h-[600px] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2">Menu</h2>
        {categories.map((category, index) => (
          <RestaurantCategory
            key={index}
            data={category.card.card}
            showItems={expandedIndex === index}
            setShowIndex={() =>
              setExpandedIndex(expandedIndex === index ? null : index)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
