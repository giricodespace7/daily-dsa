// Practical Assignment – Myntra App Logic Questions

// 1. Order Value Category
const orderAmount = 500;
function getOrderValueCategory(orderAmount) {
  if (orderAmount > 0 && orderAmount <= 1500) return "Small Order";
  else if (orderAmount >= 1500 && orderAmount < 5000) return "Medium order";
  else return " Larger order";
}
console.log(getOrderValueCategory(orderAmount)); //small
//console.log(getOrderValueCategory(4500));//Medium
//console.log(getOrderValueCategory(10000));// large

// 2. Product Stock Check

const stockQuantity = 789;
function checkProductStock(stockQuantity) {
  if (stockQuantity > 0) return "Product Available";
  else return "Out of Stock";
}
console.log(checkProductStock(stockQuantity));
console.log(checkProductStock(0));
console.log(checkProductStock(-1));

// 3. Free Delivery Check

const amount = 1200;
function isEligibleForFreeDelivery(amount) {
  // using ternary operator
  // condition ? true : false
  return amount >= 900 ? "Free Delivery" : "Delivery chages Apply";
}
console.log(isEligibleForFreeDelivery(amount));
console.log(isEligibleForFreeDelivery(500));

// 4. Product Rating Level

const rating = 4;
function getProductRatingLevel(rating) {
  if (rating >= 4) return "Excellent Product";
  else if (rating >= 3) return "Average Product";
  else return " poor product";
}
console.log(getProductRatingLevel(rating));
// console.log(getProductRatingLevel(3));
// console.log(getProductRatingLevel(2.3));

// 5. Return Policy Check
const daysAfterDelivery = 7;
function isReturnAllowed(daysAfterDelivery) {
  // using ternary operator
  // condition ? true : false
  return daysAfterDelivery <= 7 ? "Return Allowed" : "Return Not Allowed";
}
console.log(isReturnAllowed(daysAfterDelivery));
console.log(isReturnAllowed(10));

// 6. Cart Item Limit

const cartItems = 6;
function checkCartItemLimit(cartItems) {
  // using ternary operator
  // condition ? true : false
  return cartItems <= 10 ? "Item added to cart" : "cart limit reached";
}
console.log(checkCartItemLimit(cartItems));
console.log(checkCartItemLimit(12));

// 7. Wishlist Limit

const wishListCount = 20;
function checkWishlistLimit(wishListCount) {
  // using ternary operator
  return wishListCount <= 30
    ? "Product Added to Wishlist"
    : "Wishlist Limit Reached";
}
console.log(checkWishlistLimit(wishListCount));
console.log(checkWishlistLimit(60));

// 8. Discount Check
const purchaseAmount = 800;
function checkDiscountEligibility(purchaseAmount) {
  // using ternary operator
  return purchaseAmount >= 3500 ? "Discount Applied" : "No Discount";
}

console.log(checkDiscountEligibility(purchaseAmount));
console.log(checkDiscountEligibility(5000));

// 9. Delivery Type
const city = "Kadapa";
function getDeliveryType(city) {
  // using ternary operator
  return city === "Kadapa"
    ? "Express Delivery Available"
    : "Standard Delivery Only";
}
console.log(getDeliveryType(city));
console.log(getDeliveryType("Hyderabad"));

// 10. User Login Check

const userName = "Giri";
const password = "Giri@123";
function isUserLoggedIn(userName,password) {
    // using ternary operator
  return userName === "Giri" && password === "Giri@123"
    ? "Login Successful"
    : "Invalid Details";
}
console.log(isUserLoggedIn(userName,password));
console.log(isUserLoggedIn("Hari","password"));


// User Login Check
//
