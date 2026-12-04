import { useState } from "react";
import type { ReactNode } from "react";
import { ThemeContext } from "./ThemeContext";

type Props = {
    children: ReactNode;
};

function ThemeProvider({ children }: Props) {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    function toggleTheme() {
        setTheme(previous =>
            previous === "light" ? "dark" : "light"
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;