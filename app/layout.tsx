import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource/diphylleia/index.css";
import "@fontsource/orbit/index.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header } from "@/components/chrome";

export const metadata: Metadata = {
  title: { default: "Tailor | 사고 싶은 그 옷, 내 옷으로", template: "%s | Tailor" },
  description: "저장해 둔 착장과 내 옷을 비교하고, 다른 부분만 고쳐 다시 입도록 돕습니다.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f8bedb" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
