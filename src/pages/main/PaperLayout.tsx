import ProfileSection from "../../components/sections/ProfileSection";

const PaperLayout = () => {
  const paperHeight = 842;
  const paperWidth = 595;

  return (
    <div className={`h-full border border-gray-200 rounded-sm`}>
      <ProfileSection />
    </div>
  );
};

export default PaperLayout;
