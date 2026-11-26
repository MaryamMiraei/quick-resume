import { useData } from "./DataProfile";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import ToggleBtn from "./ToggleBtn";

const FillProfile = () => {
  const { data, setData , sections, setSections} = useData();

  const addItem = (field: "education" | "projects" | "experience") => {
    setData((prev) => ({
      ...prev,
      [field]: [
        ...prev[field],
        {
          title: "",
          description: "",
        },
      ],
    }));
  };
  const deleteItem = (
    field: "education" | "projects" | "experience",
    index: number,
  ) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };
  return (
    <div className="w-full p-3">
      <h2 className="text-lg font-bold border-b pb-2">Personal Details</h2>

      <section>
        <div className="flex items-center gap-2 mt-2">
          <label className="border rounded-md h-14 flex-1 flex items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-100">
            ☁ Select a file
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                  const imageUrl = URL.createObjectURL(file);

                  setData({
                    ...data,
                    image: imageUrl,
                  });
                }
              }}
            />
          </label>
          <div className="w-20 h-20  flex items-center justify-center">
            <img
              src={"/img_avatar.png"}
              alt="avatar"
              className="rounded-2xl"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2 mt-2">
          <input
            placeholder="Your Name"
            value={data.name}
            onChange={(e) =>
              setData({
                ...data,
                name: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />

          <input
            placeholder="Your Summary"
            value={data.summary}
            onChange={(e) =>
              setData({
                ...data,
                summary: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />

          <input
            placeholder="Work Profile"
            value={data.workProfile}
            onChange={(e) =>
              setData({
                ...data,
                workProfile: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />

          <input
            placeholder="Address"
            value={data.address}
            onChange={(e) =>
              setData({
                ...data,
                address: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />

          <input
            placeholder="Phone number"
            type="phone"
            value={data.phone}
            onChange={(e) =>
              setData({
                ...data,
                phone: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />

          <input
            type="email"
            required
            placeholder="Email id"
            value={data.email}
            onChange={(e) =>
              setData({
                ...data,
                email: e.target.value,
              })
            }
            className="border rounded-md p-2 text-sm"
          />
        </div>
      </section>

      <section className="mt-8">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-bold">Technical Skills</h2>
        </div>
        <input
          placeholder="Separate skills by comma"
          value={data.skills}
          onChange={(e) =>
            setData({
              ...data,
              skills: e.target.value,
            })
          }
          className="border rounded-md p-3 w-full mt-2 text-sm"
        />
      </section>

      <section className="mt-8">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-bold">Education</h2>
        </div>

        <button
          onClick={() => addItem("education")}
          className="bg-teal-600 text-white p-2 rounded-md w-full mt-3"
        >
          Add Education
        </button>

        {data.education.map((item, index) => (
          <div key={index} className="mt-3">
            <div className="flex items-center">
              <div className="grow">
                <input
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) => {
                    const updated = [...data.education];
                    updated[index].title = e.target.value;
                    setData({
                      ...data,
                      education: updated,
                    });
                  }}
                  className="border rounded-md p-3 w-full"
                />
              </div>
              <div className="px-3">
                <button
                  className="cursor-pointer hover:scale-110"
                  onClick={() => deleteItem("education", index)}
                >
                  <FontAwesomeIcon icon={faTrashAlt} />
                </button>
              </div>
            </div>

            <textarea
              placeholder="Description"
              value={item.description}
              onChange={(e) => {
                const updated = [...data.education];
                updated[index].description = e.target.value;

                setData({
                  ...data,
                  education: updated,
                });
              }}
              className="border rounded-md p-3 w-full mt-2"
            />
          </div>
        ))}
      </section>

      <section className="mt-8">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-bold">Projects</h2>
          <ToggleBtn
            enabled={sections.projects}
            onClick={() =>
              setSections((prev) => ({
                ...prev,
                projects: !prev.projects,
              }))
            }
          />
        </div>
        <fieldset
          disabled={!sections.projects}
          className={!sections.projects ? "opacity-50" : ""}
        >
          <div className="flex justify-between items-center">
            <button
              onClick={() => addItem("projects")}
              className="bg-teal-600 text-white p-2 rounded-md w-full mt-3"
            >
              Add Projects
            </button>
          </div>

          {data.projects.map((item, index) => (
            <div key={index} className="mt-3">
              <div className="flex items-center">
                <div className="grow">
                  <input
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[index].title = e.target.value;
                      setData({
                        ...data,
                        projects: updated,
                      });
                    }}
                    className="border rounded-md p-3 w-full"
                  />
                </div>
                <div className="px-3">
                  <button
                    className="cursor-pointer hover:scale-110"
                    onClick={() => deleteItem("projects", index)}
                  >
                    <FontAwesomeIcon icon={faTrashAlt} />
                  </button>
                </div>
              </div>

              <textarea
                placeholder="Description"
                value={item.description}
                onChange={(e) => {
                  const updated = [...data.projects];
                  updated[index].description = e.target.value;

                  setData({
                    ...data,
                    projects: updated,
                  });
                }}
                className="border rounded-md p-3 w-full mt-2"
              />
            </div>
          ))}
        </fieldset>
      </section>

      <section className="mt-8">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-bold">Work Experience</h2>

          <ToggleBtn
            enabled={sections.experience}
            onClick={() =>
              setSections((prev) => ({
                ...prev,
                experience: !prev.experience,
              }))
            }
          />
        </div>

        <fieldset
          disabled={!sections.experience}
          className={!sections.experience ? "opacity-50" : ""}
        >
          <div className="flex justify-between items-center">
            <button
              onClick={() => addItem("experience")}
              className="bg-teal-600 text-white p-2 rounded-md w-full mt-3"
            >
              Add Experience
            </button>
          </div>

          {data.experience.map((item, index) => (
            <div key={index} className="mt-3">
              <div className="flex items-center">
                <div className="grow">
                  <input
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) => {
                      const updated = [...data.experience];

                      updated[index].title = e.target.value;

                      setData({
                        ...data,
                        experience: updated,
                      });
                    }}
                    className="border rounded-md p-3 w-full"
                  />
                </div>

                <div className="px-3">
                  <button
                    type="button"
                    className="cursor-pointer hover:scale-110"
                    onClick={() => deleteItem("experience", index)}
                  >
                    <FontAwesomeIcon icon={faTrashAlt} />
                  </button>
                </div>
              </div>

              <textarea
                placeholder="Description"
                value={item.description}
                onChange={(e) => {
                  const updated = [...data.experience];

                  updated[index].description = e.target.value;

                  setData({
                    ...data,
                    experience: updated,
                  });
                }}
                className="border rounded-md p-3 w-full mt-2"
              />
            </div>
          ))}
        </fieldset>
      </section>
      <section className="mt-8">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-bold">Achievement</h2>

          <ToggleBtn
            enabled={sections.achievement}
            onClick={() =>
              setSections((prev) => ({
                ...prev,
                achievement: !prev.achievement,
              }))
            }
          />
        </div>

        <fieldset
          disabled={!sections.achievement}
          className={!sections.achievement ? "opacity-50" : ""}
        >
          <textarea
            placeholder="Achievement"
            value={data.achievement}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                achievement: e.target.value,
              }))
            }
            className="border rounded-md p-3 w-full mt-3"
          />
        </fieldset>
      </section>
    </div>
  );
};

export default FillProfile;
