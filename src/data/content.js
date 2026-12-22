// All page copy lives here, so text can change without touching the components.
import restaurants from '../assets/illustrations/Frame 33.svg';
import grocery from '../assets/illustrations/Frame 34.svg';
import ecommerce from '../assets/illustrations/Frame 37.svg';
import pharmacy from '../assets/illustrations/Frame 35.svg';
import gift from '../assets/illustrations/Frame 38.svg';
import onDemand from '../assets/illustrations/Layer_1.svg';
import tracking from '../assets/illustrations/Group.svg';
import shifts from '../assets/illustrations/Efficient Shift-Based Deliveries 2.svg';
import vehicles from '../assets/illustrations/Layer_1 (1).svg';
import payments from '../assets/illustrations/Frame 486.svg';
import assistance from '../assets/illustrations/Layer_1 (2).svg';
import electricVan from '../assets/illustrations/Frame.svg';
import scooter from '../assets/illustrations/Home (1).svg';
import bicycle from '../assets/illustrations/Layer_1 (3).svg';
import blog1 from '../assets/illustrations/blog-1.svg';
import blog2 from '../assets/illustrations/blog-2.svg';
import blog3 from '../assets/illustrations/Frame 483.svg';
import blog4 from '../assets/illustrations/Image Placeholder.svg';
import avatar1 from '../assets/illustrations/avatar-1.svg';
import avatar2 from '../assets/illustrations/avatar-2.svg';
import avatar3 from '../assets/illustrations/avatar-3.svg';

export const businessSolutions = ['Restaurants', 'Grocery', 'Pharmacy & Meds', 'Gifts', 'E-Commerce', 'More...'];

export const navLinks = [
  { label: 'Individual', href: '#services' },
  { label: 'Become A Courier', href: '#sustainability' },
  { label: 'About US', href: '#app' },
  { label: 'Contact US', href: '#contact' },
];

// `fullCard` artwork already includes the card background and label.
export const categories = [
  { label: 'Restaurants', icon: restaurants, fullCard: true },
  { label: 'Grocery', icon: grocery, fullCard: true },
  { label: 'E-Commerce', icon: ecommerce, fullCard: true },
  { label: 'Pharmacy & Meds', icon: pharmacy, fullCard: true },
  { label: 'Gift', icon: gift, fullCard: true },
];

export const stats = [
  { value: '40K+', label: 'Deliveries per month' },
  { value: '99.9%', label: 'Successful Deliveries' },
  { value: '24/7', label: 'Availability' },
  { value: '25 min', label: 'Average Delivery Time' },
];

// `width` is the artwork width in the 1920px Figma frame.
export const services = [
  {
    title: 'On-Demand Delivery Solutions for Everyone',
    text: 'Whether it’s a small parcel or a substantial consignment, Rapidmate redefines delivery by offering seamless and accessible solutions for both individuals and businesses. Rely on us to manage your logistics with unmatched precision, speed, and reliability.',
    image: onDemand, width: 583, accent: true,
  },
  {
    title: 'Track Your Orders in Real-Time',
    text: 'Retain full control with our real-time order tracking, delivering exact, instant updates on your order’s location and status. From pickup to drop-off, effortlessly track every moment of your order’s journey.',
    image: tracking, width: 783,
  },
  {
    title: 'Efficient Shift-Based Deliveries',
    text: 'Rapidmate offers efficient, shift-based deliveries that are highly flexible to accommodate your scheduling needs. Whether by day or within specific time slots, we ensure that our delivery personnel are available to meet your demands, providing seamless service that keeps your operations running smoothly and your customers satisfied.',
    image: shifts, width: 676, accent: true,
  },
  {
    title: 'Choose Your Delivery Vehicle',
    text: 'Choose Rapidmate’s flexible delivery vehicle service to meet the unique needs of your business and individuals. Whether you need a compact vehicle for small parcels or a larger truck for bulk deliveries, we offer a range of vehicles to ensure your goods are delivered swiftly and securely.',
    image: vehicles, width: 891,
  },
  {
    title: 'Secure Payments & Effortless Booking',
    text: 'Booking your deliveries has never been easier. Rapidmate’s intuitive platform combines convenience with security, offering hassle-free payment options and a seamless booking experience from start to finish.',
    image: payments, width: 475,
  },
  {
    title: 'Specialized Vehicle Assistance',
    text: 'Rapidmate delivers premium, specialized vehicle assistance with swift and reliable towing solutions tailored to your needs. Whether you’re dealing with an unexpected breakdown or require urgent transport, our fleet of state-of-the-art, fully-equipped vehicles ensures seamless, secure service. We focus on minimizing downtime and getting you back on the road quickly, so you can continue with your day worry-free. Available 24/7, we provide reliable assistance for both personal and business requirements.',
    image: assistance, width: 788, accent: true,
  },
];

