<script lang="ts">
    import InlineField from './InlineField.svelte';
    import { useInlineEdit } from './useInlineEdit.svelte';

    const user = $state({
        name: "Jane Doe",
        email: "jane@example.com",
        bio: "Frontend developer who loves Svelte."
    });

    function saveProfile(updatedUser: typeof user) {
        console.log('Profile saved successfully:', updatedUser);
    }

    const edit = useInlineEdit(user, saveProfile);
</script>

<section>
    <header>
        <h1>User Profile</h1>
        <p>Click fields below to edit</p>
    </header>

    <main>
        <InlineField label="Full Name" bind:value={edit.draft.name} type="text" />
        <InlineField label="Email" bind:value={edit.draft.email} type="email" />
        <InlineField label="Short Bio" bind:value={edit.draft.bio} type="textarea" />

        {#if edit.isDirty}
            <div>
                <button onclick={edit.save}>Save</button>
                <button onclick={edit.cancel}>Cancel</button>
            </div>
        {/if}
    </main>
</section>

<style>
    section {
        max-width: 500px;
        margin: 2rem auto;
        border: 1px solid #ccc;
    }

    header {
        background: #fafafa;
        padding: 1rem;
        border-bottom: 1px solid #ccc;
    }

    h1 {
        margin: 0;
        font-size: 1.5rem;
        color: #222;
    }

    main {
        padding: 1rem;
    }

    p {
        margin: 0;
        color: #888;
    }
</style>