import Head from "next/head";
import { Fragment } from "react";

export default function AuthLayout({ children, layoutProps }) {
  const { title, description } = layoutProps;

  return (
    <Fragment>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <div className="authLayoutCover">{children}</div>
    </Fragment>
  );
}
