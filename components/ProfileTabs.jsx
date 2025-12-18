"use client";
import { useState } from "react";

const tabs = [
  "Publication Details",
  "Awards And Achievements",
  "Workshops / Seminars",
  "Work Experience",
];

export default function ProfileTabs() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="bg-yellow-100 py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl p-6 sm:p-10">
        {/* Tabs Header */}
        <div className="flex items-center justify-between mb-8">
          <button className="text-xl">‹</button>

          <div className="flex gap-2 flex-wrap justify-center">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActiveTab(index)}
                className={`px-3 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium transition
                  ${
                    activeTab === index
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button className="text-xl">›</button>
        </div>

        {/* Content */}
        <div className="max-h-[260px] md:max-h-[420px] overflow-y-auto pr-4">
          <h2 className="text-2xl font-serif mb-6">HONORS / AWARDS</h2>

          <ol className="list-decimal ml-6 space-y-3 text-gray-700 text-sm leading-relaxed">
            <li>
              University Research Fellowship Award (2002) From University of
              Madras, Chennai.
            </li>
            <li>
              Senior Research Fellowship Award (2003 & 2004) From Council Of
              Scientific And Industrial Research (CSIR), Government Of India,
              New Delhi, India
            </li>
            <li>
              Post-Doctoral Fellowship (2005) From The Department Of Physiology
              & Biophysics, University Of Calgary, Calgary, AB. Canada
            </li>
            <li>
              Best Post-Doctoral Trainee Award (2006) From The Department Of
              Physiology & Biophysics, University Of Calgary, Calgary, AB.
              Canada
            </li>
            <li>
              Travel Award (2007) From Canadian Institute Of Health Research
              (CIHR)
            </li>
            <li>
              Post-Doctoral Fellowship Award (2007 & 2008) From CIHR – TPGCDH,
              University Of Calgary, Calgary, AB. Canada
            </li>
            <li>
              Child Health Research Travel Grant (2008) From ICMH And Alberta
              Children’s Hospital (ACH), Canada
            </li>
            <li>
              Bechtel Estate Best Post-Doctoral Fellow Award (2009) From ICMH,
              University Of Calgary, Canada
            </li>
            <li>
              Dr. APJ Abdul Kalam Best Teacher Award (2023) From Chettinad
              Academy Of Research & Education, Chennai, India
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
