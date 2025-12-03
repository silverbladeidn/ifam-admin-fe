import React from "react";

export default function Footer() {
  return (
    <footer className="w-full text-center py-4 text-sm text-gray-500 border-t">
      © {new Date().getFullYear()} IFAM. All rights reserved.
    </footer>
  );
}
