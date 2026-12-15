import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    donor:{},
    isLoading:false,
    isSuccess:false,
    isError:false,
};
export const registerDonor = createAsyncThunk("donors/registerDonor",
    async(donorData)=>
    {
        try
        {
           const response =  await
           axios.post("http://localhost:3001/registerDonor",{
            name:donorData.name,
            email:donorData.email,
            password:donorData.password,
           });
           console.log(response);
           const donor = response.data.donor;
           return donor;
        }
        catch(error)
        {
            console.log(error);
            throw new Error(error.message);
        }
    }

);

export const loginDonor = createAsyncThunk("donors/loginDonor", async(donorData)=>
{
    try
    {
        const response = await 
        axios.post("http://localhost:3001/loginDonor",
            {
                email:donorData.email,
                password:donorData.password,
            });
            const donor = response.data.donor;
            console.log(response);
            return donor;
    }
    catch(error)
    {
        const err = "Invalid Credentials";
        alert(err);
        throw new Error(err);
    }
}
);

export const logoutDonor = createAsyncThunk("/donors/logoutDonor", async () => {
    try {
      const response = await axios.post("http://localhost:3001/logoutDonor");
    } catch (error) {}
  });  

  
export const updateDonorProfile = createAsyncThunk(
  "donors/updateDonorProfile",
  async (donorData, thunkAPI) => {
    try {
      const response = await axios.put(
        `http://localhost:3001/updateDonorProfile/${donorData.email}`,
        donorData
      );

      return response.data.donor || response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);


export const donorSlice = createSlice(
    {
        name:"donors",
        initialState,
        reducers:
        {
            
        },
        extraReducers: (builder) => {
        builder
            .addCase(registerDonor.pending, (state) => {
            state.isLoading = true;
            })
            .addCase(registerDonor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(registerDonor.rejected, (state) => {
            state.isLoading = false;
            })

            .addCase(loginDonor.pending, (state) => {
             state.isLoading = true;
            })
            .addCase(loginDonor.fulfilled, (state, action) => {
                state.donor = action.payload; 
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(loginDonor.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })

            .addCase(logoutDonor.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(logoutDonor.fulfilled, (state) => {
                    state.donor = {};
                    state.isLoading = false;
                    state.isSuccess = false;
            })
            .addCase(logoutDonor.rejected, (state) => {
                    state.isLoading = false;
                    state.isError = true;
            })
            .addCase(updateDonorProfile.pending, (state) => {
          state.isLoading = true;
        })
        .addCase(updateDonorProfile.fulfilled, (state, action) => {
          state.donor = action.payload;
          state.isLoading = false;
        })
        .addCase(updateDonorProfile.rejected, (state) => {
          state.isLoading = false;
          state.isError = true;
        });


    },

    }
);

export default donorSlice.reducer;