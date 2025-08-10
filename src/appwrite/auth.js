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

  // Create account, log in and return the full user object
  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(ID.unique(), email, password, name);
      // If created, create session and return the user object
      if (userAccount) {
        await this.login({ email, password });            // create session
        return await this.getCurrentUser();               // return full user object
      }
      return userAccount;
    } catch (error) {
      console.error("AuthService.createAccount error:", error);
      throw error;
    }
  }

  // create session (email/password)
  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.error("AuthService.login error:", error);
      throw error;
    }
  }

  // return the currently logged in user (full user object)
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      // if no session, Appwrite throws; return null to indicate not logged in
      if (error && error.code === 401) return null;
      console.error("AuthService.getCurrentUser error:", error);
      throw error;
    }
  }

  // delete all sessions (logout)
  async logout() {
    try {
      await this.account.deleteSessions();
      return true;
    } catch (error) {
      console.error("AuthService.logout error:", error);
      throw error;
    }
  }
}

  const authService  = new AuthService()

  export default authService