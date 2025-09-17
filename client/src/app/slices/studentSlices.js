import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/v1";
 

export const updateStudent = createAsyncThunk(
	"students/update",
	async (studentData, { rejectWithValue }) => {
		try {
			const response = await axios.post(
				`${API_BASE_URL}/update/${studentData.id}`,
				studentData
			);
			if(!response.data){
				return rejectWithValue("No data found");
			}
			return response.data;
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

export const getStudentById = createAsyncThunk(
	"students/getById",
	async (studentId, { rejectWithValue }) => {
		try {
			const response = await axios.get(`${API_BASE_URL}/${studentId}`);
			if(!response.data){
				return rejectWithValue("No data found");
			}
			return response.data;
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

export const createStudent = createAsyncThunk(
	"students/create",
	async (studentData, { rejectWithValue }) => {
		try {
			const response = await axios.post(`${API_BASE_URL}/`, studentData);
			if(!response.data){
				return rejectWithValue("No data found");
			}
			return response.data;
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

export const fetchAllStudentsWithPaging = createAsyncThunk(
	"students/fetchAllWithPaging",
	async ({ page, limit }, { rejectWithValue }) => {
		try {
			const response = await axios.get(
				`${API_BASE_URL}/dd?page=${page}&limit=${limit}`
			);
			if(!response.data){
				return rejectWithValue("No data found");
			}
			return response.data;
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

//begin of studentSlice

const studentSlice = createSlice({
	name: "students",
	initialState: {
		students: [],
		error: null,
		loading: false,
	},
	reducers: {
		clearError: (state) => {
			state.error = null;
		},
		setLoading: (state, action) => {
			state.loading = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(updateStudent.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateStudent.fulfilled, (state, action) => {
				state.loading = false;
				if (state.students.length > 0) {
					state.students[0] = action.payload;
				}
			})
			.addCase(updateStudent.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				/* end of updateStudent */
			})
			.addCase(getStudentById.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getStudentById.fulfilled, (state, action) => {
				state.loading = false;
				state.students = [action.payload];
			})
			.addCase(getStudentById.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				/* end of getStudentById */
			})
			.addCase(createStudent.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(createStudent.fulfilled, (state, action) => {
				state.loading = false;
				state.students.push(action.payload);
			})
			.addCase(createStudent.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				/* end of createStudent */
			})
			.addCase(fetchAllStudentsWithPaging.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchAllStudentsWithPaging.fulfilled, (state, action) => {
				state.loading = false;
				state.students = action.payload;
			})
			.addCase(fetchAllStudentsWithPaging.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				/* end of fetchAllStudentsWithPaging */
			});
	},
});

export const { clearError, setLoading } = studentSlice.actions;
export default studentSlice.reducer;
