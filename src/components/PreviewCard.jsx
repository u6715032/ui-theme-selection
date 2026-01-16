import { useSettings } from "../context/SettingsContext";

const message = {
  en: "This is your preference preview.",
  th: "นี่คือหน้าตัวอย่างการตั้งค่า",
};

export default function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <p>Current Theme: {theme}</p>
      <p>Current Language: {language}</p>
      <p>{message[language]}</p>
    </div>
  );
}
