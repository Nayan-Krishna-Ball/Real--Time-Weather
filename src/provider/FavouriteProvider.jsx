//

import { FavouriteContext } from "../context";
import { useLocalStorage } from "../hooks";

const FavouriteProvider = ({ children }) => {
  const [favourite, setFavourite] = useLocalStorage("favourite", []);

  const addToFavourite = (latitude, longitude, location) => {
    setFavourite([
      ...favourite,
      {
        latitude: latitude,
        longitude: longitude,
        location: location,
      },
    ]);
  };

  const removeFromFavourite = (location) => {
    const restFavourite = favourite.filter((fav) => {
      fav.location !== location;
    });
    setFavourite(restFavourite);
  };

  return (
    <FavouriteContext.Provider
      value={{ addToFavourite, removeFromFavourite, favourite }}
    >
      {children}
    </FavouriteContext.Provider>
  );
};

export default FavouriteProvider;
