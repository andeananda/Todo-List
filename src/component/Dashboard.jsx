import React from "react";
import "./Views/Dashboard.css";


const Dashboard = ({ onLogout }) => {

    const daftarProyek = [
    { 
        nama: "Mobile Apps", 
        desc: "Complete overhaul of the mobile experience with new onboarding.", 
        progres: "90%" 
        },
    { 
        nama: "Brand Identity", 
        desc: "Comments.", 
        progres: "50%" 
        },
    { 
        nama: "API Gateway", 
        desc: "Comments.", 
        progres: "60%" 
        }
];

    return (
        <div className="halaman-utama">
      {/*  Menu Sebelah Kiri */}
        <aside className="menu-samping">
        <div className="logo-area">
            <div className="ikon-logo">🔗</div>
            <span className="teks-logo">Task Assignment</span>
        </div>

        <nav className="list-menu">
            <p className="judul-kecil">Overview</p>
            <div className="item-menu aktif">📊 Dashboard</div>
            <div className="item-menu">📁 Workspaces</div> 
            <div className="item-menu">📖 Projects</div>
            <div className="item-menu">✔️ Task Board</div>

            <p className="judul-kecil">Admin</p>
            <div className="item-menu">👥 Team Members</div>
            <div className="item-menu">⚙️ Settings</div>
        </nav>
        </aside>

      {/* Bagian atas */}
    <main className="tampilanisi-kanan">
        <header className="baris-atas">
            <h2>Task - Dashboard</h2>
            <div className="header-kanan">
            <button className="tombol-biru">+ New Task</button>
            </div>
        </header>

        <section className="salam-user">
            <h3>Good Morning, Dena</h3>
            <p>Here's your workspace overview today</p>
        </section>

        {/* KOTAK STATISTIK */}
        <div className="grup-kotak">
            <div className="kotak-todo">
                <div className="angka">9</div>
                <p className="label">TO DO</p>
                <p className="status">⏳ Awaiting Start</p>
                </div>
            <div className="kotak-inprogres">
                <div className="angka">3</div>
                <p className="label">In Progress</p>
                <p className="status">⚙️ Active Work</p>
                </div>
            <div className="kotak-totaltask">
                <div className="angka">11</div>
                <p className="label">Total task</p>
                <p className="status"> 🎯Great work</p>
                </div>
            </div>


        {/* LIST PROYEK */}
        <h3 className="judul-proyek"> Active Projects </h3>
<div className="grup-proyek">
    {daftarProyek.map((proyek, i) => (
    <div className="kartu-proyek" key={i}>
        <h4>{proyek.nama}</h4>
        <p className="deskripsi">{proyek.desc}</p>
        
        <div className="area-progres">
        <div className="info-progres"> <span>Progress</span>
        <span  pan>{proyek.progres}</span>
        </div>
        <div className="batang-progres">
            <div className="isi-progres" style={{ width: proyek.progres }}></div>
        </div>
        </div>

    <div className="tim">
        <div className="orang biru">C</div>
        <div className="orang hijau">D</div>
        <div className="orang ungu">A</div>
    </div>
    </div>
    ))}
</div>
        </main>
    </div>
    );
};

export default Dashboard;