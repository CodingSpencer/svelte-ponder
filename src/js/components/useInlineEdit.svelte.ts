export function useInlineEdit<T extends Record<string, any>>(
    initial: T,
    onSave: (value: T) => Promise<void> | void
) {
    // CRITICAL: The properties inside draft must be reactive state
    const draft = $state({ ...initial });
    let original = $state({ ...initial });

    // This derived value automatically re-calculates whenever draft changes
    const isDirty = $derived(JSON.stringify(draft) !== JSON.stringify(original));

    async function save() {
        await onSave(draft);
        original = { ...draft };
    }

    function cancel() {
        Object.assign(draft, original);
    }

    function reset(newValue: T) {
        original = { ...newValue };
        Object.assign(draft, newValue);
    }

    return {
        get draft() { return draft; },
        get isDirty() { return isDirty; },
        save,
        cancel,
        reset
    };
}