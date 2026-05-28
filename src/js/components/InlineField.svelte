<script lang="ts">
    let { 
        label, 
        value = $bindable(), 
        type = 'text' 
    }: { 
        label: string; 
        value: string; 
        type?: string; 
    } = $props();

    let isEditing = $state(false);
    let originalValue = $state(value);
    let buttonRef: HTMLButtonElement | undefined = $state();

    function startEdit() {
        originalValue = value;
        isEditing = true;
    }

    function commitEdit() {
        isEditing = false;
        setTimeout(() => buttonRef?.focus(), 0);
    }

    function cancelEdit() {
        value = originalValue;
        isEditing = false;
        setTimeout(() => buttonRef?.focus(), 0);
    }

    function handleKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
            cancelEdit();
        } else if (event.key === 'Enter' && type !== 'textarea') {
            commitEdit();
        }
    }
</script>

<div>
    <label>
        <span>{label}</span>

        {#if isEditing}
            {#if type === 'textarea'}
                <textarea
                    bind:value={value}
                    onblur={commitEdit}
                    onkeydown={handleKeyDown}
                    aria-label={`Edit description for ${label}`}
                    autofocus
                ></textarea>
            {:else}
                <input
                    {type}
                    bind:value={value}
                    onblur={commitEdit}
                    onkeydown={handleKeyDown}
                    aria-label={`Edit value for ${label}`}
                    autofocus
                />
            {/if}
            <small>Press Enter to save, Esc to cancel</small>
        {:else}
            <button 
                onclick={startEdit}
                bind:this={buttonRef}
                aria-label={`Edit ${label}`}
            >
                {value || 'Click to edit...'}
            </button>
        {/if}
    </label>
</div>

<style>
    div {
        margin-bottom: 1rem;
        display: flex;
        flex-direction: column;
    }

    label {
        display: flex;
        flex-direction: column;
    }

    span {
        font-weight: bold;
        color: #666;
    }

    button {
        background: none;
        border: none;
        padding: 0.5rem;
        text-align: left;
        cursor: pointer;
    }

    button:hover, button:focus {
        background: #f0f0f0;
        outline: 1px solid #ccc;
        color: #333;
    }

    input, textarea {
        padding: 0.5rem;
        font-size: 1rem;
    }

    small {
        color: #999;
        margin-top: 0.25rem;
    }
</style>