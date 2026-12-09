import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/auth.js';

export async function load({ locals }) {
	if (!locals.user) {
		redirect(303, '/');
	}

	const todos = await db
		.collection('todos')
		.find({ userId: locals.user.id, done: true })
		.sort({ createdAt: -1 })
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