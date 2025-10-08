import { assets } from '../assets/constants';
import avatar from '../assets/images/Avatar-3.png';
import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { CreatorContext } from '../context/CreatorContext';

const CollectionItem = () => {
  const { top_creators, setSelectedNFT } = useContext(CreatorContext);
  const getNftByTitle = (title) =>
    top_creators.find((n) => (n.title || n.name) === title);
  return (
    <div className=" w-full rounded-xl  ">
      <div className=" flex flex-col gap-4">
        <NavLink to="/nft-page">
          <img
            onClick={() => {
              const nft = getNftByTitle('Psycho Dog');
              if (nft) setSelectedNFT(nft);
              scrollTo(0, 0);
            }}
            src={assets.pri_placeholder}
            alt=""
            className="scale-animation"
          />
        </NavLink>
        <div className="flex-1 flex justify-center items-center gap-4  ">
          <NavLink to="/nft-page">
            <div
              onClick={() => {
                const nft = getNftByTitle('Cat from future');
                if (nft) setSelectedNFT(nft);
                scrollTo(0, 0);
              }}
            >
              <img
                src={assets.sec_placeholder_1}
                alt=""
                className="w-24 h-24 scale-animation"
              />
            </div>
          </NavLink>
          <NavLink to="/nft-page">
            <div
              onClick={() => {
                const nft = getNftByTitle('Designer Bear');
                if (nft) setSelectedNFT(nft);
                scrollTo(0, 0);
              }}
            >
              <img
                src={assets.sec_placeholder_2}
                alt=""
                className="w-24 h-24 scale-animation"
              />
            </div>
          </NavLink>

          <NavLink to="/marketplace" onClick={() => scrollTo(0, 0)}>
            <div className="bg-cta w-24 h-24 rounded-xl flex items-center justify-center scale-animation">
              <p className="text-xl  font-monospace ">1025+</p>
            </div>
          </NavLink>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-3">Space Walking</h2>
          <div className="flex items-center gap-3">
            <img src={avatar} alt="Avatar" className="w-6 h-6 rounded-full" />

            <p className="text-base font-semibold">Anime Kid</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionItem;
