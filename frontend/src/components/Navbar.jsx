import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Bell, Moon, Sun } from "lucide-react";

function Navbar() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div className="
      backdrop-blur-md
      bg-white/30 dark:bg-black/30
      border-b border-white/20
      px-6 py-3
      flex justify-between items-center
      sticky top-0 z-50
    ">
      <h1 className="text-xl font-bold">SeekRole</h1>

      <div className="flex items-center gap-4">
        <Bell className="cursor-pointer" />
        <button onClick={() => setDark(!dark)}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>
    </div>
  );
}

export default Navbar;
