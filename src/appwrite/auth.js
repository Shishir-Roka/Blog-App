import config from "../conf/config";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(config.appWriteUrl)
      .setProject(config.appWriteProjectID);

    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(ID.unique(), email, password, name);
  
      if (userAccount) {
        await this.login({ email, password });            
        return await this.getCurrentUser();        
      }
      return userAccount;
    } catch (error) {
      console.error("AuthService.createAccount error:", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.error("AuthService.login error:", error);
      throw error;
    }
  }


  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      if (error && error.code === 401) return null;
      console.error("AuthService.getCurrentUser error:", error);
      
    }
  }

  async logout() {
    try {
      await this.account.deleteSessions();
      return true;
    } catch (error) {
      console.error("AuthService.logout error:", error);
     
    }
  }
}

  const authService  = new AuthService()

  export default authService