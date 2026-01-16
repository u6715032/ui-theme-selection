import { useSettings } from "../context/SettingsContext";

const titleText = {
  en: "Welcome",
  th: "ยินดีต้อนรับ",
};

export default function Header() {
  const { language } = useSettings();

  return <h1>{titleText[language]}</h1>;
}
