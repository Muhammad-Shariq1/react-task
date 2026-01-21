import Navigation from "../components/Navigation";
import Layout from "../pages/task5/Layout";
import Header from "../pages/task5/Header";
import Sidebar from "../pages/task5/Sidebar";
import Main from "../pages/task5/Main";
import Footer from "../pages/task5/Footer";

const Task5 = () => {
  return (
    <div>
      <div className="w-full h-svh flex flex-col gap-5 justify-center items-center">
        <h1 className="text-6xl">Task-5</h1>


<Layout>
      {/* Top Logo */}
      <div className="bg-gray-500 h-12 flex items-center justify-center">
        Logo
      </div>

      {/* Content Area */}
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <Main />
        </div>
      </div>

      <Footer />
    </Layout>


        <Navigation
          prev="Task-4"
          next="Task-6"
          prevLink="task4"
          nextLink="task6"
        />
      </div>
    </div>
  );
};

export default Task5;