import { createSlice } from '@reduxjs/toolkit';

// Initial state for posts
const initialState = {
  posts: [],       // Array to store posts
  loading: false,  // Loading state
  error: null,     // Error message
};

const postSlice = createSlice({
  name: 'posts',   // Slice name (prefixes actions)
  initialState,
  reducers: {
    // Add a new post (sync action)
    addPost: (state, action) => {
      state.posts.unshift(action.payload); // Add to start of array
    },
    // Delete a post by ID (sync action)
    deletePost: (state, action) => {
      state.posts = state.posts.filter(post => post.id !== action.payload);
    },
    // Set loading state manually (optional)
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    // Set error message (optional)
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

// Export actions (to dispatch in components)
export const { addPost, deletePost, setLoading, setError, updatePost } = postSlice.actions;

// Export the reducer (to add to the store)
export default postSlice.reducer;