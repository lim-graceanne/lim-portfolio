import loadingIcon from '../assets/loading-icon.png'

export default function LoadingScreen({ fading }) {
    return (
        <div
            role="status"
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-base-100 transition-opacity duration-500 motion-reduce:transition-none ${fading ? 'opacity-0' : 'opacity-100'
                }`}
        >
            <img
                src={loadingIcon}
                alt=""
                className="w-32 animate-pulse object-contain motion-reduce:animate-none"
            />

            <span className="sr-only">Loading portfolio...</span>
        </div>
    )
}