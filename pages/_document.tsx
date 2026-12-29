import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <meta charSet="UTF-8" />
                <meta name="title" content="Nestar Demo" />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="/img/logo/favicon.svg"
                />

                {/** SEO **/}
                <meta
                    name="keywords"
                    content={
                        "nestar, nestar.uz, devex mern, mern nestjs fullstack"
                    }
                />
                <meta
                    name="description"
                    content={
                        "Buy and sell properties anywhere anytime in South Korea. | " +
                        "Покупайте и продавайте недвижимость в любом месте и в любое время в Южной Корее. | " +
                        "대한민국 어디서나 언제든지 부동산을 사고파세요."
                    }
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
