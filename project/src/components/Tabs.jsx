import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {

    const tabs = ['photos', 'videos', 'gif']

    const dispatch = useDispatch()

    const activeTab = useSelector((state) => state.search.activeTab)

    return (
        <div className="flex justify-center flex-wrap gap-4 px-10 py-8">

            {tabs.map((elem, idx) => {

                const isActive = activeTab === elem

                return (
                    <button
                        key={idx}
                        onClick={() => {
                            dispatch(setActiveTabs(elem))
                        }}
                        className={`
                            px-6 py-3
                            rounded-xl
                            uppercase
                            font-semibold
                            tracking-wide
                            cursor-pointer
                            active:scale-95
                            transition-all
                            duration-300
                            border

                            ${
                                isActive
                                    ? `
                                    bg-gradient-to-r
                                    from-red-600
                                    to-blue-600
                                    border-transparent
                                    shadow-lg
                                    shadow-blue-500/20
                                    scale-105
                                    `
                                    : `
                                    bg-white/5
                                    backdrop-blur-xl
                                    border-white/10
                                    hover:border-blue-500/40
                                    hover:bg-white/10
                                    `
                            }
                        `}
                    >
                        {elem}
                    </button>
                )
            })}

        </div>
    )
}

export default Tabs