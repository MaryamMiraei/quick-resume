import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faHeart } from "@fortawesome/free-solid-svg-icons";

const About = () => {
  return (
    <section className="min-h-screen bg-white flex flex-col items-center pt-8">
      {/* Header */}
      <div className="text-center">
        <p className="text-[#2db5b2] font-bold text-sm">PEOPLE LOVE US</p>

        <h1 className="mt-4 text-[#263d5b] text-[36px] font-bold font-serif">
          Resume Builder
        </h1>

        <p className="mt-3 text-[#526a89] text-xs">
          Build the Resume That Gets You Hired!
        </p>
      </div>

      {/* Testimonial Card */}
      <div
        className="
          mt-12
          w-[480px]
          min-h-[155px]
          rounded-xl
          bg-white
          shadow-[0_6px_14px_rgba(0,0,0,0.12)]
          px-7
          py-6
          relative
        "
      >
        {/* Quote */}
        <FontAwesomeIcon
          icon={faQuoteLeft}
          className="text-[#20b9df] text-[30px] mb-2"
        />

        <div className="flex items-center gap-5">
          {/* Text */}
          <div className="flex-1">
            <p className="text-[#526a89] text-[11px] leading-[17px]">
              A resume builder website is a web-based tool that allows users to
              create and customize a professional resume to their desired
              specifications. These websites typically provide templates for
              creating a resume.
            </p>

            <p className="mt-3 text-[#263d5b] text-[11px]">
              <span className="font-bold">Hardik Desai</span>
              <span className="text-[#526a89]"> - Fronted Web Developer</span>
            </p>
          </div>

          {/* Profile */}
          <img
            src="src/assets/87645745.jpg"
            alt="Hardik Desai"
            className="
              w-[60px]
              h-[60px]
              rounded-full
              object-cover
              grayscale
              shrink-0
            "
          />
        </div>
      </div>

      {/* Heart */}
      <FontAwesomeIcon
        icon={faHeart}
        className="mt-11 text-[#36b4b1] text-[30px]"
      />
    </section>
  );
};

export default About;
