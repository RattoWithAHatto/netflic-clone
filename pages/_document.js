import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Roboto Slab Google Font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@100..900&display=swap"
          rel="stylesheet"
        />

        {/* Roboto Slab class */}
        <style>{`
          .roboto-slab {
            font-family: "Roboto Slab", serif;
            font-optical-sizing: auto;
            font-weight: 700;
            font-style: normal;
          }
        `}</style>
      </Head>

      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
