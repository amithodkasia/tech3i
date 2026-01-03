// Global variables
let fileContent = '';
let fileLines = [];
let searchResults = [];
let isPreviewExpanded = true;

// DOM Elements
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const searchSection = document.getElementById('searchSection');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const caseSensitive = document.getElementById('caseSensitive');
const wholeWord = document.getElementById('wholeWord');
const regexMode = document.getElementById('regexMode');
const searchStats = document.getElementById('searchStats');
const matchCount = document.getElementById('matchCount');
const resultsSection = document.getElementById('resultsSection');
const resultsContainer = document.getElementById('resultsContainer');
const expandAllBtn = document.getElementById('expandAllBtn');
const previewSection = document.getElementById('previewSection');
const previewContent = document.getElementById('previewContent');
const togglePreviewBtn = document.getElementById('togglePreviewBtn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // File input change
    fileInput.addEventListener('change', handleFileUpload);
    
    // Search input
    searchInput.addEventListener('input', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Clear search button
    clearSearchBtn.addEventListener('click', function() {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        performSearch();
    });
    
    // Search options
    [caseSensitive, wholeWord, regexMode].forEach(option => {
        option.addEventListener('change', performSearch);
    });
    
    // Expand all button
    expandAllBtn.addEventListener('click', toggleExpandAll);
    
    // Toggle preview
    togglePreviewBtn.addEventListener('click', togglePreview);
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    
    if (!file) {
        return;
    }
    
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
        alert('File size exceeds 10MB limit. Please choose a smaller file.');
        fileInput.value = '';
        return;
    }
    
    // Display file info
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileInfo.style.display = 'block';
    
    // Read file
    const reader = new FileReader();
    
    reader.onload = function(e) {
        fileContent = e.target.result;
        fileLines = fileContent.split('\n');
        
        // Show search section
        searchSection.style.display = 'block';
        
        // Show preview section
        previewSection.style.display = 'block';
        previewContent.textContent = fileContent;
        
        // Clear previous search
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        resultsSection.style.display = 'none';
        searchStats.style.display = 'none';
        
        // Focus on search input
        setTimeout(() => {
            searchInput.focus();
        }, 100);
    };
    
    reader.onerror = function() {
        alert('Error reading file. Please try again.');
        clearFile();
    };
    
    // Read as text
    reader.readAsText(file);
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Clear file
function clearFile() {
    fileInput.value = '';
    fileContent = '';
    fileLines = [];
    searchResults = [];
    
    fileInfo.style.display = 'none';
    searchSection.style.display = 'none';
    resultsSection.style.display = 'none';
    previewSection.style.display = 'none';
    searchStats.style.display = 'none';
}

// Perform search
function performSearch() {
    const searchTerm = searchInput.value.trim();
    
    // Show/hide clear button
    clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
    
    if (!searchTerm) {
        resultsSection.style.display = 'none';
        searchStats.style.display = 'none';
        return;
    }
    
    if (!fileContent) {
        alert('Please upload a file first.');
        return;
    }
    
    searchResults = [];
    const options = {
        caseSensitive: caseSensitive.checked,
        wholeWord: wholeWord.checked,
        regex: regexMode.checked
    };
    
    // Search through each line
    fileLines.forEach((line, lineIndex) => {
        const matches = findMatches(line, searchTerm, options, lineIndex);
        if (matches.length > 0) {
            searchResults.push({
                lineNumber: lineIndex + 1,
                line: line,
                matches: matches
            });
        }
    });
    
    // Display results
    displayResults();
    updateSearchStats();
}

// Find matches in a line
function findMatches(line, searchTerm, options, lineIndex) {
    const matches = [];
    
    if (options.regex) {
        try {
            const flags = options.caseSensitive ? 'g' : 'gi';
            const regex = new RegExp(searchTerm, flags);
            let match;
            
            while ((match = regex.exec(line)) !== null) {
                matches.push({
                    index: match.index,
                    length: match[0].length,
                    text: match[0]
                });
            }
        } catch (e) {
            // Invalid regex, return empty
            return matches;
        }
    } else {
        let searchText = line;
        let term = searchTerm;
        
        if (!options.caseSensitive) {
            searchText = searchText.toLowerCase();
            term = term.toLowerCase();
        }
        
        if (options.wholeWord) {
            const wordRegex = new RegExp(`\\b${escapeRegex(term)}\\b`, options.caseSensitive ? 'g' : 'gi');
            let match;
            while ((match = wordRegex.exec(line)) !== null) {
                matches.push({
                    index: match.index,
                    length: match[0].length,
                    text: match[0]
                });
            }
        } else {
            let index = searchText.indexOf(term);
            while (index !== -1) {
                matches.push({
                    index: index,
                    length: term.length,
                    text: line.substring(index, index + term.length)
                });
                index = searchText.indexOf(term, index + 1);
            }
        }
    }
    
    return matches;
}

// Escape regex special characters
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Display search results
function displayResults() {
    if (searchResults.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No matches found</h3>
                <p>Try adjusting your search term or options</p>
            </div>
        `;
        resultsSection.style.display = 'block';
        return;
    }
    
    resultsContainer.innerHTML = searchResults.map((result, index) => {
        const highlightedLine = highlightMatches(result.line, result.matches);
        const context = getContext(result.lineNumber - 1);
        
        return `
            <div class="result-item" data-index="${index}">
                <div class="result-header" onclick="toggleResult(${index})">
                    <span class="result-line-number">
                        <i class="fas fa-file-alt"></i> Line ${result.lineNumber}
                    </span>
                    <span class="result-match-count">
                        ${result.matches.length} ${result.matches.length === 1 ? 'match' : 'matches'}
                    </span>
                </div>
                <div class="result-content" id="result-content-${index}">
                    ${highlightedLine}
                </div>
                ${context ? `<div class="result-context">${context}</div>` : ''}
            </div>
        `;
    }).join('');
    
    resultsSection.style.display = 'block';
}

// Highlight matches in line
function highlightMatches(line, matches) {
    if (matches.length === 0) return escapeHtml(line);
    
    // Sort matches by index in reverse order to avoid index shifting
    const sortedMatches = [...matches].sort((a, b) => b.index - a.index);
    
    let highlighted = escapeHtml(line);
    
    sortedMatches.forEach(match => {
        const before = highlighted.substring(0, match.index);
        const matchText = escapeHtml(match.text);
        const after = highlighted.substring(match.index + match.length);
        highlighted = before + `<span class="highlight">${matchText}</span>` + after;
    });
    
    return highlighted;
}

// Get context (previous and next lines)
function getContext(lineIndex) {
    const contextLines = [];
    const start = Math.max(0, lineIndex - 1);
    const end = Math.min(fileLines.length - 1, lineIndex + 1);
    
    if (start < lineIndex || end > lineIndex) {
        for (let i = start; i <= end; i++) {
            if (i !== lineIndex) {
                contextLines.push(`Line ${i + 1}: ${escapeHtml(fileLines[i].substring(0, 100))}`);
            }
        }
    }
    
    return contextLines.length > 0 ? contextLines.join(' | ') : '';
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Toggle result expansion
function toggleResult(index) {
    const content = document.getElementById(`result-content-${index}`);
    if (content) {
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
    }
}

// Toggle expand all
function toggleExpandAll() {
    const allExpanded = Array.from(document.querySelectorAll('.result-content'))
        .every(el => el.style.display !== 'none');
    
    document.querySelectorAll('.result-content').forEach(content => {
        content.style.display = allExpanded ? 'none' : 'block';
    });
    
    expandAllBtn.innerHTML = allExpanded 
        ? '<i class="fas fa-expand"></i> Expand All'
        : '<i class="fas fa-compress"></i> Collapse All';
}

// Toggle preview
function togglePreview() {
    isPreviewExpanded = !isPreviewExpanded;
    previewContent.classList.toggle('collapsed', !isPreviewExpanded);
    togglePreviewBtn.innerHTML = isPreviewExpanded 
        ? '<i class="fas fa-chevron-up"></i>'
        : '<i class="fas fa-chevron-down"></i>';
}

// Update search stats
function updateSearchStats() {
    const totalMatches = searchResults.reduce((sum, result) => sum + result.matches.length, 0);
    matchCount.textContent = `${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'} found in ${searchResults.length} ${searchResults.length === 1 ? 'line' : 'lines'}`;
    searchStats.style.display = 'block';
}

// Make functions available globally
window.clearFile = clearFile;
window.toggleResult = toggleResult;


