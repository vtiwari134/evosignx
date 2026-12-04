const PasswordStrength = ({ password }) => {
  const getStrength = () => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2)
      return {
        label: "Weak",
        width: "25%",
        color: "bg-red-500",
        text: "text-red-500",
      };

    if (score <= 4)
      return {
        label: "Medium",
        width: "60%",
        color: "bg-yellow-500",
        text: "text-yellow-500",
      };

    return {
      label: "Strong",
      width: "100%",
      color: "bg-green-500",
      text: "text-green-500",
    };
  };

  if (!password) return null;

  const strength = getStrength();

  return (
    <div className="mt-3">

      {/* Progress Bar */}

      <div
        className="
        h-2
        w-full
        rounded-full
        bg-gray-200
        dark:bg-gray-700
        overflow-hidden
        "
      >

        <div
          className={`
            h-full
            transition-all
            duration-500
            ${strength.color}
          `}
          style={{
            width: strength.width,
          }}
        />

      </div>

      {/* Text */}

      <div
        className="
        flex
        justify-between
        mt-2
        text-sm
        "
      >

        <span className="text-gray-500 dark:text-gray-400">
          Password Strength
        </span>

        <span
          className={`
            font-semibold
            ${strength.text}
          `}
        >
          {strength.label}
        </span>

      </div>

      {/* Rules */}

      <div
        className="
        mt-3
        text-xs
        text-gray-500
        dark:text-gray-400
        space-y-1
        "
      >

        <p>
          ✓ Minimum 8 characters
        </p>

        <p>
          ✓ One uppercase letter
        </p>

        <p>
          ✓ One lowercase letter
        </p>

        <p>
          ✓ One number
        </p>

        <p>
          ✓ One special character
        </p>

      </div>

    </div>
  );
};

export default PasswordStrength;