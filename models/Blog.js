// const mongoose = require('mongoose');

// const blogSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   content: {
//     type: String,
//     required: true
//   },
//   excerpt: {
//     type: String,
//     required: true
//   },
//   author: {
//     type: String,
//     required: true
//   },
//   image: {
//     type: String,
//     required: true
//   },
//   imageAlt: {
//     type: String,
//     trim: true
//   },
//   tags: [{
//     type: String,
//     trim: true
//   }],
//   category: {
//     type: String,
//     required: true
//   },
//   readTime: {
//     type: Number,
//     default: 5
//   },
//   views: {
//     type: Number,
//     default: 0
//   },
//   likes: {
//     type: Number,
//     default: 0
//   },
//   isPublished: {
//     type: Boolean,
//     default: false
//   },
//   isFeatured: {
//     type: Boolean,
//     default: false
//   },
//   seoTitle: {
//     type: String
//   },
//   seoDescription: {
//     type: String
//   },
//   seoKeywords: [{
//     type: String
//   }]
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model('Blog', blogSchema);
// models/Blog.js
const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    excerpt: {
      type: String,
      required: [true, "Excerpt is required"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
    },
    // ✅ Fixed: Not required, always uses fallback if missing or empty
    image: {
      type: String,
      trim: true,
      default:
        "https://res.cloudinary.com/demo/image/upload/v1730000000/default-blog.jpg",
    },
    imageAlt: {
      type: String,
      trim: true,
      default: "Travel blog image",
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    category: {
      type: String,
      required: [true, "Category is required"],
    },
    readTime: {
      type: Number,
      default: 5,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    seoTitle: {
      type: String,
      trim: true,
    },
    seoDescription: {
      type: String,
      trim: true,
    },
    seoKeywords: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);
