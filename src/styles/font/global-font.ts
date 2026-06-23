import { Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";

/** Pretendard 폰트 적용 */

export const pretendardFont = localFont({
  src: "../../../public/fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

/** Noto_Sans_KR 폰트 적용 */

export const notoSansKrFont = Noto_Sans_KR({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});
