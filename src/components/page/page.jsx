import classes from "./page.module.css";

export const Page = ({ children }) => {
  return <div className={classes.page}>{children}</div>;
};
