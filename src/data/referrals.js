const services = [
  "Amazon",
  "Flipkart",
  "Myntra",
  "Swiggy",
  "Zomato",
  "Netflix",
  "Spotify",
  "Adobe",
  "Canva",
  "Hotstar",
];

const names = [
  "Aarav Sharma",
  "Ananya Gupta",
  "Rohan Kumar",
  "Priya Singh",
  "Rahul Verma",
  "Sneha Patel",
  "Vikram Reddy",
  "Neha Joshi",
  "Arjun Mehta",
  "Pooja Nair",
  "Aditya Rao",
  "Meera Das",
  "Karan Kapoor",
  "Ishita Roy",
  "Aman Yadav",
  "Divya Jain",
  "Harsh Sharma",
  "Kavya Reddy",
  "Nikhil Mishra",
  "Simran Kaur",
];

const statuses = [
  "Pending",
  "Successful",
  "Rejected",
];

const referrals = [];

for (let i = 1; i <= 50; i++) {
  referrals.push({
    id: i,

    name:
      names[Math.floor(Math.random() * names.length)],

    service:
      services[Math.floor(Math.random() * services.length)],

    date: `2025-06-${String((i % 28) + 1).padStart(2, "0")}`,

    profit:
      Math.floor(Math.random() * 9000) + 1000,

    referralCode: `REF${1000 + i}`,

    referralLink: `https://refer.app/invite/${1000 + i}`,

    email: `user${i}@gmail.com`,

    phone: `98765${String(10000 + i).slice(1)}`,

    status:
      statuses[Math.floor(Math.random() * statuses.length)],
  });
}

export default referrals;