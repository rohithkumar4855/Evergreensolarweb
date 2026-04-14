
const whyChooseUsData = [
  {
    id: 1,
    title: "Deep Local Expertise",
    description:
      "We understand local climate and design systems for maximum solar efficiency.",
    icon: <span>☀️</span>,
  },
  {
    id: 2,
    title: "Premium Technology",
    description:
      "We use high-efficiency solar panels and reliable inverters.",
    icon: <span>⚡</span>,
  },
  {
    id: 3,
    title: "End-to-End Execution",
    description:
      "From installation to approvals, we handle everything.",
    icon: <span>🔧</span>,
  },
  {
    id: 4,
    title: "Transparent Pricing",
    description:
      "Clear ROI and no hidden costs.",
    icon: <span>💰</span>,
  },
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Site Inspection",
    description: "We analyze your roof and energy usage.",
  },
  {
    step: "02",
    title: "System Design",
    description: "Custom solar system tailored for you.",
  },
  {
    step: "03",
    title: "Installation",
    description: "Quick and professional setup.",
  },
  {
    step: "04",
    title: "Activation",
    description: "Start generating electricity.",
  },
];
export default function EvergreenSolarSections() {
  return (
    <div className="w-full font-sans bg-[#062c24] text-white">

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">Evergreen Solar Systems?</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Smart solar solutions engineered for performance, savings, and long-term reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUsData.map((item) => (
            <div
              key={item.id}
              className="group p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300"
            >
              <div className="bg-green-500/10 group-hover:bg-green-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-green-400 transition">
                {item.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">Energy Freedom</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We simplify solar adoption into a smooth, transparent 4-step process.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-yellow-400/30"></div>

          <div className="space-y-16">
            {howItWorksSteps.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Step Card */}
                <div className="w-full md:w-1/2">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-green-500 transition">
                    <h3 className="text-xl font-bold mb-3 text-green-500">
                      {item.title}
                    </h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </div>

                {/* Step Number */}
                <div className="relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                    {item.step}
                  </div>
                </div>

                <div className="w-full md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}