export const crops = [
  { id: 1, name: "Tomatoes", price: 20, quantity: "500kg", district: "Guntur", state: "Andhra Pradesh", farmer: "Ravi Kumar", status: "available" },
  { id: 2, name: "Paddy", price: 15, quantity: "1000kg", district: "Warangal", state: "Telangana", farmer: "Suresh Reddy", status: "available" },
  { id: 3, name: "Chillies", price: 45, quantity: "200kg", district: "Khammam", state: "Telangana", farmer: "Lakshmi Devi", status: "available" },
  { id: 4, name: "Cotton", price: 60, quantity: "800kg", district: "Kurnool", state: "Andhra Pradesh", farmer: "Venkat Rao", status: "available" }
]

export const users = [
  { id: 1, name: "Ravi Kumar", role: "farmer", district: "Guntur", phone: "9876543210" },
  { id: 2, name: "Priya Stores", role: "buyer", district: "Hyderabad", phone: "9876543211" },
  { id: 3, name: "Cold Star Warehouse", role: "warehouse", district: "Warangal", phone: "9876543212" }
]

export const orders = [
  { id: 1, crop: "Tomatoes", buyer: "Priya Stores", farmer: "Ravi Kumar", amount: 10000, status: "in transit" },
  { id: 2, crop: "Paddy", buyer: "Priya Stores", farmer: "Suresh Reddy", amount: 15000, status: "pending" }
]

export const warehouses = [
  { id: 1, name: "Cold Star Warehouse", district: "Warangal", state: "Telangana", capacity: "5000kg", available: "3000kg" },
  { id: 2, name: "Agri Store", district: "Guntur", state: "Andhra Pradesh", capacity: "8000kg", available: "6000kg" }
]

export const districts = {
  "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal Rural", "Warangal Urban", "Yadadri Bhuvanagiri"],
  "Andhra Pradesh": ["Alluri Sitharama Raju", "Anakapalli", "Anantapur", "Annamayya", "Bapatla", "Chittoor", "East Godavari", "Eluru", "Guntur", "Kakinada", "Konaseema", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Prakasam", "Sri Balaji", "Sri Sathya Sai", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa", "Nellore"]
}