import { useEffect, useRef, useState } from 'react'
import {
    SiJavascript, SiPhp, SiHtml5, SiCss, SiLaravel, SiTailwindcss, SiDaisyui,
    SiThreedotjs, SiQt, SiNotion, SiFigma, SiGit, SiGithub, SiMysql, SiPostman,
} from 'react-icons/si'
import { TbSql, TbApi, TbBrandAdobePhotoshop, TbBrandVisualStudio } from 'react-icons/tb'
import { LuPenTool } from 'react-icons/lu'

const techs = [
    // Languages
    { title: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { title: 'PHP', icon: SiPhp, color: '#777BB4' },
    { title: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { title: 'CSS', icon: SiCss, color: '#663399' },
    { title: 'SQL', icon: TbSql, color: '#4479A1' },
    // Frameworks & Libraries
    { title: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
    { title: 'Blade', icon: SiLaravel, color: '#FF2D20' },
    { title: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { title: 'daisyUI', icon: SiDaisyui, color: '#1AD1A5' },
    { title: 'Three.js', icon: SiThreedotjs, color: '#000000' },
    { title: 'PyQt5', icon: SiQt, color: '#41CD52' },
    // Project Management
    { title: 'Notion', icon: SiNotion, color: '#000000' },
    // Design & Prototyping
    { title: 'UI/UX Design', icon: LuPenTool, color: '#2a3439' },
    { title: 'Figma', icon: SiFigma, color: '#F24E1E' },
    { title: 'Adobe Photoshop', icon: TbBrandAdobePhotoshop, color: '#31A8FF' },
    // Tools & Databases
    { title: 'Git', icon: SiGit, color: '#F05032' },
    { title: 'GitHub', icon: SiGithub, color: '#181717' },
    { title: 'Visual Studio', icon: TbBrandVisualStudio, color: '#5C2D91' },
    { title: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { title: 'Postman', icon: SiPostman, color: '#FF6C37' },
    { title: 'RESTful APIs', icon: TbApi, color: '#2a3439' },
]

export default function TechStack() {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        // One-time fade-in animation
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2 },
        )

        observer.observe(ref.current)

        return () => observer.disconnect()
    }, [])

    return (
        <section ref={ref} id="tech" className="bg-base-content text-base-100">
            <div
                className={`grid gap-px border-y border-base-100 bg-base-100 transition-opacity duration-1000 motion-reduce:opacity-100 motion-reduce:transition-none md:grid-cols-[1.2fr_3fr] ${visible ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <div className="flex items-center bg-base-content px-8 py-16 md:px-16">
                    <h2 className="text-5xl leading-tight uppercase">
                        <span className="block font-extrabold">Tech</span>
                        <em className="block font-normal">Stack</em>
                    </h2>
                </div>

                <ul className="grid grid-cols-3 gap-px lg:grid-cols-7">
                    {techs.map(({ title, icon: Icon, color }) => (
                        <li key={title} className="group min-h-36 bg-base-content p-4">
                            <Icon
                                aria-hidden="true"
                                style={{ '--logo': color }}
                                className="size-10 text-base-100 transition-colors duration-300 group-hover:text-(--logo)"
                            />
                            <p className="mt-4 text-sm">{title}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}