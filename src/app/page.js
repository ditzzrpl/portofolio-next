import Hero from "@/components/Hero";
import Kartu from "@/components/kartu";
import SkillCard from "@/components/SkillCard";
const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = ["Bermain Game", "Mendengarkan musik"];

const rencana = [
  { namaRencana: "Menyelesaikan pendidikan di sekolah" },
  { namaRencana: "Menuntaskan kelas Industri UBIG"},
];

const jadwal = [
  { hari: "Kamis", waktu: "16.00", kegiatan: "Membaca modul" },
  { hari: "Jum'at", waktu: "16.00", kegiatan: "Mengerjakan tugas praktik" },
  { hari: "Minggu", waktu: "8.00", kegiatan: "Merekam video dan membuat laporan" },
];
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Aditya Ramadhan"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />
      <section className="mt-10 grip">
        <div className="space-y-4">
        <Kartu judul="Tentang Saya">
          <div>
            <p>Saya adalah seorang siswa yang sedang belajar hal baru terutama di dunia teknologi. Saya tinggal di Malang, Jawa Timur. Saya ingin bisa menguasai yang saya inginkan seperti membuat website, aplikasi dan lainnya.</p>
          </div>
        </Kartu>

          <div className="grid gap-4 md:grid-cols-2">
              <Kartu judul="Hobi">
              <ul className="list-disc pl-5">{hobi.map((item) => (<li key={item}>{item}</li>))}</ul>
              </Kartu>
              <Kartu judul="Cita-cita">
                <ol className="list-decimal pl-5">
                  <li>Magang di perusahaan teknologi</li>
                  <li>Bekerja sebagai Web Developer</li>
                </ol>
              </Kartu>
          </div>

        <Kartu>

          <h2 className="mb-4 text-2xl font-bold text-utama">Keahlian</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard key={skill.nama} nama={skill.nama}
              level={skill.level} />
            ))}
          </div>
        </Kartu>

        <Kartu judul="Jadwal belajar">
            <p>Jadwal belajar mandiri setiap minggu</p>
            <table className="w-full table-auto text-left border-collapse border border-gray-400">
              <thead>
                <tr>
                <th className="border border-gray-400 p-2 bg-utama text-white">Hari</th>
                <th className="border border-gray-400 p-2 bg-utama text-white">Waktu</th>
                <th className="border border-gray-400 p-2 bg-utama text-white">Kegiatan</th>
                </tr>
              </thead>
              <tbody>
              {jadwal.map((item, index) => (
                <tr key={index}>
                  <td className="border border-gray-400 p-2">{item.hari}</td>
                  <td className="border border-gray-400 p-2">{item.waktu}</td>
                  <td className="border border-gray-400 p-2">{item.kegiatan}</td>
                </tr>
              ))}
              </tbody>
            </table>
        </Kartu>
        </div>
      </section>
    </main>
  );
}