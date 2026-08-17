import { type FormFieldData } from "../../utilties/interfaces";

export default function FormField({
  labelText,
  inputName,
  inputPlaceHolder,
  inputValue,
  onChange,
  children,
}: FormFieldData) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    onChange(value, name);
  };

  return (
    <>
      <div className="flex flex-col text-start gap-2">
        <label
          className="text-sm  text-white tracking-widest uppercase relative"
          htmlFor={inputName}
        >
          {labelText}
        </label>
        <div className="group field relative focus-within:text-secondary">
          {children}
          <input
            className=" w-full border-1 border-[#ffffff1a] focus:border-secondary! py-5 pe-4 ps-[45px] rounded-2xl outline-none text-white text-sm duration-300 bg-[#0f1623]"
            id={inputName}
            name={inputName}
            type={
              inputName === "password" || inputName === "confirmpassword"
                ? "password"
                : "text"
            }
            placeholder={inputPlaceHolder}
            onChange={handleChange}
            value={inputValue}
          />
        </div>
      </div>
    </>
  );
}
