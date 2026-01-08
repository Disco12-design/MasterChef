
import  express from "express"
import  authMiddleware from "../middleware/auth.js"
import { placeOrder,userOrder,verifyOrder,listOrders, orderStatus } from "../controllers/orderController.js"


const orderRouter = express.Router();

orderRouter.post("/place",authMiddleware,placeOrder)
orderRouter.post("/verify",verifyOrder)
orderRouter.post("/user-orders",authMiddleware,userOrder)
orderRouter.get("/list",listOrders)
orderRouter.post("/status",orderStatus)



export default orderRouter
