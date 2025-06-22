// import React from 'react'
import WebLayout from "../layouts/WebLayout";
import LearningPage from "../pages/LearningPage";

export default function Learning() {
  return (
    <WebLayout footer={false} animate={false} header={false} bot={false}>
        <LearningPage />
    </WebLayout>
  )
}
