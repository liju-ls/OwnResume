import SideBar from "../../components/sidebar/SideBar";
import PaperLayout from "../main/PaperLayout";
import NavBar from "../navbar/NavBar";

function MainLayout() {
  return (
    <div className="h-screen w-screen">
      <NavBar />
      <main className="grid grid-cols-1 md:grid-cols-4 h-[calc(100vh-48px)]">
        <div className="hidden md:block col-span-1">
          <SideBar />
        </div>
        <div className="md:col-span-2">
          <PaperLayout />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
