import {configureStore} from "@reduxjs/toolkit";
import donorReducer from "./Features/DonorSlice"; 
import communityUpdateReducer from "./Features/CommunityUpdateSlice";
export const store = configureStore(
    {
        reducer:{
            donors: donorReducer, 
            communityUpdates: communityUpdateReducer,
        }
    }
);