# GlamUp - Professional Makeup E-Commerce Website

A complete, professional makeup e-commerce website with shopping cart, payment system, reviews, and blog functionality.

## Features

✨ **Complete E-Commerce Functionality**
- Shopping cart with add/remove items
- Checkout system with payment options
- Order management with MongoDB storage

💄 **Product Catalog**
- Uniform product image sizes for professional appearance
- Responsive product grid
- Add to cart functionality

⭐ **Customer Reviews**
- Submit and view customer reviews
- Star rating system
- MongoDB storage for reviews

📝 **Blog Section**
- Beauty tips and tutorials
- Blog post management
- Individual blog post pages

🎨 **Professional Design**
- Modern, attractive UI
- Responsive design for all devices
- Smooth animations and transitions
- Consistent styling throughout

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB running locally (or MongoDB Atlas connection string)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start MongoDB**
   - Make sure MongoDB is running on `localhost:27017`
   - Or update the connection string in `server.js` if using MongoDB Atlas

3. **Start the Server**
   ```bash
   node server.js
   ```

4. **Access the Website**
   - Open your browser and go to: `http://localhost:3000`

## Project Structure

```
├── index.html          # Home page with products and reviews
├── about.html          # About us page
├── contact.html        # Contact page
├── blog.html           # Blog listing and detail page
├── styles.css          # All styling and responsive design
├── script.js           # Cart, reviews, and blog functionality
├── server.js           # Express server with MongoDB integration
├── package.json        # Dependencies
└── images/             # Product and banner images
```

## MongoDB Collections

The application uses the following MongoDB collections:
- `contacts` - Contact form submissions
- `reviews` - Customer reviews
- `blog` - Blog posts
- `orders` - Customer orders

## Features in Detail

### Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- View cart total
- Persistent cart (localStorage)

### Checkout System
- Customer information form
- Shipping address
- Payment method selection
- Order confirmation with order ID
- Order storage in MongoDB

### Reviews System
- Submit reviews with rating
- View all customer reviews
- Star rating display
- Review date tracking

### Blog
- Pre-loaded sample blog posts
- Individual blog post pages
- Responsive blog grid
- Easy to add new posts via API

## API Endpoints

- `POST /contact` - Submit contact form
- `GET /api/reviews` - Get all reviews
- `POST /api/reviews` - Submit a review
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single blog post
- `POST /api/orders` - Place an order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:orderId` - Get order by ID

## Customization

### Adding Products
Edit `index.html` and add product cards in the products section following the existing format.

### Adding Blog Posts
Use the API endpoint `POST /api/blog` or directly insert into MongoDB `blog` collection.

### Styling
All styles are in `styles.css`. The color scheme uses:
- Primary: `#d63384` (Pink)
- Background: `#fff5f8` (Light Pink)
- Accent: `#fff0f6` (Very Light Pink)

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Fonts**: Google Fonts (Poppins)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 GlamUp | All Rights Reserved

