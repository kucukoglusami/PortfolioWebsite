"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="hakkimda" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-2">Hakkımda</h2>
          <div className="w-12 h-0.5 bg-accent mb-8" />

          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Merhaba, ben Sami. Yazılım dünyasında özellikle backend
              geliştirme, Linux ekosistemi ve self-hosted altyapılar üzerine
              yoğunlaşıyorum. Bir sistemin sadece çalışmasını değil, verimli,
              sürdürülebilir ve temiz bir şekilde çalışmasını önemsiyorum.
            </p>
            <p>
              Docker ile konteynerize edilmiş servisler tasarlamak, otomasyon
              scriptleri yazmak ve sunucu altyapılarını optimize etmek günlük
              rutinimin bir parçası. Python ve FastAPI ile performans odaklı
              API&apos;ler geliştirirken, her katmanda temiz mimari prensiplerini
              uygulamaya özen gösteriyorum.
            </p>
            <p>
              Projelerimde gereksiz karmaşıklıktan kaçınır, doğru araçları doğru
              yerde kullanmayı tercih ederim. Açık kaynak dünyasını takip eder,
              kendi sunucularımda self-hosted çözümler barındırarak hem
              öğrenmeye hem de üretmeye devam ederim.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
