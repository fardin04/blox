import conf from "../conf/conf";
import { Client, Databases, ID, Query, Storage } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // ============= Database Methods =============
  async createPost({ title, slug, content, featuredPhoto, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        ID.unique(),
        {
          title: title,
          slug: slug,
          content: content,
          featuredPhoto: featuredPhoto,
          status: status,
          userId: userId,
        }
      );
    } catch (error) {
      console.error("Error creating post:", error);
      throw error;
    }
  }

  async updatePost(documentId, { title, slug, content, featuredPhoto, status }) {
    return await this.databases.updateDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      documentId,
      {
        title,
        slug,
        content,
        featuredPhoto,
        status,
      }
    );
  }

  async getPosts(queries = [Query.equal("status", true)]) {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        queries
      );
    } catch (error) {
      console.error("Error getting posts:", error);
      throw error;
    }
  }

  async getPost(slug) {
    const result = await this.databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      [Query.equal("slug", slug)]
    );
    return result.documents.length > 0 ? result.documents[0] : null;
  }

  async deletePost(documentId) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        documentId
      );
      return true;
    } catch (error) {
      console.error("Error deleting post:", error);
      throw error;
    }
  }

  // ============= Storage Methods =============
  async uploadFile(file) {
    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(
        conf.appwriteBucketId,
        fileId
      );
      return true;
    } catch (error) {
      console.error("Error deleting file:", error);
      return false;
    }
  }

  async checkFileExists(fileId) {
    try {
      const file = await this.bucket.getFile(
        conf.appwriteBucketId,
        fileId
      );
      return file;
    } catch {
      return null;
    }
  }

  getFilePreview(fileId) {
    if (!fileId || !conf.appwriteBucketId) {
      return null;
    }
    
    return this.bucket.getFilePreview(
      conf.appwriteBucketId,
      fileId
    );
  }

  getFileView(fileId) {
    if (!fileId) {
      return null;
    }
    
    return this.bucket.getFileView(
      conf.appwriteBucketId,
      fileId
    );
  }
}

const service = new Service();
export default service;