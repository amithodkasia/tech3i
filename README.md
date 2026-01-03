# PropertyHub - Modern Property Website

A beautiful, responsive property listing website inspired by 99acres.com, built with modern web technologies.

## Features

### 🏠 **Property Listings**
- Beautiful property cards with high-quality images
- Detailed property information (price, location, features)
- Multiple property types (Apartments, Houses, Villas, Commercial)
- Interactive property filtering and search

### 🔍 **Advanced Search**
- Location-based search
- Property type filtering
- Price range selection
- Real-time search results

### 📱 **Responsive Design**
- Mobile-first approach
- Works perfectly on all devices
- Touch-friendly interface
- Smooth animations and transitions

### 🎨 **Modern UI/UX**
- Clean and professional design
- Intuitive navigation
- Interactive elements
- Loading animations

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Poppins)

## File Structure

```
property-website/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Getting Started

1. **Download/Clone** the files to your local machine
2. **Open** `index.html` in your web browser
3. **That's it!** The website is ready to use

## How to Use

### For Users:
1. **Browse Properties** - Scroll through featured properties
2. **Search** - Use the search bar to find properties by location, type, or price
3. **Filter** - Click filter buttons to view specific property types
4. **View Details** - Click "View Details" to see full property information
5. **Contact** - Use contact forms to get in touch with agents

### For Developers:
1. **Customize Properties** - Edit the `properties` array in `script.js`
2. **Modify Styling** - Update `styles.css` for different colors/themes
3. **Add Features** - Extend functionality in `script.js`

## Key Sections

### 🏡 **Hero Section**
- Eye-catching banner with search functionality
- Multiple search criteria (location, type, price)
- Call-to-action buttons

### 🏘️ **Properties Section**
- Grid layout of property cards
- Filter buttons for different property types
- Interactive property details modal

### 📞 **Contact Section**
- Contact information display
- Contact form for inquiries
- Multiple contact methods

### 📱 **Mobile Features**
- Hamburger menu for mobile navigation
- Touch-optimized interface
- Responsive grid layouts

## Customization

### Adding New Properties:
```javascript
// Add to the properties array in script.js
{
    id: 7,
    title: "Your Property Title",
    location: "City, State",
    price: "₹X Cr",
    type: "apartment", // apartment, house, villa, commercial
    image: "image-url",
    features: {
        bedrooms: 3,
        bathrooms: 2,
        area: "1200 sq ft"
    },
    description: "Property description"
}
```

### Changing Colors:
```css
/* Update CSS variables in styles.css */
:root {
    --primary-color: #2563eb;
    --secondary-color: #1d4ed8;
    --text-color: #1f2937;
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Features

- Optimized images
- Smooth animations
- Fast loading times
- Mobile-optimized
- SEO-friendly structure

## Future Enhancements

- Backend integration
- User authentication
- Property comparison
- Virtual tours
- Map integration
- Advanced filters
- Property favorites
- Email notifications

## Support

For any questions or support, contact:
- Email: info@propertyhub.com
- Phone: +91 98765 43210

## License

This project is open source and available under the MIT License.

---

**PropertyHub** - Your trusted partner in finding the perfect property! 🏠✨
