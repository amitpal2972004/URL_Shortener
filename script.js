  let urlDatabase = {};
        let totalLinks = 0;
        let totalCharsSaved = 0;

        function generateShortCode() {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let code = '';
            for (let i = 0; i < 6; i++) {
                code += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return code;
        }

        function isValidURL(string) {
            try {
                const url = new URL(string);
                return url.protocol === 'http:' || url.protocol === 'https:';
            } catch (e) {
                return false;
            }
        }

        function shortenURL() {
    const input = document.getElementById('urlInput');
    const url = input.value.trim();
    
    if (!url) {
        showNotification(' Please enter a URL', '#f56565');
        return;
    }

    if (!isValidURL(url)) {
        showNotification(' Please enter a valid URL', '#f56565');
        return;
    }

    const shortCode = generateShortCode();
    const shortURL = `${window.location.origin}/#${shortCode}`;
    
    urlDatabase[shortCode] = url;
    
    totalLinks++;
    totalCharsSaved += url.length - shortURL.length;
    
    const shortUrlElement = document.getElementById('shortUrl');
    shortUrlElement.textContent = shortURL;
    shortUrlElement.href = url;
    
    document.getElementById('resultContainer').classList.add('show');
    document.getElementById('totalLinks').textContent = totalLinks;
    document.getElementById('charsSaved').textContent = totalCharsSaved;
    
    input.value = '';
}

function copyURL() {
    const shortUrl = document.getElementById('shortUrl').textContent;
    const btn = document.getElementById('copyBtn');
    
    navigator.clipboard.writeText(shortUrl).then(() => {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        
        showNotification('✓ Copied to clipboard!', '#48bb78');
        
        setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shortUrl;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            btn.textContent = 'Copied!';
            btn.classList.add('copied');
            showNotification('✓ Copied to clipboard!', '#48bb78');
            setTimeout(() => {
                btn.textContent = 'Copy';
                btn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            showNotification(' Failed to copy', '#f56565');
        }
        document.body.removeChild(textArea);
    });
}
        function showNotification(message, color) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.style.background = color;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        document.getElementById('urlInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                shortenURL();
            }
        });