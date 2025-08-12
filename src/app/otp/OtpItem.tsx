"use client";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
interface OtpItemProps {
  noOfInput: number;
}
export default function OtpItem({ noOfInput }: OtpItemProps) {
  const [otp, setOtp] = useState<string[]>(Array(noOfInput).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const handleOnChange = (e: ChangeEvent<HTMLInputElement>, index: any) => {
    let val = e.target.value;
    if (val && isNaN(Number(val))) return;
    console.log("val :::", val, index);
    const newOpt = [...otp];
    newOpt[index] = val;
    if (!val.includes("")) return;
    inputRefs.current[index + 1]?.focus();
    setOtp(newOpt);
  };
  const handleOnKeyDonw = (e: any, index: any) => {
    console.log(e, index);
    if (/* !e.target.value &&  */ e.key === "Backspace") {
      inputRefs.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);
  return (
    <div className="mx-auto w-full max-w-md p-6 shadow-md rounded-2xl bg-white mt-6">
      <div className="flex justify-center mb-4">
        {otp.map((item, index: any) => (
          <input
            key={index}
            type="text"
            value={item}
            onKeyDown={(e) => handleOnKeyDonw(e, index)}
            onChange={(e) => handleOnChange(e, index)}
            maxLength={1}
            ref={(el: any) => (inputRefs.current[index] = el)}
            className="w-12 h-12 border border-gray-300 rounded-md text-center text-lg mx-1 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        ))}
      </div>
      <div className="flex justify-center">
        <button className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition">
          Verify OTP
        </button>
      </div>
    </div>
  );
}
