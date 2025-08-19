import mongoose, { Schema, Document } from "mongoose";

// Define the interface for TypeScript
export interface IForm extends Document {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

// Define the schema
const FormSchema: Schema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: false },
  },
  { collection: "client_forms" } 
);

// Export the model (reuse if already compiled)
const Form = mongoose.models.Form || mongoose.model<IForm>("Form", FormSchema);

export default Form;
