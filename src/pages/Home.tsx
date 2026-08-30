import { Link } from "react-router";

function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f8f7] text-[#243447]">
      {/* Hero */}
      <section className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-4 py-8 lg:grid-cols-2 lg:px-6 lg:py-12">
        {/* Left Side */}
        <div>
          {/* Title */}
          <h1 className="max-w-[520px] text-center text-[46px] font-semibold leading-[1.15] tracking-wide lg:text-left">
            Your resume in three
            <br />
            <span className="text-[#4f9898]">easy</span> steps
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-[460px] text-center text-[13px] leading-6 text-[#607083] lg:mx-0 lg:text-left">
            Resume builder tools that assemble well-formatted resume. Through a
            resume builder, you can create a professional-looking resume in a
            few easy steps. This resume builder offer different template
            options, so you can select the template that best fits your needs
            and style.
          </p>

          {/* Steps */}
          <div className="mt-8 space-y-2">
            {/* Step 1 */}
            <div className="flex items-center gap-2">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded bg-[#e8edf1] text-sm">
                1
              </span>

              <p className="text-[15px]">
                Select a template from our collection.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-2">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded bg-[#e8edf1] text-sm">
                2
              </span>

              <p className="text-[15px]">
                Build your resume using our easy to use resume builder.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-2">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded bg-[#e8edf1] text-sm">
                3
              </span>

              <p className="text-[15px]">Download your resume.</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center items-center">
          {/* Button */}
          <img src="src\assets\home-logo.3452f3793afaa0470f77.png" alt="" className="size-[512px]" />
          <Link
            to="/templates"
            className="mx-auto mt-10 flex h-[32px] w-full items-center justify-center rounded-full bg-[#4d9e9f] text-[12px] font-semibold text-white transition hover:bg-[#3d8889]"
          >
            Select Template
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
