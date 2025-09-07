import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../utils/cartSlice';
import { CDN_URL } from '../utils/constants';

const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const getQuantity = (itemId) => {
    return cartItems.filter((i) => i.card.info.id === itemId).length;
  };

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  const handleRemoveItem = (item) => {
    dispatch(removeItem(item));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const quantity = getQuantity(item.card.info.id);
        return (
          <div
            key={item.card.info.id}
            className="relative flex p-4 bg-white border rounded shadow-md"
          >
            <div className="flex-1 pr-4">
              <h2 className="font-semibold text-lg">{item.card.info.name}</h2>
              <p className="text-gray-700">
                ₹
                {item.card.info.price
                  ? item.card.info.price / 100
                  : item.card.info.defaultPrice / 100}
              </p>
              <p className="text-sm text-gray-500">{item.card.info.description}</p>
            </div>
            <div className="w-32 flex-shrink-0">
              <img
                src={CDN_URL + item.card.info.imageId}
                alt={item.card.info.name}
                className="w-32 h-32 object-cover rounded-md"
              />
            </div>

            <div className="absolute bottom-2 right-4 flex items-center gap-2 border rounded-lg overflow-hidden select-none">
              <button
                className="bg-red-500 text-white px-3 py-1 hover:bg-red-600 active:scale-90 transition-all"
                onClick={() => handleRemoveItem(item)}
                disabled={quantity === 0}
              >
                -
              </button>
              <span className="px-4 py-1 bg-gray-100 text-gray-800">
                {quantity > 0 ? quantity : 'Add'}
              </span>
              <button
                className="bg-green-500 text-white px-3 py-1 hover:bg-green-600 active:scale-90 transition-all"
                onClick={() => handleAddItem(item)}
              >
                +
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
