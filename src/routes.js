import { Router } from "express";
import { 
  Allteachers, 
  create, 
  deleteStudenetById, 
  getStudentById, 
  Students,
  updateStudentById 
} from "./controller.js"; 
import { register, login, refresh, logout } from "./authController.js";
import { authenticateToken } from "./middleware/auth.js";
import { paginate } from "./middleware/paginate.js"; // Import pagination middleware

const router = Router(); 

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);

router.use(authenticateToken);

router.post("/logout", logout);
router.get("/students", paginate, Students); // Apply pagination
router.get("/student/:id", getStudentById);
router.delete("/student/:id", deleteStudenetById);
router.put("/student/:id", updateStudentById); 
router.post("/student", create);
router.get("/teachers", paginate, Allteachers); // Apply pagination

export default router;
