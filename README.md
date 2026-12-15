# BloodConnect

BloodConnect is adapted from the supplied PostIT full-stack sample. The original React, Redux Toolkit, Axios, Express, Mongoose, bcrypt, multer, Reactstrap, React Hook Form, and Yup approach is retained. Project-specific files and identifiers have been renamed for the donor community.

## 1. MongoDB connection

Open `server/BloodConnectServer.js` and replace the example connection string with your own MongoDB Atlas connection string:

```javascript
const connectionString = "mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/";
mongoose.connect(connectionString);
```

This deliberately keeps the same direct `mongoose.connect(connectionString)` method used in the supplied sample. Do not share your database password. Make sure your MongoDB Atlas Network Access allows your computer.

## 2. Start the backend

Open a terminal in the `server` folder and run:

```powershell
npm install
npm start
```

The server entry file is `BloodConnectServer.js`. You can also run `node BloodConnectServer.js` after installing dependencies. The server listens on port `3001`, as in the sample.

## 3. Start the frontend

Open another terminal in the `client` folder and run:

```powershell
npm install
npm start
```

The React application opens at `http://localhost:3000`.

## Notes

- `client/src/index.js` remains named `index.js` because Create React App uses it as the standard frontend entry point.
- The project keeps the sample's existing registration, login, profile, community-post/update, Redux, and API flow. The BloodConnect names are adapted from the sample's User and Post terminology.
- The sample's existing functionality is not a complete implementation of all screens in the supplied BloodConnect prototype (blood group selection, eligibility screening, appointment booking, and hospital dashboard).
- Existing package dependencies have not been added to or replaced.
# Blood-connect-project-
