export const business = {
  name: 'Lalwani Gaming Solution',
  hindiName: 'लालवानी गेमिंग समाधान',
  category: 'Video Game Store & Gaming Zone',
  rating: '4.9',
  reviewCount: '560',
  phone: '+91 97824 60312',
  phoneLink: '+919782460312',
  whatsappLink: '919782460312',
  address: '203, Gandhi Nagar, Samta Nagar, Bikaner, Rajasthan 334001, India',
  hours: 'Daily · Closes at 10 PM',
  hoursNote: 'Opening time to be confirmed with the owner.',
  services: ['In-store shopping', 'Kerbside pickup', 'Delivery'],
  // Add verified profiles here when the owner confirms the official links.
  instagramUrl: '',
  googleReviewsUrl: '',
}

export const whatsappUrl = (message) =>
  `https://wa.me/${business.whatsappLink}?text=${encodeURIComponent(message)}`

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.address)}`
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`
