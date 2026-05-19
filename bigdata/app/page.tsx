const sections = [
  {
    num: 1,
    title: "Menjalankan MongoDB Server",
    narasi:
      "Langkah pertama adalah menjalankan MongoDB server melalui Command Prompt. Pastikan MongoDB sudah terinstal di sistem Anda. Buka CMD sebagai Administrator, lalu jalankan perintah berikut untuk memulai MongoDB service.",
    code: `C:\\> net start MongoDB

The MongoDB service is starting.
The MongoDB service was started successfully.`,
    lang: "CMD",
  },
  {
    num: 2,
    title: "Membuka MongoDB Shell",
    narasi:
      "Setelah server berjalan, kita masuk ke MongoDB Shell (mongosh) untuk berinteraksi langsung dengan database menggunakan perintah-perintah MongoDB.",
    code: `C:\\> mongosh

Current Mongosh Log ID: 64a1b2c3d4e5f6789abcdef0
Connecting to: mongodb://127.0.0.1:27017
Using MongoDB: 7.0.0
Using Mongosh: 2.0.0

test>`,
    lang: "CMD",
  },
  {
    num: 3,
    title: "Membuat Database E-Commerce",
    narasi:
      "Selanjutnya kita membuat database baru bernama ecommerce_db. MongoDB akan secara otomatis membuat database ketika kita pertama kali menyimpan data ke dalamnya.",
    code: `test> use ecommerce_db
switched to db ecommerce_db

ecommerce_db> db.createCollection("transaksi")
{ ok: 1 }`,
    lang: "mongosh",
  },
  {
    num: 4,
    title: "Menambahkan Data Transaksi",
    narasi:
      "Kita memasukkan beberapa dokumen transaksi e-commerce menggunakan perintah insertMany(). Setiap dokumen berisi data pelanggan, produk (sebagai array), metode pembayaran, dan status transaksi.",
    code: `ecommerce_db> db.transaksi.insertMany([
  {
    id_transaksi: "TRX001",
    pelanggan: { nama: "Andi Wijaya", kota: "Makassar", email: "andi@email.com" },
    produk: [
      { nama: "Laptop Gaming", kategori: "Elektronik", harga: 15000000, qty: 1 },
      { nama: "Mouse Wireless", kategori: "Aksesoris", harga: 250000, qty: 2 }
    ],
    total: 15500000,
    metode_bayar: "Transfer Bank",
    status: "Selesai",
    tanggal: ISODate("2024-01-15")
  },
  {
    id_transaksi: "TRX002",
    pelanggan: { nama: "Sari Dewi", kota: "Jakarta", email: "sari@email.com" },
    produk: [
      { nama: "Sepatu Olahraga", kategori: "Fashion", harga: 800000, qty: 1 }
    ],
    total: 800000,
    metode_bayar: "QRIS",
    status: "Diproses",
    tanggal: ISODate("2024-01-16")
  },
  {
    id_transaksi: "TRX003",
    pelanggan: { nama: "Budi Santoso", kota: "Surabaya", email: "budi@email.com" },
    produk: [
      { nama: "Buku Python", kategori: "Buku", harga: 120000, qty: 3 }
    ],
    total: 360000,
    metode_bayar: "OVO",
    status: "Selesai",
    tanggal: ISODate("2024-01-17")
  }
])

{
  acknowledged: true,
  insertedIds: { '0': ObjectId("..."), '1': ObjectId("..."), '2': ObjectId("...") }
}`,
    lang: "mongosh",
  },
  {
    num: 5,
    title: "Menampilkan Data Transaksi",
    narasi:
      "Untuk melihat seluruh data yang telah dimasukkan, kita gunakan perintah find() dengan pretty() agar tampilan lebih mudah dibaca.",
    code: `ecommerce_db> db.transaksi.find().pretty()

[
  {
    _id: ObjectId("..."),
    id_transaksi: 'TRX001',
    pelanggan: { nama: 'Andi Wijaya', kota: 'Makassar', email: 'andi@email.com' },
    produk: [ ... ],
    total: 15500000,
    metode_bayar: 'Transfer Bank',
    status: 'Selesai',
    tanggal: ISODate("2024-01-15T00:00:00.000Z")
  },
  ...
]`,
    lang: "mongosh",
  },
  {
    num: 6,
    title: "Menampilkan Data Berdasarkan Status",
    narasi:
      'Kita dapat memfilter dokumen berdasarkan field tertentu. Contoh berikut menampilkan hanya transaksi dengan status "Selesai".',
    code: `ecommerce_db> db.transaksi.find({ status: "Selesai" }).pretty()

[
  { id_transaksi: 'TRX001', status: 'Selesai', total: 15500000, ... },
  { id_transaksi: 'TRX003', status: 'Selesai', total: 360000, ... }
]`,
    lang: "mongosh",
  },
  {
    num: 7,
    title: "Mencari Data Berdasarkan Kota",
    narasi:
      'MongoDB mendukung query pada nested object menggunakan dot notation. Berikut contoh mencari transaksi berdasarkan kota pelanggan "Makassar".',
    code: `ecommerce_db> db.transaksi.find(
  { "pelanggan.kota": "Makassar" },
  { id_transaksi: 1, "pelanggan.nama": 1, total: 1, _id: 0 }
).pretty()

[
  {
    id_transaksi: 'TRX001',
    pelanggan: { nama: 'Andi Wijaya' },
    total: 15500000
  }
]`,
    lang: "mongosh",
  },
  {
    num: 8,
    title: "Mencari Produk Berdasarkan Kategori",
    narasi:
      'MongoDB juga mendukung query pada field bertipe array. Contoh ini mencari transaksi yang mengandung produk dengan kategori "Elektronik".',
    code: `ecommerce_db> db.transaksi.find(
  { "produk.kategori": "Elektronik" }
).pretty()

[
  {
    id_transaksi: 'TRX001',
    produk: [
      { nama: 'Laptop Gaming', kategori: 'Elektronik', harga: 15000000, qty: 1 },
      { nama: 'Mouse Wireless', kategori: 'Aksesoris', harga: 250000, qty: 2 }
    ],
    ...
  }
]`,
    lang: "mongosh",
  },
  {
    num: 9,
    title: "Mengubah Status Transaksi",
    narasi:
      "Untuk memperbarui data, kita gunakan updateOne() dengan operator $set. Contoh berikut mengubah status transaksi TRX002 menjadi Selesai.",
    code: `ecommerce_db> db.transaksi.updateOne(
  { id_transaksi: "TRX002" },
  { $set: { status: "Selesai", updated_at: new Date() } }
)

{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedId: null
}`,
    lang: "mongosh",
  },
  {
    num: 10,
    title: "Menghapus Data Transaksi",
    narasi:
      "Perintah deleteOne() digunakan untuk menghapus satu dokumen yang sesuai dengan filter. Berikut contoh menghapus transaksi dengan id_transaksi TRX003.",
    code: `ecommerce_db> db.transaksi.deleteOne({ id_transaksi: "TRX003" })

{ acknowledged: true, deletedCount: 1 }

ecommerce_db> db.transaksi.countDocuments()
2`,
    lang: "mongosh",
  },
  {
    num: 11,
    title: "Membuat Index Database",
    narasi:
      "Index sangat penting untuk meningkatkan performa query. Kita membuat index pada field yang sering digunakan sebagai filter, seperti status dan pelanggan.kota.",
    code: `ecommerce_db> db.transaksi.createIndex({ status: 1 })
status_1

ecommerce_db> db.transaksi.createIndex({ "pelanggan.kota": 1 })
pelanggan.kota_1

ecommerce_db> db.transaksi.getIndexes()
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  { v: 2, key: { status: 1 }, name: 'status_1' },
  { v: 2, key: { 'pelanggan.kota': 1 }, name: 'pelanggan.kota_1' }
]`,
    lang: "mongosh",
  },
  {
    num: 12,
    title: "Mengecek Query Optimization",
    narasi:
      "Perintah explain('executionStats') digunakan untuk menganalisis performa suatu query, termasuk apakah index sudah digunakan atau belum.",
    code: `ecommerce_db> db.transaksi.find({ status: "Selesai" })
  .explain("executionStats")

{
  queryPlanner: {
    winningPlan: {
      stage: 'FETCH',
      inputStage: { stage: 'IXSCAN', keyPattern: { status: 1 } }
    }
  },
  executionStats: {
    nReturned: 2,
    totalKeysExamined: 2,
    totalDocsExamined: 2,
    executionTimeMillis: 0
  }
}`,
    lang: "mongosh",
  },
  {
    num: 13,
    title: "Analisis Jumlah Transaksi per Kota",
    narasi:
      "Menggunakan aggregation pipeline, kita dapat mengelompokkan transaksi berdasarkan kota pelanggan dan menghitung jumlah transaksi di masing-masing kota.",
    code: `ecommerce_db> db.transaksi.aggregate([
  { $group: {
      _id: "$pelanggan.kota",
      jumlah_transaksi: { $sum: 1 }
  }},
  { $sort: { jumlah_transaksi: -1 } }
])

[
  { _id: 'Makassar', jumlah_transaksi: 1 },
  { _id: 'Jakarta',  jumlah_transaksi: 1 }
]`,
    lang: "mongosh",
  },
  {
    num: 14,
    title: "Analisis Total Pendapatan",
    narasi:
      "Kita menghitung total keseluruhan pendapatan dari semua transaksi menggunakan operator $sum pada field total di dalam aggregation pipeline.",
    code: `ecommerce_db> db.transaksi.aggregate([
  { $group: {
      _id: null,
      total_pendapatan: { $sum: "$total" },
      rata_rata: { $avg: "$total" },
      transaksi_terbesar: { $max: "$total" }
  }}
])

[
  {
    _id: null,
    total_pendapatan: 16300000,
    rata_rata: 8150000,
    transaksi_terbesar: 15500000
  }
]`,
    lang: "mongosh",
  },

  {
    num: 15,
    title: "Analisis Produk Paling Laris",
    narasi:
      "Dengan meng-unwind array produk dan mengurutkan berdasarkan quantity terjual, kita dapat menemukan produk yang paling banyak terjual.",
    code: `ecommerce_db> db.transaksi.aggregate([
  { $unwind: "$produk" },
  { $group: {
      _id: "$produk.nama",
      total_terjual: { $sum: "$produk.qty" },
      total_revenue: { $sum: { $multiply: ["$produk.harga","$produk.qty"] } }
  }},
  { $sort: { total_terjual: -1 } },
  { $limit: 5 }
])

[
  { _id: 'Mouse Wireless', total_terjual: 2, total_revenue: 500000 },
  { _id: 'Laptop Gaming',  total_terjual: 1, total_revenue: 15000000 },
  { _id: 'Sepatu Olahraga',total_terjual: 1, total_revenue: 800000 }
]`,
    lang: "mongosh",
  },
  {
    num: 16,
    title: "Analisis Metode Pembayaran",
    narasi:
      "Kita menganalisis metode pembayaran yang paling sering digunakan oleh pelanggan untuk membantu keputusan bisnis terkait integrasi payment gateway.",
    code: `ecommerce_db> db.transaksi.aggregate([
  { $group: {
      _id: "$metode_bayar",
      jumlah_digunakan: { $sum: 1 },
      total_nilai: { $sum: "$total" }
  }},
  { $sort: { jumlah_digunakan: -1 } }
])

[
  { _id: 'Transfer Bank', jumlah_digunakan: 1, total_nilai: 15500000 },
  { _id: 'QRIS',          jumlah_digunakan: 1, total_nilai: 800000 },
  { _id: 'OVO',           jumlah_digunakan: 1, total_nilai: 360000 }
]`,
    lang: "mongosh",
  },

];

