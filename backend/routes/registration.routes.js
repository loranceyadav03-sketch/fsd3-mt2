import { Router } from "express";
import {
  createRegistration,
  getRegistrations,
  getRegistrationById,
  updateRegistration,
  deleteRegistration
} from "../controllers/registration.controller.js";

const router = Router();
router.route("/").get(getRegistrations).post(createRegistration);
router.route("/:id").get(getRegistrationById).put(updateRegistration).delete(deleteRegistration);
export default router;
