import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')
    }

    return (
        <div className="px-10 py-10">

            <div className="mb-8 text-center">

                <h1 className="
                    text-5xl md:text-6xl
                    font-extrabold
                    bg-gradient-to-r
                    from-red-500
                    via-white
                    to-blue-500
                    bg-clip-text
                    text-transparent
                ">
                    Discover Amazing Media
                </h1>

                <p className="text-gray-400 mt-4 text-lg">
                    Search photos, videos, and GIFs instantly.
                </p>

            </div>

            <form
                onSubmit={submitHandler}
                className="
                    max-w-5xl mx-auto
                    flex flex-col md:flex-row
                    gap-4
                "
            >

                <input
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value)
                    }}
                    required
                    type="text"
                    placeholder="Search anything..."
                    className="
                        flex-1
                        px-6 py-4
                        text-lg
                        rounded-2xl
                        bg-white/5
                        backdrop-blur-xl
                        border border-white/10
                        outline-none
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/30
                        transition-all
                    "
                />

                <button
                    className="
                        cursor-pointer
                        px-8 py-4
                        rounded-2xl
                        font-semibold
                        bg-gradient-to-r
                        from-red-600
                        to-blue-600
                        hover:from-red-500
                        hover:to-blue-500
                        transition-all duration-300
                        hover:scale-105
                        active:scale-95
                        shadow-lg
                    "
                >
                    Search
                </button>

            </form>

        </div>
    )
}

export default SearchBar