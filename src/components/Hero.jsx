import profile from '../assets/LIM_Grace_Profile.png'

export default function Hero() {
    return (
        <section id="home" className="flex min-h-svh items-center bg-base-100 px-6 pt-24 pb-12">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
                <div>
                    <h1 className="text-5xl leading-tight font-extrabold text-base-content lg:text-6xl">
                        Hi! I’m <em className="block text-primary">Grace Anne Lim.</em>
                    </h1>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-base-content/75">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>

                <div className="flex justify-center md:justify-end">
                    <img
                        src={profile}
                        alt="Grace Anne Lim"
                        className="w-full max-w-sm object-contain"
                    />
                </div>
            </div>
        </section>
    )
}