import React from "react";
// function Logo({ width = "100px",srcImage}) {
//   return (
//     <div>
//       <img
//         className="h-10 rounded-full"
//         src={srcImage}
//         alt="Brand Logo"
//         width={width}
//       />
//     </div>
//   );
function Logo({ size = 32, textColor = "text-white", fontSize = "text-xl" }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center justify-center rounded-full bg-gradient-to-br from-white via-orange-200 to-orange-400 shadow-md"
        style={{ width: size, height: size }}
      >
        <span className="text-orange-900 font-medium text-lg">R</span>
      </div>

      <span className={`font-semibold tracking-tight ${textColor} ${fontSize}`}>
        Rytr
      </span>
    </div>
  );
}

export default Logo;
