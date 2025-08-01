import React from "react";

const testimonials = [
  {
    quote:
      "SurfAds transformed our guest Wi-Fi from a cost centre into a revenue stream. Guests stay connected, and we earn from every impression – it’s a win-win!",
    author: "Mr. Tunde Ajayi",
    role: "General Manager, Heritage Hotel, Lagos",
  },
  {
    quote:
      "Waiting for my flight used to feel like lost time, but with SurfAds, I enjoyed fast, free Wi-Fi and even discovered a great local tour deal right from the login page. It’s smart, convenient, and made my airport experience much better.",
    author: "Ifeanyi Okoro",
    role: "Frequent Flyer, Port Harcourt International Airport",
  },
  {
    quote:
      "SurfAds gave us real-time campaign control. We’ve run geo-targeted promos within our mall and saw a 28% uptick in foot traffic to featured stores in just one month.",
    author: "Mr. Kelvin Otobo",
    role: "Marketing Manager, Cloud Mega Mall, Benin",
  },
  {
    quote:
      "Parents now enjoy fast, free Wi-Fi during school visits, and we monetise the access through local business ads. It’s a smart model that supports our digital drive.",
    author: "Mrs. Florence Adeyemi",
    role: "Head of Admin, Royal Polytechnic, Ibadan",
  },
  {
    quote:
      "SurfAds helps us showcase our in-house services directly to guests. From restaurant menus to spa promos, the captive portal engagement is unmatched.",
    author: "Ms. Zainab Musa",
    role: "Guest Relations Manager, Blue Haven Resort, Kano",
  },
  {
    quote:
      "We gained insights into visitor behaviour we never had before. SurfAds analytics helped us tailor promotions better, and vendors are eager to advertise through us now.",
    author: "Mr. Chukwuma Okafor",
    role: "Operations Lead, RiverWalk Shopping Complex, Port Harcourt",
  },
];

const TestimonialSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-16">
        What Our Partners Say
      </h2>
      <div className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl p-6 flex flex-col justify-between h-full"
          >
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              "{t.quote}"
            </p>
            <div>
              <h4 className="text-lg font-semibold text-gray-900">
                {t.author}
              </h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
