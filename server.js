import express from "express";
import cors from "cors";
import departmentsRouter from "./routes/departments.js";
import patientsRoutes from "./routes/patients.js";
import authRouter from "./routes/auth.js";
import loginRouter from "./routes/login.js";
import patientHistoryRoutes from "./routes/patientHistory.js";
import patientBarcodeRoutes from "./routes/patientBarcode.js";
import barcodeRouter from "./routes/barcode.js";
import searchPatientRoutes from "./routes/searchpatient.js";


const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/login", loginRouter);
app.use("/api/departments", departmentsRouter);
app.use("/api/patients", patientsRoutes);
app.use("/api/auth", authRouter);
app.use(patientHistoryRoutes);
app.use("/api/patients", patientBarcodeRoutes);
app.use("/api/barcode", barcodeRouter);
app.use("/api", searchPatientRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));