// import React from 'react'

import Keynotespage from "../pages/Keynotespage";

export const meta = () => {
  return [
    { title: "Global Keynote & Motivational Speaker in Singapore | Jerome Joseph" },
    { name: "description", content: "Discover Singapore&#039;s premier Keynote and Motivational Speaker, igniting audiences with powerful, transformative talks. Experience unparalleled inspiration, practical wisdom, and motivational insights that drive personal and professional growth." },
  ];
};


export default function Keynotes() {
  return (
    <>
      <Keynotespage />
    </>
  )
}
