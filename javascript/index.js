//default values
function defaultcreator (date,name,location,photo,description,reporter,contacts,status){
    this.name = name,
    this.description = description,
    this.location = location,
    this.date = date,
    this.photo = photo,
    this.reporter = reporter,
    this.contacts = contacts,
    this.status = status
};

const default1 = new defaultcreator("May 22, 2026","MacBook Pro 14","SAT Library","https://i.rtings.com/assets/products/FrbpL3f2/apple-macbook-pro-14-2024/design-medium.jpg?format=auto","Silver Colored Laptop with a black keyboard","Chukwuemeka Adeyemi","21/0234","Lost");
const default2 = new defaultcreator("May 20, 2026","Blue Nike Wallet","Hall 3 Ground Floor","https://static.nbastore.in/resized/500X500/790/nike-icon-air-force-1-card-wallet-whiteblue-white-6746e7b29899c.jpg?format=webp","Just your standard blue wallet with the nike symbol","Amara Okafor","09132433298","Found");
const default3 = new defaultcreator("May 19, 2026","Silver Necklace","Sports Complex","https://swnigeria.com/wp-content/uploads/2025/08/constella-necklace-mixed-cuts-cla-white-rhodium-plated-swarovski-5732249.jpg","I came across this rhinestone silver necklace which seems to be of a brand named Cartier","Funke Balogun","08193022211","Found");
const default4 = new defaultcreator("May 18, 2026","iPhone 13 (Black)","BBS Auditorium","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUJeoHPpmWv-C1Zv1IUnL1-tj3kjwvHvn5SQ&s","A brand iphone 13 with the name Willow on the Lockscreen","Tunde Afolabi","23/0991","Lost");
const default5 = new defaultcreator("May 17, 2026","Scientific Calculator","Science Block","https://i.ebayimg.com/images/g/WsQAAOSwDiZk~QYb/s-l1600.webp","A Casio fx-991MS scientific calculator","Security Office","07021313321","Found");
const default6 = new defaultcreator("May 21, 2026","Babcock Student ID","Cafeteria","images/380851e6-5cdd-4241-9327-dca4a49bae28.png","Id card with the name Estelle Darcy, Matric number 25/0106, Software Eng 100level","Estelle Darcy","08123485312","Lost");
let default_array = [default1,default2,default3,default4,default5,default6];

let storedItems = JSON.parse(localStorage.getItem('lostFoundItems'));
if(!storedItems){
    storedItems = default_array;
    localStorage.setItem('lostFoundItems',JSON.stringify(default_array));
}