export default function BlogPage() {
  return (
    <>
      {/* ── Sticky Navbar ── */}
      <nav className="navbar">
        <div
          style={{
            maxWidth: "860px",
            margin: "0 auto",
            padding: "0.85rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "0.85rem",
              color: "#c3cfe9",
              letterSpacing: "0.04em",
            }}
          >
            <span style={{ color: "#39ff6a", marginRight: "6px" }}>▶</span>
            Muh. Aldy Rasyidiq Ridwan
          </span>
          <span
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "0.72rem",
              color: "rgba(195,207,233,0.45)",
              letterSpacing: "0.08em",
            }}
          >
            NIM: 220907502076
          </span>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "3rem 1.5rem 6rem",
        }}
      >
        {/* ── Article Header ── */}
        <header
          className="animate-fade-in-up"
          style={{ marginBottom: "2.5rem" }}
        >
          {/* Meta row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.25rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#39ff6a",
                background: "rgba(57,255,106,0.08)",
                border: "1px solid rgba(57,255,106,0.2)",
                borderRadius: "4px",
                padding: "3px 10px",
              }}
            >
              MongoDB · Big Data
            </span>
            <span
              style={{
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "0.72rem",
                color: "rgba(195,207,233,0.5)",
              }}
            >
              Mei 2026
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
              fontWeight: 700,
              lineHeight: 1.25,
              color: "#c3cfe9",
              marginBottom: "1rem",
            }}
          >
            Implementasi MongoDB untuk Analisis Transaksi E-Commerce Menggunakan
            Command Prompt
          </h1>

          {/* Author */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              marginBottom: "1.75rem",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #1a3a8a, #c3cfe9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#fff",
                flexShrink: 0,
              }}
            >
              A
            </div>
            <div>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "#c3cfe9",
                  fontWeight: 600,
                  lineHeight: 1.3,
                }}
              >
                Muh. Aldy Rasyidiq Ridwan
              </p>
              <p
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "0.72rem",
                  color: "rgba(195,207,233,0.45)",
                }}
              >
                NIM: 220907502076
              </p>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background:
                "linear-gradient(to right, rgba(195,207,233,0.25), transparent)",
              marginBottom: "1.75rem",
            }}
          />

          {/* Opening description */}
          {[
            "MongoDB merupakan database NoSQL berbasis dokumen yang dirancang untuk menyimpan data dalam format fleksibel menggunakan struktur JSON atau BSON. Pada implementasi ini, MongoDB digunakan untuk mengelola data transaksi e-commerce yang terdiri dari informasi pelanggan, daftar produk, metode pembayaran, status transaksi, serta tanggal transaksi. Struktur data seperti nested object dan array membuat MongoDB sangat cocok digunakan dalam pengolahan data modern.",
            "Pada project ini dilakukan implementasi MongoDB secara penuh menggunakan Command Prompt atau CMD tanpa menggunakan antarmuka grafis tambahan. Seluruh proses dilakukan melalui MongoDB Shell atau mongosh, mulai dari pembuatan database, input data transaksi, query data, update data, delete data, hingga analisis data menggunakan aggregation pipeline. Pendekatan ini bertujuan untuk memahami cara kerja MongoDB secara langsung melalui command line.",
            "Selain proses CRUD, implementasi ini juga menampilkan fitur indexing dan query optimization menggunakan explain(). Index digunakan untuk meningkatkan performa pencarian data ketika jumlah dokumen semakin besar. Fitur aggregation pipeline dimanfaatkan untuk melakukan analisis data seperti total pendapatan, jumlah transaksi per kota, produk paling laris, serta metode pembayaran yang paling sering digunakan pelanggan.",
            "Hasil implementasi menunjukkan bahwa MongoDB mampu menangani data transaksi e-commerce dengan struktur yang kompleks dan fleksibel. Dengan dukungan nested document, array, indexing, dan aggregation pipeline, MongoDB menjadi salah satu solusi database yang efektif untuk kebutuhan analisis data dan implementasi big data pada sistem modern.",
          ].map((text, i) => (
            <p
              key={i}
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.85,
                color: "rgba(232,237,248,0.82)",
                marginBottom: i < 3 ? "1.1rem" : 0,
              }}
            >
              {text}
            </p>
          ))}
        </header>

        {/* ── YouTube Embed ── */}
        <div
          className="animate-fade-in-up video-glow"
          style={{ marginBottom: "3.5rem", animationDelay: "0.15s" }}
        >
          {/* Video label bar */}
          <div
            style={{
              background: "rgba(0,0,64,0.8)",
              borderBottom: "1px solid rgba(195,207,233,0.12)",
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "0.65rem", color: "#ff4444" }}>●</span>
            <span
              style={{
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "0.7rem",
                color: "rgba(195,207,233,0.5)",
                letterSpacing: "0.06em",
              }}
            >
              VIDEO DEMONSTRASI
            </span>
          </div>
          {/* 16:9 wrapper */}
          <div style={{ position: "relative", paddingBottom: "56.25%" }}>
            <iframe
              id="youtube-demo-video"
              src="https://www.youtube.com/embed/s86uFGHqf-I"
              title="Implementasi MongoDB untuk Analisis Transaksi E-Commerce"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
        </div>

        {/* ── Article body heading ── */}
        <div
          className="animate-fade-in-up"
          style={{ marginBottom: "2.5rem" }}
        >
          <h2
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "clamp(0.72rem, 1.8vw, 0.88rem)",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(195,207,233,0.5)",
              borderLeft: "3px solid rgba(195,207,233,0.22)",
              paddingLeft: "1rem",
              lineHeight: 1.6,
            }}
          >
            Step by Step Implementasi MongoDB Menggunakan CMD
          </h2>
        </div>

        {/* ── Sections ── */}
        <div className="stagger">
          {sections.map((s) => (
            <article
              key={s.num}
              id={`section-${s.num}`}
              style={{
                marginBottom: "3rem",
                position: "relative",
              }}
            >
              {/* Section heading row */}
              <div style={{ position: "relative", marginBottom: "0.85rem" }}>
                <span className="section-number">{String(s.num).padStart(2, "0")}</span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "0.68rem",
                      letterSpacing: "0.1em",
                      color: "rgba(195,207,233,0.35)",
                      textTransform: "uppercase",
                      flexShrink: 0,
                    }}
                  >
                    §{String(s.num).padStart(2, "0")}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "1.22rem",
                      fontWeight: 700,
                      color: "#c3cfe9",
                      lineHeight: 1.3,
                    }}
                  >
                    {s.title}
                  </h2>
                </div>
                <div
                  style={{
                    height: "2px",
                    width: "48px",
                    background: "rgba(195,207,233,0.2)",
                    borderRadius: "2px",
                    marginTop: "8px",
                    marginLeft: "2.5rem",
                  }}
                />
              </div>

              {/* Narasi */}
              <p
                style={{
                  fontSize: "0.97rem",
                  lineHeight: 1.82,
                  color: "rgba(232,237,248,0.76)",
                  marginBottom: "1.1rem",
                }}
              >
                {s.narasi}
              </p>

              {/* Terminal block */}
              <div className="terminal-block">
                <div className="terminal-topbar">
                  <span className="terminal-dot" style={{ background: "#ff5f56" }} />
                  <span className="terminal-dot" style={{ background: "#ffbd2e" }} />
                  <span className="terminal-dot" style={{ background: "#27c93f" }} />
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "0.67rem",
                      color: "rgba(57,255,106,0.5)",
                      marginLeft: "auto",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {s.lang}
                  </span>
                </div>
                <pre>
                  <code className="terminal-code">{s.code}</code>
                </pre>
              </div>
            </article>
          ))}
        </div>

        {/* ── Footer ── */}
        <footer
          style={{
            marginTop: "3rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(195,207,233,0.12)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "0.72rem",
              color: "rgba(195,207,233,0.3)",
              letterSpacing: "0.06em",
            }}
          >
            © 2026 · Muh. Aldy Rasyidiq Ridwan · NIM 220907502076 · Implementasi
            Big Data
          </p>
        </footer>
      </main>
    </>
  );
}
