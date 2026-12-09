import { error, fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from '#lib/server/auth.js';

export async function load({ params, locals }) {
	if (!locals.user) {
		redirect(303, '/');
	}   

	if (!ObjectId.isValid(params.id)) {  
		error(404, 'Not found');
	}

	const todo = await db.collection('todos').findOne({
		_id: new ObjectId(params.id),
		userId: locals.user.id
	});

    if (!todo) {  
		error(404, 'Not found');
	}

    return {
		todo: {
			id: todo._id.toString(),
			text: todo.text,
			done: todo.done
		}
	};
}

export const actions = {  
	save: async ({ request, params, locals }) => {
		if (!locals.user) {  
			redirect(303, '/');
		} 

		const data = await request.formData();
		const text = data.get('text');

		if (!text) {
			return fail(400, { missing: true });
		}

		await db.collection('todos').updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user.id },
			{ $set: { text: text } }
		);
	},   

	done: async ({ params, locals }) => {
		if (!locals.user) {   
			redirect(303, '/');
		}
    
		await db.collection('todos').updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user.id },
			{ $set: { done: true } }   
		);
	}  
};