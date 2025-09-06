import React from 'react';
import "../css/loading.css";

export default function Loading() {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-200 bg-opacity-45 flex justify-center items-center z-50">
      <div className="loader"></div>
    </div>
  );
}
