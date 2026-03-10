import { useLoaderData, useSearchParams } from 'react-router-dom';

// Fungsi loader untuk mengambil data sebelum halaman di-render
export async function loader() {
    const response = await fetch('/data/indonesia_regions.json');
    if (!response.ok) throw new Error("Gagal mengambil data wilayah");
    return response.json();
}

export default function FilterPage() {
    // 1. Ambil data dari loader
    // (Menggunakan type any agar tidak error di TS karena interface tidak dideklarasikan)
    const data: any = useLoaderData();
    const provinces = data.provinces || [];
    const regencies = data.regencies || [];
    const districts = data.districts || [];

    // 2. Gunakan Search Params untuk menyimpan state di URL
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedProvinceId = searchParams.get('province');
    const selectedRegencyId = searchParams.get('regency');
    const selectedDistrictId = searchParams.get('district');

    // 3. Filter opsi combobox turunan
    const availableRegencies = regencies.filter((r: any) => r.province_id == selectedProvinceId);
    const availableDistricts = districts.filter((d: any) => d.regency_id == selectedRegencyId);

    // 4. Cari nama wilayah terpilih untuk ditampilkan di Breadcrumb dan Main
    const selectedProvince = provinces.find((p: any) => p.id == selectedProvinceId);
    const selectedRegency = regencies.find((r: any) => r.id == selectedRegencyId);
    const selectedDistrict = districts.find((d: any) => d.id == selectedDistrictId);

    // 5. Handler saat combobox diubah
    const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        // Saat ganti provinsi, reset kabupaten dan kecamatan
        setSearchParams({ province: e.target.value });
    };

    const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        // Saat ganti kabupaten, simpan provinsi dan kabupaten, reset kecamatan
        setSearchParams({ province: selectedProvinceId!, regency: e.target.value });
    };

    const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSearchParams({ province: selectedProvinceId!, regency: selectedRegencyId!, district: e.target.value });
    };

    // 6. Handler tombol Reset
    const handleReset = () => {
        setSearchParams({}); // Mengosongkan parameter URL untuk mereset semua combobox
    };

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans text-gray-800">

            {/* BAGIAN KIRI: SIDEBAR FILTER */}
            <aside className="w-[300px] bg-white border-r border-gray-200 p-6 flex flex-col shadow-sm">
                <div className="flex items-center gap-2 mb-8 font-bold text-gray-800">
                    <span className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center text-blue-600 text-xs">⚛</span>
                    Frontend Assessment
                </div>

                <h2 className="text-xs font-bold text-gray-400 mb-4 tracking-widest uppercase">Filter Wilayah</h2>

                <div className="flex flex-col gap-4">
                    {/* COMBOBOX PROVINSI (Kondisi Awal: Poin 1 & Name: Poin 3) */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Provinsi</label>
                        <select
                            name="province"
                            value={selectedProvinceId || ""}
                            onChange={handleProvinceChange}
                            className="border border-gray-300 rounded-lg p-2.5 bg-gray-50 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                        >
                            <option value="" disabled hidden>Pilih Provinsi</option>
                            {provinces.map((p: any) => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* COMBOBOX KOTA/KABUPATEN */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kota/Kabupaten</label>
                        <select
                            name="regency"
                            value={selectedRegencyId || ""}
                            onChange={handleRegencyChange}
                            disabled={!selectedProvinceId} // Disable jika provinsi belum dipilih
                            className="border border-gray-300 rounded-lg p-2.5 bg-gray-50 text-sm focus:ring-2 focus:ring-blue-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            <option value="" disabled hidden>Pilih Kota/Kabupaten</option>
                            {availableRegencies.map((r: any) => (
                                <option key={r.id} value={r.id}>{r.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* COMBOBOX KECAMATAN */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kecamatan</label>
                        <select
                            name="district"
                            value={selectedDistrictId || ""}
                            onChange={handleDistrictChange}
                            disabled={!selectedRegencyId} // Disable jika kab/kota belum dipilih
                            className="border border-gray-300 rounded-lg p-2.5 bg-gray-50 text-sm focus:ring-2 focus:ring-blue-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            <option value="" disabled hidden>Pilih Kecamatan</option>
                            {availableDistricts.map((d: any) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* TOMBOL RESET */}
                    <button
                        onClick={handleReset}
                        className="mt-2 w-full py-2.5 px-4 border border-blue-200 text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-colors flex justify-center items-center gap-2 text-sm"
                    >
                        <span>⟲</span> RESET
                    </button>
                </div>
            </aside>

            {/* BAGIAN KANAN: KONTEN UTAMA */}
            <div className="flex-1 flex flex-col p-8">

                {/* BREADCRUMB */}
                <nav className="breadcrumb text-sm text-gray-400 mb-16 flex items-center gap-2 font-medium">
                    <span className={!selectedProvince ? "text-blue-500" : ""}>Indonesia</span>
                    {selectedProvince && (
                        <>
                            <span className="text-gray-300">›</span>
                            <span className={!selectedRegency ? "text-blue-500" : ""}>{selectedProvince.name}</span>
                        </>
                    )}
                    {selectedRegency && (
                        <>
                            <span className="text-gray-300">›</span>
                            <span className={!selectedDistrict ? "text-blue-500" : ""}>{selectedRegency.name}</span>
                        </>
                    )}
                    {selectedDistrict && (
                        <>
                            <span className="text-gray-300">›</span>
                            <span className="text-blue-500">{selectedDistrict.name}</span>
                        </>
                    )}
                </nav>

                {/* MAIN TAG */}
                <main className="flex-1 flex flex-col items-center justify-center gap-12 pb-20">

                    {selectedProvince && (
                        <div className="text-center">
                            <p className="text-[10px] font-bold text-blue-400 tracking-[0.2em] uppercase mb-2">Provinsi</p>
                            <h1 className="text-4xl font-extrabold text-gray-800">{selectedProvince.name}</h1>
                        </div>
                    )}

                    {selectedRegency && (
                        <div className="text-center">
                            <p className="text-[10px] font-bold text-blue-400 tracking-[0.2em] uppercase mb-2">Kota / Kabupaten</p>
                            <h2 className="text-3xl font-extrabold text-gray-800">{selectedRegency.name}</h2>
                        </div>
                    )}

                    {selectedDistrict && (
                        <div className="text-center">
                            <p className="text-[10px] font-bold text-blue-400 tracking-[0.2em] uppercase mb-2">Kecamatan</p>
                            <h3 className="text-2xl font-extrabold text-gray-800">{selectedDistrict.name}</h3>
                        </div>
                    )}

                    {/* Fallback jika tidak ada yang dipilih sama sekali (opsional tapi bagus untuk UI) */}
                    {!selectedProvince && (
                        <div className="text-gray-300 italic">Silakan pilih Provinsi pada panel di samping...</div>
                    )}

                </main>
            </div>

        </div>
    );
}