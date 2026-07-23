import "./globals.css";

export const metadata={
  title:"Advanced Predictive Data | Decisions, clearly.",
  description:"Advanced Predictive Data turns financial, operational, and enterprise data into decisions leaders can act on.",
  icons:{icon:"/assets/apd-logo.png"},
};

export const viewport={
  width:"device-width",
  initialScale:1,
  themeColor:"#1249a8",
};

export default function RootLayout({children}){
  return <html lang="en"><body>{children}</body></html>;
}
