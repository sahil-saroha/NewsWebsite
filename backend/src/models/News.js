import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },        // news title
  description: { type: String },                  // short description
  content: { type: String },                      // full content
  url: { type: String, required: true },          // link to article
  image: { type: String },                        // thumbnail image
  publishedAt: { type: Date },                    // when published
  source: {
    name: { type: String },
    url: { type: String }
  },
  createdAt: { type: Date, default: Date.now }    // when saved in DB
});

export default mongoose.model("News", newsSchema);
