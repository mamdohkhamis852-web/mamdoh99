import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

const YEARS = [
  { id: 1, name: 'أولى إعدادي', emoji: '📘', level: 'إعدادي', color: 'from-blue-500 to-blue-600' },
  { id: 2, name: 'تانية إعدادي', emoji: '📗', level: 'إعدادي', color: 'from-green-500 to-green-600' },
  { id: 3, name: 'تالتة إعدادي', emoji: '📙', level: 'إعدادي', color: 'from-orange-500 to-orange-600' },
  { id: 4, name: 'أولى ثانوي', emoji: '📕', level: 'ثانوي', color: 'from-red-500 to-red-600' },
  { id: 5, name: 'تانية ثانوي', emoji: '📒', level: 'ثانوي', color: 'from-purple-500 to-purple-600' },
  { id: 6, name: 'تالتة ثانوي', emoji: '🎓', level: 'ثانوي', color: 'from-indigo-500 to-indigo-600' },
]

const FEATURES = [
  { icon: '🎬', title: 'جودة عالية', desc: 'فيديوهات شرح بجودة HD تضمن وضوح المعلومة وسهولة الاستيعاب' },
  { icon: '📝', title: 'امتحانات وواجبات', desc: 'تدريبات وامتحانات تفاعلية بعد كل درس لتثبيت المعلومة' },
  { icon: '📄', title: 'ملازم PDF', desc: 'ملازم شاملة جاهزة للطباعة لكل وحدة دراسية' },
  { icon: '💬', title: 'متابعة مستمرة', desc: 'دعم وتواصل مباشر مع المدرس لحل أي استفسار' },
]

