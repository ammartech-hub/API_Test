import express from "express";
import {
  getthing,
  getthingById,
  creatething,
  updatething,
  deletething,
} from "../controllers/productmycontroller.js";

const router = express.Router();

router.get("/", getthing);          // GET all
router.get("/:id", getthingById);   // GET by ID
router.post("/", creatething);      // POST create
router.put("/:id", updatething);    // PUT update
router.delete("/:id", deletething); // DELETE

export default router;
