import { forwardRef } from "react";

const SignaturePreview = forwardRef(function SignaturePreview(
  {
    name,
    font,
  },
  ref
) {
  return (
    <div
      ref={ref}
      className="rounded-xl border bg-white p-6 shadow-sm"
    >
      <p className="mb-2 text-sm text-gray-500">
        Signature Preview
      </p>

      <div className="flex h-20 items-center justify-center rounded-lg border bg-white">

        <span
          style={{
            fontFamily: font.family,
            fontSize: 44,
            color: "#000",
          }}
        >
          {name || "Your Signature"}
        </span>

      </div>

    </div>
  );
});

export default SignaturePreview;