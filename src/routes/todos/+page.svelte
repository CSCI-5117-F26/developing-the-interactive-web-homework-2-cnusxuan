<script>
	import { authClient } from '#lib/auth-client.js';
	import { goto } from '$app/navigation';
    let { data } = $props();

	async function logout() {
		await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto('/');
				}
			}
		});
	}
</script>

<main>
	<div class="top-bar">
		<h1>My todo list</h1>
		<button class="logout" onclick={logout}>
			<img src="/logout-icon.jpg" alt="Log out" />
		</button>
	</div>

	<form class="add-form" method="POST" action="?/create">
		<input name="text" required />
		<button>Add</button>
	</form>

	{#each data.todos as todo}
		<div class="todo-item">
			<form method="POST" action="?/done">
				<input type="hidden" name="id" value={todo.id} />
				<button>Done</button>
			</form>
			<a href="/todo/{todo.id}">{todo.text}</a>
		</div>
	{/each}

	<p><a class=mid-button href="/done">View the done todos</a></p>
</main>