function Home() {
  const [activeTab, setActiveTab] = useState<'all' | 'prep' | 'secondary'>('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredYears = YEARS.filter((y) => {
    if (activeTab === 'prep') return y.level === 'إعدادي'
    if (activeTab === 'secondary') return y.level === 'ثانوي'
    return true
  })

  const whatsappLink = 'https://wa.me/201029870109'
  const facebookLink = 'https://www.facebook.com/share/1BJUAtE5jN/?mibextid=wwXIfr'

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800" dir="rtl">
      {/* Navbar */}
      <nav className="fixed top-0 right-0 left-0 z-50 bg-white/90 nav-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-white font-bold text-lg shadow">
              م
            </div>
            <div>
              <p className="font-bold text-gray-900 leading-tight text-sm">مستر ممدوح خميس</p>
              <p className="text-xs text-blue-600">الرياضيات</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <a href="#home" className="hover:text-blue-600 transition-colors">الرئيسية</a>
            <a href="#years" className="hover:text-blue-600 transition-colors">السنوات الدراسية</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">الاشتراكات</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">تواصل</a>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full text-sm font-bold transition-colors shadow"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.525 5.847L0 24l6.31-1.501A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.942 0-3.76-.522-5.321-1.433l-.381-.225-3.748.892.933-3.661-.249-.398A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            واتساب
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3 text-sm font-semibold text-gray-700">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-blue-600">الرئيسية</a>
            <a href="#years" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-blue-600">السنوات الدراسية</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-blue-600">الاشتراكات</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-blue-600">تواصل</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="py-2 text-green-600 font-bold">تواصل عبر واتساب</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="hero-gradient text-white pt-28 pb-20 px-4 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-2 text-sm font-semibold mb-6 animate-fadeInUp">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse inline-block" />
            منصة تعليمية متكاملة
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            منصة{' '}
            <span className="relative">
              <span className="text-yellow-300">مستر ممدوح خميس</span>
              <svg className="absolute -bottom-2 right-0 left-0 w-full" viewBox="0 0 300 12" fill="none"><path d="M4 8 Q150 2 296 8" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/></svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            تعلم الرياضيات من أولى إعدادي حتى الثانوية العامة
            <br />
            بطريقة سهلة واحترافية
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <a
              href="#years"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-gray-900 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              ابدأ التعلم الآن
              <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 hover:bg-white/25 border border-white/30 text-white rounded-2xl font-bold text-lg transition-all"
            >
              خطط الاشتراك
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { num: '6', label: 'سنوات دراسية' },
              { num: '100+', label: 'فيديو شرح' },
              { num: '1000+', label: 'طالب مستفيد' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-black text-yellow-300">{s.num}</p>
                <p className="text-sm text-blue-200 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Years */}
      <section id="years" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">السنوات الدراسية</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">اختر سنتك الدراسية</h2>
            <p className="text-gray-500 max-w-xl mx-auto">محتوى متكامل لجميع المراحل الدراسية من الإعدادية حتى الثانوية</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-2 mb-10">
            {[
              { key: 'all', label: 'الكل' },
              { key: 'prep', label: 'المرحلة الإعدادية' },
              { key: 'secondary', label: 'المرحلة الثانوية' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${activeTab === tab.key ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {filteredYears.map((year) => (
              <div
                key={year.id}
                className="card-hover bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${year.color} p-6 text-center`}>
                  <span className="text-5xl">{year.emoji}</span>
                </div>
                <div className="p-4 text-center">
                  <p className="font-black text-gray-900 text-lg">{year.name}</p>
                  <p className="text-sm text-gray-500 mt-1">المرحلة {year.level}</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-sm font-bold transition-colors"
                  >
                    اشترك الآن
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">مميزات المنصة</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">لماذا تختار منصتنا؟</h2>
            <p className="text-gray-500 max-w-xl mx-auto">كل ما تحتاجه لتحقيق التفوق في الرياضيات في مكان واحد</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="card-hover bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 text-center">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">خطط الاشتراك</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">اختر الخطة المناسبة لك</h2>
            <p className="text-gray-500 max-w-xl mx-auto">أسعار في متناول الجميع مع محتوى احترافي متكامل</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Monthly Plan */}
            <div className="card-hover bg-white rounded-2xl border-2 border-gray-200 p-8 flex flex-col shadow-sm">
              <div className="mb-6">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">شهري</span>
                <h3 className="text-2xl font-black text-gray-900 mt-3">اشتراك شهري</h3>
                <p className="text-gray-500 text-sm mt-1">مشاهدة فيديوهات الشهر + الواجبات</p>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-black text-gray-900">99</span>
                <span className="text-xl font-bold text-gray-500">جنيه</span>
                <span className="text-gray-400 text-sm mr-1">/ شهر</span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  'فيديوهات شرح شهرية',
                  'واجبات تفاعلية',
                  'تواصل مع المدرس',
                  'تجديد شهري',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-3 bg-gray-900 hover:bg-gray-700 text-white rounded-xl font-bold transition-colors"
              >
                اشترك الآن
              </a>
            </div>

            {/* Full Course */}
            <div className="card-hover bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 flex flex-col shadow-xl relative overflow-hidden">
              <div className="absolute top-4 left-4">
                <span className="bg-yellow-400 text-gray-900 text-xs font-black px-3 py-1 rounded-full">الأفضل قيمة</span>
              </div>
              <div className="mb-6 mt-4">
                <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">مدى الحياة</span>
                <h3 className="text-2xl font-black text-white mt-3">الكورس الكامل</h3>
                <p className="text-blue-200 text-sm mt-1">فتح الكورس بالكامل مدى الحياة</p>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-black text-white">399</span>
                <span className="text-xl font-bold text-blue-200">جنيه</span>
                <span className="text-blue-300 text-sm mr-1">/ مرة واحدة</span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  'كل فيديوهات الكورس',
                  'امتحانات وواجبات كاملة',
                  'ملازم PDF',
                  'وصول مدى الحياة',
                  'تحديثات مجانية',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white">
                    <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-yellow-300 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 rounded-xl font-black transition-colors shadow"
              >
                اشترك الآن
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">تواصل معنا</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">نحن هنا لمساعدتك</h2>
          <p className="text-gray-500 mb-10">تواصل معنا لأي استفسار عن الاشتراك أو المحتوى الدراسي</p>

          <div className="grid sm:grid-cols-2 gap-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover flex flex-col items-center gap-3 p-8 bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-9 h-9 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.525 5.847L0 24l6.31-1.501A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.942 0-3.76-.522-5.321-1.433l-.381-.225-3.748.892.933-3.661-.249-.398A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              </div>
              <div>
                <p className="font-black text-gray-900 text-lg">واتساب</p>
                <p className="text-green-700 font-bold text-lg mt-1" dir="ltr">01029870109</p>
              </div>
            </a>

            <a
              href={facebookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover flex flex-col items-center gap-3 p-8 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-9 h-9 fill-white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </div>
              <div>
                <p className="font-black text-gray-900 text-lg">فيسبوك</p>
                <p className="text-blue-700 font-bold text-sm mt-1">صفحتنا الرسمية</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="hero-gradient text-white py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">م</div>
            <p className="font-black text-xl">منصة مستر ممدوح خميس</p>
          </div>
          <p className="text-blue-200 text-sm mb-4">تعلم الرياضيات من أولى إعدادي حتى الثانوية العامة</p>
          <div className="flex justify-center gap-6 text-sm text-blue-200 mb-6">
            <a href="#home" className="hover:text-white transition-colors">الرئيسية</a>
            <a href="#years" className="hover:text-white transition-colors">السنوات الدراسية</a>
            <a href="#pricing" className="hover:text-white transition-colors">الاشتراكات</a>
            <a href="#contact" className="hover:text-white transition-colors">تواصل</a>
          </div>
          <p className="text-blue-300 text-xs">&copy; 2026 منصة مستر ممدوح خميس. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  )
}
