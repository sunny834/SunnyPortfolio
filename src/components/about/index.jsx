import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const experience = [
  { company: "Source Prime Technologies", role: "Full Stack Developer", dates: "May 2026 – Present" },
  { company: "Arya XR", role: "Lead XR Engineer & Solutions Architect", dates: "Dec 2025 – Apr 2026" },
  { company: "InfiVR", role: "XR Software Developer", dates: "May 2025 – Nov 2025" },
  { company: "Freelance", role: "Unity Developer", dates: "Nov 2024 – Apr 2025" },
  { company: "Skillveri Training Solutions", role: "Unity Developer, VR and MR", dates: "Dec 2023 – Oct 2024" },
];

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h2 className="  text-xl md:text-2xl text-left w-full capitalize">
            Architect of Enchantment
          </h2>
          <p className="text-accent text-left w-full text-sm md:text-base">
            Full Stack Developer · AI Voice Agents · Unity XR
          </p>
          <p className="font-light  text-xs sm:text-sm md:text-base   ">
            I build products end to end, from the first customer conversation to the support after
            launch. I started in Unity, making VR training simulations for industrial clients, and
            moved into web and AI products. At Source Prime Technologies I manage four products and
            a team of 5 developers, including a multilingual AI calling bot that speaks six Indian
            languages and an HR and payroll platform used by client companies. I still love games
            and XR, and you&apos;ll find my Unity projects here too.
          </p>
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            20+ <sub className="font-semibold text-base">Projects</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            3+{" "}
            <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout>

        <ItemLayout className={"col-span-full flex-col items-start"}>
          <h2 className="text-xl md:text-2xl text-left w-full">Experience</h2>
          <ul className="w-full space-y-3 text-xs sm:text-sm md:text-base font-light">
            {experience.map((job) => (
              <li
                key={job.company}
                className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-dashed border-muted pb-3 last:border-0 last:pb-0"
              >
                <span>
                  <span className="text-accent font-medium">{job.company}</span>
                  {" · "}
                  {job.role}
                </span>
                <span className="text-muted whitespace-nowrap">{job.dates}</span>
              </li>
            ))}
          </ul>
        </ItemLayout>

        {/* <ItemLayout
          className={"col-span-full sm:col-span-6 md:col-span-4 !p-0"}
        >
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/top-langs?username=codebucks27&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="CodeBucks"
            loading="lazy"
          />
        </ItemLayout> */}

        {/* <ItemLayout className={"col-span-full md:col-span-8 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api?username=codebucks27&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="CodeBucks"
            loading="lazy"
          />
        </ItemLayout> */}

        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=ts,js,py,react,nextjs,nodejs,postgres,prisma,supabase,docker,tailwind,vercel,unity,cs,cpp,unreal,blender,threejs,git,github,linux,figma,firebase,mysql`}
            alt="Skills: TypeScript, JavaScript, Python, React, Next.js, Node.js, PostgreSQL, Prisma, Supabase, Docker, Tailwind, Vercel, Unity, C#, C++, Unreal, Blender, Three.js, Git, GitHub, Linux, Figma, Firebase, MySQL"
            loading="lazy"
          />
        </ItemLayout>

        {/* <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STREAK_STATS_URL}?user=codebucks27&theme=dark&hide_border=true&type=svg&background=EB545400&ring=FEFE5B&currStreakLabel=FEFE5B`}
            alt="CodeBucks"
            loading="lazy"
          />
        </ItemLayout> */}

        {/* <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <Link
            href="https://github.com/codebucks27/Nextjs-contentlayer-blog"
            target="_blank"
            className="w-full"
          >
            <img
              className="w-full h-auto"
              src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/pin/?username=codebucks27&repo=Nextjs-contentlayer-blog&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false&description_lines_count=2`}
              alt="CodeBucks"
              loading="lazy"
            />
          </Link>
        </ItemLayout> */}
      </div>
    </section>
  );
};

export default AboutDetails;
