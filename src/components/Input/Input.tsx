import { useState } from "react";

type Props = {
  type?: "text" | "password" | "number";
  placeholder?: string;
  clearable?: boolean;
  value?: string;
  onChange?: (value: string) => void;
};

export const Input = ({
  type = "text",
  placeholder,
  clearable,
  value: initialValue = "",
  onChange,
}: Props) => {
  const [value, setValue] = useState(initialValue);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    setValue("");
    onChange?.("");
  };

  const currentType = type === "password" && showPassword ? "text" : type;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <input
        type={currentType}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        style={{
          padding: "8px 30px 8px 8px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          width: "200px",
        }}
      />

      {type === "password" && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          style={{
            position: "absolute",
            right: clearable ? "25px" : "5px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}

      {clearable && value && (
        <button
          type="button"
          onClick={handleClear}
          style={{
            position: "absolute",
            right: "5px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          ❌
        </button>
      )}
    </div>
  );
};