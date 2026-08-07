import { Webhook } from "svix";
import User from "../models/UserModel.js";

const clerkWebhook = async (req, res) => {
  try {
    const whook = new Webhook(process.env.CLERK_SECRET_KEY);

    const svix_id = req.headers["svix-id"];
    const svix_timestamp = req.headers["svix-timestamp"];
    const svix_signature = req.headers["svix-signature"];

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res.status(400).json({ error: "Missing svix headers" });
    }

    const payload = req.rawBody
      ? req.rawBody.toString("utf8")
      : JSON.stringify(req.body);

    try {
      whook.verify(payload, {
        svix_id: svix_id,
        svix_timestamp: svix_timestamp,
        svix_signature: svix_signature,
      });
    } catch (err) {
      console.log("Error While Verifying Payload ... \n", err);
      return res
        .status(400)
        .json({ err: "Error While Payload Verification . . . " });
    }
    const { data, type } = req.body;

    const userData = {
      username: data.first_name + data.last_name,
      phone: data.phone_numbers[0],
      email: data.emailAddresses[0].email_address,
      profileImage: data.profile_image_url,
      _id: data.id,
    };

    switch (type) {
      case "user.created": {
		  console.log('CREATING ACCOUNT . . . . ')
        const user = await User.create(userData);
        break;
      }

      case "user.deleted": {
        const user = await User.findByIdAndDelete(userData.id);
        break;
      }

      case "user.updated": {
        const user = await User.findByIdAndUpdate(userData.id, userData);
        break;
      }
    }

    res.status(200).json({ success: true });
  } catch (err) {
    return res.status(400).json(err);
  }
};

// {
//   "data": {
//     "birthday": "",
//     "created_at": 1654012591514,
//     "email_addresses": [
//       {
//         "email_address": "example@example.org",
//         "id": "idn_29w83yL7CwVlJXylYLxcslromF1",
//         "linked_to": [],
//         "object": "email_address",
//         "verification": {
//           "status": "verified",
//           "strategy": "ticket"
//         }
//       }
//     ],
//     "external_accounts": [],
//     "external_id": "567772",
//     "first_name": "Example",
//     "gender": "",
//     "id": "user_29w83sxmDNGwOuEthce5gg56FcC",
//     "image_url": "https://img.clerk.com/xxxxxx",
//     "last_name": "Example",
//     "last_sign_in_at": 1654012591514,
//     "object": "user",
//     "password_enabled": true,
//     "phone_numbers": [],
//     "primary_email_address_id": "idn_29w83yL7CwVlJXylYLxcslromF1",
//     "primary_phone_number_id": null,
//     "primary_web3_wallet_id": null,
//     "private_metadata": {},
//     "profile_image_url": "https://www.gravatar.com/avatar?d=mp",
//     "public_metadata": {},
//     "two_factor_enabled": false,
//     "unsafe_metadata": {},
//     "updated_at": 1654012591835,
//     "username": null,
//     "web3_wallets": []
//   },
//   "instance_id": "ins_123",
//   "object": "event",
//   "timestamp": 1654012591835,
//   "type": "user.created"
// }

export default clerkWebhook;
