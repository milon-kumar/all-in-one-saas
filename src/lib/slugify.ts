export function slugify(text: string): string {
  return (
    text
      .toString()
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")                    // স্পেস কে হাইফেন বানাও
      .replace(/[^\u0980-\u09FFa-z0-9-]/g, "")  // বাংলা+ইংরেজি+সংখ্যা ছাড়া সব বাদ দাও
      .replace(/-+/g, "-")                      // একাধিক হাইফেন হলে একটা করো
      .replace(/^-|-$/g, "") || `post-${Date.now()}`  // শুরু/শেষের হাইফেন কাটো
  );
}