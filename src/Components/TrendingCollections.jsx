import CollectionItem from './CollectionItem';
import { assets } from '../assets/constants';
import { useContext } from 'react';
import { CreatorContext } from '../context/CreatorContext';

const TrendingCollections = () => {
  const { top_creators } = useContext(CreatorContext);

  return (
    <div className="max-container">
      <div className="container mx-auto px-4">
        <div className="mb-10 md:mb-14">
          <h3 className="text-3xl md:text-[38px] font-bold">
            Trending Collections
          </h3>
          <p className="text-lg md:text-[22px] leading-loose">
            Checkout our weekly updated trending collection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 md:gap-8">
          <div className="block">
            <CollectionItem
              main={{
                image: assets.pri_placeholder,
                to: '/nft-page',
                selectTitle: 'Psycho Dog',
              }}
              thumbs={[
                {
                  image: assets.sec_placeholder_1,
                  to: '/nft-page',
                  selectTitle: 'Cat from future',
                },
                {
                  image: assets.sec_placeholder_2,
                  to: '/nft-page',
                  selectTitle: 'Designer Bear',
                },
              ]}
              moreTo="/marketplace"
              title="Design Animals"
              author={{
                avatar: top_creators[13].avatar,
                name: top_creators[13].name,
              }}
            />
          </div>

          <div className="hidden sm:block">
            <CollectionItem
              main={{
                image: assets.pri_placeholder_2,
                to: '/nft-page',
                selectTitle: 'Magic Mushroom 0325',
              }}
              thumbs={[
                {
                  image: assets.sec_placeholder_2_1,
                  to: '/nft-page',
                  selectTitle: 'Magic Mushroom 0325',
                },
                {
                  image: assets.sec_placeholder_2_2,
                  to: '/nft-page',
                  selectTitle: 'Magic Mushroom 0325',
                },
              ]}
              moreTo="/marketplace"
              title="Magic Mushrooms"
              author={{
                avatar: top_creators[0].avatar,
                name: top_creators[0].name,
              }}
            />
          </div>

          <div className="hidden lg:block">
            <CollectionItem
              main={{
                image: assets.pri_placeholder_3,
                to: '/nft-page',
                selectTitle: 'Dancing Robot 0312',
              }}
              thumbs={[
                {
                  image: assets.sec_placeholder_3_1,
                  to: '/nft-page',
                  selectTitle: 'Dancing Robot 0375',
                },
                {
                  image: assets.sec_placeholder_3_2,
                  to: '/nft-page',
                  selectTitle: 'Dancing Robot 0024',
                },
              ]}
              moreTo="/marketplace"
              title="Disco Machines"
              author={{
                avatar: top_creators[4].avatar,
                name: top_creators[4].name,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingCollections;
