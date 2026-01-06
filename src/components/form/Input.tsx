import type { TInput } from "./FormTypes";

const Input = ({ style, className, ...rest }: TInput) => {
  const classNames = className + "";

  return <input style={style} className={classNames} {...rest}></input>;
};

export default Input;
