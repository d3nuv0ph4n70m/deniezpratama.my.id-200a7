import React from "react";
import { FaAppStoreIos } from "react-icons/fa";
import { AiTwotoneAppstore } from "react-icons/ai";
import { SiAntdesign } from "react-icons/si";
import { BiCodeAlt } from "react-icons/bi";
import ServicesCard from "./ServicesCard";

const MyServices = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <ServicesCard
        icons={<BiCodeAlt />}
        title="Web Development"
        subTitle="Web development adalah proses membangun dan mengembangkan sebuah situs web agar dapat diakses serta digunakan dengan baik oleh pengguna.
Bidang ini meliputi berbagai aspek, mulai dari desain tampilan antarmuka hingga pengolahan data pada sisi server.
Seorang web developer perlu menguasai bahasa pemrograman, logika sistem, dan konsep UI/UX untuk menghasilkan website yang responsif.
Dengan perkembangan teknologi yang pesat, web development menjadi keterampilan penting dan banyak dibutuhkan di dunia digital."
      />
      <ServicesCard
        icons={<SiAntdesign />}
        title="Web Designer"
        subTitle="Web designer adalah profesi yang berfokus pada merancang tampilan visual dan pengalaman pengguna dalam sebuah website.
Tugas utamanya meliputi pemilihan warna, tipografi, layout, serta elemen grafis agar website terlihat menarik dan mudah digunakan.
Seorang web designer juga harus memahami prinsip UI/UX untuk menciptakan desain yang nyaman, interaktif, dan responsif di berbagai perangkat.
Dengan kreativitas dan pemahaman estetika yang baik, web designer menjadi bagian penting dalam menciptakan identitas visual digital yang profesional."
      />
      <ServicesCard
        icons={<AiTwotoneAppstore />}
        title="Mobile Development"
        subTitle="Mobile development adalah proses pengembangan aplikasi yang dapat dijalankan pada perangkat mobile seperti smartphone dan tablet.
Bidang ini mencakup pembuatan aplikasi berbasis Android maupun iOS dengan fokus pada performa, responsivitas, serta kenyamanan penggunaan.
Seorang mobile developer harus memahami bahasa pemrograman, framework, serta integrasi fitur seperti API, database, dan sensor perangkat.
Dengan berkembangnya teknologi mobile, mobile development menjadi bidang yang terus maju dan memiliki peluang karier yang sangat luas."
      />
      <ServicesCard
        icons={<FaAppStoreIos />}
        title="IT Support"
        subTitle="IT Support adalah bidang yang berfokus pada memberikan bantuan teknis terkait perangkat komputer, jaringan, dan sistem teknologi informasi.
Peran ini meliputi troubleshooting, instalasi software dan hardware, hingga memastikan perangkat bekerja dengan optimal tanpa gangguan.
Seorang IT Support harus memiliki kemampuan analisis, pemecahan masalah, komunikasi yang baik, serta pengetahuan teknis yang memadai.
Dengan perannya yang penting, IT Support menjadi garda terdepan dalam menjaga kelancaran operasional teknologi di berbagai lingkungan kerja."
      />
    </div>
  );
};

export default MyServices;
