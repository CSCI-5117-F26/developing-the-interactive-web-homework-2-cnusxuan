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

<button onclick={logout}>Log out</button>

<main>
	<div class="top-bar">
		<h1>Todo</h1>
		<button class="logout" onclick={logout}>
			<img src="/logout-icon.jpg" alt="Log out" />
		</button>
	</div>

	<form method="POST" action="?/save">
		<textarea name="text" required>{data.todo.text}</textarea>
		<div class="detail-actions">
			<button>Save</button>
		</div>
	</form>

	{#if data.todo.done}
		<p class="done-label">This is finished</p>
	{:else}
		<form class="detail-actions" method="POST" action="?/done">
			<button>Mark as done</button>
		</form>
	{/if}

	<p><a class=mid-button href="/todos">Back to todo list page</a></p>
</main>