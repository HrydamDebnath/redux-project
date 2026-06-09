/* eslint-disable react/prop-types */

import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const addToCollection = (item) => {
        dispatch(addCollection(item))
        dispatch(addedToast())
    }

    return (
        <div className='group w-[18vw] min-w-[280px] h-80 relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/20'>

            <a
                target='_blank'
                rel='noopener noreferrer'
                className='h-full block'
                href={item.url}
            >

                {item.type === 'photo' && (
                    <img
                        className='h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110'
                        src={item.src}
                        alt=""
                    />
                )}

                {item.type === 'video' && (
                    <video
                        className='h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110'
                        autoPlay
                        loop
                        muted
                        src={item.src}
                    />
                )}

                {item.type === 'gif' && (
                    <img
                        className='h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110'
                        src={item.src}
                        alt=""
                    />
                )}

            </a>

            {/* Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent' />

            {/* Bottom Content */}
            <div
                id='bottom'
                className='absolute bottom-0 left-0 w-full px-4 py-5 flex justify-between items-center gap-3 z-10'
            >

                <h2 className='text-lg font-semibold capitalize text-white line-clamp-2'>
                    {item.title}
                </h2>

                <button
                    onClick={() => {
                        addToCollection(item)
                    }}
                    className='cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold
                    bg-gradient-to-r from-blue-600 to-red-600
                    hover:from-blue-500 hover:to-red-500
                    transition-all duration-300
                    active:scale-95
                    shadow-lg'
                >
                    Save
                </button>

            </div>

        </div>
    )
}

export default ResultCard