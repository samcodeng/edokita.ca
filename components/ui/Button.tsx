import React from "react";
import arrow from "../../public/images/arrow.png";
import arrow2 from "../../public/images/arrow2.png";
import Image from "next/image";

function Button({ label, type }: { label: string; type: null | string }) {
  return (
    <button className={`p-btn ${type ? type : ""}`}>
      <Image src={type === "btn-secondary" ? arrow2 : arrow} alt="Arrow" />
      <span></span> <small>{label}</small>
    </button>
  );
}

export default Button;
