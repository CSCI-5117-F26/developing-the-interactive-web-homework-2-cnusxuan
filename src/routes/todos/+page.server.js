import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from '#lib/server/auth.js';

export async function load({ locals }) {
	if (!locals.user) {
		redirect(303, '/');
	}

	const todos = await db
		.collection('todos')
		.find({ userId: locals.user.id, done: false })
		.sort({ createdAt: -1 }) //most-recently created,   
		.toArray();

    return {
        todos: todos.map((todo) => {
            return {
                id: todo._id.toString(),
                text: todo.text
            };
        })
    };
}

export const actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const data = await request.formData();
		const text = data.get('text');

		if (!text) {
			return fail(400, { missing: true });
		}

		await db.collection('todos').insertOne({
			userId: locals.user.id,
			text: text,
			done: false,
			createdAt: new Date()
		});
	},

    done: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const data = await request.formData();
		const id = String(data.get('id'));

		await db.collection('todos').updateOne(
			{ _id: new ObjectId(id), userId: locals.user.id },
			{ $set: { done: true } }
		);
	}
};