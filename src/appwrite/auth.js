import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}) {
        try {
            // First, logout any existing session
            await this.logout();
            
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // Auto-login after signup
                return await this.login({email, password});
            }
            return userAccount;
        } catch (error) {
            console.error("Appwrite service :: createAccount :: error", error);
            throw error;
        }
    }

    async login({email, password}) {
        try {
            // First, logout any existing session
            await this.logout();
            
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            console.error("Appwrite service :: login :: error", error);
            throw new Error(`Login failed: ${error.message}`);
        }
    }

    async getCurrentUser() {
    try {
        return await this.account.get();
    } catch (error) {
        
        if (error.code === 401 || error.message.includes('guests')) {
            return null; 
        }
        
        console.error("Appwrite service :: getCurrentUser :: error", error);
        return null;
    }
}

    async logout() {
        try {
            await this.account.deleteSessions();
            return true;
        } catch (error) {
            
            if (error.code === 401 || error.message.includes('guests')) {
                return true; 
            }
            console.error("Appwrite service :: logout :: error", error);
            return false;
        }
    }
}

const authService = new AuthService();

export default authService;