export const fleet = [
  {
    title: 'Route Optimization',
    text: 'Harnessing cutting-edge technology, we ensure every route is carefully planned for maximum efficiency. With our 100% electric delivery vehicles, we reduce fuel consumption and delivery time, making your business operations smoother and faster.',
    image: electricVan, width: 451,
  },
  {
    title: 'E Scooter',
    text: 'Rapidmate’s eco-friendly fleet includes cutting-edge e-scooters, designed to offer a sustainable and efficient transportation solution for urban mobility. Powered by clean energy, our e-scooters provide a fast, cost-effective, and environmentally conscious alternative for short-distance travel, helping businesses reduce their carbon footprint while enhancing operational efficiency.',
    image: scooter, width: 268,
  },
  {
    title: 'Electric & Hybrid Vehicles',
    text: 'Step into the future of eco-conscious logistics with our advanced electric and hybrid vehicle fleet. Designed to minimize environmental impact, these vehicles deliver excellence while significantly reducing carbon emissions.',
    image: bicycle, width: 241,
  },
];

export const featuredPost = {
  category: 'DEVELOPMENT',
  date: '16 March 2023',
  title: 'Rapidmates’s New Driver Mobile App is Changing the Game!',
  text: 'Rapidmate’s new driver mobile app is revolutionizing the way drivers manage deliveries. With real-time updates, easy navigation, and optimized routes, the app ensures faster and more efficient service. Drivers can now track earnings, access support, and manage their schedules seamlessly—all from the palm of their hand. Experience the future of delivery logistics with Rapidmate’s game-changing app!',
  image: blog1,
};

export const posts = [
  {
    category: 'Sports',
    date: '10 March 2023',
    title: 'Transforming Logistics: How Rapidmate Revolutionizing Delivery Experiences',
    text: 'Rapidmate is reshaping the logistics landscape with its innovative delivery solutions. By combining advanced technology with customer-centric services, we’re setting new standards for speed, reliability, and efficiency. From real-time tracking to flexible scheduling, our platform empowers businesses to elevate their delivery operations. Discover how Rapidmate is revolutionizing delivery experiences for a smarter, faster, and more connected world.',
    image: blog2,
  },
  {
    category: 'DEVELOPMENT',
    date: '11 March 2023',
    title: 'Rapidmate is Doing Delivery Tech Differently: How We’re Building the Future of Logistics',
    text: 'Rapidmate is redefining delivery technology by blending innovation with practicality to create a seamless logistics experience. Our platform leverages cutting-edge tools like real-time tracking, AI-driven optimization, and tailored solutions for businesses of all sizes. We prioritize efficiency, sustainability, and customer satisfaction to stay ahead in the ever-evolving logistics industry. Discover how Rapidmate is shaping the future of delivery with smarter, faster, and more reliable solutions.',
    image: blog3,
  },
  {
    category: 'Travel',
    date: '13 March 2023',
    title: 'How AI Companies Will Win the Delivery Business',
    text: 'AI is reshaping the delivery business, enabling companies to streamline operations, enhance customer experiences, and reduce costs. From predictive analytics for demand forecasting to route optimization and real-time tracking, AI-powered tools are driving efficiency at every stage. Businesses adopting these technologies gain a competitive edge, delivering faster and more reliably than ever. Explore how AI companies are set to dominate the future of logistics with smarter, data-driven solutions.',
    image: blog4,
  },
];

export const testimonials = [
  {
    name: 'James Pattinson', rating: 4, avatar: avatar1,
    quote: 'Lobortis leo pretium facilisis amet nisl at nec. Scelerisque risus tortor donec ipsum consequat semper consequat adipiscing ultrices.',
  },
  {
    name: 'Greg Stuart', rating: 5, avatar: avatar2,
    quote: 'Vestibulum, cum nam non amet consectetur morbi aenean condimentum eget. Ultricies integer nunc neque accumsan laoreet. Viverra nibh ultrices.',
  },
  {
    name: 'Trevor Mitchell', rating: 3, avatar: avatar3,
    quote: 'Ut tristique viverra sed porttitor senectus. A facilisis metus pretium ut habitant lorem. Velit vel bibendum eget aliquet sem nec, id sed. Tincidunt.',
  },
];

export const footerColumns = [
  { title: 'Business Solutions', links: businessSolutions.map((label) => ({ label, href: '#services' })) },
  {
    title: 'Individual',
    links: ['Book Delivery', 'Customized Schedule Delivery', 'Vehicle Assistance', 'Packers & Movers'].map((label) => ({ label, href: '#services' })),
  },
  {
    title: 'Company',
    links: [
      { label: 'Become A Courier', href: '#sustainability' },
      { label: 'Our Services', href: '#services' },
      { label: 'About US', href: '#app' },
      { label: 'Contact US', href: '#contact' },
    ],
  },
];
