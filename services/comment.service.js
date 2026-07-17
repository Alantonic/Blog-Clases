import { environment } from '../environment.js';

export class CommentService {
    baseUrl = `${environment.apiUrl}/posts`;

     async getByPost(postId) {
        try {
            const response = await fetch(`${this.baseUrl}/${postId}/comments`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                const error = await response.text();
                throw new Error(`Response error: ${error}`);
            }

            return response.json();

        } catch (error) {
            console.error('Error en CommentService.getByPost:', error);
            throw new Error(`Internal error: ${error.message}`);
        }
    }

     async find(commentId) {
        try {
            const response = await fetch(`${environment.apiUrl}/comments/${commentId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                const error = await response.text();
                throw new Error(`Response error: ${error}`);
            }

            return response.json();

        } catch (error) {
            console.error('Error en CommentService.find:', error);
            throw new Error(`Internal error: ${error.message}`);
        }
    }
}