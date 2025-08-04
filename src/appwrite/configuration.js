import config from "../conf/config";
import { Client, ID, Databases, Storage, Query } from "appwrite"



export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(config.appWriteUrl)
      .setEndpoint(config.appWriteProjectID);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featureImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug,
        {
          title,
          content,
          featureImage,
          status,
          userId
        }


      )


    } catch (error) {
      throw error
    }
  }

  async updatePost(slug, { title, content, featureImage, status }) {
    try {
      return await this.databases.updateDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug,
        {
          title,
          content,
          featureImage,
          status,

        }

      )
    } catch (error) {
      throw error
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug
      )
      return true

    } catch (error) {
      throw error
      return false
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        slug
      )


    } catch (error) {
      throw error
      return false
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.getDocument(
        config.appWriteDatabaseID,
        config.appWriteCollectionID,
        queries
      )
    } catch (error) {
      throw error
      return false
    }
  }

  async uploadFile(file) {
    try {
      return await this.bucket.createFile(
        config.appWriteBucketID,
        ID.unique(),
        file
      )

    } catch (error) {
      throw error
      return false
    }
  }

  async deleteFile(fileId) {
    try {
       await this.bucket.deleteFile(
        config.appWriteBucketID,
        fileId
      )
      return true
    } catch (error) {
      throw error
      return false
    }
  }
  getFilePreview(fileId){
    return this.bucket.getFilePreview(
        config.appWriteBucketID,
        fileId

    )

  }

}

const service = new Service();

export default service

