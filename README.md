# Lab2 Portfolio Website

A website built with HTML, JavaScript, and CSS to show a little bit of my programming projects. This project demonstrates responsive design, interactive elements, and clean code practices.

## Getting Started

### Running Locally

Because modern browsers restrict certain JavaScript features (like ES modules or `fetch` requests) when opening `index.html` directly via `file://`, it is best to run a local development server:

1. **Clone the repository**
   ```bash
   git clone https://github.com/elmesel/Lab2.git
   cd Lab2
   ```
2. **Open in VS Code**
   - Install the [Live Server](https://visualstudio.com) extension.
   - Right-click `index.html` and select **Open with Live Server**.

## Project Structure

```text
Lab2/
├── index.html          # About page
├── projects.html       # Projects showcase page
├── gallery.html        # Image gallery page
├── contact.html        # Contact page
├── README.md           # Project documentation
├── css/
│   ├── style.css       # Main styles and shared layout
│   ├── themes.css      # Theme variables and color schemes
│   ├── projects.css    # Styles specific to the projects page
│   └── contact.css     # Styles specific to the contact page
├── js/
│   ├── themes.js       # Theme switcher logic
│   ├── projects.js     # Interactive features for the projects page
│   └── contact.js      # Contact form validation and handling
└── images/             # Images for the navbar, gallery, projects and footer
```
