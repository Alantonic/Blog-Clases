import { environment } from "../environment.js";
export class PostService{
    baseurl = `${environment.apiUrl}/posts`

    async getAll(){
        try{
            const response = await fetch(this.baseurl,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
            //body: JSON.stringify(form)     
        });

        if(!response.ok){
            const error = await response.text();
            console.log('error:', error);
            throw new Erro (error);

        } 
        return response.json();
    }
        catch (error){
            console.log ('error', error);
            throw new Error ('Internal server error');
        }
    }

      async find(postId){
        try{
            const response = await fetch(`${this.baseurl}/${postId}`,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
            //body: JSON.stringify(form)     
        });

        if(!response.ok){
            const error = await response.text();
            console.log('error:', error);
            throw new Erro (error);

        } 
        return response.json();
    }
        catch (error){
            console.log ('error', error);
            throw new Error ('Internal server error');
        }
    }
}
