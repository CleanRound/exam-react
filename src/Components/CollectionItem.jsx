import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { CreatorContext } from '../context/CreatorContext';

const CollectionItem = ({
  main = { image: '', to: '/nft-page', selectTitle: '' },
  thumbs = [
    { image: '', to: '/nft-page', selectTitle: '' },
    { image: '', to: '/nft-page', selectTitle: '' },
  ],
  moreTo = '/marketplace',
  title = 'Space Walking',
  author = { avatar: '', name: '' },
}) => {
  const { top_creators, setSelectedNFT } = useContext(CreatorContext);

  const getNftByTitle = (t) =>
    top_creators.find((n) => (n.title || n.name) === t);

  const handleOpen = (selectTitle) => {
    if (selectTitle) {
      const nft = getNftByTitle(selectTitle);
      if (nft) setSelectedNFT(nft);
    }
    scrollTo(0, 0);
  };

  return (
    <div className="w-full rounded-xl">
      <div className="flex flex-col gap-4">
        <NavLink to={main.to} onClick={() => handleOpen(main.selectTitle)}>
          <img src={main.image} alt="" className="scale-animation" />
        </NavLink>

        <div className="flex-1 flex justify-center items-center gap-4">
          <NavLink
            to={thumbs[0].to}
            onClick={() => handleOpen(thumbs[0].selectTitle)}
          >
            <img
              src={thumbs[0].image}
              alt=""
              className="w-24 h-24 scale-animation"
            />
          </NavLink>

          <NavLink
            to={thumbs[1].to}
            onClick={() => handleOpen(thumbs[1].selectTitle)}
          >
            <img
              src={thumbs[1].image}
              alt=""
              className="w-24 h-24 scale-animation"
            />
          </NavLink>

          <NavLink to={moreTo} onClick={() => scrollTo(0, 0)}>
            <div className="bg-cta w-24 h-24 rounded-xl flex items-center justify-center scale-animation">
              <p className="text-xl font-monospace">1025+</p>
            </div>
          </NavLink>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">{title}</h2>
          <div className="flex items-center gap-3">
            <img
              src={author.avatar}
              alt="Avatar"
              className="w-6 h-6 rounded-full"
            />
            <p className="text-base font-semibold">{author.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionItem;
