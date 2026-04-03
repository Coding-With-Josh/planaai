"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const themes = [
    {
        key: "system",
        icon: Monitor,
        label: "System theme",
    },
    {
        key: "light",
        icon: Sun,
        label: "Light theme",
    },
    {
        key: "dark",
        icon: Moon,
        label: "Dark theme",
    },
];

export const ThemeToggle = ({ className }: { className?: string }) => {
    const { theme, setTheme } = useTheme();
    return (
        <div
            className={cn(
                "relative isolate flex h-7 rounded-full bg-background p-0.5 ring-1 ring-border",
                className
            )}
        >
            {themes.map(({ key, icon: Icon, label }) => {
                const isActive = theme === key;

                return (
                    <button
                        aria-label={label}
                        className={cn(
                            "relative h-6 w-6 rounded-full transition-colors",
                            isActive ? "bg-secondary" : "hover:bg-accent"
                        )}
                        key={key}
                        onClick={() => setTheme(key as "light" | "dark")}
                        type="button"
                    >
                        {/* {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full bg-secondary"
                layoutId="activeTheme"
                transition={{ type: "spring", duration: 0.5 }}
              />
            )} */}
                        <Icon
                            className={cn(
                                "relative z-10 m-auto h-4 w-4 transition-colors",
                                isActive ? "text-foreground" : "text-muted-foreground"
                            )}
                        />
                    </button>
                );
            })}
        </div>
    );
};