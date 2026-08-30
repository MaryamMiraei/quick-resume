import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import SelectTemplates from "./pages/SelectTemplates";
import TemplatesDetails from "./pages/TemplatesDetails";

const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/templates",
        Component: SelectTemplates,
      },
      {
        path: "/templates/templatesDetails/:id",
        Component: TemplatesDetails,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
