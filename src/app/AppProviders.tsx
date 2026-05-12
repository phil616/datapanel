import { QueryClientProvider } from "@tanstack/react-query";
import { ConfigProvider, theme } from "antd";
import { useEffect, type PropsWithChildren } from "react";
import { useConsoleStore } from "../store/consoleStore";
import { queryClient } from "./queryClient";

export function AppProviders({ children }: PropsWithChildren) {
  const themeMode = useConsoleStore((state) => state.themeMode);
  const isDark = themeMode === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.classList.toggle("theme-light", !isDark);
    document.documentElement.classList.toggle("theme-dark", isDark);
  }, [isDark, themeMode]);

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            borderRadius: 4,
            colorPrimary: "#0284c7",
            colorBgBase: isDark ? "#09090b" : "#f8fafc",
            colorBgContainer: isDark ? "#101114" : "#ffffff",
            colorBorder: isDark ? "#27272a" : "#d4d4d8",
            colorText: isDark ? "#e4e4e7" : "#18181b",
            fontFamily:
              "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          },
        }}
      >
        {children}
      </ConfigProvider>
    </QueryClientProvider>
  );
}
