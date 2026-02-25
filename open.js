function openUrlInBlank() {
    // Get the URL from the text input box
    const url = document.getElementById('urlBox').value;

    // Check if the input is empty
    if (!url) {
        alert("Please enter a URL.");
        return;
    }

    // Open a new tab (it will initially be about:blank)
    const newWindow = window.open('', '_blank');

    // Check if the window was successfully opened (e.g., not blocked by a pop-up blocker)
    if (newWindow) {
        // Write the HTML content to the new window.
        // This creates an iframe to display the target URL within the about:blank page.
        newWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Loading: ${url}</title>
                <style>
                    body, html { margin: 0; padding: 0; height: 100%; overflow: hidden; }
                    iframe { border: none; width: 100%; height: 100%; }
                </style>
            </head>
            <body>
                <iframe src="${url}"></iframe>
            </body>
            </html>
        `);
        // Close the document to finish loading the content
        newWindow.document.close();
    } else {
        alert("Pop-up blocked! Please allow pop-ups for this site to use this feature.");
    }
}
