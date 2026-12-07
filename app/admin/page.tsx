"use client";

import React, { useState, useEffect } from "react";

export default function AdminPage() {
  const [data, setData] = useState<any>({
    stats: { totalViews: 0, todayViews: 0, todayDownloads: 0 },
    socials: { aparat: "", rubika: "" },
    mods: []
  });

  const [modTitle, setModTitle] = useState("");
  const [modDesc, setModDesc] = useState("");
  const [isFree, setIsFree] = useState(true);
  const [price, setPrice] = useState("");
  const [reymitLink, setReymitLink] = useState("");
  const [downloadLink, setDownloadLink] = useState("");
  const [aparat, setAparat] = useState("");
  const [rubika, setRubika] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        if (d.socials) {
          setAparat(d.socials.aparat || "");
          setRubika(d.socials.rubika || "");
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSaveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "socials", data: { aparat, rubika } })
    });
    setMsg("لینکهای شبکههای اجتماعی ذخیره شدند! ✅");
    setTimeout(() => setMsg(""), 3000);
  };

  const handleAddMod = async (e: React.FormEvent) => {
    e.preventDefault();
    const newMod = {
      title: modTitle,
      description: modDesc,
      isFree,
      price: isFree ? "رایگان" : price,
      link: isFree ? downloadLink : reymitLink,
      createdAt: new Date().toLocaleDateString("fa-IR")
    };

    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "mod", data: newMod })
    });

    setMsg("ماد با موفقیت اضافه شد! 🎮");
    setModTitle("");
    setModDesc("");
    setPrice("");
    setReymitLink("");
    setDownloadLink("");
    setTimeout(() => setMsg(""), 3000);

    const res = await fetch("/api/admin");
    const d = await res.json();
    setData(d);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans rtl" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-green-400">داشبورد مدیریت ماینتیوب</h1>
            <p className="text-sm text-slate-400 mt-1">مدیریت مادها لینکهای دونیت و آمار سرور</p>
          </div>
          <a href="/" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm transition">
            بازگشت به سایت 🏠
          </a>
        </div>

        {msg && (
          <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-3 rounded-lg text-center font-medium">
            {msg}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow">
            <span className="text-slate-400 text-sm">کل بازدیدها</span>
            <div className="text-3xl font-bold text-white mt-2">{data.stats?.totalViews?.toLocaleString("fa-IR") || 0}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow">
            <span className="text-slate-400 text-sm">بازدید امروز</span>
            <div className="text-3xl font-bold text-green-400 mt-2">{data.stats?.todayViews?.toLocaleString("fa-IR") || 0}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow">
            <span className="text-slate-400 text-sm">دانلودهای امروز</span>
            <div className="text-3xl font-bold text-blue-400 mt-2">{data.stats?.todayDownloads?.toLocaleString("fa-IR") || 0}</div>
          </div>
        </div>

        {/* Forms Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Add Mod */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <h2 className="text-xl font-bold text-slate-200">افزودن ماد / ریسورس جدید</h2>
            <form onSubmit={handleAddMod} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">عنوان ماد:</label>
                <input
                  type="text"
                  required
                  value={modTitle}
                  onChange={(e) => setModTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                  placeholder="مثال: اپتایفاین نسخه 1.20"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">توضیحات کوتاه:</label>
                <textarea
                  value={modDesc}
                  onChange={(e) => setModDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                  rows={2}
                />
              </div>

              <div className="flex items-center gap-4 py-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="pricing"
                    checked={isFree}
                    onChange={() => setIsFree(true)}
                    className="accent-green-500"
                  />
                  <span>رایگان</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="pricing"
                    checked={!isFree}
                    onChange={() => setIsFree(false)}
                    className="accent-green-500"
                  />
                  <span>پولی (حمایتی / ریمیت)</span>
                </label>
              </div>

              {isFree ? (
                <div>
                  <label className="block text-sm text-slate-300 mb-1">لینک مستقیم دانلود:</label>
                  <input
                    type="url"
                    required
                    value={downloadLink}
                    onChange={(e) => setDownloadLink(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                    placeholder="https://..."
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">قیمت (تومان):</label>
                    <input
                      type="text"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                      placeholder="مثال: ۲۵,۰۰۰"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">لینک پرداخت / ریمیت (Reymit):</label>
                    <input
                      type="url"
                      required
                      value={reymitLink}
                      onChange={(e) => setReymitLink(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                      placeholder="https://reymit.ir/..."
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-slate-950 font-bold py-2.5 rounded-lg transition"
              >
                ثبت و انتشار ماد 🚀
              </button>
            </form>
          </div>

          {/* Socials & Settings */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
              <h2 className="text-xl font-bold text-slate-200">تنظیمات شبکههای اجتماعی هدر</h2>
              <form onSubmit={handleSaveSocials} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1">لینک کانال آپارات:</label>
                  <input
                    type="url"
                    value={aparat}
                    onChange={(e) => setAparat(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                    placeholder="https://aparat.com/..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">لینک کانال روبیکا:</label>
                  <input
                    type="url"
                    value={rubika}
                    onChange={(e) => setRubika(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-green-500"
                    placeholder="https://rubika.ir/..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 rounded-lg transition border border-slate-600"
                >
                  ذخیره لینکها 💾
                </button>
              </form>
            </div>

            {/* List of Mods */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <h3 className="font-bold text-slate-200 mb-3">مادهای ثبتشده اخیر</h3>
              {data.mods && data.mods.length > 0 ? (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {data.mods.map((m: any) => (
                    <div key={m.id} className="flex justify-between items-center bg-slate-950 p-2.5 rounded border border-slate-800 text-sm">
                      <span>{m.title}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-green-400 font-mono">
                        {m.isFree ? "رایگان" : `${m.price} ت`}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">هنوز مادی اضافه نشده است.</p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
