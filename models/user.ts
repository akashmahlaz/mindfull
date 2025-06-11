import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true },
  email: String,
  name: String,
  username: String,
  firstName: String,
  lastName: String,
  photo: String
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
