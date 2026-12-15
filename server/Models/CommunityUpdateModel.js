import mongoose from "mongoose";

const CommunityUpdateSchema = mongoose.Schema(
  {
    updateMsg: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    likes: {
      count: {
        type: Number,
        default: 0,
      },
      donors: {
        type: [String], //array of strings for the donors who liked the community update.
        default: [],
      },
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false, // Set to false to disable updatedAt
    },
  }
);

const CommunityUpdateModel = mongoose.model("communityUpdates", CommunityUpdateSchema);

export default CommunityUpdateModel;
