import { Webhook } from "svix";
import User from "../models/UserModel.js";

const clerkWebhook = async (req, res) => {
  try {
    console.log("CALLING WEBHOOK . . . ");
    const whook = new Webhook(process.env.CLERK_SECRET);

    const svix_id = req.headers["svix-id"];
    const svix_timestamp = req.headers["svix-timestamp"];
    const svix_signature = req.headers["svix-signature"];

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res.status(400).json({ error: "Missing svix headers" });
    }
	
	
	console.log('Payload  :\n Raw ?  ' ,req.rawBody  , '\ntO STR : ' , req.rawBody ? req.rawBody.toString("utf8") :  null  , ' \nJSON : '  , JSON.stringify(req.body))

    const payload = req.rawBody
      ? req.rawBody.toString("utf8")
      : JSON.stringify(req.body);
	  
	  let ev   

    try {
      ev = whook.verify(payload, {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature,
      });
      console.log( 'Payload Verified Successfully . . .' );
	  
    } catch (err) {
      console.log("Error While Verifying Payload ... \n", err);
      return res
        .status(400)
        .json({ err: "Error While Payload Verification . . . " });
    }
	
	console.log('  EV : '  , ev )
	
	
    const { data, type } =  ev ? ev  :req.body ;
	
	const id = data.id 

    const primaryEmail = data.email_addresses?.[0]?.email_address || "";
    const primaryPhone = data.phone_numbers?.[0]?.phone_number || "";
    const fullName =
      `${data.first_name || ""} ${data.last_name || ""}`.trim() || "User";

    const userData = {
      username: fullName,
      phone: primaryPhone,
      email: primaryEmail,
      profileImage:  data.image_url || data.profile_image_url ,
	  
    };

    switch (type) {
      case "user.created": {
        console.log("CREATING ACCOUNT . . . . ");
        const user = await User.create({ ...userData , _id :  id });
        break;
      }

      case "user.deleted": {
        const user = await User.findByIdAndDelete( id );
        break;
      }

      case "user.updated": {
        const user = await User.findByIdAndUpdate( id , userData);
        break;
      }
    }

    res.status(200).json({ success: true });
  } catch (err) {
    return res.status(400).json(err);
  }
};

export default clerkWebhook;
