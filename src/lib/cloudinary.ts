// ANDRE & LULU ❤️
// Cloudinary Configuration for Photo Upload
//
// SETUP CLOUDINARY:
// 1. Buat akun di https://cloudinary.com (Free tier: 25GB/month)
// 2. Dapatkan Cloud Name, API Key, API Secret
// 3. Set environment variables

const CLOUD_NAME = import.meta.env.CLOUDINARY_CLOUD_NAME || "";
const UPLOAD_PRESET = "andre-lulu-unsigned"; // Unsigned upload preset dari Cloudinary

export function getCloudinaryUrl(publicId: string, options?: { width?: number; height?: number; quality?: number }): string {
  const w = options?.width || 1200;
  const h = options?.height;
  const q = options?.quality || 80;
  
  let url = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_${q},w_${w}`;
  if (h) url += `,h_${h}`;
  url += `/${publicId}`;
  
  return url;
}

export async function uploadToCloudinary(file: File): Promise<string> {
  if (!CLOUD_NAME) {
    // Demo mode — convert file to base64 data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  formData.append("folder", "andre-lulu/photos");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!response.ok) throw new Error("Cloudinary upload gagal");
  
  const data = await response.json();
  return data.secure_url || data.url;
}

export const cloudinaryEnabled = !!CLOUD_NAME && !CLOUD_NAME.includes("your-cloud-name");

export function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}
