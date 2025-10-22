import express from 'express';
import cors from 'cors';
import { config, v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


app.get('/', (req, res) => {
  res.send('Cloudinary Backend is running.');
});
// Delete image by publicId
app.delete('/cloudinary/delete/:publicId', async (req, res) => {
  const { publicId } = req.params;
  try {
    const result = await cloudinary.uploader.destroy(publicId, { invalidate: true });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List images with prefix (folder)
app.get('/cloudinary/list', async (req, res) => {
  const { prefix = "" } = req.query;
  try {
    const result = await cloudinary.search
      .expression(prefix ? `folder:${prefix}` : 'resource_type:image')
      .max_results(30)
      .execute();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3030;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
