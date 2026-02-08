import Link from "next/link";
import { USER } from "@/data/user.data";

export function Journey() {
  return (
    <div className="mt-8 ">
      <h2 className="font-semibold text-lg">journey.</h2>

      <div className="flex flex-col gap-4 w-full space-y-4 mt-4">
        {USER.experiences && USER.experiences.map((exp, idx) => (
          <div key={idx} className="group flex gap-4">
            <div className="min-h-full min-w-0.5 bg-neutral-200 group-hover:bg-yellow-500 transition-colors ease-in-out delay-0 duration-700 rounded-md" />

            <div className="w-full">
              <div className="flex justify-between min-w-full text-sm">
                <div className="text-sm">
                  <div className="text-lg font-medium">{exp.title},</div>
                  <div className="lowercase">
                    at,{" "}
                    {exp.website ? (
                      <Link
                        href={exp.website}
                        target="_blank"
                        className="underline hover:text-yellow-500 transition-colors duration-300 ease-in-out"
                      >
                        <span className="cursor-pointer font-bold">
                          {exp.company}
                        </span>
                      </Link>
                    ) : (
                      <span className="font-bold">{exp.company}</span>
                    )}
                  </div>
                </div>
                <div className="text-base font-medium">{exp.startDate} - {exp.endDate}</div>
              </div>

              <ul className="list-disc pl-5 mt-3 space-y-1">
                {exp.description.map((desc, descIdx) => (
                  <li key={descIdx} className="lowercase dark:text-zinc-200 text-zinc-800 text-sm">
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
