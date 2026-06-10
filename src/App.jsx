import Sidebar from "./components/Sidebar";

const App = () => {
  return (
    <>
      <div className=" min-h-screen flex  ">
        <Sidebar />
        <div>Main Content</div>
      </div>
    </>
  );
};

export default App;
