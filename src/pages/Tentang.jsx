import React from "react";
import {
  MdMenuBook,
  MdVerified,
  MdAutoAwesome,
  MdCode,
  MdEmail,
  MdOpenInNew,
  MdFavorite,
  MdCheckCircleOutline,
  MdChat,
} from "react-icons/md";

export default function Tentang() {
  const features = [
    {
      title: "Mushaf Al-Qur'an Digital",
      desc: "Teks ayat menggunakan font standar Mushaf LPMQ dengan tanda waqaf lengkap, terjemahan Kemenag RI, tafsir ringkas, serta audio murottal.",
    },
    {
      title: "Dzikir Pagi & Petang",
      desc: "Dilengkapi deteksi waktu otomatis (pagi/petang), penghitung (counter) ketukan interaktif, auto-scroll ke bacaan berikutnya, dan mode tampilan fleksibel.",
    },
    {
      title: "Pelacak Progres Tilawah",
      desc: "Simpan riwayat ayat terakhir dibaca dan pantau konsistensi tilawah harian melalui kalender progres yang tersinkronisasi dengan akun Anda.",
    },
    {
      title: "Ringan & Bebas Iklan",
      desc: "Dirancang dengan antarmuka bersih yang ramah di layar ponsel maupun desktop tanpa gangguan iklan agar ibadah lebih khusyuk.",
    },
  ];

  const references = [
    {
      label: "Teks & Terjemahan Al-Qur'an",
      source: "Kementerian Agama Republik Indonesia (Kemenag RI)",
    },
    {
      label: "Tipografi Arab Mushaf",
      source: "Font LPMQ Isep Misbah (Lajnah Pentashihan Mushaf Al-Qur'an)",
    },
    {
      label: "Rujukan Dzikir Pagi & Petang",
      source:
        "Kitab Hisnul Muslim (Syaikh Sa'id bin 'Ali bin Wahf Al-Qahthani)",
    },
  ];

  const whatsappNumber = "6285227593225";
  const whatsappMessage = encodeURIComponent(
    "Assalamu'alaikum, saya ingin menyampaikan masukan/laporan terkait aplikasi MyQur'an.",
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-orange-500/10 mb-8 relative overflow-hidden">
        <div className="absolute right-4 -bottom-6 opacity-10 text-9xl font-black">
          <MdMenuBook />
        </div>
        <div className="relative z-10">
          <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mb-3">
            Informasi Aplikasi
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Tentang MyQur'an
          </h1>
          <p className="text-orange-100 text-xs sm:text-sm max-w-xl leading-relaxed">
            Pendamping ibadah harian untuk membaca Al-Qur'an, menjaga amalan
            dzikir pagi dan petang, serta mencatat progres tilawah dengan nyaman
            di mana saja.
          </p>
        </div>
      </div>

      {/* Misi / Tujuan Aplikasi */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <MdAutoAwesome size={20} />
          </span>
          <h2 className="font-bold text-gray-800 text-base sm:text-lg">
            Tujuan Pengembangan
          </h2>
        </div>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
          MyQur'an dibangun sebagai aplikasi web modern yang cepat, ringan, dan
          mudah diakses langsung dari browser tanpa perlu instalasi rumit. Fokus
          utamanya adalah menghadirkan pengalaman membaca Al-Qur'an dan dzikir
          harian yang nyaman di layar HP maupun desktop, dengan tampilan mushaf
          yang jelas serta pencatatan progres bacaan yang praktis.
        </p>
      </div>

      {/* Fitur Utama */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-50">
          <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <MdCheckCircleOutline size={20} />
          </span>
          <h2 className="font-bold text-gray-800 text-base sm:text-lg">
            Fitur Utama
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4"
            >
              <h3 className="font-bold text-gray-800 text-xs sm:text-sm mb-1.5">
                {item.title}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sumber Data & Referensi */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-50">
          <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MdVerified size={20} />
          </span>
          <div>
            <h2 className="font-bold text-gray-800 text-base sm:text-lg">
              Sumber Data & Referensi
            </h2>
            <p className="text-[11px] text-gray-400">
              Transparansi rujukan teks ayat, font, dan bacaan dzikir
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {references.map((ref, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100"
            >
              <span className="text-xs font-bold text-gray-700">
                {ref.label}
              </span>
              <span className="text-xs text-gray-500">{ref.source}</span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-gray-400 mt-4 leading-relaxed">
          * Apabila Anda menemukan kekeliruan penulisan huruf, harakat, tanda
          waqaf, maupun terjemahan, mohon segera laporkan kepada pengembang agar
          dapat segera diperbaiki.
        </p>
      </div>

      {/* Informasi Pengembang & Kontak */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-50">
          <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <MdCode size={20} />
          </span>
          <div>
            <h2 className="font-bold text-gray-800 text-base sm:text-lg">
              Pengembang & Masukan
            </h2>
            <p className="text-[11px] text-gray-400">Versi Aplikasi 1.0.0</p>
          </div>
        </div>

        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
          Dikembangkan oleh{" "}
          <span className="font-bold text-gray-800">Rohmat Sidiq Mustaqim</span>
          . Saran fitur, laporan kendala teknis, maupun koreksi bacaan sangat
          terbuka demi manfaat bersama.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://rohmatsidiq.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-orange-500 text-white font-bold text-xs shadow-sm shadow-orange-500/20 hover:bg-orange-600 transition-all"
          >
            Website Pengembang <MdOpenInNew size={15} />
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500 text-white font-bold text-xs shadow-sm shadow-emerald-500/20 hover:bg-emerald-600 transition-all"
          >
            <MdChat size={16} /> WhatsApp
          </a>
          <a
            href="mailto:rohmatsidiq9@gmail.com?subject=Masukan%20Aplikasi%20MyQur'an"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gray-100 text-gray-700 font-bold text-xs hover:bg-gray-200 transition-all"
          >
            <MdEmail size={16} /> rohmatsidiq9@gmail.com
          </a>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-8 text-xs text-gray-400 flex items-center justify-center gap-1.5">
        <span>Dibuat dengan</span>
        <MdFavorite className="text-orange-500" size={14} />
        <span>semoga menjadi amal jariyah yang bermanfaat.</span>
      </div>
    </div>
  );
}
