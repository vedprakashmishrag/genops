import { configureStore } from '@reduxjs/toolkit';
import StudentReducer from './slices/studentSlices';
 
export default configureStore({
  reducer: {
    students: StudentReducer,
  },
});

// This store configuration sets up the Redux store with a single slice for managing students.
// The `StudentReducer` will handle actions related to student data, such as adding, removing, and updating students.
// You can add more slices in the future as needed by importing them and adding them to the `reducer` object.   
