import Link from "next/link";
import { Journey } from "./_components/journey";
import OpenToWork from "./_components/open-to-work";
import { Projects } from "./_components/projects";
import { skillsCategories } from "@/app/components/static-content";

export default function Home() {
  return (
    <main className="box-border  text-base" role="main">
      <div className="lg:mt-8 mt-4 text-base">
        <h2 className="font-semibold text-lg">about me.</h2>
        <p className="mt-4 lowercase">
          i&apos;m a passionate full-stack developer who learns and transforms
          complex problems into simple, beautiful, and intuitive solutions
          through development and design.
        </p>
      </div>

      {/* <OpenToWork /> */}
      <Journey />
      <Projects show={1} />
      {/* Animated Skills Section */}
      <div className="mt-8">
        <h2 className="font-semibold text-lg">skills.</h2>

        <div className="space-y-4 pt-4">
          {skillsCategories.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-sm font-medium text-yellow-600 dark:text-yellow-400 mb-2 lowercase">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-x-2 gap-y-2">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white dark:hover:bg-zinc-800 dark:bg-zinc-700 rounded-md px-2 py-1 text-sm transition-colors duration-500 ease-in-out lowercase"
                  >
                    {skill.toLowerCase()}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold text-lg">contact.</h2>
        <p className="mt-2 dark:text-zinc-200 text-zinc-800 text-base">
          interested in a conversation? drop dm&apos;s over{" "}
          <Link
            href="/linkedin"
            className="hover:text-yellow-500 underline transition-colors duration-300 ease-in-out"
            target="_blank"
          >
            linkedin
          </Link>{" "}
          or{" "}
          <Link
            href="mailto:engrahmedsoft@gmail.com"
            className="hover:text-yellow-500 underline transition-colors duration-300 ease-in-out"
            target="_blank"
          >
            email
          </Link>
          . ask me anything about my work, projects, or anything else.
        </p>
      </div>
    </main>
  );
}
