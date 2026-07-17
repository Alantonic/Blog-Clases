export class User {
    constructor(params){
        this.id = params?.id || '';
        this.name =params?.name || '';
        this.username =params?.username || '';
        this.email =params?.email || '';
        this.phone =params?.phone || '';
        this.company =params?.company || '';
        this.website =params?.website || '';

    }

    getFormattedPhone() {
        const phoneParts = this.phone.split (' x')
        const FormattedPhone = phoneParts[0];
        return FormattedPhone;
    }
}