import jwt from "jsonwebtoken";

// api for admin Login
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        
        if (!email || !password) {
            return res.json({ success: false, message: "Email and password are required" });
        }

        
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            
            const token = jwt.sign(
                { email: email }, 
                process.env.JWT_SECRET, 
            )
            
            return res.json({ success: true, token });
        } else {
            return res.json({ success: false, message: "Invalid Credentials" });
        }
        
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Error when logging in" });
    }
};

export { loginAdmin };