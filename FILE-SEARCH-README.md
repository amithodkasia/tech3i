# File Search Tool - Upload & Search Project

A modern, user-friendly web application that allows you to upload text files and search within their contents.

## 🎯 Project Overview

This project enables users to:
- **Upload files** (text-based files like .txt, .md, .csv, .json, .js, .html, .css, etc.)
- **Search within files** using various search options
- **View results** with highlighted matches and line numbers
- **Preview file content** while searching

## ✨ Features

### 📤 File Upload
- Drag-and-drop or click to upload files
- Supports multiple file types (.txt, .md, .csv, .json, .js, .html, .css, .py, .java, .cpp, .c, .xml, .log)
- File size validation (max 10MB)
- Displays file name and size
- Easy file removal

### 🔍 Advanced Search
- **Real-time search** as you type
- **Case-sensitive search** option
- **Whole word matching** option
- **Regex mode** for pattern matching
- Search results with line numbers
- Match highlighting in results
- Context display (surrounding lines)

### 📊 Results Display
- Line-by-line results with match counts
- Highlighted search terms
- Expandable/collapsible results
- Expand all / Collapse all functionality
- Match statistics (total matches, lines with matches)

### 👁️ File Preview
- Full file content preview
- Collapsible preview section
- Syntax-friendly display
- Scrollable content

## 📁 File Structure

```
property-website/
├── file-search.html      # Main HTML file
├── file-search.css       # Styling and design
├── file-search.js        # JavaScript functionality
└── FILE-SEARCH-README.md # This documentation
```

## 🚀 How to Use

1. **Open the application**
   - Open `file-search.html` in your web browser
   - No server required - works directly in the browser!

2. **Upload a file**
   - Click "Choose File" button
   - Select a text-based file from your computer
   - File information will be displayed

3. **Search within the file**
   - Type your search term in the search box
   - Results appear in real-time as you type
   - Use search options for advanced matching:
     - **Case Sensitive**: Match exact case
     - **Whole Word**: Match complete words only
     - **Regex Mode**: Use regular expressions

4. **View results**
   - Click on any result to expand/collapse
   - Use "Expand All" to see all results at once
   - View file preview to see full content

5. **Clear and start over**
   - Click the X button to remove the current file
   - Upload a new file to search

## 🎨 Design Features

- **Modern UI**: Beautiful gradient background and clean design
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Animations**: Smooth transitions and hover effects
- **User-friendly**: Intuitive interface with clear instructions
- **Accessible**: Keyboard navigation and clear visual feedback

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: File handling and search logic
- **Font Awesome**: Icons
- **Google Fonts**: Poppins font family

### Key Functions

1. **File Reading**: Uses FileReader API to read text files
2. **Search Algorithm**: 
   - Line-by-line search
   - Multiple matching modes (normal, whole word, regex)
   - Case-sensitive/insensitive matching
3. **Result Highlighting**: Dynamically highlights matches in results
4. **Context Display**: Shows surrounding lines for better understanding

## 📝 Supported File Types

- `.txt` - Plain text files
- `.md` - Markdown files
- `.csv` - Comma-separated values
- `.json` - JSON data files
- `.js` - JavaScript files
- `.html` - HTML files
- `.css` - CSS stylesheets
- `.py` - Python scripts
- `.java` - Java source files
- `.cpp`, `.c` - C/C++ source files
- `.xml` - XML files
- `.log` - Log files

## ⚠️ Limitations

- Maximum file size: 10MB
- Text files only (no binary files)
- All processing happens in the browser (no server)
- Large files may take time to process

## 🎓 Learning Points

This project demonstrates:
- File upload and reading in JavaScript
- Text search algorithms
- Regular expressions
- DOM manipulation
- Event handling
- Responsive design
- User interface design

## 🔮 Future Enhancements

Possible improvements:
- Support for more file types
- Multiple file upload
- Save search history
- Export search results
- Advanced filtering options
- Search and replace functionality
- File comparison feature
- Dark mode theme

## 📱 Browser Compatibility

Works on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 💡 Tips for Best Results

1. **For exact matches**: Use "Whole Word" option
2. **For case-sensitive search**: Enable "Case Sensitive"
3. **For pattern matching**: Use "Regex Mode" with regular expressions
4. **For large files**: Be patient, search may take a moment
5. **For better context**: Use the preview section to see full file

## 🐛 Troubleshooting

**File won't upload?**
- Check file size (must be under 10MB)
- Ensure it's a text-based file
- Try a different file format

**Search not working?**
- Make sure a file is uploaded first
- Check your search term spelling
- Try different search options

**Results not showing?**
- Verify your search term exists in the file
- Try disabling search options
- Check if regex pattern is valid (in regex mode)

## 📄 License

This project is open source and available for educational purposes.

---

**Enjoy searching within your files!** 🔍✨


