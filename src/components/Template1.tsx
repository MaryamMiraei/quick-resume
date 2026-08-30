import { useData } from "./DataProfile";
import avatar from "../assets/img_avatar.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationCrosshairs,
  faMobileAlt,
} from "@fortawesome/free-solid-svg-icons";

const Template1 = () => {
  const { data, sections } = useData();

  return (
    <section className=" border border-black h-fit shadow-2xl p-5 print:shadow-none print:border-0   print:m-0 print:p-0">
      <header className="flex justify-between border-b-4 p-15 ">
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold "> {data.name || "Your Name"}</h1>
          <h2 className="font-bold">{data.workProfile || "Work profile"}</h2>
          <p>
            {data.summary ||
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus porro"}
          </p>
        </div>
        <div>
          <img
            src={data.image || avatar}
            alt=""
            className="size-40 rounded-full shadow-2xl"
          />
        </div>
      </header>

      <section className="flex">
        <section className="m-5  border-r-4 w-1/3">
          <div>
            <h2 className="text-lg font-bold">Contact</h2>
            <div className="flex gap-2 p-2">
              <FontAwesomeIcon icon={faMobileAlt} />
              <h4>{data.phone || "Phone Number"}</h4>
            </div>
            <div className="flex gap-2 p-2">
              <FontAwesomeIcon icon={faEnvelope} />
              <h4>{data.email || "Email id"}</h4>
            </div>
            <div className="flex gap-2 p-2">
              <FontAwesomeIcon icon={faLocationCrosshairs} />
              <h4>{data.address || "Address"}</h4>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold">Skills</h2>
            <ul className="list-none">
              {data.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter((skill) => skill !== "")
                .map((skill, index) => (
                  <li
                    key={index}
                    className="rounded-lg p-2 m-2 bg-gray-200 w-fit"
                  >
                    {skill}
                  </li>
                ))}
            </ul>
          </div>
        </section>
        <section className="m-5 w-2/3 flex flex-col gap-5">
          <div>
            <h2 className="text-lg font-bold">Education</h2>
            {data.education.length > 0 &&
              data.education.map((education, index) => (
                <div key={index} className="m-2">
                  <h3 className="font-bold text-sm">{education.title}</h3>
                  {education.description.trim() !== "" && (
                    <li>{education.description}</li>
                  )}
                </div>
              ))}
          </div>

          {sections.projects && (
            <div>
              <h2 className="text-lg font-bold">Projects</h2>
              {data.projects.length > 0 &&
                data.projects.map((project, index) => (
                  <div key={index} className="m-2">
                    <h3 className="font-bold text-sm">{project.title}</h3>
                    {project.description.trim() !== "" && (
                      <li>{project.description}</li>
                    )}
                  </div>
                ))}
            </div>
          )}

          {sections.experience && (
            <div>
              <h2 className="text-lg font-bold">Work Experience</h2>
              {data.experience.length > 0 &&
                data.experience.map((experience, index) => (
                  <div key={index} className="m-2">
                    <h3 className="font-bold text-sm">{experience.title}</h3>
                    {experience.description.trim() !== "" && (
                      <li>{experience.description}</li>
                    )}
                  </div>
                ))}
            </div>
          )}

          {sections.achievement && (
            <div>
              <h2 className="text-lg font-bold">Achievement</h2>
              <ul>
                {data.achievement
                  .split(",")
                  .map((achievement) => achievement.trim())
                  .filter((achievement) => achievement !== "")
                  .map((achievement, index) => (
                    <li key={index} className="p-2">
                      {achievement}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </section>
      </section>
    </section>
  );
};

export default Template1;
