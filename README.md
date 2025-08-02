# Blox - React Blog Application

A modern, full-featured blog application built with React, Vite, and Appwrite. This application allows users to create, read, update, and delete blog posts with featured images and rich text content.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Create & Edit Posts**: Rich text editor for creating and editing blog posts
- **Image Upload**: Featured image support for blog posts
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Protected Routes**: Authentication-based route protection
- **Real-time Updates**: Dynamic content updates
- **Modern UI**: Clean and intuitive user interface

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Backend**: Appwrite (BaaS)
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Rich Text Editor**: TinyMCE
- **Form Handling**: React Hook Form
- **HTTP Client**: Appwrite SDK

## 📦 Dependencies

### Core Dependencies
- `react` - UI library
- `react-dom` - React DOM renderer
- `react-router-dom` - Client-side routing
- `@reduxjs/toolkit` - State management
- `react-redux` - React Redux bindings
- `appwrite` - Backend services
- `react-hook-form` - Form handling
- `@tinymce/tinymce-react` - Rich text editor
- `html-react-parser` - HTML parsing

### Development Dependencies
- `vite` - Build tool
- `@vitejs/plugin-react` - Vite React plugin
- `tailwindcss` - CSS framework
- `eslint` - Code linting
- `autoprefixer` - CSS post-processing
- `postcss` - CSS processing

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Appwrite account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Blox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_APPWRITE_URL=your_appwrite_endpoint
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   VITE_APPWRITE_BUCKET_ID=your_bucket_id
   ```

4. **Configure Appwrite**
   
   Set up your Appwrite project with:
   - Database with a collection for posts
   - Storage bucket for images
   - Authentication service
   - Proper permissions for read/write operations

5. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://blox.netlify.app`

## 📁 Project Structure

```
src/
├── appwrite/           # Appwrite configuration and services
│   ├── auth.js        # Authentication service
│   └── config.js      # Database and storage service
├── conf/              # Configuration files
│   └── conf.js        # Environment variables configuration
├── pages/             # Page components
│   ├── Home.jsx       # Homepage
│   ├── Login.jsx      # Login page
│   ├── Signup.jsx     # Registration page
│   ├── AllPosts.jsx   # All posts listing
│   ├── Post.jsx       # Individual post view
│   ├── AddPost.jsx    # Create new post
│   └── EditPost.jsx   # Edit existing post
├── store/             # Redux store and components
│   ├── authSlice.js   # Authentication state
│   ├── postSlice.js   # Posts state
│   ├── store.js       # Redux store configuration
│   └── components/    # Reusable components
│       ├── header/    # Header components
│       ├── footer/    # Footer components
│       ├── containers/ # Layout components
│       └── post-form/ # Post form components
├── assets/            # Static assets
├── App.jsx           # Main App component
├── main.jsx          # Application entry point
├── App.css           # Global styles
└── index.css         # Tailwind CSS imports
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Styling

The application uses Tailwind CSS for styling with:
- Responsive design patterns
- Consistent color scheme
- Modern component styling
- Mobile-first approach

## 🔐 Authentication

The app implements secure authentication using Appwrite:
- User registration and login
- Session management
- Protected routes
- User-specific content access

## 📝 Post Management

Users can:
- Create new posts with rich text content
- Upload and manage featured images
- Edit existing posts (author only)
- Delete posts (author only)
- View all published posts
- Search and filter posts

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The build files will be generated in the `dist` directory.

### Environment Setup

Ensure all environment variables are properly configured for your production Appwrite instance.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Provide steps to reproduce the problem

## 🔄 Version History

- **v1.0.0** - Initial release with core blogging functionality
- Authentication system
- CRUD operations for posts
- Image upload support
- Responsive design

---

Built with ❤️ using React and Appwrite
