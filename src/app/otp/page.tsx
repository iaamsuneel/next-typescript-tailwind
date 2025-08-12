import React from "react";
import OtpItem from "./OtpItem";

export default function Otp() {
  return (
    <div>
      <div className="m-auto w-100 bg-white mt-3 shadow-2xs rounded-4xl font-semibold">
        <div className="text-center p-2">Verify Otp</div>
      </div>
      <OtpItem noOfInput={4} />
    </div>
  );
}
