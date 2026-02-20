import i18n from "i18next";

export function LangSwitch() {
  const setLang = (lng: "no" | "en") => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
  };

  return (
    <div>
      <button onClick={() => setLang("no")}>NO</button>
      <button onClick={() => setLang("en")}>EN</button>
    </div>
  );
}
