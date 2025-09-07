# Food Ordering App 🍔

A React.js application inspired by Swiggy/Zomato that allows users to browse restaurants, view menus, and add/remove items from the cart.

## 🚀 Features
- Developed a React.js food ordering application inspired by Swiggy/Zomato.  
- Implemented restaurant listing and menu fetching using Swiggy’s live API.  
- Used React hooks (`useState`, `useEffect`, `useContext`) and custom hooks for state and data management.  
- Designed a responsive UI using **Tailwind CSS** with shimmer effects for loading states.  
- Integrated Redux for cart state management with add/remove item functionality.  
- Built reusable components like `RestaurantCard`, `RestaurantMenu`, `ItemList`, and accordion-style categories.  
- Enabled user experience features such as sorting, search, “Promoted” labels, and cost/delivery info display.  

## 🛠️ Tech Stack
- **Frontend:** React.js, Tailwind CSS  
- **State Management:** Redux Toolkit, React Context  
- **API:** Swiggy’s live API  
- **Icons & Styling:** React Icons, Shimmer UI  

## 📂 File Structure
Food App/                       (project root)
│
├─ index.html
├─ package.json
├─ README.md
├─ tailwind.config.js
├─ postcss.config.js
├─ .gitignore
│
├─ src/
│  ├─ index.js
│  ├─ App.js
│  ├─ index.css
│  │
│  ├─ components/      (16 files)
│  │   ├─ About.js
│  │   ├─ Body.js
│  │   ├─ Cart.js
│  │   ├─ Contact.js
│  │   ├─ Error.js
│  │   ├─ Grocery.js
│  │   ├─ Header.js
│  │   ├─ ItemList.js
│  │   ├─ Loader.js
│  │   ├─ RestaurantCard.js
│  │   ├─ RestaurantCategory.js
│  │   ├─ RestaurantMenu.js
│  │   ├─ Shimmer.js
│  │   ├─ ShimmerMenu.js
│  │   ├─ User.js
│  │   └─ UserClass.js
│  │
│  ├─ utils/
│  │   ├─ appStore.js
│  │   ├─ cartSlice.js
│  │   ├─ constants.js
│  │   ├─ useOnlineStatus.js
│  │   ├─ useRestaurantMenu.js
│  │   └─ UserContext.js
│  │
│  
│
└─ node_modules/
