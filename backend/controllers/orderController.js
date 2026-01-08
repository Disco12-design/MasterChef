import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:5176";

  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address
    });

    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "zar",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity
    }));

    // Add delivery charges only if there are items
    if (req.body.items.length > 0) {
      const deliveryFee = 45; 
      line_items.push({
        price_data: {
          currency: "zar",
          product_data: { name: "Delivery Charges" },
          unit_amount: deliveryFee * 100,
        },
        quantity: 1
      });
    }

    const session = await stripe.checkout.sessions.create({
      line_items: line_items,
      mode: 'payment',
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`, 
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error with payment" });
  }
};

// verify payment it for the api
const verifyOrder = async (req,res) => {

    const { orderId, success } = req.body;

  try {

    if(success=="true"){
      await orderModel.findByIdAndUpdate(orderId,{payment:true})
      res.json({success:true,message:"Paid"})
    }
    else{
      await orderModel.findByIdAndDelete(orderId)
      res.json({success:false,message:"Not Paid"})
    }
    
  } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error with payment"})
  }

}

// user orders from frontend 

const userOrder =  async (req,res)  => {

  try {

    const orders = await orderModel.find({userId:req.body.userId})
    res.json({success:true,data:orders})
    

  } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error when fetching user orders"})  
  }

}


// Listing orders for the admin

const listOrders = async (req,res) => {

  try {
    const orders = await orderModel.find({})
    res.json ({success:true,data:orders})
    
  } catch (error) {
    console.log(error);
    res.json({success:false,message:"Error when fetching food item from frontend"})
  }
}


// updating order status

const orderStatus = async (req,res) => {

  try {
  
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"Status Updated"})
  
    
  } catch (error) {
     console.log(error);
     res.json({success:false,message:"Error when updating status "})
  }
}

// to add the download pdf it must be added here...



export { placeOrder,verifyOrder,userOrder, listOrders,orderStatus };