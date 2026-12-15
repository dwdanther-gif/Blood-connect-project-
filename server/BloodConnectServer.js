
import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import DonorModel from "./Models/DonorModel.js";
import bcrypt from "bcrypt";
import CommunityUpdateModel from "./Models/CommunityUpdateModel.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// MongoDB Connection
const connectionString = "mongodb+srv://dwdanther_db_user:admin@clupostit.q3bvhhn.mongodb.net/";
mongoose.connect(connectionString);

const __filename = fileURLToPath(import.meta.url);

const __dirname = dirname(__filename);

app.use("/uploads", express.static(__dirname + "/uploads"));

// Register Donor
app.post("/registerDonor",async(req,res)=>
{
    try
    {
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;
        const hashedpassword = await bcrypt.hash(password,10);
        const donor = new DonorModel({
            name:name,
            email:email,
            password:hashedpassword,
        });
        await donor.save();
        res.send({donor:donor,msg:"Record Successfully Inserted!"});
    }
    catch(error)
    {
        res.status(500).json({error:"An error occurred!"});
    }
});

// Login Donor
app.post("/loginDonor", async (req, res) => {
    try {
      const { email, password } = req.body;
      const donor = await DonorModel.findOne({ email: email });

      if (!donor) {
        return res.status(500).json({ error: "Donor not found." });
      }

      const passwordMatch = await bcrypt.compare(password, donor.password);

      if (!passwordMatch) {
            return res.status(401).json({ error: "Authentication failed" });
        }

      res.status(200).json({ donor, message: "Success." });
    }
    catch (err) {
      res.status(500).json({ error: err.message });
    }
});

// Logout Donor
app.post("/logoutDonor", async (req, res) => {
    res.status(200).json({ message: "Logged out successfully" });
});

// Save Community Update
app.post("/saveCommunityUpdate", async (req, res) => {
    try {
      const updateMsg = req.body.updateMsg;
      const email = req.body.email;

      const communityUpdate = new CommunityUpdateModel({
        updateMsg: updateMsg,
        email: email,
      });

      await communityUpdate.save();
      res.send({ communityUpdate: communityUpdate, msg: "Added." });
    } catch (error) {
      res.status(500).json({ error: "An error occurred" });
    }
});

// Get Community Updates
app.get("/getCommunityUpdates", async (req, res) => {
  try {
    const communityUpdates = await CommunityUpdateModel.find({}).sort({ createdAt: -1 });
    const countCommunityUpdate = await CommunityUpdateModel.countDocuments({});
    res.send({ communityUpdates: communityUpdates, count: countCommunityUpdate });
  }
  catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error Occured." });
  }
});

// Delete Community Update
app.delete("/deleteCommunityUpdate/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedCommunityUpdate = await CommunityUpdateModel.findByIdAndDelete(id);

    if (!deletedCommunityUpdate) {
      return res.status(404).json({ msg: "Community update not found." });
    }

    res.send({ communityUpdate: deletedCommunityUpdate, msg: "Deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
});

// Update Donor Profile
app.put("/updateDonorProfile/:email", async (req, res) => {
  const email = req.params.email;
  const { name, password, profilePic } = req.body;

  try {
    const donorToUpdate = await DonorModel.findOne({ email });

    if (!donorToUpdate) {
      return res.status(404).json({ error: "Donor not found" });
    }

    donorToUpdate.name = name;

    if (password && password !== donorToUpdate.password) {
      donorToUpdate.password = await bcrypt.hash(password, 10);
    }

    if (profilePic) {
      const base64Data = profilePic.replace(
        /^data:image\/\w+;base64,/,
        ""
      );

      const extension = profilePic.match(
        /^data:image\/(\w+);base64,/ 
      )?.[1];

      if (!extension) {
        return res.status(400).json({ error: "Invalid image format" });
      }

      const filename = Date.now() + "." + extension;

      const uploadPath = path.join(__dirname, "uploads");

      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      fs.writeFileSync(
        path.join(uploadPath, filename),
        Buffer.from(base64Data, "base64")
      );

      if (donorToUpdate.profilePic) {
        const oldFilePath = path.join(
          uploadPath,
          donorToUpdate.profilePic
        );

        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }

      donorToUpdate.profilePic = filename;
    }

    await donorToUpdate.save();

    res.send({
      donor: donorToUpdate,
      msg: "Updated successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Server
app.listen(3001,()=>
{
    console.log("You are connected!");
});
