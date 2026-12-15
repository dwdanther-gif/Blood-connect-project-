import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    communityUpdates: [],
    comments: [],
    likes: [],
  };

  export const saveCommunityUpdate = createAsyncThunk("communityUpdates/saveCommunityUpdate", async (updateData) => {
    try {
      const response = await axios.post('http://localhost:3001/saveCommunityUpdate', {
        updateMsg: updateData.updateMsg,
        email: updateData.email,
      });
      const communityUpdate = response.data.communityUpdate;
      return communityUpdate; //Return the new community update to Redux
  
    } catch (error) {
      console.log(error);
    }
  });

 export const getCommunityUpdates = createAsyncThunk("communityUpdates/getCommunityUpdates", async () => {
  try {
    const response = await axios.get("http://localhost:3001/getCommunityUpdates");
    return response.data.communityUpdates;
  }
  catch (error) {
    console.log(error);
  }
});

export const deleteCommunityUpdate = createAsyncThunk(
  "communityUpdates/deleteCommunityUpdate",
  async (updateId) => {
    try {
      const response = await axios.delete(
        `http://localhost:3001/deleteCommunityUpdate/${updateId}`
      );
      return response.data.communityUpdate;
    }
    catch (error) {
      console.log(error);
    }
  }
);

const communityUpdateSlice = createSlice({
    name: "communityUpdates",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(saveCommunityUpdate.pending, (state) => {
          state.status = "loading";
        })
        .addCase(saveCommunityUpdate.fulfilled, (state, action) => {
          console.log(action.payload);
          state.status = "succeeded";
          
          state.communityUpdates.unshift(action.payload);
        })
        .addCase(saveCommunityUpdate.rejected, (state, action) => {
          state.status = "failed";
          state.error = action.error.message;
        })

      .addCase(getCommunityUpdates.pending, (state) => {
        state.status = "loading";
      })

      .addCase(getCommunityUpdates.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Update the state with fetched community updates
        console.log(action.payload);
        state.communityUpdates = action.payload;
      })

      .addCase(getCommunityUpdates.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
     .addCase(deleteCommunityUpdate.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.communityUpdates = state.communityUpdates.filter(
          (update) => update._id !== action.payload._id
        );
      })
      .addCase(deleteCommunityUpdate.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
    },
  });
  export default communityUpdateSlice.reducer;
