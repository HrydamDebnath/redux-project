import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)

  const dispatch = useDispatch()

  const clearAll = () => {
    dispatch(clearCollection())
  }

  return (
    <div className="min-h-[calc(100vh-80px)] px-8 md:px-12 py-8">

      {collection.length > 0 ? (
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">

          <div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-500 via-white to-blue-500 bg-clip-text text-transparent">
              Your Collection
            </h2>

            <p className="text-gray-400 mt-2">
              {collection.length} item{collection.length > 1 ? "s" : ""} saved
            </p>
          </div>

          <button
            onClick={clearAll}
            className="cursor-pointer px-8 py-3 rounded-xl font-semibold
            bg-gradient-to-r from-red-600 to-red-500
            hover:from-red-500 hover:to-red-400
            shadow-lg shadow-red-600/30
            transition-all duration-300
            hover:scale-105 active:scale-95"
          >
            Clear Collection
          </button>

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24">

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl px-12 py-16">

            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
              Collection is Empty
            </h2>

            <p className="text-gray-400 text-center mt-4 text-lg">
              Start adding your favorite items to build your collection.
            </p>

          </div>

        </div>
      )}

      <div className="flex justify-center md:justify-start flex-wrap gap-8">
        {collection.map((item, idx) => (
          <div
            key={idx}
            className="transition-all duration-300 hover:-translate-y-2"
          >
            <CollectionCard item={item} />
          </div>
        ))}
      </div>

    </div>
  )
}

export default CollectionPage