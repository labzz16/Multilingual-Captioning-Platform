import Header from "./Header.jsx";
import CaptionArea from "./CaptionArea.jsx";

export default function MainContent({
  selectedLang,
  onSelectLang,
  caption,
  englishCaption,
  showEnglish,
  fontSize,
  darkMode
}) {
  return (
    <main className="flex-1 p-6 lg:p-10">
      <Header 
        selectedLang={selectedLang} 
        onSelectLang={onSelectLang} 
        darkMode={darkMode} 
      />
      <CaptionArea
        caption={caption}
        englishCaption={englishCaption}
        showEnglish={showEnglish}
        fontSize={fontSize}
        selectedLang={selectedLang}
        darkMode={darkMode}
      />
    </main>
  );
}