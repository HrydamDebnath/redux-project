import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="
      sticky top-0 z-50
      flex justify-between items-center
      px-10 py-5
      backdrop-blur-xl
      bg-black/40
      border-b border-white/10
    ">

      <Link
        to="/"
        className="
          text-3xl font-bold
          bg-gradient-to-r
          from-red-500
          via-white
          to-blue-500
          bg-clip-text
          text-transparent
          tracking-wide
        "
      >
        MediaSearch
      </Link>

      <div className="flex gap-4 items-center">

        <Link
          to="/"
          className="
            px-5 py-2.5
            rounded-xl
            font-medium
            border border-white/10
            bg-white/5
            backdrop-blur-lg
            hover:bg-red-500/20
            hover:border-red-500/40
            transition-all duration-300
            hover:-translate-y-0.5
            active:scale-95
          "
        >
          Search
        </Link>

        <Link
          to="/collection"
          className="
            px-5 py-2.5
            rounded-xl
            font-medium
            border border-white/10
            bg-white/5
            backdrop-blur-lg
            hover:bg-blue-500/20
            hover:border-blue-500/40
            transition-all duration-300
            hover:-translate-y-0.5
            active:scale-95
          "
        >
          Collection
        </Link>

      </div>

    </div>
  )
}

export default Navbar