export const salon = {
  name: "NOIR",
  subtitle: "UNISEX FAMILY SALON",
  tagline: "A fresh look. A better you.",

  description:
    "Everyday grooming and beauty care for everyone in your family.",

  phone: "919999999999",
  whatsapp: "919999999999",

  instagram: "https://instagram.com/",
  maps: "https://maps.google.com/",
  reviews: "https://google.com/",

  address: "Your Salon Address, Ahmedabad, Gujarat, India",

  openingHours: "10:00 AM – 9:00 PM",

  announcement: {
    enabled: true,
    text: "Welcome to NOIR — Your neighbourhood family salon.",
  },
};

export const getWhatsAppLink = (message = "Hello! I would like to know more about your salon services.") => {
  return `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(message)}`;
};