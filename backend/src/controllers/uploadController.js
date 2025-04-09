const uploadImage = async (req, res) => {
  if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
  }

  const imageUrl = `/uploads/${req.file.filename}`;
  return res.status(201).json({ message: "Image uploaded", imageUrl });
};

module.exports = { uploadImage };
