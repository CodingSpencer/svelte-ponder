<script lang="ts">
    let email = '';
    let password = '';
    let errorMessage = '';

    function loginHandler(event: SubmitEvent) {
        event.preventDefault();
        errorMessage = '';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            errorMessage = 'Please enter a valid email address.';
            return;
        }

        if (password.length < 6) {
            errorMessage = 'Password must be at least 6 characters long.';
            return;
        }

        console.log('Login form submitted successfully!', { email, password });
    }
</script>

<form on:submit={loginHandler} class="login-form">
    <div class="form-group">
        <label for="email">Email</label>
        <input 
            type="email" 
            id="email" 
            bind:value={email} 
            placeholder="you@example.com"
            required
        />
    </div>

    <div class="form-group">
        <label for="password">Password</label>
        <input 
            type="password" 
            id="password" 
            bind:value={password} 
            placeholder="••••••••"
            required
        />
    </div>

    <button type="submit" class="submit-btn">Log In</button>

    {#if errorMessage}
        <p class="error-text" aria-live="polite">{errorMessage}</p>
    {/if}
</form>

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
    }

    main {
        padding: 1rem;
    }

    p {
        margin: 0;
        color: #888;
    }
</style>