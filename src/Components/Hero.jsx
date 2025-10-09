import { assets } from '../assets/constants';
import hero_img from '../assets/images/hero_img.png';
import { top_creators } from '../assets/constants';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CreatorContext } from '../context/CreatorContext';

const Hero = () => {
  const navigate = useNavigate();
  const { setSelectedNFT } = useContext(CreatorContext);
  const getNftByTitle = (title) =>
    top_creators.find((n) => (n.title || n.name) === title);
  return (
    <section className="max-container">
      <div className="w-full flex flex-col md:flex-row gap-8">
        <div className=" flex-1 flex flex-col gap-5">
          <h1
            className="text-3xl  md:text-[38px] lg:text-[48px]
            xl:text-[68px] font-worksans
            font-bold leading-tight"
          >
            Discover digital art & Collect NFTs
          </h1>
          <p className="text-base sm:text-xl font-monospace leading-normal">
            NFT marketplace UI created with Anima for Figma. Collect, buy and
            sell art from more than 20k NFT artists.
          </p>
          <div className="hidden sm:flex">
            <button
              className="nav-button scale-animation bg-cta w-full sm:w-52  px-6 py-3 mt-3    "
              onClick={() => {
                navigate('/sign-up');
                scrollTo(0, 0);
              }}
            >
              <img src={assets.rocket} alt="" width={20} height={20} />
              <p>Get Started</p>
            </button>
          </div>
          <div className="w-full hidden sm:flex items-center gap-8 mt-3">
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold font-monospace">240k+</p>
              <p className="text-sm sm:text-xl font-normal font-worksans">
                Total Sale
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold font-monospace">100k+</p>
              <p className="text-sm sm:text-xl   ">Auctions</p>
            </div>
            <div className="flex flex-col gap-2 ">
              <p className="text-2xl font-bold font-monospace ">180k+</p>
              <p className="text-sm sm:text-xl  font-normal font-worksans ">
                Artists
              </p>
            </div>
          </div>
        </div>

        <NavLink to="/nft-page">
          <div
            onClick={() => {
              const nft = getNftByTitle('Space Tales');
              if (nft) setSelectedNFT(nft);
              scrollTo(0, 0);
            }}
            className="flex-1 "
          >
            <div className="max-w-md mx-auto scale-animation">
              <img src={hero_img} alt="Hero" className="w-full rounded-t-xl" />
              <div className="bg-secondary p-5 rounded-b-xl">
                <h2 className="text-2xl font-semibold mb-3">Space Tales</h2>
                <div className="flex items-center gap-3">
                  <img
                    src={top_creators[19].avatar}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="text-lg font-semibold">
                      {top_creators[19].name}
                    </p>
                    <p className="text-base text-gray-400">
                      Total Sales:{' '}
                      <span className="text-white font-semibold font-monospace">
                        {top_creators[19].volume}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </NavLink>

        <div className="block sm:hidden">
          <button
            className="nav-button scale-animation bg-cta w-full sm:w-52  px-6 py-3 mt-3    "
            onClick={() => {
              navigate('/sign-up');
              scrollTo(0, 0);
            }}
          >
            <img src={assets.rocket} alt="" width={20} height={20} />
            <p>Get Started</p>
          </button>
        </div>

        <div className="w-full flex sm:hidden items-center justify-between gap-8 mt-3 max-w-md mx-auto">
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold font-monospace">240k+</p>
            <p className="text-sm font-worksans">Total Sale</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold font-monospace">100k+</p>
            <p className="text-sm   ">Auctions</p>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="text-2xl font-bold font-monospace ">180k+</p>
            <p className="text-sm font-worksans ">Artists</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
