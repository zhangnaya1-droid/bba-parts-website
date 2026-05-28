import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Truck, Wrench, Car, Phone, CheckCircle2, ArrowRight, Star, PackageCheck, Clock3, MapPin } from 'lucide-react';

const brands = ['奔驰 Mercedes-Benz', '宝马 BMW', '奥迪 Audi'];
const categories = [
  { title: '保养易损件', desc: '机油滤芯、空气滤芯、空调滤芯、火花塞、刹车片', tag: '高频刚需' },
  { title: '底盘悬挂件', desc: '摆臂、拉杆、球头、减震器、机脚胶、轴承', tag: '维修高毛利' },
  { title: '发动机件', desc: '水泵、节温器、皮带、涨紧轮、气门室盖、点火线圈', tag: '覆盖主流车型' },
  { title: '电器传感件', desc: '氧传感器、ABS传感器、蓄电池、模块类配件', tag: '精准匹配' },
  { title: '外观覆盖件', desc: '保险杠、中网、大灯、雾灯、倒车镜、叶子板', tag: '事故件供应' },
  { title: '油液养护', desc: '机油、变速箱油、刹车油、防冻液、添加剂', tag: '门店复购' },
];

const hotModels = [
  '奔驰 C级 / E级 / S级 / GLC / GLE',
  '宝马 3系 / 5系 / 7系 / X3 / X5',
  '奥迪 A4L / A6L / A8L / Q5L / Q7',
];

const advantages = [
  { icon: <Search className="h-5 w-5" />, title: 'VIN精准查件', desc: '按车架号、车型年份、OE号快速匹配，减少错发错配。' },
  { icon: <PackageCheck className="h-5 w-5" />, title: '一类件渠道', desc: '主做品质稳定、价格透明、维修厂更容易接受的配件。' },
  { icon: <Truck className="h-5 w-5" />, title: '同城急送', desc: '适合汽修门店临时缺件、事故车急单、当天施工需求。' },
  { icon: <ShieldCheck className="h-5 w-5" />, title: '售后有保障', desc: '建立配件质保、退换货和异常件处理标准。' },
];

