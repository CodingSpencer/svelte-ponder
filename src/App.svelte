<script lang="ts">
    import svelteLogo from './assets/svelte.svg'
    import viteLogo from './assets/vite.svg'
    import heroImg from './assets/hero.png'
    import Counter from './lib/Counter.svelte'

    import LoginForm from './lib/Login.svelte';
    import UserProfile from './js/components/UserProfile.svelte';
</script>

<!-- <section>
    <div>
        <img src={heroImg} width="170" height="179" alt="" />
        <img src={svelteLogo} alt="Svelte logo" />
        <img src={viteLogo} alt="Vite logo" />
    </div>
    <div>
        <h1>Get started</h1>
        <p>Edit <code>src/App.svelte</code> and save to test <code>HMR</code></p>
    </div>
    <Counter />
</section> -->

<section>
    <LoginForm />
    <hr />
    <UserProfile />
</section>

<!-- <section>
    <div>
        <svg role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
        </svg>
        <h2>Documentation</h2>
        <p>Your questions, answered</p>
        <ul>
            <li>
                <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                    <img src={viteLogo} alt="" />
                    Explore Vite
                </a>
            </li>
            <li>
                <a href="https://svelte.dev/" target="_blank" rel="noreferrer">
                    <img src={svelteLogo} alt="" />
                    Learn more
                </a>
            </li>
        </ul>
    </div>
    <div>
        <svg role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
        </svg>
        <h2>Connect with us</h2>
        <p>Join the Vite community</p>
        <ul>
            <li>
                <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                    <svg role="presentation" aria-hidden="true">
                        <use href="/icons.svg#github-icon"></use>
                    </svg>
                    GitHub
                </a>
            </li>
            <li>
                <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                    <svg role="presentation" aria-hidden="true">
                        <use href="/icons.svg#discord-icon"></use>
                    </svg>
                    Discord
                </a>
            </li>
            <li>
                <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                    <svg role="presentation" aria-hidden="true">
                        <use href="/icons.svg#x-icon"></use>
                    </svg>
                    X.com
                </a>
            </li>
            <li>
                <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                    <svg role="presentation" aria-hidden="true">
                        <use href="/icons.svg#bluesky-icon"></use>
                    </svg>
                    Bluesky
                </a>
            </li>
        </ul>
    </div>
</section> -->

<style>
    section {
        max-width: 600px;
        margin: 0 auto;
        padding: 2rem 1rem;
    }

    hr {
        border: 0;
        border-top: 1px dashed #ccc;
        margin: 2rem 0;
    }
</style>