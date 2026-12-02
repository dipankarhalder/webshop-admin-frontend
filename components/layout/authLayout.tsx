import Head from "next/head";
import { Fragment } from "react";
import authStyles from "../../styles/auth.module.scss";

export default function AuthLayout({ children, layoutProps }) {
  const { title, description } = layoutProps;

  return (
    <Fragment>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <div className={`authLayoutCover ${authStyles.authShell}`}>{children}</div>
    </Fragment>
  );
}
