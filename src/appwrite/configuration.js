
import config from "../conf/config";
import { Client, ID, Databases, Storage, Query  } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(config.appWriteUrl)
      .setProject(config.appWriteProjectID);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // create a post using slug as document id
  async createPost({ title, slug, content, featureImage, status = "active", userID,authorName }) {
    try {
      return await this.databases.createDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug,
        { title, content, featureImage, status, userID, authorName }
      );
    } catch (error) {
      console.error("Service.createPost error:", error);
      throw error;
    }
  }

  // update document by its id (slug)
  async updatePost(slug, { title, content, featureImage, status }) {
    try {
      return await this.databases.updateDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug,
        { title, content, featureImage, status }
      );
    } catch (error) {
      console.error("Service.updatePost error:", error);
      throw error;
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug
      );
      return true;
    } catch (error) {
      console.error("Service.deletePost error:", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug
      );
    } catch (error) {
      console.error("Service.getPost error:", error);
      return null;
    }
  }

  // listDocuments for multiple posts — queries must be an array of Query.* calls
  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        queries
      );
    } catch (error) {
      console.error("Service.getPosts error:", error);
      return { documents: [] };
    }
  }

  // upload a File object (from input[type=file])
  async uploadFile(file) {
    try {
      return await this.bucket.createFile(
        config.appWriteBucketID,
        ID.unique(),
        file
      );
    } catch (error) {
      console.error("Service.uploadFile error:", error);
      return null;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(config.appWriteBucketID, fileId);
      return true;
    } catch (error) {
      console.error("Service.deleteFile error:", error);
      return false;
    }
  }

  
getFileURL(fileId) {
  if (!fileId) {
    console.warn("getFileURL called without fileId");
    return null;
  }
  try {
    return this.bucket.getFileView(config.appWriteBucketID, fileId); 
  } catch (error) {
    console.error(`Service.getFileURL error for fileId ${fileId}:`, error);
    return null;
  }
}
}

const service = new Service();

export default service

