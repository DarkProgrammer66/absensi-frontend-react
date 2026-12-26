import React, { useState, useMemo } from "react";

type StatusAbsensi = "Hadir" | "Sakit" | "Izin" | "Alpha";

interface Siswa {
  id: number;
  nis: string;
  nama: string;
  status: StatusAbsensi;
  catatan: string;
}

// Data contoh (nanti diganti dengan fetch dari API Golang)
const DUMMY_SISWA: Siswa[] = [
  { id: 1, nis: "2026001", nama: "Ahmad Fauzi", status: "Hadir", catatan: "" },
  { id: 2, nis: "2026002", nama: "Budi Santoso", status: "Hadir", catatan: "" },
  {
    id: 3,
    nis: "2026003",
    nama: "Citra Lestari",
    status: "Hadir",
    catatan: "",
  },
  {
    id: 4,
    nis: "2026004",
    nama: "Dina Mardiana",
    status: "Hadir",
    catatan: "",
  },
  { id: 5, nis: "2026005", nama: "Eko Prasetyo", status: "Hadir", catatan: "" },
];

const STATUS_OPTIONS: {
  label: string;
  value: StatusAbsensi;
  activeClass: string;
}[] = [
  {
    label: "H",
    value: "Hadir",
    activeClass: "bg-emerald-600 text-white border-emerald-600",
  },
  {
    label: "S",
    value: "Sakit",
    activeClass: "bg-amber-500 text-white border-amber-500",
  },
  {
    label: "I",
    value: "Izin",
    activeClass: "bg-blue-600 text-white border-blue-600",
  },
  {
    label: "A",
    value: "Alpha",
    activeClass: "bg-rose-600 text-white border-rose-600",
  },
];

export default function AbsensiSiswa() {
  const [tanggal, setTanggal] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [kelas, setKelas] = useState<string>("X RPL 1");
  const [mapel, setMapel] = useState<string>("Pemrograman Web");
  const [daftarSiswa, setDaftarSiswa] = useState<Siswa[]>(DUMMY_SISWA);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Ubah status absen satu siswa
  const handleStatusChange = (id: number, status: StatusAbsensi) => {
    setDaftarSiswa((prev) =>
      prev.map((siswa) => (siswa.id === id ? { ...siswa, status } : siswa)),
    );
  };

  // Ubah catatan (opsional)
  const handleCatatanChange = (id: number, catatan: string) => {
    setDaftarSiswa((prev) =>
      prev.map((siswa) => (siswa.id === id ? { ...siswa, catatan } : siswa)),
    );
  };

  // Set semua siswa menjadi Hadir
  const handleSemuaHadir = () => {
    setDaftarSiswa((prev) =>
      prev.map((siswa) => ({ ...siswa, status: "Hadir" })),
    );
  };

  // Hitung ringkasan otomatis
  const ringkasan = useMemo(() => {
    return daftarSiswa.reduce(
      (acc, siswa) => {
        acc[siswa.status] += 1;
        return acc;
      },
      { Hadir: 0, Sakit: 0, Izin: 0, Alpha: 0 },
    );
  }, [daftarSiswa]);

  // Kirim data ke backend Golang
  const handleSimpan = async () => {
    setIsSaving(true);
    const payload = {
      tanggal,
      kelas,
      mata_pelajaran: mapel,
      absensi: daftarSiswa.map(({ id, status, catatan }) => ({
        siswa_id: id,
        status,
        catatan,
      })),
    };

    try {
      // TODO: Ganti URL dengan endpoint API Golang kamu
      // await axios.post('http://localhost:8080/api/absensi', payload);
      console.log("Data siap dikirim ke backend:", payload);
      alert("Absensi berhasil disimpan!");
    } catch (error) {
      console.error("Gagal menyimpan absensi:", error);
      alert("Terjadi kesalahan saat menyimpan absensi.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              Input Absensi Siswa
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Pilih tanggal, kelas, dan mata pelajaran sebelum menyimpan.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSemuaHadir}
            className="w-full rounded-lg border border-emerald-600 px-4 py-2 text-sm font-medium text-emerald-600 transition hover:bg-emerald-50 sm:w-auto dark:hover:bg-emerald-950"
          >
            Tandai Semua Hadir
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300">
              Tanggal
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300">
              Kelas
            </label>
            <select
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <option value="X RPL 1">X RPL 1</option>
              <option value="X RPL 2">X RPL 2</option>
              <option value="XI RPL 1">XI RPL 1</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300">
              Mata Pelajaran
            </label>
            <select
              value={mapel}
              onChange={(e) => setMapel(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <option value="Pemrograman Web">Pemrograman Web</option>
              <option value="Basis Data">Basis Data</option>
              <option value="Matematika">Matematika</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ringkasan Kehadiran */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-xs text-gray-500 dark:text-gray-400">Hadir</p>
          <p className="text-2xl font-bold text-emerald-600">
            {ringkasan.Hadir}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-xs text-gray-500 dark:text-gray-400">Sakit</p>
          <p className="text-2xl font-bold text-amber-500">{ringkasan.Sakit}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-xs text-gray-500 dark:text-gray-400">Izin</p>
          <p className="text-2xl font-bold text-blue-600">{ringkasan.Izin}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-xs text-gray-500 dark:text-gray-400">Alpha</p>
          <p className="text-2xl font-bold text-rose-600">{ringkasan.Alpha}</p>
        </div>
      </div>

      {/* Daftar Siswa: Tampilan Tabel untuk Desktop (md ke atas) */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block dark:border-gray-800 dark:bg-gray-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs text-gray-600 uppercase dark:border-gray-800 dark:bg-gray-800 dark:text-gray-300">
              <tr>
                <th className="px-5 py-3">NIS</th>
                <th className="px-5 py-3">Nama Siswa</th>
                <th className="px-5 py-3 text-center">Status Kehadiran</th>
                <th className="px-5 py-3">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {daftarSiswa.map((siswa) => (
                <tr
                  key={siswa.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400">
                    {siswa.nis}
                  </td>
                  <td className="px-5 py-3 font-semibold text-gray-800 dark:text-white">
                    {siswa.nama}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-center gap-2">
                      {STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            handleStatusChange(siswa.id, opt.value)
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                            siswa.status === opt.value
                              ? opt.activeClass
                              : "border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                          }`}
                        >
                          {opt.value}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <input
                      type="text"
                      placeholder="Keterangan (opsional)..."
                      value={siswa.catatan}
                      onChange={(e) =>
                        handleCatatanChange(siswa.id, e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-1.5 text-xs text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:text-white"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daftar Siswa: Tampilan Card untuk HP (di bawah md) */}
      <div className="space-y-3 md:hidden">
        {daftarSiswa.map((siswa) => (
          <div
            key={siswa.id}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="mb-3">
              <p className="font-semibold text-gray-800 dark:text-white">
                {siswa.nama}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                NIS: {siswa.nis}
              </p>
            </div>
            <div className="mb-3 grid grid-cols-4 gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleStatusChange(siswa.id, opt.value)}
                  className={`rounded-lg border py-2 text-xs font-bold transition ${
                    siswa.status === opt.value
                      ? opt.activeClass
                      : "border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Catatan (opsional)..."
              value={siswa.catatan}
              onChange={(e) => handleCatatanChange(siswa.id, e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-xs text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:text-white"
            />
          </div>
        ))}
      </div>

      {/* Tombol Simpan */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSimpan}
          disabled={isSaving}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
        >
          {isSaving ? "Menyimpan..." : "Simpan Absensi"}
        </button>
      </div>
    </div>
  );
}
