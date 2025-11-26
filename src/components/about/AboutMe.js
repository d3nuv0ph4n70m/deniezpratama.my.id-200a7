import React from "react";

const AboutMe = () => {
  return (
    <div className="flex flex-col md:flex-row pb-6">
      <div className="w-full md:w-1/2 text-zinc-400 px-6 border-r-[1px] border-r-zinc-800 flex items-center">
        <div className="py-6">
          <h2 className="font-semibold mb-1">Halo! Saya Deniez Pratama</h2>
          <p className="text-base leading-6 ">
            Saya adalah seorang pelajar yang sedang menempuh pendidikan di SMK Karya Nasional Sindangwangi.
Saya memiliki ketertarikan dan minat yang kuat di bidang Teknik Komputer dan Jaringan (TKJ).
Saya terus belajar untuk mengembangkan kemampuan dalam jaringan, troubleshooting, dan teknologi komputer.
Dengan semangat belajar tinggi, saya bertekad untuk berkembang dan menjadi pribadi yang lebih berkualitas.
          </p>
        </div>
      </div>
      <div className="w-full md:w-1/2 p-6">
        <ul className="flex flex-col gap-1">
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">Umur :</span>
            16
          </li>
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">Tempat Tinggal,Lahir :</span>
            Cirebon, 06 Desember 2009
          </li>
                    <li className="aboutRightLi">
            <span className="aboutRightLiSpan">Sekolah :</span>
            Smk Karya Nasional Sindangwangi
          </li>
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">Pekerjaan :</span>
            Freelance
          </li>
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">Alamat :</span>
            Kabupaten. Cirebon, Kecamatan. Dukupuntang, Desa. Cikalahang, RT 01/RW 010
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AboutMe;
