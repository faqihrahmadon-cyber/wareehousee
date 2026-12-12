const contoh=()=>({barang:[
{kode:"BRG-001",nama:"Kardus besar",sat:"pcs",lok:"Rak A-1",min:20},
{kode:"BRG-002",nama:"Lakban cokelat",sat:"roll",lok:"Rak A-2",min:10},
{kode:"BRG-003",nama:"Beras 25 kg",sat:"karung",lok:"Rak B-1",min:5},
{kode:"BRG-004",nama:"Minyak goreng 2 L",sat:"botol",lok:"Rak B-2",min:12},
{kode:"BRG-005",nama:"Palet kayu",sat:"unit",lok:"Lantai D",min:3}],
trx:[
{tgl:"2026-12-01",kode:"BRG-001",j:"masuk",jml:50,ket:"CV Maju Jaya"},
{tgl:"2026-12-01",kode:"BRG-002",j:"masuk",jml:30,ket:"CV Maju Jaya"},
{tgl:"2026-12-02",kode:"BRG-003",j:"masuk",jml:20,ket:"UD Tani Makmur"},
{tgl:"2026-12-03",kode:"BRG-004",j:"masuk",jml:40,ket:"PT Sawit Indah"},
{tgl:"2026-12-04",kode:"BRG-001",j:"keluar",jml:35,ket:"Toko Berkah"},
{tgl:"2026-12-05",kode:"BRG-003",j:"keluar",jml:17,ket:"Warung Bu Sri"},
{tgl:"2026-12-06",kode:"BRG-005",j:"masuk",jml:8,ket:"Pengrajin lokal"}]});
let db;try{db=JSON.parse(localStorage.getItem("warehouse"))}catch(e){}
if(!db||!db.barang)db=contoh();
const simpan=()=>{try{localStorage.setItem("warehouse",JSON.stringify(db))}catch(e){}};
const $=s=>document.querySelector(s);
const stok=k=>db.trx.reduce((t,x)=>x.kode===k?t+(x.j==="masuk"?x.jml:-x.jml):t,0);
const nm=k=>(db.barang.find(b=>b.kode===k)||{nama:k}).nama;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){
const q=$("#cari").value.toLowerCase();let low=0,tot=0;
$("#tStok").innerHTML=db.barang.filter(b=>(b.kode+b.nama).toLowerCase().includes(q)).map(b=>{const s=stok(b.kode),l=s<=b.min;return `<tr><td>${esc(b.kode)}</td><td>${esc(b.nama)}</td><td>${esc(b.lok)}</td><td class="n">${s} ${esc(b.sat)}</td><td class="n">${b.min}</td><td class="${l?"low":"in"}">${l?"Perlu diisi ulang":"Aman"}</td></tr>`}).join("")||`<tr><td colspan="6">Tidak ada barang yang cocok.</td></tr>`;
db.barang.forEach(b=>{tot+=stok(b.kode);if(stok(b.kode)<=b.min)low++});
$("#sum").innerHTML=`<div><b>${db.barang.length}</b>jenis barang</div><div><b>${tot}</b>total unit</div><div><b class="${low?"low":""}">${low}</b>perlu diisi ulang</div>`;
document.querySelectorAll(".pil").forEach(p=>p.innerHTML=db.barang.map(b=>`<option value="${esc(b.kode)}">${esc(b.kode)} – ${esc(b.nama)} (stok ${stok(b.kode)})</option>`).join(""));
$("#tBarang").innerHTML=db.barang.map((b,i)=>`<tr><td>${esc(b.kode)}</td><td>${esc(b.nama)}</td><td>${esc(b.sat)}</td><td>${esc(b.lok)}</td><td class="n">${b.min}</td><td>${db.trx.some(x=>x.kode===b.kode)?"":`<button class="btn alt" data-h="${i}">Hapus</button>`}</td></tr>`).join("");
$("#tRiw").innerHTML=[...db.trx].reverse().map(x=>`<tr><td>${x.tgl}</td><td>${esc(nm(x.kode))}</td><td class="${x.j==="masuk"?"in":"out"}">${x.j==="masuk"?"Masuk":"Keluar"}</td><td class="n">${x.jml}</td><td>${esc(x.ket)}</td></tr>`).join("");
}
$("#tabs").onclick=e=>{const t=e.target.dataset.t;if(!t)return;document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));document.querySelectorAll("main section").forEach(s=>s.classList.toggle("hide",s.id!==t))};
$("#cari").oninput=render;
document.querySelectorAll("form[data-j]").forEach(f=>{f.tgl.valueAsDate=new Date();f.onsubmit=e=>{e.preventDefault();const j=f.dataset.j,kode=f.kode.value,jml=+f.jml.value,m=f.nextElementSibling;
if(!kode){m.textContent="Tambahkan data barang terlebih dahulu.";m.className="msg low";return}
if(j==="keluar"&&jml>stok(kode)){m.textContent=`Stok ${nm(kode)} hanya ${stok(kode)}. Kurangi jumlah barang keluar.`;m.className="msg low";return}
db.trx.push({tgl:f.tgl.value,kode,j,jml,ket:f.ket.value});simpan();render();
m.textContent=`Tersimpan: ${jml} ${nm(kode)} ${j}. Stok sekarang ${stok(kode)}.`;m.className="msg in";f.jml.value="";f.ket.value=""}});
$("#fBarang").onsubmit=e=>{e.preventDefault();const f=e.target,m=f.nextElementSibling,k=f.kode.value.trim().toUpperCase();
if(db.barang.some(b=>b.kode===k)){m.textContent=`Kode ${k} sudah dipakai.`;m.className="msg low";return}
db.barang.push({kode:k,nama:f.nama.value.trim(),sat:f.sat.value.trim(),lok:f.lok.value.trim(),min:+f.min.value||0});simpan();render();f.reset();m.textContent=`Barang ${k} ditambahkan.`;m.className="msg in"};
$("#tBarang").onclick=e=>{const i=e.target.dataset.h;if(i===undefined)return;db.barang.splice(i,1);simpan();render()};
$("#reset").onclick=()=>$("#konf").classList.remove("hide");
$("#batal").onclick=()=>$("#konf").classList.add("hide");
$("#ya").onclick=()=>{db=contoh();simpan();render();$("#konf").classList.add("hide")};
render();
import { supabase } from './supabase.js';

async function testConnection() {
    const { data, error } = await supabase
        .from('kategori')
        .select('*');

    if (error) {
        console.error('Koneksi gagal:', error.message);
    } else {
        console.log('Koneksi berhasil!');
        console.log(data);
    }
}

testConnection();