export default function BBAPartsWebsite() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-300">
              <Car className="h-6 w-6" />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight">BBA PARTS HUB</div>
              <div className="text-xs text-slate-500">奔驰｜宝马｜奥迪一类配件供应</div>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#category">配件分类</a>
            <a href="#models">车型覆盖</a>
            <a href="#service">服务优势</a>
            <a href="#quote">快速询价</a>
          </nav>
          <button className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-300 transition hover:scale-105">
            立即询价
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(15,23,42,0.14),transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                <Star className="h-4 w-4 fill-current" />
                专注BBA维修门店配件供应
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
                BBA一类配件
                <span className="block bg-gradient-to-r from-slate-950 via-blue-700 to-slate-950 bg-clip-text text-transparent">快速查件｜稳定供货</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                面向汽修店、二手车商、事故车维修、养护门店，提供奔驰、宝马、奥迪主流车型一类配件、易损件、底盘件、外观件和油液养护产品。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button className="group flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 font-bold text-white shadow-xl shadow-slate-300">
                  上传车架号询价 <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </button>
                <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-900 shadow-sm">
                  <Phone className="h-5 w-5" /> 联系客服
                </button>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                {['BBA主流车型', '门店批发价', '急件快配'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white bg-white/80 p-4 text-center shadow-sm">
                    <CheckCircle2 className="mx-auto mb-2 h-5 w-5 text-blue-600" />
                    <div className="text-sm font-bold">{item}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <div className="rounded-[2.2rem] border border-white bg-white/75 p-5 shadow-2xl shadow-slate-300 backdrop-blur">
                <div className="rounded-[1.7rem] bg-slate-950 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-300">今日急件看板</div>
                      <div className="mt-1 text-3xl font-black">快速匹配中</div>
                    </div>
                    <Wrench className="h-10 w-10 text-blue-300" />
                  </div>
                  <div className="mt-8 space-y-4">
                    {[
                      ['奔驰E级 W213', '前刹车片 / 空调滤芯', '有货'],
                      ['宝马5系 G38', '下摆臂 / 机脚胶', '调货中'],
                      ['奥迪A6L C8', '水泵 / 节温器', '有货'],
                    ].map(([model, part, status]) => (
                      <div key={model} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="font-bold">{model}</div>
                            <div className="mt-1 text-sm text-slate-300">{part}</div>
                          </div>
                          <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-200">{status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 -left-5 rounded-3xl bg-white p-5 shadow-xl shadow-slate-300">
                <div className="flex items-center gap-3">
                  <Clock3 className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-xl font-black">15分钟</div>
                    <div className="text-xs text-slate-500">常规件快速报价</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="category" className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-sm font-black uppercase tracking-[0.25em] text-blue-600">Parts Category</div>
              <h2 className="text-4xl font-black tracking-tight">高频配件分类</h2>
            </div>
            <p className="max-w-xl text-slate-600">围绕BBA维修门店真实需求组织货品结构，优先覆盖消耗快、周转快、利润明确的品类。</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {categories.map((item) => (
              <div key={item.title} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200">
                <div className="mb-5 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{item.tag}</div>
                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-slate-900">
                  查看清单 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="models" className="bg-slate-950 py-16 text-white">
          <div className="mx-auto max-w-7xl px-5">
            <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <div>
                <div className="mb-2 text-sm font-black uppercase tracking-[0.25em] text-blue-300">Vehicle Coverage</div>
                <h2 className="text-4xl font-black tracking-tight">主流BBA车型覆盖</h2>
                <p className="mt-5 leading-8 text-slate-300">适配合肥及周边汽修门店高频维修车型，支持按VIN、OE号、零件名称、车型年款查询。</p>
              </div>
              <div className="grid gap-4">
                {hotModels.map((model) => (
                  <div key={model} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <div className="flex items-center gap-3">
                      <Car className="h-5 w-5 text-blue-300" />
                      <div className="font-bold">{model}</div>
                    </div>
                  </div>
                ))}
                <div className="rounded-3xl bg-blue-600 p-5 font-bold">更多车型可按车架号精准查询，支持维修厂批量询价。</div>
              </div>
            </div>
          </div>
        </section>

        <section id="service" className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-10 text-center">
            <div className="mb-2 text-sm font-black uppercase tracking-[0.25em] text-blue-600">Why Choose Us</div>
            <h2 className="text-4xl font-black tracking-tight">让汽修店更省心的供应链</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {advantages.map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">{item.icon}</div>
                <h3 className="text-lg font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="quote" className="mx-auto max-w-7xl px-5 pb-20">
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-200 md:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-slate-950 p-8 text-white md:p-10">
              <div className="mb-2 text-sm font-black uppercase tracking-[0.25em] text-blue-300">Quick Quote</div>
              <h2 className="text-4xl font-black">快速询价</h2>
              <p className="mt-5 leading-8 text-slate-300">提交车型、车架号或配件名称，客服将根据现货、渠道价和配送方式给出报价。</p>
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-blue-300" /> 电话 / 微信：请填写你的联系方式</div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-blue-300" /> 服务区域：合肥及周边可扩展</div>
                <div className="flex items-center gap-3"><Clock3 className="h-5 w-5 text-blue-300" /> 常规件工作时间内快速响应</div>
              </div>
            </div>
            <form className="grid gap-4 p-8 md:p-10">
              <div className="grid gap-4 md:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500" placeholder="联系人" />
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500" placeholder="手机号 / 微信" />
              </div>
              <select className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500">
                <option>选择品牌</option>
                {brands.map((brand) => <option key={brand}>{brand}</option>)}
              </select>
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500" placeholder="车型年款，例如：2020款宝马5系 G38" />
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500" placeholder="车架号 / OE号，可选" />
              <textarea className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500" placeholder="需要的配件名称、数量、是否急件" />
              <button type="button" className="rounded-2xl bg-blue-600 px-7 py-4 font-black text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">提交询价需求</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm text-slate-500 md:flex-row">
          <div>© 2026 BBA PARTS HUB. 专注奔驰、宝马、奥迪一类配件供应。</div>
          <div>汽修店批发｜同城配送｜VIN查件｜售后保障</div>
        </div>
      </footer>
    </div>
  );
}
