export class Comment {
    constructor(params = {}) {
        this.id = params?.id || 0;
        this.postId = params?.postId || 0;
        this.name = params?.name || 'Anónimo';
        this.email = params?.email || '';
        this.body = params?.body || '';
    }

    getInitials() {
        if (!this.name || this.name === 'Anónimo') return '?';
        return this.name
    }

    getShortEmail() {
        if (!this.email) return '';
        return this.email.split('@')[0];
    }
}