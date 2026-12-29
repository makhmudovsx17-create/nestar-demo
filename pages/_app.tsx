import type { AppProps } from "next/app"; //@ts-ignore
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
    console.log("APP COMPONENT");

    return <Component {...pageProps} />;
}
