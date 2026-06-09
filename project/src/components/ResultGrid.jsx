import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos, fetchGIF } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {

    const dispatch = useDispatch()
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

    useEffect(function () {
        if (!query) return

        const getData = async () => {
            try {
                dispatch(setLoading())

                let data = []

                if (activeTab === 'photos') {
                    let response = await fetchPhotos(query)

                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html
                    }))
                }

                if (activeTab === 'videos') {
                    let response = await fetchVideos(query)

                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'video',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url
                    }))
                }

                if (activeTab === 'gif') {
                    let response = await fetchGIF(query)

                    data = response.data.results.map((item) => ({
                        id: item.id,
                        title: item.title || 'GIF',
                        type: 'gif',
                        thumbnail: item.media_formats.tinygif.url,
                        src: item.media_formats.gif.url,
                        url: item.url
                    }))
                }

                dispatch(setResults(data))

            } catch (err) {
                dispatch(setError(err.message))
            }
        }

        getData()
    }, [query, activeTab, dispatch])

    if (error) {
        return (
            <div className="flex justify-center items-center py-20">
                <h1 className="text-2xl font-semibold text-red-400">
                    ⚠️ {error}
                </h1>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="h-14 w-14 rounded-full border-4 border-red-500 border-t-blue-500 animate-spin"></div>
                <h2 className="text-xl text-gray-300">
                    Searching amazing content...
                </h2>
            </div>
        )
    }

    return (
        <div className="px-10 py-6">

            {results.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 via-white to-blue-500 bg-clip-text text-transparent">
                        Search Results
                    </h2>

                    <p className="text-gray-400 mt-2">
                        Found {results.length} result{results.length > 1 ? 's' : ''}
                    </p>
                </div>
            )}

            <div className="flex justify-center md:justify-start flex-wrap gap-8">
                {results.map((item, idx) => (
                    <div
                        key={idx}
                        className="transition-all duration-300"
                    >
                        <ResultCard item={item} />
                    </div>
                ))}
            </div>

            {!loading && results.length === 0 && query && (
                <div className="flex justify-center items-center py-24">
                    <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl px-12 py-10">
                        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
                            No Results Found
                        </h2>

                        <p className="text-gray-400 mt-3 text-center">
                            Try a different search term.
                        </p>
                    </div>
                </div>
            )}

        </div>
    )
}

export default ResultGrid