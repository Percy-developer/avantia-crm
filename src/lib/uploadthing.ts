import { createUploadthing, type FileRouter } from "uploadthing/next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const f = createUploadthing();

export const ourFileRouter = {
  companyDocument: f({
    pdf: { maxFileSize: "16MB" },
    "image/png": { maxFileSize: "4MB" },
    "image/jpeg": { maxFileSize: "4MB" },
  })
    .middleware(async ({ req }) => {
      const session = await auth();
      if (!session?.user) throw new Error("No autorizado");
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId, url: file.url };
    }),

  companyLogo: f({ "image/png": { maxFileSize: "2MB" }, "image/jpeg": { maxFileSize: "2MB" } })
    .middleware(async () => {
      const session = await auth();
      if (!session?.user) throw new Error("No autorizado");
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ file }) => {
      return { url: file.url };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
