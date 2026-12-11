import { useEffect, useState } from 'react'
import { LuMail } from 'react-icons/lu'
import { FaLinkedin, FaGithub } from 'react-icons/fa6'

import profile from '../assets/LIM_Grace_Profile.png'
import border from '../assets/border.png'

const greeting = 'Hi! I’m'
const name = 'Grace Anne Lim.'
const total = greeting.length + name.length

// Shows the typed part, a cursor, and keeps the rest invisible so nothing jumps
function Typed({ text, count, cursor }) {
    return (
        <>
            {text.slice(0, count)}
            {cursor && (
                <span className="relative">
                    <span className="absolute left-0 animate-pulse">|</span>
                </span>
            )}
            <span className="invisible">{text.slice(count)}</span>
        </>
    )
}

const socialLinks = [
    {
        label: 'Email',
        href: 'mailto:limgraceannef@gmail.com',
        icon: LuMail,
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/lim-graceanne-f48626337',
        icon: FaLinkedin,
    },
    {
        label: 'GitHub',
        href: 'https://github.com/lim-graceanne',
        icon: FaGithub,
    },
]

export default function Hero() {
    const [count, setCount] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 0,
    )

    useEffect(() => {
        const timer = setInterval(() => {
            setCount((c) => Math.min(c + 1, total))
        }, 100) // typing speed in milliseconds
        return () => clearInterval(timer)
    }, [])

    const typingName = count > greeting.length

    return (
        <section id="home" className="flex min-h-svh flex-col items-center gap-8 bg-base-100 pt-24">
            <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 md:grid-cols-2">
                <div>
                    <h1
                        aria-label={`${greeting} ${name}`}
                        className="text-5xl leading-tight font-extrabold text-base-content lg:text-6xl"
                    >
                        <span aria-hidden="true" className="block">
                            <Typed text={greeting} count={count} cursor={!typingName} />
                        </span>
                        <em aria-hidden="true" className="block text-primary">
                            <Typed text={name} count={Math.max(count - greeting.length, 0)} cursor={typingName} />
                        </em>
                    </h1>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-base-content">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>

                <div className="flex justify-center md:justify-end">
                    <div className="relative w-full max-w-sm">
                        <img
                            src={profile}
                            alt="Grace Anne Lim"
                            className="block w-full object-contain"
                        />

                        <img
                            src={border}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-auto w-[115%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain animate-border-fade motion-reduce:animate-none"
                        />
                    </div>
                </div>
            </div>

            <ul className="grid w-full grid-cols-3 divide-x divide-base-content/20 border border-base-content/20">                {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label} className="flex justify-center">
                    <a
                        href={href}
                        target={label === 'Email' ? undefined : '_blank'}
                        rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                        className="flex w-full items-center justify-center gap-2 py-4 text-sm text-base-content/70 transition-colors duration-300 hover:bg-base-content/5 hover:text-primary"
                    >
                        <Icon aria-hidden="true" className="size-5" />
                        <span>{label}</span>
                    </a>
                </li>
            ))}
            </ul>

        </section>
    )
}