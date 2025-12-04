//
import { useContext, useEffect, useState } from "react";
import RedHeartImgage from "../../assets/heart-red.svg";
import HeartImgage from "../../assets/heart.svg";
import { FavouriteContext, WeatherContext } from "../../context";

export default function AddToFavourite() {
  const { addToFavourite, removeFromFavourite, favourite } =
    useContext(FavouriteContext);

  const [isFavourite, toggleFavourite] = useState(false);

  const { weatherData } = useContext(WeatherContext);

  const { latitude, longitude, location } = weatherData;

  useEffect(() => {
    const found = favourite.find((fav) => fav.location === location);
    toggleFavourite(found);
  }, []);

  function handleAddFavourite() {
    console.log("clicked");

    const found = favourite.find((fav) => fav.location === location);
    if (!found) {
      addToFavourite(latitude, longitude, location);
    } else {
      removeFromFavourite(location);
    }
    toggleFavourite(!isFavourite);
  }

  return (
    <div className="md:col-span-2">
      <div className="flex items-center justify-end space-x-6">
        <button
          onClick={handleAddFavourite}
          className="text-sm md:text-base inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#C5C5C54D]"
        >
          <span>Add to Favourite</span>
          <img
            src={isFavourite ? RedHeartImgage : HeartImgage}
            alt=" Heart Image"
          />
        </button>
      </div>
    </div>
  );
}
