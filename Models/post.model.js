import {User} from './user.model.js';

export class Post {
    constructor(params) {
        this.id = params?.id;
        this.title = params?.title;
        this.body = params?.body;
        this.user = new User (params?.user)      
    }
}