"use client";

import Image from "next/image";

const GradePage = () => {
  return (
    <div>
      <Image
        src="/comingsoon.gif"
        alt="Grades"
        width={800}
        height={600}
        className="mx-auto my-8"
      />
      <h1 className="text-2xl font-bold text-center text-gray-700">
        Notlar Sayfası Yakında Hizmetinizde!
      </h1>
      <p className="text-center text-gray-500 mt-4">
        Not yönetim sistemi üzerinde çalışıyoruz. Lütfen biraz sabırlı olun.
      </p>
    </div>
  )
}

export default GradePage;