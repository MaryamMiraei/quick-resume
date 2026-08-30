import { Link, NavLink, useParams } from "react-router";
import FillProfile from "../components/FillProfile";
import { DataProvider } from "../components/DataProfile";
import Template1 from "../components/Template1";

const TemplatesDetails = () => {
  const { id } = useParams();
  return (
    <div className="flex flex-col gap5">
      <div>
        <DataProvider>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 p-10">
            <div className="h-fit print:hidden">
              <FillProfile />
            </div>
            <div className="h-fit">
              <Template1 />
            </div>
          </div>
        </DataProvider>
      </div>
      <div className="flex justify-center my-5 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-teal-600 text-white px-6 py-3 rounded-xl shadow-lg"
        >
          Print
        </button>
        <Link
          to="/templates"
          className="bg-teal-600 text-white px-6 py-3 rounded-xl shadow-lg ml-3 inline-block"
        >
          Back to Templates
        </Link>
      </div>
    </div>
  );
};

export default TemplatesDetails;
