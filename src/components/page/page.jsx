import classes from "./page.module.css";

export const Page = ({ children,style }) => {
  return <div className={classes.page} style={style}>{children}</div>;
};
