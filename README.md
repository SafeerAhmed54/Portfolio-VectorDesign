# Boho Minimal Portfolio

A beautiful, responsive portfolio website built with Vite and React, featuring a warm bohemian aesthetic with clean, minimal design principles.

## Features

- 🎨 Boho-minimal design with warm, earthy color palette
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development and builds
- 🎯 React components with modern hooks
- 🎭 Smooth animations and interactions
- 🎨 Tailwind CSS + custom CSS variables
- 📧 Contact form ready for integration
- 🔍 Project filtering functionality

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Navigation header
│   ├── Hero.jsx        # Hero section
│   ├── About.jsx       # About section
│   ├── Projects.jsx    # Projects showcase
│   ├── Skills.jsx      # Skills section
│   ├── Contact.jsx     # Contact form
│   └── ProjectModal.jsx # Project detail modal
├── styles/
│   └── components.css  # Custom component styles
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles and Tailwind imports
```

## Customization

### Colors

The color palette is defined in CSS variables in `src/index.css`. You can easily customize the theme by modifying these values:

```css
:root {
  --bg: #fdf8f4;
  --bg-soft: #f7eee7;
  --ink: #3f342a;
  --muted-ink: #7b6a5a;
  --accent-terracotta: #d18b5b;
  --accent-terracotta-soft: #f0c1a2;
  --accent-sage: #9baaa1;
  --accent-sand: #e4d3c1;
  --accent-clay: #b77055;
}
```

### Content

- Update the content in each component file
- Replace project data in `Projects.jsx`
- Modify skills in `Skills.jsx`
- Update contact information in `Contact.jsx`

### Fonts

The project uses Google Fonts:
- **Playfair Display** for headings
- **Work Sans** for body text

## Technologies Used

- **Vite** - Build tool and development server
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## License

This project is open source and available under the MIT License.