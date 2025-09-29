import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaFacebookF, FaInstagram, FaLongArrowAltLeft, FaLongArrowAltRight, FaYoutube } from 'react-icons/fa';

const sliderData = [
    {
        name: 'OMAR AL REFAI',
        image: '/team_members_1.jpg',
        facebook: 'https://www.facebook.com/share/1B9KWYojGH/',
        instagram: 'https://www.instagram.com/omar.alrefai00',
        youtube: 'https://www.youtube.com/@omar.refai',
    },
    {
        name: 'MOHAMMAD AL ABDULLAH',
        image: '/team_members_2.jpg',
        facebook: 'https://www.facebook.com/share/166BqMK3dC/',
        instagram: 'https://www.instagram.com/mohammad_al_abdullah_0?igsh=ZWdjZTZ6Z2p0MzFn',
        youtube: 'https://www.youtube.com/@mohammad.abdullah',
    },
    {
        name: 'OSAMA JABR',
        image: '/team_members_3.jpg',
        facebook: 'https://www.facebook.com/share/1F6ZMLD2pL/',
        instagram: 'https://www.instagram.com/osama.jabr.31?igsh=MTF2NTJiZDRuNjZxYg==',
        youtube: 'https://www.youtube.com/@osama.jabr',
    },
];

const OurTeamMember = () => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const breakpoints = {
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    };

    return (
        <div className='w-full min-h-[913px] h-full bg-[url("/bg.png")] bg-cover bg-no-repeat bg-center flex items-center justify-center'>
            <div className="lg:container mx-auto">
                {/* section header */}
                <div className="w-full flex flex-col items-center gap-4 mb-12">
                    <h3 className="text-5xl text-[#0f0200] font-berkshire-heading font-normal capitalize">
                        our <span className='text-[#f83d8e]'>team</span> members
                    </h3>
                    <p className="text-xl text-[#646464] font-archivo font-normal">
                        Get to know the friendly faces behind your favorite flavors.
                    </p>
                </div>

                <Swiper
                    className='w-full bg-none'
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={3}
                    onInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                        swiper.navigation.init();
                        swiper.navigation.update();
                    }}
                    breakpoints={breakpoints}
                >
                    {sliderData?.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className='w-full'>
                                <div className="flex flex-col items-center gap-3">
                                    <img
                                        className='max-w-[314px] w-full max-h-[314px] h-full rounded-full object-cover'
                                        src={item?.image}
                                        alt={item?.name}
                                    />
                                    <div className='flex flex-col items-center justify-center gap-2'>
                                        <h4 className='text-lg text-[#0f0200] font-archivo font-bold capitalize'>
                                            {item?.name}
                                        </h4>
                                    </div>

                                    {/* social media icons */}
                                    <div className='flex items-center gap-4'>
                                        {item.facebook && (
                                            <a
                                                href={item.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className='w-[46px] h-[46px] rounded-full bg-[#f83d8e] flex items-center justify-center'
                                            >
                                                <FaFacebookF size={'1.5rem'} color='white' />
                                            </a>
                                        )}
                                        {item.instagram && (
                                            <a
                                                href={item.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className='w-[46px] h-[46px] rounded-full bg-[#f83d8e] flex items-center justify-center'
                                            >
                                                <FaInstagram size={'1.5rem'} color='white' />
                                            </a>
                                        )}
                                        {item.youtube && (
                                            <a
                                                href={item.youtube}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className='w-[46px] h-[46px] rounded-full bg-[#f83d8e] flex items-center justify-center'
                                            >
                                                <FaYoutube size={'1.5rem'} color='white' />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}

                    {/* custom arrows */}
                    <button
                        ref={prevRef}
                        className='absolute top-1/2 z-10 transform translate-y-1/2 text-3xl text-white font-archivo font-semibold left-3 p-4 rounded-full bg-[#f83d8e] cursor-pointer'
                    >
                        <FaLongArrowAltLeft />
                    </button>
                    <button
                        ref={nextRef}
                        className='absolute top-1/2 z-10 transform translate-y-1/2 text-3xl text-white font-archivo font-semibold right-3 p-4 rounded-full bg-[#f83d8e] cursor-pointer'
                    >
                        <FaLongArrowAltRight />
                    </button>
                </Swiper>
            </div>
        </div>
    );
};

export default OurTeamMember;
