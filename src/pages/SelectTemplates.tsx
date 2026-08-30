import path from "path";
import { Link } from "react-router";

const templates = [
  {
    id: 1,
    image: "src/assets/template-1.png",
  },
  {
    id: 2,
    image: "src/assets/template-2.jpg",
  },
  {
    id: 3,
    image: "src/assets/template-3.jpg",
  },
  {
    id: 4,
    image: "src/assets/template-4.svg",
  },
  {
    id: 5,
    image: "src/assets/template-5.jpg",
  },
];

const SelectTemplates = () => {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[920px] flex items-center justify-between gap-16 px-6">
        {/* Left */}
        <div className="w-[40%]">
          <h1 className="text-[#102d4d] text-[45px] leading-[1.08] font-medium">
            Select a
            <br />
            <span className="text-[#35b5b1]">Template</span> from
            <br />
            the list
          </h1>
        </div>

        {/* Templates */}
        <div className="w-[60%] grid grid-cols-3 gap-4">
          {templates.map((template) => (
            <Link
              key={template.id}
              to={`/templates/templatesDetails/template${template.id}`}
              className={`
                group
                overflow-hidden
                rounded-[10px]
                border
                border-black
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg

                ${template.id === 4 ? "col-start-2" : ""}
              `}
            >
              <img
                src={template.image}
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-300
                  group-hover:scale-[1.02]
                "
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default SelectTemplates;
