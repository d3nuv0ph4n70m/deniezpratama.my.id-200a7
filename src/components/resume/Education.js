import React from "react";
import ResumeTitle from "./ResumeTitle";
import { MdWork } from "react-icons/md";
import { GiGraduateCap } from "react-icons/gi";
import ResumeCard from "./ResumeCard";

const Education = () => {
  return (
    <div className="w-full grid grid-cols-9 px-6">
      <div className="col-span-9 md:col-span-4">
        <ResumeTitle title="Pengalaman" icon={<MdWork />} />
        <ResumeCard
          badge="2025"
          title="FrontEnd Web Developer"
          subTitle="IDCamp"
          des="Saya pernah belajar tentang FrontEnd Web Developer di IDCamp Indonesia, lalu saya mendapatkan certificate pertama saya di IDCamp"
        />
      </div>
      <div className="w-full h-full hidden lgl:flex justify-center items-center">
        <span className="w-[1px] h-full bg-zinc-800 inline-flex"></span>
      </div>
      <div className="col-span-9 md:col-span-4">
        <ResumeTitle title="Riwayat Pendidikan" icon={<GiGraduateCap />} />
        <ResumeCard
          badge="2017 - 2022"
          title="SDN 1 Dukupuntang"
          subTitle="Sekolah Dasar"
          des="sekolah dasar negeri yang berperan sebagai tempat pendidikan dasar untuk membentuk karakter, ilmu pengetahuan, dan keterampilan siswa sejak usia dini.
Sekolah ini menjadi wadah untuk menumbuhkan kemampuan akademik, kedisiplinan, serta nilai–nilai sosial dan moral pada peserta didik."
        />
        <ResumeCard
          badge="2022 - 2025"
          title="SMPN 1 Dukupuntang"
          subTitle="Sekolah Menengah Pertama"
          des="sekolah menengah pertama negeri yang menjadi tempat pembinaan dan pengembangan ilmu pengetahuan bagi siswa pada jenjang pendidikan lanjutan setelah sekolah dasar.
Sekolah ini berfokus pada pembentukan karakter, kedisiplinan, serta kemampuan akademik melalui proses pembelajaran yang aktif dan terarah."
        />
        <ResumeCard
          badge="SAAT INI"
          title="Smk Karya Nasional SindangWangi"
          subTitle="Sekolah Menengah Kejuruan"
          des="sekolah menengah kejuruan yang berfokus pada pengembangan keterampilan dan kompetensi peserta didik agar siap terjun ke dunia kerja maupun melanjutkan pendidikan."
        />
      </div>
    </div>
  );
};

export default Education;
